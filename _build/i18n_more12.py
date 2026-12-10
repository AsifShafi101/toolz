# Phase 6 translations, batch 2: compound interest, discount, stopwatch, countdown timer, fraction calculator, random name picker (es + ar).

_S12 = {"compound-interest-calculator": "calculadora-interes-compuesto", "discount-calculator": "calcular-descuento", "stopwatch": "cronometro",
        "countdown-timer": "temporizador-cuenta-atras", "fraction-calculator": "calculadora-fracciones", "random-name-picker": "elegir-nombres-al-azar"}
L10N["es"]["slugs"].update(_S12)
L10N["ar"]["slugs"].update({s: s for s in _S12})

_NAMES_EN = "Amelia\nBen\nCharlotte\nDaniel\nEmily\nFreddie\nGeorge\nHarper\nIsla\nJack</textarea>"
L10N["es"]["frag"].append((_NAMES_EN, "Lucía\nMateo\nSofía\nHugo\nMartina\nLeo\nValeria\nDaniel\nPaula\nPablo</textarea>"))
L10N["ar"]["frag"].append((_NAMES_EN, "محمد\nفاطمة\nأحمد\nمريم\nعلي\nسارة\nيوسف\nنور\nعمر\nليلى</textarea>"))

for _id in ("cd-start", "sw-start"):
    L10N["es"]["frag"].append((f'id="{_id}">Start<', f'id="{_id}">Iniciar<')); L10N["ar"]["frag"].append((f'id="{_id}">Start<', f'id="{_id}">ابدأ<'))
L10N["es"]["ui"]["Start|btn"] = "Iniciar"; L10N["ar"]["ui"]["Start|btn"] = "ابدأ"

