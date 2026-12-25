# Spanish and Arabic invoice generator (es: IVA 21/10/4%, IRPF withholding, NIF; ar: Gulf/Egypt VAT rates, SAR default).

L10N["es"]["slugs"]["invoice-generator"] = "generador-facturas"
L10N["ar"]["slugs"]["invoice-generator"] = "invoice-generator"

_UNITS_ES = {"item": ("artículo", "artículos"), "hour": ("hora", "horas"), "day": ("día", "días"), "week": ("semana", "semanas"), "month": ("mes", "meses"),
    "year": ("año", "años"), "job": ("trabajo", "trabajos"), "unit": ("unidad", "unidades"), "session": ("sesión", "sesiones"), "night": ("noche", "noches"),
    "person": ("persona", "personas"), "page": ("página", "páginas"), "word": ("palabra", "palabras"), "mile": ("milla", "millas"), "km": ("km", "km"),
    "m": ("m", "m"), "m²": ("m²", "m²"), "kg": ("kg", "kg"), "litre": ("litro", "litros")}
_UNITS_AR = {"item": "قطعة", "hour": "ساعة", "day": "يوم", "week": "أسبوع", "month": "شهر", "year": "سنة", "job": "مهمة", "unit": "وحدة", "session": "جلسة",
    "night": "ليلة", "person": "شخص", "page": "صفحة", "word": "كلمة", "mile": "ميل", "km": "كم", "m": "م", "m²": "م²", "kg": "كغ", "litre": "لتر"}
for _u, (_one, _many) in _UNITS_ES.items():
    L10N["es"]["ui"]["unit:" + _u] = _one; L10N["es"]["ui"]["unit:" + _u + "s"] = _many
for _u, _w in _UNITS_AR.items():
    L10N["ar"]["ui"]["unit:" + _u] = _w

