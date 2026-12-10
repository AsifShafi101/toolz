// Phase 6 translations: video to MP3, HEIC to JPG, protect/unlock PDF, pregnancy and ovulation calculators in es/ar.
// Needs /tmp/t38/extracto.pdf (see test38) and /tmp/t39/clip.mp4 (ffmpeg sine + colour, 4 s).
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ acceptDownloads: true }); const errs = [];
  await ctx.route(/googlesyndication|fundingchoices/, r => r.abort());
  const open = async (u) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message)); const r = await p.goto(BASE + u, { waitUntil: 'load' }); ok(r.status() === 200, 'loads ' + u); return p; };

  // Protect PDF (es)
  let p = await open('/es/proteger-pdf/'); ok(/Poner contraseña a un PDF/.test(await p.textContent('h1')), 'es protect h1');
  await p.setInputFiles('#pp-input', '/tmp/t38/extracto.pdf'); await p.waitForTimeout(500);
  ok(/1 página/.test(await p.textContent('#file-list')), 'es page count: ' + await p.textContent('#file-list'));
  await p.fill('input[name=pw]', 'abc'); await p.click('#run'); ok(/al menos 4 caracteres/.test(await p.textContent('#pp-msg')), 'es short password message');
  await p.fill('input[name=pw]', 'secreto1'); await p.fill('input[name=pw2]', 'secreto2'); await p.click('#run'); ok(/no coinciden/.test(await p.textContent('#pp-msg')), 'es mismatch message');
  await p.fill('input[name=pw2]', 'secreto1');
  let [dl] = await Promise.all([p.waitForEvent('download'), p.click('#run')]); const prot = '/tmp/t39/prot.pdf'; await dl.saveAs(prot);
  ok(/AES-256\. Guarda bien la contraseña/.test(await p.textContent('#pp-out')), 'es protected note'); await p.close();

  // Unlock PDF (es + ar)
  p = await open('/es/desbloquear-pdf/'); await p.setInputFiles('#pp-input', prot); await p.waitForSelector('#pw-row:not([hidden])');
  ok(/protegido con contraseña/.test(await p.textContent('#file-list')), 'es file row says protected');
  await p.fill('input[name=pw]', 'mal'); await p.click('#run'); await p.waitForTimeout(500); ok(/no es correcta/.test(await p.textContent('#pp-msg')), 'es wrong password: ' + await p.textContent('#pp-msg'));
  await p.fill('input[name=pw]', 'secreto1'); [dl] = await Promise.all([p.waitForEvent('download'), p.click('#run')]);
  ok(dl.suggestedFilename() === 'prot-unlocked.pdf' && /Se han quitado/.test(await p.textContent('#pp-out')), 'es unlocked + note'); await p.close();
  p = await open('/ar/unlock-pdf/'); await p.setInputFiles('#pp-input', '/tmp/t38/extracto.pdf'); await p.waitForTimeout(500);
  ok(/غير محمي بكلمة مرور/.test(await p.textContent('#pp-msg')), 'ar not-protected message'); await p.close();

  // HEIC (es): wrong file type message
  p = await open('/es/heic-a-jpg/'); await p.setInputFiles('#heic-input', '/tmp/t38/extracto.pdf'); await p.waitForTimeout(300);
  ok(/Elige fotos \.HEIC/.test(await p.textContent('#heic-msg')), 'es HEIC message'); await p.close();

  // Video to MP3 (es)
  p = await open('/es/convertir-video-a-mp3/'); ok(/Convertir vídeo a MP3/.test(await p.textContent('h1')), 'es video h1');
  await p.setInputFiles('#v2m-input', '/tmp/t39/clip.mp4');
  await p.waitForFunction(() => !document.getElementById('v2m-go').disabled || /warn/.test(document.getElementById('v2m-msg').innerHTML), null, { timeout: 30000 });
  ok(/Listo\. Elige la calidad/.test(await p.textContent('#v2m-msg')) && /dura 0:04/.test(await p.textContent('#v2m-info')), 'es ready: ' + await p.textContent('#v2m-info'));
  ok(/El MP3 ocupará/.test(await p.textContent('#v2m-est')), 'es size estimate');
  [dl] = await Promise.all([p.waitForEvent('download', { timeout: 60000 }), p.click('#v2m-go')]);
  ok(dl.suggestedFilename().endsWith('.mp3') && /¡Listo! Tu MP3/.test(await p.textContent('#v2m-msg')) && /convertido en/.test(await p.textContent('#v2m-res')), 'es converted: ' + await p.textContent('#v2m-res')); await p.close();
  p = await open('/ar/video-to-mp3/'); ok(/تحويل الفيديو إلى MP3/.test(await p.textContent('h1')) && /تحويل إلى MP3/.test(await p.textContent('#v2m-go')), 'ar video page + button'); await p.close();

  // Pregnancy
  const lmp = new Date(Date.now() - 70 * 864e5).toISOString().slice(0, 10);
  p = await open('/es/calculadora-embarazo/'); await p.fill('input[name=date]', lmp); await p.dispatchEvent('input[name=date]', 'input');
  let t = await p.textContent('#due-out');
  ok(/Fecha probable de parto/.test(t) && /Estás embarazada de 10 semanas 0 días/.test(t) && /1\.er trimestre/.test(t) && /faltan 210 días/.test(t), 'es due summary');
  ok(/Ecografía morfológica/.test(t) && !/midwife|MATB1|Booking/.test(t) && /(lunes|martes|miércoles|jueves|viernes|sábado|domingo)/.test(t), 'es milestones generic + Spanish dates');
  await p.close();
  p = await open('/ar/pregnancy-due-date-calculator/'); await p.fill('input[name=date]', lmp); await p.dispatchEvent('input[name=date]', 'input'); t = await p.textContent('#due-out');
  ok(/أنتِ حامل في 10 أسابيع/.test(t) && /موعد الولادة المتوقع/.test(t) && !/[٠-٩]/.test(t), 'ar due summary (Latin digits): ' + t.slice(0, 120)); await p.close();
  p = await open('/pregnancy-due-date-calculator/'); await p.fill('input[name=date]', lmp); await p.dispatchEvent('input[name=date]', 'input'); t = await p.textContent('#due-out');
  ok(/You are 10 weeks 0 days pregnant/.test(t) && /Booking appointment with a midwife/.test(t) && /210 days to go/.test(t), 'English unchanged'); await p.close();

  // Ovulation
  p = await open('/es/calculadora-ovulacion/'); t = await p.textContent('#ovu-out');
  ok(/Días más fértiles/.test(t) && /Ovulación estimada/.test(t) && /próxima regla/.test(t), 'es ovulation summary');
  ok((await p.$$eval('.ovu-g', g => g[0].querySelectorAll('b').length)) === 7 && /^L/.test(await p.textContent('.ovu-g b')), 'es weekday header starts L(unes)'); await p.close();
  p = await open('/ar/ovulation-calculator/'); t = await p.textContent('#ovu-out'); ok(/أكثر أيام الخصوبة/.test(t) && /الإباضة المتوقعة/.test(t), 'ar ovulation summary'); await p.close();
  p = await open('/ovulation-calculator/'); ok(/^M/.test(await p.textContent('.ovu-g b')) && /Most fertile days/.test(await p.textContent('#ovu-out')), 'English ovulation unchanged'); await p.close();

  // Homepages
  p = await ctx.newPage(); await p.goto(BASE + '/es/'); const h = await p.innerHTML('#tools');
  ok(['/es/convertir-video-a-mp3/', '/es/heic-a-jpg/', '/es/proteger-pdf/', '/es/desbloquear-pdf/', '/es/calculadora-embarazo/', '/es/calculadora-ovulacion/'].every(u => h.includes(u)), 'es homepage lists all six');
  await p.goto(BASE + '/ar/'); ok((await p.innerHTML('#tools')).includes('/ar/video-to-mp3/'), 'ar homepage lists video to MP3'); await p.close();

  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
