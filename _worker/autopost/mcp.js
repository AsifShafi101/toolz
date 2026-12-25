// Lets Claude and other AI assistants use Autopost (MCP over HTTP), with OAuth sign-in.
// Speaks the stateless 2026-07-28 protocol and the older versions that start with "initialize".
import { DAY, HOUR, MIN, Oops, b64u, hash, json, limit, mcpUrl, origin, peekOnce, putOnce, rand, sha256, takeOnce, toLocal } from "./util.js";
import { cancelPost, createPost, listAccounts, listPosts, retryPost, updatePost } from "./posts.js";
import { userById } from "./auth.js";

const NEW = "2026-07-28", OLD = ["2025-11-25", "2025-06-18", "2025-03-26"];
const SCOPE = "posts";
const INFO = { name: "autopost", title: "Autopost", version: "1.0.0" };
const HELP = "Autopost publishes videos to the person's own YouTube, Facebook and TikTok accounts. YouTube and Facebook posts are public once they go out. A TikTok video arrives in the person's TikTok inbox as a draft, and they add the caption and post it there. So show the person the title, caption, accounts and time and get their yes before scheduling, changing or retrying a post. Drafts are safe to save without asking, because they never go out by themselves. Times are on the clock in the person's own time zone, which list_accounts returns.";

const S = (description, extra = {}) => ({ type: "string", description, ...extra });
const fields = {
  type: S("short for a vertical YouTube Short and Facebook Reel or TikTok; video for a normal video", { enum: ["short", "video"] }),
  video_url: S("Direct, public https link to the video file"),
  title: S("Title, up to 100 characters"),
  caption: S("Description or caption, including any hashtags"),
  made_for_kids: { type: "boolean", description: "Whether the video is made for children. This is a legal declaration to YouTube, so ask the person if it isn't clear." },
  captions: { type: "object", description: "Different captions for single platforms. Any left out use the main caption.", properties: { youtube: S("YouTube description"), facebook: S("Facebook caption"), tiktok: S("TikTok caption, up to 2,200 characters") }, additionalProperties: false },
  time: S('"now", "next" for the next free usual posting time, "draft" to save it without scheduling, or a local time such as 2027-01-05 16:00'),
  tags: { type: "array", items: { type: "string" }, description: "YouTube tags" },
  thumbnail_url: S("Direct https link to a JPG or PNG thumbnail under 2 MB"),
  account_ids: { type: "array", items: { type: "string" }, description: "Account ids from list_accounts. Leave out to use every connected account." },
};
const id = { post_id: S("The post's id, from list_posts") };
const tool = (name, title, description, properties, required, hints) => ({ name, title, description, inputSchema: { type: "object", properties, required, additionalProperties: false }, annotations: { title, ...hints } });
const TOOLS = [
  tool("list_accounts", "List accounts", "Lists the connected YouTube, Facebook and TikTok accounts, the time zone, the current local time, the usual posting times and the person's rules for captions.", {}, [], { readOnlyHint: true, openWorldHint: false }),
  tool("list_posts", "List posts", "Lists posts: upcoming, needs_attention (failed, missed or unconfirmed), posted or drafts.", { view: S("Which posts", { enum: ["upcoming", "needs_attention", "posted", "drafts"] }), limit: { type: "integer", minimum: 1, maximum: 100 } }, ["view"], { readOnlyHint: true, openWorldHint: false }),
  tool("schedule_post", "Schedule a post", "Schedules a public post, posts within about five minutes when time is now, or saves a draft. A draft needs only the type, title, caption and time.", fields, ["type", "title", "caption", "time"], { readOnlyHint: false, destructiveHint: false, openWorldHint: true }),
  tool("update_post", "Change a post", "Changes a post that hasn't started. Send only what should change.", { ...id, ...fields }, ["post_id"], { readOnlyHint: false, destructiveHint: true, openWorldHint: true }),
  tool("cancel_post", "Cancel a post", "Cancels a post that hasn't started. It can't remove something already published.", id, ["post_id"], { readOnlyHint: false, destructiveHint: true, openWorldHint: false }),
  tool("retry_post", "Try a post again", "Tries a failed or missed post again. Accounts that already have it are skipped.", { ...id, confirmed_not_posted: { type: "boolean", description: "Set to true only after the person has looked at the account and told you an unconfirmed post is not there." } }, ["post_id"], { readOnlyHint: false, destructiveHint: false, openWorldHint: true }),
];
const toPost = a => {
  const m = { type: "kind", video_url: "media", title: "title", caption: "caption", captions: "texts", made_for_kids: "kids", time: "when", tags: "tags", thumbnail_url: "thumb", account_ids: "accounts" }, o = {};
  for (const [k, v] of Object.entries(m)) if (a[k] !== undefined) o[v] = a[k];
  return o;
};
async function run(env, me, name, a) {
  if (name === "list_accounts") return { time_zone: me.tz, local_time: toLocal(Date.now(), me.tz), usual_times: JSON.parse(me.slots), caption_rules: me.rules, caption_ending: me.ending, accounts: await listAccounts(env, me) };
  if (name === "list_posts") return { posts: await listPosts(env, me, { upcoming: "next", needs_attention: "attention", posted: "posted", drafts: "drafts" }[a.view], a.limit) };
  if (name === "schedule_post") return createPost(env, me, toPost(a));
  if (name === "update_post") return updatePost(env, me, a.post_id, toPost(a));
  if (name === "cancel_post") return cancelPost(env, me, a.post_id);
  if (name === "retry_post") return retryPost(env, me, a.post_id, a.confirmed_not_posted);
}

