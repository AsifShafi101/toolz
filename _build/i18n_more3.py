# Spanish and Arabic pages, batch 3 (3 Dec 2026): finishes Phase 1 of the owner's checklist —
# PDF editor (sign PDF), JPG to PNG, WebP/image converter, Wi-Fi QR code and the online (scientific) calculator.

L10N["es"]["slugs"].update({"sign-pdf": "editor-pdf-firmar", "jpg-to-png": "jpg-a-png", "image-converter": "convertidor-webp",
                            "wifi-qr-code-generator": "codigo-qr-wifi", "scientific-calculator": "calculadora-online"})
L10N["ar"]["slugs"].update({s: s for s in ("sign-pdf", "jpg-to-png", "image-converter", "wifi-qr-code-generator", "scientific-calculator")})

L10N["es"]["ui"].update({
    # sign / edit PDF
    "1. Your signature": "1. Tu firma", "Draw": "Dibujar", "Type": "Escribir", "Upload": "Subir imagen", "Clear": "Borrar", "Your name": "Tu nombre",
    "Choose a photo of your signature": "Elige una foto de tu firma", "Sign on white paper, then take a photo": "Firma en un papel blanco y hazle una foto",
    "Remove white background": "Quitar el fondo blanco", "Ink colour": "Color de la tinta", "Blue-black": "Azul oscuro", "Black": "Negro", "Blue": "Azul",
    "Place signature": "Colocar firma", "2. Extras": "2. Extras", "(optional)": "(opcional)", "Add today's date": "Añadir la fecha de hoy", "Text or initials": "Texto o iniciales",
    "Place": "Colocar", "3. Save": "3. Guardar", "Download signed PDF": "Descargar PDF firmado", "Choose a PDF to see its pages here.": "Elige un PDF para ver aquí sus páginas.",
    "Signature type": "Tipo de firma", "Draw your signature here": "Dibuja aquí tu firma", "e.g. Sarah Jones": "p. ej., Lucía García", "e.g. SJ or your printed name": "p. ej., LG o tu nombre en mayúsculas",
    "Draw your signature in the box first.": "Primero dibuja tu firma en el recuadro.", "Type your name first.": "Primero escribe tu nombre.",
    "Choose an image of your signature first.": "Primero elige una imagen de tu firma.", "Now click on the page where it should go.": "Ahora haz clic en el lugar de la página donde debe ir.",
    "Type the text to add first (e.g. your name or initials).": "Primero escribe el texto que quieres añadir (por ejemplo, tu nombre o tus iniciales).",
    "Your signature": "Tu firma", "Added text": "Texto añadido", "Remove": "Quitar", "Page": "Página", "Opening…": "Abriendo…", "Saving…": "Guardando…",
    "Drag to move, use the corner to resize, × to remove. Add more or click Download signed PDF.": "Arrastra para mover, usa la esquina para cambiar el tamaño y × para quitar. Añade más o pulsa «Descargar PDF firmado».",
    "Create your signature, click 'Place signature', then click on the page.": "Crea tu firma, pulsa «Colocar firma» y haz clic en la página.",
    "This PDF is password-protected. Unlock it first.": "Este PDF está protegido con contraseña. Desbloquéalo primero.", "This file couldn't be opened as a PDF.": "Este archivo no se ha podido abrir como PDF.",
    "Couldn't save: ": "No se ha podido guardar: ", "Please choose a PDF file.": "Elige un archivo PDF.",
    # Wi-Fi QR
    "Network name (SSID)": "Nombre de la red (SSID)", "Security": "Seguridad", "WPA / WPA2 / WPA3": "WPA / WPA2 / WPA3", "WEP (old)": "WEP (antigua)", "No password": "Sin contraseña",
    "Password": "Contraseña", "Hidden network": "Red oculta", "e.g. CornerCafe-Guest": "p. ej., CafeteriaCentro-Invitados", "Wi-Fi password": "Contraseña del wifi",
    # calculator
    "Calculation": "Cálculo", "Copy answer": "Copiar resultado", "History": "Historial", "Table of values": "Tabla de valores", "Start": "Inicio", "End": "Fin", "Step": "Paso",
    "Make table": "Crear tabla", "e.g. 3/4 + 2√8 or sin(30)": "p. ej., 3/4 + 2√8 o sin(30)", "Angle unit": "Unidad de ángulo",
    "Can't divide by zero": "No se puede dividir entre cero", "The expression isn't finished": "La expresión no está completa", "Use x only in the table of values": "Usa x solo en la tabla de valores",
    "Something is missing before '": "Falta algo antes de '", "Check the brackets near '": "Revisa los paréntesis cerca de '", "Can't take the square root of a negative number": "No se puede calcular la raíz cuadrada de un número negativo",
    "Unknown function ": "Función desconocida: ", "That factorial is too large": "Ese factorial es demasiado grande", "Type a calculation": "Escribe un cálculo",
    "That isn't a real number": "No es un número real", "The answer is too large": "El resultado es demasiado grande", "Memory: ": "Memoria: ", "Memory cleared": "Memoria borrada", "Copied ": "Copiado: ",
})
L10N["ar"]["ui"].update({
    "1. Your signature": "1. توقيعك", "Draw": "رسم", "Type": "كتابة", "Upload": "رفع صورة", "Clear": "مسح", "Your name": "اسمك", "Choose a photo of your signature": "اختر صورة لتوقيعك",
    "Sign on white paper, then take a photo": "وقّع على ورقة بيضاء ثم صوّرها", "Remove white background": "إزالة الخلفية البيضاء", "Ink colour": "لون الحبر", "Blue-black": "أزرق داكن", "Black": "أسود", "Blue": "أزرق",
    "Place signature": "ضع التوقيع", "2. Extras": "2. إضافات", "(optional)": "(اختياري)", "Add today's date": "أضف تاريخ اليوم", "Text or initials": "نص أو أحرف أولى", "Place": "ضع",
    "3. Save": "3. الحفظ", "Download signed PDF": "تنزيل PDF الموقّع", "Choose a PDF to see its pages here.": "اختر ملف PDF لعرض صفحاته هنا.", "Signature type": "نوع التوقيع",
    "Draw your signature here": "ارسم توقيعك هنا", "e.g. Sarah Jones": "مثال: سارة أحمد", "e.g. SJ or your printed name": "مثال: س.أ أو اسمك بخط واضح",
    "Draw your signature in the box first.": "ارسم توقيعك في المربع أولًا.", "Type your name first.": "اكتب اسمك أولًا.", "Choose an image of your signature first.": "اختر صورة توقيعك أولًا.",
    "Now click on the page where it should go.": "انقر الآن على المكان المطلوب في الصفحة.", "Type the text to add first (e.g. your name or initials).": "اكتب النص الذي تريد إضافته أولًا (مثل اسمك أو أحرفك الأولى).",
    "Your signature": "توقيعك", "Added text": "نص مضاف", "Remove": "إزالة", "Page": "صفحة", "Opening…": "جارٍ الفتح…", "Saving…": "جارٍ الحفظ…",
    "Drag to move, use the corner to resize, × to remove. Add more or click Download signed PDF.": "اسحب للتحريك، واستخدم الزاوية لتغيير الحجم، و× للإزالة. أضف المزيد أو اضغط «تنزيل PDF الموقّع».",
    "Create your signature, click 'Place signature', then click on the page.": "أنشئ توقيعك، ثم اضغط «ضع التوقيع»، ثم انقر على الصفحة.",
    "This PDF is password-protected. Unlock it first.": "ملف PDF هذا محمي بكلمة مرور. افتح قفله أولًا.", "This file couldn't be opened as a PDF.": "تعذّر فتح هذا الملف بصيغة PDF.",
    "Couldn't save: ": "تعذّر الحفظ: ", "Please choose a PDF file.": "اختر ملف PDF.",
    "Network name (SSID)": "اسم الشبكة (SSID)", "Security": "الحماية", "WPA / WPA2 / WPA3": "WPA / WPA2 / WPA3", "WEP (old)": "WEP (قديم)", "No password": "بدون كلمة مرور",
    "Password": "كلمة المرور", "Hidden network": "شبكة مخفية", "e.g. CornerCafe-Guest": "مثال: Cafe-Guest", "Wi-Fi password": "كلمة مرور الواي فاي",
    "Calculation": "العملية الحسابية", "Copy answer": "نسخ الناتج", "History": "السجل", "Table of values": "جدول القيم", "Start": "البداية", "End": "النهاية", "Step": "الخطوة",
    "Make table": "إنشاء الجدول", "e.g. 3/4 + 2√8 or sin(30)": "مثال: 3/4 + 2√8 أو sin(30)", "Angle unit": "وحدة الزاوية",
    "Can't divide by zero": "لا يمكن القسمة على صفر", "The expression isn't finished": "العملية غير مكتملة", "Use x only in the table of values": "استخدم x في جدول القيم فقط",
    "Something is missing before '": "ينقص شيء قبل '", "Check the brackets near '": "تحقق من الأقواس قرب '", "Can't take the square root of a negative number": "لا يمكن حساب الجذر التربيعي لعدد سالب",
    "Unknown function ": "دالة غير معروفة: ", "That factorial is too large": "المضروب كبير جدًا", "Type a calculation": "اكتب عملية حسابية", "That isn't a real number": "الناتج ليس عددًا حقيقيًا",
    "The answer is too large": "الناتج كبير جدًا", "Memory: ": "الذاكرة: ", "Memory cleared": "مُسحت الذاكرة", "Copied ": "تم النسخ: ",
})

