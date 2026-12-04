// Spanish and Arabic invoice generator (IVA + IRPF, Arabic VAT rates, RTL), English unchanged.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1400, height: 1000 } }); const errs = [];
  await ctx.route(/frankfurter|googlesyndication|fundingchoices/, r => r.abort());
  const open = async (u) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message)); const r = await p.goto(BASE + u, { waitUntil: 'load' }); ok(r.status() === 200, 'loads ' + u); await p.waitForSelector('#items tr'); return p; };
  const fill = async (p, desc, qty, unit, price) => { await p.fill('#items tr:last-child .i-desc', desc); await p.fill('#items tr:last-child .i-qty', qty); await p.selectOption('#items tr:last-child .i-unit', unit); await p.fill('#items tr:last-child .i-price', price); await p.dispatchEvent('#items tr:last-child .i-price', 'input'); };
  // English
  let p = await open('/invoice-generator/'); await fill(p, 'Design', '2', 'hour', '50');
  ok(await p.getAttribute('#doc', 'data-currency') === 'GBP' && await p.getAttribute('#doc', 'data-total') === '120', 'en: GBP, 20% VAT default (2×50+20)');
  let t = await p.textContent('#doc'); ok(/Total due/.test(t) && /2 hours/.test(t) && /INV-0001/.test(t), 'en labels unchanged'); await p.close();
  // Spanish
  p = await open('/es/generador-facturas/'); ok(await p.inputValue('#currency') === 'EUR' && await p.inputValue('#items .i-vat') === '21', 'es: EUR and 21% default');
  await fill(p, 'Diseño web', '10', 'hour', '1.000,50'); t = await p.textContent('#doc');
  ok(await p.getAttribute('#doc', 'data-total') === String(Math.round(10005 * 1.21 * 100) / 100), 'es: parses 1.000,50 and adds 21% IVA → ' + await p.getAttribute('#doc', 'data-total'));
  ok(/FACTURA/.test(t) && /Total a pagar/.test(t) && /IVA 21/.test(t) && /10 horas/.test(t) && /F-0001/.test(t) && /€/.test(t), 'es: Spanish labels, units, numbering, euros');
  await p.selectOption('#irpf', '15'); t = await p.textContent('#doc');
  ok(await p.getAttribute('#doc', 'data-total') === String(Math.round((10005 * 1.21 - 10005 * 0.15) * 100) / 100) && /Retención IRPF \(15%\)/.test(t), 'es: IRPF 15% withheld → ' + await p.getAttribute('#doc', 'data-total'));
  ok((await p.$$eval('#items .i-vat option', o => o.map(x => x.value))).join() === '21,10,4,0,none', 'es: IVA options 21/10/4/0');
  ok(/Factura simplificada/.test(await p.innerHTML('#doctitle-list')), 'es: Spanish heading suggestions');
  await p.selectOption('#docstyle', 'simple'); t = await p.textContent('#doc'); ok(/Nº de factura/.test(t) && /Facturar a/.test(t) && !/Bill to|Your business/.test(t), 'es: simple design translated'); await p.close();
  // Arabic
  p = await open('/ar/invoice-generator/'); ok(await p.inputValue('#currency') === 'SAR' && await p.inputValue('#items .i-vat') === '15', 'ar: SAR and 15% default');
  ok((await p.$$eval('#items .i-vat option', o => o.map(x => x.value))).join() === '15,14,10,5,0,none', 'ar: Gulf/Egypt VAT options');
  await fill(p, 'تصميم شعار', '٣', 'day', '٥٠٠'); t = await p.textContent('#doc');
  ok(await p.getAttribute('#doc', 'data-total') === '1725', 'ar: Eastern digits 3×500 + 15% = 1725');
  ok(/فاتورة/.test(t) && /الإجمالي المستحق/.test(t) && /ضريبة القيمة المضافة 15/.test(t) && /يوم/.test(t) && !/Total due|Bill to|Description/.test(t), 'ar: Arabic labels');
  const align = await p.$eval('#doc .doc-totals td.n', e => getComputedStyle(e).textAlign); ok(align === 'left', 'ar: amounts aligned left in RTL (' + align + ')');
  ok(!(await p.$('#irpf')), 'ar: no IRPF field');
  await p.screenshot({ path: '/tmp/inv-ar.png', fullPage: false }); await p.close();
  p = await ctx.newPage(); await p.goto(BASE + '/es/'); ok((await p.innerHTML('#tools')).includes('/es/generador-facturas/'), 'es homepage lists invoice'); await p.close();
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASSED'); process.exit(fails ? 1 : 0);
})();
