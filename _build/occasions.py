# Occasion greeting cards (Christmas, New Year, Reyes Magos, ...), each language with its own culturally relevant set.
# One engine (cards.js, kind "greeting", data-occ picks the designs); pages are written here directly in their language.
# Also rebuilds the three cards hubs (/cards/, /es/tarjetas/, /ar/cards/) grouped by occasion.

_OCC_HUB = {"en": "/cards/", "es": "/es/tarjetas/", "ar": "/ar/cards/"}

# Each entry: lang, occ (design set in cards.js), slug, alt (shared id for hreflang between languages), group, card (hub title, hub line),
# title, desc, h1, intro, defaults (greet, yearline, to, msg, from), optional hero list (Arabic calligraphy), prose, faqs.
OCCASIONS = [
    dict(lang="en", occ="christmas", slug="christmas-card-maker", alt="christmas", group="xmas",
         card=("Christmas cards", "Watercolour wreaths, snowy villages, gold baubles and foil trees."),
         title="Christmas Card Maker – Free Personalised Christmas Cards | etoolbox",
         desc="Make a personalised Christmas card free: watercolour wreath, snowy village, gold baubles and foil designs. Download in 4K or send an animated video on WhatsApp.",
         h1="Christmas card maker",
         intro="Design a personalised Christmas card in a minute: watercolour wreaths, a snowy village, gold baubles and foil Christmas trees. Add your own message, then download it in 4K to print or send it as an animated video with falling snow.",
         greet="Merry Christmas", yearline="& a Happy New Year", to="Dear Grandma & Grandad",
         msg="Wishing you a cosy Christmas full of warmth, laughter and mince pies, and a wonderful 2027.", frm="With love, Emma, Tom & the kids",
         prose="""<h2>What to write in a Christmas card</h2>
<ul><li><strong>Family:</strong> “Wishing you a cosy Christmas full of warmth and laughter. We can't wait to see you in the new year.”</li>
<li><strong>Friends:</strong> “Merry Christmas! Here's to mulled wine, good company and a brilliant 2027.”</li>
<li><strong>Colleagues:</strong> “Season's greetings and best wishes for a happy and healthy New Year.”</li>
<li><strong>Neighbours:</strong> “Merry Christmas from number 12. Thank you for being such lovely neighbours this year.”</li></ul>
<h2>Last posting dates and e-cards</h2>
<p>Missed the last Royal Mail posting date? Send the card on WhatsApp instead: choose the <strong>Story</strong> size for a phone screen, pick falling snow or sparkles, and tap <strong>Video</strong> for an 8-second animated card. For a printed card, download the 5×7 in or A5 size and print it on card at home or at a print shop.</p>
<h2>Designs</h2>
<p><strong>Winter Wreath</strong> (watercolour holly, berries and a satin bow), <strong>Snowy Village</strong>, <strong>Gold Baubles</strong>, <strong>Golden Tree</strong>, the <strong>Gold Leaf Wreath</strong>, <strong>Gold Glitter</strong> and more, each in three colourways plus 16 extra colour themes.</p>""",
         faqs=[("Can I send a Christmas card on WhatsApp?", "Yes. Tap Share on your phone, or download the animated video with falling snow and send it as a WhatsApp message or status."),
               ("Can I print it?", "Yes. Downloads are 4K, sharp enough to print at 5×7 in or A5. Pro adds a print-ready PDF at the exact card size."),
               ("Is it free?", "Yes. All designs download free in 4K and as video. Pro adds your own colours, fonts, a photo and removes the small credit line.")]),
    dict(lang="en", occ="newyear", slug="new-year-card-maker", alt="newyear", group="xmas",
         card=("New Year cards", "Fireworks, gold glitter and art deco for 2027."),
         title="New Year Card Maker – Free Happy New Year 2027 Cards | etoolbox",
         desc="Make a Happy New Year 2027 card free: fireworks, gold glitter, art deco and marble designs. Download in 4K or as an animated fireworks video.",
         h1="New Year card maker",
         intro="Make a Happy New Year card for 2027 with gold foil fireworks, glitter, art deco and marble designs. Download it in 4K or as an animated fireworks video for WhatsApp and Instagram.",
         greet="Happy New Year", yearline="Cheers to 2027", to="Dear friends",
         msg="Thank you for making 2026 so special. Wishing you health, happiness and lots of adventures in the year ahead.", frm="Love, Priya & Sam",
         prose="""<h2>New Year messages</h2>
<ul><li>“Happy New Year! Here's to new adventures, good health and plenty of laughter in 2027.”</li>
<li>“Thank you for being part of our year. Wishing you every happiness in 2027.”</li>
<li>For work: “Wishing you and your team a successful and happy New Year.”</li></ul>
<h2>Animated fireworks</h2>
<p>Choose the <strong>Midnight Fireworks</strong> design and the <strong>Fireworks</strong> animation, then tap <strong>Video</strong>: you get an 8-second clip with bursts of gold over the night sky, ready for WhatsApp status, Instagram Stories or TikTok. Send it just after midnight, or schedule it in your messaging app.</p>""",
         faqs=[("Can I make a Hogmanay card?", "Yes. Change the heading to “Happy Hogmanay” and the year line to anything you like."),
               ("Can I make an animated New Year card?", "Yes. Pick the Fireworks animation and tap Video to download an 8-second animated card."),
               ("Is it free?", "Yes, every design is free in 4K and as video.")]),
    dict(lang="es", occ="christmas", slug="tarjetas-de-navidad", alt="christmas", group="xmas",
         card=("Tarjetas de Navidad", "Coronas de acuarela, pueblos nevados, bolas doradas y árboles de pan de oro."),
         title="Tarjetas de Navidad personalizadas gratis – Crear y enviar | etoolbox",
         desc="Crea una felicitación de Navidad personalizada gratis: corona de acuarela, pueblo nevado, bolas doradas y diseños con pan de oro. Descárgala en 4K o envíala como vídeo por WhatsApp.",
         h1="Tarjetas de Navidad",
         intro="Diseña tu felicitación de Navidad en un minuto: coronas de acuarela, un pueblo nevado, bolas doradas y árboles de pan de oro. Escribe tu mensaje y descárgala en 4K para imprimir o envíala como vídeo animado con nieve.",
         greet="Feliz Navidad", yearline="y próspero Año Nuevo", to="Queridos abuelos",
         msg="Os deseamos una Navidad llena de paz, cariño y buenos momentos en familia, y un 2027 maravilloso.", frm="Con cariño, Lucía, Pablo y los niños",
         prose="""<h2>Qué escribir en una felicitación de Navidad</h2>
<ul><li><strong>Familia:</strong> «Os deseamos una Navidad llena de paz y cariño. ¡Qué ganas de veros en estas fiestas!»</li>
<li><strong>Amigos:</strong> «¡Feliz Navidad! Que el 2027 venga cargado de alegrías, viajes y buenos momentos juntos.»</li>
<li><strong>Trabajo:</strong> «Felices fiestas y nuestros mejores deseos para el nuevo año.»</li></ul>
<h2>Felicitaciones por WhatsApp</h2>
<p>Elige el tamaño <strong>Historia</strong>, una animación de nieve o destellos y pulsa <strong>Vídeo</strong>: tendrás una felicitación animada de 8 segundos para WhatsApp o Instagram. Para imprimir, descarga el tamaño A5 o 5×7.</p>
<p>¿Celebras también el Día de Reyes? Prueba nuestras <a href="/es/tarjetas-de-reyes-magos/">tarjetas de Reyes Magos</a>.</p>""",
         faqs=[("¿Puedo enviarla por WhatsApp?", "Sí. Pulsa Compartir en el móvil o descarga el vídeo animado con nieve y envíalo como mensaje o estado."),
               ("¿Puedo imprimirla?", "Sí. Las descargas son en 4K, nítidas para imprimir en A5 o 5×7. Pro añade un PDF listo para imprimir."),
               ("¿Es gratis?", "Sí. Todos los diseños se descargan gratis en 4K y en vídeo.")]),
    dict(lang="es", occ="newyear", slug="tarjetas-de-ano-nuevo", alt="newyear", group="xmas",
         card=("Tarjetas de Año Nuevo", "Fuegos artificiales, purpurina dorada y art déco para 2027."),
         title="Tarjetas de Feliz Año Nuevo 2027 gratis | etoolbox",
         desc="Crea una tarjeta de Feliz Año Nuevo 2027 gratis: fuegos artificiales, purpurina dorada, art déco y mármol. Descárgala en 4K o como vídeo animado.",
         h1="Tarjetas de Año Nuevo",
         intro="Crea una tarjeta de Feliz Año Nuevo 2027 con fuegos artificiales dorados, purpurina, art déco y mármol. Descárgala en 4K o como vídeo animado para WhatsApp e Instagram.",
         greet="Feliz Año Nuevo", yearline="¡Bienvenido 2027!", to="Queridos amigos",
         msg="Gracias por hacer de 2026 un año tan especial. Que el 2027 os traiga salud, amor y muchas aventuras.", frm="Un abrazo, Marta y Diego",
         prose="""<h2>Mensajes de Año Nuevo</h2>
<ul><li>«¡Feliz Año Nuevo! Que 2027 venga lleno de salud, amor y nuevas aventuras.»</li>
<li>«Doce uvas, doce deseos: que se cumplan todos. ¡Feliz 2027!»</li>
<li>Para el trabajo: «Os deseamos un próspero y feliz Año Nuevo.»</li></ul>
<h2>Fuegos artificiales animados</h2>
<p>Elige el diseño <strong>Fuegos artificiales</strong> y la animación del mismo nombre, y pulsa <strong>Vídeo</strong> para descargar un clip de 8 segundos para WhatsApp, Instagram o TikTok.</p>""",
         faqs=[("¿Puedo hacer una tarjeta animada?", "Sí. Elige la animación Fuegos artificiales y pulsa Vídeo."),
               ("¿Puedo cambiar el año?", "Sí. Escribe lo que quieras en la línea del año."), ("¿Es gratis?", "Sí, todos los diseños son gratis en 4K y en vídeo.")]),
    dict(lang="es", occ="reyes", slug="tarjetas-de-reyes-magos", alt="", group="xmas",
         card=("Tarjetas de Reyes Magos", "La estrella de Oriente, coronas doradas y noches de invierno."),
         title="Tarjetas de Reyes Magos gratis – Felicitaciones del 6 de enero | etoolbox",
         desc="Crea una felicitación de Reyes Magos para el 6 de enero: estrella de Oriente, coronas doradas y acuarela. Gratis en 4K o como vídeo para WhatsApp.",
         h1="Tarjetas de Reyes Magos",
         intro="Felicita el Día de Reyes con una tarjeta personalizada: la estrella de Oriente con coronas doradas, pueblos nevados y bolas de Navidad. Descárgala en 4K o envíala como vídeo animado por WhatsApp.",
         greet="Felices Reyes", yearline="6 de enero de 2027", to="Para Martina y Hugo",
         msg="Que Melchor, Gaspar y Baltasar os traigan mucha ilusión, salud y todo lo que habéis pedido en vuestra carta.", frm="Con cariño, los abuelos",
         prose="""<h2>El Día de Reyes</h2>
<p>La noche del 5 de enero los Reyes Magos dejan los regalos, y el 6 de enero se celebra en familia con el roscón de Reyes. Es un buen momento para felicitar a niños, abuelos y amigos.</p>
<h2>Frases para felicitar los Reyes</h2>
<ul><li>«Que los Reyes Magos os traigan mucha ilusión y todo lo que deseáis.»</li>
<li>«¡Felices Reyes! Que este año os hayáis portado bien… y que no os toque carbón.»</li>
<li>«Que la estrella de Oriente ilumine vuestro 2027.»</li></ul>
<p>Para el diseño <strong>Estrella de Oriente</strong> prueba la animación de estrellas y descarga el vídeo para WhatsApp.</p>""",
         faqs=[("¿Cuándo se celebra el Día de Reyes?", "El 6 de enero. Los Reyes Magos traen los regalos la noche del 5 al 6 de enero."),
               ("¿Puedo enviarla por WhatsApp?", "Sí. Pulsa Compartir o descarga el vídeo animado."), ("¿Es gratis?", "Sí, todos los diseños son gratis en 4K y en vídeo.")]),
]

