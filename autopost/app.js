// Autopost pages: Home, New post, Accounts and Settings. No libraries.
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
      el("p", { className: "soft" }, "The owner can set up a device with the etoolbox admin key. For another device, use a link from Settings."),
      field("Your name", name), field("Admin key", code, "The ADMIN_TOKEN saved in Cloudflare. It isn't stored on this device."),
      btn("Set up this device", () => register({ code: code.value, name: name.value }))),
    el("p", { style: "margin-top:20px" }, el("a", { href: "/autopost/privacy/" }, "Privacy and terms")),
  ];
}

// ---------- Home ----------
const NAMES = { tiktok: "TikTok", youtube: "YouTube", facebook: "Facebook" };
const WORDS = { queued: "Waiting", sending: "Sending", done: "Posted", failed: "Not posted", unsure: "Please check" };
const go = (href, text) => el("a", { className: "button", href }, text);
function postItem(p, kind) {
  const word = r => r.platform === "TikTok" && r.status === "done" ? "In your TikTok inbox" : WORDS[r.status];
  const lines = p.results.map(r => el("div", {}, `${r.platform}${r.account ? " (" + r.account + ")" : ""}: `, r.url ? el("a", { href: r.url, target: "_blank", rel: "noopener" }, word(r)) : word(r), r.error ? el("small", { className: r.status === "done" ? "" : "bad", style: "display:block" }, r.error) : null));
  const act = (path, body, msg) => async () => { await api(`posts/${p.id}/${path}`, body || {}); note(msg); await draw(); };
  const unsure = p.results.some(r => r.status === "unsure"), acts = [], tiktok = p.texts.tiktok || p.caption;
  if (kind === "next" && p.status === "scheduled") acts.push(go("#edit-" + p.id, "Change"), btn("Cancel post", async () => { if (confirm(`Cancel "${p.title}"?`)) await act("cancel", {}, "Cancelled.")(); }, "danger"));
  if (kind === "drafts") acts.push(go("#edit-" + p.id, p.media ? "Finish" : "Add the video"), btn("Delete", async () => { if (confirm("Delete this draft?")) await act("cancel", {}, "Deleted.")(); }, "danger"));
  if (kind === "posted" && tiktok && p.results.some(r => r.platform === "TikTok")) acts.push(btn("Copy caption", async () => { await navigator.clipboard.writeText(tiktok); note("Caption copied. Paste it in TikTok."); }));
  if (kind === "posted") acts.push(go("#copy-" + p.id, "Post again"));
  if (kind === "attention") {
    if (unsure) acts.push(btn("It's there", act("posted", {}, "Marked as posted.")), btn("It's not there, post again", act("retry", { notPosted: true }, "Trying again within 5 minutes.")));
    else acts.push(btn(p.status === "missed" ? "Post now" : "Try again", act("retry", {}, "Trying again within 5 minutes.")));
    if (!unsure) acts.push(btn("Skip", act("cancel", {}, "Skipped.")));
  }
  const about = kind === "drafts" ? (p.media ? "Draft" : "Draft, no video yet") : `${p.when ? day(p.when) : ""} · ${p.kind === "short" ? "Short / Reel" : "Full video"}`;
  return el("li", {}, el("h3", {}, p.title || "Untitled draft"), el("small", {}, about), p.error ? el("div", { className: "bad" }, p.error) : null, lines, acts.length ? el("div", { className: "acts" }, acts) : null);
}
const items = (posts, kind) => el("ul", { className: "list" }, posts.map(p => postItem(p, kind)));

