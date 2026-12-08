# Phase 5 translations, batch 2: barcode generator, colour picker, CSV ↔ JSON (es + ar).

L10N["es"]["slugs"].update({"barcode-generator": "generador-codigo-barras", "colour-picker": "selector-de-color", "csv-to-json": "csv-a-json"})
L10N["ar"]["slugs"].update({s: s for s in ("barcode-generator", "colour-picker", "csv-to-json")})

_P8 = [
    # Barcode
    ("Barcode type", "Tipo de código", "نوع الباركود"), ("Code 128 (stock, SKUs, any text)", "Code 128 (inventario, referencias, cualquier texto)", "Code 128 (المخزون والرموز وأي نص)"),
    ("EAN-13 (retail products, UK/EU)", "EAN-13 (productos de venta, Europa)", "EAN-13 (منتجات البيع بالتجزئة)"), ("UPC-A (retail products, US)", "UPC-A (productos de venta, EE. UU.)", "UPC-A (منتجات البيع في أمريكا)"),
    ("Data", "Datos", "البيانات"), ("Bar width", "Grosor de las barras", "عرض الأعمدة"), ("Thin", "Fino", "رفيع"), ("Normal", "Normal", "عادي"), ("Wide (print)", "Ancho (para imprimir)", "عريض (للطباعة)"),
    ("Height (px)", "Altura (px)", "الارتفاع (بكسل)"), ("Show the numbers under the barcode", "Mostrar los números bajo el código", "إظهار الأرقام أسفل الباركود"),
    ("Always test-scan before printing a batch.", "Escanéalo siempre de prueba antes de imprimir muchos.", "جرّب مسحه دائمًا قبل طباعة كمية كبيرة."),
    ("Download PNG", "Descargar PNG", "تنزيل PNG"), ("Download SVG", "Descargar SVG", "تنزيل SVG"),
    ("Your barcode will appear here.", "Aquí aparecerá tu código de barras.", "سيظهر الباركود هنا."),
    ("Any text or numbers, e.g. SKU-10045", "Cualquier texto o número, p. ej. REF-10045", "أي نص أو أرقام، مثل SKU-10045"),
    ("12 digits, e.g. 501234567890 (check digit added)", "12 dígitos, p. ej. 841234567890 (se añade el dígito de control)", "12 رقمًا، مثل 628123456789 (يُضاف رقم التحقق)"),
    ("11 digits, e.g. 03600029145", "11 dígitos, p. ej. 03600029145", "11 رقمًا، مثل 03600029145"),
    ("Enter some text or numbers.", "Escribe algún texto o número.", "أدخل نصًا أو أرقامًا."),
    ("Code 128 here supports standard keyboard characters only.", "Aquí Code 128 solo admite caracteres normales del teclado.", "يدعم Code 128 هنا أحرف لوحة المفاتيح الإنجليزية القياسية فقط."),
    ("Use digits only.", "Usa solo dígitos.", "استخدم الأرقام فقط."),
    ("The check digit should be {c}. Enter the first {n} digits and we'll add it.", "El dígito de control debería ser {c}. Escribe los primeros {n} dígitos y lo añadimos nosotros.", "يجب أن يكون رقم التحقق {c}. أدخل أول {n} رقمًا وسنضيفه نحن."),
    ("{t} needs {n} digits (we add the check digit) or {m} including it.", "{t} necesita {n} dígitos (añadimos el de control) o {m} si ya lo incluye.", "يحتاج {t} إلى {n} رقمًا (نضيف رقم التحقق) أو {m} رقمًا مع رقم التحقق."),
    # Colour
    ("Pick a colour", "Elige un color", "اختر لونًا"), ("Or type a code", "O escribe un código", "أو اكتب رمز اللون"), ("#FF6B35, rgb(…) or hsl(…)", "#FF6B35, rgb(…) o hsl(…)", "#FF6B35 أو rgb(…) أو hsl(…)"),
    ("💧 Pick from screen", "💧 Tomar de la pantalla", "💧 التقاط من الشاشة"), ("🖼️ Pick from a photo", "🖼️ Tomar de una foto", "🖼️ التقاط من صورة"),
    ("Shades", "Tonos", "الدرجات"), ("Text contrast (WCAG)", "Contraste del texto (WCAG)", "تباين النص (WCAG)"),
    ("White text", "Texto blanco", "نص أبيض"), ("Black text", "Texto negro", "نص أسود"), ("AA large text only", "AA solo texto grande", "AA للنص الكبير فقط"), ("Fail", "No cumple", "غير كافٍ"),
    ("Enter a HEX (#ff6b35), RGB or HSL colour.", "Escribe un color HEX (#ff6b35), RGB o HSL.", "أدخل لونًا بصيغة HEX ‏(#ff6b35) أو RGB أو HSL."),
    ("Copy", "Copiar", "نسخ"), ("Copied ✓", "Copiado ✓", "تم النسخ ✓"),
    # CSV ↔ JSON
    ("Open a CSV or JSON file", "Abrir un archivo CSV o JSON", "فتح ملف CSV أو JSON"), ("Separator", "Separador", "الفاصل"), ("Detect automatically", "Detectar automáticamente", "اكتشاف تلقائي"),
    ("Comma ,", "Coma ,", "فاصلة ,"), ("Semicolon ;", "Punto y coma ;", "فاصلة منقوطة ;"), ("Tab", "Tabulador", "Tab"), ("Pipe |", "Barra vertical |", "خط عمودي |"),
    ("First row is headings", "La primera fila son los encabezados", "الصف الأول عناوين"), ("Convert numbers and true/false", "Convertir números y true/false", "تحويل الأرقام وقيم true/false"),
    ("Minify JSON", "Minimizar JSON", "ضغط JSON"), ("CSV → JSON", "CSV → JSON", "CSV ← JSON"), ("JSON → CSV", "JSON → CSV", "JSON ← CSV"), ("⇅ Use result as input", "⇅ Usar el resultado como entrada", "⇅ استخدام النتيجة كمدخلات"),
    ("Input", "Entrada", "المدخلات"), ("Output", "Salida", "المخرجات"), ("Download", "Descargar", "تنزيل"),
    ("{r} converted.", "Convertido: {r}.", "تم تحويل {r}."),
    ("{r} converted. Nested objects become columns like address.city.", "Convertido: {r}. Los objetos anidados se convierten en columnas como address.city.", "تم تحويل {r}. تتحول الكائنات المتداخلة إلى أعمدة مثل address.city."),
    ("That isn't valid JSON: {e}", "No es un JSON válido: {e}", "هذا ليس JSON صالحًا: {e}"),
]
for _en, _es, _ar in _P8:
    L10N["es"]["ui"][_en] = _es; L10N["ar"]["ui"][_en] = _ar

