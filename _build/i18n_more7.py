# Phase 5 translations, batch 1: PDF to Excel and YouTube thumbnail downloader (es + ar).

L10N["es"]["slugs"].update({"pdf-to-excel": "pdf-a-excel", "youtube-thumbnail-downloader": "descargar-miniatura-youtube"})
L10N["ar"]["slugs"].update({"pdf-to-excel": "pdf-to-excel", "youtube-thumbnail-downloader": "youtube-thumbnail-downloader"})

_P7 = [  # English, Spanish, Arabic
    # PDF to Excel UI
    ("Sheets", "Hojas", "الأوراق"), ("One sheet per page", "Una hoja por página", "ورقة لكل صفحة"), ("All pages on one sheet", "Todas las páginas en una hoja", "كل الصفحات في ورقة واحدة"),
    ("Save as", "Guardar como", "الحفظ بصيغة"), ("Excel (.xlsx)", "Excel (.xlsx)", "Excel (.xlsx)"), ("CSV", "CSV", "CSV"),
    ("Turn amounts like £1,234.50 and 12% into numbers", "Convertir importes como 1.234,50 € y 12% en números", "تحويل المبالغ مثل 1,234.50 و12% إلى أرقام"),
    ("Download spreadsheet", "Descargar hoja de cálculo", "تنزيل جدول البيانات"), ("Preview", "Vista previa", "معاينة"),
    ("The first page's table appears here.", "Aquí aparecerá la tabla de la primera página.", "سيظهر جدول الصفحة الأولى هنا."),
    ("Choose a PDF or drop it here", "Elige un PDF o arrástralo aquí", "اختر ملف PDF أو اسحبه إلى هنا"),
    ("PDF files · processed on your device, never uploaded", "Archivos PDF · se procesan en tu dispositivo, sin subirlos", "ملفات PDF · تُعالج على جهازك ولا تُرفع أبدًا"),
    ("Please choose a PDF file.", "Elige un archivo PDF.", "اختر ملف PDF."), ("Reading tables…", "Leyendo tablas…", "جارٍ قراءة الجداول…"),
    ("No text found. This looks like a scanned PDF. Use {a}Image to text (OCR){b} first.", "No se ha encontrado texto. Parece un PDF escaneado: usa antes {a}Imagen a texto (OCR){b}.", "لم يُعثر على نص. يبدو أنه ملف PDF ممسوح ضوئيًا، فاستخدم أولًا {a}تحويل الصورة إلى نص (OCR){b}."),
    ("Showing 25 of {n} rows from the first page.", "Se muestran 25 de {n} filas de la primera página.", "عرض 25 من أصل {n} صفًا من الصفحة الأولى."),
    ("Found {r} across {p}.", "Se han encontrado {r} en {p}.", "عُثر على {r} في {p}."),
    ("This PDF is password-protected. Unlock it first.", "Este PDF está protegido con contraseña. Desbloquéalo primero.", "ملف PDF هذا محمي بكلمة مرور. أزل الحماية أولًا."),
    ("This file couldn't be read as a PDF.", "No se ha podido leer este archivo como PDF.", "تعذّرت قراءة هذا الملف كملف PDF."),
    ("Page {n}", "Página {n}", "صفحة {n}"), ("Download {f} ({s})", "Descargar {f} ({s})", "تنزيل {f} ({s})"),
    ("Opens in Excel, Google Sheets, Numbers and LibreOffice. Check the columns, as complex layouts can need tidying.",
     "Se abre en Excel, Google Sheets, Numbers y LibreOffice. Revisa las columnas: los diseños complejos pueden necesitar algún ajuste.",
     "يُفتح في Excel وGoogle Sheets وNumbers وLibreOffice. راجع الأعمدة، فالتنسيقات المعقدة قد تحتاج إلى بعض الترتيب."),
    # YouTube thumbnails
    ("YouTube video link", "Enlace del vídeo de YouTube", "رابط فيديو يوتيوب"),
    ("https://www.youtube.com/watch?v=… or https://youtu.be/…", "https://www.youtube.com/watch?v=… o https://youtu.be/…", "https://www.youtube.com/watch?v=… أو https://youtu.be/…"),
    ("That doesn't look like a YouTube link. Paste a link like youtube.com/watch?v=… or youtu.be/…", "Eso no parece un enlace de YouTube. Pega un enlace como youtube.com/watch?v=… o youtu.be/…", "لا يبدو هذا رابط يوتيوب. الصق رابطًا مثل youtube.com/watch?v=… أو youtu.be/…"),
    ("Full HD", "Full HD", "Full HD"), ("Standard", "Estándar", "قياسية"), ("High", "Alta", "عالية"), ("Medium", "Media", "متوسطة"),
    ("{s} thumbnail", "Miniatura {s}", "صورة مصغرة {s}"), ("Download", "Descargar", "تنزيل"), ("Open", "Abrir", "فتح"),
    ("Opened the image in a new tab. Right-click (or long-press) it and choose Save image.", "La imagen se ha abierto en otra pestaña. Haz clic derecho (o mantén pulsado) y elige «Guardar imagen».", "فُتحت الصورة في علامة تبويب جديدة. انقر بزر الفأرة الأيمن (أو اضغط مطولًا) واختر «حفظ الصورة»."),
]
for _en, _es, _ar in _P7:
    L10N["es"]["ui"][_en] = _es; L10N["ar"]["ui"][_en] = _ar
