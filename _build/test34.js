// Phase 2 in Spanish & Arabic + new English tools: remove extra spaces, reverse text, HTML formatter, time units.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); const errs = [];
  const page = async (u) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message)); await p.goto(BASE + u, { waitUntil: 'networkidle' }); return p; };
  // English new tools
  let p = await page('/remove-extra-spaces/'); ok((await p.inputValue('#tc-out')) === 'This text has too many spaces.\n\nAnd extra empty lines, pasted from a PDF.', 'remove extra spaces default: ' + JSON.stringify(await p.inputValue('#tc-out')));
  await p.check('input[name=breaks]'); ok(!(await p.inputValue('#tc-out')).includes('\n'), 'join lines'); await p.close();
  p = await page('/reverse-text/'); ok((await p.inputValue('#rv-out')).startsWith('enil dnoceS\n👋 !dlrow olleH'), 'reverse text with emoji'); await p.selectOption('#rv-mode', 'words'); ok((await p.inputValue('#rv-out')).startsWith('👋 world! Hello'), 'reverse words'); await p.close();
  p = await page('/html-formatter/'); const hf = await p.inputValue('#hf-out'); ok(hf.split('\n')[1] === '  <h2>Title</h2>' && /  <p>Some <strong>bold<\/strong> text and a <a href="\/">link<\/a>.<\/p>/.test(hf) && /    <li>One<\/li>/.test(hf), 'HTML formatter:\n' + hf);
  await p.selectOption('#hf-mode', 'min'); ok(!(await p.inputValue('#hf-out')).includes('\n'), 'HTML minify'); await p.close();
  p = await page('/unit-converter/?cat=time'); await p.fill('#value', '2'); await p.dispatchEvent('#value', 'input'); ok(/2 hours =\s*120 minutes/.test(await p.textContent('#unit-out')), 'time units: ' + await p.textContent('#unit-out')); await p.close();
  p = await page('/days-between-dates/'); ok(true, 'English days page loads'); await p.close();

  // Spanish
  p = await page('/es/dias-entre-fechas/'); await p.fill('#start', '2026-12-21'); await p.fill('#end', '2027-01-04'); await p.dispatchEvent('#end', 'input');
  let t = await p.textContent('#calc-out'); ok(/14 días/.test(t) && /2 semanas, 0 días/.test(t) && /Días laborables \(lun.–vie.\)\s*10/.test(t) && !/Bank/.test(t), 'Spanish days between, no UK bank holidays: ' + t.replace(/\s+/g, ' ')); await p.close();
  p = await page('/es/quitar-espacios/'); ok((await p.inputValue('#tc-out')).startsWith('Este texto tiene demasiados espacios.'), 'Spanish remove spaces sample: ' + await p.inputValue('#tc-out')); await p.close();
  p = await page('/es/voz-a-texto/'); ok(await p.inputValue('#lang') === 'es-ES' && /Empezar a dictar/.test(await p.textContent('main')), 'Spanish dictation defaults to es-ES'); await p.close();
  p = await page('/es/conversor-divisas/'); await p.waitForTimeout(1500); const cur = await p.evaluate(() => [document.querySelector('[name=from]').value, document.querySelector('[name=to]').value]);
  ok(cur[0] === 'EUR' && cur[1] === 'USD' || cur[0] === '', 'Spanish currency defaults EUR→USD (or rates offline in test): ' + cur); await p.close();
  p = await page('/es/convertidor-unidades/?cat=time'); ok(/Horas/.test(await p.textContent('#from')), 'Spanish time units'); await p.close();
  // Arabic
  p = await page('/ar/remove-extra-spaces/'); ok(/هذا النص فيه مسافات كثيرة\./.test(await p.inputValue('#tc-out')) && /فارغة، منسوخ/.test(await p.inputValue('#tc-out')), 'Arabic spaces before Arabic comma removed: ' + await p.inputValue('#tc-out')); await p.close();
  p = await page('/ar/days-between-dates/'); await p.fill('#start', '2026-01-01'); await p.fill('#end', '2026-01-03'); await p.dispatchEvent('#end', 'input'); t = await p.textContent('#calc-out'); ok(/يومان/.test(t), 'Arabic dual "two days": ' + t.replace(/\s+/g, ' ')); await p.close();
  p = await page('/ar/speech-to-text/'); ok(await p.inputValue('#lang') === 'ar-SA', 'Arabic dictation defaults to ar-SA'); await p.close();
  p = await page('/ar/'); const h = await p.content(); ok(['/ar/days-between-dates/', '/ar/currency-converter/', '/ar/remove-extra-spaces/', '/ar/text-to-speech/', '/ar/json-formatter/', '/ar/html-formatter/'].every(u => h.includes(u)), 'Arabic homepage lists Phase 2'); await p.close();
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
