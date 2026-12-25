// Autopost pages: Home, New post and Accounts. No libraries.
const $ = s => document.querySelector(s), view = $("#view"), q = new URLSearchParams(location.search);
let me = null, today = "", drawing = 0;

// Builds an element. Text always goes in as text, never as HTML.
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "on") for (const [n, f] of Object.entries(v)) e.addEventListener(n, f);
    else if (k in e && k !== "list") e[k] = v; else e.setAttribute(k, v);
  }
  e.append(...kids.flat().filter(x => x !== null && x !== undefined && x !== false));
  return e;
}
const btn = (label, fn, cls = "") => el("button", { type: "button", className: cls, on: { click: ev => busy(ev.currentTarget, fn) } }, label);
let noteTimer;
function note(text) { $("#note").textContent = text; clearTimeout(noteTimer); noteTimer = setTimeout(() => ($("#note").textContent = ""), 7000); }
async function busy(b, fn) {
  b.disabled = true; $("#note").textContent = "";
  try { await fn(); } catch (e) { note(e.name === "NotAllowedError" ? "That was cancelled. Try again when you're ready." : e.message); }
  b.disabled = false;
}
async function api(path, body) {
  let r;
  try { r = await fetch("/api/autopost/" + path, body === undefined ? {} : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }); }
  catch { throw new Error("You seem to be offline. Check your connection and try again."); }
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 && me) { me = null; draw(); }
  if (!r.ok) throw new Error(j.error || "Something went wrong. Please try again.");
  return j;
}
function field(label, input, hint) { input.id ||= "f" + Math.random().toString(36).slice(2); return el("div", { className: "field" }, el("label", { htmlFor: input.id }, label), input, hint ? el("small", {}, hint) : null); }
function copyRow(text) { return el("div", { className: "copy" }, el("code", {}, text), btn("Copy", async () => { await navigator.clipboard.writeText(text); note("Copied."); })); }
const day = when => {
  const [d, t] = when.split(" "), gap = Math.round((Date.parse(d) - Date.parse(today)) / 864e5);
  const name = gap === 0 ? "Today" : gap === 1 ? "Tomorrow" : gap === -1 ? "Yesterday" : new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  return `${name}, ${t}`;
};

// ---------- Sign in ----------
const enc = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const dec = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
async function register(extra) {
  const o = await api("register/start", extra);
  const c = await navigator.credentials.create({ publicKey: {
    challenge: dec(o.challenge), rp: { id: o.rpId, name: "Autopost" }, user: { id: dec(o.userId), name: o.name, displayName: o.name },
    pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }], authenticatorSelection: { residentKey: "required", userVerification: "required" }, attestation: "none",
  } });
  const r = c.response;
  await api("register/finish", { id: c.id, alg: r.getPublicKeyAlgorithm(), publicKey: enc(r.getPublicKey()), authenticatorData: enc(r.getAuthenticatorData()), clientDataJSON: enc(r.clientDataJSON) });
  dropQuery("invite"); await start();
}
async function signIn() {
  const o = await api("login/start", {});
  const c = await navigator.credentials.get({ publicKey: { challenge: dec(o.challenge), rpId: o.rpId, userVerification: "required" } }), r = c.response;
  await api("login/finish", { id: c.id, authenticatorData: enc(r.authenticatorData), clientDataJSON: enc(r.clientDataJSON), signature: enc(r.signature) });
  await start();
}
function dropQuery(k) { q.delete(k); history.replaceState(null, "", location.pathname + (q.size ? "?" + q : "") + location.hash); }

function signInView() {
  if (!window.PublicKeyCredential) return [el("h1", {}, "Autopost"), el("p", {}, "This browser can't use Face ID or fingerprint sign-in. Open this page in Safari or Chrome.")];
  if (q.get("invite")) {
    const name = el("input", { autocomplete: "name", maxLength: 60 });
    return [el("h1", {}, "Set up this device"), el("p", { className: "soft" }, "You'll sign in with Face ID, your fingerprint or your device PIN. There's no password."), field("Your name", name), btn("Set up sign-in", () => register({ invite: q.get("invite"), name: name.value }), "main wide")];
  }
  const name = el("input", { autocomplete: "name", maxLength: 60 }), code = el("input", { type: "password", autocomplete: "off" });
  return [
    el("h1", {}, q.get("assistant") ? "Sign in to connect your assistant" : "Post your videos on time, every time"),
    el("p", { className: "soft" }, "Sign in with Face ID, your fingerprint or your device PIN."),
    btn("Sign in", signIn, "main wide"),
    el("details", { style: "margin-top:20px" }, el("summary", {}, "First time, or a new device?"),
      el("p", { className: "soft" }, "The owner can set up a device with the etoolbox admin key. For another device, use a link from Accounts."),
      field("Your name", name), field("Admin key", code, "The ADMIN_TOKEN saved in Cloudflare. It isn't stored on this device."),
      btn("Set up this device", () => register({ code: code.value, name: name.value }))),
    el("p", { style: "margin-top:20px" }, el("a", { href: "/autopost/privacy/" }, "Privacy and terms")),
  ];
}

