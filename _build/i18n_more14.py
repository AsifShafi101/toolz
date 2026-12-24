# Cards & invitations in Spanish and Arabic (23 Dec 2026): wedding, Nikah, Ramadan, Eid and birthday card makers,
# as their own "cards" category. The interface comes from the English pages (TOOL_SRC) and is translated here;
# cards.js translates its own strings (design names, colourways, status messages) with T().

_S14 = {"wedding-invitation-maker": "invitaciones-de-boda", "nikah-card-maker": "invitaciones-nikah",
        "ramadan-card-maker": "tarjetas-ramadan", "eid-card-maker": "tarjetas-eid-mubarak", "birthday-card-maker": "tarjetas-de-cumpleanos"}
L10N["es"]["slugs"].update(_S14)
L10N["ar"]["slugs"].update({s: s for s in _S14})
I18N_CATS.insert(1, ("cards", list(_S14)))
L10N["es"]["cats"]["cards"] = ("Tarjetas e invitaciones", "Invitaciones de boda y Nikah, tarjetas de Ramadán y Eid y tarjetas de cumpleaños, gratis en 4K o en vídeo. <a href=\"/es/tarjetas/\">Ver por ocasión →</a>")
L10N["ar"]["cats"]["cards"] = ("البطاقات والدعوات", "دعوات زفاف وعقد قران، وبطاقات تهنئة برمضان والعيد، وبطاقات أعياد ميلاد مجانًا بدقة 4K أو فيديو. <a href=\"/ar/cards/\">تصفّحها حسب المناسبة ←</a>")

