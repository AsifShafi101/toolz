/* etoolbox admin: payment links, basic settings and a small usage dashboard.
   The admin key lives only in this tab (sessionStorage) and is sent as a Bearer token to /api/admin/*. */
(function () {
  "use strict";
  var KEY = "etb-admin", $ = function (id) { return document.getElementById(id); };
  var FIELDS = [
    ["Payments", [
      ["paypalProUrl", "PayPal link for Pro", "url", "e.g. https://www.paypal.com/ncp/payment/… or https://paypal.me/yourname", "Shows a “Pay with PayPal” button on the Pro plan."],
      ["proMonthlyCheckoutUrl", "Pro monthly checkout link", "url", "Stripe, PayPal or any https payment link", "While empty, the button opens an early-access email instead."],
      ["proYearlyCheckoutUrl", "Pro yearly checkout link", "url", "https://…", ""],
      ["paypalDonateUrl", "PayPal “Support us” link", "url", "https://paypal.me/yourname", "Adds a small “Support etoolbox” link to the footer."],
    ]],
    ["Basic info", [
      ["proMonthlyPrice", "Pro monthly price", "short", "£5.99", "As shown on the pricing page."],
      ["proYearlyPrice", "Pro yearly price", "short", "£49", ""],
      ["contactEmail", "Contact email", "email", "hello@etoolbox.co.uk", "Used by the early-access and contact buttons."],
    ]],
    ["Site notice", [
      ["notice", "Notice text", "text", "e.g. New: Spanish and Arabic versions of 24 more tools", "A slim bar at the top of every page. Leave empty to hide it."],
      ["noticeUrl", "Notice link", "url", "https://etoolbox.co.uk/…", "Optional. Makes the notice clickable."],
    ]],
  ];
  function token() { try { return sessionStorage.getItem(KEY) || ""; } catch (e) { return ""; } }
  function api(path, opts) {
    opts = opts || {};
    return fetch("/api/admin/" + path, { method: opts.method || "GET", headers: { "authorization": "Bearer " + encodeURIComponent(token()), "content-type": "application/json" }, body: opts.body ? JSON.stringify(opts.body) : undefined, cache: "no-store" })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var e = new Error(j.error || ("Error " + r.status)); e.status = r.status; e.fields = j.fields; throw e; } return j; }); });
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function nf(n) { return Number(n || 0).toLocaleString("en-GB"); }

  function showApp(on) { $("adm-login").hidden = on; $("adm-app").hidden = !on; $("adm-logout").style.display = on ? "" : "none"; }
  function login(e) {
    e.preventDefault(); var k = $("adm-key").value.trim(), msg = $("adm-login-msg");
    if (k.length < 16) { msg.textContent = "The admin key is at least 16 characters."; return; }
    try { sessionStorage.setItem(KEY, k); } catch (er) {}
    msg.textContent = "Checking…";
    api("settings").then(function (s) { $("adm-key").value = ""; msg.textContent = ""; showApp(true); fillSettings(s); loadDash(); })
      .catch(function (er) { try { sessionStorage.removeItem(KEY); } catch (x) {} msg.textContent = er.message; });
  }
  function logout() { try { sessionStorage.removeItem(KEY); } catch (e) {} showApp(false); scrollTo(0, 0); $("adm-key").focus(); }
  function signOut() { $("adm-key").value = ""; logout(); $("adm-login-msg").textContent = "You're signed out."; }

  function buildForm() {
    $("adm-fields").innerHTML = FIELDS.map(function (g) {
      return '<fieldset class="adm-group"><legend>' + g[0] + "</legend>" + g[1].map(function (f) {
        return '<label class="adm-field" for="f-' + f[0] + '"><span>' + f[1] + "</span>" +
          '<input id="f-' + f[0] + '" name="' + f[0] + '" type="' + (f[2] === "url" ? "url" : f[2] === "email" ? "email" : "text") + '" placeholder="' + esc(f[3]) + '" autocomplete="off" spellcheck="false" maxlength="' + (f[2] === "short" ? 20 : f[2] === "url" ? 500 : 200) + '">' +
          (f[4] ? '<small>' + f[4] + "</small>" : "") + "</label>";
      }).join("") + "</fieldset>";
    }).join("");
  }
  function fillSettings(s) { FIELDS.forEach(function (g) { g[1].forEach(function (f) { $("f-" + f[0]).value = s[f[0]] || ""; $("f-" + f[0]).classList.remove("bad"); }); }); }
  function save(e) {
    e.preventDefault(); var body = {}, msg = $("adm-save-msg");
    FIELDS.forEach(function (g) { g[1].forEach(function (f) { body[f[0]] = $("f-" + f[0]).value.trim(); $("f-" + f[0]).classList.remove("bad"); }); });
    msg.className = "muted"; msg.textContent = "Saving…";
    api("settings", { method: "POST", body: body }).then(function (s) { fillSettings(s); msg.className = "good"; msg.textContent = "Saved. The live site picks this up within about a minute."; })
      .catch(function (er) { (er.fields || []).forEach(function (k) { var el = $("f-" + k); if (el) el.classList.add("bad"); }); msg.className = "warn"; msg.textContent = er.message + (er.fields ? " (links must start with https://)" : ""); if (er.status === 401) logout(); });
  }

  function loadDash() {
    var box = $("adm-dash"); box.innerHTML = '<p class="muted">Loading…</p>';
    api("dashboard").then(function (d) {
      var max = Math.max.apply(null, d.daily.map(function (x) { return x.visits + x.uses; }).concat([1]));
      var bars = d.daily.map(function (x) {
        var h1 = Math.round(x.visits / max * 100), h2 = Math.round(x.uses / max * 100);
        return '<div class="adm-bar" title="' + x.day + ": " + nf(x.visits) + " visits, " + nf(x.uses) + ' uses"><i class="v" style="height:' + h1 + '%"></i><i class="u" style="height:' + h2 + '%"></i><span>' + x.day.slice(8) + "</span></div>";
      }).join("");
      var rate = d.feedback.total ? Math.round(d.feedback.up / d.feedback.total * 100) + "%" : "–";
      box.innerHTML =
        '<div class="adm-cards">' +
          card("Visits", nf(d.totals.visits), "pages opened (one per tab session)") + card("Tool uses", nf(d.totals.uses), "times a tool did its job") +
          card("Feedback", nf(d.feedback.total), nf(d.feedback.up) + " 👍 · " + nf(d.feedback.down) + " 👎") + card("Helpful", rate, "of votes said yes") +
        "</div>" +
        '<section class="adm-panel"><h2>Last 14 days</h2><div class="adm-chart">' + bars + '</div><p class="adm-key"><i class="v"></i> Visits <i class="u"></i> Uses <span class="muted">· daily figures start from when this dashboard went live</span></p></section>' +
        '<div class="adm-two"><section class="adm-panel"><h2>Most used tools</h2>' + (d.top.length ? '<table class="adm-table"><tbody>' + d.top.map(function (t) { return '<tr><td><a href="/' + esc(t.tool) + '/" target="_blank" rel="noopener">' + esc(t.tool) + "</a></td><td>" + nf(t.uses) + "</td></tr>"; }).join("") + "</tbody></table>" : '<p class="muted">No uses yet.</p>') + "</section>" +
        '<section class="adm-panel"><h2>Latest comments</h2>' + (d.comments.length ? '<ul class="adm-comments">' + d.comments.map(function (c) { return "<li><span>" + (c.vote > 0 ? "👍" : "👎") + " <b>" + esc(c.tool) + '</b> <span class="muted">' + new Date(c.ts).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + "</span></span>" + esc(c.comment) + "</li>"; }).join("") + "</ul>" : '<p class="muted">No comments yet.</p>') + "</section></div>";
    }).catch(function (er) { box.innerHTML = '<p class="warn">' + esc(er.message) + "</p>"; if (er.status === 401) logout(); });
  }
  /* ----- Pro keys ----- */
  function loadKeys() {
    var box = $("adm-key-list"); box.innerHTML = '<p class="muted">Loading…</p>';
    api("keys").then(function (d) {
      if (!d.keys.length) { box.innerHTML = '<p class="muted">No keys yet.</p>'; return; }
      var today = new Date().toISOString().slice(0, 10);
      box.innerHTML = '<div style="overflow-x:auto"><table class="adm-table"><thead><tr><th>Key</th><th>Customer</th><th>Expires</th><th>PayPal ID</th><th>Status</th><th></th></tr></thead><tbody>' +
        d.keys.map(function (k) {
          var st = k.revoked ? "Cancelled" : (k.expires && k.expires < today ? "Expired" : "Active");
          return '<tr class="' + (k.revoked ? "rev" : "") + '"><td><code>' + esc(k.key) + "</code></td><td>" + esc(k.email) + (k.note ? '<br><small class="muted">' + esc(k.note) + "</small>" : "") + "</td><td>" + esc(k.expires || "never") + "</td><td>" + esc(k.ref || "–") + "</td><td>" + st + "</td>" +
            '<td><button type="button" class="adm-mini" data-revoke="' + esc(k.key) + '"' + (k.revoked ? ' data-undo="1">Restore' : ">Cancel") + "</button></td></tr>";
        }).join("") + "</tbody></table></div>";
    }).catch(function (er) { box.innerHTML = '<p class="warn">' + esc(er.message) + "</p>"; if (er.status === 401) logout(); });
  }
  function createKey(e) {
    e.preventDefault(); var f = $("adm-key-form"), msg = $("adm-key-msg"), out = $("adm-key-new");
    var body = { email: f.email.value.trim(), months: +f.months.value, ref: f.ref.value.trim(), note: f.note.value.trim() };
    if (!body.ref && !confirm("No PayPal transaction ID entered. Create the key anyway?")) return;
    msg.className = "muted"; msg.textContent = "Creating…";
    api("keys", { method: "POST", body: body }).then(function (k) {
      msg.textContent = ""; f.email.value = ""; f.ref.value = ""; f.note.value = "";
      var mail = "Hi,\n\nThank you for buying etoolbox Pro. Your Pro key is:\n\n" + k.key + "\n\nTo use it, open https://etoolbox.co.uk/pricing/ and enter the key under \u201cActivate Pro\u201d. You can use it on your own devices until " + new Date(k.expires).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) + ".\n\nIf you need anything, just reply to this email.\n\netoolbox";
      out.hidden = false;
      out.innerHTML = '<div class="adm-newkey"><b>Key created for ' + esc(k.email) + '</b><code id="adm-k">' + esc(k.key) + '</code><button type="button" class="btn secondary" id="adm-copy-k">Copy key</button> <button type="button" class="btn secondary" id="adm-copy-m">Copy email to send</button> <a class="btn secondary" id="adm-mailto" href="mailto:' + encodeURIComponent(k.email) + "?subject=" + encodeURIComponent("Your etoolbox Pro key") + "&body=" + encodeURIComponent(mail) + '">Open in email</a><textarea readonly aria-label="Email to send">' + esc(mail) + "</textarea></div>";
      $("adm-copy-k").onclick = function () { copy(k.key, this); }; $("adm-copy-m").onclick = function () { copy(mail, this); };
      loadKeys();
    }).catch(function (er) { msg.className = "warn"; msg.textContent = er.message; if (er.status === 401) logout(); });
  }
  function copy(t, b) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { var o = b.textContent; b.textContent = "Copied ✓"; setTimeout(function () { b.textContent = o; }, 1500); }); }
  function revoke(e) {
    var b = e.target.closest("[data-revoke]"); if (!b) return;
    var undo = b.hasAttribute("data-undo"), k = b.getAttribute("data-revoke");
    if (!undo && !confirm("Cancel " + k + "? It stops working on the customer's devices within a day.")) return;
    api("keys/revoke", { method: "POST", body: { key: k, undo: undo } }).then(loadKeys).catch(function (er) { alert(er.message); });
  }

  function card(a, b, c) { return '<div class="adm-card"><span>' + a + "</span><strong>" + b + "</strong><small>" + c + "</small></div>"; }

  document.addEventListener("DOMContentLoaded", function () {
    buildForm();
    $("adm-login-form").addEventListener("submit", login);
    $("adm-tab-set").addEventListener("submit", save);
    $("adm-logout").addEventListener("click", signOut);
    $("adm-refresh").addEventListener("click", loadDash);
    $("adm-key-form").addEventListener("submit", createKey);
    $("adm-key-list").addEventListener("click", revoke);
    document.querySelectorAll("[data-adm-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-adm-tab");
        document.querySelectorAll("[data-adm-tab]").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
        $("adm-tab-dash").hidden = t !== "dash"; $("adm-tab-set").hidden = t !== "set"; $("adm-tab-keys").hidden = t !== "keys";
        if (t === "keys") loadKeys();
      });
    });
    if (token()) api("settings").then(function (s) { showApp(true); fillSettings(s); loadDash(); }).catch(function () { logout(); });
  });
})();
