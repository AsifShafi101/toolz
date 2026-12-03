// Spanish & Arabic batch 2: OCR (with language choice), PDF to Word, Word to PDF, rotate PDF, cropper, unit converter.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true }); const errs = [];
  const page = async (u) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message)); await p.goto(BASE + u, { waitUntil: 'networkidle' }); return p; };
  const pngOf = async (p, text, font) => Buffer.from(await p.evaluate(([t, f]) => { const c = document.createElement('canvas'); c.width = 900; c.height = 160; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 900, 160); x.fillStyle = '#000'; x.font = f; x.fillText(t, 30, 100); return c.toDataURL('image/png').split(',')[1]; }, [text, font]), 'base64');

  // OCR in Spanish (language defaults from the page)
  let p = await page('/es/imagen-a-texto/');
  ok(await p.inputValue('#ocr-lang') === 'spa' && /Idioma del texto/.test(await p.textContent('form[data-ocr]')), 'Spanish page defaults to Spanish OCR');
  await p.setInputFiles('#ocr-input', { name: 's.png', mimeType: 'image/png', buffer: await pngOf(p, 'Año pequeño, canción española', '48px Arial') });
  await p.waitForSelector('form[data-ocr][data-done]', { timeout: 90000 }); const es = await p.inputValue('#ocr-text');
  ok(/Año/.test(es) && /canción/.test(es) && /palabras encontradas/.test(await p.textContent('#ocr-status')), 'Spanish OCR keeps accents: ' + es); await p.close();
  p = await page('/ar/image-to-text/'); ok(await p.inputValue('#ocr-lang') === 'ara+eng' && await p.getAttribute('#ocr-text', 'dir') === 'auto', 'Arabic page defaults to Arabic + English');
  const hasAr = await p.evaluate(() => { const c = document.createElement('canvas').getContext('2d'); c.font = '40px sans-serif'; return c.measureText('مرحبا').width > 20; });
  if (hasAr) { await p.setInputFiles('#ocr-input', { name: 'a.png', mimeType: 'image/png', buffer: await pngOf(p, 'مرحبا بكم في الموقع', '56px sans-serif') }); await p.waitForSelector('form[data-ocr][data-done]', { timeout: 90000 });
    const ar = await p.inputValue('#ocr-text'); ok(/مرحبا|بكم|الموقع/.test(ar), 'Arabic OCR: ' + ar); } else console.log('SKIP Arabic OCR (no Arabic font in test browser)');
  await p.close();

  // Unit converter with Spanish decimal comma and translated units
  p = await page('/es/convertidor-unidades/?cat=weight'); await p.fill('#value', '2,5'); await p.selectOption('#from', 'kg'); await p.selectOption('#to', 'lb'); await p.dispatchEvent('#to', 'change');
  let t = await p.textContent('#unit-out'); ok(/2,5 Kilogramos =/.test(t) && /5,511/.test(t), 'Spanish units: ' + t); await p.close();
  p = await page('/ar/unit-converter/'); ok(/سنتيمتر/.test(await p.textContent('#from')) && /الطول/.test(await p.textContent('#cat')), 'Arabic unit names'); await p.close();

  // Rotate PDF in Arabic
  p = await page('/ar/rotate-pdf/'); const pdf = Buffer.from(await p.evaluate(async () => { const d = await PDFLib.PDFDocument.create(); d.addPage(); d.addPage(); const b = await d.save(); let s = ''; b.forEach(x => s += String.fromCharCode(x)); return btoa(s); }), 'base64');
  await p.setInputFiles('#pdf-input', { name: 'x.pdf', mimeType: 'application/pdf', buffer: pdf }); await p.waitForSelector('#run:not([disabled])');
  await p.click('#run'); await p.waitForSelector('a[download$="-rotated.pdf"]'); const [d] = await Promise.all([p.waitForEvent('download'), p.click('a[download$="-rotated.pdf"]')]); const out = await require('../assets/vendor/pdf-lib.min.js').PDFDocument.load(require('fs').readFileSync(await d.path()));
  ok(out.getPage(0).getRotation().angle === 90 && /تدوير PDF/.test(await p.textContent('form')), 'Arabic rotate PDF works'); await p.close();

  // Cropper (Spanish message)
  p = await page('/es/recortar-imagen/'); await p.setInputFiles('#cr-input', { name: 'i.png', mimeType: 'image/png', buffer: await pngOf(p, 'x', '20px Arial') }).catch(async () => { await p.setInputFiles('input[type=file]', { name: 'i.png', mimeType: 'image/png', buffer: await pngOf(p, 'x', '20px Arial') }); });
  await p.waitForSelector('form[data-ready]'); ok(/Arrastra el recuadro/.test(await p.textContent('form')), 'Spanish cropper instructions'); await p.close();

  // Word to PDF and PDF to Word pages load translated
  p = await page('/es/word-a-pdf/'); ok(/Elige un documento de Word/.test(await p.textContent('main')), 'Spanish Word to PDF'); await p.close();
  p = await page('/ar/pdf-to-word/'); ok(/تحويل إلى Word/.test(await p.textContent('main')), 'Arabic PDF to Word'); await p.close();
  p = await page('/es/'); const h = await p.content(); ok(['/es/imagen-a-texto/', '/es/pdf-a-word/', '/es/convertidor-unidades/', '/es/rotar-pdf/'].every(u => h.includes(u)), 'Spanish homepage links batch 2'); await p.close();
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
