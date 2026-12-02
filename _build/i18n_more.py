# More Spanish and Arabic tool pages (December 2026): age, Hijri date, percentage, word counter, password,
# background remover and wheel spinner. Adds to the dictionaries in i18n_es.py / i18n_ar.py.

ES_PRIVATE_CALC = "<p>Todo se calcula al instante en tu dispositivo. No se envía nada a ningún servidor.</p>"
AR_PRIVATE_CALC = "<p>تُجرى جميع الحسابات فورًا على جهازك، ولا يُرسَل أي شيء إلى أي خادم.</p>"

L10N["es"]["slugs"].update({
    "age-calculator": "calculadora-edad", "hijri-date-converter": "convertidor-fecha-hijri", "percentage-calculator": "calculadora-porcentajes",
    "word-counter": "contador-palabras", "password-generator": "generador-contrasenas", "background-remover": "quitar-fondo-imagen",
    "wheel-spinner": "ruleta-aleatoria"})
L10N["ar"]["slugs"].update({s: s for s in ("age-calculator", "hijri-date-converter", "percentage-calculator", "word-counter",
                                           "password-generator", "background-remover", "wheel-spinner")})

L10N["es"]["cats"]["maths"] = ("Calculadoras", "Edad exacta, fechas del calendario hijri, porcentajes e IMC.")
L10N["ar"]["cats"]["maths"] = ("الحاسبات", "حساب العمر بدقة، وتحويل التاريخ الهجري، والنسب المئوية، ومؤشر كتلة الجسم.")
L10N["es"]["cats"]["more"] = ("Más herramientas", "Códigos QR, contador de palabras, contraseñas seguras y una ruleta para sorteos.")
L10N["ar"]["cats"]["more"] = ("أدوات أخرى", "رموز QR، وعدّاد الكلمات، وكلمات مرور قوية، وعجلة عشوائية للسحوبات.")