L10N["es"]["ui"].update({"page|one": "{n} página", "page|other": "{n} páginas", "row|one": "{n} fila", "row|other": "{n} filas"})
L10N["ar"]["ui"].update({"row|zero": "{n} صف", "row|one": "صف واحد", "row|two": "صفين", "row|few": "{n} صفوف", "row|many": "{n} صفًا", "row|other": "{n} صف"})
L10N["ar"]["ui"].update({"page|zero": "{n} صفحة", "page|one": "صفحة واحدة", "page|two": "صفحتين", "page|few": "{n} صفحات", "page|many": "{n} صفحة", "page|other": "{n} صفحة"})

L10N["es"]["pages"].update({
    "pdf-to-excel": _pg("PDF a Excel", "Convierte tablas de PDF en una hoja de Excel o CSV editable.",
        "PDF a Excel gratis – Convertir tablas de PDF a XLSX sin subir archivos | etoolbox", "Convertir PDF a Excel",
        "Pasa las tablas de extractos bancarios, facturas e informes en PDF a una hoja de Excel (XLSX) o CSV editable. Los importes en euros se convierten en números que puedes sumar. Gratis y sin subir nada.",
        "<h2>Cómo pasar un PDF a Excel</h2><ol><li>Elige un PDF con tablas: un extracto del banco, una factura, una lista de precios o un informe.</li><li>Comprueba en la vista previa cómo se han detectado las columnas.</li><li>Pulsa <strong>Descargar hoja de cálculo</strong> y ábrela en Excel, Google Sheets o Numbers.</li></ol>"
        "<h2>Funciona mejor con</h2><ul><li>PDF creados por programas (banca online, programas de contabilidad, exportaciones de Word o Excel).</li><li>Tablas claras con una fila por línea.</li></ul>"
        "<p>Los PDF escaneados son imágenes, así que pásalos antes por <a href='/es/imagen-a-texto/'>Imagen a texto (OCR)</a>.</p>",
        [("¿Se sube mi extracto bancario?", "No. El PDF se lee en tu navegador, así que tus datos financieros no salen de tu dispositivo."),
         ("¿Por qué algunas columnas salen unidas o separadas?", "Los PDF guardan la posición del texto, no tablas reales, así que las columnas se deducen de dónde está el texto. Los diseños complejos pueden necesitar algún ajuste en Excel."),
         ("¿Funciona con Google Sheets?", "Sí. Sube el .xlsx a Google Drive o elige CSV y usa Archivo → Importar."),
         ("¿Es gratis?", "Sí. Sin registro y sin límites.")]),
    "youtube-thumbnail-downloader": _pg("Descargar miniatura de YouTube", "Descarga la miniatura de cualquier vídeo de YouTube en HD.",
        "Descargar miniatura de YouTube en HD gratis | etoolbox", "Descargar miniatura de YouTube",
        "Pega el enlace de un vídeo de YouTube y descarga su miniatura en todos los tamaños, hasta Full HD 1280×720. Funciona con vídeos, Shorts y directos.",
        "<h2>Respeta los derechos de autor</h2><p>Las miniaturas pertenecen al creador del vídeo. Úsalas para reseñas, como referencia o para tus propios vídeos. No uses el diseño de otra persona como si fuera tuyo sin permiso.</p>"
        "<h2>Tamaños</h2><ul><li><strong>Full HD:</strong> 1280×720 (no disponible en todos los vídeos)</li><li><strong>Estándar:</strong> 640×480</li><li><strong>Alta:</strong> 480×360</li><li><strong>Media:</strong> 320×180</li></ul>",
        [("¿Por qué no aparece la versión Full HD?", "Los vídeos antiguos o de baja resolución no la tienen. Usa el tamaño más grande que aparezca."),
         ("¿Funciona con Shorts?", "Sí. Pega el enlace youtube.com/shorts/…")]),
})

