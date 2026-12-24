// Cards & invitations: wedding, Nikah/Shadi, birthday makers + /cards/ hub.
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://localhost:8765';
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const pngDims = (buf) => [buf.readUInt32BE(16), buf.readUInt32BE(20)];
(async () => {
  const b = await chromium.launch({ executablePath: fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined });
  const ctx = await b.newContext({ acceptDownloads: true }); const errs = [];
  await ctx.route(/googlesyndication|fundingchoices|\/api\//, r => r.abort());
  const open = async (u) => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(u + ' ' + e.message)); const r = await p.goto(BASE + u); ok(r.status() === 200, 'load ' + u); await p.waitForSelector('.cd-app.ready', { timeout: 20000 }); return p; };
  const sig = (p) => p.evaluate(() => { const c = document.getElementById('cd-canvas'); return c.toDataURL('image/jpeg', 0.5).length + ':' + c.width; });
  const dl = async (p, sel) => { const [d] = await Promise.all([p.waitForEvent('download', { timeout: 60000 }), p.click(sel)]); const f = '/tmp/' + d.suggestedFilename(); await d.saveAs(f); return { name: d.suggestedFilename(), buf: fs.readFileSync(f) }; };
  const counts = { 'wedding-invitation-maker': 17, 'nikah-card-maker': 18, 'birthday-card-maker': 20, 'ramadan-card-maker': 17, 'eid-card-maker': 18 };
  for (const [slug, n] of Object.entries(counts)) {
    const p = await open('/' + slug + '/');
    ok(await p.locator('.cd-thumb').count() === n, slug + ': ' + n + ' designs');
    ok(await p.evaluate(() => document.querySelector('fieldset.cd-pro').disabled && document.getElementById('cd-pdf').disabled), slug + ': Pro controls locked for free users');
    const s0 = await sig(p);
    const nm = slug === 'birthday-card-maker' ? '#name' : /ramadan|eid/.test(slug) ? '#greet' : '#n1'; await p.fill(nm, 'Zara'); await p.waitForTimeout(150);
    ok(await sig(p) !== s0, slug + ': preview updates when typing');
    await p.locator('.cd-thumb').nth(3).click(); await p.waitForTimeout(150); ok(await p.locator('.cd-thumb.on').count() === 1, slug + ': picking a design selects it');
    await p.locator('#cd-pal .cd-sw').nth(1).click(); await p.waitForTimeout(100); ok(await p.locator('#cd-pal .cd-sw.on').count() === 1, slug + ': colourway switch');
    const png = await dl(p, '#cd-png'); const dm = pngDims(png.buf); ok(dm[0] === 2743 && dm[1] === 3840 && (/ramadan|eid/.test(slug) ? /^(ramadan|eid)-card\.png$/ : /^zara-[a-z-]*(invitation|card)\.png$/).test(png.name) && !/(wedding|nikah|birthday)-\1/.test(png.name), slug + ': 4K PNG ' + dm.join('×') + ' ' + png.name);
    await p.selectOption('#cd-size', 'square'); const sq = await dl(p, '#cd-png'); ok(pngDims(sq.buf).join() === '3840,3840', slug + ': square 3840×3840');
    await p.selectOption('#cd-size', 'story'); const jpg = await dl(p, '#cd-jpg'); ok(jpg.buf[0] === 0xFF && jpg.buf[1] === 0xD8 && jpg.buf.length > 100000, slug + ': 4K JPG story (' + Math.round(jpg.buf.length / 1024) + ' KB)');
    await p.selectOption('#cd-size', 'portrait');
    ok(await p.locator('#cd-themes .cd-sw').count() === 16, slug + ': 16 extra colour themes');
    const t0 = await sig(p); await p.locator('#cd-themes .cd-sw').nth(9).click(); await p.waitForTimeout(3000); ok(await sig(p) !== t0 && await p.locator('#cd-themes .cd-sw.on').count() === 1, slug + ': theme recolours the card');
    ok(await p.locator('#cd-fx .chip').count() === 10, slug + ': 9 animations + off');
    await p.locator('#cd-fx .chip', { hasText: 'Confetti' }).click(); const a1 = await sig(p); await p.waitForTimeout(400); ok(await sig(p) !== a1, slug + ': animation moves in the preview');
    await p.locator('#cd-play').click(); await p.waitForTimeout(150); const a2 = await sig(p); await p.waitForTimeout(400); ok(await sig(p) === a2, slug + ': pause stops the animation');
    await p.locator('#cd-play').click();
    await p.locator('#cd-full').click(); ok(await p.locator('.cd-stage.cd-fs').count() === 1, slug + ': full-screen preview opens'); await p.keyboard.press('Escape'); ok(await p.locator('.cd-stage.cd-fs').count() === 0, slug + ': Esc closes full screen');
    if (slug === 'wedding-invitation-maker') { const [d] = await Promise.all([p.waitForEvent('download', { timeout: 40000 }), p.click('#cd-vid')]); const f = '/tmp/' + d.suggestedFilename(); await d.saveAs(f); const vb = fs.readFileSync(f);
      ok(/\.(mp4|webm)$/.test(d.suggestedFilename()) && vb.length > 150000, 'animated video downloads (' + d.suggestedFilename() + ', ' + Math.round(vb.length / 1024) + ' KB)'); }
    if (slug === 'birthday-card-maker') {
      await p.check('input[name=mode][value=invite]'); await p.waitForTimeout(100);
      ok(await p.locator('#venue').isVisible() && !(await p.locator('#msg').isVisible()), 'birthday: invitation mode shows party fields');
    }
    if (slug === 'nikah-card-maker') {
      await p.selectOption('#ev', 'custom'); ok(await p.locator('#evcustom').isVisible(), 'nikah: custom event name field');
      await p.selectOption('#ev', 'walima');
    }
    // Pro: activate a key locally, check unlock, PDF and credit removal
    await p.evaluate(() => { localStorage.setItem('etb-pro', JSON.stringify({ key: 'ETB-TEST-TEST-TEST-TEST' })); document.dispatchEvent(new Event('etb-pro-change')); });
    await p.waitForTimeout(200);
    ok(await p.evaluate(() => !document.querySelector('fieldset.cd-pro').disabled && !document.getElementById('cd-pdf').disabled), slug + ': Pro unlocks controls');
    const s1 = await sig(p); await p.check('input[name=pro_credit]'); await p.waitForTimeout(150); ok(await sig(p) !== s1, slug + ': Pro removes credit line');
    const s2 = await sig(p); await p.selectOption('#pro-font', 'royal'); await p.waitForTimeout(150); ok(await sig(p) !== s2, slug + ': Pro font change');
    const s3 = await sig(p); await p.fill('#pro-acc', '#ff0066'); await p.dispatchEvent('#pro-acc', 'input'); await p.waitForTimeout(150); ok(await sig(p) !== s3, slug + ': Pro custom colour');
    const pdf = await dl(p, '#cd-pdf'); ok(pdf.buf.slice(0, 4).toString() === '%PDF' && pdf.buf.length > 200000, slug + ': Pro print PDF (' + Math.round(pdf.buf.length / 1024) + ' KB)');
    await p.evaluate(() => { localStorage.removeItem('etb-pro'); document.dispatchEvent(new Event('etb-pro-change')); });
    await p.reload(); await p.waitForSelector('.cd-app.ready');
    ok(await p.inputValue(nm) === 'Zara', slug + ': details restored after reload');
    await p.close();
  }

  // Ramadan / Eid: invite mode, Hijri line, file names
  { const p = await open('/eid-card-maker/');
    await p.check('input[name="mode"][value="invite"]'); await p.waitForTimeout(200); ok(await p.locator('#host').isVisible() && !(await p.locator('#greet').isVisible()), 'eid: invitation mode shows invite fields');
    const d = await dl(p, '#cd-png'); ok(/^eid-invitation/.test(d.name) && pngDims(d.buf)[1] === 3840, 'eid: invitation PNG ' + d.name);
    await p.close(); }
  { const p = await open('/ramadan-card-maker/'); await p.selectOption('#hero', ''); await p.waitForTimeout(150);
    const d = await dl(p, '#cd-png'); ok(/^ramadan-card/.test(d.name), 'ramadan: card PNG ' + d.name); await p.close(); }
  // Spanish and Arabic pages
  for (const [u, lang, want, label] of [['/es/invitaciones-de-boda/', 'es', 'Lucía María', 'Arco dorado'], ['/es/tarjetas-eid-mubarak/', 'es', '¡Eid Mubarak!', 'Faroles'],
      ['/ar/nikah-card-maker/', 'ar', 'عائشة', 'قوس المحراب'], ['/ar/ramadan-card-maker/', 'ar', 'مبارك عليكم الشهر', 'فوانيس'], ['/ar/birthday-card-maker/', 'ar', 'نور', 'باقة البالونات']]) {
    const p = await open(u);
    ok(await p.evaluate(() => document.documentElement.lang) === lang, u + ': lang=' + lang);
    const vals = await p.evaluate(() => [...document.querySelectorAll('.cd-app input[type=text], .cd-app textarea')].map(i => i.value).join(' | '));
    ok(vals.includes(want), u + ': default text in the page language');
    ok((await p.locator('#cd-gal').innerText()).includes(label) || (await p.locator('#cd-filter').innerText()).includes(label), u + ': design names translated');
    const d = await dl(p, '#cd-png'); ok(pngDims(d.buf)[1] === 3840, u + ': 4K PNG downloads');
    const st = await p.locator('#cd-status').innerText(); ok(lang === 'es' ? /Descargada/.test(st) : /تم التنزيل/.test(st), u + ': status message translated');
    await p.close();
  }
  for (const u of ['/es/tarjetas/', '/ar/cards/']) {
    const t = await (await ctx.request.get(BASE + u)).text();
    const want = u.startsWith('/es/') ? [22, 8] : [17, 5]; ok((t.match(/class="cd-hub-card"/g) || []).length === want[0] && (t.match(/class="cd-cat"/g) || []).length === want[1], u + ': hub with ' + want[0] + ' cards in ' + want[1] + ' categories');
    ok(t.includes('hreflang="en-GB" href="https://etoolbox.co.uk/cards/"'), u + ': hreflang to /cards/');
  }
  { const t = await (await ctx.request.get(BASE + '/cards/')).text(); ok(t.includes('hreflang="es" href="https://etoolbox.co.uk/es/tarjetas/"'), '/cards/: hreflang to es hub'); }
  { const t = await (await ctx.request.get(BASE + '/es/')).text(); ok(/id="cards"/.test(t) && t.includes('/es/tarjetas-ramadan/'), 'es homepage has cards section'); }

  // Occasion greeting cards (Christmas, New Year, Reyes)
  for (const [u, n, want, file] of [['/christmas-card-maker/', 10, 'Merry Christmas', 'christmas-card.png'], ['/new-year-card-maker/', 9, 'Happy New Year', 'newyear-card.png'],
      ['/es/tarjetas-de-navidad/', 10, 'Feliz Navidad', 'christmas-card.png'], ['/es/tarjetas-de-reyes-magos/', 8, 'Felices Reyes', 'reyes-card.png'],
      ['/valentines-card-maker/', 9, 'Be Mine', 'valentine-card.png'], ['/es/tarjetas-de-bautizo/', 6, 'Mi bautizo', 'baptism-card.png'], ['/ar/eid-al-adha-cards/', 10, 'كل عام وأنتم بخير', 'adha-card.png'], ['/ar/condolence-cards/', 6, 'إنا لله وإنا إليه راجعون', 'condolence-card.png']]) {
    const p = await open(u);
    ok(await p.locator('.cd-thumb').count() === n, u + ': ' + n + ' designs');
    ok((await p.inputValue('#greet')) === want, u + ': default heading');
    const d = await dl(p, '#cd-png'); ok(d.name === file && pngDims(d.buf)[1] === 3840, u + ': 4K PNG ' + d.name);
    await p.close();
  }
  { const t = await (await ctx.request.get(BASE + '/christmas-card-maker/')).text(); ok(t.includes('hreflang="es" href="https://etoolbox.co.uk/es/tarjetas-de-navidad/"'), 'christmas: hreflang to es'); }
  { const t = await (await ctx.request.get(BASE + '/cards/')).text(); ok(t.includes('href="/christmas-card-maker/"') && t.includes('id="xmas"'), 'hub: Christmas & New Year group'); }
  { const t = await (await ctx.request.get(BASE + '/sitemap.xml')).text(); ok(t.includes('/es/tarjetas-de-reyes-magos/') && t.includes('/new-year-card-maker/') && t.includes('/ar/hajj-mabrour-cards/'), 'sitemap has occasion pages'); }

  // Animated e-card: link from the maker opens in the viewer
  for (const [u, lang, label] of [['/christmas-card-maker/', 'en', 'Replay'], ['/es/tarjetas-de-navidad/', 'es', 'Repetir'], ['/ar/eid-al-adha-cards/', 'ar', 'إعادة']]) {
    const p = await open(u); await p.fill('#cd-envname', 'Sam'); await p.dispatchEvent('#cd-ecard-preview', 'focus');
    const href = await p.getAttribute('#cd-ecard-preview', 'href'); await p.close();
    ok(/\/(cards\/open|es\/tarjetas\/abrir|ar\/cards\/open)\/#/.test(href) && href.length < 2000, u + ': e-card link (' + href.length + ' chars)');
    const v = await ctx.newPage(); v.on('pageerror', e => errs.push('viewer ' + e.message)); await v.goto(href.replace('https://etoolbox.co.uk', BASE)); await v.waitForSelector('.cd-viewer.ready', { timeout: 20000 });
    ok(await v.evaluate(() => !!(ETBCards.view && ETBCards.view.n === 'Sam')), u + ': viewer decodes the card');
    await v.click('#cv-open', { force: true }); await v.waitForSelector('#cv-bar:not([hidden])', { timeout: 15000 });
    ok((await v.locator('#cv-replay').innerText()).includes(label), u + ': viewer opens, buttons in ' + lang);
    await v.close();
  }
  { const v = await ctx.newPage(); await v.goto(BASE + '/cards/open/#broken'); await v.waitForSelector('.cd-viewer.ready'); ok(await v.isVisible('#cv-empty'), 'viewer: broken link message'); 
    const t = await (await ctx.request.get(BASE + '/cards/open/')).text(); ok(t.includes('noindex'), 'viewer is noindex'); await v.close(); }
  const h = await ctx.newPage(); const r = await h.goto(BASE + '/cards/'); ok(r.status() === 200, 'hub loads');
  ok(await h.locator('.cd-hub-card').count() === 22 && await h.locator('.cd-cat').count() === 8, 'hub: 22 cards in 8 categories');
  const imgsOk = await h.evaluate(async () => { const im = [...document.querySelectorAll('.cd-hub-card img')]; im.forEach(i => i.loading = 'eager'); await Promise.all(im.map(i => i.decode().catch(() => {}))); return im.every(i => i.naturalWidth === 600); });
  ok(imgsOk, 'hub: preview images load');
  ok(await h.locator('header a[href="/cards/"]', { hasText: 'Cards' }).count() === 1, 'header has Cards link');
  const home = await (await ctx.request.get(BASE + '/')).text(); ok(/id="cards"/.test(home) && /nikah-card-maker/.test(home), 'homepage has Cards & invitations section');
  const sm = await (await ctx.request.get(BASE + '/sitemap.xml')).text(); ok(['/cards/', '/wedding-invitation-maker/', '/nikah-card-maker/', '/birthday-card-maker/', '/ramadan-card-maker/', '/eid-card-maker/', '/es/tarjetas/', '/ar/cards/', '/es/tarjetas-eid-mubarak/', '/ar/eid-card-maker/'].every(s => sm.includes('etoolbox.co.uk' + s)), 'all in sitemap');
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); console.log(fails ? fails + ' FAILED' : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
