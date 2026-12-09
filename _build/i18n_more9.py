# Phase 5 translations, batch 3: WhatsApp QR code and menu QR code + table card (es + ar).

L10N["es"]["slugs"].update({"whatsapp-qr-code-generator": "codigo-qr-whatsapp", "menu-qr-code-generator": "codigo-qr-menu"})
L10N["ar"]["slugs"].update({s: s for s in ("whatsapp-qr-code-generator", "menu-qr-code-generator")})

_P9 = [
    ("WhatsApp number", "Número de WhatsApp", "رقم واتساب"),
    ("UK numbers starting with 0 are converted to +44 automatically. Include the country code for other countries.",
     "Los móviles españoles de 9 cifras se convierten a +34 automáticamente. Para otros países, incluye el prefijo.",
     "اكتب الرقم مع رمز الدولة، مثل ‎+966 للسعودية أو ‎+971 للإمارات أو ‎+20 لمصر."),
    ("Pre-filled message", "Mensaje ya escrito", "رسالة جاهزة"), ("(optional)", "(opcional)", "(اختياري)"),
    ("e.g. 07700 900123 or +44 7700 900123", "p. ej. 612 345 678 o +34 612 345 678", "مثلًا ‎+966 50 123 4567"),
    ("e.g. Hi! I'd like to place an order.", "p. ej. ¡Hola! Quiero hacer un pedido.", "مثلًا: مرحبًا، أريد تقديم طلب."),
    ("Enter a full phone number, e.g. 612 345 678 or +34 612 345 678.", "Escribe el número completo, p. ej. 612 345 678 o +34 612 345 678.", "Escribe el número completo, p. ej. 612 345 678 o +34 612 345 678."),
    ("Enter the number with the country code, e.g. +966 50 123 4567.", "Escribe el número con el prefijo del país, p. ej. +34 612 345 678.", "أدخل الرقم مع رمز الدولة، مثل ‎+966 50 123 4567."),
    ("512 px", "512 px", "512 بكسل"), ("1024 px", "1024 px", "1024 بكسل"),
    # Menu QR
    ("Link to your menu", "Enlace a tu carta", "رابط قائمة الطعام"), ("(website page, PDF link or ordering page)", "(página web, enlace a un PDF o página de pedidos)", "(صفحة الموقع أو رابط ملف PDF أو صفحة الطلبات)"),
    ("Business name", "Nombre del negocio", "اسم النشاط"), ("(shown on the table card)", "(aparece en la tarjeta de mesa)", "(يظهر على بطاقة الطاولة)"),
    ("Card heading", "Título de la tarjeta", "عنوان البطاقة"), ("Card colour", "Color de la tarjeta", "لون البطاقة"), ("Small print", "Texto pequeño", "نص صغير"),
    ("Download table card", "Descargar tarjeta de mesa", "تنزيل بطاقة الطاولة"), ("e.g. yourcafe.co.uk/menu", "p. ej. tucafeteria.es/carta", "مثلًا yourcafe.com/menu"),
    ("e.g. The Corner Café", "p. ej. Café La Esquina", "مثلًا مقهى الزاوية"), ("e.g. Free Wi-Fi: ask at the counter", "p. ej. Wi-Fi gratis: pregunta en la barra", "مثلًا: واي فاي مجاني، اسأل عند الكاشير"),
    ("Scan to view our menu", "Escanea para ver la carta", "امسح الرمز لعرض القائمة"), ("Our menu", "Nuestra carta", "قائمتنا"), ("Powered by", "Creado con", "بواسطة"),
    ("Enter the web address of your menu.", "Escribe la dirección web de tu carta.", "أدخل رابط قائمة الطعام."),
    ("That doesn't look like a web address (e.g. yourcafe.co.uk/menu).", "Eso no parece una dirección web (p. ej. tucafeteria.es/carta).", "لا يبدو هذا رابطًا صحيحًا (مثل yourcafe.com/menu)."),
]
for _en, _es, _ar in _P9:
    L10N["es"]["ui"][_en] = _es; L10N["ar"]["ui"][_en] = _ar
L10N["ar"]["ui"]["Enter a full phone number, e.g. 612 345 678 or +34 612 345 678."] = "أدخل رقم الهاتف كاملًا."

