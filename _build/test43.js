// Trending batch Dec 2026: pro-rata, holiday, UCAS, self-employed tax, fuel cost.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(); const errs = [];
  await ctx.route(/googlesyndication|fundingchoices/, r => r.abort());
  const open = async (u) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message)); const r = await p.goto(BASE + u, { waitUntil: 'load' }); ok(r.status() === 200, 'load ' + u); return p; };
  const setv = async (p, sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'input'); };
  const out = async (p) => { await p.waitForTimeout(150); return p.textContent('#calc-out'); };
  const raw = async (p) => JSON.parse(await p.getAttribute('#calc-out', 'data-result') || 'null');

  let p = await open('/pro-rata-salary-calculator/');
  await setv(p, '#fte', '30000'); await setv(p, '#myhours', '22.5'); await setv(p, '#fullhol', '33');
  let t = await out(p), r = await raw(p); ok(r && r.pay === 18000 && r.share === 60 && r.hol === 19.8, 'pro-rata 30k @22.5h = 18,000, 60%, 19.8 days');
  ok(/£18,000\.00/.test(t) && /£1,500\.00/.test(t), 'pro-rata shows £18,000 and £1,500/month');
  await p.check('input[name=by][value=days]'); await setv(p, '#mydays', '3'); r = await raw(p); ok(r.pay === 18000, 'pro-rata 3 of 5 days = 18,000');
  await setv(p, '#mydays', '6'); ok(/more than full time/.test(await out(p)), 'pro-rata error over full time'); await p.close();

  p = await open('/holiday-entitlement-calculator/');
  r = await raw(p); ok(r && r.full === 28, 'holiday default 5 days = 28');
  await setv(p, '#daysweek', '3'); r = await raw(p); ok(r.full === 16.8, 'holiday 3 days = 16.8');
  await setv(p, '#daysweek', '6'); r = await raw(p); t = await out(p); ok(r.full === 28 && /capped at 28 days/.test(t), 'holiday 6 days capped at 28 with note');
  await setv(p, '#daysweek', '5'); await p.check('input[name=part][value=yes]'); await setv(p, '#months', '3'); r = await raw(p); t = await out(p);
  ok(r.out === 7 && /7 days/.test(t), 'holiday 3 months = 7 days (GOV.UK example)');
  await p.check('input[name=pattern][value=hours]'); await setv(p, '#hoursweek', '20'); await p.check('input[name=part][value=no]'); r = await raw(p); ok(r.full === 112, 'holiday 20h/week = 112 hours');
  await p.check('input[name=pattern][value=irregular]'); await setv(p, '#hoursworked', '100'); r = await raw(p); t = await out(p); ok(r.hours === 12 && /12\.07%/.test(t), 'irregular 100h → 12h');
  await setv(p, '#hoursworked', '30'); r = await raw(p); ok(r.hours === 4, 'irregular 30h → 3.621 → 4h (GOV.UK example)');
  ok(await p.isHidden('#months'), 'part-year fields hidden for irregular'); await p.close();

  p = await open('/ucas-points-calculator/');
  ok(/at least one grade/.test(await out(p)), 'ucas empty prompt');
  for (const [s, v] of [['#a1', 'A'], ['#a2', 'A'], ['#a3', 'A']]) { await p.selectOption(s, v); }
  r = await raw(p); t = await out(p); ok(r.total === 144 && /AAA/.test(t), 'ucas AAA = 144 ≈ AAA');
  await p.selectOption('#epq1', 'A*'); r = await raw(p); ok(r.total === 172, 'ucas AAA + EPQ A* = 172');
  await p.selectOption('#bed1', 'DDD'); r = await raw(p); ok(r.total === 316, 'ucas + BTEC DDD adds 144');
  await p.check('input[name=system][value=scotland]'); ['#hi1', '#hi2', '#hi3', '#hi4', '#hi5'].forEach(() => {});
  for (const s of ['#hi1', '#hi2', '#hi3', '#hi4', '#hi5']) await p.selectOption(s, 'A'); r = await raw(p); ok(r.total === 165, 'ucas AAAAA Highers = 165'); await p.close();

  p = await open('/self-employed-tax-calculator/');
  await setv(p, '#income', '40000'); await setv(p, '#expenses', '5000'); r = await raw(p); t = await out(p);
  ok(r.profit === 35000 && r.tax === 4486 && r.c4 === 1345.8 && r.keep === 29168.2, 'self-employed 35k profit: tax 4,486, C4 1,345.80');
  ok(/Class 2 NI is no longer compulsory/.test(t) && /payment on account/i.test(t), 'self-employed notes + POA row');
  await setv(p, '#income', '80000'); await setv(p, '#expenses', '0'); r = await raw(p);
  ok(r.tax === 19432 && r.c4 === 2856.6, 'self-employed 80k: tax 19,432, C4 2,856.60');
  await setv(p, '#income', '3000'); await p.check('input[name=trading][value=yes]'); r = await raw(p); ok(r.profit === 2000 && r.tax === 0 && r.c4 === 0, 'trading allowance 3000 → 2000 profit, no tax');
  await p.check('input[name=trading][value=no]'); await setv(p, '#income', '40000'); await setv(p, '#expenses', '5000'); await p.check('input[name=region][value=scotland]'); r = await raw(p);
  ok(r.tax > 4486 && r.c4 === 1345.8, 'Scotland tax higher, same NI: ' + r.tax); await p.close();

  p = await open('/fuel-cost-calculator/');
  await setv(p, '#distance', '120'); await setv(p, '#eff', '45'); await setv(p, '#ppl', '135.9'); r = await raw(p); t = await out(p);
  ok(r.cost === 16.48 && /£16\.48/.test(t) && /12\.1 litres/.test(t), 'fuel 120mi 45mpg 135.9p = £16.48');
  await p.check('input[name=returnjourney]'); await setv(p, '#people', '2'); await p.dispatchEvent('#people', 'input'); r = await raw(p); t = await out(p);
  ok(r.miles === 240 && /£16\.48/.test(t) && /Each person pays/.test(t), 'fuel return + split 2');
  await p.check('input[name=fueltype][value=ev]'); await setv(p, '#pkwh', '7'); r = await raw(p); ok(r.cost === 4.8, 'EV 240mi 3.5mi/kWh 7p = £4.80');
  await p.uncheck('input[name=returnjourney]'); await p.check('input[name=fueltype][value=petrol]'); await p.selectOption('#dunit', 'km'); await p.selectOption('#effunit', 'l100'); await setv(p, '#distance', '100'); await setv(p, '#eff', '6'); await setv(p, '#ppl', '150');
  r = await raw(p); ok(r.cost === 9, 'fuel 100km @6 L/100km @150p = £9.00'); await p.close();

  p = await open('/'); const home = await p.content(); ok(['ucas-points-calculator', 'fuel-cost-calculator', 'pro-rata-salary-calculator', 'holiday-entitlement-calculator', 'self-employed-tax-calculator'].every(s => home.includes('/' + s + '/')), 'all 5 on homepage'); await p.close();
  const sm = await (await ctx.request.get(BASE + '/sitemap.xml')).text(); ok(/ucas-points-calculator/.test(sm) && /self-employed-tax-calculator/.test(sm), 'in sitemap');
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