export async function mcp(request, env) {
  const o = request.headers.get("origin");
  if (o && o !== origin(env)) return json(403, { error: "This address is for AI assistants, not other websites." });
  const m = /^Bearer (.+)$/i.exec(request.headers.get("authorization") || "");
  const t = m && await env.APDB.prepare("SELECT user FROM tokens WHERE hash = ?1 AND kind = 'access' AND expires > ?2").bind(await hash(m[1]), Date.now()).first();
  const me = t && await userById(env, t.user);
  if (!me) return json(401, { error: "Sign in to Autopost first." }, { "www-authenticate": `Bearer resource_metadata="${origin(env)}/.well-known/oauth-protected-resource/autopost/mcp", scope="${SCOPE}"${m ? ', error="invalid_token"' : ""}` });
  if (request.method !== "POST") return json(405, { error: "Use POST." }, { allow: "POST" });

  const q = await request.json().catch(() => null);
  const fail = (status, code, message, data) => json(status, { jsonrpc: "2.0", id: q?.id ?? null, error: { code, message, ...(data ? { data } : {}) } });
  if (!q || Array.isArray(q) || q.jsonrpc !== "2.0" || typeof q.method !== "string") return fail(400, -32600, "Send one JSON-RPC message.");
  if (q.id === undefined) return new Response(null, { status: 202 });

  const inBody = q.params?._meta?.["io.modelcontextprotocol/protocolVersion"], inHead = request.headers.get("mcp-protocol-version"), v = inBody || inHead;
  const modern = !!inBody || inHead === NEW;
  if (v && v !== NEW && !OLD.includes(v)) return fail(400, -32022, "Unsupported protocol version", { supported: [NEW, ...OLD], requested: v });
  if (modern) {
    let named = request.headers.get("mcp-name"); const b = /^=\?base64\?(.*)\?=$/.exec(named || "");
    if (b) try { named = new TextDecoder().decode(Uint8Array.from(atob(b[1]), c => c.charCodeAt(0))); } catch { named = null; }
    if (inBody !== inHead || request.headers.get("mcp-method") !== q.method || (q.method === "tools/call" && named !== q.params?.name)) return fail(400, -32020, "Header mismatch");
  }
  const ok = result => json(200, { jsonrpc: "2.0", id: q.id, result: modern ? { resultType: "complete", ...result, _meta: { "io.modelcontextprotocol/serverInfo": INFO } } : result });
  const cache = modern ? { ttlMs: HOUR, cacheScope: "private" } : {};

  if (q.method === "server/discover") return ok({ supportedVersions: [NEW, ...OLD], capabilities: { tools: {} }, instructions: HELP, ...cache });
  if (q.method === "initialize") return ok({ protocolVersion: OLD.includes(q.params?.protocolVersion) ? q.params.protocolVersion : OLD[0], capabilities: { tools: {} }, serverInfo: INFO, instructions: HELP });
  if (q.method === "ping" && !modern) return ok({});
  if (q.method === "tools/list") return ok({ tools: TOOLS, ...cache });
  if (q.method === "tools/call") {
    const def = TOOLS.find(x => x.name === q.params?.name), a = q.params?.arguments || {};
    if (!def) return fail(modern ? 400 : 200, -32602, "Unknown tool");
    try {
      const missing = def.inputSchema.required.filter(k => a[k] === undefined), extra = Object.keys(a).filter(k => !(k in def.inputSchema.properties));
      if (missing.length || extra.length) throw new Oops(missing.length ? "Missing: " + missing.join(", ") : "Not recognised: " + extra.join(", "));
      const out = await run(env, me, def.name, a);
      return ok({ content: [{ type: "text", text: JSON.stringify(out) }], structuredContent: out, isError: false });
    } catch (e) {
      if (!(e instanceof Oops)) console.error("autopost mcp", e && e.message);
      return ok({ content: [{ type: "text", text: e instanceof Oops ? e.message : "Something went wrong in Autopost." }], isError: true });
    }
  }
  return fail(modern ? 404 : 200, -32601, "Method not found");
}

