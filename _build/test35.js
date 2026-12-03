// Phase 3 & 4: Arabic text tools, number to words, Zakat, IVA, DNI/NIE, and es/ar loan & mortgage calculators.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); const errs = [];
  const page = async (u) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message)); const r = await p.goto(BASE + u, { waitUntil: 'networkidle' }); ok(r.status() === 200, 'loads ' + u); return p; };
  const words = async (p) => (await p.textContent('#nw-out')).trim();
  // English
  let p = await page('/arabic-keyboard-converter/'); ok(await p.inputValue('#kb-out') === 'السلام عليكم', 'keyboard en→ar: ' + await p.inputValue('#kb-out'));
  await p.fill('#kb-in', 'مرحبا'); await p.dispatchEvent('#kb-in', 'input'); ok(await p.inputValue('#kb-out') === 'lvpfh', 'keyboard ar→en auto'); await p.close();
  p = await page('/remove-arabic-diacritics/'); ok(await p.inputValue('#ts-out') === 'بسم الله الرحمن الرحيم', 'tashkeel removed: ' + await p.inputValue('#ts-out')); await p.close();
  p = await page('/arabic-text-direction/'); const fx = await p.inputValue('#dr-out'); ok(fx.startsWith('2026 ') && /ﻢ/.test(fx) && !/[؀-ۿ]/.test(fx), 'direction fix reshapes and reverses: ' + fx);
  await p.selectOption('#dr-mode', 'rlm'); ok((await p.inputValue('#dr-out')).startsWith('‏'), 'RLM added'); await p.close();
  p = await page('/number-to-words/'); ok(await words(p) === 'one thousand two hundred and fifty point seven five', 'en plain number: ' + await words(p));
  await p.selectOption('#nw-cur', 'gbp'); ok(await words(p) === 'one thousand two hundred and fifty pounds and seventy-five pence', 'en pounds: ' + await words(p));
  await p.selectOption('#nw-lang', 'ar'); await p.selectOption('#nw-cur', 'sar'); ok(await words(p) === 'فقط ألف ومئتان وخمسون ريالًا وخمس وسبعون هللة لا غير', 'ar riyals: ' + await words(p)); await p.close();
  p = await page('/zakat-calculator/'); ok(/gram of silver/.test(await p.textContent('#zk-out')), 'zakat asks for silver price');
  await p.fill('#zk-sp', '1'); await p.fill('#zk-cash', '10000'); await p.fill('#zk-debt', '2000'); await p.dispatchEvent('#zk-debt', 'input');
  ok(await p.getAttribute('form[data-zakatcalc]', 'data-zakat') === '200', 'zakat 2.5% of 8000 above silver nisab 595');
  await p.selectOption('#zk-basis', 'gold'); ok(/gram of gold/.test(await p.textContent('#zk-out')), 'gold basis needs gold price');
  await p.fill('#zk-gp', '100'); await p.dispatchEvent('#zk-gp', 'input'); ok(await p.getAttribute('form[data-zakatcalc]', 'data-zakat') === '0' && /below the nisab/.test(await p.textContent('#zk-out')), '8000 below gold nisab 8500');
  await p.fill('#zk-gg', '10'); await p.dispatchEvent('#zk-gg', 'input'); ok(await p.getAttribute('form[data-zakatcalc]', 'data-zakat') === '225', 'gold 10g×100 added: 9000×2.5%'); await p.close();
  p = await page('/iva-calculator/'); ok(await p.getAttribute('form[data-ivacalc]', 'data-iva') === '100|21|121', 'IVA add 21%');
  await p.click('text=Includes IVA'); await p.fill('#iv-amount', '121'); await p.dispatchEvent('#iv-amount', 'input'); ok(await p.getAttribute('form[data-ivacalc]', 'data-iva') === '100|21|121', 'IVA remove 21%');
  await p.selectOption('#iv-country', 'mx'); ok(await p.inputValue('#iv-rate') === '16' && await p.isVisible('#iv-mx'), 'Mexico 16% default + border note'); await p.close();
  p = await page('/dni-nie-validator/'); ok(await p.getAttribute('form[data-dnicheck]', 'data-dni') === 'valid', 'DNI 12345678Z valid');
  for (const [v, s] of [['12345678A', 'wrong'], ['X1234567L', 'valid'], ['Y-1234567', 'letter'], ['1234', 'format']]) { await p.fill('#dn-id', v); await p.dispatchEvent('#dn-id', 'input'); ok(await p.getAttribute('form[data-dnicheck]', 'data-dni') === s, 'DNI/NIE ' + v + ' → ' + s + ': ' + await p.textContent('#dn-out')); }
  await p.close();
  // Spanish
  p = await page('/es/calculadora-iva/'); ok(/Total con IVA/.test(await p.textContent('#iv-out')) && /121,00/.test(await p.textContent('#iv-out')), 'es IVA labels + comma decimals');
  await p.fill('#iv-amount', '1.000,50'); await p.dispatchEvent('#iv-amount', 'input'); ok(await p.getAttribute('form[data-ivacalc]', 'data-iva') === '1000.5|210.11|1210.61', 'es IVA parses 1.000,50: ' + await p.getAttribute('form[data-ivacalc]', 'data-iva')); await p.close();
  p = await page('/es/validar-dni-nie/'); ok(/DNI válido/.test(await p.textContent('#dn-out')), 'es DNI message'); await p.close();
  p = await page('/es/numeros-a-letras/'); ok(await p.inputValue('#nw-lang') === 'es', 'es words default language'); await p.fill('#nw-num', '1.250,75'); await p.selectOption('#nw-cur', 'eur');
  ok(await words(p) === 'mil doscientos cincuenta euros con setenta y cinco céntimos', 'es euros: ' + await words(p)); await p.close();
  p = await page('/es/calculadora-prestamos/'); await p.fill('#amount', '10.000'); await p.fill('#apr', '6,9'); await p.dispatchEvent('#apr', 'input'); let t = await p.textContent('#calc-out');
  ok(/Cuota mensual/.test(t) && /€/.test(t) && !/£/.test(t), 'es loan in euros: ' + t.replace(/\s+/g, ' ')); await p.close();
  p = await page('/es/calculadora-hipoteca/'); await p.fill('#price', '250000'); await p.fill('#deposit', '50000'); await p.fill('#rate', '3'); await p.dispatchEvent('#rate', 'input'); t = await p.textContent('#calc-out');
  ok(/Total pagado en 25 años/.test(t) && /948,42 €/.test(t), 'es mortgage: ' + t.replace(/\s+/g, ' ')); await p.close();
  // Arabic
  p = await page('/ar/zakat-calculator/'); ok(/سعر غرام الفضة/.test(await p.textContent('#zk-out')), 'ar zakat message');
  await p.fill('#zk-sp', '٥'); await p.fill('#zk-cash', '١٠٠٠٠'); await p.dispatchEvent('#zk-cash', 'input'); ok(await p.getAttribute('form[data-zakatcalc]', 'data-zakat') === '250' && /حال عليه الحول/.test(await p.textContent('#zk-out')), 'ar zakat with Eastern Arabic digits'); await p.close();
  p = await page('/ar/number-to-words/'); ok(await p.inputValue('#nw-lang') === 'ar', 'ar words default'); await p.selectOption('#nw-cur', 'aed'); await p.fill('#nw-num', '2'); await p.dispatchEvent('#nw-num', 'input'); ok(await words(p) === 'فقط درهمان لا غير', 'ar dual dirhams'); await p.close();
  p = await page('/ar/loan-calculator/'); await p.fill('#amount', '50000'); await p.fill('#apr', '6'); await p.dispatchEvent('#apr', 'input'); t = await p.textContent('#calc-out'); ok(/القسط الشهري/.test(t) && !/£/.test(t), 'ar loan no £: ' + t.replace(/\s+/g, ' ')); await p.close();
  p = await page('/ar/mortgage-calculator/'); await p.fill('#price', '1000000'); await p.fill('#deposit', '100000'); await p.fill('#rate', '5'); await p.dispatchEvent('#rate', 'input'); t = await p.textContent('#calc-out'); ok(/25 سنة/.test(t), 'ar mortgage years plural: ' + t.replace(/\s+/g, ' ')); await p.close();
  p = await page('/ar/arabic-keyboard-converter/'); ok(await p.inputValue('#kb-out') === 'السلام عليكم', 'ar keyboard page'); await p.close();
  p = await page('/ar/'); let h = await p.innerHTML('#tools'); ok(['/ar/zakat-calculator/', '/ar/arabic-keyboard-converter/', '/ar/loan-calculator/'].every(u => h.includes(u)) && !h.includes('iva-calculator') && !h.includes('dni-nie'), 'ar homepage lists Arabic tools, not Spain-only ones'); await p.close();
  p = await page('/es/'); h = await p.innerHTML('#tools'); ok(['/es/calculadora-iva/', '/es/validar-dni-nie/', '/es/calculadora-hipoteca/'].every(u => h.includes(u)) && !h.includes('zakat') && !h.includes('arabic-keyboard'), 'es homepage lists Spanish tools only'); await p.close();
  p = await page('/iva-calculator/'); h = await p.content(); ok(h.includes('hreflang="es"') && /lang-menu[\s\S]*href="\/ar\/"/.test(h), 'IVA page: es alternate, Arabic menu falls back to /ar/'); await p.close();
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASSED'); process.exit(fails ? 1 : 0);
})();
