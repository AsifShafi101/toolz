// Spanish & Arabic expansion: age, Hijri, percentage, word counter, password, background remover, wheel; English Hijri page.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); const errs = [];
  const page = async (u) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message)); await p.goto(BASE + u, { waitUntil: 'networkidle' }); return p; };

  // English Hijri converter
  let p = await page('/hijri-date-converter/');
  const hj = await p.evaluate(() => { const H = ETBHijri; const g = d => { const t = H.fromHijri(...d); return t && t.toISOString().slice(0, 10); };
    return [g([1447, 1, 1]), g([1446, 10, 1]), g([1447, 9, 1]), JSON.stringify(H.toHijri(new Date(Date.UTC(2026, 11, 2)))), g([1447, 9, 30]) === null || H.monthLength(1447, 9) === 30, H.monthLength(1446, 9) + H.monthLength(1446, 10)]; });
  ok(hj[0] === '2025-06-26' && hj[1] === '2025-03-30' && hj[2] === '2026-02-18' && hj[3] === '{"y":1448,"m":6,"d":22}' && hj[4], 'Umm al-Qura conversions ' + JSON.stringify(hj));
  let bad = 0; await p.evaluate(() => 0);
  bad = await p.evaluate(() => { let n = 0; for (let t = Date.UTC(1990, 0, 1); t < Date.UTC(2040, 0, 1); t += 864e5 * 7) { const h = ETBHijri.toHijri(new Date(t)), back = ETBHijri.fromHijri(h.y, h.m, h.d); if (!back || back.getTime() !== t) n++; } return n; });
  ok(bad === 0, 'round trip every week 1990–2040');
  await p.fill('#hj-g', '2025-06-26'); ok(await p.getAttribute('form[data-hijri-conv]', 'data-hijri') === '1447-1-1' && /1 Muharram 1447 AH/.test(await p.textContent('#hj-out1')), 'Gregorian → Hijri in English');
  await p.fill('#hj-y', '1446'); await p.selectOption('#hj-m', '9'); await p.fill('#hj-d', '30'); await p.dispatchEvent('#hj-d', 'input');
  const r30 = await p.getAttribute('form[data-hijri-conv]', 'data-greg'); ok(r30 === 'err' ? /has only 29 days/.test(await p.textContent('#hj-out2')) : /^\d{4}-/.test(r30), 'day 30 handled ' + r30);
  ok((await p.$$('#hj-year tr')).length === 12, 'month table'); await p.close();

  // Arabic pages
  p = await page('/ar/hijri-date-converter/');
  ok(await p.getAttribute('html', 'dir') === 'rtl' && /هـ/.test(await p.textContent('#hj-today')) && /محرم/.test(await p.textContent('#hj-m')), 'Arabic Hijri page, Arabic month names');
  await p.fill('#hj-y', '1447'); await p.selectOption('#hj-m', '9'); await p.fill('#hj-d', '1'); await p.dispatchEvent('#hj-d', 'input');
  ok(await p.getAttribute('form[data-hijri-conv]', 'data-greg') === '2026-02-18' && /فبراير|شباط/.test(await p.textContent('#hj-out2')), '1 Ramadan 1447 in Arabic: ' + await p.textContent('#hj-out2')); await p.close();

  p = await page('/ar/age-calculator/'); await p.fill('#dob', '2000-02-15'); await p.fill('#on', '2026-12-02'); await p.dispatchEvent('#on', 'input');
  let txt = await p.textContent('#calc-out'); ok(/26 سنة/.test(txt) && /9 أشهر/.test(txt) && /17 يومًا/.test(txt) && /العمر/.test(txt) && /الثلاثاء/.test(txt), 'Arabic age with plurals and weekday: ' + txt.replace(/\s+/g, ' '));
  await p.fill('#dob', '2024-10-01'); await p.dispatchEvent('#on', 'input'); txt = await p.textContent('#calc-out'); ok(/2 سنوات|سنتان/.test(txt) && /شهران/.test(txt) && /يوم واحد/.test(txt), 'Arabic dual forms: ' + txt.replace(/\s+/g, ' ').slice(0, 80)); await p.close();

  p = await page('/ar/word-counter/'); await p.fill('#wc-text', 'مرحبا بكم في الموقع. هذه جملة ثانية.'); ok(/الكلمات/.test(await p.textContent('#stats')) && /ثاني/.test(await p.textContent('#stats')) && JSON.parse(await p.getAttribute('#stats', 'data-stats')).words === 7, 'Arabic word counter'); await p.close();
  p = await page('/ar/password-generator/'); ok(/القوة/.test(await p.textContent('#pw-meta')) && (await p.inputValue('#pw-out')).length === 20, 'Arabic password strength'); await p.close();
  p = await page('/ar/wheel-spinner/'); ok(/8 خيارات/.test(await p.textContent('#wh-count')) && (await p.inputValue('#wh-entries')).split('\n')[0] === 'أحمد', 'Arabic wheel names and count'); await p.close();
  p = await page('/ar/background-remover/'); ok(/اختر صورة/.test(await p.textContent('main')), 'Arabic background remover'); await p.close();
  p = await page('/ar/'); const arHome = await p.content(); ok(['/ar/age-calculator/', '/ar/hijri-date-converter/', '/ar/background-remover/', '/ar/wheel-spinner/'].every(u => arHome.includes(u)) && /الحاسبات/.test(arHome), 'Arabic homepage lists new tools'); await p.close();

  // Spanish pages
  p = await page('/es/calculadora-porcentajes/'); await p.fill('#a', '12,5'); await p.fill('#b', '240'); await p.dispatchEvent('#b', 'input');
  txt = await p.textContent('#calc-out'); ok(/El 12,5 % de 240 es|El 12,5% de 240 es/.test(txt) && /30/.test(txt), 'Spanish percentage with decimal comma: ' + txt.replace(/\s+/g, ' '));
  await p.check('input[value=change]', { force: true }); await p.fill('#a', '200'); await p.fill('#b', '250'); await p.dispatchEvent('#b', 'input'); ok(/25 % de aumento|25% de aumento/.test(await p.textContent('#calc-out')), 'Spanish change: ' + (await p.textContent('#calc-out')).replace(/\s+/g, ' ')); await p.close();
  p = await page('/es/calculadora-edad/'); await p.fill('#dob', '2025-12-01'); await p.fill('#on', '2026-12-02'); await p.dispatchEvent('#on', 'input');
  txt = await p.textContent('#calc-out'); ok(/1 año, 0 meses, 1 día/.test(txt) && /Naciste un/.test(txt) && /lunes/.test(txt), 'Spanish age: ' + txt.replace(/\s+/g, ' ')); await p.close();
  p = await page('/es/ruleta-aleatoria/'); ok(/8 opciones/.test(await p.textContent('#wh-count')) && /Girar la ruleta/.test(await p.textContent('#wh-spin')), 'Spanish wheel'); await p.close();
  p = await page('/es/convertidor-fecha-hijri/'); ok(/d\. H\./.test(await p.textContent('#hj-today')) && /Ramadán/.test(await p.textContent('#hj-m')), 'Spanish Hijri'); await p.close();
  p = await page('/es/'); const esHome = await p.content(); ok(['/es/calculadora-edad/', '/es/quitar-fondo-imagen/', '/es/contador-palabras/', '/es/generador-contrasenas/'].every(u => esHome.includes(u)), 'Spanish homepage lists new tools'); await p.close();

  // hreflang both ways and sitemap
  p = await page('/age-calculator/'); const alts = await p.$$eval('link[rel=alternate][hreflang]', l => l.map(x => x.hreflang + '=' + x.href.replace(/^https:\/\/etoolbox\.co\.uk/, '')));
  ok(alts.includes('es=/es/calculadora-edad/') && alts.includes('ar=/ar/age-calculator/') && alts.includes('x-default=/age-calculator/'), 'English page links its translations ' + alts.join(' '));
  const sm = require('fs').readFileSync(__dirname + '/../sitemap.xml', 'utf8'); ok(sm.includes('/es/quitar-fondo-imagen/</loc>') && sm.includes('/ar/hijri-date-converter/</loc>') && sm.includes('/hijri-date-converter/</loc>'), 'sitemap'); await p.close();
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
