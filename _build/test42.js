// Admin Pro keys: create → customer activates on /pricing/ → cancel → activation refused. Needs wrangler dev on :8787 (env ADM = admin key).
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8787', TOK = process.env.ADM || '';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1200, height: 1000 } }); const errs = [];
  await ctx.route(/googlesyndication|fundingchoices/, r => r.abort());
  const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept());
  await p.goto(BASE + '/admin/'); await p.fill('#adm-key', TOK); await p.click('#adm-login-form button'); await p.waitForSelector('#adm-app:not([hidden])');
  await p.click('[data-adm-tab=keys]'); await p.waitForSelector('#adm-key-list');
  await p.fill('#adm-key-form [name=email]', 'nope'); await p.click('#adm-key-form button[type=submit]'); await p.waitForTimeout(500);
  ok(/customer's email/.test(await p.textContent('#adm-key-msg')), 'bad email refused');
  await p.fill('#adm-key-form [name=email]', 'buyer@example.com'); await p.fill('#adm-key-form [name=ref]', '8AB12345CD678901E'); await p.fill('#adm-key-form [name=note]', 'monthly £5.99');
  await p.selectOption('#adm-key-form [name=months]', '1'); await p.click('#adm-key-form button[type=submit]'); await p.waitForSelector('#adm-k');
  const key = (await p.textContent('#adm-k')).trim(); ok(/^ETB(-[A-Z2-9]{4}){4}$/.test(key) && !/[01IO]/.test(key.slice(4)), 'key created ' + key);
  ok(/Your Pro key is:[\s\S]*ETB-/.test(await p.inputValue('.adm-newkey textarea')), 'ready-to-send email text');
  await p.waitForSelector('#adm-key-list table'); const row = await p.textContent('#adm-key-list'); ok(row.includes(key) && row.includes('buyer@example.com') && row.includes('8AB12345CD678901E') && /Active/.test(row), 'key listed with PayPal ID');
  await p.screenshot({ path: '/tmp/aud/admin-keys.png', fullPage: true });
  const c = await ctx.newPage(); await c.goto(BASE + '/pricing/'); await c.fill('#pro-key2', key); await c.click('#pro-go'); await c.waitForTimeout(1200);
  ok(/active|Pro/i.test(await c.textContent('#pro-box')) && await c.evaluate(() => window.ETBPro && ETBPro.isPro()), 'customer activates Pro on the pricing page');
  await p.click(`[data-revoke="${key}"]`); await p.waitForTimeout(900); ok(/Cancelled/.test(await p.textContent('#adm-key-list')), 'key cancelled');
  const r = await (await fetch(BASE + '/api/pro/activate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key }) })).json();
  ok(/cancelled/.test(r.error || ''), 'cancelled key refused: ' + r.error);
  await p.click(`[data-revoke="${key}"]`); await p.waitForTimeout(900); ok(/Active/.test(await p.textContent('#adm-key-list')), 'key restored');
  const r2 = await (await fetch(BASE + '/api/keys-none', {})).status; ok(r2 === 404, 'unknown api 404');
  const r3 = await (await fetch(BASE + '/api/admin/keys')).status; ok(r3 === 401, 'keys need the admin key');
  ok(errs.length === 0, 'no page errors ' + errs.join('|'));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
