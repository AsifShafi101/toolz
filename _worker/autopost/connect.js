// Connecting YouTube channels, Facebook Pages and TikTok accounts through each platform's own approval page.
import { GRAPH, MIN, Oops, hosts, origin, putOnce, seal, takeOnce, unseal } from "./util.js";

const KEYS = { googleId: /^[\w.-]+\.apps\.googleusercontent\.com$/, googleSecret: /^[\w-]{10,200}$/, metaId: /^\d{5,25}$/, metaSecret: /^[0-9a-f]{32}$/i, tiktokKey: /^\w{8,64}$/, tiktokSecret: /^\w{16,128}$/ };
export async function readSetup(env) {
  const rows = (await env.APDB.prepare("SELECT key, value FROM setup").all()).results, out = {};
  for (const r of rows) out[r.key] = await unseal(env, r.value);
  return out;
}
export async function saveSetup(env, b) {
  const s = [];
  for (const [k, ok] of Object.entries(KEYS)) {
    if (b[k] === undefined) continue;
    const v = String(b[k]).trim();
    if (!ok.test(v)) throw new Oops({ googleId: "The Google client ID should end in .apps.googleusercontent.com.", googleSecret: "Check the Google client secret.", metaId: "The Meta app ID is a number.", metaSecret: "The Meta app secret is 32 letters and numbers.", tiktokKey: "Check the TikTok client key.", tiktokSecret: "Check the TikTok client secret." }[k]);
    s.push(env.APDB.prepare("INSERT INTO setup (key, value) VALUES (?1, ?2) ON CONFLICT(key) DO UPDATE SET value = ?2").bind(k, await seal(env, v)));
  }
  if (s.length) await env.APDB.batch(s);
}
const back = (env, which) => `${origin(env)}/api/autopost/callback/${which}`;
export const callbacks = env => ({ google: back(env, "google"), facebook: back(env, "facebook"), tiktok: back(env, "tiktok") });

export async function startConnect(env, me, which) {
  const app = await readSetup(env), H = hosts;
  if (which === "google") {
    if (!app.googleId || !app.googleSecret) throw new Oops("Add the Google app details first.");
    const state = await putOnce(env, "connect", { user: me.id, which }, 15 * MIN);
    return `${H.consent}/o/oauth2/v2/auth?` + new URLSearchParams({ client_id: app.googleId, redirect_uri: back(env, which), response_type: "code", scope: "https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly", access_type: "offline", prompt: "consent", state });
  }
  if (which === "facebook") {
    if (!app.metaId || !app.metaSecret) throw new Oops("Add the Meta app details first.");
    const state = await putOnce(env, "connect", { user: me.id, which }, 15 * MIN);
    return `${H.facebook}/${GRAPH}/dialog/oauth?` + new URLSearchParams({ client_id: app.metaId, redirect_uri: back(env, which), response_type: "code", scope: "pages_show_list,pages_read_engagement,pages_manage_posts", state });
  }
  if (which === "tiktok") {
    if (!app.tiktokKey || !app.tiktokSecret) throw new Oops("Add the TikTok app details first.");
    const state = await putOnce(env, "connect", { user: me.id, which }, 15 * MIN);
    return `${H.tiktokConsent}/v2/auth/authorize/?` + new URLSearchParams({ client_key: app.tiktokKey, redirect_uri: back(env, which), response_type: "code", scope: "user.info.basic,video.upload", state });
  }
  throw new Oops("Unknown platform.", 404);
}
const saveAccount = async (env, me, platform, ext, name, secret, status) => env.APDB.prepare(
  "INSERT INTO accounts (id, space, platform, ext, name, secret, status, created) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8) ON CONFLICT(space, platform, ext) DO UPDATE SET name = ?5, secret = ?6, status = CASE WHEN status = 'choose' THEN ?7 ELSE 'ok' END")
  .bind(crypto.randomUUID(), me.space, platform, String(ext), String(name).slice(0, 100), await seal(env, secret), status, Date.now()).run();
