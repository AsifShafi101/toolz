// Phase 1 completion in Spanish & Arabic: PDF editor (sign), JPG to PNG, WebP converter, Wi-Fi QR, online calculator.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true }); const errs = [];
  const page = async (u) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message)); await p.goto(BASE + u, { waitUntil: 'networkidle' }); return p; };
  const png = async (p) => Buffer.from(await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 60; c.height = 40; const x = c.getContext('2d'); x.fillStyle = '#c00'; x.fillRect(0, 0, 60, 40); return c.toDataURL('image/png').split(',')[1]; }), 'base64');

  let p = await page('/es/calculadora-online/');
  await p.fill('#sci-expr', '2+3*4'); await p.press('#sci-expr', 'Enter'); await p.waitForTimeout(300); ok(/14/.test(await p.textContent('#sci-out')), 'Spanish calculator: 2+3*4 = 14');
  await p.fill('#sci-expr', '5/0'); await p.press('#sci-expr', 'Enter'); await p.waitForTimeout(300); const em = await p.evaluate(() => document.body.innerText); ok(/dividir entre cero/.test(em), 'Spanish error message: ' + (await p.textContent('#sci-alt')) + ' / ' + (await p.textContent('#sci-out')));
  await p.close();
  p = await page('/ar/scientific-calculator/'); ok(await p.getAttribute('html', 'dir') === 'rtl' && /السجل/.test(await p.textContent('main')), 'Arabic calculator page'); await p.close();

  p = await page('/ar/wifi-qr-code-generator/'); await p.fill('#ssid', 'MyCafe'); await p.fill('#password', 'secret123'); await p.dispatchEvent('#password', 'input'); await p.waitForTimeout(400);
  ok(/اسم الشبكة/.test(await p.textContent('main')) && await p.isVisible('#dl-png'), 'Arabic Wi-Fi QR generates'); await p.close();
  p = await page('/es/codigo-qr-wifi/'); ok(/Nombre de la red/.test(await p.textContent('main')), 'Spanish Wi-Fi QR'); await p.close();

  p = await page('/es/convertidor-webp/'); await p.setInputFiles('#img-input', { name: 'a.png', mimeType: 'image/png', buffer: await png(p) }); await p.waitForTimeout(1500);
  ok(/Convertidor de imágenes WebP/.test(await p.textContent('h1')) && (await p.$$('a[download], button')).length > 0, 'Spanish WebP converter processes an image'); await p.close();
  p = await page('/ar/jpg-to-png/'); ok(/تحويل JPG إلى PNG/.test(await p.textContent('h1')), 'Arabic JPG to PNG'); await p.close();

  p = await page('/es/editor-pdf-firmar/'); const pdf = Buffer.from(await p.evaluate(async () => { const d = await PDFLib.PDFDocument.create(); d.addPage(); const b = await d.save(); let s = ''; b.forEach(x => s += String.fromCharCode(x)); return btoa(s); }), 'base64');
  await p.setInputFiles('#pp-input', { name: 'x.pdf', mimeType: 'application/pdf', buffer: pdf }); await p.waitForTimeout(1500);
  ok(/Página 1/.test(await p.textContent('form')) && /Crea tu firma|Arrastra para mover/.test(await p.textContent('form')), 'Spanish PDF editor opens a PDF: ' + (await p.textContent('#pp-msg'))); await p.close();
  p = await page('/ar/'); const h = await p.content(); ok(['/ar/sign-pdf/', '/ar/wifi-qr-code-generator/', '/ar/scientific-calculator/', '/ar/image-converter/', '/ar/jpg-to-png/'].every(u => h.includes(u)), 'Arabic homepage lists Phase 1 tools'); await p.close();
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
