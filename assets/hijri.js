/* etoolbox – Hijri ↔ Gregorian date converter. Uses the Umm al-Qura calendar built into the browser (Intl, ICU). */
(function () {
  "use strict";
  var DAY = 864e5;
  var NAMES = {
    en: ["Muharram", "Safar", "Rabi' al-Awwal", "Rabi' al-Thani", "Jumada al-Ula", "Jumada al-Akhirah", "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qa'dah", "Dhu al-Hijjah"],
    es: ["Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani", "Yumada al-Ula", "Yumada al-Ajira", "Rayab", "Shaabán", "Ramadán", "Shawwal", "Dhu al-Qada", "Dhu al-Hiyya"],
    ar: ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"]
  };
  var FMT = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" });
  function lang() { var l = document.documentElement.lang || "en"; return /^ar/.test(l) ? "ar" : /^es/.test(l) ? "es" : "en"; }
  function toHijri(date) { // date: UTC midnight Date
    var o = {}; FMT.formatToParts(date).forEach(function (p) { if (p.type === "day" || p.type === "month" || p.type === "year") o[p.type] = parseInt(p.value, 10); });
    return { y: o.year, m: o.month, d: o.day };
  }
  function fromHijri(y, m, d) { // -> Date (UTC) or null when that day doesn't exist
    if (!(y >= 1300 && y <= 1600) || !(m >= 1 && m <= 12) || !(d >= 1 && d <= 30)) return null;
    var est = Date.UTC(622, 6, 16) + ((y - 1) * 354.36707 + (m - 1) * 29.530588 + (d - 1)) * DAY;
    for (var i = 0; i < 8; i++) { var h = toHijri(new Date(est)), diff = (y - h.y) * 354.36707 + (m - h.m) * 29.530588 + (d - h.d); if (Math.abs(diff) < 0.5) break; est += Math.round(diff) * DAY; }
    est = Math.round(est / DAY) * DAY;
    for (var k = -3; k <= 3; k++) { var t = new Date(est + k * DAY), q = toHijri(t); if (q.y === y && q.m === m && q.d === d) return t; }
    return null;
  }
  function monthLength(y, m) { return fromHijri(y, m, 30) ? 30 : 29; }
  function hijriText(h, l) { l = l || lang(); return l === "ar" ? h.d + " " + NAMES.ar[h.m - 1] + " " + h.y + " هـ" : h.d + " " + NAMES[l][h.m - 1] + " " + h.y + (l === "es" ? " d. H." : " AH"); }
  function gregText(dt) { return dt.toLocaleDateString(window.LOC ? LOC() : "en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }); }
  function isoUTC(dt) { return dt.toISOString().slice(0, 10); }
  function init(form) {
    var E = form.elements, l = lang(), now = new Date(), today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())), th = toHijri(today);
    var tEl = document.getElementById("hj-today"); tEl.innerHTML = "<strong>" + hijriText(th) + "</strong> · " + gregText(today);
    E.hm.innerHTML = NAMES[l].map(function (n, i) { return "<option value='" + (i + 1) + "'>" + (i + 1) + " · " + n + "</option>"; }).join("");
    function outRow(a, b) { return '<div class="calc-row big"><span>' + a + "</span><strong>" + b + "</strong></div>"; }
    function g2h() {
      var o = document.getElementById("hj-out1"), v = E.gdate.value; if (!v) { o.innerHTML = ""; return; }
      var p = v.split("-").map(Number), dt = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
      if (p[0] < 1883 || p[0] > 2174) { o.innerHTML = '<p class="warn">' + T("Choose a date between 1883 and 2174.") + "</p>"; return; }
      var h = toHijri(dt); o.innerHTML = outRow(T("Hijri date"), hijriText(h)) + '<div class="calc-row"><span>' + T("Day") + "</span><strong>" + dt.toLocaleDateString(window.LOC ? LOC() : "en-GB", { weekday: "long", timeZone: "UTC" }) + "</strong></div>";
      form.setAttribute("data-hijri", h.y + "-" + h.m + "-" + h.d);
    }
    function h2g() {
      var o = document.getElementById("hj-out2"), y = parseInt(E.hy.value, 10), m = parseInt(E.hm.value, 10), d = parseInt(E.hd.value, 10);
      if (!y || !d) { o.innerHTML = ""; return; }
      if (y < 1300 || y > 1600) { o.innerHTML = '<p class="warn">' + T("Enter a Hijri year between 1300 and 1600.") + "</p>"; form.setAttribute("data-greg", "err"); return; }
      var dt = fromHijri(y, m, d);
      if (!dt) { o.innerHTML = '<p class="warn">' + T("{m} {y} has only {n} days.", { m: NAMES[l][m - 1], y: y, n: monthLength(y, m) }) + "</p>"; form.setAttribute("data-greg", "err"); return; }
      o.innerHTML = outRow(T("Gregorian date"), gregText(dt)); form.setAttribute("data-greg", isoUTC(dt));
    }
    E.gdate.value = isoUTC(today); E.hy.value = th.y; E.hm.value = th.m; E.hd.value = th.d;
    E.gdate.addEventListener("input", g2h); ["hy", "hm", "hd"].forEach(function (k) { E[k].addEventListener("input", h2g); E[k].addEventListener("change", h2g); });
    form.addEventListener("submit", function (e) { e.preventDefault(); }); g2h(); h2g();
    // Month table for the Hijri year shown
    function table() {
      var y = parseInt(E.hy.value, 10), tb = document.getElementById("hj-year"); if (!(y >= 1300 && y <= 1600)) { tb.innerHTML = ""; return; }
      document.getElementById("hj-year-h").textContent = T("Months of {y}", { y: y + (l === "ar" ? " هـ" : l === "es" ? " d. H." : " AH") });
      tb.innerHTML = NAMES[l].map(function (n, i) { var s = fromHijri(y, i + 1, 1); return "<tr><td>" + (i + 1) + ". " + n + "</td><td>" + (s ? s.toLocaleDateString(window.LOC ? LOC() : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "–") + "</td><td>" + monthLength(y, i + 1) + "</td></tr>"; }).join("");
    }
    E.hy.addEventListener("input", table); table();
  }
  window.ETBHijri = { toHijri: toHijri, fromHijri: fromHijri, monthLength: monthLength, hijriText: hijriText };
  document.addEventListener("DOMContentLoaded", function () { var f = document.querySelector("form[data-hijri-conv]"); if (f) init(f); });
})();
