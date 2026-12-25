// The part that posts. Runs every five minutes from the Worker's timer.
import { DAY, GRAPH, HOUR, MIN, hosts, unseal } from "./util.js";
import { mediaInfo, publicUrl, settle } from "./posts.js";
import { readSetup } from "./connect.js";

const LATE = 6 * HOUR, LEASE = 16 * MIN, MAX_TRIES = 6;

// How a step ends when it doesn't finish: retry later, stop, or ask the person to look.
class Stop extends Error { constructor(message, how = "failed", extra = {}) { super(message); this.how = how; Object.assign(this, extra); } }
const later = (message, wait = 5 * MIN) => new Stop(message, "retry", { wait });

export async function tick(env, now = Date.now()) {
  if (!env.APDB) return;
  const db = env.APDB;
  await db.prepare("UPDATE posts SET status = 'missed', error = 'Not sent, because it was more than 6 hours late.', updated = ?2 WHERE status = 'scheduled' AND due < ?1").bind(now - LATE, now).run();
  const due = (await db.prepare("SELECT id, space, accounts FROM posts WHERE status = 'scheduled' AND due <= ?1 ORDER BY due LIMIT 10").bind(now).all()).results;
  for (const p of due) {
    const all = (await db.prepare("SELECT id, platform FROM accounts WHERE space = ?1 AND status != 'choose'").bind(p.space).all()).results;
    const pick = p.accounts ? JSON.parse(p.accounts) : null, to = all.filter(a => !pick || pick.includes(a.id));
    if (!to.length) { await db.prepare("UPDATE posts SET status = 'problem', error = 'No account was connected when this was due.', updated = ?2 WHERE id = ?1 AND status = 'scheduled'").bind(p.id, now).run(); continue; }
    // Claiming the post and queueing its accounts happen together, and only if it is still scheduled.
    await db.batch([
      ...to.map(a => db.prepare("INSERT OR IGNORE INTO targets (id, post, account, platform, status, updated) SELECT ?1, id, ?3, ?4, 'queued', ?5 FROM posts WHERE id = ?2 AND status = 'scheduled'").bind(crypto.randomUUID(), p.id, a.id, a.platform, now)),
      db.prepare("UPDATE posts SET status = 'working', updated = ?2 WHERE id = ?1 AND status = 'scheduled'").bind(p.id, now),
    ]);
  }
  const began = Date.now();
  for (let i = 0; i < 6 && Date.now() - began < 6 * MIN; i++) if (!(await sendNext(env))) break;
  await tidy(env, now);
}

async function sendNext(env) {
  const db = env.APDB, now = Date.now();
  const t = await db.prepare("UPDATE targets SET lease = ?2, attempts = attempts + 1, status = 'sending', updated = ?1 WHERE id = (SELECT id FROM targets WHERE status IN ('queued', 'sending') AND next <= ?1 AND lease < ?1 ORDER BY next LIMIT 1) RETURNING *").bind(now, now + LEASE).first();
  if (!t) return false;
  const post = await db.prepare("SELECT * FROM posts WHERE id = ?1").bind(t.post).first();
  const account = await db.prepare("SELECT * FROM accounts WHERE id = ?1").bind(t.account).first();
  const job = { post, account, ref: JSON.parse(t.ref), save: () => db.prepare("UPDATE targets SET ref = ?2 WHERE id = ?1").bind(t.id, JSON.stringify(job.ref)).run() };
  let set;
  try {
    if (!post) { await db.prepare("DELETE FROM targets WHERE id = ?1").bind(t.id).run(); return true; }
    if (!account) throw new Stop("This account was disconnected.");
    const secret = await unseal(env, account.secret);
    if (!secret) throw new Stop("", "reconnect");
    const url = await (t.platform === "youtube" ? youtube : facebook)(env, job, secret);
    set = { status: "done", url, error: job.note || "" };
  } catch (e) {
    const how = e instanceof Stop ? e.how : "retry", msg = e instanceof Stop ? e.message : "The connection was interrupted.";
    if (!(e instanceof Stop)) console.error("autopost", t.platform, e && e.message);
    if (how === "wait") set = { status: "sending", next: now + e.wait, attempts: t.attempts - 1 };
    else if (how === "retry" && t.attempts < MAX_TRIES) set = { status: "sending", next: Date.now() + (e.wait || 5 * MIN) * Math.min(t.attempts, 4), error: msg };
    else if (how === "unsure") set = { status: "unsure", error: msg };
    else if (how === "reconnect") {
      set = { status: "failed", error: "The sign-in has expired. Reconnect this account, then try again." };
      if (account) await db.prepare("UPDATE accounts SET status = 'reconnect' WHERE id = ?1").bind(account.id).run();
    } else { if (e.restart) job.ref = { restart: 1 }; set = { status: "failed", error: msg }; }
  }
  await db.prepare("UPDATE targets SET status = ?2, next = ?3, attempts = ?4, url = ?5, error = ?6, ref = ?7, lease = 0, updated = ?8 WHERE id = ?1")
    .bind(t.id, set.status, set.next || 0, set.attempts ?? t.attempts, set.url || "", set.error || "", JSON.stringify(job.ref), Date.now()).run();
  await settle(env, t.post);
  return true;
}