// ---------- Home ----------
const NAMES = { tiktok: "TikTok", youtube: "YouTube", facebook: "Facebook" };
const WORDS = { queued: "Waiting", sending: "Sending", done: "Posted", failed: "Not posted", unsure: "Please check" };
function postItem(p, kind) {
  const word = r => r.platform === "TikTok" && r.status === "done" ? "In your TikTok inbox" : WORDS[r.status];
  const lines = p.results.map(r => el("div", {}, `${r.platform}${r.account ? " (" + r.account + ")" : ""}: `, r.url ? el("a", { href: r.url, target: "_blank", rel: "noopener" }, word(r)) : word(r), r.error ? el("small", { className: r.status === "done" ? "" : "bad", style: "display:block" }, r.error) : null));
  const act = (path, body, msg) => async () => { await api(`posts/${p.id}/${path}`, body || {}); note(msg); await draw(); };
  const unsure = p.results.some(r => r.status === "unsure"), acts = [];
  if (kind === "next" && p.status === "scheduled") acts.push(el("a", { className: "button", href: "#edit-" + p.id }, "Change"), btn("Cancel post", async () => { if (confirm(`Cancel "${p.title}"?`)) await act("cancel", {}, "Cancelled.")(); }, "danger"));
  if (kind === "posted" && p.caption && p.results.some(r => r.platform === "TikTok")) acts.push(btn("Copy caption", async () => { await navigator.clipboard.writeText(p.caption); note("Caption copied. Paste it in TikTok."); }));
  if (kind === "attention") {
    if (unsure) acts.push(btn("It's there", act("posted", {}, "Marked as posted.")), btn("It's not there, post again", act("retry", { notPosted: true }, "Trying again within 5 minutes.")));
    else acts.push(btn(p.status === "missed" ? "Post now" : "Try again", act("retry", {}, "Trying again within 5 minutes.")));
    if (!unsure) acts.push(btn("Skip", act("cancel", {}, "Skipped.")));
  }
  return el("li", {}, el("h3", {}, p.title), el("small", {}, `${p.when ? day(p.when) : ""} · ${p.kind === "short" ? "Short / Reel" : "Full video"}`), p.error ? el("div", { className: "bad" }, p.error) : null, lines, acts.length ? el("div", { className: "acts" }, acts) : null);
}
async function homeView() {
  const h = await api("home"), out = [];
  const on = h.accounts.filter(a => a.status !== "choose");
  if (!on.length) out.push(el("h1", {}, `Hello ${me.name}`), el("div", { className: "box" }, el("p", {}, "Connect an account to start posting."), el("a", { className: "button", href: "#accounts" }, "Connect accounts")));
  if (on.some(a => a.status === "reconnect")) out.push(el("div", { className: "box warn" }, el("p", {}, "An account needs connecting again before it can post."), el("a", { className: "button", href: "#accounts" }, "Open Accounts")));
  if (h.attention.length) out.push(el("h2", {}, "Needs you"), el("ul", { className: "list" }, h.attention.map(p => postItem(p, "attention"))));
  out.push(el("h2", {}, "Next"), h.next.length ? el("ul", { className: "list" }, h.next.map(p => postItem(p, "next"))) : el("p", { className: "soft" }, "Nothing is scheduled."));
  if (h.posted.length) out.push(el("h2", {}, "Posted"), el("ul", { className: "list" }, h.posted.map(p => postItem(p, "posted"))));
  return out;
}

