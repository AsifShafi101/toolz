// Posts: saving, changing and listing them. Used by both the website and AI assistants.
import { DAY, MIN, Oops, origin, signLink, toLocal, toUtc } from "./util.js";

export const PLATFORMS = { youtube: "YouTube", facebook: "Facebook" }; // add a platform here, in publish.js and in connect.js
const text = (v, max, what) => { const s = String(v ?? "").trim(); if (s.length > max) throw new Oops(`${what} is too long (${s.length} of ${max} characters).`); return s; };

// Videos are either a public https link or a file uploaded to our own storage ("r2:<space>/<id>").
export async function mediaInfo(env, media) {
  if (media.startsWith("r2:")) {
    const o = await env.APMEDIA.head(media.slice(3));
    if (!o) throw new Oops("The uploaded video is no longer in storage. Please upload it again.");
    return { size: o.size, open: async from => (await env.APMEDIA.get(media.slice(3), from ? { range: { offset: from } } : undefined)).body };
  }
  const head = { "accept-encoding": "identity" };
  const r = await fetch(media, { method: "HEAD", headers: head, signal: AbortSignal.timeout(20e3) }).catch(() => null);
  const size = r && r.ok ? Number(r.headers.get("content-length")) : 0;
  if (!size) throw new Oops("The video link couldn't be opened. It must be a direct, public link to the video file.");
  if (/^(text|image)\//.test(r.headers.get("content-type") || "")) throw new Oops("That link opens a web page or picture, not a video file.");
  return { size, open: async from => {
    const g = await fetch(media, { headers: from ? { ...head, range: `bytes=${from}-` } : head });
    if (g.status !== (from ? 206 : 200)) { await g.body?.cancel(); throw new Error("video source answered " + g.status); }
    return g.body;
  } };
}
// A link Facebook can fetch the video from.
export async function publicUrl(env, media) {
  if (!media.startsWith("r2:")) return media;
  const key = media.slice(3), e = Date.now() + 2 * DAY;
  return `${origin(env)}/api/autopost/media/${key}?e=${e}&s=${await signLink(env, key, e)}`;
}

function link(v, what, space, mayBeEmpty) {
  const s = String(v ?? "").trim();
  if (!s && mayBeEmpty) return "";
  if (s.startsWith("r2:" + space + "/")) return s;
  let u; try { u = new URL(s); } catch { /* handled below */ }
  if (!u || u.protocol !== "https:" || u.username || s.length > 2000) throw new Oops(`${what} must be a full https:// link.`);
  return s;
}
function dueFrom(when, tz) {
  if (when === "now") return Date.now();
  const t = toUtc(when, tz);
  if (t < Date.now() - MIN) throw new Oops("That time has already passed.");
  if (t > Date.now() + 366 * DAY) throw new Oops("Choose a time within the next year.");
  return t;
}
async function clean(env, me, b, old) {
  const has = k => b[k] !== undefined;
  const p = { ...old };
  if (has("kind") || !old) p.kind = b.kind === "short" ? "short" : b.kind === "video" ? "video" : (() => { throw new Oops("Choose Short / Reel or full video."); })();
  if (has("title") || !old) p.title = text(b.title, 100, "The title");
  if (!p.title) throw new Oops("Add a title.");
  if (/[<>]/.test(p.title)) throw new Oops("YouTube doesn't allow < or > in titles.");
  if (has("caption") || !old) p.caption = text(b.caption, 5000, "The caption");
  if (/[<>]/.test(p.caption)) throw new Oops("YouTube doesn't allow < or > in captions.");
  if (new TextEncoder().encode(p.caption).length > 5000) throw new Oops("The caption is too long for YouTube.");
  if (has("tags") || !old) {
    const t = (Array.isArray(b.tags) ? b.tags : String(b.tags || "").split(",")).map(x => String(x).trim().replace(/[<>,"]/g, "")).filter(Boolean);
    if (t.reduce((n, x) => n + x.length + 3, 0) > 500) throw new Oops("Too many tags. YouTube allows about 500 characters in total.");
    p.tags = JSON.stringify(t);
  }
  if (has("kids") || !old) { if (typeof b.kids !== "boolean") throw new Oops("Say whether the video is made for kids."); p.kids = b.kids ? 1 : 0; }
  if (has("thumb") || !old) p.thumb = link(b.thumb, "The thumbnail", me.space, true);
  if (has("media") || !old) { p.media = link(b.media, "The video", me.space); await mediaInfo(env, p.media); }
  if (has("accounts") || !old) {
    p.accounts = null; // null means every connected account
    if (Array.isArray(b.accounts)) {
      const mine = (await listAccounts(env, me)).map(a => a.id);
      if (!b.accounts.length || !b.accounts.every(a => mine.includes(a))) throw new Oops("Choose at least one of your connected accounts.");
      p.accounts = JSON.stringify([...new Set(b.accounts)]);
    }
  }
  return p;
}

export async function listAccounts(env, me) {
  return (await env.APDB.prepare("SELECT id, platform, name, status FROM accounts WHERE space = ?1 ORDER BY platform, name").bind(me.space).all()).results;
}

export async function createPost(env, me, b) {
  const p = await clean(env, me, b, null), due = dueFrom(b.when, me.tz), now = Date.now();
  if (!(await env.APDB.prepare("SELECT 1 FROM accounts WHERE space = ?1 AND status != 'choose' LIMIT 1").bind(me.space).first())) throw new Oops("Connect YouTube or Facebook first, under Accounts.");
  // The same video asked for twice in ten minutes is a repeated request, not a second post.
  const twin = await env.APDB.prepare("SELECT id FROM posts WHERE space = ?1 AND media = ?2 AND title = ?3 AND status IN ('scheduled', 'working') AND created > ?4").bind(me.space, p.media, p.title, now - 10 * MIN).first();
  if (twin) return getPost(env, me, twin.id);
  const id = crypto.randomUUID();
  await env.APDB.prepare("INSERT INTO posts (id, space, kind, title, caption, tags, media, thumb, kids, accounts, due, status, created, updated) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, 'scheduled', ?12, ?12)")
    .bind(id, me.space, p.kind, p.title, p.caption, p.tags, p.media, p.thumb, p.kids, p.accounts, due, now).run();
  return getPost(env, me, id);
}

async function row(env, me, id) {
  const p = await env.APDB.prepare("SELECT * FROM posts WHERE id = ?1 AND space = ?2").bind(String(id), me.space).first();
  if (!p) throw new Oops("That post doesn't exist.", 404);
  return p;
}
const NOT_STARTED = "('waiting', 'scheduled', 'missed', 'cancelled')";
export async function updatePost(env, me, id, b) {
  const old = await row(env, me, id), p = await clean(env, me, b, old);
  const move = b.when !== undefined, due = move ? dueFrom(b.when, me.tz) : old.due;
  // The status is checked again inside the write, so a post that has just started can't be changed underneath itself.
  const r = await env.APDB.prepare(`UPDATE posts SET kind = ?3, title = ?4, caption = ?5, tags = ?6, media = ?7, thumb = ?8, kids = ?9, accounts = ?10, due = ?11, status = CASE WHEN ?12 THEN 'scheduled' ELSE status END, error = '', updated = ?13 WHERE id = ?1 AND space = ?2 AND status IN ${NOT_STARTED}`)
    .bind(old.id, me.space, p.kind, p.title, p.caption, p.tags, p.media, p.thumb, p.kids, p.accounts, due, move ? 1 : 0, Date.now()).run();
  if (!r.meta.changes) throw new Oops("This post has already started, so it can't be changed here.", 409);
  return getPost(env, me, old.id);
}
export async function cancelPost(env, me, id) {
  // Giving up on a post that failed: it counts as posted if at least one account has it.
  const over = await env.APDB.prepare("UPDATE posts SET status = CASE WHEN EXISTS (SELECT 1 FROM targets WHERE post = ?1 AND status = 'done') THEN 'done' ELSE 'cancelled' END, error = '', updated = ?3 WHERE id = ?1 AND space = ?2 AND status = 'problem' AND NOT EXISTS (SELECT 1 FROM targets WHERE post = ?1 AND status NOT IN ('done', 'failed'))").bind(String(id), me.space, Date.now()).run();
  if (over.meta.changes) return getPost(env, me, id);
  const r = await env.APDB.prepare(`UPDATE posts SET status = 'cancelled', updated = ?3 WHERE id = ?1 AND space = ?2 AND status IN ${NOT_STARTED}`).bind(String(id), me.space, Date.now()).run();
  if (!r.meta.changes) { await row(env, me, id); throw new Oops("This post has already started, so it can't be cancelled.", 409); }
  return getPost(env, me, id);
}
// Try again. Accounts that already have the post are never sent it twice.
export async function retryPost(env, me, id, confirmedNotPosted) {
  const p = await row(env, me, id), now = Date.now();
  if (p.status === "missed" || (p.status === "problem" && !(await env.APDB.prepare("SELECT 1 FROM targets WHERE post = ?1").bind(p.id).first())))
    await env.APDB.prepare("UPDATE posts SET status = 'scheduled', due = ?2, error = '', updated = ?2 WHERE id = ?1 AND status = ?3").bind(p.id, now, p.status).run();
  else if (p.status === "problem") {
    const unsure = await env.APDB.prepare("SELECT 1 FROM targets WHERE post = ?1 AND status = 'unsure'").bind(p.id).first();
    if (unsure && confirmedNotPosted !== true) throw new Oops("One account may already have this post. Look there first, then say whether it's there.", 409);
    await env.APDB.batch([
      env.APDB.prepare("UPDATE targets SET status = 'queued', attempts = 0, next = 0, lease = 0, error = '', ref = CASE WHEN status = 'unsure' OR json_extract(ref, '$.restart') = 1 THEN '{}' ELSE ref END, updated = ?2 WHERE post = ?1 AND status IN ('failed', 'unsure')").bind(p.id, now),
      env.APDB.prepare("UPDATE posts SET status = 'working', error = '', updated = ?2 WHERE id = ?1").bind(p.id, now),
    ]);
  } else throw new Oops("There's nothing to retry on this post.", 409);
  return getPost(env, me, p.id);
}
// The person looked and the post is there after all.
export async function markPosted(env, me, id) {
  const p = await row(env, me, id), now = Date.now();
  await env.APDB.prepare("UPDATE targets SET status = 'done', error = '', updated = ?2 WHERE post = ?1 AND status = 'unsure'").bind(p.id, now).run();
  await settle(env, p.id);
  return getPost(env, me, p.id);
}
export async function settle(env, postId) {
  await env.APDB.prepare(`UPDATE posts SET updated = ?2, status = CASE
    WHEN EXISTS (SELECT 1 FROM targets WHERE post = ?1 AND status IN ('queued', 'sending')) THEN 'working'
    WHEN EXISTS (SELECT 1 FROM targets WHERE post = ?1 AND status IN ('failed', 'unsure')) THEN 'problem' ELSE 'done' END
    WHERE id = ?1 AND status IN ('working', 'problem')`).bind(postId, Date.now()).run();
}

const VIEWS = {
  next: ["status IN ('scheduled', 'working')", "due ASC"],
  attention: ["status IN ('problem', 'missed')", "due DESC"],
  posted: ["status = 'done'", "due DESC"],
};
export async function listPosts(env, me, view, max = 20) {
  const [where, order] = VIEWS[view] || VIEWS.next;
  const n = Math.min(Math.max(1, Math.floor(+max) || 20), 100);
  const posts = (await env.APDB.prepare(`SELECT * FROM posts WHERE space = ?1 AND ${where} ORDER BY ${order} LIMIT ?2`).bind(me.space, n).all()).results;
  const t = (await env.APDB.prepare(`SELECT t.post, t.status, t.url, t.error, t.platform, a.name FROM targets t JOIN (SELECT id FROM posts WHERE space = ?1 AND ${where} ORDER BY ${order} LIMIT ?2) p ON p.id = t.post LEFT JOIN accounts a ON a.id = t.account`).bind(me.space, n).all()).results;
  return posts.map(p => show(p, t.filter(x => x.post === p.id), me));
}
export async function getPost(env, me, id) {
  const p = await row(env, me, id);
  const t = (await env.APDB.prepare("SELECT t.status, t.url, t.error, t.platform, a.name FROM targets t LEFT JOIN accounts a ON a.id = t.account WHERE t.post = ?1").bind(p.id).all()).results;
  return show(p, t, me);
}
function show(p, targets, me) {
  return {
    id: p.id, kind: p.kind, title: p.title, caption: p.caption, tags: JSON.parse(p.tags), media: p.media, thumb: p.thumb, kids: !!p.kids,
    accounts: p.accounts ? JSON.parse(p.accounts) : null, when: p.due ? toLocal(p.due, me.tz) : null, status: p.status, error: p.error,
    results: targets.map(t => ({ platform: PLATFORMS[t.platform] || t.platform, account: t.name || "", status: t.status, url: t.url, error: t.error })),
  };
}

// The prepared series: posts that wait for one start date, then go out day by day.
export async function planInfo(env, me) {
  const r = await env.APDB.prepare("SELECT COUNT(*) AS n, MAX(plan_day) AS days FROM posts WHERE space = ?1 AND status = 'waiting'").bind(me.space).first();
  if (!r.n) return null;
  const f = await env.APDB.prepare("SELECT title FROM posts WHERE space = ?1 AND status = 'waiting' ORDER BY plan_day, plan_time LIMIT 1").bind(me.space).first();
  return { posts: r.n, days: r.days, first: f.title };
}
export async function startPlan(env, me, start) {
  if (!/^\d{4}-\d\d-\d\d$/.test(start || "")) throw new Oops("Choose a start date.");
  if (start <= toLocal(Date.now(), me.tz).slice(0, 10)) throw new Oops("Choose tomorrow or later.");
  if (!(await env.APDB.prepare("SELECT 1 FROM accounts WHERE space = ?1 AND status = 'ok' LIMIT 1").bind(me.space).first())) throw new Oops("Connect YouTube or Facebook first, under Accounts.");
  const slots = (await env.APDB.prepare("SELECT DISTINCT plan_day AS d, plan_time AS t FROM posts WHERE space = ?1 AND status = 'waiting'").bind(me.space).all()).results;
  if (!slots.length) throw new Oops("There's no series waiting to start.");
  const now = Date.now(), base = Date.parse(start + "T00:00:00Z");
  await env.APDB.batch(slots.map(s => env.APDB.prepare("UPDATE posts SET status = 'scheduled', due = ?4, updated = ?5 WHERE space = ?1 AND status = 'waiting' AND plan_day = ?2 AND plan_time = ?3")
    .bind(me.space, s.d, s.t, toUtc(new Date(base + (s.d - 1) * DAY).toISOString().slice(0, 10) + " " + s.t, me.tz), now)));
  return { ok: true };
}
