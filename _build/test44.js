// Trending batch 2: NI, salary sacrifice, pay rise, net-to-gross, £100k trap, dividend tax, CGT. Expected values from GOV.UK examples / hand-checked.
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

  let p = await open('/national-insurance-calculator/');
  await setv(p, '#pay', '3000'); let r = await raw(p); ok(r.ee === 156.16 && r.er === 387.45, 'NI £3,000/month: employee 156.16, employer 387.45');
  await p.selectOption('#period', 'week'); await setv(p, '#pay', '1000'); r = await raw(p); ok(r.ee === 58.66, 'NI £1,000/week = £58.66 (GOV.UK example)');
  await p.check('input[name=young]'); r = await raw(p); ok(Math.abs(r.er - 4.95) < 0.01, 'under-21 employer NI only above £967/week'); await p.close();

  p = await open('/salary-sacrifice-calculator/');
  await setv(p, '#salary', '45000'); r = await raw(p); ok(r.taxSaved === 450 && r.niSaved === 180 && r.cost === 1620, '5% of 45k: tax 450, NI 180, costs 1,620');
  ok(/April 2029/.test(await out(p)), 'sacrifice 2029 cap note');
  await p.check('input[name=how][value=amount]'); await setv(p, '#amount', '50000'); ok(/less than your salary/.test(await out(p)), 'sacrifice > salary error'); await p.close();

  p = await open('/pay-rise-calculator/');
  await setv(p, '#salary', '35000'); await setv(p, '#risepct', '4'); r = await raw(p); ok(r.newsal === 36400 && Math.abs(r.extra / 12 - 79.33) < 0.01, '4% on 35k → 36,400, +£79.33/month');
  await p.check('input[name=how][value=new]'); await setv(p, '#newsal', '38000'); r = await raw(p); ok(r.newsal === 38000, 'new salary mode'); await p.close();

  p = await open('/net-to-gross-salary-calculator/');
  await setv(p, '#pension', '0'); await setv(p, '#target', '2000'); r = await raw(p); ok(r.gross === 28445, '£2,000/month take-home needs £28,445');
  ok(/£2,000\.00/.test(await out(p)), 'reverse shows £2,000.00 take-home');
  ok(/28,450/.test(await p.textContent('main')), 'FAQ figure matches'); await p.close();

  p = await open('/100k-tax-trap-calculator/');
  await setv(p, '#income', '115000'); r = await raw(p); ok(r.lost === 7500 && r.extra === 3000 && r.need === 15000, '115k: lose 7,500 PA, +3,000 tax, 15,000 pension fixes');
  ok(/60%/.test(await out(p)) && /Tax-Free Childcare/.test(await out(p)), '60% band + childcare note');
  await setv(p, '#pension', '15000'); r = await raw(p); ok(r.lost === 0 && r.need === 0, 'pension 15k clears the trap');
  await setv(p, '#income', '200000'); await setv(p, '#pension', ''); r = await raw(p); ok(r.lost === 12570, 'over 125,140 loses whole PA'); await p.close();

  p = await open('/dividend-tax-calculator/');
  await setv(p, '#other', '29570'); await setv(p, '#dividends', '3000'); r = await raw(p); ok(r.tax === 268.75, 'GOV.UK example: £268.75');
  await setv(p, '#other', '12570'); await setv(p, '#dividends', '50000'); r = await raw(p);
  ok(r.tax === 37200 * 0.1075 + 12300 * 0.3575, 'director 12,570 + 50k divs: ' + r.tax);
  await setv(p, '#other', '0'); await setv(p, '#dividends', '13000'); r = await raw(p); ok(r.tax === 0, 'divs within PA + allowance: 0'); await p.close();

  p = await open('/capital-gains-tax-calculator/');
  await p.check('input[name=how][value=gain]'); await setv(p, '#income', '32570'); await setv(p, '#gain', '12600'); r = await raw(p); ok(r.tax === 1728, 'GOV.UK example 1: £1,728');
  await setv(p, '#gain', '52600'); r = await raw(p); ok(r.tax === 10842, 'GOV.UK example 2: £10,842');
  await p.check('input[name=badr]'); r = await raw(p); ok(r.tax === 49600 * 0.18, 'BADR flat 18%'); await p.uncheck('input[name=badr]');
  await p.check('input[name=how][value=sale]'); await setv(p, '#sale', '250000'); await setv(p, '#cost', '180000'); await setv(p, '#costs', '6000'); await setv(p, '#income', '60000');
  r = await raw(p); ok(r.charge === 61000 && r.tax === 61000 * 0.24, 'property 64k gain, higher-rate: all 24%'); await p.close();

  p = await open('/'); const home = await p.content();
  ok(['national-insurance-calculator', 'salary-sacrifice-calculator', 'pay-rise-calculator', 'net-to-gross-salary-calculator', '100k-tax-trap-calculator', 'dividend-tax-calculator', 'capital-gains-tax-calculator'].every(s => home.includes('/' + s + '/')), 'all 7 on homepage'); await p.close();
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