// ---------- New post / change a post ----------
async function send(file, onProgress) {
  const s = await api("upload/start", { type: file.type || "video/mp4", size: file.size }), parts = [], total = Math.ceil(file.size / s.part);
  for (let n = 1; n <= total; n++) {
    const piece = file.slice((n - 1) * s.part, n * s.part);
    for (let go = 1; ; go++) {
      const r = await fetch(`/api/autopost/upload/part?` + new URLSearchParams({ key: s.key, upload: s.upload, n }), { method: "PUT", body: piece }).catch(() => null);
      if (r && r.ok) { parts.push(await r.json()); break; }
      if (go === 4) throw new Error("The upload kept stopping. Check your connection and try again.");
      await new Promise(f => setTimeout(f, go * 1500));
    }
    onProgress(n / total);
  }
  return (await api("upload/finish", { key: s.key, upload: s.upload, parts })).media;
}
async function postView(id) {
  const h = await api("home"), old = id ? h.next.find(p => p.id === id) : null, on = h.accounts.filter(a => a.status !== "choose");
  if (id && !old) return [el("h1", {}, "This post can't be changed"), el("p", {}, "It has already started or was cancelled.")];
  if (!on.length) return [el("h1", {}, "New post"), el("p", {}, "Connect an account first."), el("a", { className: "button", href: "#accounts" }, "Connect accounts")];
  const radio = (name, value, label, checked) => el("label", { className: "pick" }, el("input", { type: "radio", name, value, checked }), label);
  const file = el("input", { type: "file", accept: "video/mp4,video/quicktime,video/webm" }), url = el("input", { type: "url", inputMode: "url", placeholder: "https://" }), bar = el("progress", { max: 1, value: 0, hidden: true });
  const title = el("input", { maxLength: 100, required: true, value: old?.title || "" }), caption = el("textarea", { maxLength: 5000, value: old?.caption || "" }), tags = el("input", { value: (old?.tags || []).join(", ") }), thumb = el("input", { type: "file", accept: "image/jpeg,image/png" });
  const when = el("input", { type: "datetime-local", value: old?.when?.replace(" ", "T") || "", min: today + "T00:00" }), ticks = on.map(a => el("label", { className: "pick" }, el("input", { type: "checkbox", value: a.id, checked: !old?.accounts || old.accounts.includes(a.id) }), `${NAMES[a.platform]}: ${a.name}${a.platform === "tiktok" ? " (as a draft)" : ""}`));
  const form = el("form", { noValidate: true },
    old ? null : field("Video", file, "MP4 or MOV, up to 1 GB."), old ? null : bar,
    old ? null : el("details", {}, el("summary", {}, "Use a link instead"), field("Direct link to the video", url)),
    el("fieldset", {}, el("legend", {}, "Type"), radio("kind", "short", "Short / Reel (vertical, up to 90 seconds)", (old?.kind || "short") === "short"), radio("kind", "video", "Full video", old?.kind === "video")),
    field("Title", title), field("Caption", caption),
    el("fieldset", {}, el("legend", {}, "Is it made for kids?"), radio("kids", "yes", "Yes, it's made for kids", old?.kids === true), radio("kids", "no", "No", old?.kids === false), el("small", {}, "YouTube requires this answer.")),
    el("fieldset", {}, el("legend", {}, "Post to"), ticks),
    el("fieldset", {}, el("legend", {}, "When"), old ? null : radio("when", "now", "Now (within 5 minutes)", true), old ? null : radio("when", "later", "At a set time", false), when, el("small", {}, `Time in ${me.tz.replace("_", " ")}.`)),
    el("details", {}, el("summary", {}, "Tags and thumbnail"), field("YouTube tags", tags, "Separate them with commas."), field("Thumbnail", thumb, "JPG or PNG, under 2 MB. Used for full videos.")));
  when.addEventListener("input", () => { const r = form.querySelector("[name=when][value=later]"); if (r) r.checked = true; });
  const val = n => form.querySelector(`[name=${n}]:checked`)?.value;
  let sent = null; // keeps an uploaded video if saving fails, so it isn't uploaded twice
  const save = btn(old ? "Save changes" : "Post", async () => {
    const accounts = ticks.map(t => t.firstChild).filter(i => i.checked).map(i => i.value);
    if (!title.value.trim()) throw new Error("Add a title.");
    if (!val("kids")) throw new Error("Say whether the video is made for kids.");
    if (!accounts.length) throw new Error("Choose at least one account.");
    if (!old && !file.files[0] && !url.value.trim()) throw new Error("Choose a video.");
    const time = old || val("when") === "later" ? when.value.replace("T", " ").slice(0, 16) : "now";
    if (!time) throw new Error("Choose a date and time.");
    const b = { kind: val("kind"), title: title.value, caption: caption.value, tags: tags.value, kids: val("kids") === "yes", accounts: accounts.length === on.length ? null : accounts };
    if (!old || time !== old.when) b.when = time;
    if (thumb.files[0]) b.thumb = await send(thumb.files[0], () => {});
    if (!old) {
      if (file.files[0]) { if (sent?.file !== file.files[0]) { bar.hidden = false; sent = { file: file.files[0], media: await send(file.files[0], v => (bar.value = v)) }; } b.media = sent.media; }
      else b.media = url.value.trim();
    }
    await api(old ? "posts/" + old.id : "posts", b);
    note(old ? "Saved." : time === "now" ? "On its way. It will go out within 5 minutes." : "Scheduled."); location.hash = "#home";
  }, "main wide");
  form.addEventListener("submit", e => { e.preventDefault(); save.click(); });
  return [el("h1", {}, old ? "Change post" : "New post"), form, save];
}

