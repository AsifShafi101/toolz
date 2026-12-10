// Phase 6 batch 2: compound interest, discount, stopwatch, countdown, fraction calculator, random name picker in es/ar.
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(); const errs = [];
  await ctx.route(/googlesyndication|fundingchoices/, r => r.abort());
  const open = async (u) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message)); const r = await p.goto(BASE + u, { waitUntil: 'load' }); ok(r.status() === 200, 'loads ' + u); return p; };
  const setv = async (p, sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'input'); };

  let p = await open('/es/calculadora-interes-compuesto/');
  await setv(p, 'input[name=initial]', '5000'); await setv(p, 'input[name=monthly]', '100'); await setv(p, 'input[name=rate]', '4'); await setv(p, 'input[name=years]', '10');
  await p.waitForTimeout(200); let t = await p.textContent('.calc-out, [data-calc] + *, main');
  ok(/Saldo final/.test(t) && /22\.179,\d\d €/.test(t) && /Intereses ganados/.test(t), 'es compound result 22.179 €');
  await p.close();
  p = await open('/ar/compound-interest-calculator/'); await setv(p, 'input[name=initial]', '5000'); await setv(p, 'input[name=monthly]', '100'); await setv(p, 'input[name=rate]', '4'); await setv(p, 'input[name=years]', '10');
  await p.waitForTimeout(200); t = await p.textContent('main'); ok(/الرصيد النهائي/.test(t) && /22,179/.test(t) && !/£/.test(t), 'ar compound result, no £'); await p.close();

  p = await open('/es/calcular-descuento/'); await setv(p, 'input[name=price]', '80'); await setv(p, 'input[name=off]', '25');
  if (await p.$('input[name=extra]')) await setv(p, 'input[name=extra]', '10');
  await p.waitForTimeout(200); t = await p.textContent('main'); ok(/Precio final/.test(t) && /54,00 €/.test(t) && /Descuento total/.test(t), 'es discount 80 → 54,00 €'); await p.close();

  p = await open('/es/calculadora-fracciones/'); await setv(p, 'input[name=fexpr]', '1/2 + 3/4'); await p.waitForTimeout(200); t = await p.textContent('#fr-out');
  ok(/Resultado \(simplificado\)/.test(t) && /5\/4/.test(t) && /Denominador común: 4/.test(t) && /Pasos/.test(t), 'es fraction answer + steps');
  await setv(p, 'input[name=fexpr]', '1/2 +'); await p.waitForTimeout(200); ok(/no está completa/.test(await p.textContent('#fr-msg')), 'es fraction error: ' + await p.textContent('#fr-msg')); await p.close();
  p = await open('/ar/fraction-calculator/'); t = await p.textContent('#fr-out'); ok(/الناتج \(مبسّط\)/.test(t) && /عدد كسري/.test(t), 'ar fraction labels'); await p.close();

  p = await open('/es/cronometro/'); ok(await p.textContent('#sw-start') === 'Iniciar', 'es stopwatch button Iniciar');
  await p.click('#sw-start'); await p.waitForTimeout(300); ok(await p.textContent('#sw-start') === 'Parar' && await p.textContent('#sw-lap') === 'Vuelta', 'es running labels');
  await p.click('#sw-lap'); await p.waitForTimeout(100); ok(/Vuelta 1/.test(await p.textContent('#sw-laps')), 'es lap row'); await p.close();
  p = await open('/ar/stopwatch/'); ok(await p.textContent('#sw-start') === 'ابدأ', 'ar stopwatch button'); await p.close();

  p = await open('/es/temporizador-cuenta-atras/'); await p.click('[data-preset="60"]').catch(() => {}); await p.waitForTimeout(300);
  ok(await p.textContent('#cd-start') === 'Pausa', 'es countdown running shows Pausa: ' + await p.textContent('#cd-start'));
  await p.click('#cd-start'); ok(await p.textContent('#cd-start') === 'Continuar', 'es paused shows Continuar'); await p.close();
  p = await open('/ar/countdown-timer/'); ok(await p.textContent('#cd-start') === 'ابدأ' && /العد التنازلي/.test(await p.textContent('main')), 'ar countdown'); await p.close();
  p = await open('/countdown-timer/'); ok(await p.textContent('#cd-start') === 'Start', 'English countdown button unchanged'); await p.close();

  p = await open('/es/elegir-nombres-al-azar/'); ok((await p.inputValue('#np-names')).startsWith('Lucía\nMateo'), 'es sample names');
  ok(/10 nombres/.test(await p.textContent('#np-count')), 'es name count');
  await p.click('#np-teams'); ok(/Equipo 1/.test(await p.textContent('#np-out')), 'es teams'); await p.close();
  p = await open('/ar/random-name-picker/'); ok((await p.inputValue('#np-names')).startsWith('محمد'), 'ar sample names'); ok(/10 أسماء/.test(await p.textContent('#np-count')), 'ar name count: ' + await p.textContent('#np-count')); await p.close();
  p = await open('/random-name-picker/'); ok((await p.inputValue('#np-names')).startsWith('Amelia') && /10 names/.test(await p.textContent('#np-count')), 'English picker unchanged'); await p.close();

  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