async function body(r) { const t = await r.text(); try { return JSON.parse(t); } catch { return { raw: t.slice(0, 200) }; } }

// ---------- YouTube ----------
async function googleToken(env, secret) {
  const app = await readSetup(env);
  const r = await fetch(hosts.token + "/token", { method: "POST", body: new URLSearchParams({ client_id: app.googleId || "", client_secret: app.googleSecret || "", refresh_token: secret.refresh, grant_type: "refresh_token" }) });
  const j = await body(r);
  if (r.ok && j.access_token) return j.access_token;
  if (r.status >= 500 || r.status === 429) throw later("Google is busy.");
  throw new Stop("", "reconnect");
}
const YT_ERRORS = {
  quotaExceeded: "YouTube's daily limit for this tool has been reached. Try again tomorrow.",
  uploadLimitExceeded: "This channel has reached YouTube's daily upload limit. Try again tomorrow.",
  youtubeSignupRequired: "This Google account doesn't have a YouTube channel yet.",
  invalidTags: "YouTube didn't accept the tags. Cancel this post and make it again with different tags.",
};
async function youtubeError(r) {
  const j = await body(r), reason = j.error?.errors?.[0]?.reason || "";
  if (r.status === 401) return new Stop("", "reconnect");
  if (r.status >= 500 || r.status === 429 || /rateLimit/i.test(reason)) return later("YouTube is busy.");
  return new Stop(YT_ERRORS[reason] || "YouTube said: " + (j.error?.message || "error " + r.status).replace(/<[^>]*>/g, "").slice(0, 200), "failed", { restart: true });
}
async function youtube(env, job, secret) {
  const { post, ref } = job, H = hosts, token = await googleToken(env, secret), auth = { authorization: "Bearer " + token };
  if (!ref.video) {
    const src = await mediaInfo(env, post.media).catch(e => { throw later(e.message); });
    let from = 0;
    if (ref.session) { // an earlier try got this far: ask YouTube what it already has
      const q = await fetch(ref.session, { method: "PUT", headers: { ...auth, "content-range": `bytes */${ref.size}` }, body: "" });
      if (q.status === 200 || q.status === 201) ref.video = (await body(q)).id;
      else if (q.status === 308) { const m = /-(\d+)$/.exec(q.headers.get("range") || ""); from = m ? +m[1] + 1 : 0; await q.body?.cancel(); }
      else if (q.status === 404 || q.status === 410) {
        if (ref.last) throw new Stop("YouTube didn't confirm this upload. Look on your channel to see if it's there.", "unsure");
        ref.session = ""; await q.body?.cancel();
      } else throw await youtubeError(q);
    }
    if (!ref.video) {
      if (ref.session && ref.size !== src.size) throw new Stop("The video file changed during the upload.", "failed", { restart: true });
      if (!ref.session) {
        const r = await fetch(H.google + "/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", {
          method: "POST", headers: { ...auth, "content-type": "application/json; charset=UTF-8", "x-upload-content-length": String(src.size), "x-upload-content-type": "video/mp4" },
          body: JSON.stringify({ snippet: { title: post.title, description: post.caption, tags: JSON.parse(post.tags), categoryId: "1" }, status: { privacyStatus: "public", selfDeclaredMadeForKids: !!post.kids } }),
        });
        if (!r.ok) throw await youtubeError(r);
        ref.session = r.headers.get("location"); ref.size = src.size; await r.body?.cancel();
      }
      ref.last = 1; await job.save(); // from here on the video may exist, so it is never sent blindly again
      const left = ref.size - from, pipe = new FixedLengthStream(left), copy = (await src.open(from)).pipeTo(pipe.writable).catch(() => {});
      const put = await fetch(ref.session, { method: "PUT", body: pipe.readable, headers: { ...auth, "content-type": "video/mp4", ...(from ? { "content-range": `bytes ${from}-${ref.size - 1}/${ref.size}` } : {}) } });
      if (!put.ok) throw put.status === 308 ? later("The upload was interrupted.") : await youtubeError(put);
      ref.video = (await body(put)).id; await copy;
    }
    if (!ref.video) throw new Stop("YouTube didn't confirm this upload. Look on your channel to see if it's there.", "unsure");
    await job.save();
  }
  if (post.thumb && !ref.thumb) { // a missing thumbnail never undoes a posted video
    ref.thumb = 1; await job.save();
    const img = await picture(env, post.thumb);
    const r = img && await fetch(H.google + "/upload/youtube/v3/thumbnails/set?videoId=" + encodeURIComponent(ref.video), { method: "POST", headers: { ...auth, "content-type": img.type }, body: img }).catch(() => null);
    if (!r || !r.ok) job.note = "Posted, but YouTube didn't take the thumbnail. The channel may need phone verification at youtube.com/verify.";
    await r?.body?.cancel();
  }
  return post.kind === "short" ? "https://www.youtube.com/shorts/" + ref.video : "https://www.youtube.com/watch?v=" + ref.video;
}
async function picture(env, url) {
  try {
    if (url.startsWith("r2:")) { const o = await env.APMEDIA.get(url.slice(3)); return o && o.size < 2e6 ? new Blob([await o.arrayBuffer()], { type: o.httpMetadata?.contentType || "image/jpeg" }) : null; }
    const r = await fetch(url, { signal: AbortSignal.timeout(20e3) });
    if (!r.ok || Number(r.headers.get("content-length") || 0) > 2e6) { await r.body?.cancel(); return null; }
    return new Blob([await r.arrayBuffer()], { type: /\.png($|\?)/i.test(url) ? "image/png" : "image/jpeg" });
  } catch { return null; }
}

