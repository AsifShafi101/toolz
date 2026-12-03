/* etoolbox – Arabic text tools (keyboard layout fixer, tashkeel remover, text direction / reshaper) and
   number to words in English, Spanish and Arabic. Everything runs in the browser. */
(function () {
  "use strict";
  function $(id) { return document.getElementById(id); }
  function copy(btn, get) { btn.addEventListener("click", function () { navigator.clipboard.writeText(get()).then(function () { var o = btn.textContent; btn.textContent = T("Copied ✓"); setTimeout(function () { btn.textContent = o; }, 1300); }); }); }

  // ---------------- Keyboard layout (Arabic 101 / standard PC layout) ----------------
  var KB = { q: "ض", w: "ص", e: "ث", r: "ق", t: "ف", y: "غ", u: "ع", i: "ه", o: "خ", p: "ح", "[": "ج", "]": "د",
    a: "ش", s: "س", d: "ي", f: "ب", g: "ل", h: "ا", j: "ت", k: "ن", l: "م", ";": "ك", "'": "ط",
    z: "ئ", x: "ء", c: "ؤ", v: "ر", b: "لا", n: "ى", m: "ة", ",": "و", ".": "ز", "/": "ظ", "`": "ذ",
    Q: "َ", W: "ً", E: "ُ", R: "ٌ", T: "لإ", Y: "إ", U: "‘", I: "÷", O: "×", P: "؛", "{": "<", "}": ">",
    A: "ِ", S: "ٍ", D: "]", F: "[", G: "لأ", H: "أ", J: "ـ", K: "،", L: "/", ":": ":", '"': '"',
    Z: "~", X: "ْ", C: "}", V: "{", B: "لآ", N: "آ", M: "’", "<": ",", ">": ".", "?": "؟", "~": "ّ" };
  var REV = {}; Object.keys(KB).forEach(function (k) { if (!(KB[k] in REV) || /[a-z]/.test(k)) REV[KB[k]] = k; });
  function enToAr(t, ignoreCase) { var out = ""; for (var i = 0; i < t.length; i++) { var c = t[i], k = ignoreCase && /[A-Z]/.test(c) ? c.toLowerCase() : c; out += KB.hasOwnProperty(k) ? KB[k] : c; } return out; }
  function arToEn(t) { var out = ""; for (var i = 0; i < t.length; i++) { var two = t.substr(i, 2); if (REV.hasOwnProperty(two) && two.length === 2) { out += REV[two]; i++; continue; } var c = t[i]; out += REV.hasOwnProperty(c) && /[؀-ۿ‘’÷×ـ]/.test(c) ? REV[c] : c; } return out; }
  function isArabic(t) { var a = (t.match(/[؀-ۿ]/g) || []).length, l = (t.match(/[A-Za-z]/g) || []).length; return a > l; }
  function initKb(form) {
    var E = form.elements, out = $("kb-out");
    function run() { var t = E.inp.value, dir = E.dir.value === "auto" ? (isArabic(t) ? "ar2en" : "en2ar") : E.dir.value;
      out.value = dir === "ar2en" ? arToEn(t) : enToAr(t, E.caps.checked); out.dir = dir === "ar2en" ? "ltr" : "rtl"; $("kb-which").textContent = dir === "ar2en" ? T("Arabic letters → English keys") : T("English keys → Arabic letters"); }
    form.addEventListener("input", run); form.addEventListener("change", run); form.addEventListener("submit", function (e) { e.preventDefault(); });
    copy($("kb-copy"), function () { return out.value; }); run();
  }

  // ---------------- Tashkeel remover ----------------
  function stripTashkeel(t, o) {
    o = o || {}; t = t.replace(/[ً-ٰٟۖ-ۭ]/g, "");
    if (o.tatweel) t = t.replace(/ـ/g, "");
    if (o.alef) t = t.replace(/[أإآٱ]/g, "ا");
    if (o.yaa) t = t.replace(/ى(?=\s|$|[^؀-ۿ])/g, "ي");
    if (o.taa) t = t.replace(/ة(?=\s|$|[^؀-ۿ])/g, "ه");
    return t;
  }
  function initTashkeel(form) {
    var E = form.elements, out = $("ts-out");
    function run() { out.value = stripTashkeel(E.inp.value, { tatweel: E.tatweel.checked, alef: E.alef.checked, yaa: E.yaa.checked, taa: E.taa.checked });
      var removed = E.inp.value.length - out.value.length; $("ts-stat").textContent = T("{n} characters removed", { n: NF(removed) }); }
    form.addEventListener("input", run); form.addEventListener("change", run); form.addEventListener("submit", function (e) { e.preventDefault(); });
    copy($("ts-copy"), function () { return out.value; }); run();
  }

  // ---------------- Text direction & reshaper ----------------
  var F = { "ء": [0xFE80], "آ": [0xFE81, 0xFE82], "أ": [0xFE83, 0xFE84], "ؤ": [0xFE85, 0xFE86], "إ": [0xFE87, 0xFE88], "ئ": [0xFE89, 0xFE8A, 0xFE8B, 0xFE8C], "ا": [0xFE8D, 0xFE8E],
    "ب": [0xFE8F, 0xFE90, 0xFE91, 0xFE92], "ة": [0xFE93, 0xFE94], "ت": [0xFE95, 0xFE96, 0xFE97, 0xFE98], "ث": [0xFE99, 0xFE9A, 0xFE9B, 0xFE9C], "ج": [0xFE9D, 0xFE9E, 0xFE9F, 0xFEA0],
    "ح": [0xFEA1, 0xFEA2, 0xFEA3, 0xFEA4], "خ": [0xFEA5, 0xFEA6, 0xFEA7, 0xFEA8], "د": [0xFEA9, 0xFEAA], "ذ": [0xFEAB, 0xFEAC], "ر": [0xFEAD, 0xFEAE], "ز": [0xFEAF, 0xFEB0],
    "س": [0xFEB1, 0xFEB2, 0xFEB3, 0xFEB4], "ش": [0xFEB5, 0xFEB6, 0xFEB7, 0xFEB8], "ص": [0xFEB9, 0xFEBA, 0xFEBB, 0xFEBC], "ض": [0xFEBD, 0xFEBE, 0xFEBF, 0xFEC0],
    "ط": [0xFEC1, 0xFEC2, 0xFEC3, 0xFEC4], "ظ": [0xFEC5, 0xFEC6, 0xFEC7, 0xFEC8], "ع": [0xFEC9, 0xFECA, 0xFECB, 0xFECC], "غ": [0xFECD, 0xFECE, 0xFECF, 0xFED0],
    "ف": [0xFED1, 0xFED2, 0xFED3, 0xFED4], "ق": [0xFED5, 0xFED6, 0xFED7, 0xFED8], "ك": [0xFED9, 0xFEDA, 0xFEDB, 0xFEDC], "ل": [0xFEDD, 0xFEDE, 0xFEDF, 0xFEE0],
    "م": [0xFEE1, 0xFEE2, 0xFEE3, 0xFEE4], "ن": [0xFEE5, 0xFEE6, 0xFEE7, 0xFEE8], "ه": [0xFEE9, 0xFEEA, 0xFEEB, 0xFEEC], "و": [0xFEED, 0xFEEE], "ى": [0xFEEF, 0xFEF0], "ي": [0xFEF1, 0xFEF2, 0xFEF3, 0xFEF4],
    "ـ": [0x0640, 0x0640, 0x0640, 0x0640] };
  var LA = { "آ": [0xFEF5, 0xFEF6], "أ": [0xFEF7, 0xFEF8], "إ": [0xFEF9, 0xFEFA], "ا": [0xFEFB, 0xFEFC] };
  var HARAKA = /[ً-ٰٟ]/;
  function dual(c) { return F[c] && F[c].length === 4; }
  function reshape(text, keepMarks) {
    var s = Array.from(text), out = "";
    function prevLetter(i) { for (var j = i - 1; j >= 0; j--) { if (HARAKA.test(s[j])) continue; return s[j]; } return null; }
    function nextLetter(i) { for (var j = i + 1; j < s.length; j++) { if (HARAKA.test(s[j])) continue; return { c: s[j], i: j }; } return null; }
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (HARAKA.test(c)) { if (keepMarks) out += c; continue; }
      if (!F[c]) { out += c; continue; }
      var p = prevLetter(i), prevConn = p && dual(p) && (F[p] || p === "لا"), n = nextLetter(i);
      if (c === "ل" && n && LA[n.c]) { out += String.fromCharCode(LA[n.c][prevConn ? 1 : 0]); i = n.i; continue; }
      var nextConn = dual(c) && n && !!F[n.c], f = F[c];
      out += String.fromCharCode(prevConn && nextConn ? f[3] : prevConn ? (f[1] || f[0]) : nextConn ? f[2] : f[0]);
    }
    return out;
  }
  function visualRtl(line) { // reverse for apps without RTL support, keeping numbers and Latin runs in order
    var r = Array.from(line).reverse().join("");
    return r.replace(/[A-Za-z0-9][A-Za-z0-9 .,:%\/+\-]*[A-Za-z0-9]|[A-Za-z0-9]/g, function (m) { return Array.from(m).reverse().join(""); });
  }
  var MARKS = { rlm: "‏", lrm: "‎", rli: "⁧", lri: "⁦", pdi: "⁩" };
  function direction(t, mode, keepMarks) {
    if (mode === "fix") return t.split("\n").map(function (l) { return visualRtl(reshape(l, keepMarks)); }).join("\n");
    if (mode === "rlm") return t.split("\n").map(function (l) { return l ? MARKS.rlm + l : l; }).join("\n");
    if (mode === "rli") return t.split("\n").map(function (l) { return l ? MARKS.rli + l + MARKS.pdi : l; }).join("\n");
    if (mode === "lri") return t.split("\n").map(function (l) { return l ? MARKS.lri + l + MARKS.pdi : l; }).join("\n");
    if (mode === "strip") return t.replace(/[‎‏‪-‮⁦-⁩]/g, "");
    return t;
  }
  function initDir(form) {
    var E = form.elements, out = $("dr-out");
    function run() { out.value = direction(E.inp.value, E.mode.value, E.marks.checked); out.dir = E.mode.value === "fix" ? "ltr" : "auto"; $("dr-marks").hidden = E.mode.value !== "fix"; }
    form.addEventListener("input", run); form.addEventListener("change", run); form.addEventListener("submit", function (e) { e.preventDefault(); });
    copy($("dr-copy"), function () { return out.value; }); run();
  }

  // ---------------- Number to words ----------------
  var EN1 = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"],
    EN10 = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"], ENS = ["", "thousand", "million", "billion", "trillion"];
  function en999(n) { var h = Math.floor(n / 100), r = n % 100, s = []; if (h) s.push(EN1[h] + " hundred"); if (r) { var w = r < 20 ? EN1[r] : EN10[Math.floor(r / 10)] + (r % 10 ? "-" + EN1[r % 10] : ""); s.push(h ? "and " + w : w); } return s.join(" "); }
  function enWords(n) { if (n === 0) return "zero"; var parts = [], i = 0, lowHasAnd = false; while (n > 0) { var g = n % 1000; if (g) { var w = en999(g); if (i === 0 && g < 100 && n >= 1000) w = "and " + w; parts.unshift(w + (ENS[i] ? " " + ENS[i] : "")); } n = Math.floor(n / 1000); i++; } return parts.join(" ").replace(/ and and /g, " and ").replace(/, $/, ""); }

  var ES1 = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve",
    "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"],
    ES10 = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"],
    ES100 = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
  function es99(n) { return n < 30 ? ES1[n] : ES10[Math.floor(n / 10)] + (n % 10 ? " y " + ES1[n % 10] : ""); }
  function es999(n) { if (n === 100) return "cien"; var h = Math.floor(n / 100), r = n % 100; return [h ? ES100[h] : "", r ? es99(r) : ""].filter(Boolean).join(" "); }
  function apocope(w) { return w.replace(/veintiuno$/, "veintiún").replace(/(^| )uno$/, "$1un"); } // before mil, millones and masculine nouns
  function esWords(n, masc) {
    if (n === 0) return "cero";
    var mill = Math.floor(n / 1e6), rest = n % 1e6, out = [];
    if (mill) { var mw = mill >= 1e6 ? esWords(Math.floor(mill / 1e6), true) + (Math.floor(mill / 1e6) === 1 ? " billón" : " billones") + (mill % 1e6 ? " " + esWordsBelowMillion(mill % 1e6, true) + " millones" : "") : null;
      if (!mw) mw = mill === 1 ? "un millón" : apocope(esWordsBelowMillion(mill, true)) + " millones";
      out.push(mw); }
    if (rest) out.push(esWordsBelowMillion(rest, masc));
    return out.join(" ").replace(/\s+/g, " ");
  }
  function esWordsBelowMillion(n, masc) { var th = Math.floor(n / 1000), r = n % 1000, out = []; if (th) out.push(th === 1 ? "mil" : apocope(es999(th)) + " mil"); if (r) out.push(masc ? apocope(es999(r)) : es999(r)); return out.join(" "); }

  var AR1 = ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"],
    AR10 = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"],
    AR100 = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"],
    ARS = [null, ["ألف", "ألفان", "آلاف", "ألفًا"], ["مليون", "مليونان", "ملايين", "مليونًا"], ["مليار", "ملياران", "مليارات", "مليارًا"], ["تريليون", "تريليونان", "تريليونات", "تريليونًا"]];
  function ar999(n) { var h = Math.floor(n / 100), r = n % 100, s = []; if (h) s.push(AR100[h]); if (r) s.push(r < 20 ? AR1[r] : (r % 10 ? AR1[r % 10] + " و" + AR10[Math.floor(r / 10)] : AR10[Math.floor(r / 10)])); return s.join(" و"); }
  var ARF = ["", "", "", "ثلاث", "أربع", "خمس", "ست", "سبع", "ثماني", "تسع", "عشر"];
  function arFem(n) { // 3-99 with a feminine counted noun (gender polarity)
    var u = n % 10, t = Math.floor(n / 10);
    if (n <= 10) return n === 10 ? "عشر" : ARF[n];
    if (n === 11) return "إحدى عشرة"; if (n === 12) return "اثنتا عشرة"; if (n < 20) return ARF[u] + " عشرة";
    return (u ? (u === 1 ? "إحدى" : u === 2 ? "اثنتان" : ARF[u]) + " و" : "") + AR10[t];
  }
  function counted(c, forms) { // number + counted noun with Arabic agreement: [singular, dual, plural, accusative]
    var r = c % 100;
    if (c === 1) return forms[0]; if (c === 2) return forms[1];
    if (r >= 3 && r <= 10) return ar999(c) + " " + forms[2];
    if (r >= 11 && r <= 99) return ar999(c) + " " + forms[3];
    return ar999(c) + " " + forms[0];
  }
  function arWords(n) {
    if (n === 0) return "صفر"; var parts = [], i = 0;
    while (n > 0) { var g = n % 1000; if (g) parts.unshift(i === 0 ? ar999(g) : counted(g, ARS[i])); n = Math.floor(n / 1000); i++; }
    return parts.join(" و");
  }
  var CUR = {
    en: { none: null, gbp: ["pound", "pounds", "penny", "pence"], usd: ["dollar", "dollars", "cent", "cents"], eur: ["euro", "euros", "cent", "cents"] },
    es: { none: null, eur: ["euro", "euros", "céntimo", "céntimos"], usd: ["dólar", "dólares", "centavo", "centavos"], mxn: "MXN" },
    ar: { none: null, sar: [["ريال", "ريالان", "ريالات", "ريالًا"], ["هللة", "هللتان", "هللات", "هللة"], "ريال سعودي", true], aed: [["درهم", "درهمان", "دراهم", "درهمًا"], ["فلس", "فلسان", "فلوس", "فلسًا"], "درهم إماراتي"],
          egp: [["جنيه", "جنيهان", "جنيهات", "جنيهًا"], ["قرش", "قرشان", "قروش", "قرشًا"], "جنيه مصري"], usd: [["دولار", "دولاران", "دولارات", "دولارًا"], ["سنت", "سنتان", "سنتات", "سنتًا"], "دولار أمريكي"] } };
  function arMoney(n, cents, c) { // e.g. 1250.75 SAR -> "ألف ومئتان وخمسون ريالًا وخمس وسبعون هللة" (simplified agreement for the fraction)
    var main = n === 0 ? "صفر " + c[0][0] : n === 1 ? c[0][0] + " واحد" : n === 2 ? c[0][1] : (function () { var w = arWords(n), r = n % 100; return w + " " + (r >= 3 && r <= 10 ? c[0][2] : r >= 11 && r <= 99 ? c[0][3] : c[0][0]); })();
    if (!cents) return main;
    var sub = cents === 1 ? c[1][0] + (c[3] ? " واحدة" : " واحد") : cents === 2 ? c[1][1] : (c[3] ? arFem(cents) : arWords(cents)) + " " + (cents <= 10 ? c[1][2] : c[1][3]);
    return main + " و" + sub;
  }
  function toWords(value, lang, cur) {
    var s = String(value).trim().replace(/[\s_]/g, "").replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); });
    if (lang === "es") { if (s.indexOf(",") >= 0) s = s.replace(/\./g, "").replace(",", "."); else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ""); }
    else s = s.replace(/,/g, "");
    if (!/^\d+(\.\d+)?$/.test(s)) return { error: T("Enter a whole number or a number with decimals, e.g. 1250.75") };
    var p = s.split("."), n = parseInt(p[0], 10); if (p[0].length > 15) return { error: T("That number is too large (up to 999 trillion).") };
    var frac = p[1] || "", cents = frac ? Math.round(parseFloat("0." + frac) * 100) : 0; if (cents === 100) { n++; cents = 0; }
    var c = CUR[lang] && CUR[lang][cur];
    if (lang === "ar") {
      if (c) return { text: "فقط " + arMoney(n, cents, c) + " لا غير", plain: arMoney(n, cents, c) };
      var t = arWords(n) + (frac ? " فاصلة " + frac.split("").map(function (d) { return AR1[+d]; }).join(" ") : ""); return { text: t, plain: t };
    }
    if (lang === "es") {
      if (cur === "mxn") { var w = esWords(n, true); var t2 = (w.charAt(0).toUpperCase() + w.slice(1)) + (n === 1 ? " peso " : " pesos ") + (cents < 10 ? "0" : "") + cents + "/100 M.N."; return { text: t2, plain: t2 }; }
      if (c) { var mw = n === 1 ? "un " + c[0] : esWords(n, true) + (/(millón|millones|billón|billones)$/.test(esWords(n, true)) ? " de " : " ") + c[1]; var t3 = mw + (cents ? " con " + (cents === 1 ? "un " + c[2] : esWords(cents, true) + " " + c[3]) : ""); return { text: t3, plain: t3 }; }
      var t4 = esWords(n, false) + (frac ? " coma " + (frac.length <= 2 && frac[0] !== "0" ? esWords(parseInt(frac, 10), false) : frac.split("").map(function (d) { return ES1[+d]; }).join(" ")) : ""); return { text: t4, plain: t4 };
    }
    if (c) { var t5 = enWords(n) + " " + (n === 1 ? c[0] : c[1]) + (cents ? " and " + enWords(cents) + " " + (cents === 1 ? c[2] : c[3]) : ""); return { text: t5, plain: t5 }; }
    var t6 = enWords(n) + (frac ? " point " + frac.split("").map(function (d) { return EN1[+d]; }).join(" ") : ""); return { text: t6, plain: t6 };
  }
  function initWords(form) {
    var E = form.elements, out = $("nw-out"), pl = (document.documentElement.lang || "en").slice(0, 2);
    function curOpts() { var l = E.lang.value, o = { en: [["none", "No currency"], ["gbp", "Pounds (£)"], ["usd", "Dollars ($)"], ["eur", "Euros (€)"]], es: [["none", "No currency"], ["eur", "Euros (€)"], ["mxn", "Mexican pesos (cheque style)"], ["usd", "Dollars ($)"]], ar: [["none", "No currency"], ["sar", "Saudi riyal"], ["aed", "UAE dirham"], ["egp", "Egyptian pound"], ["usd", "US dollar"]] }[l];
      var keep = E.cur.value; E.cur.innerHTML = o.map(function (x) { return '<option value="' + x[0] + '">' + T(x[1]) + "</option>"; }).join(""); if (o.some(function (x) { return x[0] === keep; })) E.cur.value = keep; }
    function run() { var r = toWords(E.num.value, E.lang.value, E.cur.value); out.dir = E.lang.value === "ar" ? "rtl" : "ltr";
      if (r.error) { out.textContent = r.error; out.classList.add("warn"); form.setAttribute("data-words", "err"); return; } out.classList.remove("warn"); out.textContent = r.text; form.setAttribute("data-words", r.text); }
    E.lang.value = pl === "es" || pl === "ar" ? pl : "en"; curOpts();
    E.lang.addEventListener("change", function () { curOpts(); run(); }); form.addEventListener("input", run); form.addEventListener("change", run); form.addEventListener("submit", function (e) { e.preventDefault(); });
    copy($("nw-copy"), function () { return out.textContent; }); run();
  }

  window.ETBArabic = { enToAr: enToAr, arToEn: arToEn, stripTashkeel: stripTashkeel, reshape: reshape, direction: direction, toWords: toWords, arWords: arWords, esWords: esWords, enWords: enWords };
  document.addEventListener("DOMContentLoaded", function () {
    var m = { "data-arkb": initKb, "data-tashkeel": initTashkeel, "data-textdir": initDir, "data-numwords": initWords };
    Object.keys(m).forEach(function (a) { var f = document.querySelector("form[" + a + "]"); if (f) m[a](f); });
  });
})();