OCCASIONS = OCCASIONS + globals().get("OCC_MORE", [])

# Hub groups, in order, per language: (key, title, line)
_OCC_GROUPS = {
    "en": [("xmas", "Christmas & New Year", "Seasonal cards with watercolour, gold foil, falling snow and fireworks."),
           ("wed", "Weddings & Nikah", "Invitations for the big day, from a classic church or registry wedding to Nikah, Shadi and Walima."),
           ("love", "Love & family", "Valentine's, Mother's Day, Father's Day, anniversaries and engagements."),
           ("cele", "Birthdays", "Birthday cards and party invitations for every age."),
           ("life", "Life's milestones", "New babies, graduations and retirements."),
           ("thought", "Thank you & thinking of you", "Thank you, congratulations, get well soon and sympathy cards."),
           ("fest", "Festivals", "Easter, Diwali and Bonfire Night."),
           ("islam", "Islamic occasions", "Ramadan greetings, Iftar invitations and Eid Mubarak cards for Eid al-Fitr and Eid al-Adha.")],
    "es": [("xmas", "Navidad, Año Nuevo y Reyes", "Felicitaciones de temporada con acuarela, pan de oro, nieve y fuegos artificiales."),
           ("wed", "Bodas y Nikah", "Invitaciones para el gran día, desde una boda clásica hasta Nikah, Shadi y Walima."),
           ("love", "Amor y familia", "San Valentín, Día de la Madre, Día del Padre y aniversarios."),
           ("cele", "Cumpleaños", "Tarjetas de cumpleaños e invitaciones para todas las edades."),
           ("life", "Momentos especiales", "Nacimientos, santos, XV años, graduaciones y jubilaciones."),
           ("fe", "Bautizo y comunión", "Invitaciones y recordatorios de bautizo y primera comunión."),
           ("thought", "Gracias, enhorabuena y condolencias", "Para dar las gracias, felicitar o acompañar en el sentimiento."),
           ("islam", "Fiestas islámicas", "Felicitaciones de Ramadán, invitaciones al iftar y tarjetas de Eid Mubarak.")],
    "ar": [("islam", "المناسبات الإسلامية", "رمضان وعيد الفطر وعيد الأضحى ورأس السنة الهجرية والحج."),
           ("wed", "الزفاف والخطوبة وعقد القران", "دعوات وتهاني لليوم الكبير."),
           ("family", "الأسرة والبيت", "عيد الأم والمولود الجديد والبيت الجديد."),
           ("life", "تهانٍ ومناسبات", "التخرج والتهاني والشكر والدعاء بالشفاء والتعزية."),
           ("cele", "أعياد الميلاد", "بطاقات ودعوات أعياد الميلاد لكل الأعمار.")],
}
# The five makers built earlier, placed in groups: (group, slug, title, line, image key)
_MAKERS = {
    "en": [("wed", "wedding-invitation-maker", "Wedding invitations", "Modern, abstract, art deco, botanical, vintage and royal designs.", "wedding"),
           ("wed", "nikah-card-maker", "Nikah & Shadi cards", "Islamic arches, geometric stars, Mughal and crescent designs, with Bismillah and the Hijri date.", "nikah"),
           ("islam", "ramadan-card-maker", "Ramadan cards & Iftar invites", "Lanterns, mosques, paper-cut arches and stained glass, with Arabic calligraphy.", "ramadan"),
           ("islam", "eid-card-maker", "Eid Mubarak cards", "Eid greetings and Eid party invitations, for Eid al-Fitr and Eid al-Adha.", "eid"),
           ("cele", "birthday-card-maker", "Birthday cards & invites", "Confetti, balloons, neon, Memphis, golden milestone and kids' designs.", "birthday")],
}
_MAKERS["es"] = [(g, lpath(s, "es"), t, d, "es-" + k) for g, s, t, d, k in [
    ("wed", "wedding-invitation-maker", "Invitaciones de boda", "Diseños modernos, art déco, botánicos, antiguos y de lujo.", "wedding"),
    ("wed", "nikah-card-maker", "Invitaciones de Nikah", "Arcos islámicos, estrellas geométricas y luna creciente, con Bismillah y fecha de la Hégira.", "nikah"),
    ("islam", "ramadan-card-maker", "Tarjetas de Ramadán e iftar", "Faroles, mezquitas, papel recortado y vidrieras con caligrafía árabe.", "ramadan"),
    ("islam", "eid-card-maker", "Tarjetas de Eid Mubarak", "Felicitaciones e invitaciones para Eid al-Fitr y Eid al-Adha.", "eid"),
    ("cele", "birthday-card-maker", "Tarjetas de cumpleaños", "Confeti, globos, neón, Memphis, aniversario dorado y diseños infantiles.", "birthday")]]
