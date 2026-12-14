// Trending batch 5: savings interest tax, minimum wage checker, employee cost.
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

  let p = await open('/savings-interest-tax-calculator/');
  await setv(p, '#other', '16000'); await setv(p, '#interest', '200'); let r = await raw(p); ok(r.tax === 0 && r.sr === 200, 'GOV.UK: £16k wages + £200 interest = no tax');
  await setv(p, '#other', '49271'); await setv(p, '#interest', '1000'); r = await raw(p); ok(r.psa === 500 && r.tax === 100.2, 'LITRG John: PSA £500, £499@20% + £1@40% = £100.20');
  await setv(p, '#other', '30000'); await setv(p, '#interest', '2500'); r = await raw(p); ok(r.psa === 1000 && r.tax === 300, 'basic-rate: £1,500 × 20% = £300');
  await setv(p, '#other', '150000'); await setv(p, '#interest', '1000'); r = await raw(p); ok(r.psa === 0 && r.tax === 450, 'additional-rate: all at 45%');
  await setv(p, '#other', '0'); await setv(p, '#interest', '18000'); r = await raw(p); ok(r.tax === 0, 'non-earner: 12,570 + 5,000 + 1,000 covers £18,000'); await p.close();

  p = await open('/minimum-wage-calculator/');
  await setv(p, '#hourly', '12.50'); r = await raw(p); ok(r.ok === false && /0\.21/.test(await out(p)), '21+: £12.50 is 21p short');
  await p.selectOption('#group', '18'); r = await raw(p); ok(r.ok === true && r.min === 10.85, '18–20: £12.50 is fine');
  await p.selectOption('#group', '21'); await p.check('input[name=how][value=salary]'); await setv(p, '#salary', '24000'); await setv(p, '#hours', '37.5'); r = await raw(p);
  ok(r.hourly === 12.31 && r.ok === false && /Acas/.test(await out(p)), '£24,000 at 37.5h = £12.31 an hour: underpaid');
  await setv(p, '#salary', '25000'); r = await raw(p); ok(r.ok === true, '£25,000 at 37.5h = £12.82: OK'); await p.close();

  p = await open('/employee-cost-calculator/');
  await setv(p, '#salary', '30000'); r = await raw(p); ok(r.ni === 3750 && r.pen === 712.8 && r.total === 34462.8, '£30k: NI 3,750 + pension 712.80 = £34,462.80 (page example)');
  await p.check('input[name=ea]'); r = await raw(p); ok(r.total === 30712.8, 'Employment Allowance wipes the NI');
  await p.uncheck('input[name=ea]'); await p.check('input[name=young]'); r = await raw(p); ok(r.ni === 0, 'under 21: no employer NI');
  await p.uncheck('input[name=young]'); await p.selectOption('#penbasis', 'full'); await setv(p, '#penpct', '5'); r = await raw(p); ok(r.pen === 1500, '5% of full salary'); await p.close();

  p = await open('/'); const home = await p.content();
  ok(['savings-interest-tax-calculator', 'minimum-wage-calculator', 'employee-cost-calculator'].every(s => home.includes('/' + s + '/')), 'all 3 on homepage'); await p.close();
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