// ---------- Accounts ----------
const link = (href, text) => el("a", { href, target: "_blank", rel: "noopener" }, text);
const SETUP = {
  tiktok: ["TikTok", "TikTok", "Client key", "Client secret", "tiktokKey", "tiktokSecret"],
  google: ["YouTube", "Google", "Client ID", "Client secret", "googleId", "googleSecret"],
  facebook: ["Facebook", "Meta", "App ID", "App secret", "metaId", "metaSecret"],
};
function setupBox(which, a) {
  const [site, company, idName, secretName, idKey, secretKey] = SETUP[which], id = el("input", { autocomplete: "off", spellcheck: false }), secret = el("input", { type: "password", autocomplete: "off" });
  const steps = which === "tiktok" ? [
    el("li", {}, "Sign in to ", link("https://developers.tiktok.com/apps/", "TikTok for Developers"), " and choose Connect an app. Your own name is fine as the owner."),
    el("li", {}, "Switch the app to Sandbox and create a sandbox. This needs no review."),
    el("li", {}, "Add the products Login Kit and Content Posting API, with the permissions user.info.basic and video.upload. Leave Direct Post off."),
    el("li", {}, "In Login Kit, under Web, add this redirect address, then apply the changes:", copyRow(a.callbacks.tiktok)),
    el("li", {}, "In Sandbox settings, under Target users, add the TikTok account you want to post to."),
    el("li", {}, "Paste the sandbox's client key and secret below."),
  ] : which === "google" ? [
    el("li", {}, "Open the ", link("https://console.cloud.google.com/auth/clients", "Google Cloud console"), " with the Google account that owns your YouTube channel. Set the app up in Personal mode."),
    el("li", {}, "Turn on the ", link("https://console.cloud.google.com/apis/library/youtube.googleapis.com", "YouTube Data API v3"), " for that project."),
    el("li", {}, "Create a client of type Web application, and add this redirect address:", copyRow(a.callbacks.google)),
    el("li", {}, "Paste the client ID and secret below."),
  ] : [
    el("li", {}, "Open ", link("https://developers.facebook.com/apps/", "Meta for Developers"), " with the Facebook account that manages your Page. Create an app and choose the use case for managing a Page."),
    el("li", {}, "Add the permissions pages_show_list, pages_read_engagement and pages_manage_posts."),
    el("li", {}, "In the Facebook Login settings, add this redirect address:", copyRow(a.callbacks.facebook)),
    el("li", {}, "In the basic settings, use this as the privacy policy and data deletion address:", copyRow(a.privacy)),
    el("li", {}, "Publish the app so it is Live. Otherwise only you will see the posts."),
    el("li", {}, "Paste the app ID and secret below."),
  ];
  return el("details", {}, el("summary", {}, a.ready[which] ? `Change the ${company} app details` : `One-time setup for ${site}`), el("ol", {}, steps), field(idName, id), field(secretName, secret, "Stored encrypted and never shown again."),
    btn("Save", async () => { await api("setup", { [idKey]: id.value, [secretKey]: secret.value }); note("Saved. Now connect the account."); await draw(); }));
}
async function accountsView() {
  const a = await api("accounts");
  const platform = (which, key, name) => {
    const mine = a.accounts.filter(x => x.platform === key), choose = mine.some(x => x.status === "choose");
    const connect = btn(mine.length ? "Connect again" : `Connect ${name}`, async () => { location.href = (await api("connect/" + which)).go; }, mine.length && !mine.some(x => x.status === "reconnect") ? "" : "main");
    return [el("h2", {}, name), choose ? el("p", {}, "Which Page should Autopost use?") : null, mine.length ? el("ul", { className: "list", style: "margin-bottom:12px" }, mine.map(x => el("li", { className: "row" },
      el("div", {}, el("h3", {}, x.name), el("small", { className: x.status === "reconnect" ? "bad" : "" }, x.status === "ok" ? "Connected" : x.status === "choose" ? "Not used yet" : "Needs connecting again")),
      x.status === "choose" ? btn("Use this Page", async () => { await api(`accounts/${x.id}/choose`, {}); await draw(); }) : btn("Disconnect", async () => { if (confirm(`Disconnect ${x.name}? Scheduled posts won't go there.`)) { await api(`accounts/${x.id}/remove`, {}); await draw(); } }, "danger")))) : null,
      a.ready[which] ? el("p", {}, connect) : a.owner ? null : el("p", { className: "soft" }, "Not available yet."), a.owner ? setupBox(which, a) : null];
  };
  const linkBox = el("div");
  const invite = (label, who, text) => btn(label, async () => { linkBox.replaceChildren(el("p", { style: "margin-top:12px" }, text), copyRow((await api("invite", { who })).link)); });
  return [
    el("h1", {}, "Accounts"), ...platform("tiktok", "tiktok", "TikTok"), ...platform("google", "youtube", "YouTube"), ...platform("facebook", "facebook", "Facebook"),
    el("h2", {}, "Claude and other AI assistants"), el("p", {}, "Add this address as a custom connector in your assistant, then approve it here. It can then see, schedule, change and cancel your posts."), copyRow(a.mcp),
    a.assistants.length ? el("ul", { className: "list", style: "margin-top:12px" }, a.assistants.map(x => el("li", { className: "row" }, el("h3", {}, x.name), btn("Remove", async () => { await api("assistant/remove", { id: x.id }); note("Removed."); await draw(); }, "danger")))) : null,
    el("h2", {}, "People and devices"), el("div", { className: "acts" }, invite("Add another device", "me", "Open this link on your other device within an hour. It works once and signs in as you, so don't share it."), a.owner && a.invites ? invite("Invite someone", "someone", "Send this link to one person. It works once, for 7 days, and gives them their own separate space.") : null), linkBox,
    el("h2", {}, "Your data"), el("p", {}, el("a", { href: "/autopost/privacy/" }, "Privacy and terms")),
    btn("Delete my space", async () => { if (prompt("This deletes your schedule, connections and sign-in. Videos already posted stay where they are. Type delete to go ahead.") !== "delete") return; await api("leave", { confirm: "delete" }); me = null; await draw(); note("Your space has been deleted."); }, "danger"),
  ];
}
async function assistantView() {
  const id = q.get("assistant"), a = await api("assistant?id=" + encodeURIComponent(id));
  const reply = yes => async () => { location.href = (await api("assistant", { id, yes })).go; };
  return [el("h1", {}, `Let ${a.name} manage your posts?`), el("p", {}, "It will be able to see, schedule, change and cancel posts on your connected accounts. Posts are public once they go out."),
    el("div", { className: "box" + (/^(localhost|127\.|\[::1)/.test(a.host) ? " warn" : "") }, el("p", {}, "You'll be sent back to ", el("strong", {}, a.host), ". Only continue if you started this yourself.")),
    el("div", { className: "acts" }, btn("Allow", reply(true), "main"), btn("Don't allow", reply(false)))];
}

async function draw() {
  const turn = ++drawing, hash = location.hash.slice(1), page = q.get("assistant") && me ? "assistant" : hash.startsWith("edit-") ? "edit" : ["new", "accounts"].includes(hash) ? hash : "home";
  $("#tabs").hidden = $("#signout").hidden = !me;
  for (const a of document.querySelectorAll("#tabs a")) a.hash === "#" + page ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  let out;
  try { out = !me ? signInView() : await { home: homeView, new: () => postView(), edit: () => postView(hash.slice(5)), accounts: accountsView, assistant: assistantView }[page](); }
  catch (e) { out = [el("p", { className: "bad" }, e.message), btn("Try again", async () => { q.delete("assistant"); await draw(); })]; }
  if (turn === drawing) view.replaceChildren(...out.filter(Boolean));
}
async function start() { const r = await api("me"); me = r.me; today = r.today || ""; await draw(); }
addEventListener("hashchange", () => { scrollTo(0, 0); draw(); });
$("#signout").addEventListener("click", ev => busy(ev.currentTarget, async () => { await api("logout", {}); me = null; await draw(); }));
if (q.get("error")) note(q.get("error")); else if (q.get("connected")) note("Connected.");
dropQuery("error"); dropQuery("connected");
start().catch(e => view.replaceChildren(el("p", { className: "bad" }, e.message), btn("Try again", start)));
