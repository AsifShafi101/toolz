// Sign-in with passkeys (Face ID, fingerprint or device PIN). There are no passwords.
import { DAY, MIN, Oops, b64u, unb64u, hash, json, limit, masterKey, origin, peekOnce, putOnce, rand, same, sha256, takeOnce } from "./util.js";
import { series } from "./series.js";

const COOKIE = "__Host-autopost";
const SESSION = 30 * DAY;
const cookie = (value, age) => `${COOKIE}=${value}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax`;

const USER = "SELECT u.id, u.name, u.role, u.space, s.name AS spaceName, s.tz FROM users u JOIN spaces s ON s.id = u.space";
export async function currentUser(request, env) {
  const m = new RegExp("(?:^|; )" + COOKIE + "=([^;]+)").exec(request.headers.get("cookie") || "");
  if (!m) return null;
  return env.APDB.prepare(USER + " JOIN sessions x ON x.user = u.id WHERE x.hash = ?1 AND x.expires > ?2").bind(await hash(m[1]), Date.now()).first();
}
export const userById = (env, id) => env.APDB.prepare(USER + " WHERE u.id = ?1").bind(id).first();

async function signedIn(env, userId) {
  const token = rand();
  await env.APDB.prepare("INSERT INTO sessions (hash, user, expires) VALUES (?1, ?2, ?3)").bind(await hash(token), userId, Date.now() + SESSION).run();
  return json(200, { ok: true }, { "set-cookie": cookie(token, SESSION / 1000) });
}

// Who is allowed to add a passkey: the owner with the admin key, or someone holding an invite link.
async function mayRegister(request, env, b) {
  if (b.invite) {
    const inv = await peekOnce(env, "invite", b.invite);
    if (!inv) throw new Oops("This link has been used or has expired. Ask for a new one.", 403);
    return inv;
  }
  await limit(env, request, "adminkey", 10, DAY);
  if (!(await same(String(b.code || "").trim(), masterKey(env)))) throw new Oops("That admin key isn't right.", 403);
  const owner = await env.APDB.prepare("SELECT id FROM users WHERE role = 'owner' LIMIT 1").first();
  return owner ? { user: owner.id } : { owner: true };
}

