# Phase 6 translations: video to MP3, HEIC to JPG, protect/unlock PDF, pregnancy due date and ovulation (es + ar).

_S11 = {"video-to-mp3": "convertir-video-a-mp3", "heic-to-jpg": "heic-a-jpg", "protect-pdf": "proteger-pdf", "unlock-pdf": "desbloquear-pdf",
        "pregnancy-due-date-calculator": "calculadora-embarazo", "ovulation-calculator": "calculadora-ovulacion"}
L10N["es"]["slugs"].update(_S11)
L10N["ar"]["slugs"].update({s: s for s in _S11})

_P11 = [
    # Video to MP3
    ("Choose a video or drop it here", "Elige un vídeo o arrástralo aquí", "اختر فيديو أو اسحبه إلى هنا"),
    ("MP4, MOV, MKV, WebM, AVI* or audio files · any length · never uploaded", "MP4, MOV, MKV, WebM, AVI* o audio · cualquier duración · sin subirlo", "MP4 أو MOV أو MKV أو WebM أو AVI* أو ملفات صوت · أي مدة · لا يُرفع أبدًا"),
    ("MP3 quality", "Calidad del MP3", "جودة MP3"), ("96 kbps · speech, smallest", "96 kbps · voz, el más ligero", "96 kbps · للكلام، الأصغر حجمًا"),
    ("128 kbps · recommended", "128 kbps · recomendado", "128 kbps · موصى به"), ("192 kbps · high", "192 kbps · alta", "192 kbps · عالية"), ("320 kbps · best for music", "320 kbps · la mejor para música", "320 kbps · الأفضل للموسيقى"),
    ("Channels", "Canales", "القنوات"), ("Stereo", "Estéreo", "ستيريو"), ("Mono · talks, half size", "Mono · charlas, la mitad de tamaño", "أحادي · للمحاضرات، نصف الحجم"),
    ("Cut a section (optional)", "Recortar un tramo (opcional)", "قص جزء (اختياري)"), ("Start at", "Empieza en", "البداية عند"), ("End at", "Termina en", "النهاية عند"),
    ("e.g. 0:30", "p. ej. 0:30", "مثلًا 0:30"), ("e.g. 1:02:45", "p. ej. 1:02:45", "مثلًا 1:02:45"),
    ("Convert to MP3", "Convertir a MP3", "تحويل إلى MP3"), ("Cancel", "Cancelar", "إلغاء"), ("Your MP3", "Tu MP3", "ملف MP3"),
    ("Your audio will appear here, ready to play and download.", "Tu audio aparecerá aquí, listo para escuchar y descargar.", "سيظهر الصوت هنا جاهزًا للتشغيل والتنزيل."), ("Download MP3", "Descargar MP3", "تنزيل MP3"),
    ("Your browser can't decode audio here yet. Please use the latest Chrome, Edge or Firefox (or Safari 26+).", "Tu navegador aún no puede decodificar audio aquí. Usa la última versión de Chrome, Edge o Firefox (o Safari 26+).", "لا يستطيع متصفحك فك ترميز الصوت هنا بعد. استخدم أحدث إصدار من Chrome أو Edge أو Firefox (أو Safari 26+)."),
    ("Reading {f}…", "Leyendo {f}…", "جارٍ قراءة {f}…"), ("This file has no audio track.", "Este archivo no tiene pista de audio.", "هذا الملف لا يحتوي على مسار صوتي."), ("{t} long", "dura {t}", "المدة {t}"),
    ("Ready. Choose a quality and press Convert to MP3.", "Listo. Elige la calidad y pulsa Convertir a MP3.", "جاهز. اختر الجودة واضغط تحويل إلى MP3."),
    ("Couldn't read this file. Try an MP4, MOV, MKV, WebM, M4A, WAV or OGG file.", "No se ha podido leer este archivo. Prueba con un MP4, MOV, MKV, WebM, M4A, WAV u OGG.", "تعذرت قراءة هذا الملف. جرّب ملف MP4 أو MOV أو MKV أو WebM أو M4A أو WAV أو OGG."),
    ("MP3 will be about {s}.", "El MP3 ocupará unos {s}.", "سيكون حجم MP3 نحو {s}."), ("Use times like 1:30 or 1:02:45.", "Usa tiempos como 1:30 o 1:02:45.", "اكتب الوقت هكذا: 1:30 أو 1:02:45."),
    ("The end time must be after the start time.", "El final debe ser posterior al inicio.", "يجب أن يكون وقت النهاية بعد وقت البداية."),
    ("Converting… keep this tab open.", "Convirtiendo… no cierres esta pestaña.", "جارٍ التحويل… أبقِ هذه الصفحة مفتوحة."), ("Converting…", "Convirtiendo…", "جارٍ التحويل…"),
    ("about {t} left", "quedan unos {t}", "متبقٍ نحو {t}"), ("keep this tab open.", "no cierres esta pestaña.", "أبقِ هذه الصفحة مفتوحة."), ("converted in {t}", "convertido en {t}", "تم التحويل في {t}"),
    ("Done! Your MP3 is ready.", "¡Listo! Tu MP3 está preparado.", "تم! ملف MP3 جاهز."), ("Cancelled.", "Cancelado.", "تم الإلغاء."),
    ("Sorry, this file couldn't be converted. It may use an audio format your browser can't decode. Try the latest Chrome or Edge.", "Lo sentimos, no se ha podido convertir este archivo. Puede que use un formato de audio que tu navegador no decodifica. Prueba con la última versión de Chrome o Edge.", "عذرًا، تعذر تحويل هذا الملف. قد يستخدم صيغة صوت لا يدعمها متصفحك. جرّب أحدث إصدار من Chrome أو Edge."),
    # HEIC to JPG
    ("Choose HEIC photos or drop them here", "Elige fotos HEIC o arrástralas aquí", "اختر صور HEIC أو اسحبها إلى هنا"),
    (".HEIC or .HEIF · up to 50 at a time · never uploaded", ".HEIC o .HEIF · hasta 50 a la vez · sin subirlas", "‎.HEIC أو ‎.HEIF · حتى 50 صورة · لا تُرفع أبدًا"),
    ("JPG (smaller, works everywhere)", "JPG (más ligero, funciona en todas partes)", "JPG (أصغر حجمًا ويعمل في كل مكان)"), ("PNG (lossless)", "PNG (sin pérdida)", "PNG (بدون فقدان الجودة)"),
    ("Converted photos", "Fotos convertidas", "الصور المحوّلة"), ("Your JPGs will appear here.", "Tus JPG aparecerán aquí.", "ستظهر صور JPG هنا."),
    ("Couldn't load the HEIC decoder.", "No se ha podido cargar el decodificador HEIC.", "تعذر تحميل أداة فك HEIC."),
    ("Please choose .HEIC or .HEIF photos (the format iPhones use).", "Elige fotos .HEIC o .HEIF (el formato del iPhone).", "اختر صورًا بصيغة ‎.HEIC أو ‎.HEIF (صيغة صور الآيفون)."),
    ("Loading the converter…", "Cargando el conversor…", "جارٍ تحميل المحوّل…"), ("Converting {i} of {n}…", "Convirtiendo {i} de {n}…", "جارٍ تحويل {i} من {n}…"),
    ("Couldn't convert this file.", "No se ha podido convertir este archivo.", "تعذر تحويل هذا الملف."), ("Done. {x} converted.", "Listo. {x} convertidas.", "تم. حُوّلت {x}."),
    # Protect / unlock PDF
    ("Repeat password", "Repite la contraseña", "أعد كتابة كلمة المرور"), ("Show password", "Mostrar contraseña", "إظهار كلمة المرور"),
    ("Permissions (optional)", "Permisos (opcional)", "الأذونات (اختياري)"), ("What people can do after opening the PDF with the password:", "Lo que se puede hacer tras abrir el PDF con la contraseña:", "ما يمكن فعله بعد فتح الملف بكلمة المرور:"),
    ("Allow printing", "Permitir imprimir", "السماح بالطباعة"), ("Allow copying text and images", "Permitir copiar texto e imágenes", "السماح بنسخ النصوص والصور"), ("Allow editing and changing pages", "Permitir editar y cambiar páginas", "السماح بالتعديل وتغيير الصفحات"),
    ("Owner password", "Contraseña de propietario", "كلمة مرور المالك"),
    ("(optional: lets you change permissions later; we create a random one if empty)", "(opcional: te permite cambiar los permisos más tarde; si la dejas vacía creamos una aleatoria)", "(اختياري: تتيح لك تغيير الأذونات لاحقًا؛ إن تركتها فارغة ننشئ واحدة عشوائية)"),
    ("Protect PDF", "Proteger PDF", "حماية PDF"), ("PDF password", "Contraseña del PDF", "كلمة مرور PDF"), ("Unlock PDF", "Desbloquear PDF", "فك حماية PDF"),
    ("Only unlock PDFs that belong to you or that you're allowed to open. This tool doesn't guess or crack passwords.", "Desbloquea solo PDF que sean tuyos o que tengas permiso para abrir. Esta herramienta no adivina ni rompe contraseñas.", "لا تفك حماية إلا ملفات PDF التي تملكها أو المسموح لك بفتحها. هذه الأداة لا تخمّن كلمات المرور ولا تكسرها."),
    ("The password you use to open it", "La contraseña con la que lo abres", "كلمة المرور التي تفتح بها الملف"),
    ("This PDF already has a password. Remove it first with Unlock PDF, then protect it again.", "Este PDF ya tiene contraseña. Quítala primero con Desbloquear PDF y vuelve a protegerlo.", "هذا الملف محمي بكلمة مرور بالفعل. أزلها أولًا بأداة فك حماية PDF ثم احمِه من جديد."),
    ("Use a password of at least 4 characters (longer is safer).", "Usa una contraseña de al menos 4 caracteres (cuanto más larga, más segura).", "استخدم كلمة مرور من 4 أحرف على الأقل (الأطول أكثر أمانًا)."),
    ("The two passwords don't match.", "Las dos contraseñas no coinciden.", "كلمتا المرور غير متطابقتين."), ("Encrypting…", "Cifrando…", "جارٍ التشفير…"),
    ("Couldn't protect this PDF:", "No se ha podido proteger este PDF:", "تعذرت حماية هذا الملف:"),
    ("Protected with AES-256. Keep the password safe: it can't be recovered.", "Protegido con AES-256. Guarda bien la contraseña: no se puede recuperar.", "تمت الحماية بتشفير AES-256. احتفظ بكلمة المرور في مكان آمن، فلا يمكن استرجاعها."),
    ("password-protected", "protegido con contraseña", "محمي بكلمة مرور"), ("not protected", "sin proteger", "غير محمي"),
    ("This PDF isn't password-protected, so there's nothing to remove.", "Este PDF no tiene contraseña, así que no hay nada que quitar.", "هذا الملف غير محمي بكلمة مرور، فلا يوجد ما يُزال."),
    ("This PDF opens without a password but has restrictions (printing, copying or editing). Click Unlock to remove them.", "Este PDF se abre sin contraseña pero tiene restricciones (imprimir, copiar o editar). Pulsa Desbloquear para quitarlas.", "يُفتح هذا الملف دون كلمة مرور لكن عليه قيود (الطباعة أو النسخ أو التعديل). اضغط فك الحماية لإزالتها."),
    ("Unlocking…", "Desbloqueando…", "جارٍ فك الحماية…"), ("That password isn't right. Check it and try again.", "La contraseña no es correcta. Revísala y vuelve a intentarlo.", "كلمة المرور غير صحيحة. تحقق منها وحاول مرة أخرى."),
    ("The password and restrictions have been removed from this copy.", "Se han quitado la contraseña y las restricciones de esta copia.", "أُزيلت كلمة المرور والقيود من هذه النسخة."),
    # Pregnancy
    ("Calculate from", "Calcular a partir de", "الحساب بناءً على"), ("First day of my last period", "Primer día de mi última regla", "أول يوم من آخر دورة شهرية"),
    ("Conception date", "Fecha de concepción", "تاريخ الإخصاب"), ("IVF transfer (5-day embryo)", "Transferencia FIV (embrión de 5 días)", "نقل أطفال الأنابيب (جنين بعمر 5 أيام)"),
    ("IVF transfer (3-day embryo)", "Transferencia FIV (embrión de 3 días)", "نقل أطفال الأنابيب (جنين بعمر 3 أيام)"), ("I know my due date (from a scan)", "Ya sé mi fecha de parto (por ecografía)", "أعرف موعد الولادة (من السونار)"),
    ("Average cycle length", "Duración media del ciclo", "متوسط طول الدورة"), ("(days, usually 28)", "(días, normalmente 28)", "(أيام، عادةً 28)"),
    ("This is an estimate. Your midwife will confirm your due date at your dating scan.", "Es una estimación. Tu médico o matrona confirmará la fecha probable de parto con la primera ecografía.", "هذا تقدير فقط. سيؤكد طبيبك موعد الولادة المتوقع من خلال السونار."),
    ("First-trimester scan", "Ecografía del primer trimestre", "سونار الثلث الأول"), ("Usually between 11 and 14 weeks", "Normalmente entre las semanas 11 y 14", "عادةً بين الأسبوع 11 و14"),
    ("Second trimester begins", "Empieza el segundo trimestre", "بداية الثلث الثاني"), ("{w} weeks", "Semana {w}", "الأسبوع {w}"),
    ("Anatomy scan", "Ecografía morfológica", "سونار التشوهات (المورفولوجي)"), ("Usually between 18 and 22 weeks", "Normalmente entre las semanas 18 y 22", "عادةً بين الأسبوع 18 و22"),
    ("Gestational diabetes test", "Prueba de diabetes gestacional", "فحص سكري الحمل"), ("Often between 24 and 28 weeks", "A menudo entre las semanas 24 y 28", "غالبًا بين الأسبوع 24 و28"),
    ("Third trimester begins", "Empieza el tercer trimestre", "بداية الثلث الثالث"), ("Full term", "Embarazo a término", "اكتمال الحمل"), ("Estimated due date", "Fecha probable de parto", "موعد الولادة المتوقع"),
    ("Enter a date to see your due date.", "Introduce una fecha para ver tu fecha de parto.", "أدخل تاريخًا لمعرفة موعد الولادة."),
    ("first day of your last period", "primer día de tu última regla", "أول يوم من آخر دورة"), ("conception date", "fecha de concepción", "تاريخ الإخصاب"),
    ("embryo transfer date", "fecha de transferencia del embrión", "تاريخ نقل الجنين"), ("due date", "fecha de parto", "موعد الولادة"),
    ("That date gives a pregnancy of less than 0 weeks today. Please check the {x}.", "Con esa fecha el embarazo tendría menos de 0 semanas hoy. Revisa la {x}.", "هذا التاريخ يعني حملًا أقل من 0 أسبوع اليوم. تحقق من {x}."),
    ("That date gives a pregnancy of more than 44 weeks today. Please check the {x}.", "Con esa fecha el embarazo tendría más de 44 semanas hoy. Revisa la {x}.", "هذا التاريخ يعني حملًا أكثر من 44 أسبوعًا اليوم. تحقق من {x}."),
    ("You are {x} pregnant", "Estás embarazada de {x}", "أنتِ حامل في {x}"), ("1st trimester", "1.er trimestre", "الثلث الأول"), ("2nd trimester", "2.º trimestre", "الثلث الثاني"), ("3rd trimester", "3.er trimestre", "الثلث الثالث"),
    ("{x} to go", "faltan {x}", "متبقٍ {x}"), ("{x} past your due date", "{x} después de la fecha de parto", "{x} بعد موعد الولادة"),
    ("{p}% of the way to your due date", "{p}% del camino hasta la fecha de parto", "قطعتِ {p}% من الطريق إلى موعد الولادة"), ("2nd", "2.º", "الثاني"), ("3rd", "3.º", "الثالث"),
    ("Key dates", "Fechas clave", "تواريخ مهمة"),
    ("Only about 1 in 20 babies arrives on the due date itself; most are born between 37 and 42 weeks. Your dating scan may change your due date.", "Solo alrededor de 1 de cada 20 bebés nace el mismo día previsto; la mayoría nace entre las semanas 37 y 42. La ecografía puede cambiar la fecha.", "نحو طفل واحد فقط من كل 20 يولد في الموعد المتوقع نفسه، ومعظم الأطفال يولدون بين الأسبوع 37 و42. قد يغيّر السونار موعد الولادة."),
    ("Add key dates to my calendar", "Añadir las fechas clave a mi calendario", "إضافة التواريخ المهمة إلى التقويم"),
    # Ovulation
    ("First day of your last period", "Primer día de tu última regla", "أول يوم من آخر دورة شهرية"), ("Cycle length", "Duración del ciclo", "طول الدورة"), ("(days)", "(días)", "(أيام)"),
    ("Period length", "Duración de la regla", "مدة الدورة الشهرية"),
    ("Your cycle runs from the first day of one period to the day before the next. If it varies, use your average.", "El ciclo va desde el primer día de una regla hasta el día antes de la siguiente. Si varía, usa la media.", "تمتد الدورة من أول يوم في الحيض إلى اليوم السابق للحيض التالي. إذا كانت تتغير فاستخدمي المتوسط."),
    ("Enter the first day of your last period.", "Introduce el primer día de tu última regla.", "أدخلي أول يوم من آخر دورة."),
    ("Estimated ovulation", "Ovulación estimada", "الإباضة المتوقعة"), ("Fertile window", "Días fértiles", "أيام الخصوبة"), ("Period", "Regla", "الحيض"), ("Ovulation", "Ovulación", "الإباضة"),
    ("Most fertile days", "Días más fértiles", "أكثر أيام الخصوبة"), ("next period around", "próxima regla hacia el", "الدورة التالية نحو"), ("pregnancy test from", "test de embarazo desde el", "اختبار الحمل من"),
    ("ovulation around {a}, next period {b}", "ovulación hacia el {a}, próxima regla el {b}", "الإباضة نحو {a}، والدورة التالية {b}"),
]
for _en, _es, _ar in _P11:
    L10N["es"]["ui"][_en] = _es; L10N["ar"]["ui"][_en] = _ar