_INV = [  # (English, Spanish, Arabic)
    ("Your business", "Tu empresa", "بيانات نشاطك التجاري"), ("Business name", "Nombre o razón social", "اسم النشاط التجاري"), ("Address", "Dirección", "العنوان"),
    ("Email", "Correo electrónico", "البريد الإلكتروني"), ("Phone", "Teléfono", "الهاتف"), ("VAT number", "NIF", "الرقم الضريبي"),
    ("(only if VAT registered)", "(obligatorio en facturas españolas)", "(إن كنت مسجلًا في ضريبة القيمة المضافة)"), ("Company logo", "Logo de la empresa", "شعار الشركة"),
    ("PRO", "PRO", "PRO"), ("⬆ Upload logo", "⬆ Subir logo", "⬆ رفع الشعار"), ("Size", "Tamaño", "الحجم"), ("Small", "Pequeño", "صغير"), ("Medium", "Mediano", "متوسط"), ("Large", "Grande", "كبير"),
    ("Remove", "Quitar", "إزالة"),
    ("Try it in the preview for free.", "Pruébalo gratis en la vista previa.", "جرّبه مجانًا في المعاينة."), ("Pro", "Pro", "Pro"),
    ("lets you download invoices with your logo.", "te permite descargar facturas con tu logo.", "يتيح لك تنزيل الفواتير بشعارك."),
    ("Design", "Diseño", "التصميم"), ("Bold – big heading, thank-you footer", "Destacado: título grande y agradecimiento al pie", "بارز: عنوان كبير وعبارة شكر في الأسفل"),
    ("Simple – minimal", "Sencillo: minimalista", "بسيط"), ("Colours", "Colores", "الألوان"), ("Main", "Principal", "الرئيسي"), ("Accent", "Acento", "الثانوي"), ("Total box", "Total", "خانة الإجمالي"),
    ("Try colours in the preview for free.", "Prueba los colores gratis en la vista previa.", "جرّب الألوان مجانًا في المعاينة."),
    ("lets you download in your brand colours.", "te permite descargarlas con los colores de tu marca.", "يتيح لك التنزيل بألوان علامتك التجارية."),
    ("⭐ Pro is active: your logo and heading are included, and there's no “Powered by etoolbox”.", "⭐ Pro está activo: se incluyen tu logo y tu título, sin «Creado con etoolbox».", "⭐ اشتراك Pro مفعّل: يظهر شعارك وعنوانك دون عبارة «بواسطة etoolbox»."),
    ("Currency", "Moneda", "العملة"), ("Invoice currency", "Moneda de la factura", "عملة الفاتورة"), ("Also show total in", "Mostrar también el total en", "إظهار الإجمالي أيضًا بعملة"),
    ("Exchange rate", "Tipo de cambio", "سعر الصرف"), ("e.g. 1.1650", "p. ej. 1,1650", "مثلًا 3.75"), ("Bill to", "Facturar a", "فاتورة إلى"), ("Customer name", "Nombre del cliente", "اسم العميل"),
    ("Customer address", "Dirección y NIF del cliente", "عنوان العميل ورقمه الضريبي"), ("Invoice details", "Datos de la factura", "تفاصيل الفاتورة"),
    ("Invoice number", "Número de factura", "رقم الفاتورة"), ("Date", "Fecha", "التاريخ"), ("Payment due", "Fecha de vencimiento", "تاريخ الاستحقاق"),
    ("Document heading", "Título del documento", "عنوان المستند"), ("INVOICE", "FACTURA", "فاتورة"),
    ("lets you download with your own heading.", "te permite descargar con tu propio título.", "يتيح لك التنزيل بعنوانك الخاص."),
    ("Items", "Conceptos", "البنود"), ("Description", "Concepto", "الوصف"), ("Qty", "Cant.", "الكمية"), ("Unit", "Unidad", "الوحدة"), ("Price", "Precio", "السعر"), ("VAT", "IVA", "الضريبة"),
    ("+ Add line", "+ Añadir línea", "+ إضافة بند"), ("Payment details", "Forma de pago", "بيانات الدفع"), ("Notes", "Notas", "ملاحظات"), ("(optional)", "(opcional)", "(اختياري)"),
    ("e.g. Bank transfer to: Account name, Sort code 00-00-00, Account no. 12345678", "p. ej. Transferencia bancaria a: ES00 0000 0000 0000 0000 0000", "مثلًا: تحويل بنكي إلى الآيبان SA00 0000 0000 0000 0000 0000"),
    ("Thank you for your business!", "¡Gracias por tu confianza!", "شكرًا لتعاملكم معنا!"), ("Download PDF / Print", "Descargar PDF / Imprimir", "تنزيل PDF / طباعة"),
    ("New invoice (keep my details)", "Nueva factura (mantener mis datos)", "فاتورة جديدة (مع الاحتفاظ ببياناتي)"),
    ("To save as a PDF, choose", "Para guardarla en PDF, elige", "لحفظها بصيغة PDF، اختر"), ("Save as PDF", "Guardar como PDF", "حفظ بتنسيق PDF"),
    ("as the printer. Your business details are remembered on this device only.", "como impresora. Tus datos solo se guardan en este dispositivo.", "كطابعة. تُحفظ بياناتك على هذا الجهاز فقط."),
    ("That's a Pro feature ⭐", "Es una función Pro ⭐", "هذه ميزة Pro ⭐"),
    ("Put your logo, your brand colours and your own heading (like “Tax invoice” or “Receipt”) on every invoice, with no “Powered by etoolbox”. Pro also includes dynamic QR codes, scan stats and unbranded table cards.",
     "Pon tu logo, los colores de tu marca y tu propio título (como «Factura simplificada» o «Recibo») en cada factura, sin «Creado con etoolbox». Pro incluye también códigos QR dinámicos, estadísticas de escaneo y tarjetas de mesa sin marca.",
     "أضف شعارك وألوان علامتك التجارية وعنوانك الخاص (مثل «فاتورة ضريبية» أو «إيصال») إلى كل فاتورة، دون عبارة «بواسطة etoolbox». ويشمل Pro أيضًا رموز QR الديناميكية وإحصاءات المسح وبطاقات الطاولات بدون علامتنا."),
    ("Have a Pro key?", "¿Tienes una clave Pro?", "هل لديك مفتاح Pro؟"), ("Unlock", "Desbloquear", "تفعيل"), ("See Pro plans", "Ver planes Pro", "عرض باقات Pro"),
    ("Download the free version", "Descargar la versión gratuita", "تنزيل النسخة المجانية"), ("Colour sets", "Combinaciones de colores", "مجموعات الألوان"),
    ("Navy & red", "Azul marino y rojo", "كحلي وأحمر"), ("Ink, orange & teal", "Tinta, naranja y verde azulado", "داكن وبرتقالي وأخضر مزرق"), ("Teal & gold", "Verde azulado y dorado", "أخضر مزرق وذهبي"),
    ("Black & gold", "Negro y dorado", "أسود وذهبي"), ("Purple & pink", "Morado y rosa", "بنفسجي ووردي"), ("Forest & lime", "Verde bosque y lima", "أخضر داكن وليموني"), ("Slate, coral & sky", "Pizarra, coral y celeste", "رمادي ومرجاني وسماوي"),
    ("invoice preview", "vista previa de la factura", "معاينة الفاتورة"), ("Close", "Cerrar", "إغلاق"),
    # From invoice.js
    ("Invoice", "Factura", "فاتورة"), ("Add your items on the left.", "Añade los conceptos en el formulario.", "أضف البنود في النموذج."), ("Amount", "Importe", "المبلغ"),
    ("Approx. in {c}", "Aprox. en {c}", "تقريبًا بعملة {c}"), ("Checking…", "Comprobando…", "جارٍ التحقق…"), ("Client name", "Nombre del cliente", "اسم العميل"),
    ("Couldn't load today's rate. Type the rate you want to use.", "No se pudo cargar el tipo de cambio de hoy. Escribe el que quieras usar.", "تعذّر تحميل سعر الصرف اليوم. اكتب السعر الذي تريد استخدامه."),
    ("Don't show", "No mostrar", "عدم الإظهار"), ("ECB rate for {d}. You can change it.", "Tipo del BCE del {d}. Puedes cambiarlo.", "سعر البنك المركزي الأوروبي بتاريخ {d}، ويمكنك تغييره."),
    ("IRPF withholding ({r}%)", "Retención IRPF ({r}%)", "IRPF ({r}%)"), ("No VAT", "Sin IVA", "بدون ضريبة"),
    ("No automatic rate for this pair. Type the rate you want to use.", "No hay tipo automático para este par. Escribe el que quieras usar.", "لا يوجد سعر تلقائي لهاتين العملتين. اكتب السعر الذي تريد استخدامه."),
    ("Please choose an image (PNG, JPG, SVG or WebP).", "Elige una imagen (PNG, JPG, SVG o WebP).", "اختر صورة (PNG أو JPG أو SVG أو WebP)."), ("Powered by", "Creado con", "بواسطة"),
    ("Quantity", "Cantidad", "الكمية"), ("Remove line", "Quitar línea", "حذف البند"), ("Subtotal", "Base imponible", "المجموع قبل الضريبة"),
    ("Thank you for doing business with", "Gracias por confiar en", "شكرًا لتعاملكم مع"), ("Thank you for your business", "Gracias por tu confianza", "شكرًا لتعاملكم معنا"),
    ("This image couldn't be opened.", "No se pudo abrir esta imagen.", "تعذّر فتح هذه الصورة."), ("Unit price", "Precio unitario", "سعر الوحدة"),
    ("VAT at {r}%", "IVA {r}%", "ضريبة القيمة المضافة {r}%"), ("VAT rate", "Tipo de IVA", "نسبة الضريبة"), ("VAT reg. no.", "NIF:", "الرقم الضريبي:"),
    ("Your browser couldn't save the logo, so you'll need to add it again next time.", "Tu navegador no pudo guardar el logo; tendrás que añadirlo de nuevo la próxima vez.", "لم يتمكن متصفحك من حفظ الشعار، لذا ستحتاج إلى إضافته مرة أخرى لاحقًا."),
    ("Your business name", "Nombre de tu empresa", "اسم نشاطك التجاري"), ("{t} #", "Nº de {t}", "رقم {t}"), ("{t} date", "Fecha de {t}", "تاريخ {t}"), ("{t} no.", "Nº de {t}", "رقم {t}"),
    ("Nice invoice! Pro adds your logo, brand colours and your own heading, with no “Powered by etoolbox”.", "¡Buena factura! Pro añade tu logo, los colores de tu marca y tu propio título, sin «Creado con etoolbox».", "فاتورة رائعة! يضيف Pro شعارك وألوان علامتك وعنوانك الخاص دون عبارة «بواسطة etoolbox»."),
    ("Bill to", "Facturar a", "فاتورة إلى"), ("Total due", "Total a pagar", "الإجمالي المستحق"), ("Due date", "Vencimiento", "تاريخ الاستحقاق"),
    ("✓ Logo added.", "✓ Logo añadido.", "✓ أُضيف الشعار."),
    ("Logo added to the preview. Downloading invoices with your logo is a Pro feature.", "Logo añadido a la vista previa. Descargar facturas con tu logo es una función Pro.", "أُضيف الشعار إلى المعاينة. تنزيل الفواتير بشعارك ميزة في Pro."),
]
for _en, _es, _ar in _INV:
    L10N["es"]["ui"][_en] = _es; L10N["ar"]["ui"][_en] = _ar