function clientData(raw, type, env) {
  const c = JSON.parse(new TextDecoder().decode(raw));
  if (c.type !== type || c.origin !== origin(env) || c.crossOrigin) throw new Oops("Sign-in didn't match this website. Please try again.", 403);
  return c.challenge;
}
async function checkAuthData(ad, env) {
  const rp = new Uint8Array(await sha256(new URL(origin(env)).hostname));
  if (ad.length < 37 || !rp.every((v, i) => v === ad[i])) throw new Oops("Sign-in didn't match this website.", 403);
  if ((ad[32] & 5) !== 5) throw new Oops("Please approve with Face ID, fingerprint or your PIN.", 403); // user present + verified
}
// WebAuthn sends ECDSA signatures as DER; WebCrypto wants the two numbers side by side.
export function derToRaw(der) {
  const out = new Uint8Array(64); let p = 2;
  for (let i = 0; i < 2; i++) {
    const len = der[p + 1]; let v = der.slice(p + 2, p + 2 + len);
    p += 2 + len;
    while (v.length > 32 && v[0] === 0) v = v.slice(1);
    if (v.length > 32) throw new Oops("Sign-in failed.", 403);
    out.set(v, 32 * i + 32 - v.length);
  }
  return out;
}
const ALGS = {
  "-7": { imp: { name: "ECDSA", namedCurve: "P-256" }, ver: { name: "ECDSA", hash: "SHA-256" } },
  "-257": { imp: { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, ver: { name: "RSASSA-PKCS1-v1_5" } },
};

export async function authRoutes(path, request, env, b) {
  if (path === "register/start") {
    const who = await mayRegister(request, env, b);
    const name = String(b.name || "").trim().slice(0, 60);
    const newUser = !who.user;
    if (newUser && !name) throw new Oops("Enter your name.");
    const userId = who.user || crypto.randomUUID();
    const challenge = await putOnce(env, "register", { userId, newUser, owner: !!who.owner, name, invite: b.invite || "" }, 5 * MIN);
    const u = newUser ? { name } : await userById(env, userId);
    if (!u) throw new Oops("That person no longer exists.", 404);
    return json(200, { challenge, rpId: new URL(origin(env)).hostname, userId: b64u(new TextEncoder().encode(userId)), name: u.name });
  }
  if (path === "register/finish") {
    const raw = unb64u(b.clientDataJSON), reg = await takeOnce(env, "register", clientData(raw, "webauthn.create", env));
    if (!reg) throw new Oops("That took too long. Please try again.", 403);
    await checkAuthData(unb64u(b.authenticatorData), env);
    const alg = ALGS[b.alg]; if (!alg) throw new Oops("This device's sign-in type isn't supported.");
    await crypto.subtle.importKey("spki", unb64u(b.publicKey), alg.imp, false, ["verify"]).catch(() => { throw new Oops("This device's sign-in key couldn't be read."); });
    if (reg.invite && !(await takeOnce(env, "invite", reg.invite))) throw new Oops("This link has already been used.", 403);
    const now = Date.now(), s = [];
    if (reg.newUser) {
      if (reg.owner && (await env.APDB.prepare("SELECT id FROM users WHERE role = 'owner'").first())) throw new Oops("The owner is already set up.", 409);
      const space = reg.owner ? "main" : crypto.randomUUID();
      s.push(env.APDB.prepare("INSERT OR IGNORE INTO spaces (id, name, created) VALUES (?1, ?2, ?3)").bind(space, reg.name, now));
      s.push(env.APDB.prepare("INSERT INTO users (id, space, name, role, created) VALUES (?1, ?2, ?3, ?4, ?5)").bind(reg.userId, space, reg.name, reg.owner ? "owner" : "member", now));
    }
    if (reg.owner) s.push(...series(env));
    s.push(env.APDB.prepare("INSERT INTO passkeys (id, user, alg, spki, created) VALUES (?1, ?2, ?3, ?4, ?5)").bind(String(b.id), reg.userId, +b.alg, b.publicKey, now));
    await env.APDB.batch(s);
    return signedIn(env, reg.userId);
  }
  if (path === "login/start") await limit(env, request, "loginstart", 120, 60 * MIN);
  if (path === "login/start") return json(200, { challenge: await putOnce(env, "login", {}, 5 * MIN), rpId: new URL(origin(env)).hostname });
  if (path === "login/finish") {
    await limit(env, request, "login", 60, 60 * MIN);
    const raw = unb64u(b.clientDataJSON);
    if (!(await takeOnce(env, "login", clientData(raw, "webauthn.get", env)))) throw new Oops("That took too long. Please try again.", 403);
    const k = await env.APDB.prepare("SELECT user, alg, spki FROM passkeys WHERE id = ?1").bind(String(b.id)).first();
    if (!k) throw new Oops("This device isn't set up yet. Use your invite link, or the admin key if you're the owner.", 403);
    const ad = unb64u(b.authenticatorData); await checkAuthData(ad, env);
    const cdh = new Uint8Array(await sha256(raw)), signed = new Uint8Array(ad.length + 32); signed.set(ad); signed.set(cdh, ad.length);
    const alg = ALGS[k.alg], key = await crypto.subtle.importKey("spki", unb64u(k.spki), alg.imp, false, ["verify"]);
    const sig = unb64u(b.signature);
    if (!(await crypto.subtle.verify(alg.ver, key, k.alg === -7 ? derToRaw(sig) : sig, signed))) throw new Oops("Sign-in failed. Please try again.", 403);
    return signedIn(env, k.user);
  }
  if (path === "logout") {
    const m = new RegExp(COOKIE + "=([^;]+)").exec(request.headers.get("cookie") || "");
    if (m) await env.APDB.prepare("DELETE FROM sessions WHERE hash = ?1").bind(await hash(m[1])).run();
    return json(200, { ok: true }, { "set-cookie": cookie("", 0) });
  }
  return null;
}