_MAKERS["ar"] = [(g, lpath(s, "ar"), t, d, "ar-" + k) for g, s, t, d, k in [
    ("wed", "wedding-invitation-maker", "دعوات الزفاف", "تصاميم عصرية وآرت ديكو ونباتية وعتيقة وفاخرة.", "wedding"),
    ("wed", "nikah-card-maker", "بطاقات عقد القران", "أقواس إسلامية ونقوش هندسية وهلال، مع البسملة والتاريخ الهجري.", "nikah"),
    ("islam", "ramadan-card-maker", "بطاقات رمضان ودعوات الإفطار", "فوانيس ومساجد وورق مقصوص ونوافذ قمرية بالخط العربي.", "ramadan"),
    ("islam", "eid-card-maker", "بطاقات عيد مبارك", "تهاني ودعوات لعيد الفطر وعيد الأضحى.", "eid"),
    ("cele", "birthday-card-maker", "بطاقات أعياد الميلاد", "قصاصات ملونة وبالونات ونيون وتصاميم للأطفال.", "birthday")]]
_MAKERS["en"] = [(g, "/" + s + "/", t, d, k) for g, s, t, d, k in _MAKERS["en"]]

_OCC_TXT = {
    "en": dict(home="Home", cards="Cards & invitations", faq="Questions", more="More cards", greet="Heading", year="Line under the heading", hero="Arabic calligraphy", none="None",
               to="To", msg="Message", frm="From", cta="Make yours free →", alt="{t} example design", note="Every design is free to download in 4K, or as an animated video for WhatsApp status. Your details stay on this device."),
    "es": dict(home="Inicio", cards="Tarjetas e invitaciones", faq="Preguntas frecuentes", more="Más tarjetas", greet="Título", year="Línea bajo el título", hero="Caligrafía árabe", none="Ninguna",
               to="Para", msg="Mensaje", frm="De", cta="Crear gratis →", alt="Ejemplo de {t}", note=""),
    "ar": dict(home="الرئيسية", cards="البطاقات والدعوات", faq="الأسئلة الشائعة", more="بطاقات أخرى", greet="العنوان", year="السطر تحت العنوان", hero="الخط العربي", none="بدون",
               to="إلى", msg="الرسالة", frm="من", cta="صمّمها مجانًا ←", alt="مثال على {t}", note=""),
}