L10N["ar"]["pages"].update({
    "pdf-to-excel": _pg("تحويل PDF إلى Excel", "حوّل جداول PDF إلى ملف Excel أو CSV قابل للتعديل.",
        "تحويل PDF إلى Excel مجانًا – جداول PDF إلى XLSX بدون رفع | etoolbox", "تحويل PDF إلى Excel",
        "حوّل الجداول في كشوف الحساب البنكية والفواتير والتقارير بصيغة PDF إلى جدول Excel (XLSX) أو CSV قابل للتعديل. تتحول المبالغ إلى أرقام يمكنك جمعها. مجاني ولا يُرفع أي ملف.",
        "<h2>كيف تحوّل PDF إلى Excel؟</h2><ol><li>اختر ملف PDF يحتوي على جداول، مثل كشف حساب أو فاتورة أو قائمة أسعار أو تقرير.</li><li>راجع المعاينة لترى كيف تم التعرف على الأعمدة.</li><li>اضغط <strong>تنزيل جدول البيانات</strong> وافتحه في Excel أو Google Sheets أو Numbers.</li></ol>"
        "<h2>يعمل بشكل أفضل مع</h2><ul><li>ملفات PDF المُنشأة من البرامج (الخدمات البنكية الإلكترونية وبرامج المحاسبة وملفات Word أو Excel المُصدّرة).</li><li>الجداول الواضحة التي فيها صف واحد لكل سطر.</li></ul>"
        "<p>ملفات PDF الممسوحة ضوئيًا عبارة عن صور، فمرّرها أولًا عبر <a href='/ar/image-to-text/'>تحويل الصورة إلى نص (OCR)</a>.</p>",
        [("هل يُرفع كشف حسابي؟", "لا. يُقرأ الملف في متصفحك، فلا تغادر بياناتك المالية جهازك."),
         ("لماذا تُدمج بعض الأعمدة أو تنقسم؟", "يحفظ PDF مواضع النص لا جداول حقيقية، لذا تُستنتج الأعمدة من مكان النص. قد تحتاج التنسيقات المعقدة إلى بعض الترتيب في Excel."),
         ("هل يعمل مع Google Sheets؟", "نعم. ارفع ملف ‎.xlsx إلى Google Drive، أو اختر CSV واستخدم ملف ← استيراد."),
         ("هل هو مجاني؟", "نعم، بدون تسجيل وبدون حدود.")]),
    "youtube-thumbnail-downloader": _pg("تحميل صورة فيديو يوتيوب", "نزّل الصورة المصغرة لأي فيديو يوتيوب بجودة عالية.",
        "تحميل الصورة المصغرة لفيديو يوتيوب بجودة HD مجانًا | etoolbox", "تحميل الصورة المصغرة لفيديو يوتيوب",
        "الصق رابط فيديو يوتيوب ونزّل صورته المصغرة بكل المقاسات حتى Full HD ‏1280×720. يعمل مع الفيديوهات والـ Shorts والبث المباشر.",
        "<h2>احترم حقوق النشر</h2><p>الصور المصغرة ملك لصانع الفيديو. استخدمها في المراجعات أو كمرجع أو لفيديوهاتك الخاصة، ولا تستخدم تصميم غيرك على أنه لك دون إذن.</p>"
        "<h2>المقاسات</h2><ul><li><strong>Full HD:</strong> ‏1280×720 (غير متاح في كل الفيديوهات)</li><li><strong>قياسية:</strong> ‏640×480</li><li><strong>عالية:</strong> ‏480×360</li><li><strong>متوسطة:</strong> ‏320×180</li></ul>",
        [("لماذا لا تظهر نسخة Full HD؟", "الفيديوهات القديمة أو منخفضة الدقة لا تحتوي عليها. استخدم أكبر مقاس يظهر."),
         ("هل يعمل مع Shorts؟", "نعم. الصق رابط youtube.com/shorts/…")]),
})