_P14 = [
    # page interface
    ("Choose a design", "Elige un diseño", "اختر تصميمًا"), ("Colours and size", "Colores y tamaño", "الألوان والمقاس"),
    ("More colours", "Más colores", "ألوان أخرى"), ("(work with any design)", "(funcionan con cualquier diseño)", "(تناسب أي تصميم)"),
    ("Animation", "Animación", "الحركة"), ("(plays in the preview and in the video)", "(se ve en la vista previa y en el vídeo)", "(تظهر في المعاينة وفي الفيديو)"),
    ("Card size", "Tamaño de la tarjeta", "مقاس البطاقة"),
    ("5 × 7 in card (2743 × 3840 px)", "Tarjeta de 5 × 7 pulgadas (2743 × 3840 px)", "بطاقة 5 × 7 إنش (2743 × 3840 بكسل)"),
    ("A5 card (2716 × 3840 px)", "Tarjeta A5 (2716 × 3840 px)", "بطاقة A5 (2716 × 3840 بكسل)"),
    ("Square, for WhatsApp & Instagram (3840 × 3840 px)", "Cuadrada, para WhatsApp e Instagram (3840 × 3840 px)", "مربعة لواتساب وإنستغرام (3840 × 3840 بكسل)"),
    ("Story / status 9:16 (2160 × 3840 px)", "Historia o estado 9:16 (2160 × 3840 px)", "قصة أو حالة 9:16 (2160 × 3840 بكسل)"),
    ("Your details", "Tus datos", "بياناتك"), ("Opening line", "Frase de apertura", "السطر الافتتاحي"),
    ("First name(s)", "Nombre de la primera persona", "اسم الطرف الأول"), ("Second name(s)", "Nombre de la segunda persona", "اسم الطرف الثاني"),
    ("Joining word", "Palabra de unión", "كلمة الربط"), ("and", "y", "و"), ("with", "con", "مع"),
    ("Invitation line", "Frase de invitación", "سطر الدعوة"), ("Date", "Fecha", "التاريخ"), ("Time", "Hora", "الوقت"),
    ("Venue", "Lugar", "المكان"), ("Address", "Dirección", "العنوان"), ("Extra line", "Línea adicional", "سطر إضافي"),
    ("RSVP", "Confirmación (RSVP)", "تأكيد الحضور"), ("Make it yours", "Hazla tuya", "اجعلها خاصة بك"),
    ("Pro unlocks your own colours and fonts, a photo, text size and position, a print-ready PDF and no credit line.",
     "Pro desbloquea tus propios colores y fuentes, una foto, el tamaño y la posición del texto, un PDF listo para imprimir y quita la línea de crédito.",
     "تتيح لك Pro ألوانك وخطوطك الخاصة، وإضافة صورة، والتحكم في حجم النص وموضعه، وملف PDF جاهزًا للطباعة، وإزالة سطر الإشارة."),
    ("See Pro →", "Ver Pro →", "اطّلع على Pro ←"), ("Background", "Fondo", "الخلفية"), ("Text", "Texto", "النص"),
    ("Accent / gold", "Acento / dorado", "لون الزخرفة / الذهبي"), ("Fonts", "Fuentes", "الخطوط"),
    ("Design's own fonts", "Fuentes del diseño", "خطوط التصميم الأصلية"),
    ("Classic script (Great Vibes + Cormorant)", "Caligrafía clásica (Great Vibes + Cormorant)", "خط يدوي كلاسيكي"),
    ("Elegant calligraphy (Pinyon Script)", "Caligrafía elegante (Pinyon Script)", "خط يدوي أنيق"),
    ("Modern serif (Playfair + Montserrat)", "Serif moderna (Playfair + Montserrat)", "خط عصري أنيق"),
    ("Royal capitals (Cinzel)", "Mayúsculas reales (Cinzel)", "حروف ملكية كبيرة"), ("Playful rounded (Fredoka)", "Redondeada y divertida (Fredoka)", "خط مستدير مرح"),
    ("Photo", "Foto", "صورة"), ("Photo frame", "Marco de la foto", "إطار الصورة"), ("Circle", "Círculo", "دائرة"), ("Arch", "Arco", "قوس"),
    ("Text size", "Tamaño del texto", "حجم النص"), ("Move text up / down", "Mover el texto arriba / abajo", "تحريك النص لأعلى / لأسفل"),
    ("Remove the small “Made free at etoolbox.co.uk” line", "Quitar la línea pequeña «Hecha gratis en etoolbox.co.uk»", "إزالة السطر الصغير «صُمّمت مجانًا على etoolbox.co.uk»"),
    ("Made free at etoolbox.co.uk", "Hecha gratis en etoolbox.co.uk", "صُمّمت مجانًا على etoolbox.co.uk"),
    ("Reset to the design", "Volver al diseño original", "الرجوع إلى التصميم الأصلي"),
    ("⬇ Download 4K PNG", "⬇ Descargar PNG 4K", "⬇ تنزيل PNG بدقة 4K"), ("4K JPG", "JPG 4K", "JPG بدقة 4K"), ("🎬 Video", "🎬 Vídeo", "🎬 فيديو"),
    ("Share", "Compartir", "مشاركة"), ("Print PDF", "PDF para imprimir", "PDF للطباعة"), ("Designs", "Diseños", "التصاميم"),
    ("Card preview", "Vista previa de la tarjeta", "معاينة البطاقة"), ("Pause animation", "Pausar la animación", "إيقاف الحركة مؤقتًا"),
    ("Play animation", "Reproducir la animación", "تشغيل الحركة"), ("Full screen preview", "Ver a pantalla completa", "معاينة بملء الشاشة"),
    ("Every design is free to download in 4K, or as an animated video for WhatsApp status. Your details stay on this device.",
     "Todos los diseños se descargan gratis en 4K o como vídeo animado para el estado de WhatsApp. Tus datos no salen de este dispositivo.",
     "كل التصاميم مجانية للتنزيل بدقة 4K أو كفيديو متحرك لحالة واتساب. وتبقى بياناتك على هذا الجهاز."),
    # Nikah
    ("Bismillah in Arabic at the top", "Bismillah en árabe en la parte superior", "البسملة في أعلى البطاقة"),
    ("Add the English meaning under it", "Añadir su significado debajo", "إضافة ترجمتها الإنجليزية تحتها"),
    ("Event", "Evento", "المناسبة"), ("Nikah", "Nikah", "عقد القران"), ("Shadi (wedding)", "Shadi (boda)", "الزفاف (شادي)"),
    ("Walima", "Walima", "الوليمة"), ("Mehndi", "Mehndi", "ليلة الحناء"), ("Barat", "Barat", "البارات"), ("Rukhsati", "Rukhsati", "الرخصتي"),
    ("Engagement (Mangni)", "Compromiso (Mangni)", "الخطوبة"), ("Other…", "Otro…", "أخرى…"), ("Event name", "Nombre del evento", "اسم المناسبة"),
    ("e.g. Dholki", "p. ej. Dholki", "مثلًا: ليلة الحناء"),
    ("Bride's name", "Nombre de la novia", "اسم العروس"), ("Bride's family", "Familia de la novia", "عائلة العروس"),
    ("Groom's name", "Nombre del novio", "اسم العريس"), ("Groom's family", "Familia del novio", "عائلة العريس"),
    ("Show the Islamic (Hijri) date too", "Mostrar también la fecha islámica (Hégira)", "إظهار التاريخ الهجري أيضًا"),
    ("Nikah Ceremony", "Ceremonia de Nikah", "حفل عقد القران"), ("Shadi Celebration", "Celebración de boda", "حفل الزفاف"),
    ("Walima Reception", "Recepción Walima", "حفل الوليمة"), ("Mehndi Night", "Noche de mehndi", "ليلة الحناء"), ("Engagement", "Compromiso", "حفل الخطوبة"),
    ("In the name of Allah, the Most Gracious, the Most Merciful", "En el nombre de Alá, el Clemente, el Misericordioso", "In the name of Allah, the Most Gracious, the Most Merciful"),
    # Ramadan and Eid
    ("Card or invitation", "Tarjeta o invitación", "بطاقة أو دعوة"), ("Greeting card", "Tarjeta de felicitación", "بطاقة تهنئة"),
    ("Iftar invitation", "Invitación al iftar", "دعوة إفطار"), ("Eid party invitation", "Invitación a la fiesta de Eid", "دعوة لحفلة العيد"),
    ("Arabic calligraphy", "Caligrafía árabe", "الخط العربي"), ("None", "Ninguna", "بدون"), ("Greeting", "Saludo", "التهنئة"),
    ("Year line", "Línea del año", "سطر السنة"), ("To", "Para", "إلى"), ("Message", "Mensaje", "الرسالة"), ("From", "De", "من"), ("Host", "Anfitrión", "الداعي"),
    ("May this blessed month bring you peace, mercy and countless blessings. Ramadan Kareem!",
     "Que este mes bendito te traiga paz, misericordia e innumerables bendiciones. ¡Ramadán Kareem!",
     "أسأل الله أن يجعل هذا الشهر الفضيل شهر خير وسلام ورحمة عليكم. رمضان كريم!"),
    ("May Allah accept your fasts and prayers, and fill your home with peace, love and barakah. Eid Mubarak!",
     "Que Alá acepte tus ayunos y oraciones, y llene tu hogar de paz, amor y baraka. ¡Eid Mubarak!",
     "تقبّل الله صيامكم وقيامكم، وملأ بيوتكم سلامًا ومحبة وبركة. عيدكم مبارك!"),
    # Birthday
    ("Birthday card", "Tarjeta de cumpleaños", "بطاقة عيد ميلاد"), ("Party invitation", "Invitación a la fiesta", "دعوة لحفلة"),
    ("Name", "Nombre", "الاسم"), ("Age", "Edad", "العمر"), ("(optional)", "(opcional)", "(اختياري)"), ("Heading", "Título", "العنوان"),
    ("Line under the heading", "Línea bajo el título", "السطر تحت العنوان"), ("Start time", "Hora de inicio", "وقت البدء"), ("End time", "Hora de fin", "وقت الانتهاء"),
    ("Wishing you a year full of laughter, adventure and everything that makes you smile.",
     "Te deseo un año lleno de risas, aventuras y todo lo que te hace sonreír.",
     "أتمنى لك عامًا مليئًا بالضحك والمغامرات وكل ما يرسم الابتسامة على وجهك."),
    ("Happy Birthday", "¡Feliz cumpleaños!", "عيد ميلاد سعيد"), ("You're invited", "¡Estás invitado!", "أنتم مدعوون"),
    ("{n} Birthday", "{n} cumpleaños", "عيد الميلاد الـ{n}"), ("on your {n}", "por tus {n} años", "بمناسبة عامك الـ{n}"), ("{n} years", "{n} años", "{n} عامًا"),
    ("at {t}", "a las {t}", "الساعة {t}"), ("Sophie", "Sofía", "نور"),
    # designs
    ("Gilded Arch", "Arco dorado", "القوس المذهّب"), ("Botanical Line", "Línea botánica", "رسم نباتي"), ("Deco Noir", "Deco Noir", "آرت ديكو الليلي"),
    ("Abstract Bloom", "Flor abstracta", "زهرة تجريدية"), ("Vintage Parchment", "Pergamino antiguo", "الرقّ العتيق"),
    ("Monogram Wreath", "Corona con monograma", "إكليل الحروف الأولى"), ("Watercolour Wash", "Acuarela", "ألوان مائية"), ("Royal Velvet", "Terciopelo real", "المخمل الملكي"),
    ("Mihrab Arch", "Arco del mihrab", "قوس المحراب"), ("Emerald Girih", "Girih esmeralda", "النقش الهندسي الزمردي"),
    ("Mughal Jharokha", "Jharokha mogol", "الشرفة المغولية"), ("Crescent Night", "Noche de luna creciente", "ليلة الهلال"),
    ("Mehndi Mandala", "Mandala de mehndi", "ماندالا الحناء"), ("Pearl Calligraphy", "Caligrafía de perla", "الخط اللؤلؤي"),
    ("Arabesque Medallion", "Medallón arabesco", "ميدالية الأرابيسك"), ("Fanoos Lanterns", "Faroles de Ramadán", "فوانيس رمضان"),
    ("Mosque at Dusk", "Mezquita al atardecer", "مسجد عند الغروب"), ("Paper-cut Arches", "Arcos de papel recortado", "أقواس الورق المقصوص"),
    ("Star Rosette", "Roseta estrellada", "النجمة الزخرفية"), ("Moroccan Zellige", "Zellige marroquí", "الزليج المغربي"),
    ("Qamariya Window", "Vidriera qamariya", "نافذة القمرية"), ("Moon Phases", "Fases de la luna", "أطوار القمر"),
    ("Festive Bunting", "Banderines de fiesta", "رايات الاحتفال"), ("Confetti Pop", "Lluvia de confeti", "مطر القصاصات"),
    ("Balloon Bunch", "Ramo de globos", "باقة البالونات"), ("Neon Glow", "Brillo neón", "توهج النيون"), ("Memphis Pop", "Memphis pop", "ممفيس الملوّن"),
    ("Golden Milestone", "Aniversario dorado", "المناسبة الذهبية"), ("Starry Kids", "Estrellitas", "نجوم الصغار"),
    # animations and filters
    ("Gold shimmer", "Brillo dorado", "لمعان ذهبي"), ("Sparkles", "Destellos", "بريق"), ("Falling petals", "Pétalos", "بتلات متساقطة"),
    ("Confetti", "Confeti", "قصاصات ملونة"), ("Floating hearts", "Corazones", "قلوب طائرة"), ("Twinkling stars", "Estrellas", "نجوم متلألئة"),
    ("Soft bokeh", "Luces suaves", "أضواء ناعمة"), ("All", "Todos", "الكل"), ("Off", "Sin animación", "بدون حركة"),
    ("Modern", "Moderno", "عصري"), ("Art deco", "Art déco", "آرت ديكو"), ("Abstract", "Abstracto", "تجريدي"), ("Antique", "Antiguo", "عتيق"),
    ("Minimal", "Minimalista", "بسيط"), ("Royal", "Real", "ملكي"), ("Islamic", "Islámico", "إسلامي"), ("Shadi", "Shadi", "زفاف"),
    ("Lanterns", "Faroles", "فوانيس"), ("Mosque", "Mezquita", "مسجد"), ("Paper-cut", "Papel recortado", "ورق مقصوص"), ("Geometric", "Geométrico", "هندسي"),
    ("Moroccan", "Marroquí", "مغربي"), ("Stained glass", "Vidriera", "زجاج معشّق"), ("Family", "Familiar", "عائلي"), ("Fun", "Divertido", "مرح"),
    ("Luxury", "Lujo", "فاخر"), ("Kids", "Infantil", "للأطفال"),
    # colourways
    ("Ivory & gold", "Marfil y oro", "عاجي وذهبي"), ("Blush & rose gold", "Rosa empolvado y oro rosa", "وردي فاتح وذهبي وردي"),
    ("Sage & gold", "Salvia y oro", "أخضر مريمي وذهبي"), ("Sage", "Salvia", "أخضر مريمي"), ("Eucalyptus", "Eucalipto", "أوكالبتوس"),
    ("Terracotta", "Terracota", "تيراكوتا"), ("Black & gold", "Negro y oro", "أسود وذهبي"), ("Navy & gold", "Azul marino y oro", "كحلي وذهبي"),
    ("Emerald & gold", "Esmeralda y oro", "زمردي وذهبي"), ("Clay & blush", "Arcilla y rosa", "طيني ووردي"), ("Lilac & sand", "Lila y arena", "ليلكي ورملي"),
    ("Ocean & sand", "Océano y arena", "محيطي ورملي"), ("Parchment", "Pergamino", "رقّ عتيق"), ("Old rose", "Rosa viejo", "وردي عتيق"),
    ("Antique green", "Verde antiguo", "أخضر عتيق"), ("Pure white", "Blanco puro", "أبيض ناصع"), ("Champagne", "Champán", "لون الشامبين"),
    ("Dusty blue", "Azul empolvado", "أزرق هادئ"), ("Peony", "Peonía", "الفاوانيا"), ("Lavender", "Lavanda", "لافندر"), ("Sunset", "Atardecer", "الغروب"),
    ("Maroon & gold", "Granate y oro", "عنابي وذهبي"), ("Plum & gold", "Ciruela y oro", "برقوقي وذهبي"), ("Royal blue & gold", "Azul real y oro", "أزرق ملكي وذهبي"),
    ("Blush & gold", "Rosa y oro", "وردي وذهبي"), ("Mint & gold", "Menta y oro", "نعناعي وذهبي"), ("Emerald", "Esmeralda", "زمردي"),
    ("Midnight", "Medianoche", "منتصف الليل"), ("Teal", "Verde azulado", "أزرق مخضر"), ("Crimson & gold", "Carmesí y oro", "قرمزي وذهبي"),
    ("Rani pink & gold", "Fucsia y oro", "فوشي وذهبي"), ("Marigold & maroon", "Caléndula y granate", "برتقالي وعنابي"), ("Midnight blue", "Azul medianoche", "أزرق ليلي"),
    ("Deep purple", "Púrpura intenso", "بنفسجي داكن"), ("Night teal", "Verde azulado nocturno", "أزرق مخضر ليلي"),
    ("Henna green & marigold", "Verde henna y caléndula", "أخضر الحناء والبرتقالي"), ("Saffron & pink", "Azafrán y rosa", "زعفراني ووردي"),
    ("Teal & gold", "Verde azulado y oro", "أزرق مخضر وذهبي"), ("Pearl & gold", "Perla y oro", "لؤلؤي وذهبي"), ("Sand & bronze", "Arena y bronce", "رملي وبرونزي"),
    ("Pearl & emerald", "Perla y esmeralda", "لؤلؤي وزمردي"), ("Turquoise & gold", "Turquesa y oro", "فيروزي وذهبي"), ("Cream & navy", "Crema y azul marino", "كريمي وكحلي"),
    ("Rose & gold", "Rosa palo y oro", "زهري وذهبي"), ("Midnight teal", "Verde azulado medianoche", "أزرق مخضر داكن"), ("Royal navy", "Azul marino real", "كحلي ملكي"),
    ("Aubergine", "Berenjena", "باذنجاني"), ("Desert dawn", "Amanecer en el desierto", "فجر الصحراء"), ("Blue hour", "Hora azul", "الساعة الزرقاء"),
    ("Emerald layers", "Capas esmeralda", "طبقات زمردية"), ("Sapphire layers", "Capas zafiro", "طبقات ياقوتية"), ("Rose layers", "Capas rosa", "طبقات وردية"),
    ("Ivory & teal", "Marfil y verde azulado", "عاجي وأزرق مخضر"), ("Fez blue", "Azul de Fez", "أزرق فاسي"), ("Marrakech", "Marrakech", "مراكش"),
    ("Sandstone", "Arenisca", "حجر رملي"), ("Night prayer", "Oración nocturna", "قيام الليل"), ("Pearl", "Perla", "لؤلؤي"),
    ("Midnight & silver", "Medianoche y plata", "ليلي وفضي"), ("Sweet mint", "Menta dulce", "نعناع منعش"), ("Candy pink", "Rosa caramelo", "وردي حلوى"),
    ("Sunny", "Soleado", "مشمس"), ("Party", "Fiesta", "حفلة"), ("Pastel", "Pastel", "باستيل"), ("Bold", "Intenso", "جريء"), ("Sky", "Cielo", "سماوي"),
    ("Rose gold", "Oro rosa", "ذهبي وردي"), ("Rainbow", "Arcoíris", "قوس قزح"), ("Pink & cyan", "Rosa y cian", "وردي وسماوي"),
    ("Purple & lime", "Morado y lima", "بنفسجي وليموني"), ("Orange & blue", "Naranja y azul", "برتقالي وأزرق"), ("Classic", "Clásico", "كلاسيكي"),
    ("Candy", "Caramelo", "حلوى"), ("Retro", "Retro", "ريترو"), ("Bubblegum", "Chicle", "علكة وردية"), ("Ocean", "Océano", "محيط"), ("Jungle", "Selva", "غابة"),
    ("Ivory gold", "Oro marfil", "ذهبي عاجي"), ("Blush rose", "Rosa empolvado", "وردي ناعم"), ("Sage garden", "Jardín de salvia", "حديقة المريمية"),
    ("Sky blue", "Azul cielo", "أزرق سماوي"), ("Peach", "Melocotón", "خوخي"), ("Mint", "Menta", "نعناعي"), ("Lemon", "Limón", "ليموني"),
    ("Midnight gold", "Oro medianoche", "ذهبي ليلي"), ("Emerald gold", "Oro esmeralda", "ذهبي زمردي"), ("Burgundy gold", "Oro burdeos", "ذهبي عنابي"),
    ("Royal plum", "Ciruela real", "برقوقي ملكي"), ("Charcoal rose", "Carbón y rosa", "فحمي ووردي"), ("Ocean teal", "Verde océano", "أزرق محيطي"),
    ("Black & silver", "Negro y plata", "أسود وفضي"),
    # premium and seasonal collection (24 Dec)
    ("Watercolour", "Acuarela", "ألوان مائية"), ("Foil", "Pan de oro", "رقائق ذهبية"), ("Peony Garden", "Jardín de peonías", "حديقة الفاوانيا"),
    ("Blush peony", "Peonía rosa", "فاوانيا وردية"), ("Coral & ivory", "Coral y marfil", "مرجاني وعاجي"), ("Burgundy & blush", "Burdeos y rosa", "عنابي ووردي"),
    ("Hydrangea Bouquet", "Ramo de hortensias", "باقة الكوبية"), ("Blue hydrangea", "Hortensia azul", "كوبية زرقاء"), ("Lilac", "Lila", "ليلكي"),
    ("Blush & white", "Rosa y blanco", "وردي وأبيض"), ("Gold Leaf Wreath", "Corona de hojas doradas", "إكليل الأوراق الذهبية"),
    ("Ivory & gold foil", "Marfil y pan de oro", "عاجي برقائق ذهبية"), ("Navy & gold foil", "Azul marino y pan de oro", "كحلي برقائق ذهبية"),
    ("Forest & gold foil", "Verde bosque y pan de oro", "أخضر داكن برقائق ذهبية"), ("Marble & Gold", "Mármol y oro", "رخام وذهب"),
    ("Carrara & gold", "Carrara y oro", "رخام كرارا وذهبي"), ("Nero & gold", "Mármol negro y oro", "رخام أسود وذهبي"), ("Rose marble", "Mármol rosa", "رخام وردي"),
    ("Pressed Wildflowers", "Flores silvestres prensadas", "زهور برية مجففة"), ("Wildflower", "Flores silvestres", "زهور برية"),
    ("Lavender field", "Campo de lavanda", "حقل لافندر"), ("Autumn", "Otoño", "خريفي"), ("Midnight Foil Florals", "Flores doradas de medianoche", "زهور ذهبية ليلية"),
    ("Midnight & gold", "Medianoche y oro", "ليلي وذهبي"), ("Black & rose gold", "Negro y oro rosa", "أسود وذهبي وردي"),
    ("Gold Glitter", "Purpurina dorada", "بريق ذهبي"), ("Gold glitter", "Purpurina dorada", "بريق ذهبي"), ("Rose gold glitter", "Purpurina oro rosa", "بريق ذهبي وردي"),
    ("Silver glitter", "Purpurina plateada", "بريق فضي"), ("Watercolour Lanterns", "Faroles en acuarela", "فوانيس بالألوان المائية"),
    ("Indigo night", "Noche índigo", "ليل نيلي"), ("Teal dusk", "Crepúsculo turquesa", "غسق فيروزي"), ("Plum twilight", "Atardecer ciruela", "شفق برقوقي"),
    ("Watercolour Mosque", "Mezquita en acuarela", "مسجد بالألوان المائية"), ("Desert gold", "Oro del desierto", "ذهب الصحراء"), ("Rose dusk", "Atardecer rosa", "غروب وردي"),
    ("Sea blue", "Azul mar", "أزرق بحري"), ("Silk Ribbon", "Lazo de seda", "شريطة حرير"), ("Blush satin", "Satén rosa", "ساتان وردي"),
    ("Champagne satin", "Satén champán", "ساتان شامبين"), ("Navy satin", "Satén azul marino", "ساتان كحلي"),
    ("Winter Wreath", "Corona de invierno", "إكليل الشتاء"), ("Ivory & red", "Marfil y rojo", "عاجي وأحمر"), ("Snow white", "Blanco nieve", "أبيض ثلجي"),
    ("Kraft paper", "Papel kraft", "ورق كرافت"), ("Snowy Village", "Pueblo nevado", "قرية مثلجة"), ("Midnight blue", "Azul medianoche", "أزرق ليلي"),
    ("Dusk violet", "Violeta crepuscular", "بنفسجي الغسق"), ("Winter teal", "Turquesa invernal", "فيروزي شتوي"), ("Gold Baubles", "Bolas doradas", "كرات ذهبية"),
    ("Pine green", "Verde pino", "أخضر صنوبري"), ("Burgundy", "Burdeos", "عنابي"), ("Midnight silver", "Plata medianoche", "فضي ليلي"),
    ("Golden Tree", "Árbol dorado", "شجرة ذهبية"), ("Ivory & gold", "Marfil y oro", "عاجي وذهبي"), ("Navy & gold", "Azul marino y oro", "كحلي وذهبي"),
    ("Green & gold", "Verde y oro", "أخضر وذهبي"), ("Midnight Fireworks", "Fuegos artificiales", "ألعاب نارية ليلية"), ("Midnight", "Medianoche", "منتصف الليل"),
    ("Black & gold", "Negro y oro", "أسود وذهبي"), ("Deep purple", "Púrpura intenso", "بنفسجي داكن"), ("Star of the East", "Estrella de Oriente", "نجمة الشرق"),
    ("Night blue", "Azul noche", "أزرق ليلي"), ("Desert sand", "Arena del desierto", "رمال الصحراء"), ("Royal purple", "Púrpura real", "بنفسجي ملكي"),
    ("Falling snow", "Nieve", "ثلج متساقط"), ("Fireworks", "Fuegos artificiales", "ألعاب نارية"),
    ("Watercolour Hearts", "Corazones en acuarela", "قلوب بالألوان المائية"), ("Rose red", "Rojo rosa", "أحمر وردي"), ("Blush pink", "Rosa empolvado", "وردي ناعم"),
    ("Berry", "Frutos rojos", "توتي"), ("Tulip Bouquet", "Ramo de tulipanes", "باقة توليب"), ("Spring pink", "Rosa primavera", "وردي ربيعي"),
    ("Sunshine", "Sol", "مشمس"), ("Lilac & white", "Lila y blanco", "ليلكي وأبيض"), ("Heritage Tartan", "Tartán clásico", "قماش الترتان الكلاسيكي"),
    ("Navy tartan", "Tartán azul", "ترتان كحلي"), ("Forest tartan", "Tartán verde", "ترتان أخضر"), ("Red tartan", "Tartán rojo", "ترتان أحمر"),
    ("Painted Eggs", "Huevos pintados", "بيض ملون"), ("Pastel spring", "Primavera pastel", "ربيع باستيل"), ("Sky & lemon", "Cielo y limón", "سماوي وليموني"),
    ("Blossom", "Flor de cerezo", "أزهار الكرز"), ("White Lilies", "Lirios blancos", "زنابق بيضاء"), ("Soft sage", "Salvia suave", "أخضر مريمي هادئ"),
    ("Dove grey", "Gris paloma", "رمادي هادئ"), ("Lavender mist", "Lavanda suave", "لافندر هادئ"), ("Pastel Clouds", "Nubes pastel", "غيوم ناعمة"),
    ("Baby blue", "Azul bebé", "أزرق فاتح"), ("Baby pink", "Rosa bebé", "وردي فاتح"), ("Mint & lemon", "Menta y limón", "نعناعي وليموني"),
    ("Graduation Cap", "Birrete de graduación", "قبعة التخرج"), ("Burgundy & gold", "Burdeos y oro", "عنابي وذهبي"), ("Diya Lights", "Lámparas diya", "قناديل الديا"),
    ("Maroon", "Granate", "عنابي داكن"), ("Dove & Olive", "Paloma y olivo", "حمامة وغصن زيتون"), ("Sky blue & gold", "Azul cielo y oro", "سماوي وذهبي"),
    ("The Kaaba", "La Kaaba", "الكعبة المشرفة"), ("Dawn rose", "Rosa del alba", "وردي الفجر"), ("Pearl blue", "Azul perla", "أزرق لؤلؤي"),
    ("Arabic calligraphy", "Caligrafía árabe", "الخط العربي"),
    ("💌 Send as an animated e-card", "💌 Enviar como tarjeta animada", "💌 أرسلها بطاقة إلكترونية متحركة"),
    ("Your card arrives in an envelope with a wax seal. One tap opens it: the card slides out, the animation plays and gentle music starts. The card is stored inside the link itself, so nothing is uploaded; anyone with the link can open it.",
     "Tu tarjeta llega en un sobre con sello de lacre. Al tocarlo se abre: la tarjeta sale del sobre, empieza la animación y suena una música suave. La tarjeta va dentro del propio enlace, así que no se sube nada; cualquiera con el enlace puede abrirla.",
     "تصل بطاقتك في ظرف مختوم بالشمع. بلمسة واحدة يُفتح: تخرج البطاقة وتبدأ الحركة وموسيقى هادئة. البطاقة محفوظة داخل الرابط نفسه فلا يُرفع أي شيء، ويمكن لأي شخص لديه الرابط فتحها."),
    ("Name on the envelope", "Nombre en el sobre", "الاسم على الظرف"), ("e.g. Grandma", "p. ej. Abuela", "مثلًا: جدتي"),
    ("Envelope colour", "Color del sobre", "لون الظرف"), ("Play gentle music when it opens", "Música suave al abrirla", "تشغيل موسيقى هادئة عند الفتح"),
    ("💌 Send e-card link", "💌 Enviar enlace", "💌 إرسال رابط البطاقة"), ("Copy link", "Copiar enlace", "نسخ الرابط"), ("Preview", "Vista previa", "معاينة"),
    ("Start the 🎬 video with the envelope opening", "Empezar el 🎬 vídeo con el sobre abriéndose", "ابدأ 🎬 الفيديو بفتح الظرف"),
    ("Ivory", "Marfil", "عاجي"), ("Blush", "Rosa", "وردي"), ("Navy", "Azul marino", "كحلي"), ("Black", "Negro", "أسود"),
    ("For {name}", "Para {name}", "إلى {name}"), ("For you", "Para ti", "إليك"), ("♪ Music on", "♪ Música sí", "♪ الموسيقى تعمل"), ("♪ Music off", "♪ Música no", "♪ الموسيقى متوقفة"),
    ("Link copied. Paste it into WhatsApp, a text message or an email.", "Enlace copiado. Pégalo en WhatsApp, un mensaje o un correo.", "تم نسخ الرابط. الصقه في واتساب أو رسالة أو بريد إلكتروني."),
    ("Copy this link:", "Copia este enlace:", "انسخ هذا الرابط:"), ("You've got a card!", "¡Tienes una tarjeta!", "وصلتك بطاقة!"), ("Open your card 💌", "Abre tu tarjeta 💌", "افتح بطاقتك 💌"),
    ("Animated video downloaded ({w} × {h}, {n} seconds).", "Vídeo animado descargado ({w} × {h}, {n} segundos).", "تم تنزيل الفيديو المتحرك ({w} × {h}، {n} ثانية)."),
    ("Recording your animated card. Keep this tab open for {n} seconds.", "Grabando tu tarjeta animada. Mantén esta pestaña abierta {n} segundos.", "جارٍ تسجيل بطاقتك المتحركة. أبقِ هذه الصفحة مفتوحة {n} ثانية."),
    # messages
    ("Pro feature", "Función Pro", "ميزة Pro"), ("Downloaded in 4K ({w} × {h} px).", "Descargada en 4K ({w} × {h} px).", "تم التنزيل بدقة 4K ({w} × {h} بكسل)."),
    ("Sharing isn't supported in this browser, so the image was downloaded instead.", "Este navegador no permite compartir, así que la imagen se ha descargado.",
     "هذا المتصفح لا يدعم المشاركة، لذلك تم تنزيل الصورة بدلًا من ذلك."),
    ("Print-ready PDF downloaded. Print at 100% (actual size).", "PDF listo para imprimir descargado. Imprímelo al 100 % (tamaño real).",
     "تم تنزيل ملف PDF جاهز للطباعة. اطبعه بنسبة 100% (الحجم الفعلي)."),
    ("Sorry, the PDF couldn't be made.", "Lo sentimos, no se pudo crear el PDF.", "عذرًا، تعذّر إنشاء ملف PDF."),
    ("Animated video downloaded ({w} × {h}, 8 seconds).", "Vídeo animado descargado ({w} × {h}, 8 segundos).", "تم تنزيل الفيديو المتحرك ({w} × {h}، 8 ثوانٍ)."),
    ("Recording… {n}s", "Grabando… {n} s", "جارٍ التسجيل… {n} ث"),
    ("Recording your animated card. Keep this tab open for 8 seconds.", "Grabando tu tarjeta animada. Mantén esta pestaña abierta 8 segundos.",
     "جارٍ تسجيل بطاقتك المتحركة. أبقِ هذه الصفحة مفتوحة 8 ثوانٍ."),
]
for _en, _es, _ar in _P14:
    for _l, _t in (("es", _es), ("ar", _ar)):
        _u = L10N[_l]["ui"]
        if _en not in _u:
            _u[_en] = _t