def _occ_path(o):
    return ("/" if o["lang"] == "en" else f'/{o["lang"]}/') + o["slug"] + "/"


def _occ_fields(o):
    e = lambda s: html.escape(s, quote=True)
    hero = ""
    if o.get("hero"):
        hero = (f'<label for="hero">Arabic calligraphy</label><select id="hero" name="hero">'
                + "".join(f'<option{" selected" if i == 0 else ""}>{h}</option>' for i, h in enumerate(o["hero"])) + '<option value="">None</option></select>')
    return f"""{hero}
<label for="greet">Heading</label><input type="text" id="greet" name="greet" value="{e(o["greet"])}" maxlength="40">
<label for="yearline">Line under the heading</label><input type="text" id="yearline" name="yearline" value="{e(o["yearline"])}" maxlength="50">
<label for="to">To</label><input type="text" id="to" name="to" value="{e(o["to"])}" maxlength="60">
<label for="msg">Message</label><textarea id="msg" name="msg" rows="3" maxlength="240">{e(o["msg"])}</textarea>
<label for="from">From</label><input type="text" id="from" name="from" value="{e(o["frm"])}" maxlength="60">"""


def _occ_alts(o):
    if not o["alt"]:
        return None
    return {x["lang"]: _occ_path(x) for x in OCCASIONS if x["alt"] == o["alt"]}


