/* etoolbox calculators — VAT, margin, hourly rate, percentage. Runs in the browser. */
(function () {
  "use strict";

  function num(v) { var t = String(v == null ? "" : v); if (/^es/.test(document.documentElement.lang || "") && (/,/.test(t) || /^\s*\d{1,3}(\.\d{3})+\s*$/.test(t))) t = t.replace(/\./g, "").replace(",", "."); var n = parseFloat(t.replace(/[£,\s%]/g, "")); return isFinite(n) ? n : NaN; }
  function r2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }
  function gbp(n) { var l = document.documentElement.lang || "", v = Math.abs(r2(n)).toLocaleString(LOC(), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (n < 0 ? "−" : "") + (/^es/.test(l) ? v + " €" : /^ar/.test(l) ? v : "£" + v); }
  function pct(n) { return NF(Math.round(n * 100) / 100, { maximumFractionDigits: 2 }) + "%"; }

  var calcs = {
    vat: function (v) {
      var a = num(v.amount), rate = v.rate === "custom" ? num(v.custom) : num(v.rate);
      if (isNaN(a)) return { error: "Enter an amount." };
      if (isNaN(rate) || rate < 0) return { error: "Enter a valid VAT rate." };
      var r = rate / 100, net, vat, gross;
      if (v.mode === "remove") { gross = a; net = a / (1 + r); vat = gross - net; }
      else { net = a; vat = a * r; gross = a + vat; }
      return { rows: [["Amount before VAT (net)", gbp(net)], ["VAT at " + pct(rate), gbp(vat)], ["Total including VAT (gross)", gbp(gross), true]],
               raw: { net: r2(net), vat: r2(vat), gross: r2(gross) } };
    },
    margin: function (v) {
      var cost = num(v.cost);
      if (isNaN(cost) || cost < 0) return { error: "Enter what the item costs you." };
      var price;
      if (v.mode === "margin") {
        var m = num(v.target); if (isNaN(m)) return { error: "Enter the margin you want." };
        if (m >= 100) return { error: "Margin must be under 100%." };
        price = cost / (1 - m / 100);
      } else if (v.mode === "markup") {
        var k = num(v.target); if (isNaN(k)) return { error: "Enter the markup you want." };
        price = cost * (1 + k / 100);
      } else {
        price = num(v.price); if (isNaN(price) || price <= 0) return { error: "Enter your selling price." };
      }
      var profit = price - cost;
      return { rows: [["Selling price", gbp(price), v.mode !== "find"], ["Profit per sale", gbp(profit)],
                      ["Gross margin", price ? pct(profit / price * 100) : "–", v.mode === "find"], ["Markup", cost ? pct(profit / cost * 100) : "–"]],
               raw: { price: r2(price), profit: r2(profit), margin: price ? r2(profit / price * 100) : null, markup: cost ? r2(profit / cost * 100) : null } };
    },
    hourly: function (v) {
      var income = num(v.income), exp = num(v.expenses) || 0, weeksOff = num(v.weeksoff), hours = num(v.hours);
      if (isNaN(income) || income <= 0) return { error: "Enter the yearly income you want." };
      if (isNaN(weeksOff) || weeksOff < 0 || weeksOff >= 52) return { error: "Weeks off must be between 0 and 51." };
      if (isNaN(hours) || hours <= 0) return { error: "Enter your billable hours per week." };
      var weeks = 52 - weeksOff, totalHours = weeks * hours, rate = (income + exp) / totalHours;
      return { rows: [["Minimum hourly rate", gbp(rate), true], ["Day rate (7.5 billable hours)", gbp(rate * 7.5)],
                      ["Weekly target", gbp((income + exp) / weeks)], ["Billable hours per year", Math.round(totalHours).toLocaleString("en-GB")]],
               raw: { rate: r2(rate) } };
    },
    percent: function (v) {
      var a = num(v.a), b = num(v.b);
      if (isNaN(a) || isNaN(b)) return { error: T("Enter both numbers.") };
      var res, label;
      if (v.mode === "of") { res = a / 100 * b; label = T("{a} of {b} is", { a: pct(a), b: NF(b) }); res = NF(r2(res)); }
      else if (v.mode === "is") { if (b === 0) return { error: T("The second number can't be 0.") }; label = T("{a} is this percentage of {b}", { a: NF(a), b: NF(b) }); res = pct(a / b * 100); }
      else { if (a === 0) return { error: T("The starting value can't be 0.") }; var ch = (b - a) / Math.abs(a) * 100; label = T("Change from {a} to {b}", { a: NF(a), b: NF(b) }); res = (ch > 0 ? "+" : "") + pct(ch) + (ch > 0 ? T(" increase") : ch < 0 ? T(" decrease") : ""); }
      return { rows: [[label, res, true]], raw: { result: res } };
    }
  };


  /* ---- UK take-home pay, 2026/27 (verified against GOV.UK, Nov 2026) ---- */
  var TAX = {
    year: "2026/27", pa: 12570, taperFrom: 100000,
    ruk: [[37700, 0.20], [125140, 0.40], [Infinity, 0.45]],
    scot: [[3967, 0.19], [16956, 0.20], [31092, 0.21], [62430, 0.42], [125140, 0.45], [Infinity, 0.48]],
    niPT: 12570, niUEL: 50270, niMain: 0.08, niUpper: 0.02,
    sl: { plan1: [26900, 0.09], plan2: [29385, 0.09], plan4: [33795, 0.09], plan5: [25000, 0.09] }, pg: [21000, 0.06]
  };
  function bandTax(taxable, bands) {
    var tax = 0, prev = 0;
    for (var i = 0; i < bands.length && taxable > prev; i++) { var top = Math.min(taxable, bands[i][0]); tax += (top - prev) * bands[i][1]; prev = bands[i][0]; }
    return tax;
  }
  function takeHome(v) {
    var amt = num(v.salary);
    if (isNaN(amt) || amt <= 0) return { error: "Enter your salary." };
    var gross = v.period === "month" ? amt * 12 : v.period === "week" ? amt * 52 : v.period === "hour" ? amt * (num(v.hoursweek) || 37.5) * 52 : amt;
    var pct = Math.max(0, Math.min(100, num(v.pension) || 0)) / 100, pension = gross * pct;
    var ani = gross - pension, pa = Math.max(0, TAX.pa - Math.max(0, (ani - TAX.taperFrom) / 2));
    var taxable = Math.max(0, ani - pa), tax = bandTax(taxable, v.region === "scotland" ? TAX.scot : TAX.ruk);
    var niPay = v.sacrifice === "yes" ? gross - pension : gross;
    var ni = Math.max(0, Math.min(niPay, TAX.niUEL) - TAX.niPT) * TAX.niMain + Math.max(0, niPay - TAX.niUEL) * TAX.niUpper;
    var sl = 0;
    if (TAX.sl[v.loan]) sl += Math.max(0, niPay - TAX.sl[v.loan][0]) * TAX.sl[v.loan][1];
    if (v.postgrad === "yes") sl += Math.max(0, niPay - TAX.pg[0]) * TAX.pg[1];
    var net = gross - pension - tax - ni - sl;
    var rows = [["Take-home per month", gbp(net / 12), true], ["Take-home per year", gbp(net)], ["Take-home per week", gbp(net / 52)],
      ["Income Tax (year)", gbp(tax)], ["National Insurance (year)", gbp(ni)]];
    if (pension) rows.push(["Pension (year)", gbp(pension)]);
    if (sl) rows.push(["Student loan (year)", gbp(sl)]);
    rows.push(["Tax-free Personal Allowance", gbp(pa)], ["Gross pay (year)", gbp(gross)]);
    return { rows: rows, raw: { gross: r2(gross), tax: r2(tax), ni: r2(ni), sl: r2(sl), pension: r2(pension), net: r2(net), pa: r2(pa) } };
  }

  function payment(principal, monthlyRate, n) { return monthlyRate === 0 ? principal / n : principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -n)); }

  /* ---- Dates ---- */
  var BH_EW = ["2025-01-01","2025-04-18","2025-04-21","2025-05-05","2025-05-26","2025-08-25","2025-12-25","2025-12-26",
    "2026-01-01","2026-04-03","2026-04-06","2026-05-04","2026-05-25","2026-08-31","2026-12-25","2026-12-28",
    "2027-01-01","2027-03-26","2027-03-29","2027-05-03","2027-05-31","2027-08-30","2027-12-27","2027-12-28",
    "2028-01-03","2028-04-14","2028-04-17","2028-05-01","2028-05-29","2028-08-28","2028-12-25","2028-12-26"];
  function d(s) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ""); return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null; }
  function iso(dt) { return dt.toISOString().slice(0, 10); }
  function longDate(dt) { return dt.toLocaleDateString(window.LOC ? LOC() : "en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }); }
  var DAY = 86400000;
  function ymd(a, b) { // whole years, months, days from a to b (a <= b)
    var y = b.getUTCFullYear() - a.getUTCFullYear(), m = b.getUTCMonth() - a.getUTCMonth(), dd = b.getUTCDate() - a.getUTCDate();
    if (dd < 0) { m--; dd += new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 0)).getUTCDate(); }
    if (m < 0) { y--; m += 12; }
    return [y, m, dd];
  }
  function plural(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  function todayIso() { var t = new Date(); return new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())).toISOString().slice(0, 10); }

  var more = {
    takehome: takeHome,
    /* ---- Trending batch 5, Dec 2026 (2026/27: PSA £1,000/£500/£0, starting rate £5,000; NMW £12.71/£10.85/£8.00; AE band £6,240–£50,270) ---- */
    savings: function (v) {
      var other = num(v.other) || 0, int = num(v.interest); if (isNaN(int) || int <= 0) return { error: "Enter your savings interest." };
      var total = other + int, pa = Math.max(0, TAX.pa - Math.max(0, (total - TAX.taperFrom) / 2));
      var oT = Math.max(0, other - pa), sT = Math.max(0, int - Math.max(0, pa - other)), tt = oT + sT;
      var psa = tt > 125140 ? 0 : tt > 37700 ? 500 : 1000, sr = Math.min(sT, Math.max(0, 5000 - oT)), ps = Math.min(sT - sr, psa);
      var from = oT + sr + ps, to = oT + sT, tax = 0, prev = 0;
      [[37700, 0.2], [125140, 0.4], [Infinity, 0.45]].forEach(function (b) { var lo = Math.max(from, prev), hi = Math.min(to, b[0]); if (hi > lo) tax += (hi - lo) * b[1]; prev = b[0]; });
      return { rows: [["Tax on your savings interest", gbp(tax), true], ["Covered by your Personal Allowance", gbp(int - sT)], ["Covered by the starting rate for savings", gbp(sr)], ["Covered by your Personal Savings Allowance (" + gbp(psa) + ")", gbp(ps)], ["Interest after tax", gbp(int - tax)]],
        raw: { tax: r2(tax), psa: psa, sr: r2(sr) }, note: "Interest in a Cash ISA is tax-free and isn't counted. From April 2027 savings tax rates rise to 22%, 42% and 47%." };
    },
    minwage: function (v) {
      var R = { "21": 12.71, "18": 10.85, "16": 8.00, "app": 8.00 }, min = R[v.group] || 12.71, hr;
      var h = num(v.hours);
      if (v.how === "salary") { var sal = num(v.salary); if (isNaN(sal) || sal <= 0) return { error: "Enter your pay." }; if (isNaN(h) || h <= 0) return { error: "Enter your hours a week." };
        var yearly = v.salper === "month" ? sal * 12 : v.salper === "week" ? sal * 52 : sal; hr = yearly / 52 / h; }
      else { hr = num(v.hourly); if (isNaN(hr) || hr <= 0) return { error: "Enter your hourly pay." }; }
      var short = Math.max(0, min - hr), ok = hr + 1e-9 >= min;
      var rows = [[ok ? "You're paid at least the legal minimum" : "You're paid less than the legal minimum", ok ? "✓" : "✗", true], ["Your hourly pay", gbp(hr)], ["Legal minimum for you", gbp(min)]];
      if (!ok) { rows.push(["Short by, per hour", gbp(short)]); if (h > 0) rows.push(["Short by, per week", gbp(short * h)], ["Short by, per year", gbp(short * h * 52)]); }
      else rows.push(["Above the minimum by", gbp(hr - min) + T(" an hour")]);
      return { rows: rows, raw: { hourly: r2(hr), min: min, ok: ok }, note: ok ? null : "Talk to your employer first. You can also contact Acas for free advice, or complain to HMRC, who can make employers pay arrears." };
    },
    empcost: function (v) {
      var sal = num(v.salary); if (isNaN(sal) || sal <= 0) return { error: "Enter the salary." };
      var pp = (num(v.penpct) || 0) / 100, base = v.penbasis === "full" ? sal : Math.max(0, Math.min(sal, 50270) - 6240), pen = base * pp;
      var ni = v.young === "yes" ? Math.max(0, sal - 50270) * 0.15 : Math.max(0, sal - 5000) * 0.15, ea = v.ea === "yes" ? Math.min(ni, 10500) : 0;
      var total = sal + ni - ea + pen;
      return { rows: [["Total cost to employ (year)", gbp(total), true], ["Per month", gbp(total / 12)], ["Salary", gbp(sal)], ["Employer's National Insurance (15%)", gbp(ni)],
        ["Employment Allowance used", ea ? "−" + gbp(ea) : gbp(0)], ["Employer pension contribution", gbp(pen)], ["On top of salary", gbp(total - sal) + " (" + pct((total - sal) / sal * 100) + ")"]],
        raw: { total: r2(total), ni: r2(ni), pen: r2(pen) }, note: "Employment Allowance is up to £10,500 a year for the whole business, not per employee. Apprenticeship Levy (0.5%) applies only if your total pay bill is over £3 million." };
    },
    /* ---- Trending batch 4, Dec 2026 (2026/27: SSP £123.25 day one; Child Benefit £27.05/£17.90; Marriage Allowance £1,260) ---- */
    ssp: function (v) {
      var awe = num(v.earn); if (v.payper === "month") awe = awe * 12 / 52; else if (v.payper === "year") awe = awe / 52;
      if (isNaN(awe) || awe <= 0) return { error: "Enter your average earnings." };
      var q = Math.round(num(v.qdays)); if (isNaN(q) || q < 1 || q > 7) return { error: "Enter the days you normally work a week (1 to 7)." };
      var n = Math.round(num(v.sickdays)); if (isNaN(n) || n < 1) return { error: "Enter the working days you're off sick." };
      var weekly = Math.min(123.25, awe * 0.8), maxDays = 28 * q, paid = Math.min(n, maxDays), total = Math.ceil(weekly * paid / q * 100 - 1e-9) / 100;
      var rows = [["Statutory Sick Pay", gbp(total), true], ["Weekly rate", gbp(weekly) + (awe * 0.8 < 123.25 ? T(" (80% of your earnings)") : "")], ["Daily rate", gbp(weekly / q)], ["Days paid", NF(paid)]];
      if (n > maxDays) rows.push(["Days over the 28-week limit (unpaid)", NF(n - maxDays)]);
      return { rows: rows, raw: { total: total, weekly: r2(weekly) }, note: "Since 6 April 2026 SSP is paid from the first day off sick, with no minimum earnings. Your employer's own sick pay scheme may pay more." };
    },
    marriage: function (v) {
      var lo = num(v.lower), hi = num(v.higher); if (isNaN(lo) || lo < 0 || isNaN(hi) || hi < 0) return { error: "Enter both incomes." };
      if (lo > hi) { var t = lo; lo = hi; hi = t; }
      var top = v.region === "scotland" ? 43662 : 50270;
      if (lo > 12570) return { rows: [["Marriage Allowance", T("Not eligible"), true]], raw: { saving: 0 }, note: "The lower earner must have income under the £12,570 Personal Allowance." };
      if (hi <= 12570) return { rows: [["Marriage Allowance", T("No saving"), true]], raw: { saving: 0 }, note: "The higher earner doesn't pay Income Tax, so there's nothing to save." };
      if (hi > top) return { rows: [["Marriage Allowance", T("Not eligible"), true]], raw: { saving: 0 }, note: v.region === "scotland" ? "In Scotland the higher earner must pay the starter, basic or intermediate rate (income up to about £43,662)." : "The higher earner must be a basic-rate taxpayer (income up to £50,270)." };
      var bands = v.region === "scotland" ? TAX.scot : TAX.ruk;
      var hiTax = bandTax(Math.max(0, hi - 12570), bands), credit = Math.min(252, hiTax);
      var loExtra = Math.max(0, lo - 11310) * (v.region === "scotland" ? 0.19 : 0.2), net = credit - loExtra;
      var rows = [["Saving for you as a couple this year", gbp(Math.max(0, net)), true], ["Tax cut for the higher earner", gbp(credit)]];
      if (loExtra > 0) rows.push(["Extra tax for the lower earner", gbp(loExtra)]);
      if (net > 0) rows.push(["Possible backdated claim (up to 4 earlier years, if eligible then)", T("about £1,000 more")]);
      return { rows: rows, raw: { saving: r2(Math.max(0, net)) }, note: net > 0 ? "The lower earner applies free on GOV.UK. Don't use a claims company." : "Claiming wouldn't save you money, because the lower earner would pay more tax than the higher earner saves." };
    },
    hicbc: function (v) {
      var n = Math.round(num(v.kids)), ani = num(v.income) - (num(v.pension) || 0);
      if (isNaN(n) || n < 1) return { error: "Enter the number of children." }; if (isNaN(ani)) return { error: "Enter the higher earner's income." };
      var cb = (27.05 + 17.90 * (n - 1)) * 52, p = ani <= 60000 ? 0 : Math.min(100, Math.floor((ani - 60000) / 200)), charge = Math.floor(cb * p / 100);
      var rows = [["High Income Child Benefit Charge", gbp(charge), true], ["Child Benefit for the year", gbp(cb)], ["You keep", gbp(cb - charge)], ["Share paid back", p + "%"]];
      if (ani > 60000) rows.push(["Pension or Gift Aid to avoid the charge completely", gbp(ani - 60000)]);
      return { rows: rows, raw: { cb: r2(cb), charge: charge, pct: p },
        note: ani >= 80000 ? "You repay it all, but it's still worth claiming (and opting out of payments) so the non-working parent gets National Insurance credits towards their State Pension." : ani > 60000 ? "The charge is paid through Self Assessment or, for employees, through your tax code." : "No charge: the higher earner's adjusted net income is £60,000 or less." };
    },
    landlord: function (v) {
      var rent = num(v.rent); if (isNaN(rent) || rent <= 0) return { error: "Enter your rental income." };
      var other = num(v.other) || 0, fin = num(v.interest) || 0, useAllow = v.allowance === "yes";
      var exp = useAllow ? Math.min(1000, rent) : (num(v.expenses) || 0);
      var profit = Math.max(0, rent - exp), bands = v.region === "scotland" ? TAX.scot : TAX.ruk;
      var tx = function (x) { var pa = Math.max(0, TAX.pa - Math.max(0, (x - TAX.taperFrom) / 2)); return { t: bandTax(Math.max(0, x - pa), bands), pa: pa }; };
      var a = tx(other), b = tx(other + profit), credit = useAllow ? 0 : 0.2 * Math.min(fin, profit, Math.max(0, other + profit - b.pa));
      var tax = Math.max(0, b.t - a.t - credit), keep = profit - fin - tax;
      var rows = [["Income Tax on your rent", gbp(tax), true], ["Rental profit (before mortgage interest)", gbp(profit)], ["Mortgage interest tax credit (20%)", gbp(credit)], ["Left after mortgage interest and tax", gbp(keep)], ["Set aside each month", gbp(tax / 12)]];
      return { rows: rows, raw: { profit: r2(profit), credit: r2(credit), tax: r2(tax) },
        note: (useAllow ? "With the £1,000 property allowance you can't claim expenses or the mortgage interest credit. " : "") + "2026/27 rates. From April 2027 property income has its own rates of 22%, 42% and 47% (England, Wales and NI)." };
    },
    /* ---- Trending batch 3, Dec 2026 (2026/27 figures: £751 week cap, £194.32 SMP/SPP) ---- */
    redundancy: function (v) {
      var age = Math.floor(num(v.age)), yrs = Math.floor(num(v.years)), pay = num(v.weekly);
      if (v.payper === "year") pay = pay / 52; else if (v.payper === "month") pay = pay * 12 / 52;
      if (isNaN(age) || age < 16 || age > 100) return { error: "Enter your age." };
      if (isNaN(yrs) || yrs < 0) return { error: "Enter your full years of service." };
      if (yrs > age - 15) return { error: "Years of service can't be more than your working life since 16." };
      if (isNaN(pay) || pay <= 0) return { error: "Enter your pay before tax." };
      if (yrs < 2) return { rows: [["Statutory redundancy pay", gbp(0), true]], raw: { total: 0, weeks: 0 }, note: "You normally need at least 2 years' continuous service to get statutory redundancy pay. Check your contract for any enhanced scheme." };
      var cap = v.nation === "ni" ? 783 : 751, wk = Math.min(pay, cap), n = Math.min(20, yrs), weeks = 0;
      for (var i = 1; i <= n; i++) { var a = age - i; weeks += a >= 41 ? 1.5 : a >= 22 ? 1 : 0.5; }
      var total = weeks * wk;
      return { rows: [["Statutory redundancy pay", gbp(total), true], ["Weeks' pay", NF(weeks)], ["Week's pay used", gbp(wk) + (pay > cap ? " (capped)" : "")], ["Years counted", NF(n) + (yrs > 20 ? " (max 20)" : "")]],
        raw: { total: r2(total), weeks: weeks }, note: "Redundancy pay up to £30,000 is usually tax-free (statutory and enhanced together). Notice pay and holiday pay are separate and are taxed as normal." };
    },
    smp: function (v) {
      var awe = num(v.earn); if (v.payper === "year") awe = awe / 52; else if (v.payper === "month") awe = awe * 12 / 52;
      if (isNaN(awe) || awe <= 0) return { error: "Enter your average earnings." };
      var RATE = 194.32, nine = awe * 0.9, low = Math.min(RATE, nine);
      if (awe < 129) return { rows: [["Statutory pay", T("Not eligible"), true]], raw: { total: 0 }, note: v.kind === "paternity" ? "You need average earnings of at least £129 a week to get Statutory Paternity Pay." : "With average earnings under £129 a week you can't get SMP, but you may get Maternity Allowance from Jobcentre Plus instead." };
      var rows, total;
      if (v.kind === "paternity") {
        var w = num(v.weeks) === 1 ? 1 : 2; total = low * w;
        rows = [["Statutory Paternity Pay", gbp(total), true], ["Per week", gbp(low)], ["Weeks", NF(w)]];
      } else {
        total = nine * 6 + low * 33;
        rows = [["Total SMP over 39 weeks", gbp(total), true], ["Weeks 1–6 (90% of your earnings)", gbp(nine) + T(" a week")], ["Weeks 7–39", gbp(low) + T(" a week")], ["Weeks 1–6 total", gbp(nine * 6)], ["Weeks 7–39 total", gbp(low * 33)], ["Weeks 40–52", T("Unpaid (statutory)")]];
      }
      return { rows: rows, raw: { total: r2(total), low: r2(low), first: r2(nine) }, note: "Before tax and National Insurance, which are deducted as normal. Your employer's own scheme may pay more." };
    },
    pensionrelief: function (v) {
      var inc = num(v.income), amt = num(v.amount); if (isNaN(inc) || inc < 0) return { error: "Enter your income." }; if (isNaN(amt) || amt <= 0) return { error: "Enter your contribution." };
      var bands = v.region === "scotland" ? TAX.scot : TAX.ruk;
      var tx = function (x) { var pa = Math.max(0, TAX.pa - Math.max(0, (x - TAX.taperFrom) / 2)); return bandTax(Math.max(0, x - pa), bands); };
      var ras = v.method !== "netpay", gross = ras ? (v.entered === "net" ? amt / 0.8 : amt) : amt;
      var trueRelief = tx(inc) - tx(Math.max(0, inc - gross)), rows, cost, extra = 0, topup = 0;
      if (ras) { topup = gross * 0.2; extra = Math.max(0, trueRelief - topup); cost = gross - topup - extra; }
      else { cost = gross - trueRelief; }
      var total = gross - cost;
      rows = [["Total going into your pension", gbp(gross), true], ["Real cost to you", gbp(cost)], ["Total tax relief", gbp(total) + " (" + pct(total / gross * 100) + ")"]];
      if (ras) rows.push(["You pay in", gbp(gross - topup)], ["Basic-rate top-up from HMRC (added by your provider)", gbp(topup)], ["Extra relief to claim (Self Assessment or HMRC)", gbp(extra)]);
      var note = ras ? (extra > 0 ? "You only get the extra relief if you claim it, through your Self Assessment tax return or by contacting HMRC. " : "") : "With net pay, your employer takes the contribution before tax, so you get all the relief automatically. ";
      if (gross > 60000) note += "Above the £60,000 annual allowance you may face a tax charge. ";
      if (gross > Math.max(3600, inc)) note += "Tax relief is limited to the higher of £3,600 or your UK earnings.";
      if (ras && inc < TAX.pa) note += "Non-taxpayers still get the 20% top-up on up to £3,600 a year.";
      return { rows: rows, raw: { gross: r2(gross), cost: r2(cost), extra: r2(extra) }, note: note.trim() || null };
    },
    /* ---- Trending batch 2, Dec 2026 (2026/27 rates, checked on GOV.UK) ---- */
    ni: function (v) {
      var pay = num(v.pay); if (isNaN(pay) || pay < 0) return { error: "Enter your pay." };
      var T3 = { year: [12570, 50270, 5000], month: [1048, 4189, 417], week: [242, 967, 96] }[v.period] || [12570, 50270, 5000];
      var ee = Math.max(0, Math.min(pay, T3[1]) - T3[0]) * 0.08 + Math.max(0, pay - T3[1]) * 0.02;
      var er = v.young === "yes" ? Math.max(0, pay - T3[1]) * 0.15 : Math.max(0, pay - T3[2]) * 0.15;
      var per = { year: "a year", month: "a month", week: "a week" }[v.period] || "a year";
      var mult = { year: 1, month: 12, week: 52 }[v.period] || 1;
      return { rows: [["Your National Insurance " + per, gbp(ee), true], ["Your NI over a year", gbp(ee * mult)], ["Employer's NI " + per, gbp(er)], ["Total NI on this job " + per, gbp(ee + er)], ["Your effective NI rate", pay ? pct(ee / pay * 100) : "–"]],
        raw: { ee: r2(ee), er: r2(er) } };
    },
    sacrifice: function (v) {
      var sal = num(v.salary); if (isNaN(sal) || sal <= 0) return { error: "Enter your salary." };
      var amt = v.how === "pct" ? sal * (num(v.pctamt) || 0) / 100 : num(v.amount) || 0;
      if (amt <= 0) return { error: "Enter how much you want to sacrifice." }; if (amt >= sal) return { error: "The sacrifice must be less than your salary." };
      var base = { salary: sal, period: "year", region: v.region, loan: v.loan, postgrad: "no", pension: 0 };
      var a = takeHome(base).raw, b = takeHome(Object.assign({}, base, { pension: amt / sal * 100, sacrifice: "yes" })).raw;
      var cost = a.net - b.net, ers = amt * 0.15;
      return { rows: [["Into your pension each year", gbp(amt), true], ["Your take-home falls by", gbp(cost)], ["So each £1 in your pension costs you", gbp(cost / amt)],
        ["Income Tax saved", gbp(a.tax - b.tax)], ["National Insurance saved", gbp(a.ni - b.ni)], ["Take-home per month before", gbp(a.net / 12)], ["Take-home per month after", gbp(b.net / 12)],
        ["Employer's NI saved (some employers add this to your pension)", gbp(Math.max(0, Math.min(amt, Math.max(0, sal - 5000)) * 0.15))]],
        raw: { cost: r2(cost), taxSaved: r2(a.tax - b.tax), niSaved: r2(a.ni - b.ni) },
        note: "From April 2029 only the first £2,000 a year of salary sacrifice pension contributions will be free of National Insurance. Income Tax relief is not affected." };
    },
    payrise: function (v) {
      var old = num(v.salary); if (isNaN(old) || old <= 0) return { error: "Enter your current salary." };
      var nw = v.how === "new" ? num(v.newsal) : v.how === "amount" ? old + (num(v.rise) || 0) : old * (1 + (num(v.risepct) || 0) / 100);
      if (isNaN(nw) || nw <= 0) return { error: "Enter your pay rise." };
      var base = { period: "year", region: v.region, loan: v.loan, postgrad: "no", pension: num(v.pension) || 0 };
      var a = takeHome(Object.assign({ salary: old }, base)).raw, b = takeHome(Object.assign({ salary: nw }, base)).raw;
      var g = nw - old, n = b.net - a.net;
      var rows = [["Extra take-home per month", gbp(n / 12), true], ["New salary", gbp(nw)], ["Rise before tax", gbp(g) + " (" + pct(g / old * 100) + ")"], ["Extra take-home per year", gbp(n)],
        ["You keep of each extra £1", g ? gbp(n / g) : "–"], ["New take-home per month", gbp(b.net / 12)]];
      return { rows: rows, raw: { newsal: r2(nw), extra: r2(n) } };
    },
    reverse: function (v) {
      var want = num(v.target); if (isNaN(want) || want <= 0) return { error: "Enter the take-home pay you want." };
      var yearly = v.period === "month" ? want * 12 : want;
      var base = { period: "year", region: v.region, loan: v.loan, postgrad: "no", pension: num(v.pension) || 0 };
      var lo = 0, hi = yearly * 4 + 100000, r;
      for (var i = 0; i < 80; i++) { var mid = (lo + hi) / 2; r = takeHome(Object.assign({ salary: mid }, base)).raw; if (r.net < yearly) lo = mid; else hi = mid; }
      r = takeHome(Object.assign({ salary: hi }, base)).raw;
      return { rows: [["Salary you need (before tax)", gbp(hi), true], ["Per month before tax", gbp(hi / 12)], ["Take-home per month", gbp(r.net / 12)], ["Income Tax (year)", gbp(r.tax)], ["National Insurance (year)", gbp(r.ni)]]
        .concat(r.pension ? [["Pension (year)", gbp(r.pension)]] : []).concat(r.sl ? [["Student loan (year)", gbp(r.sl)]] : []), raw: { gross: Math.round(hi) } };
    },
    trap100k: function (v) {
      var inc = num(v.income); if (isNaN(inc) || inc <= 0) return { error: "Enter your income." };
      var ani = inc - (num(v.pension) || 0), lost = Math.min(TAX.pa, Math.max(0, (ani - TAX.taperFrom) / 2));
      var bands = v.region === "scotland" ? TAX.scot : TAX.ruk;
      var full = bandTax(Math.max(0, ani - TAX.pa), bands), actual = bandTax(Math.max(0, ani - (TAX.pa - lost)), bands);
      var need = Math.max(0, ani - TAX.taperFrom), rows;
      var marg = v.region === "scotland" ? 67.5 : 60;
      rows = [["Personal Allowance lost", gbp(lost), true], ["Extra Income Tax because of the taper", gbp(actual - full)], ["Adjusted net income", gbp(ani)]];
      if (need > 0) {
        var base = { period: "year", region: v.region, loan: "none", postgrad: "no", sacrifice: "yes" };
        var a = takeHome(Object.assign({ salary: inc, pension: (num(v.pension) || 0) / inc * 100 }, base)).raw, b = takeHome(Object.assign({ salary: inc, pension: ((num(v.pension) || 0) + need) / inc * 100 }, base)).raw;
        rows.push(["Extra pension to get back under £100,000", gbp(need)], ["Take-home you'd give up (salary sacrifice)", gbp(a.net - b.net)], ["Tax and NI saved", gbp(need - (a.net - b.net))]);
      }
      if (ani > 100000 && ani < 125140) rows.push(["Income Tax rate on your income between £100,000 and £125,140", marg + "%"]);
      return { rows: rows, raw: { lost: r2(lost), extra: r2(actual - full), need: r2(need) },
        note: ani > 100000 ? "Over £100,000 adjusted net income you also lose Tax-Free Childcare and the extra free childcare hours for working parents in England." : "You're under £100,000, so you keep your full Personal Allowance." };
    },
    dividend: function (v) {
      var sal = num(v.other) || 0, div = num(v.dividends); if (isNaN(div) || div <= 0) return { error: "Enter your dividends." };
      var total = sal + div, pa = Math.max(0, TAX.pa - Math.max(0, (total - TAX.taperFrom) / 2));
      var start = Math.max(0, sal - pa), dTax = Math.max(0, div - Math.max(0, pa - sal));
      var allow = Math.min(500, dTax), from = start + allow, to = start + dTax, tax = 0, B = [[37700, 0.1075], [125140, 0.3575], [Infinity, 0.3935]], prev = 0;
      B.forEach(function (b) { var lo = Math.max(from, prev), hi = Math.min(to, b[0]); if (hi > lo) tax += (hi - lo) * b[1]; prev = b[0]; });
      return { rows: [["Tax on your dividends", gbp(tax), true], ["Dividends after tax", gbp(div - tax)], ["Covered by the £500 dividend allowance", gbp(allow)], ["Covered by your Personal Allowance", gbp(div - dTax)], ["Effective rate on dividends", pct(tax / div * 100)]],
        raw: { tax: r2(tax) }, note: "Tax on your salary or other income is separate. Dividends in an ISA or pension are tax-free and don't count." };
    },
    cgt: function (v) {
      var gain = v.how === "sale" ? (num(v.sale) || 0) - (num(v.cost) || 0) - (num(v.costs) || 0) : num(v.gain);
      if (isNaN(gain)) return { error: "Enter your gain." };
      var inc = num(v.income) || 0, pa = Math.max(0, TAX.pa - Math.max(0, (inc - TAX.taperFrom) / 2)), taxable = Math.max(0, inc - pa);
      var net = Math.max(0, gain - (num(v.losses) || 0)), charge = Math.max(0, net - 3000), tax, band = Math.max(0, 37700 - taxable), at18;
      if (v.badr === "yes") { tax = charge * 0.18; at18 = charge; } else { at18 = Math.min(charge, band); tax = at18 * 0.18 + (charge - at18) * 0.24; }
      var rows = [["Capital Gains Tax", gbp(tax), true], ["Your gain", gbp(gain)], ["Tax-free allowance used", gbp(Math.min(3000, net))], ["Taxable gain", gbp(charge)], ["Taxed at 18%", gbp(at18)]];
      if (charge - at18 > 0) rows.push(["Taxed at 24%", gbp(charge - at18)]);
      rows.push(["You keep", gbp(gain - tax)]);
      return { rows: rows, raw: { tax: r2(tax), charge: r2(charge) },
        note: "UK residential property sales must be reported and the tax paid within 60 days of completion. Selling your own home is usually exempt (Private Residence Relief)." };
    },
    /* ---- Trending batch, Dec 2026 ---- */
    prorata: function (v) {
      var fte = num(v.fte); if (isNaN(fte) || fte <= 0) return { error: "Enter the full-time salary." };
      var share, base, mine;
      if (v.by === "days") { base = num(v.fulldays) || 5; mine = num(v.mydays); if (isNaN(mine) || mine <= 0) return { error: "Enter the days you work a week." }; }
      else { base = num(v.fullhours) || 37.5; mine = num(v.myhours); if (isNaN(mine) || mine <= 0) return { error: "Enter the hours you work a week." }; }
      if (mine > base) return { error: "Your hours or days are more than full time." };
      share = mine / base;
      var pay = fte * share, hol = num(v.fullhol), hourly = fte / ((num(v.fullhours) || 37.5) * 52);
      var rows = [["Pro-rata salary (year)", gbp(pay), true], ["Per month", gbp(pay / 12)], ["Per week", gbp(pay / 52)], ["Share of full time", pct(share * 100)]];
      if (v.by !== "days") rows.push(["Hourly rate", gbp(hourly)]);
      if (!isNaN(hol) && hol > 0) rows.push(["Pro-rata holiday", T("{n} days a year", { n: NF(Math.round(hol * share * 10) / 10) })]);
      return { rows: rows, raw: { pay: r2(pay), share: r2(share * 100), hol: isNaN(hol) ? null : Math.round(hol * share * 10) / 10 } };
    },
    holiday: function (v) {
      var rows, raw;
      if (v.pattern === "irregular") {
        var h = num(v.hoursworked); if (isNaN(h) || h <= 0) return { error: "Enter the hours worked in the pay period." };
        var acc = h * 0.1207, rounded = acc % 1 >= 0.5 ? Math.ceil(acc) : Math.floor(acc);
        rows = [["Holiday earned this pay period", T("{n} hours", { n: NF(rounded) }), true], ["Before rounding", T("{n} hours", { n: NF(Math.round(acc * 100) / 100) })]];
        raw = { hours: rounded };
        return { rows: rows, raw: raw, note: "12.07% of hours worked, rounded to the nearest hour (half an hour or more rounds up). For leave years starting on or after 1 April 2024." };
      }
      var full, unit;
      if (v.pattern === "hours") { var hw = num(v.hoursweek); if (isNaN(hw) || hw <= 0) return { error: "Enter your hours a week." }; full = hw * 5.6; unit = "hours"; }
      else { var dw = num(v.daysweek); if (isNaN(dw) || dw <= 0 || dw > 7) return { error: "Enter the days you work a week (up to 7)." }; full = Math.min(28, dw * 5.6); unit = "days"; }
      var part = v.part === "yes", months = num(v.months), out = full;
      if (part) { if (isNaN(months) || months <= 0 || months > 12) return { error: "Enter the months worked in the leave year (1 to 12)." }; out = full * months / 12; }
      var fmt = function (n) { return T(unit === "hours" ? "{n} hours" : "{n} days", { n: NF(Math.round(n * 100) / 100) }); };
      rows = [[part ? "Holiday for the part of the year worked" : "Statutory holiday a year", fmt(out), true]];
      if (part && unit === "days") rows.push(["Rounded up to the nearest half day", fmt(Math.ceil(out * 2) / 2)]);
      if (part) rows.push(["Full-year entitlement", fmt(full)]);
      rows.push(["In weeks", T("{n} weeks", { n: NF(Math.round(5.6 * (part ? months / 12 : 1) * 100) / 100) })]);
      return { rows: rows, raw: { full: Math.round(full * 100) / 100, out: Math.round(out * 100) / 100 },
        note: unit === "days" && num(v.daysweek) * 5.6 > 28 ? "Statutory paid holiday is capped at 28 days, even if you work more than 5 days a week." : "This is the legal minimum (5.6 weeks). Your contract may give more, and bank holidays can be included in it." };
    },
    ucas: function (v) {
      var P = { a: { "A*": 56, A: 48, B: 40, C: 32, D: 24, E: 16 }, as: { A: 20, B: 16, C: 12, D: 10, E: 6 }, epq: { "A*": 28, A: 24, B: 20, C: 16, D: 12, E: 8 },
        bec: { "D*": 56, D: 48, M: 32, P: 16 }, bed: { "D*D*D*": 168, "D*D*D": 160, "D*DD": 152, DDD: 144, DDM: 128, DMM: 112, MMM: 96, MMP: 80, MPP: 64, PPP: 48 },
        tl: { "D*": 168, D: 144, M: 120, "P (C+ core)": 96, "P (D/E core)": 72 }, hi: { A: 33, B: 27, C: 21, D: 15 }, ah: { A: 56, B: 48, C: 40, D: 32 } };
      var groups = v.system === "scotland" ? [["hi", 5, "Highers"], ["ah", 3, "Advanced Highers"]] :
        [["a", 4, "A levels"], ["as", 2, "AS levels"], ["epq", 1, "EPQ"], ["bec", 2, "BTEC Extended Certificates"], ["bed", 1, "BTEC Extended Diploma"], ["tl", 1, "T Level"]];
      var total = 0, rows = [];
      groups.forEach(function (g) { var sub = 0; for (var i = 1; i <= g[1]; i++) { var gr = v[g[0] + i]; if (gr && P[g[0]][gr]) sub += P[g[0]][gr]; } if (sub) rows.push([g[2], NF(sub)]); total += sub; });
      if (!total) return { error: "Choose at least one grade." };
      var eq = [[168, "A*A*A*"], [160, "A*A*A"], [152, "A*AA"], [144, "AAA"], [136, "AAB"], [128, "ABB"], [120, "BBB"], [112, "BBC"], [104, "BCC"], [96, "CCC"], [88, "CCD"], [80, "CDD"], [72, "DDD"], [64, "DDE"], [56, "DEE"], [48, "EEE"]];
      var near = eq.filter(function (e) { return e[0] <= total; })[0];
      rows.unshift(["Total UCAS points", NF(total), true]);
      if (near && v.system !== "scotland") rows.push(["Roughly the same as three A levels at", near[1] + (near[0] === total ? "" : " (" + NF(near[0]) + ")")]);
      return { rows: rows, raw: { total: total }, note: "Many universities ask for specific grades rather than points, and some only count your best three A levels. Always check the course's entry requirements." };
    },
    selfemp: function (v) {
      var inc = num(v.income), exp = num(v.expenses) || 0;
      if (isNaN(inc) || inc <= 0) return { error: "Enter your self-employed income." };
      var allowance = v.trading === "yes", profit = Math.max(0, inc - (allowance ? Math.min(1000, inc) : exp));
      var pa = Math.max(0, TAX.pa - Math.max(0, (profit - TAX.taperFrom) / 2));
      var tax = bandTax(Math.max(0, profit - pa), v.region === "scotland" ? TAX.scot : TAX.ruk);
      var c4 = Math.max(0, Math.min(profit, 50270) - 12570) * 0.06 + Math.max(0, profit - 50270) * 0.02;
      var total = tax + c4, keep = profit - total;
      var rows = [["You keep (year)", gbp(keep), true], ["Per month", gbp(keep / 12)], ["Taxable profit", gbp(profit)], ["Income Tax", gbp(tax)], ["Class 4 National Insurance", gbp(c4)],
        ["Total tax and NI", gbp(total)], ["Set aside each month", gbp(total / 12)], ["Share of profit paid", profit ? pct(total / profit * 100) : "–"]];
      if (total > 1000) rows.push(["Each payment on account (31 Jan and 31 Jul)", gbp(total / 2)]);
      return { rows: rows, raw: { profit: r2(profit), tax: r2(tax), c4: r2(c4), keep: r2(keep) },
        note: "2026/27 rates. Class 2 NI is no longer compulsory; if your profit is under £7,105 you can choose to pay £3.65 a week to protect your State Pension. Payments on account usually apply when your bill is over £1,000 and less than 80% of your tax is taken at source." };
    },
    fuel: function (v) {
      var d = num(v.distance); if (isNaN(d) || d <= 0) return { error: "Enter the distance." };
      var miles = v.dunit === "km" ? d / 1.609344 : d; if (v.returnjourney === "yes") miles *= 2;
      var cost, used, usedTxt;
      if (v.fueltype === "ev") {
        var mpk = num(v.mpkwh), ppk = num(v.pkwh); if (isNaN(mpk) || mpk <= 0) return { error: "Enter miles per kWh." }; if (isNaN(ppk) || ppk < 0) return { error: "Enter the price per kWh." };
        used = miles / mpk; cost = used * ppk / 100; usedTxt = T("{n} kWh", { n: NF(Math.round(used * 10) / 10) });
      } else {
        var eff = num(v.eff), ppl = num(v.ppl); if (isNaN(eff) || eff <= 0) return { error: "Enter your car's fuel economy." }; if (isNaN(ppl) || ppl <= 0) return { error: "Enter the fuel price per litre." };
        used = v.effunit === "l100" ? miles * 1.609344 * eff / 100 : miles / eff * 4.54609; cost = used * ppl / 100; usedTxt = T("{n} litres", { n: NF(Math.round(used * 10) / 10) });
      }
      var people = Math.max(1, Math.round(num(v.people) || 1));
      var rows = [["Fuel cost", gbp(cost), true], ["Fuel used", usedTxt], ["Cost per mile", NF(Math.round(cost / miles * 1000) / 10) + "p"], ["Distance", T("{n} miles", { n: NF(Math.round(miles * 10) / 10) })]];
      if (people > 1) rows.push(["Each person pays", gbp(cost / people)]);
      rows.push(["HMRC business mileage for this trip (55p a mile)", gbp(Math.min(miles, 10000) * 0.55 + Math.max(0, miles - 10000) * 0.25)]);
      return { rows: rows, raw: { cost: r2(cost), miles: Math.round(miles * 10) / 10 } };
    },
    loan: function (v) {
      var P = num(v.amount), apr = num(v.apr), n = Math.round(num(v.term) * (v.termunit === "years" ? 12 : 1));
      if (isNaN(P) || P <= 0) return { error: "Enter how much you want to borrow." };
      if (isNaN(apr) || apr < 0) return { error: "Enter the APR." };
      if (!n || n < 1) return { error: "Enter the loan term." };
      var r = Math.pow(1 + apr / 100, 1 / 12) - 1, pay = payment(P, r, n), total = pay * n;
      return { rows: [["Monthly payment", gbp(pay), true], ["Total to repay", gbp(total)], ["Total interest", gbp(total - P)], ["Number of payments", NF(n)]],
               raw: { monthly: r2(pay), total: r2(total) } };
    },
    mortgage: function (v) {
      var price = num(v.price), dep = num(v.deposit) || 0, rate = num(v.rate), years = num(v.years);
      if (isNaN(price) || price <= 0) return { error: "Enter the property price." };
      if (dep >= price) return { error: "The deposit must be less than the price." };
      if (isNaN(rate) || rate < 0) return { error: "Enter the interest rate." };
      if (!years || years <= 0) return { error: "Enter the mortgage term." };
      var L = price - dep, n = Math.round(years * 12), r = rate / 100 / 12;
      var pay = v.mtype === "interest" ? L * r : payment(L, r, n), total = v.mtype === "interest" ? pay * n + L : pay * n;
      return { rows: [["Monthly payment", gbp(pay), true], ["Mortgage amount", gbp(L)], ["Loan to value (LTV)", pct(L / price * 100)],
                      [T("Total repaid over {n}", { n: TP(years, "year") }), gbp(total)], ["Total interest", gbp(total - L)]],
               raw: { monthly: r2(pay), loan: r2(L), ltv: r2(L / price * 100) } };
    },
    compound: function (v) {
      var P = num(v.initial) || 0, add = num(v.monthly) || 0, rate = num(v.rate), years = num(v.years);
      if (isNaN(rate)) return { error: "Enter the interest rate." };
      if (!years || years <= 0) return { error: "Enter how many years." };
      if (!P && !add) return { error: "Enter a starting amount or monthly saving." };
      var months = Math.round(years * 12), bal = P, i;
      if (v.compounding === "yearly") {
        for (i = 1; i <= months; i++) { bal += add; if (i % 12 === 0) bal *= 1 + rate / 100; }
      } else { var r = rate / 100 / 12; for (i = 1; i <= months; i++) { bal = bal * (1 + r) + add; } }
      var paid = P + add * months;
      return { rows: [["Final balance", gbp(bal), true], ["Total you put in", gbp(paid)], ["Interest earned", gbp(bal - paid)]], raw: { balance: r2(bal), interest: r2(bal - paid) } };
    },
    discount: function (v) {
      var price = num(v.price);
      if (isNaN(price) || price <= 0) return { error: "Enter the original price." };
      if (v.mode === "find") {
        var sale = num(v.sale); if (isNaN(sale)) return { error: "Enter the sale price." };
        return { rows: [["Discount", T("{p} off", { p: pct((price - sale) / price * 100) }), true], ["You save", gbp(price - sale)]], raw: { pct: r2((price - sale) / price * 100) } };
      }
      var off = num(v.off); if (isNaN(off) || off < 0 || off > 100) return { error: "Enter a discount between 0 and 100%." };
      var extra = num(v.extra) || 0, after = price * (1 - off / 100) * (1 - extra / 100);
      return { rows: [["Sale price", gbp(after), true], ["You save", gbp(price - after)], ["Total discount", pct((price - after) / price * 100)]], raw: { sale: r2(after) } };
    },
    mileage: function (v) {
      var miles = num(v.miles), prior = num(v.prior) || 0, pax = Math.max(0, Math.round(num(v.passengers) || 0)), paid = num(v.paid);
      if (isNaN(miles) || miles <= 0) return { error: "Enter your business miles." };
      var allow;
      if (v.vehicle === "motorcycle") allow = miles * 0.24;
      else if (v.vehicle === "bicycle") allow = miles * 0.20;
      else { var hi = Math.max(0, Math.min(miles, 10000 - prior)); allow = hi * 0.55 + (miles - hi) * 0.25; }
      var paxAllow = v.vehicle === "car" ? pax * miles * 0.05 : 0;
      var rows = [["Tax-free mileage allowance", gbp(allow), true]];
      if (paxAllow) rows.push(["Passenger payments (5p per passenger per mile)", gbp(paxAllow)]);
      var claim = 0;
      if (!isNaN(paid) && paid >= 0) {
        var got = paid / 100 * miles; claim = Math.max(0, allow - got);
        rows.push(["Your employer pays", gbp(got)]);
        if (claim > 0) rows.push(["Mileage Allowance Relief you can claim on", gbp(claim)], ["Worth to a basic-rate taxpayer (20%)", gbp(claim * 0.2)], ["Worth to a higher-rate taxpayer (40%)", gbp(claim * 0.4)]);
        else if (got > allow) rows.push(["Taxable excess (paid above the approved rate)", gbp(got - allow)]);
      }
      return { rows: rows, raw: { allowance: r2(allow), claim: r2(claim) } };
    },
    age: function (v) {
      var dob = d(v.dob), on = d(v.on || todayIso());
      if (!dob) return { error: T("Enter a date of birth.") };
      if (!on) return { error: T("Enter a valid date.") };
      if (dob > on) return { error: T("The date of birth is after the other date.") };
      var a = ymd(dob, on), days = Math.round((on - dob) / DAY);
      var next = new Date(Date.UTC(on.getUTCFullYear(), dob.getUTCMonth(), dob.getUTCDate()));
      if (next.getUTCMonth() !== dob.getUTCMonth()) next = new Date(Date.UTC(on.getUTCFullYear(), 2, 1)); // 29 Feb -> 1 Mar
      if (next < on) next = new Date(Date.UTC(on.getUTCFullYear() + 1, dob.getUTCMonth(), dob.getUTCDate()));
      var toNext = Math.round((next - on) / DAY);
      return { rows: [[T("Age"), TP(a[0], "year") + T(", ") + TP(a[1], "month") + T(", ") + TP(a[2], "day"), true],
                      [T("Total days"), NF(days)], [T("Total weeks"), NF(Math.floor(days / 7))],
                      [T("Next birthday"), toNext === 0 ? T("Today! 🎉") : T("in {x}", { x: TP(toNext, "day") })], [T("Born on a"), dob.toLocaleDateString(LOC(), { weekday: "long", timeZone: "UTC" })]],
               raw: { years: a[0], months: a[1], days: a[2], totalDays: days } };
    },
    datediff: function (v) {
      var uk = !/^(es|ar)/.test(document.documentElement.lang || ""); // UK bank holidays only make sense on the English page
      if (v.mode === "add") {
        var s = d(v.start), n = Math.round(num(v.n)); if (!s) return { error: T("Enter a start date.") }; if (isNaN(n)) return { error: T("Enter a number of days.") };
        var res;
        if (v.unit === "workdays") {
          res = new Date(s); var step = n < 0 ? -1 : 1, left = Math.abs(n);
          while (left > 0) { res = new Date(res.getTime() + step * DAY); var wd = res.getUTCDay(); if (wd && wd !== 6 && (!uk || BH_EW.indexOf(iso(res)) < 0)) left--; }
        } else if (v.unit === "weeks") res = new Date(s.getTime() + n * 7 * DAY);
        else if (v.unit === "months") { res = new Date(Date.UTC(s.getUTCFullYear(), s.getUTCMonth() + n, 1)); var last = new Date(Date.UTC(res.getUTCFullYear(), res.getUTCMonth() + 1, 0)).getUTCDate(); res.setUTCDate(Math.min(s.getUTCDate(), last)); }
        else res = new Date(s.getTime() + n * DAY);
        return { rows: [[T("Result"), longDate(res), true]], raw: { date: iso(res) } };
      }
      var a = d(v.start), b = d(v.end);
      if (!a || !b) return { error: T("Enter both dates.") };
      var swap = a > b; if (swap) { var t = a; a = b; b = t; }
      var total = Math.round((b - a) / DAY) + (v.inclusive === "yes" ? 1 : 0), work = 0, hol = 0;
      for (var x = a.getTime(), endT = b.getTime() + (v.inclusive === "yes" ? DAY : 0); x < endT; x += DAY) {
        var dt = new Date(x), w = dt.getUTCDay();
        if (w && w !== 6) { if (uk && BH_EW.indexOf(iso(dt)) >= 0) hol++; else work++; }
      }
      var y = ymd(a, b), rows = [[T("Days between"), TP(total, "day"), true], [T("Weeks and days"), TP(Math.floor(total / 7), "week") + T(", ") + TP(total % 7, "day")],
                      [T("Years, months, days"), TP(y[0], "year") + T(", ") + TP(y[1], "month") + T(", ") + TP(y[2], "day")]];
      if (uk) rows.push(["Working days (Mon–Fri, excl. bank holidays)", NF(work)], ["Bank holidays in range (England & Wales)", hol]);
      else rows.push([T("Working days (Mon–Fri)"), NF(work)]);
      return { rows: rows, raw: { days: total, workdays: work, holidays: hol } };
    }
  };

  function bmiHeight(v) { return v.hunit === "cm" ? num(v.cm) / 100 : ((num(v.ft) || 0) * 12 + (num(v.inch) || 0)) * 0.0254; }
  function bmiWeight(v) { return v.wunit === "stlb" ? ((num(v.st) || 0) * 14 + (num(v.lb) || 0)) * 0.45359237 : v.wunit === "lb" ? num(v.lbonly) * 0.45359237 : num(v.kg); }
  function weightText(kg, unit) {
    if (unit === "stlb") { var lb = Math.round(kg / 0.45359237), st = Math.floor(lb / 14); return T("{s} st {l} lb", { s: st, l: lb - st * 14 }); }
    if (unit === "lb") return T("{n} lb", { n: Math.round(kg / 0.45359237) });
    return T("{n} kg", { n: ETB_DEC(Math.round(kg * 10) / 10) });
  }
  more.bmi = function (v) {
    var h = bmiHeight(v), w = bmiWeight(v);
    if (!h || h < 0.5 || h > 2.6) return { error: T("Enter your height.") };
    if (!w || w < 10 || w > 400) return { error: T("Enter your weight.") };
    var bmi = w / (h * h), lower = v.ethnic === "yes";
    var over = lower ? 23 : 25, obese = lower ? 27.5 : 30;
    var cat = bmi < 18.5 ? "Underweight range" : bmi < over ? "Healthy weight range" : bmi < obese ? "Overweight range" : bmi < 40 ? "Obese range" : "Severely obese range";
    var lo = 18.5 * h * h, hi = (over - 0.1) * h * h;
    return { rows: [[T("Your BMI"), ETB_DEC((Math.round(bmi * 10) / 10).toFixed(1)), true], [T("Result"), T(cat)], [T("Healthy weight range for your height"), weightText(lo, v.wunit) + " – " + weightText(hi, v.wunit)]],
             raw: { bmi: Math.round(bmi * 10) / 10, category: cat, h: h, w: w, over: over, obese: obese, lo: lo, hi: hi, wunit: v.wunit, hunit: v.hunit } };
  };
  // Convert entered values when a unit switch is flipped, and remember the choice.
  function bmiUnits(form) {
    var KEY = "etb-bmi-units", r1 = function (n) { return String(Math.round(n * 10) / 10); };
    var prev = {};
    function cur() { var v = {}; Array.prototype.forEach.call(form.elements, function (el) { if (el.name && (el.type !== "radio" || el.checked)) v[el.name] = el.value; }); return v; }
    try { var saved = JSON.parse(localStorage.getItem(KEY) || "{}"); ["hunit", "wunit"].forEach(function (k) { var el = saved[k] && form.querySelector('input[name="' + k + '"][value="' + saved[k] + '"]'); if (el) el.checked = true; }); } catch (e) {}
    prev = cur();
    form.addEventListener("change", function (e) {
      var t = e.target, now = cur();
      if (t.name === "hunit" && now.hunit !== prev.hunit) {
        var h = bmiHeight(prev);
        if (h) { if (now.hunit === "cm") form.elements.cm.value = Math.round(h * 100); else { var ins = Math.round(h / 0.0254), f = Math.floor(ins / 12); form.elements.ft.value = f; form.elements.inch.value = ins - f * 12; } }
      }
      if (t.name === "wunit" && now.wunit !== prev.wunit) {
        var w = bmiWeight(prev);
        if (w) {
          if (now.wunit === "kg") form.elements.kg.value = r1(w);
          else if (now.wunit === "lb") form.elements.lbonly.value = Math.round(w / 0.45359237);
          else { var lb = Math.round(w / 0.45359237), st = Math.floor(lb / 14); form.elements.st.value = st; form.elements.lb.value = lb - st * 14; }
        }
      }
      if (t.name === "hunit" || t.name === "wunit") { try { localStorage.setItem(KEY, JSON.stringify({ hunit: now.hunit, wunit: now.wunit })); } catch (er) {} }
      prev = cur();
    }, true);
    form.addEventListener("input", function (e) { if (e.target.type !== "radio") prev = cur(); });
  }
  Object.keys(more).forEach(function (k) { calcs[k] = more[k]; });
  calcs._tax = TAX;

  function values(form) {
    var v = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name) return;
      if (el.type === "radio") { if (el.checked) v[el.name] = el.value; } else if (el.type === "checkbox") v[el.name] = el.checked ? "yes" : "no"; else v[el.name] = el.value;
    });
    return v;
  }

  function init(form) {
    var kind = form.getAttribute("data-calc"), out = document.getElementById("calc-out");
    function update() {
      var v = values(form);
      Array.prototype.forEach.call(form.querySelectorAll("[data-show-when]"), function (el) {
        var p = el.getAttribute("data-show-when").split("="); el.hidden = p[1].split("|").indexOf(v[p[0]]) < 0;
      });
      var res = calcs[kind](v);
      if (res.error) { out.innerHTML = '<p class="calc-empty">' + T(res.error) + "</p>"; out.removeAttribute("data-result"); return; }
      out.innerHTML = res.rows.map(function (r) {
        return '<div class="calc-row' + (r[2] ? " big" : "") + '"><span>' + T(r[0]) + "</span><strong>" + r[1] + "</strong></div>";
      }).join("") + (res.note ? '<p class="hint calc-note">' + T(res.note) + "</p>" : "");
      out.setAttribute("data-result", JSON.stringify(res.raw));
    }
    Array.prototype.forEach.call(form.querySelectorAll("input[data-today]"), function (el) { if (!el.value) el.value = todayIso(); });
    if (kind === "bmi") bmiUnits(form);
    // Prefill from the address, e.g. /take-home-pay-calculator/?salary=30000&pension=0
    try {
      new URLSearchParams(location.search).forEach(function (val, key) {
        var els = form.elements[key]; if (!els || val.length > 40) return;
        if (els.length && els[0] && els[0].type === "radio") { Array.prototype.forEach.call(els, function (r) { r.checked = r.value === val; }); }
        else if (els.tagName === "SELECT") { if (els.querySelector('option[value="' + val.replace(/"/g, "") + '"]')) els.value = val; }
        else if (els.type !== "radio" && els.type !== "checkbox") els.value = val;
      });
    } catch (e) {}
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    update();
  }

  window.ETBCalc = calcs;
  document.addEventListener("DOMContentLoaded", function () {
    var f = document.querySelector("form[data-calc]"); if (f) init(f);
  });
})();