L10N["es"]["ui"].update({
    # shared
    "Calculated instantly on your device. Nothing is sent anywhere.": "Se calcula al instante en tu dispositivo. No se envía nada.",
    "Copy": "Copiar", "Copied ✓": "Copiado ✓", ", ": ", ",
    "year|one": "{n} año", "year|other": "{n} años", "month|one": "{n} mes", "month|other": "{n} meses",
    "day|one": "{n} día", "day|other": "{n} días", "sec|other": "{n} s", "min|other": "{n} min",
    "entry|one": "{n} opción", "entry|other": "{n} opciones",
    # age
    "Date of birth": "Fecha de nacimiento", "Age on": "Edad en la fecha", "(defaults to today)": "(por defecto, hoy)",
    "Enter a date of birth.": "Introduce una fecha de nacimiento.", "Enter a valid date.": "Introduce una fecha válida.",
    "The date of birth is after the other date.": "La fecha de nacimiento es posterior a la otra fecha.",
    "Age": "Edad", "Total days": "Días en total", "Total weeks": "Semanas en total", "Next birthday": "Próximo cumpleaños",
    "Today! 🎉": "¡Hoy! 🎉", "in {x}": "dentro de {x}", "Born on a": "Naciste un",
    # percentage
    "Calculation": "Cálculo", "X% of Y": "X % de Y", "X is what % of Y": "¿Qué % de Y es X?", "% change X → Y": "Variación % de X a Y",
    "e.g. 15": "p. ej., 15", "e.g. 240": "p. ej., 240", "Enter both numbers.": "Introduce los dos números.",
    "The second number can't be 0.": "El segundo número no puede ser 0.", "The starting value can't be 0.": "El valor inicial no puede ser 0.",
    "{a} of {b} is": "El {a} de {b} es", "{a} is this percentage of {b}": "{a} es este porcentaje de {b}",
    "Change from {a} to {b}": "Variación de {a} a {b}", " increase": " de aumento", " decrease": " de disminución",
    # word counter
    "Your text": "Tu texto", "Type or paste your text here…": "Escribe o pega aquí tu texto…",
    "Words": "Palabras", "Characters": "Caracteres", "Characters (no spaces)": "Caracteres (sin espacios)", "Sentences": "Frases",
    "Paragraphs": "Párrafos", "Reading time": "Tiempo de lectura", "Speaking time": "Tiempo para leerlo en voz alta",
    # password
    "Length:": "Longitud:", "characters": "caracteres", "Lowercase (a–z)": "Minúsculas (a–z)", "Uppercase (A–Z)": "Mayúsculas (A–Z)",
    "Numbers (0–9)": "Números (0–9)", "Symbols (!@#…)": "Símbolos (!@#…)", "Avoid look-alikes (I, l, 1, O, 0)": "Evitar caracteres parecidos (I, l, 1, O, 0)",
    "Generated password": "Contraseña generada", "New password": "Nueva contraseña",
    "Use a password manager to store your passwords safely.": "Usa un gestor de contraseñas para guardarlas de forma segura.",
    "Pick at least one type of character.": "Elige al menos un tipo de carácter.", "Strength: <strong>{s}</strong> ({b} bits)": "Seguridad: <strong>{s}</strong> ({b} bits)",
    "Weak": "Débil", "OK": "Aceptable", "Strong": "Fuerte", "Very strong": "Muy fuerte",
    # background remover
    "Choose a photo or drop it here": "Elige una foto o arrástrala aquí",
    "JPG, PNG or WebP · or paste with Ctrl+V · never uploaded": "JPG, PNG o WebP · o pégala con Ctrl+V · nunca se sube",
    "Method": "Método", "AI – any background": "IA: cualquier fondo", "Plain colour (logos, signatures)": "Color liso (logotipos, firmas)",
    "Edge cleanup:": "Limpieza de bordes:", "(raise to remove faint halos, lower to keep hair and fine detail)": "(súbela para quitar halos tenues; bájala para conservar el pelo y los detalles finos)",
    "Background colour": "Color de fondo", "(auto-detected)": "(detectado automáticamente)", "Background only (edges inwards)": "Solo el fondo (desde los bordes hacia dentro)",
    "Every matching colour": "Todo el color que coincida", "Tolerance:": "Tolerancia:", "Edge softness:": "Suavizado de bordes:",
    "New background": "Nuevo fondo", "Transparent (PNG)": "Transparente (PNG)", "Solid colour (JPG)": "Color liso (JPG)", "Blurred original (JPG)": "Original desenfocado (JPG)",
    "Colour": "Color", "Hold to compare": "Mantén pulsado para comparar", "Undo clicks": "Deshacer clics",
    "Tip: click any leftover background in the preview to remove it too.": "Consejo: haz clic en cualquier resto de fondo en la vista previa para quitarlo también.",
    "Result preview": "Vista previa del resultado", "Hold to compare with the original": "Mantén pulsado para comparar con el original",
    "Finding the subject… (a few seconds)": "Buscando el sujeto… (unos segundos)",
    "Downloading the AI model (about 46 MB, one time only)…": "Descargando el modelo de IA (unos 46 MB, solo la primera vez)…",
    "Downloading the AI model ({n} of 46 MB, one time only)…": "Descargando el modelo de IA ({n} de 46 MB, solo la primera vez)…",
    "Done. Click any leftover background in the preview to remove it too.": "Listo. Haz clic en cualquier resto de fondo en la vista previa para quitarlo también.",
    "The AI remover couldn't run on this device ({e}). Try 'Plain colour' instead.": "La IA no ha podido ejecutarse en este dispositivo ({e}). Prueba con «Color liso».",
    "Please choose a JPG, PNG or WebP image.": "Elige una imagen JPG, PNG o WebP.", "This image couldn't be opened.": "No se ha podido abrir esta imagen.",
    "Removed the area you clicked. Click more areas, or use 'Undo clicks'.": "Se ha quitado la zona en la que has hecho clic. Haz clic en más zonas o usa «Deshacer clics».",
    "Removed the area you clicked. Click more areas to remove them too, or use 'Start again'.": "Se ha quitado la zona en la que has hecho clic. Haz clic en más zonas o usa «Empezar de nuevo».",
    # wheel
    "Entries": "Opciones", "(one per line)": "(una por línea)", "Ali Beth Chen Dami Ella Finn Grace Hassan": "Ana\nBruno\nCarmen\nDiego\nElena\nFernando\nGabriela\nHugo",
    "Shuffle": "Mezclar", "Sort A–Z": "Ordenar A–Z", "Copy link to this wheel": "Copiar enlace a esta ruleta", "Remove the winner after each spin": "Quitar al ganador después de cada giro",
    "Sound": "Sonido", "Winners": "Ganadores", "Spin the wheel": "Girar la ruleta", "Add some entries": "Añade algunas opciones",
    "Link copied!": "¡Enlace copiado!", "Copy this link:": "Copia este enlace:", "Add at least two entries, one per line.": "Añade al menos dos opciones, una por línea.",
    "The winner is": "El ganador es",
    # Hijri
    "Today:": "Hoy:", "Gregorian to Hijri": "Del calendario gregoriano al hijri", "Gregorian date": "Fecha gregoriana", "Hijri to Gregorian": "Del calendario hijri al gregoriano",
    "Day": "Día", "Month": "Mes", "Year": "Año", "Starts on": "Empieza el", "Days": "Días", "Hijri date": "Fecha hijri",
    "Choose a date between 1883 and 2174.": "Elige una fecha entre 1883 y 2174.", "Enter a Hijri year between 1300 and 1600.": "Introduce un año hijri entre 1300 y 1600.",
    "{m} {y} has only {n} days.": "{m} de {y} solo tiene {n} días.", "Months of {y}": "Meses del año {y}",
})