_P12 = [
    # Compound interest
    ("Starting amount (£)", "Capital inicial (€)", "المبلغ الأولي"), ("Monthly saving (£)", "Ahorro mensual (€)", "الادخار الشهري"),
    ("Interest rate (% a year)", "Tipo de interés (% anual)", "معدل الفائدة أو العائد (% سنويًا)"), ("Interest paid", "Los intereses se suman", "إضافة الفائدة"),
    ("Monthly", "Cada mes", "شهريًا"), ("Yearly", "Cada año", "سنويًا"),
    ("Final balance", "Saldo final", "الرصيد النهائي"), ("Total you put in", "Total aportado", "إجمالي ما أودعته"), ("Interest earned", "Intereses ganados", "الأرباح المكتسبة"),
    ("Enter how many years.", "Indica cuántos años.", "أدخل عدد السنوات."), ("Enter a starting amount or monthly saving.", "Indica un capital inicial o un ahorro mensual.", "أدخل مبلغًا أوليًا أو ادخارًا شهريًا."),
    # Discount
    ("Sale price", "Precio final", "السعر بعد الخصم"), ("% off", "% de descuento", "% خصم"), ("Original price (£)", "Precio original (€)", "السعر الأصلي"),
    ("Discount (%)", "Descuento (%)", "الخصم (%)"), ("Extra % off", "Descuento adicional (%)", "خصم إضافي (%)"), ("Sale price (£)", "Precio rebajado (€)", "السعر بعد الخصم"),
    ("Discount", "Descuento", "الخصم"), ("You save", "Te ahorras", "توفّر"), ("Total discount", "Descuento total", "إجمالي الخصم"), ("{p} off", "{p} de descuento", "خصم {p}"),
    ("Enter the original price.", "Indica el precio original.", "أدخل السعر الأصلي."), ("Enter the sale price.", "Indica el precio rebajado.", "أدخل السعر بعد الخصم."),
    ("Enter a discount between 0 and 100%.", "Indica un descuento entre 0 y 100%.", "أدخل خصمًا بين 0 و100%."),
    # Stopwatch
    ("Lap", "Vuelta", "لفة"), ("Full screen", "Pantalla completa", "ملء الشاشة"), ("Lap time", "Tiempo de vuelta", "زمن اللفة"), ("Total", "Total", "الإجمالي"),
    ("Copy laps", "Copiar vueltas", "نسخ اللفات"), ("Lap {n}", "Vuelta {n}", "اللفة {n}"), ("Stop", "Parar", "إيقاف"), ("Reset", "Reiniciar", "إعادة ضبط"),
    ("Keyboard: Space to start or stop, L for a lap. The fastest lap shows in green and the slowest in red.", "Teclado: Espacio para iniciar o parar, L para marcar vuelta. La vuelta más rápida sale en verde y la más lenta en rojo.", "لوحة المفاتيح: المسافة للبدء أو الإيقاف، وL لتسجيل لفة. تظهر أسرع لفة بالأخضر وأبطؤها بالأحمر."),
    # Countdown
    ("1 min", "1 min", "دقيقة"), ("3 min", "3 min", "3 دقائق"), ("5 min", "5 min", "5 دقائق"), ("10 min", "10 min", "10 دقائق"), ("15 min", "15 min", "15 دقيقة"),
    ("25 min", "25 min", "25 دقيقة"), ("30 min", "30 min", "30 دقيقة"), ("1 hour", "1 hora", "ساعة"),
    ("Count down", "Cuenta atrás", "العد التنازلي"), ("for a length of time", "durante un tiempo", "لمدة زمنية"), ("to a date and time", "hasta una fecha y hora", "حتى تاريخ ووقت"),
    ("Date and time", "Fecha y hora", "التاريخ والوقت"), ("Play an alarm when time is up", "Sonar una alarma al terminar", "تشغيل منبه عند انتهاء الوقت"),
    ("Show a notification if I'm in another tab", "Avisarme con una notificación si estoy en otra pestaña", "إظهار إشعار إذا كنت في صفحة أخرى"),
    ("Keyboard: Space to start or pause, R to reset, F for full screen.", "Teclado: Espacio para iniciar o pausar, R para reiniciar, F para pantalla completa.", "لوحة المفاتيح: المسافة للبدء أو الإيقاف المؤقت، وR لإعادة الضبط، وF لملء الشاشة."),
    ("Pause", "Pausa", "إيقاف مؤقت"), ("Resume", "Continuar", "استئناف"), ("Time's up!", "¡Se acabó el tiempo!", "انتهى الوقت!"), ("Countdown", "Cuenta atrás", "العد التنازلي"),
    ("Your etoolbox countdown has finished.", "Tu cuenta atrás de etoolbox ha terminado.", "انتهى العد التنازلي في etoolbox."), ("{d}d", "{d} d", "{d} يوم"),
    ("Pick a future date", "Elige una fecha futura", "اختر تاريخًا في المستقبل"), ("Set a time", "Pon un tiempo", "حدد مدة"),
    # Fraction calculator
    ("/ (fraction)", "/ (fracción)", "/ (كسر)"), ("power", "potencia", "أس"), ("Write mixed numbers with a space, like", "Escribe los números mixtos con un espacio, como", "اكتب الأعداد الكسرية بمسافة، مثل"),
    (". Decimals like 0.25 work too.", ". También admite decimales como 0.25.", ". وتعمل الأعداد العشرية مثل 0.25 أيضًا."), ("Answer", "Resultado", "الناتج"),
    ("e.g. 2/3 × 3/8", "p. ej. 2/3 × 3/8", "مثلًا 2/3 × 3/8"),
    ("Powers must be whole numbers in the fraction calculator", "En la calculadora de fracciones las potencias deben ser números enteros", "يجب أن يكون الأس عددًا صحيحًا في حاسبة الكسور"),
    ("That power is too large", "Esa potencia es demasiado grande", "هذا الأس كبير جدًا"), ("I don't understand '{c}'", "No entiendo «{c}»", "لا أفهم «{c}»"),
    ("Type a calculation, e.g. 1/2 + 3/4", "Escribe una operación, p. ej. 1/2 + 3/4", "اكتب عملية، مثلًا 1/2 + 3/4"), ("Type a calculation, e.g. 1 1/2 + 3/4", "Escribe una operación, p. ej. 1 1/2 + 3/4", "اكتب عملية، مثلًا 1 1/2 + 3/4"),
    ("The calculation isn't finished", "La operación no está completa", "العملية غير مكتملة"), ("Check the brackets", "Revisa los paréntesis", "تحقق من الأقواس"),
    ("Answer (simplified)", "Resultado (simplificado)", "الناتج (مبسّط)"), ("Mixed number", "Número mixto", "عدد كسري"), ("Decimal", "Decimal", "عدد عشري"),
    ("Common denominator:", "Denominador común:", "المقام المشترك:"), ("Add the tops:", "Suma los numeradores:", "اجمع البسطين:"), ("Subtract the tops:", "Resta los numeradores:", "اطرح البسطين:"),
    ("simplify", "simplificar", "تبسيط"), ("Simplify", "Simplificar", "التبسيط"), ("Multiply tops and bottoms:", "Multiplica numeradores y denominadores:", "اضرب البسطين والمقامين:"),
    ("Flip the second fraction and multiply:", "Invierte la segunda fracción y multiplica:", "اقلب الكسر الثاني واضرب:"), ("Working", "Pasos", "خطوات الحل"),
    # Random name picker
    ("Names", "Nombres", "الأسماء"), ("How many to pick", "Cuántos elegir", "عدد من تريد اختيارهم"), ("Don't pick anyone twice", "No repetir a nadie", "عدم اختيار أي شخص مرتين"),
    ("Pick a name", "Elegir un nombre", "اختيار اسم"), ("Shuffle list", "Mezclar lista", "خلط القائمة"), ("Make teams", "Hacer equipos", "تكوين فرق"),
    ("Split into", "Dividir en", "التقسيم إلى"), ("teams", "equipos", "فرق"), ("people per team", "personas por equipo", "أشخاص في كل فريق"),
    ("Make random teams", "Hacer equipos al azar", "تكوين فرق عشوائية"), ("Already picked", "Ya elegidos", "تم اختيارهم"),
    ("{n} not picked yet", "{n} sin elegir", "{n} لم يُختاروا بعد"), ("Everyone has been picked. Press Reset to start again.", "Ya se ha elegido a todos. Pulsa Reiniciar para empezar de nuevo.", "تم اختيار الجميع. اضغط إعادة ضبط للبدء من جديد."),
    ("Add some names, one per line.", "Añade algunos nombres, uno por línea.", "أضف بعض الأسماء، اسمًا في كل سطر."), ("Add at least two names.", "Añade al menos dos nombres.", "أضف اسمين على الأقل."),
    ("Team {n}", "Equipo {n}", "الفريق {n}"), ("Copy teams", "Copiar equipos", "نسخ الفرق"),
]
for _en, _es, _ar in _P12:
    L10N["es"]["ui"].setdefault(_en, _es); L10N["ar"]["ui"].setdefault(_en, _ar)