// TikTok's keys last a day; the refresh key lasts a year and can change each time it is used.
export async function tiktokKeys(app, grant) {
  const r = await fetch(hosts.tiktok + "/v2/oauth/token/", { method: "POST", body: new URLSearchParams({ client_key: app.tiktokKey || "", client_secret: app.tiktokSecret || "", ...grant }) });
  const j = await r.json().catch(() => ({}));
  if (r.ok && j.access_token) return { id: j.open_id, scope: j.scope || "", secret: { access: j.access_token, until: Date.now() + (j.expires_in || 0) * 1000, refresh: j.refresh_token } };
  return { status: r.status, error: j.error || "", message: j.error_description || j.error || "error " + r.status };
}
async function call(url, init) {
  const r = await fetch(url, init), j = await r.json().catch(() => ({}));
  if (!r.ok) { console.error("autopost connect", r.status, j.error?.message || j.error_description || j.error || ""); throw new Oops("The connection was refused: " + String(j.error?.message || j.error_description || "error " + r.status).slice(0, 200)); }
  return j;
}
export async function finishConnect(env, me, which, q) {
  const state = await takeOnce(env, "connect", q.get("state"));
  if (!state || state.user !== me.id || state.which !== which) throw new Oops("That took too long. Please try connecting again.");
  if (!q.get("code")) throw new Oops("The connection was cancelled.");
  const app = await readSetup(env), H = hosts;
  if (which === "google") {
    const t = await call(H.token + "/token", { method: "POST", body: new URLSearchParams({ client_id: app.googleId, client_secret: app.googleSecret, code: q.get("code"), grant_type: "authorization_code", redirect_uri: back(env, which) }) });
    if (!t.refresh_token || !/youtube\.upload/.test(t.scope || "")) throw new Oops("Please connect again and allow every permission Google asks for.");
    const ch = (await call(H.google + "/youtube/v3/channels?part=snippet&mine=true", { headers: { authorization: "Bearer " + t.access_token } })).items?.[0];
    if (!ch) throw new Oops("That Google account has no YouTube channel. Connect again and choose the right one.");
    await saveAccount(env, me, "youtube", ch.id, ch.snippet.title, { refresh: t.refresh_token }, "ok");
    return;
  }
  if (which === "tiktok") {
    const t = await tiktokKeys(app, { grant_type: "authorization_code", code: q.get("code"), redirect_uri: back(env, which) });
    if (!t.secret) throw new Oops("The connection was refused: " + String(t.message).slice(0, 200));
    if (!t.scope.split(",").includes("video.upload")) throw new Oops("Please connect again and allow every permission TikTok asks for.");
    const u = (await call(H.tiktok + "/v2/user/info/?fields=open_id,display_name", { headers: { authorization: "Bearer " + t.secret.access } })).data?.user;
    await saveAccount(env, me, "tiktok", t.id, u?.display_name || "TikTok", t.secret, "ok");
    return;
  }
  const g = `${H.graph}/${GRAPH}`;
  const short = await call(`${g}/oauth/access_token?` + new URLSearchParams({ client_id: app.metaId, client_secret: app.metaSecret, redirect_uri: back(env, which), code: q.get("code") }));
  const long = await call(`${g}/oauth/access_token?` + new URLSearchParams({ grant_type: "fb_exchange_token", client_id: app.metaId, client_secret: app.metaSecret, fb_exchange_token: short.access_token }));
  const pages = ((await call(`${g}/me/accounts?fields=id,name,access_token,tasks&limit=100`, { headers: { authorization: "Bearer " + long.access_token } })).data || []).filter(p => p.access_token && (!p.tasks || p.tasks.includes("CREATE_CONTENT")));
  if (!pages.length) throw new Oops("Facebook didn't share a Page you can post to. Connect again and tick your Page.");
  // One Page is used straight away. With several, the person picks which to use.
  for (const p of pages) await saveAccount(env, me, "facebook", p.id, p.name, { token: p.access_token }, pages.length === 1 ? "ok" : "choose");
}
export async function chooseAccount(env, me, id) {
  const r = await env.APDB.prepare("UPDATE accounts SET status = 'ok' WHERE id = ?1 AND space = ?2 AND status = 'choose' RETURNING platform").bind(id, me.space).first();
  if (!r) throw new Oops("That account isn't waiting to be chosen.", 404);
  await env.APDB.prepare("DELETE FROM accounts WHERE space = ?1 AND platform = ?2 AND status = 'choose'").bind(me.space, r.platform).run();
}
export async function removeAccount(env, me, id) {
  const a = await env.APDB.prepare("DELETE FROM accounts WHERE id = ?1 AND space = ?2 RETURNING platform, secret").bind(id, me.space).first();
  if (!a) throw new Oops("That account isn't connected.", 404);
  const s = await unseal(env, a.secret);
  if (a.platform === "youtube" && s) await fetch(hosts.token + "/revoke", { method: "POST", body: new URLSearchParams({ token: s.refresh }) }).then(r => r.body?.cancel()).catch(() => {});
  if (a.platform === "tiktok" && s) {
    const app = await readSetup(env);
    await fetch(hosts.tiktok + "/v2/oauth/revoke/", { method: "POST", body: new URLSearchParams({ client_key: app.tiktokKey || "", client_secret: app.tiktokSecret || "", token: s.access }) }).then(r => r.body?.cancel()).catch(() => {});
  }
}