// ---------- Facebook ----------
function facebookError(status, j, maybeSent) {
  const e = j.error || {}, code = e.code;
  if (code === 190 || code === 102) return new Stop("", "reconnect");
  if ([4, 17, 32, 613].includes(code)) return later("Facebook asked us to slow down.", HOUR);
  if (status >= 500 || e.is_transient || [1, 2].includes(code) || !j.error) return maybeSent ? new Stop("Facebook didn't confirm this post. Look on your Page to see if it's there.", "unsure") : later("Facebook is busy.");
  if (code === 200 || code === 10) return new Stop("Facebook says this tool isn't allowed to post to the Page. Reconnect it and allow every permission.");
  return new Stop("Facebook said: " + String(e.error_user_msg || e.message || "error " + status).slice(0, 200), "failed", { restart: true });
}
async function facebook(env, job, secret) {
  const { post, account, ref } = job, H = hosts, api = `${H.graph}/${GRAPH}/`, tok = secret.token;
  const status = async () => {
    const r = await fetch(`${api}${ref.video}?fields=status,permalink_url`, { headers: { authorization: "Bearer " + tok } }), j = await body(r);
    if (!r.ok) throw facebookError(r.status, j, false);
    const s = j.status || {}, bad = s.video_status === "error" || ["uploading_phase", "processing_phase", "publishing_phase"].some(k => s[k]?.status === "error");
    if (bad) throw new Stop("Facebook couldn't process this video.", "failed", { restart: true });
    return { ...s, link: j.permalink_url };
  };
  const wait = why => { ref.polls = (ref.polls || 0) + 1; return ref.polls > 24 ? new Stop(why, "unsure") : new Stop("", "wait", { wait: 5 * MIN }); };
  const form = o => new URLSearchParams({ access_token: tok, ...o });

  if (post.kind === "video") {
    if (!ref.video) {
      if (ref.sent) throw new Stop("Facebook didn't confirm this post. Look on your Page to see if it's there.", "unsure");
      const f = new FormData();
      f.set("access_token", tok); f.set("file_url", await publicUrl(env, post.media)); f.set("title", post.title); f.set("description", post.caption);
      const img = post.thumb && await picture(env, post.thumb); if (img) f.set("thumb", img, "thumb.jpg");
      ref.sent = 1; await job.save();
      const r = await fetch(`${api}${account.ext}/videos`, { method: "POST", body: f }), j = await body(r);
      if (!r.ok || !j.id) { const err = facebookError(r.status, j, true); if (err.how !== "unsure") ref.sent = 0; throw err; }
      ref.video = j.id; await job.save();
      throw new Stop("", "wait", { wait: 2 * MIN }); // Facebook now fetches and prepares the video
    }
    const s = await status();
    if (s.video_status !== "ready") throw wait("Facebook is taking a long time with this video. Look on your Page to see if it's there.");
    return s.link ? new URL(s.link, H.facebook).href : `${H.facebook}/${ref.video}`;
  }

  if (!ref.video) {
    const r = await fetch(`${api}${account.ext}/video_reels`, { method: "POST", body: form({ upload_phase: "start" }) }), j = await body(r);
    if (!r.ok || !j.video_id) throw facebookError(r.status, j, false);
    ref.video = j.video_id; await job.save();
  }
  if (!ref.up) {
    const r = await fetch(`${H.rupload}/video-upload/${GRAPH}/${ref.video}`, { method: "POST", headers: { authorization: "OAuth " + tok, file_url: await publicUrl(env, post.media) } }), j = await body(r);
    if (!r.ok || !j.success) throw facebookError(r.status, j, false);
    ref.up = 1; await job.save();
  }
  let s = await status();
  if (s.uploading_phase?.status !== "complete") throw wait("Facebook is taking a long time to fetch this video.");
  if (s.publishing_phase?.status !== "complete" && s.publishing_phase?.publish_status !== "published" && !ref.done) {
    // Finishing the same upload twice can't make two Reels, so this step is safe to repeat.
    const r = await fetch(`${api}${account.ext}/video_reels`, { method: "POST", body: form({ upload_phase: "finish", video_id: ref.video, video_state: "PUBLISHED", title: post.title, description: post.caption }) }), j = await body(r);
    if (!r.ok || !j.success) throw facebookError(r.status, j, false);
    ref.done = 1; await job.save();
    throw new Stop("", "wait", { wait: 2 * MIN });
  }
  if (s.publishing_phase?.status !== "complete" && s.video_status !== "ready") throw wait("Facebook is taking a long time with this Reel. Look on your Page to see if it's there.");
  return `${H.facebook}/reel/${ref.video}`;
}

// Removes what is no longer needed: used links, old sign-ins, and uploaded files two days after they were posted.
async function tidy(env, now) {
  const db = env.APDB;
  if (new Date(now).getUTCMinutes() < 5) await db.batch(["once", "limits", "sessions", "tokens"].map(t => db.prepare(`DELETE FROM ${t} WHERE expires < ?1`).bind(now)));
  const old = (await db.prepare("SELECT id, media, thumb FROM posts WHERE status IN ('done', 'cancelled') AND (media LIKE 'r2:%' OR thumb LIKE 'r2:%') AND updated < ?1 LIMIT 5").bind(now - 2 * DAY).all()).results;
  for (const p of old) {
    for (const f of [p.media, p.thumb]) if (f.startsWith("r2:") && !(await db.prepare("SELECT 1 FROM posts WHERE (media = ?1 OR thumb = ?1) AND id != ?2 AND status NOT IN ('done', 'cancelled')").bind(f, p.id).first())) await env.APMEDIA.delete(f.slice(3));
    await db.prepare("UPDATE posts SET media = '', thumb = '' WHERE id = ?1").bind(p.id).run();
  }
}