for _o in OCCASIONS:
    if _o["alt"]:
        _g = _occ_alts(_o)
        if len(_g) > 1 and _g not in EXTRA_ALTS:
            EXTRA_ALTS.append(_g)


def _occ_card(lang, href, t, d, img, tx):
    return (f'<a class="cd-hub-card" href="{href}"><img src="/assets/cards/{img}.webp" width="600" height="840" alt="{tx["alt"].format(t=t)}" loading="lazy">'
            f'<strong>{t}</strong><span>{d}</span><em>{tx["cta"]}</em></a>')


def _occ_items(lang):
    """All cards of one language as (group, href, title, line, image key)."""
    items = list(_MAKERS[lang])
    for o in OCCASIONS:
        if o["lang"] == lang:
            items.append((o["group"], _occ_path(o), o["card"][0], o["card"][1], f'occ-{lang}-{o["occ"]}'))
    return items


def _occ_page(o):
    global LANG
    lang = o["lang"]; LANG = lang; tx = _OCC_TXT[lang]; path = _occ_path(o); hub = _OCC_HUB[lang]
    home = "/" if lang == "en" else L10N[lang]["home"]
    ui = _cd_app("greeting", _occ_fields(o), o["occ"])
    if lang != "en":
        ui = tr_html(ui, lang)
    bl = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": tx["home"], "item": SITE + home},
        {"@type": "ListItem", "position": 2, "name": tx["cards"], "item": SITE + hub},
        {"@type": "ListItem", "position": 3, "name": o["h1"], "item": SITE + path}]}
    app = {"@context": "https://schema.org", "@type": "WebApplication", "name": o["h1"], "url": SITE + path, "inLanguage": {"en": "en-GB", "es": "es", "ar": "ar"}[lang],
           "applicationCategory": "DesignApplication", "operatingSystem": "Any", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "GBP"}}
    pre = _AR_PRELOAD if (lang == "ar" or o.get("hero")) else _FONT_PRELOAD
    ld = faq_ld(o["faqs"]) + f'<script type="application/ld+json">{json.dumps(app, ensure_ascii=False)}</script>\n<script type="application/ld+json">{json.dumps(bl, ensure_ascii=False)}</script>\n' + pre
    others = [x for x in _occ_items(lang) if x[1] != path][:8]
    page = head(o["title"], o["desc"], path, ld) + f"""
<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="{home}">{tx["home"]}</a><span aria-hidden="true">›</span><a href="{hub}">{tx["cards"]}</a><span aria-hidden="true">›</span><span aria-current="page">{o["h1"]}</span></nav>
  <div class="page-head"><h1>{o["h1"]}</h1><p>{o["intro"]}</p></div>
  {ui}
  <section class="prose">{o["prose"]}</section>
  <section class="faq prose"><h2>{tx["faq"]}</h2>{"".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in o["faqs"])}</section>
  <section><h2>{tx["more"]}</h2><div class="cd-hub">{"".join(_occ_card(lang, *x[1:], tx) for x in others)}</div></section>
</div>
""" + foot(_CJ)
    if lang != "en":
        leftovers(page[page.index("<main"):], path)
    write(path, page)
    LANG = "en"