L10N["ar"]["ui"].update({
    "Calculated instantly on your device. Nothing is sent anywhere.": "يُحسب فورًا على جهازك، ولا يُرسَل أي شيء.",
    "Copy": "نسخ", "Copied ✓": "تم النسخ ✓", ", ": "، ",
    "year|zero": "{n} سنة", "year|one": "سنة واحدة", "year|two": "سنتان", "year|few": "{n} سنوات", "year|many": "{n} سنة", "year|other": "{n} سنة",
    "month|zero": "{n} شهر", "month|one": "شهر واحد", "month|two": "شهران", "month|few": "{n} أشهر", "month|many": "{n} شهرًا", "month|other": "{n} شهر",
    "day|zero": "{n} يوم", "day|one": "يوم واحد", "day|two": "يومان", "day|few": "{n} أيام", "day|many": "{n} يومًا", "day|other": "{n} يوم",
    "sec|zero": "{n} ثانية", "sec|one": "ثانية واحدة", "sec|two": "ثانيتان", "sec|few": "{n} ثوانٍ", "sec|many": "{n} ثانية", "sec|other": "{n} ثانية",
    "min|zero": "{n} دقيقة", "min|one": "دقيقة واحدة", "min|two": "دقيقتان", "min|few": "{n} دقائق", "min|many": "{n} دقيقة", "min|other": "{n} دقيقة",
    "entry|zero": "{n} خيار", "entry|one": "خيار واحد", "entry|two": "خياران", "entry|few": "{n} خيارات", "entry|many": "{n} خيارًا", "entry|other": "{n} خيار",
    # age
    "Date of birth": "تاريخ الميلاد", "Age on": "العمر في تاريخ", "(defaults to today)": "(اليوم افتراضيًا)",
    "Enter a date of birth.": "أدخل تاريخ الميلاد.", "Enter a valid date.": "أدخل تاريخًا صحيحًا.", "The date of birth is after the other date.": "تاريخ الميلاد يقع بعد التاريخ الآخر.",
    "Age": "العمر", "Total days": "مجموع الأيام", "Total weeks": "مجموع الأسابيع", "Next birthday": "عيد الميلاد القادم",
    "Today! 🎉": "اليوم! 🎉", "in {x}": "بعد {x}", "Born on a": "وُلدت يوم",
    # percentage
    "Calculation": "نوع الحساب", "X% of Y": "X% من Y", "X is what % of Y": "X تساوي كم % من Y؟", "% change X → Y": "نسبة التغيّر من X إلى Y",
    "e.g. 15": "مثال: 15", "e.g. 240": "مثال: 240", "Enter both numbers.": "أدخل الرقمين.", "The second number can't be 0.": "لا يمكن أن يكون الرقم الثاني 0.",
    "The starting value can't be 0.": "لا يمكن أن تكون القيمة الأولى 0.", "{a} of {b} is": "{a} من {b} تساوي", "{a} is this percentage of {b}": "{a} تمثل هذه النسبة من {b}",
    "Change from {a} to {b}": "التغيّر من {a} إلى {b}", " increase": " زيادة", " decrease": " نقصان",
    # word counter
    "Your text": "النص", "Type or paste your text here…": "اكتب نصك هنا أو الصقه…", "Words": "الكلمات", "Characters": "الأحرف",
    "Characters (no spaces)": "الأحرف (بدون مسافات)", "Sentences": "الجمل", "Paragraphs": "الفقرات", "Reading time": "مدة القراءة", "Speaking time": "مدة الإلقاء",
    # password
    "Length:": "الطول:", "characters": "حرفًا", "Lowercase (a–z)": "أحرف صغيرة (a–z)", "Uppercase (A–Z)": "أحرف كبيرة (A–Z)", "Numbers (0–9)": "أرقام (0–9)",
    "Symbols (!@#…)": "رموز (!@#…)", "Avoid look-alikes (I, l, 1, O, 0)": "تجنّب الأحرف المتشابهة (I، l، 1، O، 0)", "Generated password": "كلمة المرور المُنشأة",
    "New password": "كلمة مرور جديدة", "Use a password manager to store your passwords safely.": "استخدم مدير كلمات مرور لحفظ كلمات المرور بأمان.",
    "Pick at least one type of character.": "اختر نوعًا واحدًا من الأحرف على الأقل.", "Strength: <strong>{s}</strong> ({b} bits)": "القوة: <strong>{s}</strong> ({b} بت)",
    "Weak": "ضعيفة", "OK": "مقبولة", "Strong": "قوية", "Very strong": "قوية جدًا",
    # background remover
    "Choose a photo or drop it here": "اختر صورة أو اسحبها إلى هنا", "JPG, PNG or WebP · or paste with Ctrl+V · never uploaded": "JPG أو PNG أو WebP · أو الصقها بـ Ctrl+V · لا تُرفع أبدًا",
    "Method": "الطريقة", "AI – any background": "الذكاء الاصطناعي: أي خلفية", "Plain colour (logos, signatures)": "لون واحد (الشعارات والتواقيع)",
    "Edge cleanup:": "تنظيف الحواف:", "(raise to remove faint halos, lower to keep hair and fine detail)": "(ارفعه لإزالة الهالات الخفيفة، واخفضه للحفاظ على الشعر والتفاصيل الدقيقة)",
    "Background colour": "لون الخلفية", "(auto-detected)": "(يُكتشف تلقائيًا)", "Background only (edges inwards)": "الخلفية فقط (من الحواف إلى الداخل)",
    "Every matching colour": "كل لون مطابق", "Tolerance:": "درجة التسامح:", "Edge softness:": "نعومة الحواف:", "New background": "خلفية جديدة",
    "Transparent (PNG)": "شفافة (PNG)", "Solid colour (JPG)": "لون واحد (JPG)", "Blurred original (JPG)": "الصورة الأصلية مموّهة (JPG)", "Colour": "اللون",
    "Hold to compare": "اضغط مطولًا للمقارنة", "Undo clicks": "تراجع عن النقرات", "Tip: click any leftover background in the preview to remove it too.": "نصيحة: انقر على أي جزء متبقٍ من الخلفية في المعاينة لإزالته أيضًا.",
    "Result preview": "معاينة النتيجة", "Hold to compare with the original": "اضغط مطولًا للمقارنة بالصورة الأصلية",
    "Finding the subject… (a few seconds)": "جارٍ تحديد العنصر الرئيسي… (بضع ثوانٍ)", "Downloading the AI model (about 46 MB, one time only)…": "جارٍ تنزيل نموذج الذكاء الاصطناعي (نحو 46 ميغابايت، مرة واحدة فقط)…",
    "Downloading the AI model ({n} of 46 MB, one time only)…": "جارٍ تنزيل نموذج الذكاء الاصطناعي ({n} من 46 ميغابايت، مرة واحدة فقط)…",
    "Done. Click any leftover background in the preview to remove it too.": "تم. انقر على أي جزء متبقٍ من الخلفية في المعاينة لإزالته أيضًا.",
    "The AI remover couldn't run on this device ({e}). Try 'Plain colour' instead.": "تعذّر تشغيل الذكاء الاصطناعي على هذا الجهاز ({e}). جرّب «لون واحد» بدلًا منه.",
    "Please choose a JPG, PNG or WebP image.": "اختر صورة بصيغة JPG أو PNG أو WebP.", "This image couldn't be opened.": "تعذّر فتح هذه الصورة.",
    "Removed the area you clicked. Click more areas, or use 'Undo clicks'.": "أُزيلت المنطقة التي نقرت عليها. انقر على مناطق أخرى، أو استخدم «تراجع عن النقرات».",
    "Removed the area you clicked. Click more areas to remove them too, or use 'Start again'.": "أُزيلت المنطقة التي نقرت عليها. انقر على مناطق أخرى لإزالتها، أو استخدم «البدء من جديد».",
    # wheel
    "Entries": "الخيارات", "(one per line)": "(خيار في كل سطر)", "Ali Beth Chen Dami Ella Finn Grace Hassan": "أحمد\nفاطمة\nعمر\nمريم\nيوسف\nسارة\nخالد\nنور",
    "Shuffle": "خلط", "Sort A–Z": "ترتيب أبجدي", "Copy link to this wheel": "نسخ رابط هذه العجلة", "Remove the winner after each spin": "حذف الفائز بعد كل دورة",
    "Sound": "الصوت", "Winners": "الفائزون", "Spin the wheel": "أدر العجلة", "Add some entries": "أضف بعض الخيارات", "Link copied!": "تم نسخ الرابط!",
    "Copy this link:": "انسخ هذا الرابط:", "Add at least two entries, one per line.": "أضف خيارين على الأقل، خيار في كل سطر.", "The winner is": "الفائز هو",
    # Hijri
    "Today:": "اليوم:", "Gregorian to Hijri": "من الميلادي إلى الهجري", "Gregorian date": "التاريخ الميلادي", "Hijri to Gregorian": "من الهجري إلى الميلادي",
    "Day": "اليوم", "Month": "الشهر", "Year": "السنة", "Starts on": "يبدأ في", "Days": "عدد الأيام", "Hijri date": "التاريخ الهجري",
    "Choose a date between 1883 and 2174.": "اختر تاريخًا بين عامي 1883 و2174.", "Enter a Hijri year between 1300 and 1600.": "أدخل سنة هجرية بين 1300 و1600.",
    "{m} {y} has only {n} days.": "شهر {m} من عام {y} هـ فيه {n} يومًا فقط.", "Months of {y}": "أشهر عام {y}",
})

