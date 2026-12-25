// Autopost: posts videos to YouTube, Facebook and TikTok on a schedule. Pages are in /autopost/, the database is APDB, uploads are in APMEDIA.
import { DAY, HOUR, Oops, json, mcpUrl, origin, putOnce, same, signLink, toLocal } from "./util.js";
import { authRoutes, currentUser } from "./auth.js";
import { calendar, cancelPost, createPost, getPost, listAccounts, listPosts, markPosted, nextFree, publicUrl, retryPost, text, updatePost } from "./posts.js";
import { alertText, pushKey, savePhone } from "./alerts.js";
import { ask, write } from "./ai.js";
import { callbacks, chooseAccount, finishConnect, readSetup, removeAccount, saveSetup, startConnect } from "./connect.js";
import { answerAsk, askInfo, assistants, mcp, metadata, oauth, removeAssistant } from "./mcp.js";
export { tick } from "./publish.js";

const PREFIX = "/api/autopost/";
const PART = 20 * 1024 * 1024, BIGGEST = 1024 * 1024 * 1024;
// Letting other people in is switched off until the AUTOPOST_INVITES variable is "on".
const invites = env => env.AUTOPOST_INVITES === "on";
export const isAutopost = p => p.startsWith(PREFIX) || p === "/autopost/mcp" || p.startsWith("/.well-known/oauth-");

export async function autopost(request, env, url) {
  try {
    if (!env.APDB) throw new Oops("Autopost's database isn't connected.", 503);
    if (url.pathname.startsWith("/.well-known/")) return metadata(url.pathname, env);
    if (url.pathname === "/autopost/mcp") return await mcp(request, env);
    return await route(url.pathname.slice(PREFIX.length), request, env, url);
  } catch (e) {
    if (!(e instanceof Oops)) console.error("autopost", url.pathname, e && e.stack);
    const status = e instanceof Oops ? e.status : 500, error = e instanceof Oops ? e.message : "Something went wrong. Please try again.";
    if (url.pathname.startsWith(PREFIX + "callback/") || url.pathname === PREFIX + "oauth/authorize") return new Response(null, { status: 302, headers: { location: `${origin(env)}/autopost/?error=${encodeURIComponent(error)}#accounts` } });
    return json(status, { error });
  }
}