# Default texts in the form fields, so the first preview is already in the page's language.
_F14 = {
    "es": [("Together with their families", "Junto con sus familias"), ("Amelia Rose", "Lucía María"), ("James Edward", "Javier Andrés"),
           ("request the pleasure of your company at their wedding", "tienen el placer de invitarte a su boda"), ("The Orangery", "Finca El Olivar"),
           ("Kensington Gardens, London W8", "Camino de la Sierra, Sevilla"), ("Reception and dinner to follow", "Después, cóctel y cena"),
           ("RSVP by 1 May · 07700 900123", "Confirmar antes del 1 de mayo · 600 123 456"),
           ("With the blessings of Allah, we request the honour of your presence at the", "Con la bendición de Alá, tenemos el honor de invitarte a la"),
           ("Ayesha Khan", "Aisha Khan"), ("daughter of Mr &amp; Mrs Tariq Khan", "hija del Sr. y la Sra. Khan"), ("son of Mr &amp; Mrs Imran Malik", "hijo del Sr. y la Sra. Malik"),
           ("Grand Banqueting Hall", "Salón Al-Ándalus"), ("Leeds Road, Bradford BD1", "Calle Mayor 10, Madrid"),
           ("Dinner will be served after the Nikah", "Tras el Nikah se servirá la cena"), ("RSVP Mr Tariq Khan · 07700 900456", "Confirmar a Tariq Khan · 600 456 789"),
           ("Ramadan Mubarak", "Ramadán Mubarak"), ("Ramadan 1448 · 2027", "Ramadán 1448 · 2027"), ("Eid Mubarak", "¡Eid Mubarak!"),
           ("Dear Aunty Fatima &amp; family", "Querida tía Fátima y familia"), ("With love, Sara &amp; Yusuf", "Con cariño, Sara y Yusuf"),
           ("The Khan family", "La familia Khan"), ("warmly invites you to", "tiene el placer de invitarte a"), ("Iftar Dinner", "Cena de iftar"),
           ("Eid Dinner", "Comida de Eid"), ("Our home", "Nuestra casa"), ("24 Oak Avenue, Birmingham B12", "Calle del Olmo 24, Granada"),
           ("Iftar at sunset, followed by Maghrib prayer and dinner", "Iftar al atardecer, rezo del Magrib y cena"),
           ("Food, family and Eid gifts for the children", "Comida, familia y regalos de Eid para los niños"), ("RSVP to Sara · 07700 900321", "Confirmar a Sara · 600 900 321"),
           ("Sophie", "Sofía"), ("Happy Birthday", "¡Feliz cumpleaños!"), ("With love, Mum &amp; Dad", "Con cariño, mamá y papá"),
           ("You're invited", "¡Estás invitado!"), ("Join us to celebrate", "Ven a celebrarlo con nosotros"), ("The Garden Rooms", "Salón Los Jardines"),
           ("12 High Street, Manchester M1", "Calle Mayor 12, Valencia"), ("Drinks, dinner and dancing", "Bebidas, cena y baile"),
           ("RSVP to Tom · 07700 900789", "Confirmar a Tomás · 600 789 123")],
    "ar": [("Together with their families", "بمباركة عائلتيهما"), ("Amelia Rose", "ليلى"), ("James Edward", "كريم"),
           ("request the pleasure of your company at their wedding", "يتشرفان بدعوتكم لحضور حفل زفافهما"), ("The Orangery", "قاعة الياسمين"),
           ("Kensington Gardens, London W8", "طريق الملك فهد، الرياض"), ("Reception and dinner to follow", "يليه حفل العشاء"),
           ("RSVP by 1 May · 07700 900123", "للتأكيد قبل 1 مايو · 0501234567"),
           ("With the blessings of Allah, we request the honour of your presence at the", "على بركة الله، نتشرف بدعوتكم لحضور"),
           ("Ayesha Khan", "عائشة"), ("daughter of Mr &amp; Mrs Tariq Khan", "كريمة السيد طارق خان"), ("Omar Malik", "عمر"),
           ("son of Mr &amp; Mrs Imran Malik", "نجل السيد عمران مالك"), ("Grand Banqueting Hall", "قاعة الفرسان"), ("Leeds Road, Bradford BD1", "طريق الملك عبدالعزيز، جدة"),
           ("Dinner will be served after the Nikah", "يُقدَّم العشاء بعد عقد القران"), ("RSVP Mr Tariq Khan · 07700 900456", "للتأكيد: طارق · 0507654321"),
           ("Ramadan Mubarak", "مبارك عليكم الشهر"), ("Ramadan 1448 · 2027", "رمضان 1448 هـ · 2027"), ("Eid Mubarak", "كل عام وأنتم بخير"),
           ("Eid al-Fitr 1448 · 2027", "عيد الفطر 1448 هـ · 2027"),
           ("Dear Aunty Fatima &amp; family", "إلى خالتي فاطمة وعائلتها الكريمة"), ("With love, Sara &amp; Yusuf", "مع خالص المحبة، سارة ويوسف"),
           ("The Khan family", "عائلة خان"), ("warmly invites you to", "تتشرف بدعوتكم إلى"), ("Iftar Dinner", "مائدة إفطار"), ("Eid Dinner", "غداء العيد"),
           ("Our home", "منزلنا"), ("24 Oak Avenue, Birmingham B12", "حي النخيل، دبي"),
           ("Iftar at sunset, followed by Maghrib prayer and dinner", "الإفطار عند أذان المغرب ثم الصلاة والعشاء"),
           ("Food, family and Eid gifts for the children", "طعام ولمّة عائلة وعيديات للأطفال"), ("RSVP to Sara · 07700 900321", "للتأكيد: سارة · 0509003210"),
           ("Sophie", "نور"), ("Happy Birthday", "عيد ميلاد سعيد"), ("With love, Mum &amp; Dad", "مع حبنا، ماما وبابا"),
           ("You're invited", "أنتم مدعوون"), ("Join us to celebrate", "شاركونا الاحتفال"), ("The Garden Rooms", "قاعة الحدائق"),
           ("12 High Street, Manchester M1", "شارع التحلية، جدة"), ("Drinks, dinner and dancing", "مشروبات وعشاء وأجواء مرحة"),
           ("RSVP to Tom · 07700 900789", "للتأكيد: تامر · 0507890123")],
}
for _l, _pairs in _F14.items():
    for _a, _b in _pairs:
        L10N[_l]["frag"].append((f'value="{_a}"', f'value="{_b}"'))
