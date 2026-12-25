// etoolbox Worker: serves the static site and provides /api/screenshot using Cloudflare Browser Rendering.
import puppeteer from "@cloudflare/puppeteer";
import { autopost, isAutopost, tick } from "./autopost/index.js";
import { tryOnce } from "./autopost/ai.js"; // temporary

const DEVICES = {
  desktop: { width: 1366, height: 768, deviceScaleFactor: 1 },
  laptop: { width: 1280, height: 800, deviceScaleFactor: 1 },
  tablet: { width: 768, height: 1024, deviceScaleFactor: 1, isMobile: true, hasTouch: true },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};
const MAX_FULL_HEIGHT = 8000;

function json(status, body) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
}

// Only allow public http(s) websites — never internal or private addresses.
export function checkTarget(raw) {
  let s = String(raw || "").trim();
  if (!s) return { error: "Enter a website address." };
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s = "https://" + s;
  let u;
  try { u = new URL(s); } catch { return { error: "That isn't a valid web address." }; }
  if (!/^https?:$/.test(u.protocol)) return { error: "Only http and https websites can be captured." };
  if (u.username || u.password) return { error: "Addresses with passwords aren't allowed." };
  const h = u.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!h.includes(".") || /(^|\.)(localhost|local|internal|lan|home|corp|intranet)$/.test(h)) return { error: "Only public websites can be captured." };
  if (/^\d+\.\d+\.\d+\.\d+$/.test(h) || h.includes(":")) return { error: "Please use a website name rather than an IP address." };
  if (u.port && !["80", "443"].includes(u.port)) return { error: "Only standard web ports are allowed." };
  return { url: u.toString() };
}

