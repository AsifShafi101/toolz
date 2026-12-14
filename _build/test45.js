// Trending batch 3: redundancy, maternity, paternity, pension tax relief.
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

  let p = await open('/redundancy-pay-calculator/');
  await setv(p, '#age', '45'); await setv(p, '#years', '12'); await setv(p, '#weekly', '650'); let r = await raw(p); ok(r.weeks === 14 && r.total === 9100, 'age 45, 12 yrs, £650 = 14 weeks, £9,100 (page example)');
  await setv(p, '#age', '61'); await setv(p, '#years', '25'); await setv(p, '#weekly', '900'); r = await raw(p); ok(r.weeks === 30 && r.total === 22530, 'maximum = £22,530');
  ok(/capped/.test(await out(p)) && /max 20/.test(await out(p)), 'cap labels');
  await setv(p, '#age', '22'); await setv(p, '#years', '2'); await setv(p, '#weekly', '400'); r = await raw(p); ok(r.weeks === 1, 'age 22, 2 yrs = 1 week (two half-weeks)');
  await setv(p, '#age', '42'); await setv(p, '#years', '2'); r = await raw(p); ok(r.weeks === 2.5, 'age 42, 2 yrs = 2.5 weeks');
  await setv(p, '#years', '1'); r = await raw(p); ok(r.total === 0 && /2 years/.test(await out(p)), 'under 2 years: none');
  await p.selectOption('#nation', 'ni'); await setv(p, '#age', '61'); await setv(p, '#years', '20'); await setv(p, '#weekly', '900'); r = await raw(p); ok(r.total === 30 * 783, 'NI cap £783');
  await p.selectOption('#payper', 'year'); await setv(p, '#weekly', '26000'); r = await raw(p); ok(r.total === 15000, '£26,000/yr = £500/wk × 30'); await p.close();

  p = await open('/maternity-pay-calculator/');
  await p.selectOption('#payper', 'month'); await setv(p, '#earn', '2600'); r = await raw(p);
  ok(r.first === 540 && r.low === 194.32 && r.total === r2(540 * 6 + 194.32 * 33), '£2,600/month: 6×£540 + 33×£194.32 = ' + r.total);
  await p.selectOption('#payper', 'week'); await setv(p, '#earn', '200'); r = await raw(p); ok(r.low === 180 && r.total === 180 * 39, '£200/wk: 90% all 39 weeks');
  await setv(p, '#earn', '120'); r = await raw(p); ok(r.total === 0 && /Maternity Allowance/.test(await out(p)), 'under £129: Maternity Allowance'); await p.close();

  p = await open('/paternity-pay-calculator/');
  await setv(p, '#earn', '700'); r = await raw(p); ok(r.total === 388.64, '2 weeks × £194.32 = £388.64');
  await p.check('input[name=weeks][value="1"]'); r = await raw(p); ok(r.total === 194.32, '1 week'); await p.close();

  p = await open('/pension-tax-relief-calculator/');
  await setv(p, '#income', '60000'); await setv(p, '#amount', '8000'); r = await raw(p); ok(r.gross === 10000 && r.extra === 1946 && r.cost === 6054, 'SIPP £8k net on £60k: gross 10k, claim £1,946, cost £6,054 (page example)');
  ok(/Self Assessment/.test(await out(p)), 'claim note');
  await setv(p, '#income', '30000'); await setv(p, '#amount', '2000'); r = await raw(p); ok(r.gross === 2500 && r.extra === 0 && r.cost === 2000, 'basic-rate: no extra');
  await setv(p, '#income', '0'); r = await raw(p); ok(r.cost === 2000 && /£3,600/.test(await out(p)), 'non-taxpayer still gets top-up');
  await p.check('input[name=method][value=netpay]'); await setv(p, '#income', '60000'); await setv(p, '#amount', '10000'); r = await raw(p); ok(r.cost === 6054, 'net pay £10k on £60k costs £6,054');
  await setv(p, '#income', '110000'); await setv(p, '#amount', '10000'); r = await raw(p); ok(r.cost === 4000, 'net pay at £110k: 60% relief, costs £4,000');
  await p.check('input[name=region][value=scotland]'); await p.check('input[name=method][value=ras]'); await setv(p, '#income', '20000'); await setv(p, '#amount', '800'); r = await raw(p); ok(r.cost === 800 && r.extra === 0, 'Scottish low earner: no negative extra'); await p.close();

  p = await open('/'); const home = await p.content();
  ok(['pension-tax-relief-calculator', 'redundancy-pay-calculator', 'maternity-pay-calculator', 'paternity-pay-calculator'].every(s => home.includes('/' + s + '/')), 'all 4 on homepage'); await p.close();
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
function r2(x) { return Math.round(x * 100) / 100; }
