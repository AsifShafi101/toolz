# Spanish and Arabic cards hubs: /es/tarjetas/ and /ar/cards/, grouped by occasion like the English /cards/ page.

_HUB = {
    "es": dict(path="/es/tarjetas/", title="Tarjetas e invitaciones gratis – Boda, Nikah, Ramadán, Eid y cumpleaños | etoolbox",
               desc="Crea invitaciones de boda y Nikah, tarjetas de Ramadán y Eid Mubarak y tarjetas de cumpleaños online y gratis. Diseños premium, animaciones y descarga en 4K o vídeo.",
               h1="Tarjetas e invitaciones", lead="Diseños premium, gratis en 4K o como vídeo animado. Elige una tarjeta, escribe tus datos e imprímela o compártela por WhatsApp. Todo ocurre en tu navegador.",
               cta="Crear gratis →", alt="Ejemplo de {t}",
               cats=[("Bodas y Nikah", "Invitaciones para el gran día, desde una boda clásica hasta Nikah, Shadi y Walima.",
                      [("wedding-invitation-maker", "Invitaciones de boda", "Diseños modernos, art déco, botánicos, antiguos y de lujo.", "wedding"),
                       ("nikah-card-maker", "Invitaciones de Nikah", "Arcos islámicos, estrellas geométricas y luna creciente, con Bismillah y fecha de la Hégira.", "nikah")]),
                     ("Fiestas islámicas", "Felicitaciones de Ramadán, invitaciones al iftar y tarjetas de Eid Mubarak.",
                      [("ramadan-card-maker", "Tarjetas de Ramadán e iftar", "Faroles, mezquitas, papel recortado y vidrieras con caligrafía árabe.", "ramadan"),
                       ("eid-card-maker", "Tarjetas de Eid Mubarak", "Felicitaciones e invitaciones para Eid al-Fitr y Eid al-Adha.", "eid")]),
                     ("Celebraciones", "Tarjetas de cumpleaños e invitaciones para todas las edades.",
                      [("birthday-card-maker", "Tarjetas de cumpleaños", "Confeti, globos, neón, Memphis, aniversario dorado y diseños infantiles.", "birthday")])],
               faqs=[("¿Son gratis?", "Sí. Todos los diseños se descargan gratis en 4K y como vídeo animado. Pro añade colores y fuentes propios, una foto y un PDF para imprimir."),
                     ("¿Se suben mis datos?", "No. Las tarjetas se crean en tu navegador; los nombres y fechas no salen de tu dispositivo."),
                     ("¿Puedo escribir en árabe?", "Sí. Cualquier línea en árabe cambia automáticamente a una fuente árabe.")]),
    "ar": dict(path="/ar/cards/", title="بطاقات ودعوات مجانية – زفاف وعقد قران ورمضان والعيد وأعياد الميلاد | etoolbox",
               desc="صمّم دعوات الزفاف وعقد القران، وبطاقات تهنئة رمضان والعيد، وبطاقات أعياد الميلاد مجانًا. تصاميم فاخرة وحركات وتنزيل بدقة 4K أو فيديو.",
               h1="البطاقات والدعوات", lead="تصاميم فاخرة مجانية بدقة 4K أو كفيديو متحرك. اختر بطاقة واكتب بياناتك ثم اطبعها أو شاركها عبر واتساب. كل شيء يتم داخل متصفحك.",
               cta="صمّمها مجانًا ←", alt="مثال على {t}",
               cats=[("الزفاف وعقد القران", "دعوات لليوم الكبير، من حفل الزفاف إلى عقد القران والوليمة.",
                      [("wedding-invitation-maker", "دعوات الزفاف", "تصاميم عصرية وآرت ديكو ونباتية وعتيقة وفاخرة.", "wedding"),
                       ("nikah-card-maker", "بطاقات عقد القران", "أقواس إسلامية ونقوش هندسية وهلال، مع البسملة والتاريخ الهجري.", "nikah")]),
                     ("المناسبات الإسلامية", "تهاني رمضان ودعوات الإفطار وبطاقات عيد الفطر وعيد الأضحى.",
                      [("ramadan-card-maker", "بطاقات رمضان ودعوات الإفطار", "فوانيس ومساجد وورق مقصوص ونوافذ قمرية بالخط العربي.", "ramadan"),
                       ("eid-card-maker", "بطاقات عيد مبارك", "تهاني ودعوات لعيد الفطر وعيد الأضحى.", "eid")]),
                     ("الاحتفالات", "بطاقات ودعوات أعياد الميلاد لكل الأعمار.",
                      [("birthday-card-maker", "بطاقات أعياد الميلاد", "قصاصات ملونة وبالونات ونيون وتصاميم للأطفال.", "birthday")])],
               faqs=[("هل هي مجانية؟", "نعم. كل التصاميم مجانية بدقة 4K وكفيديو متحرك. وتضيف Pro ألوانك وخطوطك الخاصة وصورة وملف PDF للطباعة."),
                     ("هل تُرفع بياناتي؟", "لا. تُصمَّم البطاقات داخل متصفحك، ولا تغادر الأسماء والتواريخ جهازك."),
                     ("هل تدعم الكتابة بالعربية؟", "نعم. أي سطر تكتبه بالعربية يتحول تلقائيًا إلى خط عربي جميل.")]),
}

for _lang, _h in _HUB.items():
    LANG = _lang
    _loc = L10N[_lang]; _c = _loc["chrome"]
    _cc = "".join(
        f'<section class="cd-cat"><h2>{n}</h2><p class="muted">{d}</p><div class="cd-hub">'
        + "".join(f'<a class="cd-hub-card" href="{lpath(s, _lang)}"><img src="/assets/cards/{_lang}-{k}.webp" width="600" height="840" alt="{_h["alt"].format(t=t)}" loading="lazy">'
                  f'<strong>{t}</strong><span>{dd}</span><em>{_h["cta"]}</em></a>' for s, t, dd, k in xs)
        + "</div></section>" for n, d, xs in _h["cats"])
    _items = [s for _, _, xs in _h["cats"] for s, *_ in xs]
    _ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": _h["h1"], "url": SITE + _h["path"], "inLanguage": _loc["html"],
           "hasPart": [{"@type": "WebApplication", "name": _loc["pages"][s]["name"], "url": SITE + lpath(s, _lang)} for s in _items]}
    _bl = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": _c["home"], "item": SITE + _loc["home"]},
        {"@type": "ListItem", "position": 2, "name": _h["h1"], "item": SITE + _h["path"]}]}
    _page = head(_h["title"], _h["desc"], _h["path"], faq_ld(_h["faqs"])
                 + f'<script type="application/ld+json">{json.dumps(_ld, ensure_ascii=False)}</script>\n<script type="application/ld+json">{json.dumps(_bl, ensure_ascii=False)}</script>\n') + f"""
<div class="wrap">
  <nav class="crumbs" aria-label="{_c["crumbs"]}"><a href="{_loc["home"]}">{_c["home"]}</a><span aria-hidden="true">›</span><span aria-current="page">{_h["h1"]}</span></nav>
  <div class="page-head"><h1>{_h["h1"]}</h1><p>{_h["lead"]}</p></div>
  {_cc}
  {l_faq(_h["faqs"], _c)}
</div>
""" + foot(())
    leftovers(_page[_page.index("<main"):], _h["path"])
    write(_h["path"], _page)
    LANG = "en"
EXTRA_PATHS = EXTRA_PATHS + [h["path"] for h in _HUB.values()]