async function route(path, request, env, url) {
  const get = request.method === "GET";
  if (path.startsWith("oauth/")) return oauth(path.slice(6), request, env, url);
  if (path.startsWith("media/") && (get || request.method === "HEAD")) return media(path.slice(6), request, env, url);
  // Everything below is for our own pages only.
  if (!get && request.headers.get("origin") !== origin(env)) throw new Oops("Please use Autopost from its own page.", 403);
  const isPart = path === "upload/part";
  const b = get || isPart ? {} : await readJson(request, path === "ai/write" ? 900000 : 200000);
  if (!get) { const r = await authRoutes(path, request, env, b); if (r) return r; }

  const me = await currentUser(request, env);
  if (path === "me" && get) return json(200, me ? { me: { name: me.name, role: me.role, tz: me.tz }, today: toLocal(Date.now(), me.tz).slice(0, 10) } : { me: null });
  if (!me) throw new Oops("Please sign in.", 401);
  const owner = () => { if (me.role !== "owner") throw new Oops("Only the owner can do this.", 403); };
  let m;

  if (path === "home" && get) {
    const [next, attention, posted, drafts, accounts, slot] = await Promise.all([listPosts(env, me, "next", 14), listPosts(env, me, "attention", 20), listPosts(env, me, "posted", 6), listPosts(env, me, "drafts", 30), listAccounts(env, me), nextFree(env, me)]);
    return json(200, { next, attention, posted, drafts, accounts, slot, ending: me.ending, ai: !!env.AI });
  }
  if (path === "calendar" && get) return json(200, { posts: await calendar(env, me, url.searchParams.get("month")) });
  if (get && (m = /^posts\/([\w-]+)$/.exec(path))) { const p = await getPost(env, me, m[1]); return json(200, { ...p, play: p.media && await publicUrl(env, p.media) }); }
  if (path === "posts" && !get) return json(200, await createPost(env, me, b));
  if (!get && (m = /^posts\/([\w-]+)(?:\/(\w+))?$/.exec(path))) {
    const act = { undefined: () => updatePost(env, me, m[1], b), cancel: () => cancelPost(env, me, m[1]), retry: () => retryPost(env, me, m[1], b.notPosted), posted: () => markPosted(env, me, m[1]) }[m[2]];
    if (act) return json(200, await act());
  }

  if (path === "ai/write" && !get) return json(200, await write(env, me, b));
  if (path === "ai/ask" && !get) return json(200, await ask(env, me, b.say));
  if (path === "settings" && get) return json(200, { slots: JSON.parse(me.slots), rules: me.rules, ending: me.ending, pushKey: await pushKey(env), owner: me.role === "owner", invites: invites(env) });
  if (path === "settings" && !get) {
    const slots = [...new Set((Array.isArray(b.slots) ? b.slots : []).map(String))].sort();
    if (slots.length > 12 || !slots.every(s => /^([01]\d|2[0-3]):[0-5]\d$/.test(s))) throw new Oops("Check the posting times.");
    await env.APDB.prepare("UPDATE spaces SET slots = ?2, rules = ?3, ending = ?4 WHERE id = ?1").bind(me.space, JSON.stringify(slots), text(b.rules, 1500, "Your rules"), text(b.ending, 300, "The ending")).run();
    return json(200, { ok: true });
  }
  if (path === "alert" && get) return json(200, await alertText(env, me));
  if (path === "phone" && !get) { await savePhone(env, me, b); return json(200, { ok: true }); }

  if (path === "accounts" && get) {
    const app = await readSetup(env);
    return json(200, { accounts: await listAccounts(env, me), assistants: await assistants(env, me), mcp: mcpUrl(env), owner: me.role === "owner", ready: { google: !!(app.googleId && app.googleSecret), facebook: !!(app.metaId && app.metaSecret), tiktok: !!(app.tiktokKey && app.tiktokSecret) }, callbacks: callbacks(env), privacy: origin(env) + "/autopost/privacy/" });
  }
  if (!get && (m = /^accounts\/([\w-]+)\/(choose|remove)$/.exec(path))) { await (m[2] === "choose" ? chooseAccount : removeAccount)(env, me, m[1]); return json(200, { ok: true }); }
  if (path === "setup" && !get) { owner(); await saveSetup(env, b); return json(200, { ok: true }); }
  if (get && (m = /^connect\/(google|facebook|tiktok)$/.exec(path))) return json(200, { go: await startConnect(env, me, m[1]) });
  if (get && (m = /^callback\/(google|facebook|tiktok)$/.exec(path))) {
    await finishConnect(env, me, m[1], url.searchParams);
    return new Response(null, { status: 302, headers: { location: origin(env) + "/autopost/?connected=1#accounts" } });
  }
  if (path === "invite" && !get) {
    if (b.who === "someone") { owner(); if (!invites(env)) throw new Oops("Autopost isn't open to other people yet.", 403); }
    const t = await putOnce(env, "invite", b.who === "someone" ? {} : { user: me.id }, b.who === "someone" ? 7 * DAY : HOUR);
    return json(200, { link: `${origin(env)}/autopost/?invite=${t}` });
  }
  if (path === "assistant" && get) return json(200, await askInfo(env, url.searchParams.get("id")));
  if (path === "assistant" && !get) return json(200, await answerAsk(env, me, b.id, b.yes === true));
  if (path === "assistant/remove" && !get) { await removeAssistant(env, me, b.id); return json(200, { ok: true }); }
  if (path.startsWith("upload/")) return upload(path.slice(7), request, env, url, me, b);
  if (path === "leave" && !get) { if (b.confirm !== "delete") throw new Oops("Not confirmed."); return leave(env, me); }
  throw new Oops("Not found", 404);
}
async function readJson(request, max) {
  const t = await request.text();
  if (t.length > max) throw new Oops("That's too much text.");
  try { return t ? JSON.parse(t) : {}; } catch { throw new Oops("That couldn't be read."); }
}

