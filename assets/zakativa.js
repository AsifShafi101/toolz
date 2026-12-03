/* etoolbox – Zakat calculator, IVA calculator (Spain / Mexico) and DNI/NIE validator. All in the browser. */
(function () {
  "use strict";
  function $(id) { return document.getElementById(id); }
  function num(v) { var t = String(v == null ? "" : v).trim().replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/[\s€$£%]/g, "");
    if (/^es/.test(document.documentElement.lang || "")) { if (t.indexOf(",") >= 0) t = t.replace(/\./g, "").replace(",", "."); else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, ""); }
    else t = t.replace(/,/g, "");
    if (t === "") return 0; var n = Number(t); return isFinite(n) ? n : NaN; }
  function r2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }
  function money(n) { return NF(r2(n), { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function rows(out, list) { out.innerHTML = list.map(function (r) { return '<div class="calc-row' + (r[2] ? " big" : "") + '"><span>' + r[0] + "</span><strong>" + r[1] + "</strong></div>"; }).join(""); }
  function err(out, msg) { out.innerHTML = '<p class="calc-empty">' + msg + "</p>"; }

  // ---------------- Zakat ----------------
  var NISAB = { gold: 85, silver: 595 }, RATE = 0.025;
  function zakat(v) {
    var basis = v.basis === "gold" ? "gold" : "silver", gp = v.goldPrice, sp = v.silverPrice;
    var price = basis === "gold" ? gp : sp;
    if (!(price > 0)) return { error: basis === "gold" ? "Enter today's price of 1 gram of gold to work out the nisab." : "Enter today's price of 1 gram of silver to work out the nisab." };
    if (v.goldGrams > 0 && !(gp > 0)) return { error: "Enter the gold price per gram to value your gold." };
    if (v.silverGrams > 0 && !(sp > 0)) return { error: "Enter the silver price per gram to value your silver." };
    var goldVal = v.goldGrams * (gp || 0), silverVal = v.silverGrams * (sp || 0);
    var assets = v.cash + goldVal + silverVal + v.invest + v.business + v.owed, net = Math.max(0, assets - v.debts);
    var nisab = NISAB[basis] * price, due = net >= nisab ? net * RATE : 0;
    return { assets: assets, goldVal: goldVal, silverVal: silverVal, net: net, nisab: nisab, due: due, basis: basis, above: net >= nisab };
  }
  function initZakat(form) {
    var E = form.elements, out = $("zk-out");
    function run() {
      var v = {}; ["cash", "goldGrams", "goldPrice", "silverGrams", "silverPrice", "invest", "business", "owed", "debts"].forEach(function (k) { v[k] = num(E[k].value); });
      var bad = Object.keys(v).filter(function (k) { return isNaN(v[k]) || v[k] < 0; });
      if (bad.length) { err(out, T("Check the highlighted amounts: use numbers only.")); bad.forEach(function (k) { E[k].setAttribute("aria-invalid", "true"); }); form.removeAttribute("data-zakat"); return; }
      Object.keys(v).forEach(function (k) { E[k].removeAttribute("aria-invalid"); });
      v.basis = E.basis.value; var r = zakat(v);
      if (r.error) { err(out, T(r.error)); form.removeAttribute("data-zakat"); return; }
      var list = [[T("Zakat due (2.5%)"), money(r.due), true], [T("Total zakatable assets"), money(r.assets)], [T("Minus debts due now"), money(v.debts)], [T("Net zakatable wealth"), money(r.net)],
        [T(r.basis === "gold" ? "Nisab (85 g of gold)" : "Nisab (595 g of silver)"), money(r.nisab)]];
      if (r.goldVal) list.splice(2, 0, [T("Value of your gold"), money(r.goldVal)]);
      if (r.silverVal) list.splice(2, 0, [T("Value of your silver"), money(r.silverVal)]);
      rows(out, list);
      out.insertAdjacentHTML("beforeend", '<p class="hint">' + (r.above ? T("Your net wealth is at or above the nisab, so zakat is due if you have held it for one lunar (Hijri) year.") : T("Your net wealth is below the nisab, so no zakat is due on it.")) + "</p>");
      form.setAttribute("data-zakat", r2(r.due));
    }
    form.addEventListener("input", run); form.addEventListener("change", run); form.addEventListener("submit", function (e) { e.preventDefault(); }); run();
  }

  // ---------------- IVA ----------------
  var IVA = { es: [21, 10, 4, 0], mx: [16, 8, 0] };
  function iva(amount, rate, mode) { var base = mode === "remove" ? amount / (1 + rate / 100) : amount, tax = base * rate / 100; return { base: r2(base), tax: r2(tax), total: r2(base + tax) }; }
  function initIva(form) {
    var E = form.elements, out = $("iv-out");
    function rates() { var c = E.country.value, keep = E.rate.value;
      var names = { es: { 21: "21% (tipo general)", 10: "10% (reducido)", 4: "4% (superreducido)", 0: "0%" }, mx: { 16: "16% (tasa general)", 8: "8% (región fronteriza, con estímulo fiscal)", 0: "0% (tasa cero)" } }[c];
      E.rate.innerHTML = IVA[c].map(function (r) { return '<option value="' + r + '">' + T(names[r]) + "</option>"; }).join("") + '<option value="other">' + T("Other rate") + "</option>";
      if ([].some.call(E.rate.options, function (o) { return o.value === keep; })) E.rate.value = keep;
      $("iv-mx").hidden = c !== "mx"; }
    function run() {
      $("iv-custom").hidden = E.rate.value !== "other";
      var a = num(E.amount.value), rate = E.rate.value === "other" ? num(E.custom.value) : Number(E.rate.value);
      if (!E.amount.value.trim() || isNaN(a) || a < 0) { err(out, T("Enter an amount.")); form.removeAttribute("data-iva"); return; }
      if (isNaN(rate) || rate < 0 || rate > 100) { err(out, T("Enter a valid VAT rate.")); form.removeAttribute("data-iva"); return; }
      var r = iva(a, rate, E.mode.value), pr = NF(rate) + "%";
      rows(out, [[T("Total with IVA"), money(r.total), true], [T("Amount before IVA (base)"), money(r.base)], [T("IVA at {r}", { r: pr }), money(r.tax)]]);
      form.setAttribute("data-iva", r.base + "|" + r.tax + "|" + r.total);
    }
    E.country.addEventListener("change", function () { rates(); run(); });
    form.addEventListener("input", run); form.addEventListener("change", run); form.addEventListener("submit", function (e) { e.preventDefault(); });
    rates(); run();
  }

  // ---------------- DNI / NIE ----------------
  var LETTERS = "TRWAGMYFPDXBNJZSQVHLCKE";
  function checkId(raw) {
    var s = String(raw || "").toUpperCase().replace(/[\s.\-]/g, "");
    if (!s) return { state: "empty" };
    var m = /^([XYZ]?)(\d{1,8})([A-Z]?)$/.exec(s);
    if (!m) return { state: "format", s: s };
    var pre = m[1], digits = m[2], letter = m[3];
    if (pre && digits.length !== 7) return { state: "format", s: s, type: "NIE" };
    if (!pre && digits.length !== 8) return { state: "format", s: s, type: "DNI" };
    var n = parseInt((pre ? "XYZ".indexOf(pre) : "") + digits, 10), want = LETTERS[n % 23], type = pre ? "NIE" : "DNI";
    if (!letter) return { state: "letter", type: type, letter: want, full: pre + digits + want };
    return { state: letter === want ? "valid" : "wrong", type: type, letter: want, got: letter, full: pre + digits + want };
  }
  function initDni(form) {
    var E = form.elements, out = $("dn-out");
    function run() {
      var r = checkId(E.id.value); form.setAttribute("data-dni", r.state); out.className = "dni-res " + r.state;
      if (r.state === "empty") out.textContent = T("Enter a DNI (8 numbers and a letter) or NIE (X, Y or Z, 7 numbers and a letter).");
      else if (r.state === "format") out.textContent = r.type === "NIE" ? T("An NIE has a letter X, Y or Z, then 7 numbers and a check letter.") : r.type === "DNI" ? T("A DNI has 8 numbers and a check letter. Add leading zeros if needed.") : T("That isn't a DNI or NIE format.");
      else if (r.state === "letter") out.textContent = T("The check letter is {l}: {full}", { l: r.letter, full: r.full });
      else if (r.state === "valid") out.textContent = T("✓ Valid {t}: the check letter {l} is correct.", { t: r.type, l: r.letter });
      else out.textContent = T("✗ Not valid: the check letter should be {l}, not {g} ({full}).", { l: r.letter, g: r.got, full: r.full });
    }
    form.addEventListener("input", run); form.addEventListener("submit", function (e) { e.preventDefault(); }); run();
  }

  window.ETBZakatIva = { zakat: zakat, iva: iva, checkId: checkId };
  document.addEventListener("DOMContentLoaded", function () {
    var m = { "data-zakatcalc": initZakat, "data-ivacalc": initIva, "data-dnicheck": initDni };
    Object.keys(m).forEach(function (a) { var f = document.querySelector("form[" + a + "]"); if (f) m[a](f); });
  });
})();
