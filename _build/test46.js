// Trending batch 4: SSP, Marriage Allowance, Child Benefit charge, rental income tax.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(); const errs = [];
  await ctx.route(/googlesyndication|fundingchoices/, r => r.abort());
  const open = async (u) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message)); const r = await p.goto(BASE + u, { waitUntil: 'load' }); ok(r.status() === 200, 'load ' + u); return p; };
  const setv = async (p, sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'input'); };
  const raw = async (p) => { await p.waitForTimeout(120); return JSON.parse(await p.getAttribute('#calc-out', 'data-result') || 'null'); };
  const out = (p) => p.textContent('#calc-out');

  let p = await open('/sick-pay-calculator/');
  await setv(p, '#earn', '450'); await setv(p, '#sickdays', '5'); let r = await raw(p); ok(r.weekly === 123.25 && r.total === 123.25, '£450/wk, 5 of 5 days = £123.25');
  await setv(p, '#earn', '100'); r = await raw(p); ok(r.weekly === 80 && r.total === 80, '£100/wk → 80% = £80');
  await setv(p, '#earn', '450'); await setv(p, '#qdays', '3'); await setv(p, '#sickdays', '2'); r = await raw(p); ok(r.total === 82.17, '3-day week, 2 days = £82.17 (rounded up)');
  await setv(p, '#qdays', '5'); await setv(p, '#sickdays', '150'); r = await raw(p); ok(r.total === 3451 && /28-week/.test(await out(p)), 'capped at 28 weeks = £3,451'); await p.close();

  p = await open('/marriage-allowance-calculator/');
  await setv(p, '#lower', '8000'); await setv(p, '#higher', '35000'); r = await raw(p); ok(r.saving === 252, '8k + 35k = £252');
  await setv(p, '#lower', '11900'); await setv(p, '#higher', '12950'); r = await raw(p); ok(r.saving === 0 && /wouldn't save/.test(await out(p)), 'LITRG Sanjay/Andrew case: not worth it');
  await setv(p, '#lower', '12000'); await setv(p, '#higher', '30000'); r = await raw(p); ok(r.saving === 114, 'lower 12k: 252 − 138 = £114');
  await setv(p, '#lower', '8000'); await setv(p, '#higher', '55000'); r = await raw(p); ok(r.saving === 0 && /basic-rate/.test(await out(p)), 'higher-rate: not eligible');
  await p.check('input[name=region][value=scotland]'); await setv(p, '#higher', '45000'); r = await raw(p); ok(r.saving === 0 && /43,662/.test(await out(p)), 'Scotland 45k: not eligible');
  await setv(p, '#higher', '40000'); r = await raw(p); ok(r.saving === 252, 'Scotland 40k: £252'); await p.close();

  p = await open('/child-benefit-tax-charge-calculator/');
  await setv(p, '#income', '70000'); r = await raw(p); ok(r.cb === 2337.4 && r.pct === 50 && r.charge === 1168, '2 kids, £70k: 50%, £1,168 (page example)');
  await setv(p, '#pension', '10000'); r = await raw(p); ok(r.charge === 0, 'pension 10k removes the charge');
  await setv(p, '#pension', ''); await setv(p, '#income', '85000'); r = await raw(p); ok(r.pct === 100 && r.charge === 2337 && /National Insurance credits/.test(await out(p)), 'over 80k: all repaid + NI credit note');
  await setv(p, '#income', '60150'); r = await raw(p); ok(r.pct === 0, '£150 over: 0%'); await p.close();

  p = await open('/rental-income-tax-calculator/');
  await setv(p, '#rent', '14400'); await setv(p, '#expenses', '2400'); await setv(p, '#interest', '6000'); await setv(p, '#other', '45000'); r = await raw(p);
  // profit 12,000: 5,270 at 20% + 6,730 at 40% = 1,054 + 2,692 = 3,746; credit 1,200 → 2,546
  ok(r.profit === 12000 && r.credit === 1200 && r.tax === 2546, 'higher-rate landlord: £2,546');
  await setv(p, '#other', '0'); r = await raw(p); ok(r.tax === 0, 'profit within PA: no tax (credit capped)');
  await p.check('input[name=allowance][value=yes]'); await setv(p, '#rent', '3000'); await setv(p, '#other', '30000'); r = await raw(p); ok(r.profit === 2000 && r.tax === 400 && r.credit === 0, 'property allowance: £2,000 at 20% = £400'); await p.close();

  p = await open('/'); const home = await p.content();
  ok(['sick-pay-calculator', 'marriage-allowance-calculator', 'child-benefit-tax-charge-calculator', 'rental-income-tax-calculator'].every(s => home.includes('/' + s + '/')), 'all 4 on homepage'); await p.close();
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