for _o in OCCASIONS:
    _occ_page(_o)


def _occ_hub(lang):
    """Rebuild a cards hub with every maker and occasion grouped by occasion type."""
    global LANG
    LANG = lang; tx = _OCC_TXT[lang]; path = _OCC_HUB[lang]
    items = _occ_items(lang)
    secs = "".join(f'<section class="cd-cat" id="{k}"><h2>{n}</h2><p class="muted">{d}</p><div class="cd-hub">'
                   + "".join(_occ_card(lang, *x[1:], tx) for x in items if x[0] == k) + "</div></section>" for k, n, d in _OCC_GROUPS[lang]
                   if any(x[0] == k for x in items))
    return secs


_OCC_HUB_SECTIONS = {l: _occ_hub(l) for l in ("en", "es", "ar")}
LANG = "en"
for _l, _p in _OCC_HUB.items():
    _f = _p.lstrip("/") + "index.html"
    try:
        _src = open(_f, encoding="utf8").read()
        _a = _src.index('<section class="cd-cat"')
        _b = _src.index("</div></section>", _src.rindex('<section class="cd-cat"')) + len("</div></section>")
        open(_f, "w", encoding="utf8").write(_src[:_a] + _OCC_HUB_SECTIONS[_l] + _src[_b:])
    except (OSError, ValueError) as _e:
        print("hub rewrite failed", _p, _e)

