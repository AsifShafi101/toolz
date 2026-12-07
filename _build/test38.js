// Phase 5 translations: PDF to Excel and YouTube thumbnails in es/ar; Spanish number parsing (1.234,50 €).
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ acceptDownloads: true }); const errs = [];
  await ctx.route(/i\.ytimg\.com|googlesyndication|fundingchoices/, r => r.abort());
  const open = async (u) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message)); const r = await p.goto(BASE + u, { waitUntil: 'load' }); ok(r.status() === 200, 'loads ' + u); return p; };
  let p = await open('/es/pdf-a-excel/'); ok(/Convertir PDF a Excel/.test(await p.textContent('h1')), 'es h1');
  await p.setInputFiles('#pp-input', '/tmp/t38/extracto.pdf');
  await p.waitForFunction(() => document.querySelector('#xl-preview[data-ready]'));
  ok(/Se han encontrado 4 filas en 1 página\./.test(await p.textContent('#pp-msg')), 'es status message: ' + await p.textContent('#pp-msg'));
  const nums = await p.$$eval('#xl-preview td.num', t => t.map(x => x.textContent)); ok(nums.includes('1.850,00 €') && nums.includes('-64,35 €'), 'es amounts detected as numbers ' + nums.join('|'));
  const v = await p.evaluate(() => [ETBPdfPlus.toNumber('1.850,00 €'), ETBPdfPlus.toNumber('-64,35 €'), ETBPdfPlus.toNumber('12,5%'), ETBPdfPlus.toNumber('01/12/2026')]);
  ok(v[0] === 1850 && v[1] === -64.35 && v[2] === 0.125 && v[3] === null, 'es toNumber ' + JSON.stringify(v));
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#run')]); ok(dl.suggestedFilename() === 'extracto.xlsx', 'xlsx download');
  ok(/Descargar extracto\.xlsx/.test(await p.textContent('#pp-out')), 'es download link text'); await p.close();
  p = await open('/ar/pdf-to-excel/'); await p.setInputFiles('#pp-input', '/tmp/t38/extracto.pdf'); await p.waitForFunction(() => document.querySelector('#xl-preview[data-ready]'));
  ok(/عُثر على 4 صفوف في صفحة واحدة/.test(await p.textContent('#pp-msg')), 'ar status: ' + await p.textContent('#pp-msg')); await p.close();
  p = await open('/pdf-to-excel/'); ok(await p.evaluate(() => ETBPdfPlus.toNumber('£1,234.50') === 1234.5 && ETBPdfPlus.toNumber('1.850,00 €') === null), 'English parsing unchanged'); await p.close();
  p = await open('/es/descargar-miniatura-youtube/'); await p.fill('#url', 'https://youtu.be/dQw4w9WgXcQ'); await p.dispatchEvent('#url', 'input');
  ok(/Descargar/.test(await p.textContent('#yt-out')) && /Estándar/.test(await p.textContent('#yt-out')), 'es thumbnail cards translated');
  await p.fill('#url', 'hola'); await p.dispatchEvent('#url', 'input'); ok(/no parece un enlace de YouTube/.test(await p.textContent('#yt-msg')), 'es error message'); await p.close();
  p = await open('/ar/youtube-thumbnail-downloader/'); await p.fill('#url', 'https://youtu.be/dQw4w9WgXcQ'); await p.dispatchEvent('#url', 'input'); ok(/تنزيل/.test(await p.textContent('#yt-out')), 'ar thumbnail cards translated'); await p.close();
  p = await ctx.newPage(); await p.goto(BASE + '/es/'); ok((await p.innerHTML('#tools')).includes('/es/pdf-a-excel/') && (await p.innerHTML('#tools')).includes('/es/descargar-miniatura-youtube/'), 'es homepage lists both'); await p.close();
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASSED'); process.exit(fails ? 1 : 0);
})();