# Lower-case document name inside "{t} #" etc. reads better in Spanish ("Nº de factura")
L10N["es"]["ui"]["{t} #"] = "Nº"; L10N["es"]["ui"]["{t} date"] = "Fecha"; L10N["es"]["ui"]["{t} no."] = "Nº de factura"

L10N["es"]["pages"]["invoice-generator"] = _pg("Generador de facturas", "Crea facturas con IVA y retención de IRPF y descárgalas en PDF.",
    "Generador de facturas gratis – Factura con IVA e IRPF en PDF | etoolbox", "Generador de facturas gratis",
    "Crea una factura profesional en minutos, con IVA (21%, 10% o 4%), retención de IRPF para autónomos, forma de pago y numeración automática. Descárgala en PDF, sin registro y sin nada impreso encima de tu factura.",
    "<h2>Qué debe incluir una factura en España</h2><ul><li>Número y, si quieres, serie (las numeramos por ti: F-0001, F-0002…).</li><li>Fecha de expedición.</li>"
    "<li>Nombre o razón social, NIF y domicilio tuyos y del cliente. Escribe el NIF del cliente junto a su dirección.</li><li>Descripción de los servicios o productos, base imponible, tipo de IVA y cuota.</li>"
    "<li>Si eres autónomo y facturas a una empresa, la retención de IRPF (normalmente 15%, o 7% los primeros años).</li></ul>"
    "<p class='note'>Desde que entre en vigor la ley Crea y Crece y el reglamento Verifactu, muchas empresas y autónomos deberán usar un software de facturación homologado. Esta herramienta sirve para facturas sencillas: consulta a la Agencia Tributaria o a tu gestor si te afecta.</p>"
    "<p>¿Necesitas calcular el IVA aparte? Usa la <a href='/es/calculadora-iva/'>calculadora de IVA</a>.</p>",
    [("¿Es gratis de verdad?", "Sí. Puedes crear facturas ilimitadas sin registro. Las facturas gratuitas llevan una pequeña línea «Powered by etoolbox» al pie, que Pro elimina."),
     ("¿Dónde se guardan mis datos?", "Solo en tu navegador, en este dispositivo. Tus datos de empresa se recuerdan para no tener que escribirlos otra vez. No se sube nada."),
     ("¿Cómo la guardo en PDF?", "Pulsa «Descargar PDF / Imprimir» y elige «Guardar como PDF» como impresora. En el móvil, usa la opción de compartir o imprimir."),
     ("¿Cómo pongo la retención de IRPF?", "Elige el porcentaje en «Retención de IRPF», debajo de los conceptos. Se resta de la base imponible en el total.")])

