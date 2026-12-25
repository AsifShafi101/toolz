// Shared helpers for Autopost: responses, encryption, one-time records, time zones.
export const MIN = 60e3, HOUR = 60 * MIN, DAY = 24 * HOUR;
export const origin = env => env.AUTOPOST_ORIGIN || "https://etoolbox.co.uk";
export const mcpUrl = env => origin(env) + "/autopost/mcp";
export const hosts = {
  google: "https://www.googleapis.com", token: "https://oauth2.googleapis.com", consent: "https://accounts.google.com",
  graph: "https://graph.facebook.com", rupload: "https://rupload.facebook.com", facebook: "https://www.facebook.com",
  tiktok: "https://open.tiktokapis.com", tiktokConsent: "https://www.tiktok.com",
};
export const GRAPH = "v26.0";

export function json(status, body, headers = {}) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...headers } });
}
// An error whose message is safe and useful to show to the person.
export class Oops extends Error { constructor(message, status = 400) { super(message); this.status = status; } }

const te = new TextEncoder(), td = new TextDecoder();
export const b64u = buf => { let s = ""; for (const b of new Uint8Array(buf)) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
export const unb64u = s => Uint8Array.from(atob(String(s).replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
export const rand = (n = 32) => b64u(crypto.getRandomValues(new Uint8Array(n)));
export const sha256 = data => crypto.subtle.digest("SHA-256", typeof data === "string" ? te.encode(data) : data);
export const hash = async s => b64u(await sha256(String(s)));
export async function same(a, b) { return crypto.subtle.timingSafeEqual(await sha256(String(a)), await sha256(String(b))); }

export function masterKey(env) {
  const k = String(env.AUTOPOST_KEY || env.ADMIN_TOKEN || "").trim();
  if (k.length < 16) throw new Oops("Autopost needs the ADMIN_TOKEN secret (16+ characters) on the toolz Worker in Cloudflare.", 503);
  return k;
}
async function derive(env, info, alg, uses) {
  const base = await crypto.subtle.importKey("raw", te.encode(masterKey(env)), "HKDF", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt: te.encode("autopost-v1"), info: te.encode(info) }, base, alg, false, uses);
}
const aes = env => derive(env, "secrets", { name: "AES-GCM", length: 256 }, ["encrypt", "decrypt"]);
export async function seal(env, value) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  return b64u(iv) + "." + b64u(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aes(env), te.encode(JSON.stringify(value))));
}
export async function unseal(env, text) {
  try {
    const [iv, data] = text.split(".");
    return JSON.parse(td.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64u(iv) }, await aes(env), unb64u(data))));
  } catch { return null; } // the admin key was changed, so saved sign-ins can't be read any more
}
const macKey = env => derive(env, "links", { name: "HMAC", hash: "SHA-256", length: 256 }, ["sign", "verify"]);
export async function signLink(env, key, expires) { return b64u(await crypto.subtle.sign("HMAC", await macKey(env), te.encode(key + "|" + expires))); }

// Single-use records: sign-in challenges, invites, connection states, OAuth codes.
export async function putOnce(env, kind, data, ttl) {
  const token = rand();
  await env.APDB.prepare("INSERT INTO once (hash, kind, data, expires) VALUES (?1, ?2, ?3, ?4)").bind(await hash(token), kind, JSON.stringify(data), Date.now() + ttl).run();
  return token;
}
export async function takeOnce(env, kind, token) {
  const r = await env.APDB.prepare("DELETE FROM once WHERE hash = ?1 AND kind = ?2 RETURNING data, expires").bind(await hash(token || ""), kind).first();
  return r && r.expires > Date.now() ? JSON.parse(r.data) : null;
}
export async function peekOnce(env, kind, token) {
  const r = await env.APDB.prepare("SELECT data FROM once WHERE hash = ?1 AND kind = ?2 AND expires > ?3").bind(await hash(token || ""), kind, Date.now()).first();
  return r ? JSON.parse(r.data) : null;
}
// Counts attempts per connection; throws once there are too many.
export async function limit(env, request, what, max, ttl) {
  const key = what + ":" + (await hash(request.headers.get("cf-connecting-ip") || "local")), now = Date.now();
  const r = await env.APDB.prepare("INSERT INTO limits (key, n, expires) VALUES (?1, 1, ?2) ON CONFLICT(key) DO UPDATE SET n = CASE WHEN expires < ?3 THEN 1 ELSE n + 1 END, expires = CASE WHEN expires < ?3 THEN ?2 ELSE expires END RETURNING n").bind(key, now + ttl, now).first();
  if (r.n > max) throw new Oops("Too many tries. Please wait and try again.", 429);
}

const fmts = {};
const fmt = tz => fmts[tz] ||= new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
export function toLocal(ms, tz) {
  const p = Object.fromEntries(fmt(tz).formatToParts(new Date(ms)).map(x => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
}
// "2027-01-05 16:00" on the clock in tz -> UTC milliseconds.
export function toUtc(local, tz) {
  const m = /^(\d{4})-(\d\d)-(\d\d)[T ](\d\d):(\d\d)$/.exec(String(local || "").trim());
  if (!m) throw new Oops("Write the time as YYYY-MM-DD HH:MM.");
  const wall = Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5]);
  if (new Date(wall).toISOString().slice(0, 16).replace("T", " ") !== `${m[1]}-${m[2]}-${m[3]} ${m[4]}:${m[5]}`) throw new Oops("That date or time doesn't exist.");
  let t = wall;
  for (let i = 0; i < 2; i++) t += wall - Date.parse(toLocal(t, tz).replace(" ", "T") + ":00Z");
  return t;
}