EXTRA_PATHS = EXTRA_PATHS + [_occ_path(o) for o in OCCASIONS]


# E-card viewer pages: the card lives in the URL hash, so these pages are noindex and stay out of the sitemap.
_VIEW = {
    "en": ("/cards/open/", "You've got a card! | etoolbox", "Open your card", "Tap to open", "↺ Replay", "⬇ Save card", "Make your own card, free →",
           "This card link looks incomplete. Ask the sender to copy the whole link again.", "Made with the free etoolbox card maker. Cards are drawn in your browser from the link; nothing is stored on our servers."),
    "es": ("/es/tarjetas/abrir/", "¡Tienes una tarjeta! | etoolbox", "Abre tu tarjeta", "Toca para abrir", "↺ Repetir", "⬇ Guardar tarjeta", "Crea tu propia tarjeta gratis →",
           "Este enlace de tarjeta parece incompleto. Pide a quien te la envió que copie de nuevo el enlace completo.", "Hecha con el creador de tarjetas gratuito de etoolbox. La tarjeta se dibuja en tu navegador a partir del enlace; no se guarda nada en nuestros servidores."),
    "ar": ("/ar/cards/open/", "وصلتك بطاقة! | etoolbox", "افتح بطاقتك", "اضغط للفتح", "↺ إعادة", "⬇ حفظ البطاقة", "صمّم بطاقتك مجانًا ←",
           "يبدو أن رابط البطاقة غير مكتمل. اطلب من المرسل نسخ الرابط كاملًا مرة أخرى.", "صُممت بأداة البطاقات المجانية من etoolbox. تُرسم البطاقة في متصفحك من الرابط نفسه، ولا يُحفظ أي شيء على خوادمنا."),
}
for _l, _v in _VIEW.items():
    LANG = _l
    _pre = (_AR_PRELOAD if _l == "ar" else _FONT_PRELOAD) + '<meta name="robots" content="noindex, follow">\n'
    _page = head(_v[1], _v[2], _v[0], _pre) + f"""
<div class="cd-viewer" data-cards="view" data-view>
  <canvas id="cv-scene" aria-label="{_v[2]}"></canvas>
  <button type="button" class="cv-open" id="cv-open">💌 {_v[3]}</button>
  <div class="cv-bar" id="cv-bar" hidden><button type="button" class="btn secondary" id="cv-replay">{_v[4]}</button><button type="button" class="btn secondary" id="cv-music" aria-pressed="true">♪</button><button type="button" class="btn secondary" id="cv-save">{_v[5]}</button><a class="btn" id="cv-make" href="{_OCC_HUB[_l]}">{_v[6]}</a></div>
  <p class="cv-empty" id="cv-empty" hidden>{_v[7]} <a href="{_OCC_HUB[_l]}">{_v[6]}</a></p>
</div>
<div class="wrap"><p class="hint cv-note">{_v[8]}</p></div>
""" + foot(_CJ)
    write(_v[0], _page)
LANG = "en"
