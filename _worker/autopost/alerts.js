// Phone alerts, sent with standard web push. The push itself is empty: the phone then asks Autopost what happened,
// so no post details pass through Apple's or Google's push service.
import { DAY, HOUR, MIN, Oops, b64u, origin, seal, unseal } from "./util.js";

const PUSH_HOSTS = /(^|\.)(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
const EC = { name: "ECDSA", namedCurve: "P-256" };

async function keys(env) {
  const row = await env.APDB.prepare("SELECT value FROM setup WHERE key = 'push'").first(), old = row && await unseal(env, row.value);
  if (old) return old;
  if (row) await env.APDB.prepare("DELETE FROM phones").run(); // the admin key changed, so phones have to turn alerts on again
  const pair = await crypto.subtle.generateKey(EC, true, ["sign", "verify"]);
  const made = { pub: b64u(await crypto.subtle.exportKey("raw", pair.publicKey)), jwk: await crypto.subtle.exportKey("jwk", pair.privateKey) };
  // If two requests get here at once, only the first key is kept.
  const kept = await env.APDB.prepare("INSERT INTO setup (key, value) VALUES ('push', ?1) ON CONFLICT(key) DO UPDATE SET value = CASE WHEN value = ?2 THEN ?1 ELSE value END RETURNING value").bind(await seal(env, made), row ? row.value : "").first();
  return unseal(env, kept.value);
}
export const pushKey = async env => (await keys(env)).pub;

export async function savePhone(env, me, b) {
  let u; try { u = new URL(String(b.endpoint)); } catch { /* handled below */ }
  if (!u || u.protocol !== "https:" || !PUSH_HOSTS.test(u.hostname) || u.href.length > 1000) throw new Oops("This browser's alerts aren't supported.");
  if (b.off) return env.APDB.prepare("DELETE FROM phones WHERE endpoint = ?1 AND user = ?2").bind(u.href, me.id).run();
  await env.APDB.prepare("INSERT INTO phones (endpoint, user, created) VALUES (?1, ?2, ?3) ON CONFLICT(endpoint) DO UPDATE SET user = ?2").bind(u.href, me.id, Date.now()).run();
  if (!(await push(env, u.href))) { await env.APDB.prepare("DELETE FROM phones WHERE endpoint = ?1").bind(u.href).run(); throw new Oops("The test alert couldn't be sent. Please try again."); }
}

async function push(env, endpoint) {
  const k = await keys(env), enc = o => b64u(new TextEncoder().encode(JSON.stringify(o)));
  const part = enc({ typ: "JWT", alg: "ES256" }) + "." + enc({ aud: new URL(endpoint).origin, exp: Math.floor((Date.now() + 12 * HOUR) / 1000), sub: origin(env) + "/autopost/" });
  const key = await crypto.subtle.importKey("jwk", k.jwk, EC, false, ["sign"]);
  const jwt = part + "." + b64u(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(part)));
  const r = await fetch(endpoint, { method: "POST", headers: { ttl: String(DAY / 1000), urgency: "high", authorization: `vapid t=${jwt}, k=${k.pub}` }, signal: AbortSignal.timeout(15e3) }).catch(() => null);
  await r?.body?.cancel();
  if (r && (r.status === 404 || r.status === 410)) await env.APDB.prepare("DELETE FROM phones WHERE endpoint = ?1").bind(endpoint).run(); // alerts were turned off on that phone
  return !!r?.ok;
}
export async function alertSpaces(env, spaces) {
  for (const s of spaces) for (const p of (await env.APDB.prepare("SELECT p.endpoint FROM phones p JOIN users u ON u.id = p.user WHERE u.space = ?1 LIMIT 20").bind(s).all()).results) await push(env, p.endpoint);
}

// What the phone shows when it is woken up.
export async function alertText(env, me) {
  const since = Date.now() - 20 * MIN;
  const [bad, ready] = await Promise.all([
    env.APDB.prepare("SELECT title FROM posts WHERE space = ?1 AND status IN ('problem', 'missed') AND updated > ?2").bind(me.space, since).all(),
    env.APDB.prepare("SELECT p.title FROM targets t JOIN posts p ON p.id = t.post WHERE p.space = ?1 AND t.platform = 'tiktok' AND t.status = 'done' AND t.updated > ?2").bind(me.space, since).all(),
  ]).then(r => r.map(x => x.results));
  if (bad.length) return { title: bad.length > 1 ? `${bad.length} posts need you` : "A post needs you", body: bad.length > 1 ? "Open Autopost to see what happened." : `"${bad[0].title}" wasn't posted everywhere. Tap to see why.` };
  if (ready.length) return { title: "Ready in TikTok", body: ready.length > 1 ? `${ready.length} videos are in your TikTok inbox. Tap to copy the captions.` : `"${ready[0].title}" is in your TikTok inbox. Tap to copy the caption.` };
  return { title: "Autopost", body: "Alerts are on. You'll hear when a post needs you." };
}
