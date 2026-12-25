// Posts: saving, changing and listing them. Used by both the website and AI assistants.
import { DAY, MIN, Oops, origin, signLink, toLocal, toUtc } from "./util.js";

export const PLATFORMS = { youtube: "YouTube", facebook: "Facebook", tiktok: "TikTok" }; // add a platform here, in publish.js and in connect.js
export const text = (v, max, what) => { const s = String(v ?? "").trim(); if (s.length > max) throw new Oops(`${what} is too long (${s.length} of ${max} characters).`); return s; };

// The words for one platform: its own version if there is one, otherwise the main caption.
export const words = (post, platform) => JSON.parse(post.texts || "{}")[platform] || post.caption;

// Videos are either a public https link or a file uploaded to our own storage ("r2:<space>/<id>").
export async function mediaInfo(env, media) {
  if (media.startsWith("r2:")) {
    const o = await env.APMEDIA.head(media.slice(3));
    if (!o) throw new Oops("The uploaded video is no longer in storage. Please upload it again.");
    return { size: o.size, open: async (from, to) => (await env.APMEDIA.get(media.slice(3), { range: { offset: from, length: (to ?? o.size) - from } })).body };
  }
  const head = { "accept-encoding": "identity" };
  const r = await fetch(media, { method: "HEAD", headers: head, signal: AbortSignal.timeout(20e3) }).catch(() => null);
  const size = r && r.ok ? Number(r.headers.get("content-length")) : 0;
  if (!size) throw new Oops("The video link couldn't be opened. It must be a direct, public link to the video file.");
  if (/^(text|image)\//.test(r.headers.get("content-type") || "")) throw new Oops("That link opens a web page or picture, not a video file.");
  return { size, open: async (from, to = size) => { // the bytes from "from" up to, not including, "to"
    const some = from > 0 || to < size;
    const g = await fetch(media, { headers: some ? { ...head, range: `bytes=${from}-${to - 1}` } : head });
    if (g.status !== (some ? 206 : 200)) { await g.body?.cancel(); throw new Error("video source answered " + g.status); }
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
// The first usual posting time with nothing scheduled for it. Skip holds times just taken in the same request.
export async function nextFree(env, me, skip = []) {
  const slots = JSON.parse(me.slots), now = Date.now(); if (!slots.length) return null;
  const taken = new Set([...skip, ...(await env.APDB.prepare("SELECT due FROM posts WHERE space = ?1 AND status IN ('scheduled', 'working') AND due > ?2").bind(me.space, now).all()).results.map(r => toLocal(r.due, me.tz))]);
  const first = Date.parse(toLocal(now, me.tz).slice(0, 10));
  for (let d = 0; d < 365; d++) for (const s of slots) {
    const at = new Date(first + d * DAY).toISOString().slice(0, 10) + " " + s;
    if (!taken.has(at) && toUtc(at, me.tz) > now + 10 * MIN) return at;
  }
  return null;
}
async function dueFrom(env, me, when) {
  if (when === "draft") return null;
  if (when === "now") return Date.now();
  if (when === "next") { when = await nextFree(env, me); if (!when) throw new Oops("Add your usual posting times in Settings first."); }
  const t = toUtc(when, me.tz);
  if (t < Date.now() - MIN) throw new Oops("That time has already passed.");
  if (t > Date.now() + 366 * DAY) throw new Oops("Choose a time within the next year.");
  return t;
}
async function clean(env, me, b, old) {
  const has = k => b[k] !== undefined;
  const p = { ...old }, draft = b.when === "draft" || (old?.status === "draft" && !has("when")); // a draft may be unfinished
  if (has("kind") || !old) p.kind = b.kind === "short" ? "short" : b.kind === "video" ? "video" : (() => { throw new Oops("Choose Short / Reel or full video."); })();
  if (has("title") || !old) p.title = text(b.title, 100, "The title");
  if (!p.title && !draft) throw new Oops("Add a title.");
  if (/[<>]/.test(p.title)) throw new Oops("YouTube doesn't allow < or > in titles.");
  if (has("caption") || !old) p.caption = text(b.caption, 5000, "The caption");
  if (/[<>]/.test(p.caption)) throw new Oops("YouTube doesn't allow < or > in captions.");
  if (new TextEncoder().encode(p.caption).length > 5000) throw new Oops("The caption is too long for YouTube.");
  if (has("texts") || !old) {
    const t = {};
    for (const [k, name] of Object.entries(PLATFORMS)) { const s = text(b.texts?.[k], k === "tiktok" ? 2200 : 5000, `The ${name} caption`); if (s) t[k] = s; }
    if (/[<>]/.test(t.youtube || "")) throw new Oops("YouTube doesn't allow < or > in captions.");
    if (new TextEncoder().encode(t.youtube || "").length > 5000) throw new Oops("The YouTube caption is too long.");
    p.texts = JSON.stringify(t);
  }
  if (has("tags") || !old) {
    const t = (Array.isArray(b.tags) ? b.tags : String(b.tags || "").split(",")).map(x => String(x).trim().replace(/[<>,"]/g, "")).filter(Boolean);
    if (t.reduce((n, x) => n + x.length + 3, 0) > 500) throw new Oops("Too many tags. YouTube allows about 500 characters in total.");
    p.tags = JSON.stringify(t);
  }
  if (has("kids") || !old) p.kids = b.kids === true ? 1 : b.kids === false ? 0 : -1; // -1: not answered yet
  if (p.kids === -1 && !draft) throw new Oops("Say whether the video is made for kids.");
  if (has("thumb") || !old) p.thumb = link(b.thumb, "The thumbnail", me.space, true);
  if (has("media") || !old) { p.media = link(b.media, "The video", me.space, draft); if (p.media) await mediaInfo(env, p.media); }
  if (!p.media && !draft) throw new Oops("Choose a video.");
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
  const p = await clean(env, me, b, null), due = await dueFrom(env, me, b.when), now = Date.now(), draft = b.when === "draft";
  if (!draft && !(await env.APDB.prepare("SELECT 1 FROM accounts WHERE space = ?1 AND status != 'choose' LIMIT 1").bind(me.space).first())) throw new Oops("Connect an account first, under Accounts.");
  // The same video asked for twice in ten minutes is a repeated request, not a second post.
  const twin = !draft && await env.APDB.prepare("SELECT id FROM posts WHERE space = ?1 AND media = ?2 AND title = ?3 AND status IN ('scheduled', 'working') AND created > ?4").bind(me.space, p.media, p.title, now - 10 * MIN).first();
  if (twin) return getPost(env, me, twin.id);
  const id = crypto.randomUUID();
  await env.APDB.prepare("INSERT INTO posts (id, space, kind, title, caption, tags, media, thumb, kids, accounts, due, status, created, updated, texts) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?13, ?12, ?12, ?14)")
    .bind(id, me.space, p.kind, p.title, p.caption, p.tags, p.media, p.thumb, p.kids, p.accounts, due, now, draft ? "draft" : "scheduled", p.texts).run();
  return getPost(env, me, id);
}

async function row(env, me, id) {
  const p = await env.APDB.prepare("SELECT * FROM posts WHERE id = ?1 AND space = ?2").bind(String(id), me.space).first();
  if (!p) throw new Oops("That post doesn't exist.", 404);
  return p;
}
const NOT_STARTED = "('draft', 'scheduled', 'missed', 'cancelled')";
export async function updatePost(env, me, id, b) {
  const old = await row(env, me, id), p = await clean(env, me, b, old);
  const move = b.when !== undefined, due = move ? await dueFrom(env, me, b.when) : old.due;
  // The status is checked again inside the write, so a post that has just started can't be changed underneath itself.
  const r = await env.APDB.prepare(`UPDATE posts SET kind = ?3, title = ?4, caption = ?5, tags = ?6, media = ?7, thumb = ?8, kids = ?9, accounts = ?10, due = ?11, status = COALESCE(?12, status), error = '', updated = ?13, texts = ?14 WHERE id = ?1 AND space = ?2 AND status IN ${NOT_STARTED}`)
    .bind(old.id, me.space, p.kind, p.title, p.caption, p.tags, p.media, p.thumb, p.kids, p.accounts, due, move ? (b.when === "draft" ? "draft" : "scheduled") : null, Date.now(), p.texts).run();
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
  drafts: ["status = 'draft'", "updated DESC"],
};
export async function listPosts(env, me, view, max = 20) {
  const [where, order] = VIEWS[view] || VIEWS.next;
  const n = Math.min(Math.max(1, Math.floor(+max) || 20), 100);
  const posts = (await env.APDB.prepare(`SELECT * FROM posts WHERE space = ?1 AND ${where} ORDER BY ${order} LIMIT ?2`).bind(me.space, n).all()).results;
  const t = (await env.APDB.prepare(`SELECT t.post, t.status, t.url, t.error, t.platform, a.name FROM targets t JOIN (SELECT id FROM posts WHERE space = ?1 AND ${where} ORDER BY ${order} LIMIT ?2) p ON p.id = t.post LEFT JOIN accounts a ON a.id = t.account`).bind(me.space, n).all()).results;
  return posts.map(p => show(p, t.filter(x => x.post === p.id), me));
}
// Everything in one month, as light rows for the calendar.
export async function calendar(env, me, month) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month || "")) throw new Oops("Choose a month.");
  const [y, m] = month.split("-").map(Number), from = toUtc(month + "-01 00:00", me.tz), to = toUtc(new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 10) + " 00:00", me.tz);
  const r = (await env.APDB.prepare("SELECT id, title, due, status FROM posts WHERE space = ?1 AND due >= ?2 AND due < ?3 AND status NOT IN ('cancelled', 'draft') ORDER BY due LIMIT 500").bind(me.space, from, to).all()).results;
  return r.map(p => ({ id: p.id, title: p.title, when: toLocal(p.due, me.tz), status: p.status }));
}
export async function getPost(env, me, id) {
  const p = await row(env, me, id);
  const t = (await env.APDB.prepare("SELECT t.status, t.url, t.error, t.platform, a.name FROM targets t LEFT JOIN accounts a ON a.id = t.account WHERE t.post = ?1").bind(p.id).all()).results;
  return show(p, t, me);
}
function show(p, targets, me) {
  return {
    id: p.id, kind: p.kind, title: p.title, caption: p.caption, tags: JSON.parse(p.tags), media: p.media, thumb: p.thumb, kids: p.kids < 0 ? null : !!p.kids, texts: JSON.parse(p.texts),
    accounts: p.accounts ? JSON.parse(p.accounts) : null, when: p.due ? toLocal(p.due, me.tz) : null, status: p.status, error: p.error,
    results: targets.map(t => ({ platform: PLATFORMS[t.platform] || t.platform, account: t.name || "", status: t.status, url: t.url, error: t.error })),
  };
}