L10N["es"]["pages"].update({
    "sign-pdf": dict(name="Editor de PDF: firmar y añadir texto", desc="Firma un PDF y añade texto, iniciales o la fecha en cualquier lugar.",
        title="Editor de PDF online gratis – Firmar PDF y añadir texto sin subirlo | etoolbox", h1="Editor de PDF: firmar y añadir texto",
        intro="Dibuja, escribe o sube tu firma y colócala en cualquier lugar de un PDF. Añade también texto, tus iniciales o la fecha de hoy. Es gratis, no necesitas cuenta y tu documento nunca sale de tu dispositivo.",
        body="<h2>Cómo firmar y editar un PDF</h2><ol><li>Elige tu PDF.</li><li>Crea tu firma: dibújala, escríbela o sube una foto.</li><li>Pulsa <strong>Colocar firma</strong> y haz clic en la página. Arrastra para moverla y usa la esquina para cambiar el tamaño.</li>"
             "<li>Añade texto o la fecha si lo necesitas y pulsa <strong>Descargar PDF firmado</strong>.</li></ol>"
             "<p>¿Necesitas más? También puedes <a href='/es/rotar-pdf/'>girar páginas</a>, <a href='/es/unir-pdf/'>unir PDF</a> o <a href='/es/dividir-pdf/'>dividir PDF</a>.</p>"
             "<p class='note'>Esta firma es una imagen colocada en el PDF (firma electrónica simple). Para trámites que exigen firma electrónica cualificada o certificado digital, usa el sistema oficial correspondiente.</p>",
        faqs=[("¿Es legal firmar un PDF así?", "Para muchos documentos cotidianos, sí. Algunos trámites oficiales exigen un certificado digital o una firma electrónica cualificada."),
              ("¿Se sube mi documento?", "No. Todo se hace en tu navegador.")]),
    "jpg-to-png": dict(name="JPG a PNG", desc="Convierte imágenes JPG a PNG al instante, sin subirlas.",
        title="Convertir JPG a PNG gratis – Sin subir tus imágenes | etoolbox", h1="Convertir JPG a PNG",
        intro="Convierte una o varias imágenes JPG a PNG al instante. La conversión se hace en tu navegador, así que tus fotos nunca se suben.",
        body="<h2>¿Cuándo usar PNG?</h2><ul><li>Para logotipos, capturas de pantalla e imágenes con texto, porque no pierden nitidez.</li><li>Para editar una imagen varias veces sin que pierda calidad.</li></ul><p>Las fotos suelen ocupar menos en JPG. Para el paso contrario, usa <a href='/es/png-a-jpg/'>PNG a JPG</a>.</p>",
        faqs=[("¿Pierde calidad?", "No. PNG guarda la imagen sin compresión con pérdida."), ("¿Puedo convertir varias a la vez?", "Sí. Elige varias imágenes y descárgalas juntas.")]),
    "image-converter": dict(name="Convertidor WebP", desc="Convierte entre WebP, JPG y PNG en tu navegador.",
        title="Convertidor WebP – WebP a JPG, JPG a WebP y PNG gratis | etoolbox", h1="Convertidor de imágenes WebP, JPG y PNG",
        intro="Convierte imágenes entre WebP, JPG y PNG: de WebP a JPG para poder abrirlas en cualquier sitio, o a WebP para que tu web cargue más rápido. Varias a la vez y sin subirlas.",
        body="<h2>¿Qué es WebP?</h2><p>WebP es un formato de imagen moderno que ocupa mucho menos que JPG o PNG con una calidad similar. Es ideal para páginas web, pero algunos programas antiguos no lo abren: en ese caso, conviértelo a JPG o PNG.</p>",
        faqs=[("¿Cómo convierto WebP a JPG?", "Elige tus imágenes WebP, selecciona JPG como formato de salida y descárgalas."), ("¿Se suben mis imágenes?", "No. Se convierten en tu dispositivo.")]),
    "wifi-qr-code-generator": dict(name="Código QR para wifi", desc="Crea un código QR para que tus invitados se conecten al wifi sin escribir la contraseña.",
        title="Generador de código QR para wifi gratis – Conéctate sin contraseña | etoolbox", h1="Código QR para wifi",
        intro="Crea un código QR para tu red wifi. Tus invitados o clientes solo tienen que escanearlo con la cámara del móvil para conectarse, sin escribir la contraseña. Ideal para casas, cafeterías y oficinas.",
        body="<h2>Cómo crear el QR del wifi</h2><ol><li>Escribe el nombre de la red (SSID) exactamente como aparece.</li><li>Elige el tipo de seguridad (normalmente WPA/WPA2) y escribe la contraseña.</li><li>Descarga el código e imprímelo.</li></ol><p>La contraseña no se envía a ningún sitio: el código se genera en tu navegador.</p>",
        faqs=[("¿Funciona con iPhone y Android?", "Sí. Las cámaras de los móviles actuales reconocen los códigos QR de wifi."), ("¿Es seguro?", "El código contiene la contraseña, así que ponlo solo donde quieras que la gente se conecte.")]),
    "scientific-calculator": dict(name="Calculadora online", desc="Calculadora científica con trigonometría, logaritmos, memoria, historial y tabla de valores.",
        title="Calculadora online gratis – Calculadora científica con historial | etoolbox", h1="Calculadora online",
        intro="Calculadora científica gratuita: suma, resta, porcentajes, potencias, raíces, trigonometría en grados o radianes, logaritmos, factoriales y combinatoria. Con memoria, historial y tabla de valores de funciones.",
        body="<h2>Consejos</h2><ul><li>Escribe cálculos completos, como <code>3/4 + 2√8</code>, y pulsa Intro.</li><li>Cambia entre grados (DEG) y radianes (RAD) para las funciones trigonométricas.</li><li>Usa <strong>Ans</strong> para reutilizar el último resultado.</li></ul>",
        faqs=[("¿Respeta el orden de las operaciones?", "Sí. Primero paréntesis, luego potencias, multiplicaciones y divisiones, y por último sumas y restas."), ("¿Funciona en el móvil?", "Sí, también con el teclado.")]),
})
L10N["ar"]["pages"].update({
    "sign-pdf": dict(name="محرر PDF: توقيع وإضافة نص", desc="وقّع ملف PDF وأضف نصًا أو أحرفًا أولى أو التاريخ في أي مكان.",
        title="محرر PDF أونلاين مجانًا – توقيع PDF وإضافة نص دون رفع | etoolbox", h1="محرر PDF: توقيع وإضافة نص",
        intro="ارسم توقيعك أو اكتبه أو ارفع صورته، وضعه في أي مكان من ملف PDF. أضف أيضًا نصًا أو أحرفك الأولى أو تاريخ اليوم. مجاني ولا يحتاج إلى حساب، ولا يغادر مستندك جهازك.",
        body="<h2>كيف توقّع ملف PDF وتعدّله</h2><ol><li>اختر ملف PDF.</li><li>أنشئ توقيعك: ارسمه أو اكتبه أو ارفع صورته.</li><li>اضغط <strong>ضع التوقيع</strong> ثم انقر على الصفحة. اسحب لتحريكه واستخدم الزاوية لتغيير حجمه.</li>"
             "<li>أضف نصًا أو التاريخ إن أردت، ثم اضغط <strong>تنزيل PDF الموقّع</strong>.</li></ol>"
             "<p>تحتاج إلى المزيد؟ يمكنك أيضًا <a href='/ar/rotate-pdf/'>تدوير الصفحات</a> و<a href='/ar/merge-pdf/'>دمج ملفات PDF</a> و<a href='/ar/split-pdf/'>تقسيم PDF</a>.</p>"
             "<p class='note'>هذا التوقيع صورة توضع على الملف (توقيع إلكتروني بسيط). بعض المعاملات الرسمية تتطلب توقيعًا رقميًا معتمدًا عبر الجهة الرسمية.</p>",
        faqs=[("هل هذا التوقيع مقبول قانونيًا؟", "مقبول في كثير من المستندات اليومية، لكن بعض المعاملات الرسمية تتطلب توقيعًا رقميًا معتمدًا."), ("هل يُرفع مستندي؟", "لا. يجري كل شيء في متصفحك.")]),
    "jpg-to-png": dict(name="تحويل JPG إلى PNG", desc="حوّل صور JPG إلى PNG فورًا دون رفعها.",
        title="تحويل JPG إلى PNG مجانًا – دون رفع الصور | etoolbox", h1="تحويل JPG إلى PNG",
        intro="حوّل صورة JPG أو عدة صور إلى PNG فورًا. يجري التحويل في متصفحك، فلا تُرفع صورك أبدًا.",
        body="<h2>متى تستخدم PNG؟</h2><ul><li>للشعارات ولقطات الشاشة والصور التي تحتوي على نص، لأنها تبقى واضحة.</li><li>عند تعديل الصورة عدة مرات دون فقدان الجودة.</li></ul><p>للتحويل العكسي استخدم <a href='/ar/png-to-jpg/'>تحويل PNG إلى JPG</a>.</p>",
        faqs=[("هل تقل الجودة؟", "لا. يحفظ PNG الصورة دون ضغط يفقدها الجودة."), ("هل يمكن تحويل عدة صور معًا؟", "نعم. اختر عدة صور ونزّلها معًا.")]),
    "image-converter": dict(name="محوّل WebP", desc="حوّل الصور بين WebP وJPG وPNG في متصفحك.",
        title="تحويل WebP إلى JPG وJPG إلى WebP وPNG مجانًا | etoolbox", h1="محوّل صور WebP وJPG وPNG",
        intro="حوّل الصور بين WebP وJPG وPNG: من WebP إلى JPG لفتحها في أي برنامج، أو إلى WebP لتسريع موقعك. عدة صور معًا ودون رفعها.",
        body="<h2>ما هي صيغة WebP؟</h2><p>WebP صيغة صور حديثة حجمها أصغر بكثير من JPG وPNG بجودة مشابهة، وهي مثالية للمواقع. لكن بعض البرامج القديمة لا تفتحها، وعندها حوّلها إلى JPG أو PNG.</p>",
        faqs=[("كيف أحوّل WebP إلى JPG؟", "اختر صور WebP، وحدّد JPG صيغةً للإخراج، ثم نزّلها."), ("هل تُرفع صوري؟", "لا. تُحوَّل على جهازك.")]),
    "wifi-qr-code-generator": dict(name="رمز QR للواي فاي", desc="أنشئ رمز QR ليتصل ضيوفك بالواي فاي دون كتابة كلمة المرور.",
        title="إنشاء رمز QR للواي فاي مجانًا – اتصال دون كلمة مرور | etoolbox", h1="رمز QR لشبكة الواي فاي",
        intro="أنشئ رمز QR لشبكة الواي فاي. يكفي أن يمسحه ضيوفك أو زبائنك بكاميرا الجوال ليتصلوا دون كتابة كلمة المرور. مثالي للمنازل والمقاهي والمكاتب.",
        body="<h2>كيف تنشئ رمز الواي فاي</h2><ol><li>اكتب اسم الشبكة (SSID) كما يظهر تمامًا.</li><li>اختر نوع الحماية (غالبًا WPA/WPA2) واكتب كلمة المرور.</li><li>نزّل الرمز واطبعه.</li></ol><p>لا تُرسَل كلمة المرور إلى أي مكان، فالرمز يُنشأ في متصفحك.</p>",
        faqs=[("هل يعمل مع iPhone وAndroid؟", "نعم. تتعرّف كاميرات الجوالات الحديثة على رموز QR للواي فاي."), ("هل هو آمن؟", "يحتوي الرمز على كلمة المرور، فضعه فقط حيث تريد أن يتصل الناس.")]),
    "scientific-calculator": dict(name="آلة حاسبة أونلاين", desc="آلة حاسبة علمية مع دوال مثلثية ولوغاريتمات وذاكرة وسجل وجدول قيم.",
        title="آلة حاسبة أونلاين مجانية – حاسبة علمية مع سجل | etoolbox", h1="آلة حاسبة أونلاين",
        intro="آلة حاسبة علمية مجانية: الجمع والطرح والنسب المئوية والأسس والجذور والدوال المثلثية بالدرجات أو الراديان واللوغاريتمات والمضروب والتوافيق، مع ذاكرة وسجل وجدول قيم للدوال.",
        body="<h2>نصائح</h2><ul><li>اكتب العملية كاملة، مثل <code>3/4 + 2√8</code>، ثم اضغط Enter.</li><li>بدّل بين الدرجات (DEG) والراديان (RAD) للدوال المثلثية.</li><li>استخدم <strong>Ans</strong> لإعادة استخدام آخر ناتج.</li></ul>",
        faqs=[("هل تحترم ترتيب العمليات؟", "نعم: الأقواس أولًا، ثم الأسس، ثم الضرب والقسمة، ثم الجمع والطرح."), ("هل تعمل على الجوال؟", "نعم، ومع لوحة المفاتيح أيضًا.")]),
})