L10N["es"]["pages"].update({
    "age-calculator": dict(
        name="Calculadora de edad", desc="Tu edad exacta en años, meses y días, y cuánto falta para tu cumpleaños.",
        title="Calculadora de edad – Calcula tu edad exacta en años, meses y días | etoolbox", h1="Calculadora de edad",
        intro="Calcula tu edad exacta en años, meses y días a partir de tu fecha de nacimiento. También verás cuántos días has vivido, qué día de la semana naciste y cuánto falta para tu próximo cumpleaños.",
        body="<h2>Cómo calcular la edad</h2><ol><li>Elige tu fecha de nacimiento.</li><li>Deja la segunda fecha en hoy o elige otra para saber qué edad tenías (o tendrás) ese día.</li><li>El resultado aparece al instante.</li></ol>"
             "<p>Los años bisiestos se tienen en cuenta. Si naciste un 29 de febrero, en los años no bisiestos tu cumpleaños se cuenta el 1 de marzo.</p>" + ES_PRIVATE_CALC,
        faqs=[("¿Cómo se calcula la edad exacta?", "Se cuentan los años completos desde tu nacimiento, luego los meses completos desde tu último cumpleaños y, por último, los días que quedan."),
              ("¿Puedo calcular la edad en una fecha futura?", "Sí. Cambia la segunda fecha a cualquier día del futuro o del pasado."),
              ("¿Se guarda mi fecha de nacimiento?", "No. El cálculo se hace en tu navegador y no se envía a ningún sitio.")]),
    "hijri-date-converter": dict(
        name="Convertidor de fecha hijri", desc="Convierte fechas entre el calendario islámico (hijri) y el gregoriano.",
        title="Convertidor de fecha hijri – Calendario islámico a gregoriano y viceversa | etoolbox", h1="Convertidor de fechas hijri ↔ gregorianas",
        intro="Convierte cualquier fecha entre el calendario islámico (hijri) y el gregoriano con el calendario Umm al-Qura de Arabia Saudí. Consulta la fecha hijri de hoy, el día de la semana y cuándo empieza cada mes del año hijri.",
        body="<h2>Sobre el calendario hijri</h2><p>El calendario islámico es lunar: cada mes empieza con la luna creciente y dura 29 o 30 días, así que un año hijri tiene 354 o 355 días, unos 11 días menos que un año gregoriano. Por eso el Ramadán y el Eid se adelantan cada año.</p>"
             "<p>Este convertidor usa el calendario <strong>Umm al-Qura</strong>, el calendario oficial de Arabia Saudí, calculado de antemano con datos astronómicos.</p>"
             "<p class='note'>En muchos países y comunidades el Ramadán, el Eid y otros meses empiezan con el avistamiento de la luna, así que la fecha real donde vives puede variar uno o dos días. Para fechas importantes, consulta con tu mezquita o autoridad religiosa local.</p>",
        faqs=[("¿Qué fecha hijri es hoy?", "Aparece en la parte superior del convertidor y se calcula a partir de la fecha de tu dispositivo."),
              ("¿Por qué mi mezquita indica otro día?", "Esta herramienta sigue el calendario Umm al-Qura. Donde los meses empiezan con el avistamiento local de la luna, la fecha puede variar uno o dos días."),
              ("¿Qué años puedo convertir?", "Los años hijri del 1300 al 1600, que equivalen aproximadamente a 1883–2174 del calendario gregoriano.")]),
    "percentage-calculator": dict(
        name="Calculadora de porcentajes", desc="Calcula el X % de una cantidad, qué porcentaje es un número de otro y la variación porcentual.",
        title="Calculadora de porcentajes – Calcula porcentajes, descuentos y aumentos | etoolbox", h1="Calculadora de porcentajes",
        intro="Calcula porcentajes al instante: el X % de una cantidad, qué porcentaje representa un número de otro y el aumento o la disminución porcentual entre dos valores.",
        body="<h2>Fórmulas</h2><ul><li><strong>X % de Y</strong> = X ÷ 100 × Y. Por ejemplo, el 15 % de 240 es 36.</li><li><strong>¿Qué % de Y es X?</strong> = X ÷ Y × 100. Por ejemplo, 36 es el 15 % de 240.</li>"
             "<li><strong>Variación %</strong> = (Y − X) ÷ X × 100. Por ejemplo, de 200 a 250 hay un aumento del 25 %.</li></ul>" + ES_PRIVATE_CALC,
        faqs=[("¿Cómo calculo un descuento?", "Usa «X % de Y» para saber cuánto te ahorras y réstalo del precio. Por ejemplo, el 20 % de 50 es 10, así que pagas 40."),
              ("¿Puedo usar decimales?", "Sí. Puedes escribir números como 12.5 o 12,5.")]),
    "word-counter": dict(
        name="Contador de palabras", desc="Cuenta palabras, caracteres, frases y párrafos, y calcula el tiempo de lectura.",
        title="Contador de palabras y caracteres online gratis | etoolbox", h1="Contador de palabras",
        intro="Cuenta al instante las palabras, los caracteres (con y sin espacios), las frases y los párrafos de cualquier texto, y calcula cuánto se tarda en leerlo. Ideal para trabajos, artículos y redes sociales.",
        body="<h2>Límites útiles</h2><ul><li><strong>Meta descripción de Google:</strong> unos 155 caracteres.</li><li><strong>Publicación en X (Twitter):</strong> 280 caracteres.</li><li><strong>Biografía de Instagram:</strong> 150 caracteres.</li></ul>"
             "<p>El tiempo de lectura se calcula a unas 238 palabras por minuto, y el tiempo para leerlo en voz alta, a unas 150.</p><p>Tu texto no se guarda ni se envía a ningún sitio.</p>",
        faqs=[("¿Cuenta bien en otros idiomas?", "Sí. Las palabras se separan por espacios, así que funciona con español, inglés, árabe y la mayoría de los idiomas."),
              ("¿Se guarda mi texto?", "No. Todo se cuenta en tu navegador.")]),
    "password-generator": dict(
        name="Generador de contraseñas", desc="Crea contraseñas seguras y aleatorias al instante.",
        title="Generador de contraseñas seguras y aleatorias gratis | etoolbox", h1="Generador de contraseñas seguras",
        intro="Crea contraseñas largas, aleatorias y difíciles de adivinar. Elige la longitud y los tipos de caracteres. Se generan en tu navegador con un generador criptográfico seguro y nunca se envían a ningún sitio.",
        body="<h2>Consejos para contraseñas seguras</h2><ul><li>Usa al menos 16 caracteres.</li><li>Usa una contraseña distinta para cada cuenta.</li><li>Guárdalas en un gestor de contraseñas y activa la verificación en dos pasos.</li></ul>",
        faqs=[("¿Es seguro generar contraseñas aquí?", "Sí. Se crean en tu dispositivo con el generador aleatorio seguro de tu navegador y no se envían ni se guardan."),
              ("¿Qué longitud debería tener?", "Al menos 16 caracteres. Cuanto más larga, más difícil de descifrar.")]),
    "background-remover": dict(
        name="Quitar fondo de imagen", desc="Elimina el fondo de una foto con IA, gratis y sin subirla.",
        title="Quitar fondo de imagen gratis con IA – Sin subir la foto | etoolbox", h1="Quitar el fondo de una imagen",
        intro="Elimina el fondo de cualquier foto con inteligencia artificial. Obtén un PNG transparente o cambia el fondo por un color liso o por la foto desenfocada. La IA funciona en tu navegador, así que tu foto nunca se sube.",
        body="<h2>Cómo quitar el fondo</h2><ol><li>Elige una foto (o pégala con Ctrl+V).</li><li>Espera unos segundos mientras la IA encuentra a la persona u objeto principal. La primera vez se descarga el modelo (unos 46 MB).</li>"
             "<li>Elige el nuevo fondo: transparente, color liso o desenfocado.</li><li>Descarga el resultado.</li></ol>"
             "<p>Para logotipos y firmas sobre fondo blanco, el método <strong>Color liso</strong> es más rápido y deja los bordes más nítidos.</p>",
        faqs=[("¿Mi foto se sube a algún servidor?", "No. El modelo de IA se ejecuta en tu navegador, así que la foto no sale de tu dispositivo."),
              ("¿Es gratis y sin marca de agua?", "Sí, la descarga es gratuita y sin marca de agua."),
              ("¿Por qué tarda la primera vez?", "El navegador descarga el modelo de IA una sola vez. Después, las siguientes fotos van mucho más rápido.")]),
    "wheel-spinner": dict(
        name="Ruleta aleatoria", desc="Gira una ruleta para elegir un ganador, un nombre o una opción al azar.",
        title="Ruleta aleatoria online – Gira la ruleta para sorteos y decisiones | etoolbox", h1="Ruleta aleatoria",
        intro="Escribe nombres u opciones, gira la ruleta y deja que el azar decida. Perfecta para sorteos, clases, juegos y decisiones difíciles. Puedes quitar al ganador después de cada giro y compartir tu ruleta con un enlace.",
        body="<h2>Cómo usar la ruleta</h2><ol><li>Escribe una opción por línea.</li><li>Pulsa <strong>Girar la ruleta</strong> o haz clic en ella.</li><li>Activa «Quitar al ganador» para sorteos con varios premios.</li></ol>"
             "<p>El resultado se elige con el generador aleatorio criptográfico de tu navegador, así que cada opción tiene exactamente la misma probabilidad.</p>",
        faqs=[("¿Es realmente aleatoria?", "Sí. Cada giro usa el generador aleatorio criptográfico de tu navegador, por lo que todas las opciones tienen la misma probabilidad."),
              ("¿Puedo compartir mi ruleta?", "Sí. Pulsa «Copiar enlace a esta ruleta» y envía el enlace; se abrirá con tus mismas opciones.")]),
})