// ---------- OAuth: how an assistant gets permission ----------
export function metadata(path, env) {
  const o = origin(env);
  if (path === "/.well-known/oauth-protected-resource" || path === "/.well-known/oauth-protected-resource/autopost/mcp")
    return json(200, { resource: mcpUrl(env), resource_name: "Autopost", authorization_servers: [o], scopes_supported: [SCOPE], bearer_methods_supported: ["header"] });
  if (path === "/.well-known/oauth-authorization-server")
    return json(200, {
      issuer: o, authorization_endpoint: o + "/api/autopost/oauth/authorize", token_endpoint: o + "/api/autopost/oauth/token", registration_endpoint: o + "/api/autopost/oauth/register",
      response_types_supported: ["code"], grant_types_supported: ["authorization_code", "refresh_token"], token_endpoint_auth_methods_supported: ["none"], code_challenge_methods_supported: ["S256"],
      scopes_supported: [SCOPE, "offline_access"], client_id_metadata_document_supported: true, authorization_response_iss_parameter_supported: true,
    });
  return json(404, { error: "Not found" });
}
const loopback = u => u.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname);
function goodRedirect(s) { try { const u = new URL(s); return !u.hash && !u.username && (u.protocol === "https:" || loopback(u)); } catch { return false; } }
export function redirectAllowed(asked, listed) {
  if (!goodRedirect(asked)) return false;
  if (listed.includes(asked)) return true;
  const a = new URL(asked);
  return loopback(a) && listed.some(l => { try { const u = new URL(l); return loopback(u) && u.hostname === a.hostname && u.pathname === a.pathname && u.search === a.search; } catch { return false; } });
}
const cleanName = s => String(s || "An AI assistant").replace(/[^\p{L}\p{N} .,'()&+-]/gu, "").trim().slice(0, 60) || "An AI assistant";
async function client(env, cid) {
  if (/^https:\/\//.test(cid || "")) { // the assistant describes itself in a document at its own address
    const u = new URL(cid);
    if (u.pathname === "/" || u.hash || u.username || cid.length > 500) throw new Oops("That assistant couldn't be identified.");
    const r = await fetch(cid, { headers: { accept: "application/json" }, redirect: "manual", signal: AbortSignal.timeout(6000) }).catch(() => null);
    if (!r || r.status !== 200 || Number(r.headers.get("content-length") || 0) > 65536) throw new Oops("That assistant couldn't be identified.");
    const d = await r.json().catch(() => ({}));
    if (d.client_id !== cid || !Array.isArray(d.redirect_uris)) throw new Oops("That assistant couldn't be identified.");
    return { id: cid, name: cleanName(d.client_name || u.hostname), redirects: d.redirect_uris };
  }
  const c = await env.APDB.prepare("SELECT * FROM clients WHERE id = ?1").bind(cid || "").first();
  if (!c) throw new Oops("That assistant isn't registered. Remove the connector and add it again.");
  return { ...c, redirects: JSON.parse(c.redirects) };
}
const oauthError = (error, description, status = 400) => json(status, { error, error_description: description });

export async function oauth(path, request, env, url) {
  if (path === "register" && request.method === "POST") {
    await limit(env, request, "register", 60, HOUR);
    const b = await request.json().catch(() => ({})), r = b.redirect_uris;
    if (!Array.isArray(r) || !r.length || r.length > 10 || !r.every(x => typeof x === "string" && x.length < 500 && goodRedirect(x))) return oauthError("invalid_redirect_uri", "Use https or loopback redirect addresses.");
    const cid = "ap_" + rand(18), name = cleanName(b.client_name);
    await env.APDB.prepare("INSERT INTO clients (id, name, redirects, created) VALUES (?1, ?2, ?3, ?4)").bind(cid, name, JSON.stringify(r), Date.now()).run();
    return json(201, { client_id: cid, client_name: name, redirect_uris: r, grant_types: ["authorization_code", "refresh_token"], response_types: ["code"], token_endpoint_auth_method: "none" });
  }
  if (path === "authorize" && request.method === "GET") {
    await limit(env, request, "authorize", 60, HOUR);
    const q = url.searchParams, c = await client(env, q.get("client_id")), to = q.get("redirect_uri");
    if (!redirectAllowed(to, c.redirects)) throw new Oops("The assistant asked to return to an address it didn't register.");
    const bad = q.get("response_type") !== "code" || q.get("code_challenge_method") !== "S256" || !/^[\w-]{43}$/.test(q.get("code_challenge") || "") ? "invalid_request" : q.get("resource") && q.get("resource").replace(/\/$/, "") !== mcpUrl(env) ? "invalid_target" : "";
    if (bad) return Response.redirect(answer(env, to, q.get("state"), { error: bad }), 302);
    const ask = await putOnce(env, "ask", { client: c.id, name: c.name, to, state: q.get("state"), challenge: q.get("code_challenge") }, 15 * MIN);
    return new Response(null, { status: 302, headers: { location: `${origin(env)}/autopost/?assistant=${ask}`, "cache-control": "no-store" } });
  }
  if (path === "token" && request.method === "POST") {
    const f = new URLSearchParams(await request.text()), now = Date.now();
    if (f.get("resource") && f.get("resource").replace(/\/$/, "") !== mcpUrl(env)) return oauthError("invalid_target", "Unknown resource.");
    if (f.get("grant_type") === "authorization_code") {
      const c = await takeOnce(env, "code", f.get("code"));
      if (!c || c.client !== f.get("client_id") || c.to !== f.get("redirect_uri") || b64u(await sha256(f.get("code_verifier") || "")) !== c.challenge) return oauthError("invalid_grant", "The sign-in code isn't valid any more.");
      return issue(env, { family: crypto.randomUUID(), user: c.user, client: c.client, name: c.name });
    }
    if (f.get("grant_type") === "refresh_token") {
      const h = await hash(f.get("refresh_token") || "");
      const t = await env.APDB.prepare("UPDATE tokens SET used = 1 WHERE hash = ?1 AND kind = 'refresh' AND used = 0 AND client = ?2 AND expires > ?3 RETURNING *").bind(h, f.get("client_id") || "", now).first();
      if (t) return issue(env, t);
      // An old refresh token coming back may mean it was copied, so that connection is ended.
      const old = await env.APDB.prepare("SELECT family FROM tokens WHERE hash = ?1 AND used = 1").bind(h).first();
      if (old) await env.APDB.prepare("DELETE FROM tokens WHERE family = ?1").bind(old.family).run();
      return oauthError("invalid_grant", "Please connect again.");
    }
    return oauthError("unsupported_grant_type", "Use authorization_code or refresh_token.");
  }
  return json(404, { error: "Not found" });
}
function answer(env, to, state, extra) {
  const u = new URL(to);
  for (const [k, v] of Object.entries({ ...extra, ...(state ? { state } : {}), iss: origin(env) })) u.searchParams.set(k, v);
  return u.href;
}
async function issue(env, g) {
  const access = rand(), refresh = rand(), now = Date.now();
  const add = async (tok, kind, ttl) => env.APDB.prepare("INSERT INTO tokens (hash, kind, family, user, client, name, expires) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)").bind(await hash(tok), kind, g.family, g.user, g.client, g.name, now + ttl);
  await env.APDB.batch([await add(access, "access", HOUR), await add(refresh, "refresh", 90 * DAY)]);
  return json(200, { access_token: access, token_type: "Bearer", expires_in: 3600, refresh_token: refresh, scope: SCOPE });
}
export async function askInfo(env, token) {
  const a = await peekOnce(env, "ask", token);
  if (!a) throw new Oops("This request has expired. Start again from your assistant.");
  return { name: a.name, host: new URL(a.to).host };
}
export async function answerAsk(env, me, token, yes) {
  const a = await takeOnce(env, "ask", token);
  if (!a) throw new Oops("This request has expired. Start again from your assistant.");
  if (!yes) return { go: answer(env, a.to, a.state, { error: "access_denied" }) };
  const code = await putOnce(env, "code", { user: me.id, client: a.client, name: a.name, to: a.to, challenge: a.challenge }, 5 * MIN);
  return { go: answer(env, a.to, a.state, { code }) };
}
export async function assistants(env, me) {
  return (await env.APDB.prepare("SELECT family AS id, name FROM tokens WHERE user = ?1 AND kind = 'refresh' AND used = 0 AND expires > ?2 ORDER BY name").bind(me.id, Date.now()).all()).results;
}
export async function removeAssistant(env, me, family) {
  await env.APDB.prepare("DELETE FROM tokens WHERE family = ?1 AND user = ?2").bind(String(family), me.id).run();
}