// Videos arrive in 20 MB pieces, so a phone can send a long one.
async function upload(step, request, env, url, me, b) {
  if (!env.APMEDIA) throw new Oops("Uploads aren't set up. Use a video link instead.", 503);
  const mine = k => { if (!String(k).startsWith(me.space + "/")) throw new Oops("Not found", 404); return String(k); };
  if (step === "start") {
    const image = b.type === "image/jpeg" || b.type === "image/png";
    if (!image && !/^video\/(mp4|quicktime|webm|x-m4v)$/.test(b.type || "")) throw new Oops("Choose an MP4 or MOV video.");
    if (!(b.size > 0) || b.size > (image ? 2e6 : BIGGEST)) throw new Oops(image ? "The thumbnail must be under 2 MB." : "The video must be under 1 GB.");
    const u = await env.APMEDIA.createMultipartUpload(`${me.space}/${crypto.randomUUID()}`, { httpMetadata: { contentType: b.type } });
    return json(200, { key: u.key, upload: u.uploadId, part: PART });
  }
  if (step === "part" && request.method === "PUT") {
    const q = url.searchParams, n = +q.get("n");
    if (!(n >= 1 && n <= 60) || !(Number(request.headers.get("content-length")) <= PART)) throw new Oops("That piece isn't valid.");
    const p = await env.APMEDIA.resumeMultipartUpload(mine(q.get("key")), q.get("upload")).uploadPart(n, request.body);
    return json(200, { partNumber: p.partNumber, etag: p.etag });
  }
  if (step === "finish") {
    await env.APMEDIA.resumeMultipartUpload(mine(b.key), String(b.upload)).complete(b.parts);
    return json(200, { media: "r2:" + b.key });
  }
  throw new Oops("Not found", 404);
}
async function media(key, request, env, url) {
  const e = url.searchParams.get("e"), s = url.searchParams.get("s") || "";
  if (!(Number(e) > Date.now()) || !(await same(s, await signLink(env, key, e)))) throw new Oops("This link has expired.", 403);
  const o = await env.APMEDIA.get(key, { range: request.headers }); if (!o) throw new Oops("Not found", 404);
  const h = new Headers({ "accept-ranges": "bytes", "cache-control": "private, no-store", "content-type": o.httpMetadata?.contentType || "video/mp4", "x-content-type-options": "nosniff" });
  const part = request.headers.has("range") && o.range, from = part ? o.range.offset ?? 0 : 0, len = part ? o.range.length ?? o.size - from : o.size;
  if (part) h.set("content-range", `bytes ${from}-${from + len - 1}/${o.size}`);
  h.set("content-length", String(len));
  return new Response(request.method === "HEAD" ? null : o.body, { status: part ? 206 : 200, headers: h });
}
// Deletes a person's whole space: posts, connections, sign-ins and uploads.
async function leave(env, me) {
  for (const a of await listAccounts(env, me)) await removeAccount(env, me, a.id);
  if (env.APMEDIA) for (let l; (l = await env.APMEDIA.list({ prefix: me.space + "/", limit: 1000 })).objects.length;) await env.APMEDIA.delete(l.objects.map(o => o.key));
  const users = "(SELECT id FROM users WHERE space = ?1)";
  await env.APDB.batch([
    `DELETE FROM targets WHERE post IN (SELECT id FROM posts WHERE space = ?1)`, `DELETE FROM posts WHERE space = ?1`,
    `DELETE FROM tokens WHERE user IN ${users}`, `DELETE FROM sessions WHERE user IN ${users}`, `DELETE FROM phones WHERE user IN ${users}`, `DELETE FROM ai_use WHERE space = ?1`, `DELETE FROM passkeys WHERE user IN ${users}`,
    `DELETE FROM users WHERE space = ?1`, `DELETE FROM spaces WHERE id = ?1`,
  ].map(q => env.APDB.prepare(q).bind(me.space)));
  return json(200, { ok: true });
}