// "Ask Autopost": the AI suggests changes, and nothing happens until the person says yes.
function askBox() {
  const say = el("textarea", { className: "short", maxLength: 1000, placeholder: "Move Friday's post to Saturday at 5pm" }), out = el("div");
  const show = r => {
    const list = r.changes.map(c => el("li", {}, el("h3", {}, c.title),
      c.do === "cancel" ? el("div", { className: "bad" }, "Cancel this post") : c.do === "draft" ? el("small", {}, "New draft") : c.set.when ? el("div", {}, `${c.when ? "Move from " + day(c.when) + " to " : "Schedule for "}${day(c.set.when)}`) : null,
      c.do === "change" && c.set.title ? el("div", {}, "New title: ", c.set.title) : null, c.do !== "cancel" && c.set.caption ? el("div", { className: "words" }, c.do === "change" ? "New caption" + (c.set.texts ? " for every platform" : "") + ": " : "", c.set.caption) : null));
    const doIt = btn(r.changes.length > 1 ? `Do all ${r.changes.length}` : "Do it", async () => {
      let n = 0;
      try { for (const c of r.changes) { await api(c.do === "draft" ? "posts" : c.do === "cancel" ? `posts/${c.id}/cancel` : "posts/" + c.id, c.set || {}); n++; } }
      catch (e) { await draw(); throw new Error(`${n} of ${r.changes.length} done, then: ${e.message}`); }
      await draw(); note("Done.");
    }, "main");
    out.replaceChildren(el("p", { style: "margin-top:12px" }, r.reply), ...(r.left.length ? [el("p", { className: "bad" }, `Not moved, because the time or the draft isn't ready: ${r.left.join(", ")}`)] : []),
      ...(list.length ? [el("ul", { className: "list" }, list), el("div", { className: "acts" }, doIt, btn("No thanks", async () => out.replaceChildren()))] : []));
  };
  return el("div", { className: "box" }, field("Ask Autopost", say, "Move posts, change captions, plan ideas or ask what's coming up. You approve every change."),
    btn("Ask", async () => { if (!say.value.trim()) throw new Error("Say what you'd like to do."); out.replaceChildren(el("p", { className: "soft", style: "margin-top:12px" }, "Thinking…")); try { show(await api("ai/ask", { say: say.value })); } catch (e) { out.replaceChildren(); throw e; } }), out);
}