L10N["es"]["ui"].update({"photo|one": "{n} foto", "photo|other": "{n} fotos"})
L10N["ar"]["ui"].update({"photo|zero": "{n} صورة", "photo|one": "صورة واحدة", "photo|two": "صورتان", "photo|few": "{n} صور", "photo|many": "{n} صورة", "photo|other": "{n} صورة"})

L10N["es"]["pages"].update({
    "video-to-mp3": _pg("Convertir vídeo a MP3", "Extrae el audio de cualquier vídeo y guárdalo como MP3, sin subirlo.",
        "Convertir vídeo a MP3 gratis – MP4 a MP3 sin subir archivos | etoolbox", "Convertir vídeo a MP3",
        "Saca el audio de un vídeo MP4, MOV, MKV o WebM y guárdalo como MP3. Elige la calidad, recorta solo el tramo que quieras y descárgalo. El archivo se convierte en tu navegador, así que funciona con vídeos largos y nadie más lo ve.",
        "<h2>Cómo convertir un vídeo a MP3</h2><ol><li>Elige el vídeo o arrástralo a la caja.</li><li>Elige la calidad: <strong>128 kbps</strong> va bien para casi todo y <strong>320 kbps</strong> es la mejor para música.</li><li>Si solo quieres una parte, escribe el inicio y el final (por ejemplo 1:30 y 4:05).</li><li>Pulsa <strong>Convertir a MP3</strong> y descarga el archivo.</li></ol>"
        "<h2>¿Qué calidad elijo?</h2><ul><li><strong>96 kbps mono</strong>: clases, charlas y notas de voz. El archivo más pequeño.</li><li><strong>128 kbps</strong>: el punto medio. Una hora ocupa unos 58 MB.</li><li><strong>192–320 kbps</strong>: música. 320 kbps es el máximo que permite el formato MP3.</li></ul>"
        "<p>Convierte solo vídeos que sean tuyos o que tengas permiso para usar.</p>",
        [("¿Es gratis?", "Sí. Sin registro, sin límite de duración y sin marca de agua en el audio."), ("¿Se sube mi vídeo?", "No. La conversión se hace en tu navegador y el archivo no sale de tu dispositivo."),
         ("¿Funciona en el móvil?", "Sí, en navegadores actuales. En vídeos muy largos el ordenador es más rápido."), ("¿Puedo convertir vídeos de YouTube?", "No. La herramienta trabaja con archivos que ya tienes en tu dispositivo.")]),
    "heic-to-jpg": _pg("HEIC a JPG", "Convierte fotos HEIC del iPhone a JPG o PNG, hasta 50 a la vez.",
        "Convertir HEIC a JPG gratis – Fotos del iPhone a JPG | etoolbox", "Convertir HEIC a JPG",
        "El iPhone guarda las fotos en formato HEIC, que muchos programas y webs no aceptan. Conviértelas a JPG o PNG, hasta 50 a la vez, y descárgalas sueltas o en un zip. Gratis, sin registro y sin subir tus fotos.",
        "<h2>Cómo convertir HEIC a JPG</h2><ol><li>Elige las fotos .HEIC o .HEIF o arrástralas a la caja.</li><li>Elige <strong>JPG</strong> (más ligero) o <strong>PNG</strong> (sin pérdida).</li><li>Descarga cada foto o todas juntas en un zip.</li></ol>"
        "<h2>¿Por qué mis fotos están en HEIC?</h2><p>Desde iOS 11 el iPhone usa HEIC porque ocupa aproximadamente la mitad que un JPG con la misma calidad. Si quieres que la cámara guarde en JPG, ve a <em>Ajustes › Cámara › Formatos</em> y elige <strong>Más compatible</strong>.</p>",
        [("¿Es gratis?", "Sí, sin registro y sin límites."), ("¿Se suben mis fotos?", "No. Se convierten en tu navegador."), ("¿Se pierde calidad?", "Con JPG al 90% la diferencia no se nota. Si necesitas cero pérdida, elige PNG.")]),
    "protect-pdf": _pg("Proteger PDF con contraseña", "Pon contraseña a un PDF con cifrado AES-256, sin subirlo.",
        "Proteger PDF con contraseña gratis – Cifrado AES-256 | etoolbox", "Poner contraseña a un PDF",
        "Añade una contraseña a tu PDF para que solo pueda abrirlo quien la conozca. Usa cifrado AES-256 y, si quieres, bloquea la impresión, la copia o la edición. El PDF se cifra en tu navegador y nunca se sube.",
        "<h2>Cómo poner contraseña a un PDF</h2><ol><li>Elige el PDF.</li><li>Escribe la contraseña dos veces.</li><li>Si quieres, desmarca lo que no se debe poder hacer: imprimir, copiar o editar.</li><li>Pulsa <strong>Proteger PDF</strong> y descarga la copia protegida.</li></ol>"
        "<h2>Consejos</h2><ul><li>Usa una contraseña larga, mejor una frase de varias palabras.</li><li>Envía la contraseña por otro canal, no en el mismo correo que el PDF.</li><li>Guarda la contraseña: si la olvidas, no se puede recuperar.</li></ul>",
        [("¿Es gratis?", "Sí, sin registro."), ("¿Se sube mi PDF?", "No. Se cifra en tu navegador."), ("¿Qué cifrado se usa?", "AES-256, el estándar más fuerte que admite el formato PDF.")]),
    "unlock-pdf": _pg("Desbloquear PDF", "Quita la contraseña de un PDF del que ya conoces la contraseña.",
        "Quitar contraseña a un PDF gratis – Desbloquear PDF | etoolbox", "Quitar la contraseña de un PDF",
        "Guarda una copia de tu PDF sin contraseña y sin restricciones para no tener que escribirla cada vez. Necesitas conocer la contraseña: esta herramienta no adivina ni rompe contraseñas. Todo se hace en tu navegador.",
        "<h2>Cómo quitar la contraseña</h2><ol><li>Elige el PDF protegido.</li><li>Escribe la contraseña con la que lo abres.</li><li>Pulsa <strong>Desbloquear PDF</strong> y descarga la copia sin contraseña.</li></ol>"
        "<h2>PDF con restricciones</h2><p>Algunos PDF se abren sin contraseña pero no dejan imprimir ni copiar. En ese caso no necesitas escribir nada: pulsa <strong>Desbloquear PDF</strong> y se quitan las restricciones.</p>",
        [("¿Es gratis?", "Sí, sin registro."), ("¿Se sube mi PDF?", "No. Se desbloquea en tu navegador."), ("¿Y si no sé la contraseña?", "No podemos ayudarte: la herramienta no adivina contraseñas. Pídesela a quien te envió el archivo.")]),
    "pregnancy-due-date-calculator": _pg("Calculadora de embarazo", "Calcula tu fecha probable de parto y de cuántas semanas estás.",
        "Calculadora de embarazo – Fecha probable de parto y semanas | etoolbox", "Calculadora de embarazo y fecha de parto",
        "Calcula la fecha probable de parto a partir de tu última regla, la fecha de concepción o una transferencia de FIV. Verás de cuántas semanas estás, en qué trimestre y las fechas clave del embarazo.",
        "<h2>Cómo se calcula</h2><p>Se usa la regla de Naegele: la fecha de parto es 280 días (40 semanas) después del primer día de la última regla, ajustada si tu ciclo dura más o menos de 28 días. Desde la concepción se suman 266 días; desde una transferencia de embrión de 5 días, 261, y de 3 días, 263.</p>"
        "<h2>Semanas y trimestres</h2><ul><li><strong>1.er trimestre</strong>: semanas 1 a 12.</li><li><strong>2.º trimestre</strong>: semanas 13 a 27.</li><li><strong>3.er trimestre</strong>: semana 28 hasta el parto.</li></ul>"
        "<p>Las semanas de embarazo se cuentan desde la última regla, no desde la concepción, por eso en la semana 4 la concepción fue hace unas dos semanas. El resultado es una estimación y no sustituye el consejo de tu médico o matrona.</p>",
        [("¿Es fiable?", "Es la misma regla que usan los profesionales, pero es una estimación. La ecografía del primer trimestre suele dar la fecha más precisa."),
         ("¿Se guardan mis datos?", "No. El cálculo se hace en tu navegador y no se envía nada."), ("Mi ciclo es irregular, ¿qué hago?", "Usa la duración media del ciclo, o la fecha que te dio la ecografía si ya la tienes.")]),
    "ovulation-calculator": _pg("Calculadora de ovulación", "Calcula tus días fértiles y la fecha de ovulación de los próximos 3 ciclos.",
        "Calculadora de ovulación y días fértiles | etoolbox", "Calculadora de ovulación y días fértiles",
        "Calcula tus días más fértiles, la fecha estimada de ovulación y cuándo hacerte un test de embarazo para los próximos 3 ciclos, con un calendario de colores.",
        "<h2>Cómo se calcula</h2><p>La ovulación suele ocurrir unos 14 días antes de la siguiente regla. Los días fértiles son los 5 días anteriores a la ovulación, el propio día y el siguiente, porque los espermatozoides pueden sobrevivir varios días.</p>"
        "<h2>Para mayor precisión</h2><ul><li>Anota tus ciclos unos meses y usa la duración media.</li><li>Los test de ovulación (LH) y la temperatura basal ayudan a confirmar el día.</li><li>Si tus ciclos son muy irregulares, la estimación será menos fiable.</li></ul>"
        "<p>No uses esta calculadora como método anticonceptivo.</p>",
        [("¿Es gratis?", "Sí, y no se guarda ni se envía ningún dato."), ("¿Cuándo hacer el test de embarazo?", "A partir del día en que debería bajarte la regla."), ("¿Funciona con ciclos de 21 o 35 días?", "Sí, admite ciclos de 20 a 45 días.")]),
})
L10N["ar"]["pages"].update({
    "video-to-mp3": _pg("تحويل الفيديو إلى MP3", "استخرج الصوت من أي فيديو واحفظه بصيغة MP3 دون رفعه.",
        "تحويل فيديو إلى MP3 مجانًا – استخراج الصوت من الفيديو | etoolbox", "تحويل الفيديو إلى MP3",
        "استخرج الصوت من فيديو MP4 أو MOV أو MKV أو WebM واحفظه بصيغة MP3. اختر الجودة، وقص الجزء الذي تريده فقط، ثم نزّله. يتم التحويل في متصفحك، لذلك يعمل مع الفيديوهات الطويلة ولا يطّلع أحد على ملفك.",
        "<h2>طريقة التحويل</h2><ol><li>اختر الفيديو أو اسحبه إلى المربع.</li><li>اختر الجودة: <strong>128 kbps</strong> مناسبة لمعظم الاستخدامات و<strong>320 kbps</strong> الأفضل للموسيقى.</li><li>إذا أردت جزءًا فقط فاكتب البداية والنهاية (مثل 1:30 و4:05).</li><li>اضغط <strong>تحويل إلى MP3</strong> ونزّل الملف.</li></ol>"
        "<h2>أي جودة أختار؟</h2><ul><li><strong>96 kbps أحادي</strong>: الدروس والمحاضرات والتسجيلات الصوتية، وهو الأصغر حجمًا.</li><li><strong>128 kbps</strong>: خيار متوازن، والساعة الواحدة نحو 58 ميغابايت.</li><li><strong>192–320 kbps</strong>: للموسيقى، و320 هي أعلى جودة في صيغة MP3.</li></ul>"
        "<p>حوّل فقط الفيديوهات التي تملكها أو المسموح لك باستخدامها.</p>",
        [("هل الأداة مجانية؟", "نعم، بدون تسجيل وبدون حد للمدة وبدون علامة مائية."), ("هل يُرفع الفيديو؟", "لا. يتم التحويل في متصفحك ولا يغادر الملف جهازك."),
         ("هل تعمل على الجوال؟", "نعم في المتصفحات الحديثة، لكن الكمبيوتر أسرع مع الفيديوهات الطويلة جدًا."), ("هل يمكن تحويل فيديوهات يوتيوب؟", "لا. الأداة تعمل مع الملفات الموجودة على جهازك فقط.")]),
    "heic-to-jpg": _pg("تحويل HEIC إلى JPG", "حوّل صور الآيفون بصيغة HEIC إلى JPG أو PNG، حتى 50 صورة دفعة واحدة.",
        "تحويل HEIC إلى JPG مجانًا – صور الآيفون إلى JPG | etoolbox", "تحويل صور HEIC إلى JPG",
        "يحفظ الآيفون الصور بصيغة HEIC التي لا تقبلها كثير من البرامج والمواقع. حوّلها إلى JPG أو PNG، حتى 50 صورة دفعة واحدة، ونزّلها منفردة أو في ملف zip. مجاني وبدون تسجيل ودون رفع صورك.",
        "<h2>طريقة التحويل</h2><ol><li>اختر صور ‎.HEIC أو ‎.HEIF أو اسحبها إلى المربع.</li><li>اختر <strong>JPG</strong> (أصغر حجمًا) أو <strong>PNG</strong> (بدون فقدان الجودة).</li><li>نزّل كل صورة أو كل الصور في ملف zip.</li></ol>"
        "<h2>لماذا صوري بصيغة HEIC؟</h2><p>منذ iOS 11 يستخدم الآيفون صيغة HEIC لأنها تشغل نحو نصف مساحة JPG بالجودة نفسها. لكي تحفظ الكاميرا بصيغة JPG افتح <em>الإعدادات › الكاميرا › التنسيقات</em> واختر <strong>الأكثر توافقًا</strong>.</p>",
        [("هل الأداة مجانية؟", "نعم، بدون تسجيل وبدون حدود."), ("هل تُرفع صوري؟", "لا. يتم التحويل في متصفحك."), ("هل تقل الجودة؟", "مع JPG بنسبة 90% لا يكاد يُلاحظ الفرق، وإن أردت دون أي فقدان فاختر PNG.")]),
    "protect-pdf": _pg("حماية PDF بكلمة مرور", "ضع كلمة مرور لملف PDF بتشفير AES-256 دون رفعه.",
        "وضع كلمة مرور لملف PDF مجانًا – تشفير AES-256 | etoolbox", "وضع كلمة مرور لملف PDF",
        "أضف كلمة مرور إلى ملف PDF حتى لا يفتحه إلا من يعرفها. تستخدم الأداة تشفير AES-256، ويمكنك أيضًا منع الطباعة أو النسخ أو التعديل. يُشفَّر الملف في متصفحك ولا يُرفع أبدًا.",
        "<h2>طريقة الاستخدام</h2><ol><li>اختر ملف PDF.</li><li>اكتب كلمة المرور مرتين.</li><li>إن أردت، ألغِ تحديد ما لا تريد السماح به: الطباعة أو النسخ أو التعديل.</li><li>اضغط <strong>حماية PDF</strong> ونزّل النسخة المحمية.</li></ol>"
        "<h2>نصائح</h2><ul><li>استخدم كلمة مرور طويلة، ويُفضل عبارة من عدة كلمات.</li><li>أرسل كلمة المرور بطريقة أخرى، لا في الرسالة نفسها مع الملف.</li><li>احفظ كلمة المرور، فلا يمكن استرجاعها إن نسيتها.</li></ul>",
        [("هل الأداة مجانية؟", "نعم، بدون تسجيل."), ("هل يُرفع الملف؟", "لا. يُشفَّر في متصفحك."), ("ما نوع التشفير؟", "AES-256، وهو أقوى معيار تدعمه صيغة PDF.")]),
    "unlock-pdf": _pg("فك حماية PDF", "أزل كلمة المرور من ملف PDF تعرف كلمة مروره.",
        "إزالة كلمة المرور من ملف PDF مجانًا – فك حماية PDF | etoolbox", "إزالة كلمة المرور من ملف PDF",
        "احفظ نسخة من ملف PDF دون كلمة مرور ودون قيود حتى لا تضطر لكتابتها في كل مرة. يجب أن تعرف كلمة المرور: هذه الأداة لا تخمّن كلمات المرور ولا تكسرها. كل شيء يتم في متصفحك.",
        "<h2>طريقة الاستخدام</h2><ol><li>اختر ملف PDF المحمي.</li><li>اكتب كلمة المرور التي تفتحه بها.</li><li>اضغط <strong>فك حماية PDF</strong> ونزّل النسخة دون كلمة مرور.</li></ol>"
        "<h2>ملفات عليها قيود</h2><p>بعض الملفات تُفتح دون كلمة مرور لكنها تمنع الطباعة أو النسخ. في هذه الحالة لا تحتاج لكتابة شيء: اضغط <strong>فك حماية PDF</strong> لإزالة القيود.</p>",
        [("هل الأداة مجانية؟", "نعم، بدون تسجيل."), ("هل يُرفع الملف؟", "لا. تتم العملية في متصفحك."), ("ماذا لو لم أعرف كلمة المرور؟", "لا يمكننا المساعدة، فالأداة لا تخمّن كلمات المرور. اطلبها ممن أرسل إليك الملف.")]),
    "pregnancy-due-date-calculator": _pg("حاسبة الحمل", "احسبي موعد الولادة المتوقع وفي أي أسبوع من الحمل أنتِ.",
        "حاسبة الحمل والولادة – موعد الولادة وعمر الحمل بالأسابيع | etoolbox", "حاسبة الحمل وموعد الولادة",
        "احسبي موعد الولادة المتوقع من أول يوم في آخر دورة شهرية أو من تاريخ الإخصاب أو من تاريخ نقل أطفال الأنابيب. ستعرفين عمر الحمل بالأسابيع والثلث الذي أنتِ فيه وأهم تواريخ الحمل.",
        "<h2>طريقة الحساب</h2><p>تستخدم الحاسبة قاعدة نيجل: موعد الولادة بعد 280 يومًا (40 أسبوعًا) من أول يوم في آخر دورة، مع تعديل إن كانت دورتك أطول أو أقصر من 28 يومًا. ومن تاريخ الإخصاب يُضاف 266 يومًا، ومن نقل جنين بعمر 5 أيام 261 يومًا، وبعمر 3 أيام 263 يومًا.</p>"
        "<h2>الأسابيع والأثلاث</h2><ul><li><strong>الثلث الأول</strong>: من الأسبوع 1 إلى 12.</li><li><strong>الثلث الثاني</strong>: من الأسبوع 13 إلى 27.</li><li><strong>الثلث الثالث</strong>: من الأسبوع 28 حتى الولادة.</li></ul>"
        "<p>تُحسب أسابيع الحمل من آخر دورة وليس من الإخصاب، لذلك في الأسبوع 4 يكون الإخصاب قد حدث قبل نحو أسبوعين. النتيجة تقديرية ولا تغني عن استشارة طبيبتك.</p>",
        [("هل النتيجة دقيقة؟", "تستخدم القاعدة نفسها التي يستخدمها الأطباء، لكنها تقدير. سونار الثلث الأول يعطي عادةً الموعد الأدق."),
         ("هل تُحفظ بياناتي؟", "لا. يتم الحساب في متصفحك ولا يُرسل أي شيء."), ("دورتي غير منتظمة، ماذا أفعل؟", "استخدمي متوسط طول الدورة، أو الموعد الذي حدده السونار إن كان لديك.")]),
    "ovulation-calculator": _pg("حاسبة التبويض", "احسبي أيام الخصوبة وموعد الإباضة للدورات الثلاث القادمة.",
        "حاسبة التبويض وأيام الخصوبة | etoolbox", "حاسبة التبويض وأيام الخصوبة",
        "احسبي أكثر أيامك خصوبة وموعد الإباضة المتوقع ومتى تُجرين اختبار الحمل للدورات الثلاث القادمة، مع تقويم ملوّن.",
        "<h2>طريقة الحساب</h2><p>تحدث الإباضة عادةً قبل نحو 14 يومًا من الدورة التالية. أيام الخصوبة هي الأيام الخمسة التي تسبق الإباضة ويوم الإباضة واليوم التالي، لأن الحيوانات المنوية قد تعيش عدة أيام.</p>"
        "<h2>لنتيجة أدق</h2><ul><li>سجّلي دوراتك عدة أشهر واستخدمي المتوسط.</li><li>اختبارات التبويض (LH) وقياس درجة حرارة الجسم القاعدية تساعد على تأكيد اليوم.</li><li>إذا كانت دورتك غير منتظمة جدًا فستكون النتيجة أقل دقة.</li></ul>"
        "<p>لا تستخدمي هذه الحاسبة وسيلةً لمنع الحمل.</p>",
        [("هل الحاسبة مجانية؟", "نعم، ولا تُحفظ أو تُرسل أي بيانات."), ("متى أُجري اختبار الحمل؟", "ابتداءً من موعد الدورة المتوقع."), ("هل تعمل مع دورة 21 أو 35 يومًا؟", "نعم، تدعم دورات من 20 إلى 45 يومًا.")]),
})