L10N["ar"]["pages"].update({
    "age-calculator": dict(
        name="حاسبة العمر", desc="احسب عمرك بالسنوات والأشهر والأيام، والمدة المتبقية على عيد ميلادك.",
        title="حاسبة العمر – احسب عمرك بالسنوات والأشهر والأيام بدقة | etoolbox", h1="حاسبة العمر",
        intro="احسب عمرك بدقة بالسنوات والأشهر والأيام من تاريخ ميلادك. وستعرف أيضًا عدد الأيام التي عشتها، واليوم الذي وُلدت فيه، والمدة المتبقية على عيد ميلادك القادم.",
        body="<h2>كيف تحسب عمرك</h2><ol><li>اختر تاريخ ميلادك.</li><li>اترك التاريخ الثاني على اليوم، أو اختر تاريخًا آخر لتعرف عمرك في ذلك اليوم.</li><li>تظهر النتيجة فورًا.</li></ol>"
             "<p>تُحتسب السنوات الكبيسة. إذا وُلدت في 29 فبراير، فيُحسب عيد ميلادك في 1 مارس في السنوات غير الكبيسة.</p>"
             "<p>تريد عمرك بالتاريخ الهجري؟ استخدم <a href='/ar/hijri-date-converter/'>محوّل التاريخ الهجري</a> لمعرفة تاريخ ميلادك بالهجري.</p>" + AR_PRIVATE_CALC,
        faqs=[("كيف يُحسب العمر بدقة؟", "تُعدّ السنوات الكاملة منذ ولادتك، ثم الأشهر الكاملة منذ آخر عيد ميلاد، ثم الأيام المتبقية."),
              ("هل يمكنني حساب العمر في تاريخ مستقبلي؟", "نعم. غيّر التاريخ الثاني إلى أي يوم في المستقبل أو الماضي."),
              ("هل يُحفظ تاريخ ميلادي؟", "لا. يجري الحساب في متصفحك ولا يُرسَل إلى أي مكان.")]),
    "hijri-date-converter": dict(
        name="تحويل التاريخ الهجري", desc="حوّل التاريخ من الهجري إلى الميلادي والعكس وفق تقويم أم القرى.",
        title="تحويل التاريخ من هجري إلى ميلادي والعكس – تقويم أم القرى | etoolbox", h1="تحويل التاريخ الهجري والميلادي",
        intro="حوّل أي تاريخ من الهجري إلى الميلادي ومن الميلادي إلى الهجري وفق تقويم أم القرى المعتمد في المملكة العربية السعودية. اعرف تاريخ اليوم بالهجري، واليوم من الأسبوع، وبداية كل شهر في السنة الهجرية.",
        body="<h2>عن التقويم الهجري</h2><p>التقويم الهجري تقويم قمري: يبدأ كل شهر برؤية الهلال، ويكون 29 أو 30 يومًا، فتكون السنة الهجرية 354 أو 355 يومًا، أي أقصر من السنة الميلادية بنحو 11 يومًا. ولهذا يتقدّم رمضان والعيدان كل عام.</p>"
             "<p>يعتمد هذا المحوّل على <strong>تقويم أم القرى</strong>، التقويم الرسمي في المملكة العربية السعودية، والمحسوب مسبقًا وفق بيانات فلكية.</p>"
             "<p class='note'>تبدأ الأشهر في كثير من الدول والمجتمعات، ومنها رمضان والعيدان، برؤية الهلال، لذا قد يختلف التاريخ الفعلي في بلدك بيوم أو يومين. للمواعيد المهمة، راجع المسجد أو الجهة الدينية المحلية.</p>",
        faqs=[("ما تاريخ اليوم بالهجري؟", "يظهر في أعلى المحوّل، ويُحسب من تاريخ جهازك."),
              ("لماذا يختلف التاريخ عن تقويم المسجد بيوم؟", "تتبع هذه الأداة تقويم أم القرى، وحيث تبدأ الأشهر بالرؤية المحلية للهلال قد يختلف التاريخ بيوم أو يومين."),
              ("ما السنوات التي يمكن تحويلها؟", "السنوات الهجرية من 1300 إلى 1600، أي من 1883 إلى 2174 ميلاديًا تقريبًا.")]),
    "percentage-calculator": dict(
        name="حاسبة النسبة المئوية", desc="احسب النسبة المئوية من أي رقم، ونسبة رقم إلى آخر، ونسبة الزيادة أو النقصان.",
        title="حاسبة النسبة المئوية – حساب النسبة والخصم ونسبة التغيّر | etoolbox", h1="حاسبة النسبة المئوية",
        intro="احسب النسب المئوية فورًا: X% من أي رقم، وكم تمثل قيمة من قيمة أخرى، ونسبة الزيادة أو النقصان بين رقمين.",
        body="<h2>المعادلات</h2><ul><li><strong>X% من Y</strong> = X ÷ 100 × Y. مثال: 15% من 240 تساوي 36.</li><li><strong>X تساوي كم % من Y</strong> = X ÷ Y × 100. مثال: 36 تساوي 15% من 240.</li>"
             "<li><strong>نسبة التغيّر</strong> = (Y − X) ÷ X × 100. مثال: من 200 إلى 250 زيادة بنسبة 25%.</li></ul>" + AR_PRIVATE_CALC,
        faqs=[("كيف أحسب الخصم؟", "استخدم «X% من Y» لمعرفة قيمة الخصم ثم اطرحها من السعر. مثال: 20% من 50 تساوي 10، فتدفع 40."),
              ("هل يمكنني استخدام الكسور العشرية؟", "نعم، مثل 12.5.")]),
    "word-counter": dict(
        name="عدّاد الكلمات", desc="عُدّ الكلمات والأحرف والجمل والفقرات، واعرف مدة القراءة.",
        title="عداد الكلمات والحروف أونلاين مجانًا | etoolbox", h1="عدّاد الكلمات والحروف",
        intro="اعرف فورًا عدد الكلمات والأحرف (بالمسافات ومن دونها) والجمل والفقرات في أي نص، ومدة قراءته. مفيد للأبحاث والمقالات ومنشورات وسائل التواصل.",
        body="<h2>حدود مفيدة</h2><ul><li><strong>وصف الصفحة في Google:</strong> نحو 155 حرفًا.</li><li><strong>منشور على X (تويتر):</strong> 280 حرفًا.</li><li><strong>النبذة في Instagram:</strong> 150 حرفًا.</li></ul>"
             "<p>تُحسب مدة القراءة على أساس نحو 238 كلمة في الدقيقة، ومدة الإلقاء على أساس نحو 150 كلمة.</p><p>لا يُحفظ نصك ولا يُرسَل إلى أي مكان.</p>",
        faqs=[("هل يعمل مع النصوص العربية؟", "نعم. تُفصل الكلمات بالمسافات، فيعمل مع العربية والإنجليزية ومعظم اللغات."),
              ("هل يُحفظ نصي؟", "لا. يجري العدّ في متصفحك.")]),
    "password-generator": dict(
        name="مولّد كلمات المرور", desc="أنشئ كلمات مرور قوية وعشوائية فورًا.",
        title="مولد كلمات مرور قوية وعشوائية مجانًا | etoolbox", h1="مولّد كلمات المرور القوية",
        intro="أنشئ كلمات مرور طويلة وعشوائية يصعب تخمينها. اختر الطول وأنواع الأحرف. تُنشأ في متصفحك بمولّد عشوائي آمن تشفيريًا ولا تُرسَل إلى أي مكان.",
        body="<h2>نصائح لكلمات مرور آمنة</h2><ul><li>استخدم 16 حرفًا على الأقل.</li><li>استخدم كلمة مرور مختلفة لكل حساب.</li><li>احفظها في مدير كلمات مرور، وفعّل التحقق بخطوتين.</li></ul>",
        faqs=[("هل إنشاء كلمات المرور هنا آمن؟", "نعم. تُنشأ على جهازك بمولّد العشوائية الآمن في متصفحك، ولا تُرسَل ولا تُحفظ."),
              ("كم يجب أن يكون طولها؟", "16 حرفًا على الأقل. كلما كانت أطول كان كسرها أصعب.")]),
    "background-remover": dict(
        name="إزالة خلفية الصورة", desc="احذف خلفية أي صورة بالذكاء الاصطناعي مجانًا ومن دون رفعها.",
        title="إزالة خلفية الصورة مجانًا بالذكاء الاصطناعي – دون رفع الصورة | etoolbox", h1="إزالة خلفية الصورة",
        intro="احذف خلفية أي صورة بالذكاء الاصطناعي، واحصل على صورة PNG شفافة، أو ضع خلفية بلون واحد أو بنسخة مموّهة من الصورة. يعمل الذكاء الاصطناعي في متصفحك، فلا تُرفع صورتك أبدًا.",
        body="<h2>كيف تزيل الخلفية</h2><ol><li>اختر صورة (أو الصقها بـ Ctrl+V).</li><li>انتظر بضع ثوانٍ حتى يحدد الذكاء الاصطناعي الشخص أو العنصر الرئيسي. في المرة الأولى يُنزَّل النموذج (نحو 46 ميغابايت).</li>"
             "<li>اختر الخلفية الجديدة: شفافة أو بلون واحد أو مموّهة.</li><li>نزّل النتيجة.</li></ol>"
             "<p>للشعارات والتواقيع على خلفية بيضاء، تكون طريقة <strong>لون واحد</strong> أسرع وتعطي حوافَّ أوضح.</p>",
        faqs=[("هل تُرفع صورتي إلى خادم؟", "لا. يعمل نموذج الذكاء الاصطناعي في متصفحك، فلا تغادر الصورة جهازك."),
              ("هل الأداة مجانية ومن دون علامة مائية؟", "نعم، التنزيل مجاني ومن دون علامة مائية."),
              ("لماذا تستغرق وقتًا في المرة الأولى؟", "يُنزّل المتصفح نموذج الذكاء الاصطناعي مرة واحدة فقط، ثم تصبح الصور التالية أسرع بكثير.")]),
    "wheel-spinner": dict(
        name="عجلة الاختيار العشوائي", desc="أدر العجلة لاختيار فائز أو اسم أو خيار عشوائيًا.",
        title="عجلة الحظ – عجلة اختيار عشوائي للسحوبات والقرارات | etoolbox", h1="عجلة الاختيار العشوائي",
        intro="اكتب الأسماء أو الخيارات، ثم أدر العجلة ودع الصدفة تقرر. مناسبة للسحوبات والمسابقات والفصول الدراسية والقرارات الصعبة. يمكنك حذف الفائز بعد كل دورة ومشاركة عجلتك برابط.",
        body="<h2>كيف تستخدم العجلة</h2><ol><li>اكتب خيارًا في كل سطر.</li><li>اضغط <strong>أدر العجلة</strong> أو انقر عليها.</li><li>فعّل «حذف الفائز بعد كل دورة» للسحوبات ذات الجوائز المتعددة.</li></ol>"
             "<p>تُختار النتيجة بمولّد العشوائية التشفيري في متصفحك، فلكل خيار الفرصة نفسها تمامًا.</p>",
        faqs=[("هل الاختيار عشوائي فعلًا؟", "نعم. تستخدم كل دورة مولّد العشوائية التشفيري في متصفحك، فلكل الخيارات الفرصة نفسها."),
              ("هل يمكنني مشاركة عجلتي؟", "نعم. اضغط «نسخ رابط هذه العجلة» وأرسل الرابط، وستُفتح بالخيارات نفسها.")]),
})