L10N["ar"]["frag"].append(('value="Eid al-Fitr 1448 · 2027"', 'value="عيد الفطر 1448 هـ · 2027"'))
# the Eid page's Arabic calligraphy already says عيد مبارك, so its greeting line says something else

_D27 = ("Ramadán 1448 empezará previsiblemente hacia el <strong>lunes 8 de febrero de 2027</strong> y Eid al-Fitr caerá el <strong>9 o 10 de marzo de 2027</strong>, "
        "según el avistamiento de la luna.")
_D27A = "يُتوقع أن يبدأ رمضان 1448 هـ نحو <strong>الاثنين 8 فبراير 2027</strong>، وأن يكون عيد الفطر <strong>9 أو 10 مارس 2027</strong>، بحسب رؤية الهلال."
_PRO_ES = "¿Es gratis? Sí. Todos los diseños se descargan gratis en 4K y en vídeo. Pro añade tus propios colores y fuentes, una foto, un PDF para imprimir y quita la línea de crédito."
_PRO_AR = "نعم. كل التصاميم مجانية بدقة 4K وكفيديو. وتضيف Pro ألوانك وخطوطك الخاصة وصورة وملف PDF للطباعة دون سطر الإشارة."

L10N["es"]["pages"].update({
    "wedding-invitation-maker": _pg("Invitaciones de boda", "Crea invitaciones de boda elegantes y descárgalas gratis en 4K o en vídeo.",
        "Invitaciones de boda gratis – Crear y descargar en 4K | etoolbox", "Crear invitaciones de boda",
        "Diseña tu invitación de boda online y gratis: modernas, art déco, botánicas, antiguas o de lujo. Escribe vuestros nombres, la fecha y el lugar, y descárgala en 4K, en JPG para WhatsApp o como vídeo animado.",
        "<h2>Cómo crear tu invitación</h2><ol><li>Elige un diseño y una combinación de colores.</li><li>Escribe los nombres, la fecha, la hora, el lugar y la confirmación de asistencia.</li>"
        "<li>Descárgala en 4K para imprimir, en formato cuadrado o de historia para WhatsApp e Instagram, o como vídeo de 8 segundos.</li></ol>"
        "<h2>Diseños</h2><p><strong>Arco dorado</strong>, <strong>Línea botánica</strong>, <strong>Deco Noir</strong>, <strong>Flor abstracta</strong>, <strong>Pergamino antiguo</strong>, "
        "<strong>Corona con monograma</strong>, <strong>Acuarela</strong> y <strong>Terciopelo real</strong>, cada uno con varias paletas y 16 temas de color extra.</p>"
        "<h2>Imprimir en casa o en imprenta</h2><p>Las descargas tienen 3840 px de alto: suficiente para imprimir a 5 × 7 pulgadas o A5 con nitidez. Para imprenta, Pro añade un PDF a tamaño real.</p>"
        "<p>Todo se hace en tu navegador: tus nombres y datos no se suben a ningún servidor.</p>",
        [("¿Puedo enviarla por WhatsApp?", "Sí. Elige el tamaño cuadrado o de historia y pulsa Compartir en el móvil, o descarga el vídeo animado."),
         ("¿Qué escribir en una invitación de boda?", "Lo habitual: una frase de apertura, los nombres de los novios, la fecha y la hora, el lugar con dirección y cómo confirmar asistencia. Puedes añadir una línea sobre el banquete."),
         ("¿Es gratis?", _PRO_ES.replace("¿Es gratis? ", ""))]),
    "nikah-card-maker": _pg("Invitaciones de Nikah", "Invitaciones de Nikah, Shadi y Walima con diseños islámicos y fecha de la Hégira.",
        "Invitaciones de Nikah y boda musulmana gratis | etoolbox", "Crear invitaciones de Nikah",
        "Crea invitaciones de Nikah, Shadi, Walima o Mehndi con diseños islámicos: arcos de mihrab, estrellas geométricas, jharokha mogol y luna creciente. Con Bismillah en árabe y la fecha de la Hégira, gratis en 4K o en vídeo.",
        "<h2>Para cada celebración</h2><p>Elige el evento (Nikah, Shadi, Walima, Mehndi, Barat, Rukhsati o compromiso) o escribe el tuyo. Puedes mostrar el Bismillah en árabe "
        "y la fecha islámica junto a la fecha normal.</p><h2>Diseños islámicos</h2><p><strong>Arco del mihrab</strong>, <strong>Girih esmeralda</strong>, <strong>Jharokha mogol</strong>, "
        "<strong>Noche de luna creciente</strong>, <strong>Mandala de mehndi</strong>, <strong>Caligrafía de perla</strong>, <strong>Medallón arabesco</strong> y más, con animaciones como brillo dorado o pétalos.</p>"
        "<p>Si escribes los nombres en árabe, la tarjeta cambia sola a una caligrafía árabe de derecha a izquierda.</p>",
        [("¿Puedo poner la fecha islámica?", "Sí. Marca «Mostrar también la fecha islámica» y aparecerá la fecha de la Hégira calculada con el calendario Umm al-Qura. Puede variar un día según el avistamiento de la luna."),
         ("¿Puedo escribir en árabe?", "Sí. Cualquier línea escrita en árabe usa automáticamente una fuente árabe."), ("¿Es gratis?", _PRO_ES.replace("¿Es gratis? ", ""))]),
    "ramadan-card-maker": _pg("Tarjetas de Ramadán", "Tarjetas de Ramadán Mubarak e invitaciones al iftar con caligrafía árabe.",
        "Tarjetas de Ramadán Mubarak e invitaciones al iftar gratis | etoolbox", "Tarjetas de Ramadán",
        "Crea una tarjeta de Ramadán Mubarak o Ramadán Kareem, o una invitación al iftar, gratis. Faroles, mezquitas, papel recortado, rosetas y vidrieras con caligrafía árabe. Descárgala en 4K o como vídeo para WhatsApp.",
        f"<h2>Ramadán 2027</h2><p>{_D27} Envía tus felicitaciones en los últimos días de Shaabán y las invitaciones al iftar con una o dos semanas de antelación.</p>"
        "<h2>Tarjeta o invitación</h2><ul><li><strong>Tarjeta de felicitación:</strong> caligrafía árabe (رمضان كريم o رمضان مبارك), tu saludo, el año, un mensaje y tu firma.</li>"
        "<li><strong>Invitación al iftar:</strong> tu familia, la fecha (también en calendario de la Hégira), la hora, el lugar y cómo confirmar.</li></ul>"
        "<h2>Diseños</h2><p><strong>Faroles de Ramadán</strong>, <strong>Mezquita al atardecer</strong>, <strong>Arcos de papel recortado</strong>, <strong>Roseta estrellada</strong>, "
        "<strong>Zellige marroquí</strong>, <strong>Vidriera qamariya</strong>, <strong>Fases de la luna</strong> y más. Añade estrellas que titilan o brillo dorado y descarga un vídeo de 8 segundos.</p>",
        [("¿Qué diferencia hay entre Ramadán Kareem y Ramadán Mubarak?", "Las dos son felicitaciones habituales: Ramadán Mubarak significa «Ramadán bendito» y Ramadán Kareem «Ramadán generoso»."),
         ("¿Puedo hacer una invitación al iftar?", "Sí. Elige «Invitación al iftar» y añade la fecha, la hora, el lugar y la confirmación."), ("¿Es gratis?", _PRO_ES.replace("¿Es gratis? ", ""))]),
    "eid-card-maker": _pg("Tarjetas de Eid Mubarak", "Tarjetas de Eid Mubarak e invitaciones para Eid al-Fitr y Eid al-Adha.",
        "Tarjetas de Eid Mubarak gratis – Eid al-Fitr y Eid al-Adha | etoolbox", "Tarjetas de Eid Mubarak",
        "Crea una bonita tarjeta de Eid Mubarak o una invitación para la fiesta de Eid, gratis, para Eid al-Fitr o Eid al-Adha. Caligrafía árabe, faroles, mezquitas, zellige y papel recortado. Descárgala en 4K o como vídeo animado.",
        "<h2>Fechas de Eid 2027</h2><p><strong>Eid al-Fitr 1448</strong> se espera el <strong>9 o 10 de marzo de 2027</strong> y <strong>Eid al-Adha</strong> el <strong>16 o 17 de mayo de 2027</strong>, "
        "según el avistamiento de la luna. Para Eid al-Adha, cambia la línea del año.</p><h2>Qué escribir en una tarjeta de Eid</h2><ul>"
        "<li><strong>Eid Mubarak</strong> (عيد مبارك): «Eid bendito», la felicitación más común.</li><li><strong>Taqabbal Allahu minna wa minkum</strong> (تقبل الله منا ومنكم): «que Alá lo acepte de nosotros y de vosotros».</li>"
        "<li><strong>Kul ‘am wa antum bi-jair</strong> (كل عام وأنتم بخير): «que estéis bien cada año».</li></ul>"
        "<h2>Invitaciones</h2><p>Cambia a <strong>Invitación a la fiesta de Eid</strong> para invitar a una comida familiar o a una fiesta para los niños.</p>",
        [("¿Sirve para Eid al-Adha?", "Sí. Usa los mismos diseños y cambia la línea del año o el saludo a Eid al-Adha."),
         ("¿Puedo enviar una tarjeta animada?", "Sí. Elige una animación y pulsa Vídeo para descargar un clip de 8 segundos para WhatsApp, Instagram o TikTok."), ("¿Es gratis?", _PRO_ES.replace("¿Es gratis? ", ""))]),
    "birthday-card-maker": _pg("Tarjetas de cumpleaños", "Tarjetas de cumpleaños e invitaciones a fiestas, gratis en 4K o en vídeo.",
        "Tarjetas de cumpleaños e invitaciones gratis | etoolbox", "Crear tarjetas de cumpleaños",
        "Crea una tarjeta de cumpleaños o una invitación a una fiesta en un minuto: confeti, globos, neón, Memphis, aniversario dorado y diseños infantiles. Añade el nombre y la edad y descárgala en 4K o como vídeo animado.",
        "<h2>Tarjeta o invitación</h2><ul><li><strong>Tarjeta de cumpleaños:</strong> nombre, edad, título, mensaje y firma.</li>"
        "<li><strong>Invitación:</strong> título, fecha, hora de inicio y fin, lugar y confirmación.</li></ul>"
        "<h2>Diseños</h2><p><strong>Lluvia de confeti</strong>, <strong>Ramo de globos</strong>, <strong>Brillo neón</strong>, <strong>Memphis pop</strong>, <strong>Aniversario dorado</strong> "
        "para los 30, 40, 50 o 60, y <strong>Estrellitas</strong> para los más pequeños. Añade confeti o corazones animados y descarga el vídeo.</p>",
        [("¿Puedo poner la edad en grande?", "Sí. Los diseños como Aniversario dorado y Brillo neón muestran la edad en grande."),
         ("¿Puedo enviarla por WhatsApp?", "Sí. Pulsa Compartir en el móvil o descarga el vídeo animado."), ("¿Es gratis?", _PRO_ES.replace("¿Es gratis? ", ""))]),
})