L10N["ar"]["pages"]["invoice-generator"] = _pg("منشئ الفواتير", "أنشئ فاتورة بضريبة القيمة المضافة ونزّلها بصيغة PDF.",
    "منشئ الفواتير المجاني – فاتورة ضريبية PDF | etoolbox", "منشئ الفواتير المجاني",
    "أنشئ فاتورة احترافية في دقائق مع ضريبة القيمة المضافة (15% أو 5% أو 14% أو غيرها) وبيانات الدفع وترقيم تلقائي، ونزّلها بصيغة PDF. بدون تسجيل وبدون أي شيء مطبوع فوق فاتورتك، وتدعم الريال والدرهم والجنيه وغيرها.",
    "<h2>ما الذي يجب أن تتضمنه الفاتورة؟</h2><ul><li>رقم فاتورة متسلسل وتاريخ الإصدار.</li><li>اسم البائع وعنوانه ورقمه الضريبي إن كان مسجلًا، واسم العميل وعنوانه.</li>"
    "<li>وصف السلع أو الخدمات والكمية والسعر، والمبلغ قبل الضريبة ونسبة الضريبة وقيمتها والإجمالي.</li></ul>"
    "<h2>نسب ضريبة القيمة المضافة</h2><p>السعودية 15%، ومصر 14%، والبحرين 10%، والإمارات وعُمان 5%. اختر النسبة لكل بند، أو «بدون ضريبة» إن لم تكن مسجلًا.</p>"
    "<p class='note'>في السعودية يُلزم نظام الفوترة الإلكترونية (فاتورة) المسجلين في ضريبة القيمة المضافة بإصدار الفواتير من نظام متوافق مع متطلبات هيئة الزكاة والضريبة والجمارك، وتطبّق دول أخرى أنظمة مشابهة. هذه الأداة مناسبة للفواتير البسيطة؛ تحقق من المتطلبات في بلدك.</p>",
    [("هل الأداة مجانية فعلًا؟", "نعم. يمكنك إنشاء عدد غير محدود من الفواتير بدون تسجيل. وتحمل الفواتير المجانية سطرًا صغيرًا «Powered by etoolbox» في أسفلها، وتزيله Pro."),
     ("أين تُحفظ بياناتي؟", "في متصفحك على هذا الجهاز فقط. تُحفظ بيانات نشاطك لتجنب إعادة كتابتها، ولا يُرفع أي شيء إلى خوادمنا."),
     ("كيف أحفظ الفاتورة بصيغة PDF؟", "اضغط «تنزيل PDF / طباعة» واختر «حفظ بتنسيق PDF» كطابعة. على الهاتف استخدم خيار المشاركة أو الطباعة."),
     ("هل يمكنني إصدار فاتورة بالدولار أو اليورو؟", "نعم. اختر من نحو 40 عملة، ويمكنك أيضًا إظهار الإجمالي بعملة ثانية.")])


# Extra blocks on translated tool pages (links to programmatic pages)
L_EXTRA = {("es", "loan-calculator"): '<section class="var-links"><h2>Cuotas para importes habituales</h2><div class="pops">'
           + "".join(f'<a class="pop" href="/es/calculadora-prestamos/{n}/">Préstamo de {n:,} €</a>'.replace(",", ".") for n in (3000, 5000, 6000, 10000, 12000, 15000, 18000, 20000, 30000, 40000, 50000, 60000))
           + "</div></section>"}