// The month view: tap a day to see its posts or add one.
async function monthBox(month) {
  const box = el("div"), pick = el("div");
  const load = async m => {
    const { posts } = await api("calendar?month=" + m), first = new Date(m + "-01T12:00:00Z"), days = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
    const step = n => { const d = new Date(first); d.setUTCMonth(d.getUTCMonth() + n); return d.toISOString().slice(0, 7); };
    const open = d => {
      const mine = posts.filter(p => p.when.startsWith(d)), state = { scheduled: "Scheduled", working: "Sending", done: "Posted", problem: "Needs you", missed: "Missed" };
      pick.replaceChildren(el("h3", { style: "margin-top:14px" }, day(d + " ").replace(/, $/, "")), mine.length ? el("ul", { className: "list" }, mine.map(p => el("li", { className: "row" }, el("div", {}, p.when.slice(11), " ", p.title, el("small", { style: "display:block" }, state[p.status])), p.status === "scheduled" ? go("#edit-" + p.id, "Change") : null))) : el("p", { className: "soft" }, "Nothing on this day."),
        ...(d >= today ? [el("div", { className: "acts" }, go("#new-" + d, "New post on this day"))] : []));
    };
    const cells = Array.from({ length: days }, (_, i) => {
      const d = `${m}-${String(i + 1).padStart(2, "0")}`, mine = posts.filter(p => p.when.startsWith(d)), bad = mine.some(p => p.status === "problem" || p.status === "missed");
      return el("button", { type: "button", className: "day" + (mine.length ? bad ? " has bad" : " has" : ""), "aria-label": `${day(d + " ").replace(/, $/, "")}, ${mine.length} ${mine.length === 1 ? "post" : "posts"}${bad ? ", needs you" : ""}`, ...(d === today ? { "aria-current": "date" } : {}), on: { click: () => open(d) } }, String(i + 1), mine.length ? el("b", {}, String(mine.length)) : null);
    });
    pick.replaceChildren();
    box.replaceChildren(el("div", { className: "row" }, btn("‹ Earlier", () => load(step(-1))), el("strong", {}, first.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })), btn("Later ›", () => load(step(1)))),
      el("div", { className: "month" }, ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(x => el("small", { "aria-hidden": "true" }, x)), Array.from({ length: (first.getUTCDay() + 6) % 7 }, () => el("span")), cells), pick);
  };
  await load(month); return box;
}
let asMonth = false;
async function homeView() {
  const h = await api("home"), out = [];
  const on = h.accounts.filter(a => a.status !== "choose");
  if (!on.length) out.push(el("h1", {}, `Hello ${me.name}`), el("div", { className: "box" }, el("p", {}, "Connect an account to start posting."), go("#accounts", "Connect accounts")));
  if (on.some(a => a.status === "reconnect")) out.push(el("div", { className: "box warn" }, el("p", {}, "An account needs connecting again before it can post."), go("#accounts", "Open Accounts")));
  if (h.attention.length) out.push(el("h2", {}, "Needs you"), items(h.attention, "attention"));
  if (h.ai) out.push(askBox());
  const swap = m => btn(m ? "Month" : "List", async () => { asMonth = m; await draw(); }, asMonth === m ? "on" : "");
  out.push(el("div", { className: "row head" }, el("h2", {}, "Next"), el("div", { className: "swap" }, swap(false), swap(true))), asMonth ? await monthBox(today.slice(0, 7)) : h.next.length ? items(h.next, "next") : el("p", { className: "soft" }, "Nothing is scheduled."));
  if (h.drafts.length) out.push(el("h2", {}, "Drafts"), items(h.drafts, "drafts"));
  if (h.posted.length) out.push(el("h2", {}, "Posted"), items(h.posted, "posted"));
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
// Three small still pictures from the video, made on this device, so the AI can see what it's about.
async function stills(src) {
  const v = el("video", { muted: true, playsInline: true, preload: "auto" }), out = [];
  const wait = (name, ms = 8000) => new Promise((ok, no) => { v.addEventListener(name, ok, { once: true }); v.addEventListener("error", no, { once: true }); setTimeout(no, ms); });
  try {
    const ready = wait("loadeddata"); v.src = src; v.load(); v.play().then(() => v.pause()).catch(() => {}); await ready;
    const scale = Math.min(1, 512 / Math.max(v.videoWidth, v.videoHeight)), c = el("canvas", { width: Math.round(v.videoWidth * scale), height: Math.round(v.videoHeight * scale) });
    for (const at of [0.1, 0.5, 0.9]) {
      const there = wait("seeked"); v.currentTime = (v.duration || 1) * at; await there;
      c.getContext("2d").drawImage(v, 0, 0, c.width, c.height); out.push(c.toDataURL("image/jpeg", 0.7));
    }
  } catch { /* some videos can't be read here; the note is used instead */ }
  v.removeAttribute("src"); v.load();
  return out;
}
async function postView(id, copy, onDay) {
  const [h, old] = await Promise.all([api("home"), id ? api("posts/" + id).catch(() => null) : null]), on = h.accounts.filter(a => a.status !== "choose");
  const same = old && !copy, draft = same && old.status === "draft", plain = same && !draft; // plain: a post that already has its time
  if (id && (!old || (same && !["draft", "scheduled", "missed", "cancelled"].includes(old.status)))) return [el("h1", {}, "This post can't be changed"), el("p", {}, "It has already started or was removed.")];
  if (!on.length && !draft) return [el("h1", {}, "New post"), el("p", {}, "Connect an account first."), go("#accounts", "Connect accounts")];
  const radio = (name, value, label, checked) => el("label", { className: "pick" }, el("input", { type: "radio", name, value, checked }), label);
  const file = el("input", { type: "file", accept: "video/mp4,video/quicktime,video/webm" }), url = el("input", { type: "url", inputMode: "url", placeholder: "https://" }), bar = el("progress", { max: 1, value: 0, hidden: true });
  const seen = el("video", { controls: true, playsInline: true, preload: "metadata", hidden: !old?.play }); if (old?.play) seen.src = old.play;
  let blob = "";
  file.addEventListener("change", () => { if (blob) URL.revokeObjectURL(blob); blob = file.files[0] ? URL.createObjectURL(file.files[0]) : ""; seen.hidden = !(blob || old?.play); seen.src = blob || old?.play || ""; });
  const title = el("input", { maxLength: 100, required: true, value: old?.title || "" }), caption = el("textarea", { maxLength: 5000, value: old ? old.caption : h.ending }), tags = el("input", { value: (old?.tags || []).join(", ") }), thumb = el("input", { type: "file", accept: "image/jpeg,image/png" });
  const own = [...new Set(on.map(a => a.platform))].map(k => [k, el("textarea", { className: "short", maxLength: k === "tiktok" ? 2200 : 5000, value: old?.texts[k] || "", placeholder: "Same as the caption above" })]);
  const ownBox = el("details", { open: own.some(([, t]) => t.value) }, el("summary", {}, "Different words for each platform"), own.map(([k, t]) => field(NAMES[k] + " caption", t)));
  const when = el("input", { type: "datetime-local", value: plain ? old.when?.replace(" ", "T") || "" : onDay ? onDay + "T" + (h.slot || "x 16:00").slice(-5) : "", min: today + "T00:00" }), ticks = on.map(a => el("label", { className: "pick" }, el("input", { type: "checkbox", value: a.id, checked: !old?.accounts || old.accounts.includes(a.id) }), `${NAMES[a.platform]}: ${a.name}${a.platform === "tiktok" ? " (as a draft)" : ""}`));
  const val = n => form.querySelector(`[name=${n}]:checked`)?.value;

  const about = el("input", { maxLength: 1000, placeholder: "A fox learns to share" }), warn = el("p", { className: "bad", hidden: true });
  const ai = h.ai ? el("div", { className: "box" }, field("What's it about?", about, "The AI looks at three pictures from your video, and at this note if you add one."), btn("Write it for me", async ev => {
    if (!about.value.trim() && !seen.src) throw new Error("Choose a video, or say what it's about.");
    if ((title.value.trim() || own.some(([, t]) => t.value)) && !confirm("Replace the words you have now?")) return;
    note("Writing…");
    const w = await api("ai/write", { about: about.value, kind: val("kind"), kids: val("kids") === "yes", frames: seen.src ? await stills(seen.src) : [] });
    title.value = w.title; tags.value = w.tags.join(", "); caption.value = w.texts[own[0]?.[0]] || w.texts.facebook;
    for (const [k, t] of own) t.value = own.length > 1 ? w.texts[k] : "";
    ownBox.open = own.length > 1; warn.textContent = w.warning ? "Check this first: " + w.warning : ""; warn.hidden = !w.warning;
    note("Done. Read it through and change anything you like.");
  }), warn) : null;
  const video = [field("Video", file, "MP4 or MOV, up to 1 GB."), bar, el("details", {}, el("summary", {}, "Use a link instead"), field("Direct link to the video", url))];
  const form = el("form", { noValidate: true },
    seen, old?.media ? el("details", {}, el("summary", {}, "Use a different video"), video) : video,
    el("fieldset", {}, el("legend", {}, "Type"), radio("kind", "short", "Short / Reel (vertical, up to 90 seconds)", (old?.kind || "short") === "short"), radio("kind", "video", "Full video", old?.kind === "video")),
    ai, field("Title", title), field("Caption", caption), own.length > 1 ? ownBox : null,
    el("fieldset", {}, el("legend", {}, "Is it made for kids?"), radio("kids", "yes", "Yes, it's made for kids", old?.kids === true), radio("kids", "no", "No", old?.kids === false), el("small", {}, "YouTube requires this answer.")),
    el("fieldset", {}, el("legend", {}, "Post to"), ticks),
    el("fieldset", {}, el("legend", {}, "When"), plain ? null : [radio("when", "now", "Now (within 5 minutes)", !onDay), h.slot ? radio("when", "next", `Next free time: ${day(h.slot)}`, false) : null, radio("when", "later", "At a set time", !!onDay)], when, el("small", {}, `Time in ${me.tz.replace("_", " ")}.`)),
    el("details", {}, el("summary", {}, "Tags and thumbnail"), field("YouTube tags", tags, "Separate them with commas."), field("Thumbnail", thumb, "JPG or PNG, under 2 MB. Used for full videos.")));
  when.addEventListener("input", () => { const r = form.querySelector("[name=when][value=later]"); if (r) { r.checked = true; label(); } });
  let sent = null; // keeps an uploaded video if saving fails, so it isn't uploaded twice
  const store = async asDraft => {
    const accounts = ticks.map(t => t.firstChild).filter(i => i.checked).map(i => i.value), has = file.files[0] || url.value.trim() || old?.media;
    if (!asDraft) {
      if (!has) throw new Error("Choose a video.");
      if (!title.value.trim()) throw new Error("Add a title.");
      if (!val("kids")) throw new Error("Say whether the video is made for kids.");
      if (!accounts.length) throw new Error("Choose at least one account.");
    }
    const time = asDraft ? "draft" : plain || val("when") === "later" ? when.value.replace("T", " ").slice(0, 16) : val("when");
    if (!time) throw new Error("Choose a date and time.");
    const b = { kind: val("kind"), title: title.value, caption: caption.value, texts: Object.fromEntries(own.map(([k, t]) => [k, t.value])), tags: tags.value, accounts: !accounts.length || accounts.length === on.length ? null : accounts };
    if (val("kids")) b.kids = val("kids") === "yes";
    if (!plain || time !== old.when) b.when = time;
    if (thumb.files[0]) b.thumb = await send(thumb.files[0], () => {});
    if (file.files[0]) { if (sent?.file !== file.files[0]) { bar.hidden = false; sent = { file: file.files[0], media: await send(file.files[0], v => (bar.value = v)) }; } b.media = sent.media; }
    else if (url.value.trim()) b.media = url.value.trim();
    else if (copy && old.media) b.media = old.media;
    if (copy && !b.thumb && old.thumb) b.thumb = old.thumb;
    await api(same ? "posts/" + old.id : "posts", b);
    note(asDraft ? "Draft saved." : plain ? "Saved." : time === "now" ? "On its way. It will go out within 5 minutes." : "Scheduled."); location.hash = "#home";
  };
  const save = btn("", () => store(false), "main wide");
  const label = () => { save.textContent = plain ? "Save changes" : val("when") === "now" ? "Post now" : "Schedule"; };
  form.addEventListener("change", label); label();
  form.addEventListener("submit", e => { e.preventDefault(); save.click(); });
  return [el("h1", {}, copy ? "Post again" : draft ? "Finish your draft" : old ? "Change post" : "New post"), form, save, plain ? null : btn("Save as draft", () => store(true), "wide")];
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
    el("li", {}, "Open the ", link("https://console.cloud.google.com/auth/clients", "Google Cloud console"), " with the Google account that owns your YouTube channel. Create a project, choose Get started, and pick External as the audience."),
    el("li", {}, "Open ", link("https://console.cloud.google.com/auth/branding", "Branding"), " and save these, or the next step's button stays grey. Home page:", copyRow(location.origin + "/autopost/"), "Privacy policy link:", copyRow(a.privacy), "Authorised domain:", copyRow(location.hostname)),
    el("li", {}, "Open ", link("https://console.cloud.google.com/auth/audience", "Audience"), " and choose Publish app, so it says In production. If it stays in Testing, Google ends the connection after 7 days."),
    el("li", {}, "Turn on the ", link("https://console.cloud.google.com/apis/library/youtube.googleapis.com", "YouTube Data API v3"), " for that project."),
    el("li", {}, "Create a client of type Web application, and add this redirect address:", copyRow(a.callbacks.google)),
    el("li", {}, "Paste the client ID and secret below."),
    el("li", {}, "When you connect, Google lists account names, which may not match your channel's name. Pick the account that owns the channel. Google may also warn that it hasn't verified the app. That's expected, because the app is your own. Choose Advanced, then continue."),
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
  return [
    el("h1", {}, "Accounts"), ...platform("tiktok", "tiktok", "TikTok"), ...platform("google", "youtube", "YouTube"), ...platform("facebook", "facebook", "Facebook"),
    el("h2", {}, "Claude and other AI assistants"), el("p", {}, "Add this address as a custom connector in your assistant, then approve it here. It can then see, schedule, change and cancel your posts."), copyRow(a.mcp),
    a.assistants.length ? el("ul", { className: "list", style: "margin-top:12px" }, a.assistants.map(x => el("li", { className: "row" }, el("h3", {}, x.name), btn("Remove", async () => { await api("assistant/remove", { id: x.id }); note("Removed."); await draw(); }, "danger")))) : null,
  ];
}
async function settingsView() {
  const a = await api("settings"), times = el("div", { className: "acts" }), rules = el("textarea", { maxLength: 1500, value: a.rules, placeholder: "For children aged 4 to 10. Friendly and funny. No romance and nothing scary." }), ending = el("textarea", { className: "short", maxLength: 300, value: a.ending, placeholder: "yourwebsite.co.uk #yourname" });
  const addTime = v => { const t = el("input", { type: "time", value: v, "aria-label": "Posting time" }), row = el("div", { className: "copy" }, t, btn("Remove", async () => row.remove())); times.append(row); };
  a.slots.forEach(addTime);
  const linkBox = el("div");
  const invite = (label, who, text) => btn(label, async () => { linkBox.replaceChildren(el("p", { style: "margin-top:12px" }, text), copyRow((await api("invite", { who })).link)); });
  return [
    el("h1", {}, "Settings"), el("h2", {}, "Phone alerts"), await alertsBox(a.pushKey),
    el("h2", {}, "Usual posting times"), el("p", {}, "New posts can take the next free one with one tap."), times, el("p", { style: "margin-top:8px" }, btn("Add a time", async () => addTime("18:00"))),
    el("h2", {}, "Your style"), field("Rules for the AI", rules, "Who your videos are for, how you like to sound, and anything to avoid."), field("Add to every caption", ending, "Your website and usual hashtags."),
    btn("Save settings", async () => { await api("settings", { slots: [...times.querySelectorAll("input")].map(t => t.value).filter(Boolean), rules: rules.value, ending: ending.value }); note("Saved."); await draw(); }, "main wide"),
    el("h2", {}, "People and devices"), el("div", { className: "acts" }, invite("Add another device", "me", "Open this link on your other device within an hour. It works once and signs in as you, so don't share it."), a.owner && a.invites ? invite("Invite someone", "someone", "Send this link to one person. It works once, for 7 days, and gives them their own separate space.") : null), linkBox,
    el("h2", {}, "Your data"), el("p", {}, el("a", { href: "/autopost/privacy/" }, "Privacy and terms")),
    btn("Delete my space", async () => { if (prompt("This deletes your schedule, connections and sign-in. Videos already posted stay where they are. Type delete to go ahead.") !== "delete") return; await api("leave", { confirm: "delete" }); me = null; await draw(); note("Your space has been deleted."); }, "danger"),
  ];
}
// Alerts use the phone's own notifications. On an iPhone they only work once Autopost is on the Home Screen.
async function alertsBox(key) {
  const iphone = /iPhone|iPad/.test(navigator.userAgent), soft = t => el("p", { className: "soft" }, t);
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) return iphone ? el("div", { className: "box" }, el("p", {}, "To get alerts, put Autopost on your Home Screen:"), el("ol", {}, el("li", {}, "In Safari, tap Share, then Add to Home Screen."), el("li", {}, "Open Autopost from its new icon and sign in."), el("li", {}, "Come back to Settings and turn alerts on."))) : soft("This browser can't show alerts.");
  const reg = await navigator.serviceWorker.getRegistration("/autopost/"), sub = await reg?.pushManager.getSubscription();
  if (sub && Notification.permission === "granted") return el("div", {}, el("p", {}, "Alerts are on for this device."), btn("Turn off", async () => { await api("phone", { endpoint: sub.endpoint, off: true }); await sub.unsubscribe(); await draw(); }));
  return el("div", {}, el("p", {}, "Hear straight away when a post needs you or a video is ready in TikTok."), btn("Turn on alerts", async () => {
    if ((await Notification.requestPermission()) !== "granted") throw new Error("Alerts are blocked for Autopost. Allow them in your phone's settings.");
    await navigator.serviceWorker.register("/autopost/sw.js", { scope: "/autopost/" });
    const s = await (await navigator.serviceWorker.ready).pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: dec(key) });
    try { await api("phone", { endpoint: s.endpoint }); } catch (e) { await s.unsubscribe(); throw e; }
    note("Alerts are on."); await draw();
  }));
}
async function assistantView() {
  const id = q.get("assistant"), a = await api("assistant?id=" + encodeURIComponent(id));
  const reply = yes => async () => { location.href = (await api("assistant", { id, yes })).go; };
  return [el("h1", {}, `Let ${a.name} manage your posts?`), el("p", {}, "It will be able to see, schedule, change and cancel posts on your connected accounts. Posts are public once they go out."),
    el("div", { className: "box" + (/^(localhost|127\.|\[::1)/.test(a.host) ? " warn" : "") }, el("p", {}, "You'll be sent back to ", el("strong", {}, a.host), ". Only continue if you started this yourself.")),
    el("div", { className: "acts" }, btn("Allow", reply(true), "main"), btn("Don't allow", reply(false)))];
}

async function draw() {
  const turn = ++drawing, hash = location.hash.slice(1), page = q.get("assistant") && me ? "assistant" : /^(edit|copy|new)-/.test(hash) ? hash.split("-")[0] : ["new", "accounts", "settings"].includes(hash) ? hash : "home", rest = hash.slice(page.length + 1);
  $("#tabs").hidden = $("#signout").hidden = !me;
  for (const a of document.querySelectorAll("#tabs a")) a.hash === "#" + page ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  let out;
  try { out = !me ? signInView() : await { home: homeView, new: () => postView("", false, rest), edit: () => postView(rest), copy: () => postView(rest, true), accounts: accountsView, settings: settingsView, assistant: assistantView }[page](); }
  catch (e) { out = [el("p", { className: "bad" }, e.message), btn("Try again", async () => { q.delete("assistant"); await draw(); })]; }
  if (turn === drawing) view.replaceChildren(...out.filter(Boolean));
}
async function start() { const r = await api("me"); me = r.me; today = r.today || ""; await draw(); }
addEventListener("hashchange", () => { scrollTo(0, 0); draw(); });
$("#signout").addEventListener("click", ev => busy(ev.currentTarget, async () => { await api("logout", {}); me = null; await draw(); }));
if (q.get("error")) note(q.get("error")); else if (q.get("connected")) note("Connected.");
dropQuery("error"); dropQuery("connected");
start().catch(e => view.replaceChildren(el("p", { className: "bad" }, e.message), btn("Try again", start)));