L10N["ar"]["pages"].update({
    "wedding-invitation-maker": _pg("دعوات الزفاف", "صمّم بطاقة دعوة زفاف أنيقة ونزّلها مجانًا بدقة 4K أو كفيديو.",
        "صانع دعوات الزفاف مجانًا – تنزيل بدقة 4K | etoolbox", "تصميم بطاقات دعوة الزفاف",
        "صمّم بطاقة دعوة زفافك مجانًا: تصاميم عصرية وآرت ديكو ونباتية وعتيقة وفاخرة. اكتب الأسماء والتاريخ والمكان، ونزّلها بدقة 4K للطباعة أو بصيغة JPG لواتساب أو كفيديو متحرك.",
        "<h2>كيف تصمم دعوتك</h2><ol><li>اختر التصميم ومجموعة الألوان.</li><li>اكتب الأسماء والتاريخ والوقت والمكان وطريقة تأكيد الحضور.</li>"
        "<li>نزّلها بدقة 4K للطباعة، أو بمقاس مربع أو قصة لواتساب وإنستغرام، أو كفيديو مدته 8 ثوانٍ.</li></ol>"
        "<h2>بالعربية تلقائيًا</h2><p>اكتب أي سطر بالعربية وستتحول البطاقة تلقائيًا إلى خط عربي جميل يُكتب من اليمين إلى اليسار، مع التاريخ بالعربية.</p>"
        "<h2>التصاميم</h2><p><strong>القوس المذهّب</strong> و<strong>رسم نباتي</strong> و<strong>آرت ديكو الليلي</strong> و<strong>زهرة تجريدية</strong> و<strong>الرقّ العتيق</strong> "
        "و<strong>إكليل الحروف الأولى</strong> و<strong>ألوان مائية</strong> و<strong>المخمل الملكي</strong>، ولكل منها عدة ألوان و16 لونًا إضافيًا.</p>"
        "<p>كل شيء يتم في متصفحك، ولا تُرفع أسماؤكم أو بياناتكم إلى أي خادم.</p>",
        [("هل يمكنني إرسالها عبر واتساب؟", "نعم. اختر المقاس المربع أو مقاس القصة واضغط مشاركة على الجوال، أو نزّل الفيديو المتحرك."),
         ("ماذا أكتب في دعوة الزفاف؟", "عادةً: عبارة افتتاحية، واسما العروسين، والتاريخ والوقت، والمكان مع العنوان، وطريقة تأكيد الحضور."), ("هل هي مجانية؟", _PRO_AR)]),
    "nikah-card-maker": _pg("بطاقات عقد القران", "دعوات عقد قران وزفاف ووليمة بتصاميم إسلامية مع البسملة والتاريخ الهجري.",
        "بطاقات دعوة عقد القران والزفاف الإسلامي مجانًا | etoolbox", "تصميم بطاقات دعوة عقد القران",
        "صمّم دعوة لعقد القران أو الزفاف أو الوليمة أو ليلة الحناء بتصاميم إسلامية: قوس المحراب والنقوش الهندسية والشرفة المغولية والهلال. مع البسملة والتاريخ الهجري، مجانًا بدقة 4K أو كفيديو.",
        "<h2>لكل مناسبة</h2><p>اختر المناسبة (عقد القران، الزفاف، الوليمة، ليلة الحناء، الخطوبة...) أو اكتب اسم مناسبتك. ويمكنك إظهار البسملة والتاريخ الهجري بجانب التاريخ الميلادي.</p>"
        "<h2>تصاميم إسلامية</h2><p><strong>قوس المحراب</strong> و<strong>النقش الهندسي الزمردي</strong> و<strong>الشرفة المغولية</strong> و<strong>ليلة الهلال</strong> و<strong>الخط اللؤلؤي</strong> "
        "و<strong>ميدالية الأرابيسك</strong> وغيرها، مع حركات مثل اللمعان الذهبي والبتلات المتساقطة.</p>"
        "<p>عندما تكتب الأسماء بالعربية تُستخدم خطوط عربية مثل الرقعة والنسخ تلقائيًا.</p>",
        [("هل يظهر التاريخ الهجري؟", "نعم. فعّل «إظهار التاريخ الهجري أيضًا» ليظهر التاريخ بتقويم أم القرى، وقد يختلف بيوم واحد حسب رؤية الهلال."),
         ("هل يمكن إضافة البسملة؟", "نعم، البسملة مفعّلة افتراضيًا في أعلى البطاقة ويمكنك إخفاؤها."), ("هل هي مجانية؟", _PRO_AR)]),
    "ramadan-card-maker": _pg("بطاقات تهنئة رمضان", "بطاقات رمضان كريم ودعوات إفطار بخط عربي جميل.",
        "بطاقات تهنئة رمضان كريم ودعوات إفطار مجانًا | etoolbox", "بطاقات تهنئة رمضان",
        "صمّم بطاقة تهنئة برمضان كريم أو دعوة إفطار مجانًا: فوانيس ومساجد وأقواس ورق مقصوص وزليج ونوافذ قمرية بالخط العربي. نزّلها بدقة 4K أو كفيديو متحرك لحالة واتساب.",
        f"<h2>رمضان 2027</h2><p>{_D27A} أرسل تهانيك في آخر أيام شعبان، ودعوات الإفطار قبل أسبوع أو أسبوعين.</p>"
        "<h2>بطاقة تهنئة أو دعوة إفطار</h2><ul><li><strong>بطاقة تهنئة:</strong> عبارة بالخط العربي (رمضان كريم أو رمضان مبارك)، وتهنئتك، والسنة، ورسالة، واسمك.</li>"
        "<li><strong>دعوة إفطار:</strong> اسم العائلة، والتاريخ الميلادي والهجري، والوقت، والمكان، وطريقة التأكيد.</li></ul>"
        "<h2>التصاميم</h2><p><strong>فوانيس رمضان</strong> و<strong>مسجد عند الغروب</strong> و<strong>أقواس الورق المقصوص</strong> و<strong>النجمة الزخرفية</strong> و<strong>الزليج المغربي</strong> "
        "و<strong>نافذة القمرية</strong> و<strong>أطوار القمر</strong> وغيرها، مع نجوم متلألئة أو لمعان ذهبي.</p>",
        [("ما الفرق بين رمضان كريم ورمضان مبارك؟", "كلتاهما تهنئة شائعة؛ فاختر ما اعتدتم عليه، ويمكنك أيضًا اختيار «كل عام وأنتم بخير»."),
         ("هل يمكنني تصميم دعوة إفطار؟", "نعم. اختر «دعوة إفطار» ثم أضف التاريخ والوقت والمكان وطريقة التأكيد."), ("هل هي مجانية؟", _PRO_AR)]),
    "eid-card-maker": _pg("بطاقات عيد مبارك", "بطاقات تهنئة بالعيد ودعوات لعيد الفطر وعيد الأضحى.",
        "بطاقات تهنئة عيد مبارك مجانًا – عيد الفطر وعيد الأضحى | etoolbox", "بطاقات تهنئة عيد مبارك",
        "صمّم بطاقة تهنئة بالعيد أو دعوة لحفلة العيد مجانًا، لعيد الفطر أو عيد الأضحى: خط عربي وفوانيس ومساجد وزليج وورق مقصوص. نزّلها بدقة 4K أو كفيديو متحرك.",
        "<h2>موعد العيد 2027</h2><p>يُتوقع أن يكون <strong>عيد الفطر 1448 هـ</strong> يوم <strong>9 أو 10 مارس 2027</strong>، و<strong>عيد الأضحى</strong> يوم <strong>16 أو 17 مايو 2027</strong>، بحسب رؤية الهلال. "
        "لعيد الأضحى غيّر سطر السنة.</p><h2>عبارات تهنئة بالعيد</h2><ul><li><strong>عيد مبارك</strong> و<strong>عيد سعيد</strong>.</li>"
        "<li><strong>تقبّل الله منا ومنكم</strong>.</li><li><strong>كل عام وأنتم بخير</strong>.</li><li>رسالة قصيرة، مثل: «أعاده الله عليكم باليمن والبركات».</li></ul>"
        "<h2>دعوات العيد</h2><p>اختر <strong>دعوة لحفلة العيد</strong> لدعوة الأهل والأصدقاء إلى غداء العيد أو حفلة للأطفال.</p>",
        [("هل تصلح لعيد الأضحى؟", "نعم. استخدم التصاميم نفسها وغيّر سطر السنة أو التهنئة إلى عيد الأضحى."),
         ("هل يمكن إرسال بطاقة متحركة؟", "نعم. اختر حركة مثل البريق أو البتلات واضغط فيديو لتنزيل مقطع مدته 8 ثوانٍ لواتساب أو إنستغرام أو تيك توك."), ("هل هي مجانية؟", _PRO_AR)]),
    "birthday-card-maker": _pg("بطاقات أعياد الميلاد", "بطاقات تهنئة بعيد الميلاد ودعوات حفلات مجانًا بدقة 4K أو فيديو.",
        "بطاقات ودعوات أعياد ميلاد مجانًا | etoolbox", "تصميم بطاقات أعياد الميلاد",
        "صمّم بطاقة عيد ميلاد أو دعوة لحفلة في دقيقة: قصاصات ملونة وبالونات ونيون وتصاميم للأطفال. أضف الاسم والعمر ونزّلها بدقة 4K أو كفيديو متحرك.",
        "<h2>بطاقة أو دعوة</h2><ul><li><strong>بطاقة عيد ميلاد:</strong> الاسم والعمر والعنوان والرسالة والتوقيع.</li>"
        "<li><strong>دعوة لحفلة:</strong> العنوان والتاريخ ووقت البدء والانتهاء والمكان وطريقة التأكيد.</li></ul>"
        "<h2>التصاميم</h2><p><strong>مطر القصاصات</strong> و<strong>باقة البالونات</strong> و<strong>توهج النيون</strong> و<strong>ممفيس الملوّن</strong> و<strong>المناسبة الذهبية</strong> "
        "للأعمار 30 و40 و50 و60، و<strong>نجوم الصغار</strong> للأطفال. والكتابة بالعربية تعمل تلقائيًا.</p>",
        [("هل يمكن إظهار العمر بخط كبير؟", "نعم. تصاميم مثل المناسبة الذهبية وتوهج النيون تُظهر العمر بخط كبير."),
         ("هل يمكنني إرسالها عبر واتساب؟", "نعم. اضغط مشاركة على الجوال أو نزّل الفيديو المتحرك."), ("هل هي مجانية؟", _PRO_AR)]),
})