L10N["es"]["pages"].update({
    "barcode-generator": _pg("Generador de códigos de barras", "Crea códigos EAN-13, UPC-A y Code 128 en PNG o SVG.",
        "Generador de códigos de barras gratis – EAN-13, UPC y Code 128 | etoolbox", "Generador de códigos de barras",
        "Crea códigos de barras EAN-13, UPC-A y Code 128 para productos, etiquetas de almacén y estanterías. Descárgalos en PNG o SVG. El dígito de control se calcula solo.",
        "<h2>¿Qué código necesito?</h2><ul><li><strong>¿Vas a vender en tiendas o en Amazon?</strong> Necesitas un número <strong>EAN-13</strong> registrado a nombre de tu empresa en GS1 (en España, AECOC). No puedes inventarte el número, pero puedes usar esta herramienta para dibujar el código cuando lo tengas.</li>"
        "<li><strong>Control de inventario, etiquetas de estantería y referencias internas:</strong> usa <strong>Code 128</strong>, que admite letras y números.</li></ul>",
        [("¿Tengo que comprar los códigos de barras?", "Para productos de venta al público, sí: las tiendas piden números registrados en GS1. Para tu propio inventario sirve cualquier Code 128."),
         ("¿Es gratis?", "Sí, sin registro y sin marca de agua.")]),
    "colour-picker": _pg("Selector de color", "Obtén los códigos HEX, RGB, HSL y CMYK de cualquier color y su contraste.",
        "Selector de color – Códigos HEX, RGB, HSL, CMYK y contraste | etoolbox", "Selector y convertidor de color",
        "Elige un color y obtén sus códigos HEX, RGB, HSL y CMYK, tonos más claros y oscuros y la puntuación de contraste WCAG. También puedes tomar colores de la pantalla o de una foto.",
        "<h2>¿Qué código necesito?</h2><ul><li><strong>HEX</strong> (#FF6B35): webs, Canva y la mayoría de programas de diseño.</li><li><strong>RGB:</strong> pantallas y CSS.</li><li><strong>CMYK:</strong> imprentas y folletos.</li></ul>"
        "<p><strong>Contraste:</strong> para que el texto se lea bien, busca al menos <strong>4,5:1</strong> (WCAG AA). Los títulos grandes necesitan 3:1.</p>",
        [("¿Cómo saco un color de mi logo?", "Pulsa «Tomar de una foto», sube tu logo y haz clic en el color que quieras."),
         ("¿Son exactos los valores CMYK?", "Son una conversión estándar. Para impresiones de marca, pide una prueba a la imprenta, porque las tintas y el papel influyen.")]),
    "csv-to-json": _pg("CSV a JSON", "Convierte CSV a JSON y JSON a CSV en tu navegador.",
        "Convertir CSV a JSON (y JSON a CSV) gratis | etoolbox", "Convertidor CSV ↔ JSON",
        "Convierte CSV a JSON o JSON a CSV en tu navegador. Admite campos entre comillas, comas dentro de valores, archivos separados por punto y coma o tabuladores, números, true/false y JSON anidado.",
        "<h2>Consejos</h2><ul><li>Las hojas de cálculo guardadas en España suelen usar <strong>punto y coma</strong>. Deja el separador en <strong>Detectar automáticamente</strong>.</li>"
        "<li>Los valores con comas, comillas o saltos de línea deben ir entre comillas dobles en el CSV; el convertidor lo gestiona en los dos sentidos.</li>"
        "<li>Desactiva <strong>Convertir números</strong> para conservar tal cual teléfonos y códigos como 007.</li></ul><p>¿Quieres revisar el JSON? Usa el <a href='/es/formatear-json/'>formateador de JSON</a>.</p>",
        [("¿Puedo abrir el CSV en Excel?", "Sí. Descarga el CSV y ábrelo en Excel, Google Sheets o Numbers."),
         ("¿Se suben mis datos?", "No. La conversión se hace en tu navegador.")]),
})
L10N["ar"]["pages"].update({
    "barcode-generator": _pg("إنشاء باركود", "أنشئ باركود EAN-13 وUPC-A وCode 128 بصيغة PNG أو SVG.",
        "إنشاء باركود مجانًا – EAN-13 وUPC وCode 128 | etoolbox", "مولّد الباركود",
        "أنشئ باركود EAN-13 وUPC-A وCode 128 للمنتجات وملصقات المخزون والرفوف، ونزّله بصيغة PNG أو SVG. يُحسب رقم التحقق تلقائيًا.",
        "<h2>أي باركود أحتاج؟</h2><ul><li><strong>تبيع في المتاجر أو على أمازون؟</strong> تحتاج إلى رقم <strong>EAN-13</strong> مسجل باسم شركتك لدى GS1 في بلدك. لا يمكنك اختراع الرقم، لكن يمكنك استخدام هذه الأداة لرسم الباركود بعد الحصول عليه.</li>"
        "<li><strong>للمخزون وملصقات الرفوف والرموز الداخلية:</strong> استخدم <strong>Code 128</strong> الذي يقبل الحروف الإنجليزية والأرقام.</li></ul>",
        [("هل أحتاج إلى شراء الباركود؟", "للمنتجات التي تُباع في المتاجر نعم، فالمتاجر تطلب أرقامًا مسجلة لدى GS1. أما لنظام مخزونك الخاص فيكفي أي باركود Code 128."),
         ("هل الأداة مجانية؟", "نعم، بدون تسجيل وبدون علامة مائية.")]),
    "colour-picker": _pg("منتقي الألوان", "احصل على رموز HEX وRGB وHSL وCMYK لأي لون وتباينه.",
        "منتقي الألوان – رموز HEX وRGB وHSL وCMYK والتباين | etoolbox", "منتقي الألوان ومحوّلها",
        "اختر لونًا واحصل على رموزه HEX وRGB وHSL وCMYK، ودرجاته الفاتحة والداكنة، ونسبة التباين وفق WCAG. ويمكنك أيضًا التقاط الألوان من الشاشة أو من صورة.",
        "<h2>أي رمز أحتاج؟</h2><ul><li><strong>HEX</strong> ‏(#FF6B35): المواقع وCanva ومعظم برامج التصميم.</li><li><strong>RGB:</strong> الشاشات وCSS.</li><li><strong>CMYK:</strong> المطابع والمطبوعات.</li></ul>"
        "<p><strong>التباين:</strong> لنص مقروء، احرص على نسبة <strong>4.5:1</strong> على الأقل (WCAG AA)، والعناوين الكبيرة تحتاج إلى 3:1.</p>",
        [("كيف أعرف لون شعاري؟", "اضغط «التقاط من صورة» وارفع شعارك ثم انقر على اللون الذي تريده."),
         ("هل قيم CMYK دقيقة؟", "هي تحويل قياسي. للطباعة المهمة اطلب نسخة تجريبية من المطبعة، لأن الأحبار والورق تؤثر في النتيجة.")]),
    "csv-to-json": _pg("تحويل CSV إلى JSON", "حوّل CSV إلى JSON وJSON إلى CSV في متصفحك.",
        "تحويل CSV إلى JSON (و JSON إلى CSV) مجانًا | etoolbox", "محوّل CSV ↔ JSON",
        "حوّل CSV إلى JSON أو JSON إلى CSV في متصفحك. يدعم الحقول بين علامات الاقتباس والفواصل داخل القيم والملفات المفصولة بفاصلة منقوطة أو Tab والأرقام وقيم true/false وJSON المتداخل.",
        "<h2>نصائح</h2><ul><li>اترك الفاصل على <strong>اكتشاف تلقائي</strong> ليتعرف على الفاصلة أو الفاصلة المنقوطة.</li><li>القيم التي فيها فواصل أو علامات اقتباس أو أسطر جديدة يجب أن تكون بين علامتي اقتباس مزدوجتين في CSV، والمحوّل يتعامل مع ذلك في الاتجاهين.</li>"
        "<li>ألغِ <strong>تحويل الأرقام</strong> للحفاظ على أرقام الهواتف والرموز مثل 007 كما هي.</li></ul><p>تريد مراجعة JSON؟ استخدم <a href='/ar/json-formatter/'>منسّق JSON</a>.</p>",
        [("هل يمكنني فتح ملف CSV في Excel؟", "نعم. نزّل ملف CSV وافتحه في Excel أو Google Sheets أو Numbers."),
         ("هل تُرفع بياناتي؟", "لا. يجري التحويل في متصفحك.")]),
})
L10N["es"]["ui"].update({"row|one": "{n} fila", "row|other": "{n} filas"})