L10N["es"]["ui"].update({"name|one": "{n} nombre", "name|other": "{n} nombres"})
L10N["ar"]["ui"].update({"name|zero": "{n} اسم", "name|one": "اسم واحد", "name|two": "اسمان", "name|few": "{n} أسماء", "name|many": "{n} اسمًا", "name|other": "{n} اسم"})

L10N["es"]["pages"].update({
    "compound-interest-calculator": _pg("Calculadora de interés compuesto", "Calcula cuánto crecen tus ahorros con interés compuesto y aportaciones mensuales.",
        "Calculadora de interés compuesto con aportaciones mensuales | etoolbox", "Calculadora de interés compuesto",
        "Calcula cuánto tendrás si ahorras con interés compuesto: indica el capital inicial, lo que aportas cada mes, el tipo de interés y los años. Verás el saldo final, cuánto has aportado y cuánto has ganado en intereses.",
        "<h2>Ejemplo</h2><p>Si empiezas con 5.000 €, añades 100 € al mes durante 10 años y obtienes un 4% anual con intereses mensuales, terminarás con unos <strong>22.179 €</strong>. Habrás aportado 17.000 €, así que unos 5.180 € serán intereses.</p>"
        "<h2>¿Qué es el interés compuesto?</h2><p>Es ganar intereses sobre los intereses. Cada mes los intereses se suman al saldo y el mes siguiente generan más intereses. Por eso el tiempo pesa tanto: empezar unos años antes puede marcar más diferencia que ahorrar un poco más cada mes.</p>"
        "<h2>Consejos</h2><ul><li>Usa la TAE de tu cuenta o depósito como tipo de interés.</li><li>El resultado no descuenta impuestos ni comisiones, ni la inflación.</li><li>En inversiones como fondos la rentabilidad no está garantizada; usa un tipo prudente.</li></ul>",
        [("¿Es gratis?", "Sí, sin registro y sin guardar tus datos."), ("¿Mensual o anual?", "Elige cómo abona los intereses tu banco. Con abono mensual el resultado es algo mayor."),
         ("¿Incluye impuestos?", "No. En España los intereses tributan como rendimiento del capital mobiliario; el resultado es antes de impuestos.")]),
    "discount-calculator": _pg("Calculadora de descuentos", "Calcula el precio final con descuento, o qué porcentaje te están rebajando.",
        "Calcular descuento – Precio con porcentaje de descuento | etoolbox", "Calcular el precio con descuento",
        "Calcula el precio final de un producto con descuento, cuánto te ahorras y el descuento total si hay una rebaja adicional. O al revés: introduce el precio original y el rebajado para saber el porcentaje de descuento.",
        "<h2>Cómo calcular un descuento</h2><p>Multiplica el precio por el porcentaje y réstalo. Por ejemplo, 80 € con un 25% de descuento: 80 × 0,25 = 20 €, así que pagas <strong>60 €</strong>.</p>"
        "<h2>Descuentos encadenados</h2><p>Un 25% más un 10% adicional no es un 35%. El segundo descuento se aplica sobre el precio ya rebajado: 80 € → 60 € → <strong>54 €</strong>, un descuento total del 32,5%.</p>"
        "<h2>Saber el porcentaje de descuento</h2><p>Resta el precio rebajado al original, divide entre el original y multiplica por 100. Si algo costaba 50 € y ahora cuesta 35 €: (50 − 35) ÷ 50 × 100 = 30% de descuento.</p>",
        [("¿Sirve para las rebajas y el Black Friday?", "Sí. Úsala para comprobar si una oferta es tan buena como parece."), ("¿Puedo sumar dos descuentos?", "Sí, con el campo de descuento adicional, que se aplica sobre el precio ya rebajado.")]),
    "stopwatch": _pg("Cronómetro online", "Cronómetro con vueltas, centésimas y pantalla completa.",
        "Cronómetro online con vueltas – Gratis y a pantalla completa | etoolbox", "Cronómetro online",
        "Un cronómetro online con centésimas de segundo, vueltas y pantalla completa. Sigue contando aunque cambies de pestaña y puedes copiar los tiempos de vuelta.",
        "<h2>Cómo usarlo</h2><ul><li>Pulsa <strong>Iniciar</strong> o la barra espaciadora para empezar y parar.</li><li>Pulsa <strong>Vuelta</strong> o la tecla L para guardar un tiempo parcial.</li><li>La vuelta más rápida se marca en verde y la más lenta en rojo.</li><li>Pulsa <strong>Copiar vueltas</strong> para pegarlas en una hoja de cálculo.</li></ul>"
        "<h2>Usos habituales</h2><ul><li>Entrenamientos, series y carreras</li><li>Exposiciones y presentaciones en clase</li><li>Medir tiempos en experimentos y en la cocina</li></ul>",
        [("¿Sigue contando si cambio de pestaña?", "Sí. El tiempo se calcula con el reloj del dispositivo, así que es exacto aunque la pestaña esté en segundo plano."), ("¿Es gratis?", "Sí, sin registro.")]),
    "countdown-timer": _pg("Temporizador con cuenta atrás", "Temporizador online con alarma, a pantalla completa o hasta una fecha.",
        "Temporizador online con alarma – Cuenta atrás gratis | etoolbox", "Temporizador online con cuenta atrás",
        "Pon un temporizador de 1, 5, 10 o 30 minutos con un clic, o una cuenta atrás hasta una fecha y hora. Suena una alarma al terminar, funciona a pantalla completa y puedes compartirlo con un enlace.",
        "<h2>Cómo usarlo</h2><ol><li>Elige un tiempo rápido o escribe las horas, minutos y segundos.</li><li>Pulsa <strong>Iniciar</strong>. Puedes pausar y continuar cuando quieras.</li><li>Usa <strong>Pantalla completa</strong> para proyectarlo en clase o en una reunión.</li></ol>"
        "<h2>Cuenta atrás hasta una fecha</h2><p>Elige <em>hasta una fecha y hora</em> para contar los días, horas y minutos que faltan para un viaje, una boda o el fin de curso. Pulsa <strong>Copiar enlace</strong> para compartir la misma cuenta atrás.</p>",
        [("¿Sonará si estoy en otra pestaña?", "Sí, y si lo permites también verás una notificación."), ("¿Es gratis?", "Sí, sin registro.")]),
    "fraction-calculator": _pg("Calculadora de fracciones", "Suma, resta, multiplica y divide fracciones con el resultado simplificado.",
        "Calculadora de fracciones con procedimiento – Sumar, restar, multiplicar y dividir | etoolbox", "Calculadora de fracciones",
        "Suma, resta, multiplica y divide fracciones y números mixtos. Obtienes el resultado simplificado, como número mixto, en decimal y en porcentaje, y los pasos para fracciones sencillas.",
        "<h2>Cómo se hace</h2><ul><li><strong>Sumar y restar</strong>: busca un denominador común, suma o resta los numeradores y simplifica. 1/2 + 3/4 = 2/4 + 3/4 = 5/4 = 1 1/4.</li><li><strong>Multiplicar</strong>: multiplica numeradores entre sí y denominadores entre sí. 2/3 × 3/8 = 6/24 = 1/4.</li><li><strong>Dividir</strong>: invierte la segunda fracción y multiplica. 1/2 ÷ 3/4 = 1/2 × 4/3 = 2/3.</li></ul>"
        "<h2>Cómo escribirlas</h2><p>Escribe las fracciones con barra (3/4) y los números mixtos con un espacio (2 1/3). Puedes usar paréntesis y potencias.</p>",
        [("¿Muestra el procedimiento?", "Sí, para operaciones de dos fracciones como 2/3 + 1/5."), ("¿Admite números negativos?", "Sí, por ejemplo −1/2 + 3/4.")]),
    "random-name-picker": _pg("Elegir nombres al azar", "Sortea un nombre de una lista o haz equipos aleatorios.",
        "Elegir nombres al azar – Sorteo de nombres y equipos aleatorios | etoolbox", "Elegir un nombre al azar",
        "Pega una lista de nombres y elige uno o varios al azar, sin repetir si quieres. También puedes dividir la lista en equipos aleatorios. Ideal para clase, sorteos y amigos invisibles.",
        "<h2>Cómo usarlo</h2><ol><li>Escribe o pega los nombres, uno por línea.</li><li>Elige cuántos quieres sacar y pulsa <strong>Elegir un nombre</strong>.</li><li>Marca <em>No repetir a nadie</em> para que cada persona salga solo una vez.</li></ol>"
        "<h2>Hacer equipos</h2><p>Indica cuántos equipos o cuántas personas por equipo y pulsa <strong>Hacer equipos al azar</strong>. Los nombres se reparten de forma equilibrada.</p>",
        [("¿Es realmente aleatorio?", "Sí. Usa el generador aleatorio del navegador y cada nombre tiene la misma probabilidad."), ("¿Se guarda mi lista?", "Solo en tu navegador, para que no tengas que volver a escribirla.")]),
})
L10N["ar"]["pages"].update({
    "compound-interest-calculator": _pg("حاسبة الفائدة المركبة", "احسب كم تنمو مدخراتك مع الفائدة المركبة والإيداعات الشهرية.",
        "حاسبة الفائدة المركبة والادخار الشهري | etoolbox", "حاسبة الفائدة المركبة",
        "احسب كم سيصبح لديك إذا ادخرت بفائدة أو عائد مركب: أدخل المبلغ الأولي والإيداع الشهري والمعدل السنوي وعدد السنوات. ستعرف الرصيد النهائي وما أودعته وما ربحته.",
        "<h2>مثال</h2><p>إذا بدأت بـ 5000 وأضفت 100 كل شهر لمدة 10 سنوات بعائد 4% سنويًا يُضاف شهريًا، فسيصبح لديك نحو <strong>22,179</strong>. تكون قد أودعت 17,000، أي أن نحو 5,180 أرباح.</p>"
        "<h2>ما الفائدة المركبة؟</h2><p>هي أن تربح عائدًا على العائد نفسه. كل شهر يُضاف العائد إلى الرصيد، وفي الشهر التالي يحقق عائدًا أكبر. لذلك للوقت أثر كبير: البدء مبكرًا ببضع سنوات قد يصنع فرقًا أكبر من زيادة المبلغ الشهري.</p>"
        "<h2>ملاحظات</h2><ul><li>تعمل الحاسبة بأي عملة.</li><li>إذا كنت تفضل الادخار المتوافق مع الشريعة، فاستخدم معدل الربح المتوقع لحساب الادخار أو الصندوق بدل الفائدة.</li><li>النتيجة لا تحتسب الضرائب أو الرسوم أو التضخم، وعوائد الاستثمار غير مضمونة.</li></ul>",
        [("هل الحاسبة مجانية؟", "نعم، بدون تسجيل ولا تُحفظ بياناتك."), ("شهريًا أم سنويًا؟", "اختر الطريقة التي يضيف بها البنك العائد. الإضافة الشهرية تعطي نتيجة أعلى قليلًا.")]),
    "discount-calculator": _pg("حاسبة الخصم", "احسب السعر بعد الخصم أو نسبة الخصم من السعرين.",
        "حساب الخصم – السعر بعد الخصم ونسبة التخفيض | etoolbox", "حساب السعر بعد الخصم",
        "احسب السعر النهائي لأي منتج بعد الخصم، وكم توفر، وإجمالي الخصم إذا كان هناك خصم إضافي. أو العكس: أدخل السعر الأصلي والسعر بعد الخصم لمعرفة نسبة التخفيض.",
        "<h2>طريقة حساب الخصم</h2><p>اضرب السعر في نسبة الخصم واطرح الناتج. مثلًا: 80 بخصم 25%: ‏80 × 0.25 = 20، إذن تدفع <strong>60</strong>.</p>"
        "<h2>الخصومات المتتالية</h2><p>خصم 25% ثم خصم إضافي 10% لا يساوي 35%. يُطبق الخصم الثاني على السعر بعد الخصم الأول: 80 ← 60 ← <strong>54</strong>، أي خصم إجمالي 32.5%.</p>"
        "<h2>معرفة نسبة الخصم</h2><p>اطرح السعر الجديد من الأصلي واقسم على الأصلي واضرب في 100. إذا كان السعر 50 وأصبح 35: ‏(50 − 35) ÷ 50 × 100 = خصم 30%.</p>",
        [("هل تصلح لعروض الجمعة البيضاء والتخفيضات؟", "نعم، استخدمها للتأكد من أن العرض جيد كما يبدو."), ("هل يمكن جمع خصمين؟", "نعم، عبر حقل الخصم الإضافي الذي يُطبق على السعر بعد الخصم الأول.")]),
    "stopwatch": _pg("ساعة إيقاف أونلاين", "ساعة إيقاف مع لفات وأجزاء من الثانية وملء الشاشة.",
        "ساعة إيقاف أونلاين مع لفات – مجانًا بملء الشاشة | etoolbox", "ساعة إيقاف أونلاين",
        "ساعة إيقاف أونلاين بدقة جزء من مئة من الثانية، مع تسجيل اللفات وملء الشاشة. تستمر في العد حتى لو انتقلت إلى صفحة أخرى، ويمكنك نسخ أزمنة اللفات.",
        "<h2>طريقة الاستخدام</h2><ul><li>اضغط <strong>ابدأ</strong> أو زر المسافة للبدء والإيقاف.</li><li>اضغط <strong>لفة</strong> أو حرف L لتسجيل زمن جزئي.</li><li>تظهر أسرع لفة بالأخضر وأبطؤها بالأحمر.</li><li>اضغط <strong>نسخ اللفات</strong> للصقها في جدول بيانات.</li></ul>"
        "<h2>استخدامات شائعة</h2><ul><li>التمارين الرياضية والجري</li><li>العروض التقديمية في الصف</li><li>توقيت التجارب والطبخ</li></ul>",
        [("هل تستمر في العد إذا غيّرت الصفحة؟", "نعم. يُحسب الوقت من ساعة الجهاز، فيبقى دقيقًا حتى لو كانت الصفحة في الخلفية."), ("هل هي مجانية؟", "نعم، بدون تسجيل.")]),
    "countdown-timer": _pg("مؤقت العد التنازلي", "مؤقت أونلاين مع منبه، بملء الشاشة أو حتى تاريخ معيّن.",
        "مؤقت أونلاين مع منبه – عد تنازلي مجاني | etoolbox", "مؤقت عد تنازلي أونلاين",
        "اضبط مؤقتًا لمدة 1 أو 5 أو 10 أو 30 دقيقة بنقرة، أو عدًا تنازليًا حتى تاريخ ووقت محددين. يرن منبه عند انتهاء الوقت، ويعمل بملء الشاشة، ويمكن مشاركته برابط.",
        "<h2>طريقة الاستخدام</h2><ol><li>اختر مدة سريعة أو اكتب الساعات والدقائق والثواني.</li><li>اضغط <strong>ابدأ</strong>، ويمكنك الإيقاف المؤقت والاستئناف في أي وقت.</li><li>استخدم <strong>ملء الشاشة</strong> لعرضه في الصف أو الاجتماع.</li></ol>"
        "<h2>عد تنازلي حتى تاريخ</h2><p>اختر <em>حتى تاريخ ووقت</em> لعدّ الأيام والساعات والدقائق المتبقية حتى سفر أو زفاف أو مناسبة مثل رمضان أو العيد. اضغط <strong>نسخ الرابط</strong> لمشاركة العد التنازلي نفسه.</p>",
        [("هل يرن المنبه إذا كنت في صفحة أخرى؟", "نعم، وإذا سمحت بالإشعارات سيظهر لك إشعار أيضًا."), ("هل هو مجاني؟", "نعم، بدون تسجيل.")]),
    "fraction-calculator": _pg("حاسبة الكسور", "اجمع واطرح واضرب واقسم الكسور مع تبسيط الناتج.",
        "حاسبة الكسور مع خطوات الحل – جمع وطرح وضرب وقسمة | etoolbox", "حاسبة الكسور",
        "اجمع واطرح واضرب واقسم الكسور والأعداد الكسرية. تحصل على الناتج مبسّطًا وكعدد كسري وعشري ونسبة مئوية، مع خطوات الحل للعمليات البسيطة.",
        "<h2>طريقة الحل</h2><ul><li><strong>الجمع والطرح</strong>: وحّد المقامات ثم اجمع أو اطرح البسط وبسّط. ‏1/2 + 3/4 = 2/4 + 3/4 = 5/4 = 1 1/4.</li><li><strong>الضرب</strong>: اضرب البسط في البسط والمقام في المقام. ‏2/3 × 3/8 = 6/24 = 1/4.</li><li><strong>القسمة</strong>: اقلب الكسر الثاني واضرب. ‏1/2 ÷ 3/4 = 1/2 × 4/3 = 2/3.</li></ul>"
        "<h2>طريقة الكتابة</h2><p>اكتب الكسر بشرطة مائلة (3/4) والعدد الكسري بمسافة (2 1/3). يمكنك استخدام الأقواس والأسس.</p>",
        [("هل تعرض خطوات الحل؟", "نعم، لعمليات من كسرين مثل 2/3 + 1/5."), ("هل تقبل الأعداد السالبة؟", "نعم، مثل −1/2 + 3/4.")]),
    "random-name-picker": _pg("اختيار اسم عشوائي", "اسحب اسمًا من قائمة أو كوّن فرقًا عشوائية.",
        "اختيار اسم عشوائي – قرعة الأسماء وتكوين فرق | etoolbox", "اختيار اسم عشوائي (قرعة)",
        "الصق قائمة الأسماء واختر اسمًا أو أكثر عشوائيًا، دون تكرار إن أردت. ويمكنك أيضًا تقسيم القائمة إلى فرق عشوائية. مناسب للصف والمسابقات والسحوبات.",
        "<h2>طريقة الاستخدام</h2><ol><li>اكتب الأسماء أو الصقها، اسمًا في كل سطر.</li><li>حدد عدد الأسماء واضغط <strong>اختيار اسم</strong>.</li><li>فعّل <em>عدم اختيار أي شخص مرتين</em> ليظهر كل اسم مرة واحدة فقط.</li></ol>"
        "<h2>تكوين الفرق</h2><p>حدد عدد الفرق أو عدد الأشخاص في كل فريق واضغط <strong>تكوين فرق عشوائية</strong>. تُوزّع الأسماء بشكل متوازن.</p>",
        [("هل الاختيار عشوائي فعلًا؟", "نعم. يستخدم مولّد الأرقام العشوائية في المتصفح، ولكل اسم الفرصة نفسها."), ("هل تُحفظ قائمتي؟", "في متصفحك فقط، حتى لا تضطر لكتابتها مجددًا.")]),
})
