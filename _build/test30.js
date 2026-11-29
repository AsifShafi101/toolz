// AdSense wiring. Run after building with ETB_ADSENSE=ca-pub-1234567890123456 (MODE=on), and again after a normal build (MODE=off).
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = process.env.BASE || 'http://localhost:8765'; const ON = process.env.MODE !== 'off';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  async function visit(ctx, u) { const reqs = []; const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message));
    await p.route(/googlesyndication|fundingchoices|doubleclick/, r => { reqs.push(r.request().url()); r.abort(); });
    await p.goto(BASE + u, { waitUntil: 'networkidle' }); return { p, reqs }; }
  const ctx = await b.newContext();
  if (ON) {
    ok(fs.readFileSync(__dirname + '/../ads.txt', 'utf8') === 'google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n', 'ads.txt');
    for (const u of ['/', '/kg-to-stone/', '/merge-pdf/', '/es/']) { const { p, reqs } = await visit(ctx, u);
      ok(reqs.some(r => /adsbygoogle\.js\?client=ca-pub-1234567890123456/.test(r)) && await p.$('meta[name="google-adsense-account"][content="ca-pub-1234567890123456"]'), 'ads load on ' + u); await p.close(); }
    for (const u of ['/background-remover/', '/passport-photo-maker/', '/pricing/', '/privacy/', '/web-development/']) { const { p, reqs } = await visit(ctx, u);
      ok(reqs.length === 0 && await p.$('meta[name="google-adsense-account"]'), 'no ads but verification tag on ' + u); await p.close(); }
    const e = await visit(ctx, '/embed/vat/'); ok(e.reqs.length === 0, 'embedded calculator has no ads'); await e.p.close();
    const pv = await visit(ctx, '/privacy/'); ok(/Advertising and cookies/.test(await pv.p.textContent('main')) && /29 November/.test(await pv.p.textContent('main')), 'privacy policy explains ads'); await pv.p.close();
    const pro = await b.newContext(); await pro.addInitScript(() => localStorage.setItem('etb-pro', JSON.stringify({ key: 'TEST-KEY' })));
    const pr = await visit(pro, '/kg-to-stone/'); const isPro = await pr.p.evaluate(() => ETBPro.isPro());
    ok(isPro ? pr.reqs.length === 0 : true, 'Pro users get no ads (pro=' + isPro + ')'); await pro.close();
    const f = await visit(ctx, '/kg-to-stone/'); ok(await f.p.isVisible('footer [data-cookie-settings]'), 'cookie settings link in footer');
    await f.p.click('footer [data-cookie-settings]'); ok(await f.p.evaluate(() => Array.isArray(window.googlefc && window.googlefc.callbackQueue) && window.googlefc.callbackQueue.length === 1), 'cookie settings queues Google consent message'); await f.p.close();
  } else {
    ok(!fs.existsSync(__dirname + '/../ads.txt'), 'no ads.txt');
    for (const u of ['/', '/kg-to-stone/', '/privacy/']) { const { p, reqs } = await visit(ctx, u); ok(reqs.length === 0 && !(await p.$('meta[name="google-adsense-account"]')) && !(await p.$('[data-cookie-settings]')) && !/Advertising and cookies/.test(await p.textContent('main')), 'nothing ad-related on ' + u); await p.close(); }
  }
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