L10N["es"]["pages"].update({
    "whatsapp-qr-code-generator": _pg("Código QR de WhatsApp", "Tus clientes escanean y se abre un chat de WhatsApp contigo.",
        "Generador de código QR de WhatsApp gratis – Abre un chat al escanear | etoolbox", "Código QR de WhatsApp",
        "Tus clientes escanean el código y se abre un chat de WhatsApp con tu negocio, con un mensaje ya escrito si quieres. Ideal para pedidos, reservas y presupuestos. Gratis y sin caducidad.",
        "<h2>Ideas</h2><ul><li><strong>Restaurantes y comida para llevar:</strong> «Hola, quiero hacer un pedido…» en folletos y escaparates.</li>"
        "<li><strong>Reformas y servicios:</strong> «Hola, quiero un presupuesto para…» en la furgoneta y las tarjetas.</li><li><strong>Peluquerías y estética:</strong> «Hola, quiero pedir cita» en el mostrador.</li></ul>",
        [("¿El cliente necesita tener guardado mi número?", "No. El código abre directamente un chat contigo aunque no te tenga en sus contactos."),
         ("¿Funciona con WhatsApp Business?", "Sí, con números de WhatsApp y de WhatsApp Business."), ("¿Caduca el código?", "No. El enlace va dentro del código y funciona siempre.")]),
    "menu-qr-code-generator": _pg("Código QR para la carta", "Crea un QR para tu carta y una tarjeta de mesa lista para imprimir.",
        "Código QR para la carta del restaurante + tarjeta de mesa gratis | etoolbox", "Código QR para la carta y tarjeta de mesa",
        "Crea un código QR para la carta de tu bar, restaurante o cafetería y descarga una tarjeta de mesa A6 lista para imprimir. Gratis.",
        "<h2>Cómo funciona</h2><ol><li>Pega el enlace a tu carta: una página de tu web, un PDF guardado en internet o tu página de pedidos.</li><li>Añade el nombre del negocio y elige un color.</li>"
        "<li>Descarga la tarjeta de mesa (A6, 300 ppp). Cabe en un portamenús o soporte de metacrilato estándar.</li></ol>"
        "<h2>Consejos</h2><ul><li>Prueba el código con un iPhone y un Android antes de imprimir muchas.</li><li>Ten también cartas en papel: algunos clientes las prefieren y ayudan a la accesibilidad.</li></ul>",
        [("¿Qué tamaño tiene la tarjeta?", "A6 (105 × 148 mm) a 300 ppp, así que se imprime nítida en casa o en una copistería. También puedes ampliarla a A5 o A4."),
         ("¿Puedo enlazar a una carta en PDF?", "Sí. Sube el PDF a tu web o a Google Drive (con acceso «cualquier persona con el enlace») y pega ese enlace aquí.")]),
})
L10N["ar"]["pages"].update({
    "whatsapp-qr-code-generator": _pg("رمز QR لواتساب", "يمسح العملاء الرمز فتُفتح محادثة واتساب معك.",
        "إنشاء رمز QR لواتساب مجانًا – افتح محادثة بالمسح | etoolbox", "إنشاء رمز QR لواتساب",
        "يمسح عملاؤك الرمز فتُفتح محادثة واتساب مع نشاطك التجاري، مع رسالة جاهزة إن أردت. مثالي للطلبات والحجوزات وعروض الأسعار. مجاني ولا تنتهي صلاحيته.",
        "<h2>أفكار للاستخدام</h2><ul><li><strong>المطاعم والتوصيل:</strong> «مرحبًا، أريد تقديم طلب…» على المنشورات والواجهات.</li>"
        "<li><strong>الصيانة والخدمات:</strong> «مرحبًا، أريد عرض سعر لـ…» على السيارة وبطاقات العمل.</li><li><strong>الصالونات:</strong> «مرحبًا، أريد حجز موعد» عند الاستقبال.</li></ul>",
        [("هل يحتاج العميل إلى حفظ رقمي؟", "لا. يفتح الرمز محادثة معك مباشرة حتى لو لم يكن رقمك محفوظًا لديه."),
         ("هل يعمل مع واتساب للأعمال؟", "نعم، يعمل مع أرقام واتساب وواتساب للأعمال."), ("هل تنتهي صلاحية الرمز؟", "لا. الرابط داخل الرمز نفسه ويعمل دائمًا.")]),
    "menu-qr-code-generator": _pg("رمز QR لقائمة الطعام", "أنشئ رمز QR لقائمة مطعمك وبطاقة طاولة جاهزة للطباعة.",
        "رمز QR لقائمة الطعام (المنيو) مع بطاقة طاولة مجانًا | etoolbox", "رمز QR لقائمة الطعام وبطاقة الطاولة",
        "أنشئ رمز QR لقائمة طعام مقهاك أو مطعمك ونزّل بطاقة طاولة بمقاس A6 جاهزة للطباعة. مجانًا.",
        "<h2>كيف يعمل؟</h2><ol><li>الصق رابط قائمتك: صفحة في موقعك أو ملف PDF على الإنترنت أو صفحة الطلبات.</li><li>أضف اسم النشاط واختر لونًا.</li>"
        "<li>نزّل بطاقة الطاولة (A6 بدقة 300 نقطة في البوصة) وضعها في حامل الطاولة.</li></ol>"
        "<h2>نصائح</h2><ul><li>جرّب الرمز على آيفون وأندرويد قبل الطباعة.</li><li>احتفظ بقوائم ورقية أيضًا لمن يفضّلها.</li></ul>",
        [("ما مقاس البطاقة؟", "A6 (105 × 148 ملم) بدقة 300 نقطة في البوصة، فتُطبع بوضوح في البيت أو المطبعة، ويمكن تكبيرها إلى A5 أو A4."),
         ("هل يمكنني ربط قائمة بصيغة PDF؟", "نعم. ارفع الملف إلى موقعك أو Google Drive (مع إتاحة الوصول لأي شخص لديه الرابط) والصق الرابط هنا.")]),
})