async function screenshot(request, env, ctx, reqUrl) {
  if (request.method !== "GET") return json(405, { error: "Method not allowed" });
  const t = checkTarget(reqUrl.searchParams.get("url"));
  if (t.error) return json(400, { error: t.error });
  const device = DEVICES[reqUrl.searchParams.get("device")] ? reqUrl.searchParams.get("device") : "desktop";
  const full = reqUrl.searchParams.get("full") === "1";

  const cacheKey = new Request(`https://cache.etoolbox/shot?u=${encodeURIComponent(t.url)}&d=${device}&f=${full ? 1 : 0}`);
  const cache = caches.default;
  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  if (!env.BROWSER) return json(503, { error: "The screenshot service isn't switched on yet." });
  let browser;
  try {
    browser = await puppeteer.launch(env.BROWSER);
  } catch (e) {
    const busy = /429|limit/i.test(String(e && e.message));
    return json(busy ? 429 : 503, { error: busy ? "Our free screenshot capacity is used up for now. Please try again in a minute (or tomorrow if it's been busy)." : "The screenshot service is unavailable right now. Please try again shortly." });
  }
  try {
    const page = await browser.newPage();
    await page.setViewport(DEVICES[device]);
    if (DEVICES[device].isMobile) await page.setUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1");
    try { await page.goto(t.url, { waitUntil: "networkidle2", timeout: 25000 }); }
    catch { await page.goto(t.url, { waitUntil: "load", timeout: 20000 }); }
    let clip;
    if (full) {
      const h = await page.evaluate(() => Math.max(document.body ? document.body.scrollHeight : 0, document.documentElement.scrollHeight));
      clip = { x: 0, y: 0, width: DEVICES[device].width, height: Math.min(h || DEVICES[device].height, MAX_FULL_HEIGHT) };
    }
    const img = await page.screenshot({ type: "jpeg", quality: 82, fullPage: !!full && !clip, clip, captureBeyondViewport: !!full });
    const res = new Response(img, { headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=3600, s-maxage=86400", "x-captured-url": t.url } });
    ctx.waitUntil(cache.put(cacheKey, res.clone()));
    return res;
  } catch (e) {
    return json(502, { error: "We couldn't load that website. Check the address, or the site may be blocking automated visits." });
  } finally {
    try { await browser.close(); } catch {}
  }
}


// ---- DNS over HTTPS (RFC 8484) against several public resolvers ----
export const RESOLVERS = {
  cloudflare: { name: "Cloudflare", url: "https://cloudflare-dns.com/dns-query" },
  google: { name: "Google", url: "https://dns.google/dns-query" },
  quad9: { name: "Quad9", url: "https://dns.quad9.net/dns-query" },
  opendns: { name: "Cisco OpenDNS", url: "https://doh.opendns.com/dns-query" },
  adguard: { name: "AdGuard", url: "https://dns.adguard-dns.com/dns-query" },
  mullvad: { name: "Mullvad", url: "https://dns.mullvad.net/dns-query" },
  dnssb: { name: "DNS.SB", url: "https://doh.dns.sb/dns-query" },
  controld: { name: "Control D", url: "https://freedns.controld.com/p0" },
};
export const TYPES = { A: 1, NS: 2, CNAME: 5, SOA: 6, MX: 15, TXT: 16, AAAA: 28, SRV: 33, CAA: 257 };
const TYPE_NAMES = Object.fromEntries(Object.entries(TYPES).map(([k, v]) => [v, k]));
const RCODES = ["NOERROR", "FORMERR", "SERVFAIL", "NXDOMAIN", "NOTIMP", "REFUSED"];

export function encodeQuery(name, type) {
  const labels = name.replace(/\.$/, "").split(".");
  const parts = [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0];
  for (const l of labels) { const b = new TextEncoder().encode(l); if (!b.length || b.length > 63) throw new Error("bad label"); parts.push(b.length, ...b); }
  parts.push(0, TYPES[type] >> 8, TYPES[type] & 255, 0, 1);
  return new Uint8Array(parts);
}
function readName(buf, off) {
  const labels = []; let jumped = false, next = off, guard = 0;
  while (guard++ < 128) {
    const len = buf[off];
    if (len === 0) { if (!jumped) next = off + 1; break; }
    if ((len & 0xc0) === 0xc0) { if (!jumped) next = off + 2; off = ((len & 0x3f) << 8) | buf[off + 1]; jumped = true; continue; }
    labels.push(new TextDecoder().decode(buf.subarray(off + 1, off + 1 + len))); off += len + 1;
  }
  return [labels.join(".") || ".", next];
}
export function decodeResponse(ab) {
  const b = new Uint8Array(ab), dv = new DataView(ab);
  const rcode = b[3] & 15, qd = dv.getUint16(4), an = dv.getUint16(6);
  let off = 12;
  for (let i = 0; i < qd; i++) { off = readName(b, off)[1] + 4; }
  const answers = [];
  for (let i = 0; i < an; i++) {
    const [name, o2] = readName(b, off); off = o2;
    const type = dv.getUint16(off), ttl = dv.getUint32(off + 4), len = dv.getUint16(off + 8), rd = off + 10; off = rd + len;
    let data;
    if (type === 1) data = [...b.subarray(rd, rd + 4)].join(".");
    else if (type === 28) { const h = []; for (let j = 0; j < 16; j += 2) h.push(dv.getUint16(rd + j).toString(16)); data = h.join(":").replace(/\b(?:0+:){2,}/, ":").replace(/^0::|::0$/, "::"); }
    else if (type === 2 || type === 5 || type === 12) data = readName(b, rd)[0];
    else if (type === 15) data = dv.getUint16(rd) + " " + readName(b, rd + 2)[0];
    else if (type === 16) { const t = []; let p = rd; while (p < rd + len) { const l = b[p]; t.push(new TextDecoder().decode(b.subarray(p + 1, p + 1 + l))); p += l + 1; } data = t.join(""); }
    else if (type === 6) { const [m, p1] = readName(b, rd), [r, p2] = readName(b, p1); data = `${m} ${r} ${dv.getUint32(p2)} ${dv.getUint32(p2 + 4)} ${dv.getUint32(p2 + 8)} ${dv.getUint32(p2 + 12)} ${dv.getUint32(p2 + 16)}`; }
    else if (type === 33) data = `${dv.getUint16(rd)} ${dv.getUint16(rd + 2)} ${dv.getUint16(rd + 4)} ${readName(b, rd + 6)[0]}`;
    else if (type === 257) { const tl = b[rd + 1]; data = `${b[rd]} ${new TextDecoder().decode(b.subarray(rd + 2, rd + 2 + tl))} "${new TextDecoder().decode(b.subarray(rd + 2 + tl, rd + len))}"`; }
    else data = [...b.subarray(rd, rd + len)].map(x => x.toString(16).padStart(2, "0")).join("");
    answers.push({ name, type: TYPE_NAMES[type] || String(type), ttl, data });
  }
  return { status: RCODES[rcode] || "RCODE" + rcode, answers };
}
function b64url(u8) { let s = ""; for (const x of u8) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
async function askResolver(key, name, type) {
  const r = RESOLVERS[key], t0 = Date.now();
  try {
    const res = await fetch(r.url + "?dns=" + b64url(encodeQuery(name, type)), { headers: { accept: "application/dns-message" }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return { id: key, resolver: r.name, ms: Date.now() - t0, ...decodeResponse(await res.arrayBuffer()) };
  } catch (e) { return { id: key, resolver: r.name, ms: Date.now() - t0, status: "ERROR", error: String(e && e.message || e), answers: [] }; }
}
async function dnsApi(url) {
  let name = (url.searchParams.get("name") || "").trim().toLowerCase().replace(/^https?:\/\//, "").split(/[/?#]/)[0].replace(/\.$/, "");
  const type = (url.searchParams.get("type") || "A").toUpperCase();
  if (!/^(?=.{1,253}$)([a-z0-9_](?:[a-z0-9_-]{0,61}[a-z0-9])?\.)+[a-z0-9-]{2,63}$/i.test(name)) return json(400, { error: "Enter a valid domain name, e.g. example.co.uk" });
  if (!TYPES[type]) return json(400, { error: "Unsupported record type." });
  const only = url.searchParams.get("resolver");
  const keys = only && RESOLVERS[only] ? [only] : Object.keys(RESOLVERS);
  const results = await Promise.all(keys.map(k => askResolver(k, name, type)));
  return new Response(JSON.stringify({ name, type, results }), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
}

// ---- Logo hosting for email signatures (KV: LOGOS) ----
const MAX_LOGO = 200 * 1024;
function sniff(b) {
  if (b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: "png", type: "image/png" };
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", type: "image/jpeg" };
  return null;
}
async function uploadLogo(request, env, url) {
  if (request.method !== "POST") return json(405, { error: "Method not allowed" });
  if (!env.LOGOS) return json(503, { error: "Logo hosting isn't switched on." });
  const len = +(request.headers.get("content-length") || 0);
  if (len > MAX_LOGO) return json(413, { error: "That logo is too large. Please use an image under 200 KB." });
  const bytes = new Uint8Array(await request.arrayBuffer());
  if (!bytes.length || bytes.length > MAX_LOGO) return json(413, { error: "That logo is too large. Please use an image under 200 KB." });
  const kind = sniff(bytes);
  if (!kind) return json(415, { error: "Please upload a PNG or JPG image." });
  const hash = [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].slice(0, 16).map(x => x.toString(16).padStart(2, "0")).join("");
  const key = hash + "." + kind.ext;
  const exists = await env.LOGOS.get(key, { type: "stream" });
  if (!exists) await env.LOGOS.put(key, bytes, { metadata: { type: kind.type, created: Date.now() } });
  else await exists.cancel();
  return json(200, { url: url.origin + "/logo/" + key });
}
async function serveLogo(env, path) {
  const m = /^\/logo\/([0-9a-f]{32}\.(png|jpg))$/.exec(path);
  if (!m || !env.LOGOS) return new Response("Not found", { status: 404 });
  const data = await env.LOGOS.get(m[1], { type: "arrayBuffer" });
  if (!data) return new Response("Not found", { status: 404 });
  return new Response(data, { headers: { "content-type": m[2] === "png" ? "image/png" : "image/jpeg", "cache-control": "public, max-age=31536000, immutable",
    "x-content-type-options": "nosniff", "content-security-policy": "default-src 'none'", "access-control-allow-origin": "*" } });
}


// ---- Usage counters & feedback (D1: DB) ----
const SCHEMA = [
  "CREATE TABLE IF NOT EXISTS counters (key TEXT PRIMARY KEY, n INTEGER NOT NULL DEFAULT 0, updated INTEGER)",
  "CREATE TABLE IF NOT EXISTS feedback (id INTEGER PRIMARY KEY AUTOINCREMENT, tool TEXT NOT NULL, vote INTEGER NOT NULL, comment TEXT, ts INTEGER NOT NULL, ipday TEXT)",
  "CREATE INDEX IF NOT EXISTS fb_tool ON feedback(tool, ts)",
  "CREATE INDEX IF NOT EXISTS fb_ipday ON feedback(ipday, tool)",
  "CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated INTEGER)",
];
let schemaReady = null;
function ensureSchema(env) { if (!schemaReady) schemaReady = env.DB.batch(SCHEMA.map(q => env.DB.prepare(q))).catch(e => { schemaReady = null; throw e; }); return schemaReady; }
const SLUG = /^(home|[a-z0-9]+(?:-[a-z0-9]+){0,8})$/;
const BOT = /bot|crawl|spider|slurp|headless|preview|facebookexternalhit|curl|wget|python|go-http|axios|node-fetch|lighthouse|pingdom|uptime/i;
async function ipDay(request) {
  const ip = request.headers.get("cf-connecting-ip") || "0", day = new Date().toISOString().slice(0, 10);
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("etb|" + ip + "|" + day));
  return [...new Uint8Array(h)].slice(0, 12).map(x => x.toString(16).padStart(2, "0")).join("");
}
async function readBody(request) { try { const t = await request.text(); return t.length > 4000 ? {} : JSON.parse(t); } catch { return {}; } }
async function hit(request, env) {
  if (request.method !== "POST") return json(405, { error: "Method not allowed" });
  if (!env.DB) return json(503, { error: "off" });
  if (request.headers.get("x-etb") !== "1" || BOT.test(request.headers.get("user-agent") || "")) return json(202, { ok: true, counted: false });
  const b = await readBody(request), tool = String(b.tool || ""), kind = b.kind === "use" ? "use" : "visit";
  if (!SLUG.test(tool)) return json(400, { error: "bad tool" });
  await ensureSchema(env);
  const now = Date.now(), up = "INSERT INTO counters (key, n, updated) VALUES (?1, 1, ?2) ON CONFLICT(key) DO UPDATE SET n = n + 1, updated = ?2";
  await env.DB.batch([env.DB.prepare(up).bind("all", now), env.DB.prepare(up).bind("all:" + kind, now), env.DB.prepare(up).bind("tool:" + tool + ":" + kind, now), env.DB.prepare(up).bind("day:" + new Date(now).toISOString().slice(0, 10) + ":" + kind, now)]);
  return json(200, { ok: true, counted: true });
}
async function stats(url, env, ctx) {
  if (!env.DB) return json(503, { error: "off" });
  const tool = url.searchParams.get("tool") || "home";
  if (!SLUG.test(tool)) return json(400, { error: "bad tool" });
  const cacheKey = new Request("https://cache.etoolbox/stats?tool=" + tool), hitc = await caches.default.match(cacheKey);
  if (hitc) return hitc;
  await ensureSchema(env);
  const [c, f] = await env.DB.batch([
    env.DB.prepare("SELECT key, n FROM counters WHERE key IN ('all', ?1, ?2)").bind("tool:" + tool + ":use", "tool:" + tool + ":visit"),
    env.DB.prepare("SELECT SUM(vote = 1) AS up, SUM(vote = -1) AS down FROM feedback WHERE tool = ?1").bind(tool),
  ]);
  const m = Object.fromEntries(c.results.map(r => [r.key, r.n]));
  const body = { total: m.all || 0, toolUses: m["tool:" + tool + ":use"] || 0, toolVisits: m["tool:" + tool + ":visit"] || 0, up: f.results[0].up || 0, down: f.results[0].down || 0 };
  const res = new Response(JSON.stringify(body), { headers: { "content-type": "application/json", "cache-control": "public, max-age=60" } });
  ctx.waitUntil(caches.default.put(cacheKey, res.clone()));
  return res;
}
async function feedback(request, env) {
  if (request.method !== "POST") return json(405, { error: "Method not allowed" });
  if (!env.DB) return json(503, { error: "Feedback isn't switched on yet." });
  if (request.headers.get("x-etb") !== "1") return json(400, { error: "bad request" });
  const b = await readBody(request), tool = String(b.tool || ""), vote = b.vote === 1 ? 1 : b.vote === -1 ? -1 : 0;
  if (!SLUG.test(tool) || !vote) return json(400, { error: "Please choose 👍 or 👎." });
  const comment = String(b.comment || "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, 1000) || null;
  await ensureSchema(env);
  const id = await ipDay(request), now = Date.now();
  const prev = await env.DB.prepare("SELECT id FROM feedback WHERE ipday = ?1 AND tool = ?2 ORDER BY id DESC LIMIT 1").bind(id, tool).first();
  if (prev) await env.DB.prepare("UPDATE feedback SET vote = ?1, comment = COALESCE(?2, comment), ts = ?3 WHERE id = ?4").bind(vote, comment, now, prev.id).run();
  else {
    const today = await env.DB.prepare("SELECT COUNT(*) AS n FROM feedback WHERE ipday = ?1").bind(id).first();
    if (today && today.n >= 30) return json(429, { error: "Thanks! You've sent a lot of feedback today, so please try again tomorrow." });
    await env.DB.prepare("INSERT INTO feedback (tool, vote, comment, ts, ipday) VALUES (?1, ?2, ?3, ?4, ?5)").bind(tool, vote, comment, now, id).run();
  }
  const f = await env.DB.prepare("SELECT SUM(vote = 1) AS up, SUM(vote = -1) AS down FROM feedback WHERE tool = ?1").bind(tool).first();
  return json(200, { ok: true, up: f.up || 0, down: f.down || 0 });
}

// ---- Pro licence keys (KV: PRO). Entry: key "key:ETB-XXXX-XXXX-XXXX-XXXX" → {"email":"…","plan":"pro","expires":"2027-11-03"} ----
async function proActivate(request, env) {
  if (request.method !== "POST") return json(405, { error: "Method not allowed" });
  if (!env.PRO) return json(503, { error: "Pro activation isn't switched on yet." });
  let body = {}; try { body = await request.json(); } catch {}
  const key = String(body.key || "").trim().toUpperCase();
  if (!/^ETB(-[A-Z0-9]{4}){4}$/.test(key)) return json(400, { error: "Pro keys look like ETB-XXXX-XXXX-XXXX-XXXX." });
  const rec = await env.PRO.get("key:" + key, { type: "json" });
  if (!rec) return json(404, { error: "That key isn't valid. Check for typos, or contact us if you've just paid." });
  if (rec.revoked) return json(410, { error: "This key has been cancelled." });
  if (rec.expires && Date.parse(rec.expires) < Date.now()) return json(410, { error: "This key expired on " + rec.expires + ". Renew Pro to keep using it." });
  return json(200, { ok: true, plan: rec.plan || "pro", expires: rec.expires || null });
}

/* ---------- IndexNow: tell Bing, Yandex, Seznam, Naver about every page (weekly cron) ---------- */
const INDEXNOW_KEY = "f299230eb1b791933e0579b10765e831";
// Daily 03:17 UTC run. Mondays: every URL. Other days: only pages whose <lastmod> is within the last 3 days.
async function indexNow(env, recentOnly) {
  const sm = await (await env.ASSETS.fetch("https://etoolbox.co.uk/sitemap.xml")).text();
  const since = new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 10);
  const urlList = [...sm.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)]
    .filter((m) => !recentOnly || m[2] >= since).map((m) => m[1]);
  if (!urlList.length) { console.log("IndexNow: nothing new"); return { status: 0, urls: 0 }; }
  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST", headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: "etoolbox.co.uk", key: INDEXNOW_KEY, keyLocation: `https://etoolbox.co.uk/${INDEXNOW_KEY}.txt`, urlList }),
  });
  console.log("IndexNow", r.status, urlList.length);
  return { status: r.status, urls: urlList.length };
}

// ---------- Site settings (payment links, prices, contact) and a small admin API ----------
// Each setting: kind decides validation. Only these keys can be stored or shown.
const SETTINGS = {
  paypalProUrl: "url", paypalDonateUrl: "url", proMonthlyCheckoutUrl: "url", proYearlyCheckoutUrl: "url",
  proMonthlyPrice: "short", proYearlyPrice: "short", contactEmail: "email", notice: "text", noticeUrl: "url",
};
function cleanSetting(kind, v) {
  v = String(v == null ? "" : v).trim();
  if (!v) return "";
  if (kind === "url") { try { const u = new URL(v); if (u.protocol !== "https:") return null; return u.href; } catch { return null; } }
  if (kind === "email") return /^[^\s@<>"]{1,64}@[a-z0-9.-]{1,190}\.[a-z]{2,}$/i.test(v) ? v : null;
  if (kind === "short") return v.length <= 20 && !/[<>]/.test(v) ? v : null;
  return v.length <= 200 && !/[<>]/.test(v) ? v : null;
}
async function readSettings(env) {
  await ensureSchema(env);
  const r = await env.DB.prepare("SELECT key, value, updated FROM settings").all(), out = {};
  for (const row of r.results || []) if (row.key in SETTINGS) out[row.key] = row.value;
  return out;
}
const SETTINGS_CACHE = "https://cache.etoolbox/settings-v1";
async function publicSettings(env) {
  if (!env.DB) return json(200, {});
  const hitc = await caches.default.match(SETTINGS_CACHE); if (hitc) return hitc;
  const res = new Response(JSON.stringify(await readSettings(env)), { headers: { "content-type": "application/json", "cache-control": "public, max-age=60" } });
  await caches.default.put(SETTINGS_CACHE, res.clone());
  return res;
}
async function sha(s) { return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))); }
async function adminAuth(request, env) {
  const tok = String(env.ADMIN_TOKEN || "").trim();
  if (tok.length < 16) return json(503, { error: "Admin isn't set up yet. Add a secret called ADMIN_TOKEN (16+ characters) to the toolz Worker in Cloudflare." });
  if (!env.DB) return json(503, { error: "Database isn't connected." });
  await ensureSchema(env);
  const failKey = "adminfail:" + (await ipDay(request)), fails = await env.DB.prepare("SELECT n FROM counters WHERE key = ?1").bind(failKey).first();
  if (fails && fails.n >= 10) return json(429, { error: "Too many wrong keys from this connection today. Try again tomorrow." });
  const h = request.headers.get("authorization") || "";
  let given = h.startsWith("Bearer ") ? h.slice(7) : "";
  try { given = decodeURIComponent(given); } catch { /* sent as-is */ }
  given = given.trim();
  const [a, b] = await Promise.all([sha(given), sha(tok)]);
  if (!crypto.subtle.timingSafeEqual(a, b)) {
    await env.DB.prepare("INSERT INTO counters (key, n, updated) VALUES (?1, 1, ?2) ON CONFLICT(key) DO UPDATE SET n = n + 1, updated = ?2").bind(failKey, Date.now()).run();
    return json(401, { error: "Wrong admin key." });
  }
  return null;
}
async function admin(request, env, url) {
  const denied = await adminAuth(request, env); if (denied) return denied;
  const path = url.pathname.slice("/api/admin/".length);
  if (path === "settings" && request.method === "GET") return json(200, await readSettings(env));
  if (path === "settings" && request.method === "POST") {
    const b = await readBody(request), bad = [], stmts = [], now = Date.now();
    for (const [k, kind] of Object.entries(SETTINGS)) {
      if (!(k in b)) continue;
      const v = cleanSetting(kind, b[k]);
      if (v === null) { bad.push(k); continue; }
      stmts.push(v ? env.DB.prepare("INSERT INTO settings (key, value, updated) VALUES (?1, ?2, ?3) ON CONFLICT(key) DO UPDATE SET value = ?2, updated = ?3").bind(k, v, now)
                   : env.DB.prepare("DELETE FROM settings WHERE key = ?1").bind(k));
    }
    if (bad.length) return json(400, { error: "Please check: " + bad.join(", "), fields: bad });
    if (stmts.length) { await env.DB.batch(stmts); await caches.default.delete(SETTINGS_CACHE); }
    return json(200, await readSettings(env));
  }
  if (path.startsWith("keys")) return adminKeys(request, env, path);
  if (path === "dashboard" && request.method === "GET") {
    const days = []; for (let i = 13; i >= 0; i--) days.push(new Date(Date.now() - i * 864e5).toISOString().slice(0, 10));
    const [tot, top, daily, fb, recent] = await env.DB.batch([
      env.DB.prepare("SELECT key, n FROM counters WHERE key IN ('all', 'all:visit', 'all:use')"),
      env.DB.prepare("SELECT key, n FROM counters WHERE key LIKE 'tool:%:use' ORDER BY n DESC LIMIT 15"),
      env.DB.prepare("SELECT key, n FROM counters WHERE key >= ?1 AND key < 'day;'").bind("day:" + days[0]),
      env.DB.prepare("SELECT COUNT(*) AS n, SUM(vote = 1) AS up, SUM(vote = -1) AS down FROM feedback"),
      env.DB.prepare("SELECT tool, vote, comment, ts FROM feedback WHERE comment IS NOT NULL AND comment != '' ORDER BY ts DESC LIMIT 20"),
    ]);
    const t = Object.fromEntries((tot.results || []).map(r => [r.key, r.n])), d = Object.fromEntries((daily.results || []).map(r => [r.key, r.n]));
    return json(200, {
      totals: { all: t.all || 0, visits: t["all:visit"] || 0, uses: t["all:use"] || 0 },
      top: (top.results || []).map(r => ({ tool: r.key.slice(5, -4), uses: r.n })),
      daily: days.map(day => ({ day, visits: d["day:" + day + ":visit"] || 0, uses: d["day:" + day + ":use"] || 0 })),
      feedback: { total: fb.results[0].n || 0, up: fb.results[0].up || 0, down: fb.results[0].down || 0 },
      comments: recent.results || [],
    });
  }
  return json(404, { error: "Not found" });
}

// Pro licence keys (KV "PRO"): value = {email, plan, expires, created, ref, note, revoked}; the same summary is kept as metadata for fast listing.
const KEY_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
function newProKey() {
  const b = crypto.getRandomValues(new Uint8Array(16)); let k = "ETB";
  for (let g = 0; g < 4; g++) { k += "-"; for (let j = 0; j < 4; j++) k += KEY_ALPHABET[b[g * 4 + j] % 32]; }
  return k;
}
async function adminKeys(request, env, path) {
  if (!env.PRO) return json(503, { error: "The Pro key store (KV PRO) isn't connected." });
  if (path === "keys" && request.method === "GET") {
    const out = []; let cursor;
    do {
      const page = await env.PRO.list({ prefix: "key:", cursor, limit: 1000 });
      for (const k of page.keys) {
        let m = k.metadata;
        if (!m) m = (await env.PRO.get(k.name, { type: "json" })) || {}; // keys made with the old script have no metadata
        out.push({ key: k.name.slice(4), email: m.email || "", plan: m.plan || "pro", expires: m.expires || null, created: m.created || "", ref: m.ref || "", note: m.note || "", revoked: !!m.revoked });
      }
      cursor = page.list_complete ? null : page.cursor;
    } while (cursor);
    out.sort((a, b) => String(b.created).localeCompare(String(a.created)));
    return json(200, { keys: out });
  }
  if (path === "keys" && request.method === "POST") {
    const b = await readBody(request);
    const email = String(b.email || "").trim(), months = Math.round(Number(b.months)), ref = String(b.ref || "").trim(), note = String(b.note || "").trim();
    if (!/^[^\s@<>"]{1,64}@[a-z0-9.-]{1,190}\.[a-z]{2,}$/i.test(email)) return json(400, { error: "Enter the customer's email address." });
    if (!(months >= 1 && months <= 36)) return json(400, { error: "Choose how many months (1 to 36)." });
    if (ref.length > 60 || note.length > 120 || /[<>]/.test(ref + note)) return json(400, { error: "Keep the transaction ID and note short, with no < or >." });
    const today = new Date(), exp = new Date(today.getTime() + Math.round(months * 30.44) * 864e5);
    const rec = { email, plan: "pro", expires: exp.toISOString().slice(0, 10), created: today.toISOString().slice(0, 10), ref, note };
    let key; for (let i = 0; i < 5; i++) { key = newProKey(); if (!(await env.PRO.get("key:" + key))) break; }
    await env.PRO.put("key:" + key, JSON.stringify(rec), { metadata: rec });
    return json(200, { key, ...rec, revoked: false });
  }
  if (path === "keys/revoke" && request.method === "POST") {
    const b = await readBody(request), key = String(b.key || "").trim().toUpperCase(), undo = !!b.undo;
    if (!/^ETB(-[A-Z0-9]{4}){4}$/.test(key)) return json(400, { error: "That isn't a Pro key." });
    const rec = await env.PRO.get("key:" + key, { type: "json" });
    if (!rec) return json(404, { error: "Key not found." });
    if (undo) delete rec.revoked; else rec.revoked = true;
    await env.PRO.put("key:" + key, JSON.stringify(rec), { metadata: rec });
    return json(200, { key, ...rec, revoked: !!rec.revoked });
  }
  return json(404, { error: "Not found" });
}

// CSP violation reports (the site sends Content-Security-Policy-Report-Only while we tune the policy).
// Aggregated by directive + blocked origin in D1; sampled, size-capped and row-capped so it can't be abused.
let cspTable = false;
async function cspReport(request, env) {
  if (request.method !== "POST") return new Response(null, { status: 405 });
  const txt = (await request.text()).slice(0, 8192);
  if (Math.random() > 0.25) return new Response(null, { status: 204 });
  let items = [];
  try { const j = JSON.parse(txt); items = Array.isArray(j) ? j.map((r) => (r && r.body) || {}) : [(j && j["csp-report"]) || j || {}]; } catch (e) { return new Response(null, { status: 204 }); }
  try {
    if (!cspTable) { await env.DB.prepare("CREATE TABLE IF NOT EXISTS csp_reports (dir TEXT NOT NULL, blocked TEXT NOT NULL, page TEXT, n INTEGER NOT NULL, last INTEGER NOT NULL, PRIMARY KEY (dir, blocked))").run(); cspTable = true; }
    for (const r of items.slice(0, 3)) {
      const dir = String(r["effective-directive"] || r.effectiveDirective || r["violated-directive"] || "").split(" ")[0].replace(/[^a-z-]/g, "").slice(0, 40);
      let blocked = String(r["blocked-uri"] || r.blockedURL || "").slice(0, 300);
      try { if (/^https?:/i.test(blocked)) blocked = new URL(blocked).origin; } catch (e) { blocked = "invalid"; }
      blocked = blocked.slice(0, 120);
      let page = String(r["document-uri"] || r.documentURL || "");
      try { page = new URL(page).pathname.slice(0, 120); } catch (e) { page = ""; }
      if (!dir) continue;
      const now = Date.now();
      const up = await env.DB.prepare("UPDATE csp_reports SET n = n + 1, last = ?3, page = ?4 WHERE dir = ?1 AND blocked = ?2").bind(dir, blocked, now, page).run();
      if (!up.meta || !up.meta.changes) {
        const c = await env.DB.prepare("SELECT COUNT(*) AS n FROM csp_reports").first();
        if (c && c.n < 500) await env.DB.prepare("INSERT OR IGNORE INTO csp_reports (dir, blocked, page, n, last) VALUES (?1, ?2, ?3, 1, ?4)").bind(dir, blocked, page, now).run();
      }
    }
  } catch (e) { /* reporting must never fail loudly */ }
  return new Response(null, { status: 204 });
}

export default {
  // One timer does both jobs: Autopost every five minutes, and the search-engine ping once a day at 03:15.
  async scheduled(event, env, ctx) {
    const at = new Date(event.scheduledTime);
    ctx.waitUntil(tick(env));
    ctx.waitUntil(tryOnce(env));
    if (at.getUTCHours() === 3 && at.getUTCMinutes() === 15) ctx.waitUntil(indexNow(env, at.getUTCDay() !== 1));
  },
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (isAutopost(url.pathname)) return autopost(request, env, url);
    if (url.pathname === "/api/screenshot") return screenshot(request, env, ctx, url);
    if (url.pathname === "/api/logo") return uploadLogo(request, env, url);
    if (url.pathname === "/api/dns") return dnsApi(url);
    if (url.pathname === "/api/pro/activate") return proActivate(request, env);
    if (url.pathname === "/api/hit") return hit(request, env);
    if (url.pathname === "/api/stats") return stats(url, env, ctx);
    if (url.pathname === "/api/feedback") return feedback(request, env);
    if (url.pathname === "/api/settings") return publicSettings(env);
    if (url.pathname === "/api/csp-report") return cspReport(request, env);
    if (url.pathname.startsWith("/api/admin/")) return admin(request, env, url);
    if (url.pathname.startsWith("/logo/")) return serveLogo(env, url.pathname);
    if (url.pathname.startsWith("/api/")) return json(404, { error: "Not found" });
    return env.ASSETS.fetch(request);
  },
};
