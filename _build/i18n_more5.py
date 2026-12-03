# Spanish and Arabic pages, batch 5 (Phase 3 & 4 of the es/ar checklist): loan and mortgage calculators in both
# languages; IVA calculator, DNI/NIE validator and number to words in Spanish; Zakat, Arabic keyboard converter,
# diacritics remover, text direction fixer and number to words in Arabic.

L10N["es"]["slugs"].update({"loan-calculator": "calculadora-prestamos", "mortgage-calculator": "calculadora-hipoteca", "iva-calculator": "calculadora-iva",
    "dni-nie-validator": "validar-dni-nie", "number-to-words": "numeros-a-letras"})
L10N["ar"]["slugs"].update({s: s for s in ("zakat-calculator", "loan-calculator", "mortgage-calculator", "number-to-words", "arabic-keyboard-converter", "remove-arabic-diacritics", "arabic-text-direction")})

_LOAN_ES = {
    "Amount to borrow (£)": "Importe del préstamo (€)", "APR (%)": "TAE (%)", "Term": "Plazo", "Years": "Años", "Months": "Meses",
    "Calculated on your device. Figures are rounded to the nearest penny.": "Calculado en tu dispositivo. Las cifras se redondean al céntimo.",
    "Property price (£)": "Precio de la vivienda (€)", "Deposit (£)": "Entrada (€)", "Interest rate (%)": "Tipo de interés (%)", "Term (years)": "Plazo (años)",
    "Mortgage type": "Tipo de hipoteca", "Repayment": "Con amortización", "Interest only": "Solo intereses", "e.g. 10000": "p. ej. 10000", "e.g. 6.9": "p. ej. 6,9",
    "e.g. 280000": "p. ej. 250000", "e.g. 28000": "p. ej. 50000", "e.g. 4.5": "p. ej. 3,2",
    "Monthly payment": "Cuota mensual", "Total to repay": "Total a devolver", "Total interest": "Intereses totales", "Number of payments": "Número de cuotas",
    "Mortgage amount": "Importe de la hipoteca", "Loan to value (LTV)": "Porcentaje financiado (LTV)", "Total repaid over {n}": "Total pagado en {n}",
    "Enter how much you want to borrow.": "Introduce el importe que quieres pedir.", "Enter the APR.": "Introduce la TAE.", "Enter the loan term.": "Introduce el plazo del préstamo.",
    "Enter the property price.": "Introduce el precio de la vivienda.", "The deposit must be less than the price.": "La entrada debe ser menor que el precio.",
    "Enter the interest rate.": "Introduce el tipo de interés.", "Enter the mortgage term.": "Introduce el plazo de la hipoteca.",
}
_LOAN_AR = {
    "Amount to borrow (£)": "مبلغ القرض", "APR (%)": "معدل الفائدة السنوي (%)", "Term": "المدة", "Years": "سنوات", "Months": "أشهر",
    "Calculated on your device. Figures are rounded to the nearest penny.": "يُحسب على جهازك، وتُقرَّب الأرقام إلى منزلتين عشريتين.",
    "Property price (£)": "سعر العقار", "Deposit (£)": "الدفعة الأولى", "Interest rate (%)": "معدل الفائدة أو الربح (%)", "Term (years)": "المدة (بالسنوات)",
    "Mortgage type": "نوع التمويل", "Repayment": "سداد الأصل والفائدة", "Interest only": "الفائدة فقط", "e.g. 10000": "مثلًا 50000", "e.g. 6.9": "مثلًا 6.5",
    "e.g. 280000": "مثلًا 1000000", "e.g. 28000": "مثلًا 100000", "e.g. 4.5": "مثلًا 5",
    "Monthly payment": "القسط الشهري", "Total to repay": "إجمالي المبلغ المسدَّد", "Total interest": "إجمالي الفائدة", "Number of payments": "عدد الأقساط",
    "Mortgage amount": "مبلغ التمويل", "Loan to value (LTV)": "نسبة التمويل من قيمة العقار", "Total repaid over {n}": "الإجمالي المسدَّد خلال {n}",
    "Enter how much you want to borrow.": "أدخل المبلغ الذي تريد اقتراضه.", "Enter the APR.": "أدخل معدل الفائدة السنوي.", "Enter the loan term.": "أدخل مدة القرض.",
    "Enter the property price.": "أدخل سعر العقار.", "The deposit must be less than the price.": "يجب أن تكون الدفعة الأولى أقل من السعر.",
    "Enter the interest rate.": "أدخل معدل الفائدة.", "Enter the mortgage term.": "أدخل مدة التمويل.",
}
_NW_ES = {"Number": "Número", "Language": "Idioma", "Currency": "Moneda", "Copy": "Copiar", "Copied ✓": "Copiado ✓", "Español": "Español", "English": "Inglés",
    "No currency": "Sin moneda", "Pounds (£)": "Libras (£)", "Dollars ($)": "Dólares ($)", "Euros (€)": "Euros (€)", "Mexican pesos (cheque style)": "Pesos mexicanos (estilo cheque)",
    "Saudi riyal": "Rial saudí", "UAE dirham": "Dírham de los EAU", "Egyptian pound": "Libra egipcia", "US dollar": "Dólar estadounidense",
    "Enter a whole number or a number with decimals, e.g. 1250.75": "Introduce un número entero o con decimales, p. ej. 1250,75",
    "That number is too large (up to 999 trillion).": "Ese número es demasiado grande (máximo 999 billones)."}
_NW_AR = {"Number": "الرقم", "Language": "اللغة", "Currency": "العملة", "Copy": "نسخ", "Copied ✓": "تم النسخ ✓", "Español": "الإسبانية", "English": "الإنجليزية",
    "No currency": "بدون عملة", "Pounds (£)": "جنيه إسترليني (£)", "Dollars ($)": "دولار ($)", "Euros (€)": "يورو (€)", "Mexican pesos (cheque style)": "بيزو مكسيكي (بأسلوب الشيكات)",
    "Saudi riyal": "ريال سعودي", "UAE dirham": "درهم إماراتي", "Egyptian pound": "جنيه مصري", "US dollar": "دولار أمريكي",
    "Enter a whole number or a number with decimals, e.g. 1250.75": "أدخل عددًا صحيحًا أو عددًا عشريًا، مثل 1250.75",
    "That number is too large (up to 999 trillion).": "الرقم كبير جدًا (الحد الأقصى 999 تريليون)."}

L10N["es"]["ui"].update(_LOAN_ES); L10N["es"]["ui"].update(_NW_ES)
L10N["es"]["ui"].update({
    "year|one": "{n} año", "year|other": "{n} años",
    # IVA
    "Amount": "Importe", "Country": "País", "Spain": "España", "Mexico": "México", "IVA rate": "Tipo de IVA", "Rate (%)": "Tipo (%)", "The amount": "El importe",
    "Doesn't include IVA (add it)": "No incluye IVA (añadirlo)", "Includes IVA (take it out)": "Incluye IVA (quitarlo)",
    "The 8% rate only applies to businesses registered for the northern or southern border-region tax incentive.": "La tasa del 8% solo se aplica a contribuyentes inscritos en el estímulo fiscal de la región fronteriza norte o sur.",
    "Calculated on your device. Rounded to 2 decimal places.": "Calculado en tu dispositivo. Redondeado a 2 decimales.",
    "21% (tipo general)": "21% (tipo general)", "10% (reducido)": "10% (reducido)", "4% (superreducido)": "4% (superreducido)", "0%": "0%",
    "16% (tasa general)": "16% (tasa general)", "8% (región fronteriza, con estímulo fiscal)": "8% (región fronteriza, con estímulo fiscal)", "0% (tasa cero)": "0% (tasa cero)",
    "Other rate": "Otro tipo", "Enter an amount.": "Introduce un importe.", "Enter a valid VAT rate.": "Introduce un tipo de IVA válido.",
    "Total with IVA": "Total con IVA", "Amount before IVA (base)": "Base imponible (sin IVA)", "IVA at {r}": "IVA al {r}",
    # DNI / NIE
    "DNI or NIE": "DNI o NIE",
    "Enter a DNI (8 numbers and a letter) or NIE (X, Y or Z, 7 numbers and a letter).": "Escribe un DNI (8 números y una letra) o un NIE (X, Y o Z, 7 números y una letra).",
    "An NIE has a letter X, Y or Z, then 7 numbers and a check letter.": "Un NIE tiene una letra X, Y o Z, 7 números y una letra de control.",
    "A DNI has 8 numbers and a check letter. Add leading zeros if needed.": "Un DNI tiene 8 números y una letra de control. Añade ceros a la izquierda si hace falta.",
    "That isn't a DNI or NIE format.": "No tiene formato de DNI ni de NIE.", "The check letter is {l}: {full}": "La letra es la {l}: {full}",
    "✓ Valid {t}: the check letter {l} is correct.": "✓ {t} válido: la letra {l} es correcta.",
    "✗ Not valid: the check letter should be {l}, not {g} ({full}).": "✗ No es válido: la letra debería ser {l}, no {g} ({full}).",
})

L10N["ar"]["ui"].update(_LOAN_AR); L10N["ar"]["ui"].update(_NW_AR)
L10N["ar"]["ui"].update({
    # Zakat
    "Enter amounts in your own currency. Leave anything that doesn't apply empty.": "أدخل المبالغ بعملتك المحلية، واترك ما لا ينطبق عليك فارغًا.",
    "Gold price per gram today": "سعر غرام الذهب اليوم", "Silver price per gram today": "سعر غرام الفضة اليوم", "Nisab based on": "حساب النصاب على أساس",
    "Silver: 595 grams (lower threshold)": "الفضة: 595 غرامًا (النصاب الأدنى)", "Gold: 85 grams": "الذهب: 85 غرامًا", "Your assets": "أموالك",
    "Cash at home and in bank accounts": "النقد في البيت وفي الحسابات المصرفية", "Gold you own (grams)": "الذهب الذي تملكه (بالغرام)", "Silver you own (grams)": "الفضة التي تملكها (بالغرام)",
    "Shares, funds and other investments": "الأسهم والصناديق والاستثمارات الأخرى", "Business stock and trade goods": "عروض التجارة والبضائع",
    "Money owed to you that you expect to get back": "الديون المرجوّ تحصيلها لك عند الآخرين", "Deductions": "الخصومات", "Debts and bills due now": "الديون والفواتير المستحقة الآن",
    "Calculated on your device. We don't store prices or amounts.": "يُحسب على جهازك، ولا نحفظ الأسعار ولا المبالغ.", "e.g. 105": "مثلًا 400", "e.g. 1.25": "مثلًا 5",
    "Check the highlighted amounts: use numbers only.": "راجع المبالغ المحددة: استخدم أرقامًا فقط.",
    "Enter today's price of 1 gram of gold to work out the nisab.": "أدخل سعر غرام الذهب اليوم لحساب النصاب.",
    "Enter today's price of 1 gram of silver to work out the nisab.": "أدخل سعر غرام الفضة اليوم لحساب النصاب.",
    "Enter the gold price per gram to value your gold.": "أدخل سعر غرام الذهب لتقييم ذهبك.", "Enter the silver price per gram to value your silver.": "أدخل سعر غرام الفضة لتقييم فضتك.",
    "Zakat due (2.5%)": "الزكاة الواجبة (2.5%)", "Total zakatable assets": "مجموع الأموال الزكوية", "Minus debts due now": "ناقص الديون المستحقة الآن",
    "Net zakatable wealth": "صافي المال الخاضع للزكاة", "Nisab (85 g of gold)": "النصاب (85 غرامًا من الذهب)", "Nisab (595 g of silver)": "النصاب (595 غرامًا من الفضة)",
    "Value of your gold": "قيمة ذهبك", "Value of your silver": "قيمة فضتك",
    "Your net wealth is at or above the nisab, so zakat is due if you have held it for one lunar (Hijri) year.": "صافي مالك بلغ النصاب، فتجب فيه الزكاة إذا حال عليه الحول (سنة هجرية كاملة).",
    "Your net wealth is below the nisab, so no zakat is due on it.": "صافي مالك دون النصاب، فلا زكاة فيه.",
    # Keyboard
    "Text typed with the wrong layout": "النص المكتوب بلغة لوحة المفاتيح الخطأ", "Convert": "التحويل", "Detect automatically": "اكتشاف تلقائي",
    "English keys → Arabic letters": "أحرف إنجليزية ← حروف عربية", "Arabic letters → English keys": "حروف عربية ← أحرف إنجليزية", "Ignore Caps Lock": "تجاهل Caps Lock",
    "Direction:": "الاتجاه:", "Corrected text": "النص المصحَّح",
    # Tashkeel
    "Arabic text": "النص العربي", "Remove tatweel (ـ)": "إزالة التطويل (ـ)", "Unify alef (أ إ آ → ا)": "توحيد الألف (أ إ آ ← ا)", "Final ى → ي": "ى في آخر الكلمة ← ي",
    "Final ة → ه": "ة في آخر الكلمة ← ه", "Text without diacritics": "النص بدون تشكيل", "{n} characters removed": "حُذف {n} من العلامات",
    # Direction
    "Your text": "نصك", "What do you need?": "ماذا تحتاج؟", "Fix for apps without Arabic support (join letters, reverse)": "إصلاح للبرامج التي لا تدعم العربية (وصل الحروف وعكسها)",
    "Add a right-to-left mark (RLM) to each line": "إضافة علامة من اليمين إلى اليسار (RLM) لكل سطر", "Isolate each line as right-to-left": "عزل كل سطر باتجاه من اليمين إلى اليسار",
    "Isolate each line as left-to-right": "عزل كل سطر باتجاه من اليسار إلى اليمين", "Remove all direction marks": "إزالة كل علامات الاتجاه", "Keep harakat": "الإبقاء على الحركات", "Result": "النتيجة",
})

L10N["es"]["pages"].update({
    "loan-calculator": _pg("Calculadora de préstamos", "Calcula la cuota mensual y los intereses de un préstamo personal o de coche.",
        "Calculadora de préstamos – Cuota mensual e intereses | etoolbox", "Calculadora de préstamos",
        "Calcula la cuota mensual, el total a devolver y los intereses de un préstamo personal, de coche o para tu negocio, a partir del importe, la TAE y el plazo.",
        "<h2>Cómo se calcula</h2><p>Convertimos la TAE en un tipo mensual y aplicamos la fórmula de cuota constante (sistema francés), la más habitual en España y Latinoamérica. La cuota de tu banco puede variar unos céntimos por comisiones y redondeos.</p>"
        "<p>¿Vas a comprar una vivienda? Usa la <a href='/es/calculadora-hipoteca/'>calculadora de hipoteca</a>.</p>",
        [("¿Qué diferencia hay entre TIN y TAE?", "El TIN es el tipo de interés puro. La TAE incluye además comisiones y la frecuencia de pago, por eso sirve para comparar ofertas."), ("¿Se guardan mis datos?", "No. El cálculo se hace en tu navegador.")]),
    "mortgage-calculator": _pg("Calculadora de hipoteca", "Calcula la cuota mensual de tu hipoteca, el porcentaje financiado y los intereses.",
        "Calculadora de hipoteca – Cuota mensual e intereses | etoolbox", "Calculadora de hipoteca",
        "Calcula la cuota mensual de tu hipoteca, el importe financiado, el porcentaje sobre el valor de la vivienda y los intereses totales, con amortización o solo intereses.",
        "<h2>Antes de firmar</h2><ul><li>Los bancos suelen financiar hasta el 80% del valor de tasación, así que necesitarás una entrada de al menos el 20% más los gastos de compra.</li>"
        "<li>El cálculo supone un tipo fijo durante todo el plazo. En una hipoteca variable o mixta, la cuota cambiará con el euríbor.</li><li>No incluye impuestos, notaría, registro ni seguros.</li></ul>",
        [("¿Cuánto puedo pedir?", "Como orientación, la cuota no debería superar el 30–35% de tus ingresos netos."), ("¿Se guardan mis datos?", "No. El cálculo se hace en tu navegador.")]),
    "iva-calculator": _pg("Calculadora de IVA", "Suma o quita el IVA de España (21%, 10%, 4%) o de México (16%, 8%).",
        "Calculadora de IVA – Añadir o quitar el 21% (España) o 16% (México) | etoolbox", "Calculadora de IVA",
        "Añade el IVA a un precio o desglósalo de un total. Incluye los tipos de España (21% general, 10% reducido y 4% superreducido) y de México (16% general y 8% en la región fronteriza), o cualquier otro tipo.",
        "<h2>Tipos de IVA</h2><ul><li><strong>España:</strong> 21% general, 10% reducido (por ejemplo, hostelería y algunos alimentos) y 4% superreducido (por ejemplo, pan, leche, libros y medicamentos). En Canarias se aplica el IGIC, y en Ceuta y Melilla, el IPSI.</li>"
        "<li><strong>México:</strong> 16% general. Los contribuyentes inscritos en el estímulo fiscal de las regiones fronterizas norte y sur pueden aplicar el 8%, prorrogado para 2026.</li></ul>"
        "<h2>Fórmulas</h2><p>Añadir IVA: total = importe × (1 + tipo ÷ 100). Quitar IVA: base = total ÷ (1 + tipo ÷ 100).</p>",
        [("¿Cómo quito el 21% de IVA a un precio?", "Divide el precio entre 1,21. Por ejemplo, 121 € con IVA son 100 € de base y 21 € de IVA."),
         ("¿Qué tipo aplico a mi factura?", "Depende del producto o servicio. Compruébalo en la Agencia Tributaria (España) o el SAT (México).")]),
    "dni-nie-validator": _pg("Validar DNI y NIE", "Comprueba si la letra de un DNI o NIE es correcta, o calcúlala.",
        "Validar DNI y NIE – Calcular la letra del DNI online | etoolbox", "Comprobar y calcular la letra del DNI o NIE",
        "Comprueba si un DNI o NIE es válido o calcula su letra de control a partir de los números. Al instante y sin que el número salga de tu navegador.",
        "<h2>Cómo se calcula la letra</h2><p>Se divide el número entre 23 y el resto indica la letra en la tabla TRWAGMYFPDXBNJZSQVHLCKE. En el NIE, la letra inicial se sustituye antes por un número: X = 0, Y = 1, Z = 2.</p>"
        "<p>Que la letra sea correcta solo indica que el número está bien formado, no que el documento exista. El ejemplo 12345678Z no pertenece a nadie.</p>",
        [("¿Se envía el número a algún sitio?", "No. La comprobación se hace en tu navegador y no se guarda nada."), ("¿Puedo escribirlo con espacios o guiones?", "Sí, se ignoran.")]),
    "number-to-words": _pg("Números a letras", "Escribe cantidades en letras para cheques, facturas y contratos.",
        "Convertir números a letras – Cantidades en letras para cheques y facturas | etoolbox", "Convertir números a letras",
        "Escribe cualquier número o importe en letras para cheques, facturas, pagarés y contratos. En español, inglés o árabe, con euros y céntimos, o pesos mexicanos al estilo cheque (… pesos 50/100 M.N.).",
        "<h2>Reglas que sigue</h2><ul><li>«Veintiún euros», «un millón de euros» y «mil millones» según las normas de la RAE.</li><li>Puedes escribir el número con coma decimal (1250,75) o con puntos de miles (1.250,75).</li></ul>"
        "<p>Revisa siempre las letras con las cifras antes de firmar un cheque o contrato.</p>",
        [("¿Hasta qué número llega?", "Hasta 999 billones, con dos decimales para importes."), ("¿Sirve para México?", "Sí. Elige «Pesos mexicanos» para el formato de cheque con M.N.")]),
})

L10N["ar"]["pages"].update({
    "zakat-calculator": _pg("حاسبة الزكاة", "احسب زكاة المال والذهب والفضة والمدخرات بنسبة 2.5%.",
        "حاسبة الزكاة 2026 – زكاة المال والذهب والفضة | etoolbox", "حاسبة الزكاة",
        "احسب زكاة مالك من النقد والذهب والفضة والاستثمارات وعروض التجارة. أدخل سعر غرام الذهب والفضة اليوم، واختر نصاب الذهب أو الفضة، لتعرف مقدار الزكاة بنسبة 2.5% وبأي عملة.",
        "<h2>طريقة الحساب</h2><ol><li>يُقيَّم ما تملكه من ذهب وفضة بالأسعار التي تدخلها.</li><li>تُجمع الأموال الزكوية وتُطرح منها الديون المستحقة الآن.</li><li>إذا بلغ الصافي <strong>النصاب</strong> وحال عليه الحول (سنة هجرية)، فالزكاة ربع العشر أي 2.5%.</li></ol>"
        "<h2>نصاب الذهب أم الفضة؟</h2><p>النصاب 85 غرامًا من الذهب أو 595 غرامًا من الفضة. واختلف العلماء المعاصرون في أيهما يُعتمد لزكاة النقود. نصاب الفضة أقل بكثير، فتجب الزكاة على عدد أكبر من الناس وهو أحوط وأنفع للفقراء، ويعتمد آخرون نصاب الذهب لثبات قيمته. اتبع من تثق به من أهل العلم.</p>"
        "<p class='note'>تعتمد بعض الجهات أوزانًا مختلفة قليلًا مثل 87.48 غرامًا من الذهب و612.36 غرامًا من الفضة. هذه الحاسبة للاسترشاد العام، وفي العقارات والتقاعد والشركات وما أشكل عليك فاسأل أهل العلم.</p>"
        "<p>لمعرفة تاريخ نهاية الحول استخدم <a href='/ar/hijri-date-converter/'>محوّل التاريخ الهجري</a>.</p>",
        [("لماذا أُدخل سعر الذهب والفضة بنفسي؟", "لأن الأسعار تتغير يوميًا وتختلف من بلد إلى آخر ومن عملة إلى أخرى. أدخل سعر الغرام اليوم من محل ذهب أو مصرف محلي ليكون النصاب صحيحًا."),
         ("هل يدخل الحلي في الزكاة؟", "اختلف العلماء في زكاة حلي الذهب والفضة المعدّ للاستعمال. أدخله إذا كان مذهبك يوجب زكاته. أما الأحجار الكريمة والأغراض الشخصية فلا زكاة فيها عادة."),
         ("هل تُحفظ بياناتي؟", "لا. يجري الحساب كله في متصفحك.")]),
    "loan-calculator": _pg("حاسبة القروض", "احسب القسط الشهري وإجمالي الفائدة لأي قرض.",
        "حاسبة القرض الشخصي – القسط الشهري وإجمالي الفائدة | etoolbox", "حاسبة القروض والأقساط",
        "احسب القسط الشهري وإجمالي المبلغ المسدَّد والفائدة لقرض شخصي أو قرض سيارة أو تمويل تجاري، بإدخال المبلغ ومعدل الفائدة السنوي والمدة. تعمل بأي عملة.",
        "<h2>طريقة الحساب</h2><p>نحوّل المعدل السنوي إلى معدل شهري ونطبّق معادلة القسط الثابت المعتادة. قد يختلف قسط البنك قليلًا بسبب الرسوم والتقريب.</p>"
        "<p class='note'>في التمويل الإسلامي (المرابحة) يُذكر غالبًا «معدل الربح» بدل الفائدة. إذا كان المعدل ثابتًا على أصل المبلغ (معدل ثابت)، فقد يكون القسط أعلى مما تظهره الحاسبة، فاسأل جهة التمويل عن المعدل السنوي الفعلي (APR).</p>",
        [("ما الفرق بين المعدل الثابت والمتناقص؟", "المعدل الثابت يُحسب على كامل المبلغ طوال المدة، والمتناقص يُحسب على الرصيد المتبقي. تستخدم هذه الحاسبة الرصيد المتناقص."), ("هل تُحفظ بياناتي؟", "لا. يجري الحساب في متصفحك.")]),
    "mortgage-calculator": _pg("حاسبة التمويل العقاري", "احسب القسط الشهري لتمويل المنزل ونسبة التمويل وإجمالي الفائدة.",
        "حاسبة التمويل العقاري – قسط قرض المنزل الشهري | etoolbox", "حاسبة التمويل العقاري (قرض السكن)",
        "احسب القسط الشهري لتمويل منزلك ومبلغ التمويل ونسبته من قيمة العقار وإجمالي الفائدة أو الربح، بإدخال السعر والدفعة الأولى والمعدل والمدة. تعمل بأي عملة.",
        "<h2>قبل أن توقّع</h2><ul><li>تحدد كثير من البنوك المركزية العربية حدًا أعلى لنسبة التمويل من قيمة العقار، فتحتاج إلى دفعة أولى مناسبة.</li><li>تفترض الحاسبة معدلًا ثابتًا طوال المدة.</li><li>لا تشمل الرسوم والتأمين وضريبة التصرفات العقارية.</li></ul>",
        [("كم يمكنني أن أقترض؟", "تحدد البنوك عادة حدًا أعلى للقسط نسبةً من راتبك الشهري، وتختلف النسبة من بلد إلى آخر."), ("هل تُحفظ بياناتي؟", "لا. يجري الحساب في متصفحك.")]),
    "number-to-words": _pg("تفقيط الأرقام", "حوّل الأرقام والمبالغ إلى كلمات عربية للشيكات والفواتير.",
        "تفقيط الأرقام – تحويل الأرقام إلى حروف عربية للشيكات | etoolbox", "تفقيط الأرقام (تحويل الأرقام إلى كلمات)",
        "اكتب أي رقم أو مبلغ بالحروف للشيكات والفواتير والعقود: «فقط ألف ومئتان وخمسون ريالًا لا غير». يدعم الريال السعودي والدرهم الإماراتي والجنيه المصري والدولار مع الهللات والفلوس والقروش، وبالإنجليزية والإسبانية أيضًا.",
        "<h2>قواعد التفقيط</h2><ul><li>يُستخدم التمييز الصحيح للعملة: ريالان، ثلاثة ريالات، أحد عشر ريالًا، مئة ريال.</li><li>يمكنك كتابة الأرقام الهندية مثل ١٢٣ أو العربية 123.</li></ul><p>راجع التفقيط مع الرقم دائمًا قبل توقيع الشيك أو العقد.</p>",
        [("ما أكبر رقم يمكن تفقيطه؟", "حتى 999 تريليون، مع منزلتين عشريتين للمبالغ."), ("هل يدعم عملات أخرى؟", "يدعم الريال السعودي والدرهم الإماراتي والجنيه المصري والدولار الأمريكي، ويمكن اختيار «بدون عملة».")]),
    "arabic-keyboard-converter": _pg("تحويل لغة الكيبورد", "صحّح النص المكتوب بلغة لوحة المفاتيح الخطأ، من الإنجليزية إلى العربية والعكس.",
        "تحويل الكتابة من إنجليزي إلى عربي – تصحيح لغة الكيبورد | etoolbox", "تصحيح النص المكتوب بلغة الكيبورد الخطأ",
        "كتبت جملة كاملة ولوحة المفاتيح على اللغة الخطأ؟ الصقها هنا لتتحول «hgsghl ugd;l» إلى «السلام عليكم»، أو الحروف العربية إلى الإنجليزية التي قصدتها. يعمل في الاتجاهين فورًا.",
        "<h2>كيف يعمل؟</h2><p>لكل مفتاح حرف إنجليزي وحرف عربي. تستبدل الأداة كل حرف بالحرف الموجود على المفتاح نفسه في لوحة المفاتيح العربية القياسية (101) المستخدمة في ويندوز وماك. مثلًا <strong>h</strong> هو <strong>ا</strong> و<strong>g</strong> هو <strong>ل</strong> و<strong>b</strong> هو <strong>لا</strong>.</p>"
        "<p>تعطي المفاتيح مع Shift الحركات، لذلك أبقِ خيار <strong>تجاهل Caps Lock</strong> مفعّلًا إلا إذا قصدت كتابة الحركات.</p><p>لإزالة التشكيل استخدم <a href='/ar/remove-arabic-diacritics/'>إزالة التشكيل</a>.</p>",
        [("ما لوحة المفاتيح المعتمدة؟", "اللوحة العربية القياسية (101). بعض اللوحات مثل AZERTY العربية تضع بعض الحروف في أماكن مختلفة."), ("هل يُرسَل نصي؟", "لا. يجري التحويل في متصفحك.")]),
    "remove-arabic-diacritics": _pg("إزالة التشكيل", "احذف الحركات والتنوين والشدة والتطويل من النص العربي.",
        "إزالة التشكيل من النص العربي – حذف الحركات أونلاين | etoolbox", "إزالة التشكيل من النص العربي",
        "احذف الفتحة والضمة والكسرة والسكون والشدة والتنوين وعلامات المصحف من النص العربي دفعة واحدة. ويمكنك أيضًا حذف التطويل (ـ) وتوحيد أشكال الألف والياء والتاء المربوطة للبحث وتنظيف البيانات.",
        "<h2>ما الذي يُحذف؟</h2><ul><li>الحركات القصيرة: الفتحة والضمة والكسرة وتنوينها.</li><li>السكون والشدة والألف الخنجرية (ٰ).</li><li>علامات الضبط الصغيرة في رسم المصحف.</li><li>التطويل (الكشيدة) إن اخترت ذلك.</li></ul>"
        "<p>لا تتغير الحروف نفسها إلا إذا فعّلت أحد خيارات <strong>التوحيد</strong>، وهي مفيدة لفهارس البحث والجداول ومطابقة الأسماء المكتوبة بأشكال مختلفة.</p>",
        [("هل تتغير الحروف؟", "لا. تُحذف العلامات فوق الحروف وتحتها فقط، إلا إذا فعّلت خيار التوحيد."), ("هل تعمل مع نص القرآن؟", "نعم، وتحذف علامات الرسم العثماني أيضًا.")]),
    "arabic-text-direction": _pg("إصلاح اتجاه النص العربي", "أصلح النص العربي المقلوب أو المقطّع، وأضف علامات الاتجاه RTL.",
        "إصلاح الكتابة العربية المقلوبة والمقطعة – فوتوشوب وغيره | etoolbox", "إصلاح النص العربي المقلوب والمقطّع",
        "تظهر العربية حروفًا منفصلة ومقلوبة في فوتوشوب أو Unity أو برنامج قديم؟ حوّلها إلى نص متصل من اليمين إلى اليسار تعرضه هذه البرامج بشكل صحيح، أو أضف علامات RTL لتظهر الأسطر العربية صحيحة بجانب الإنجليزية والأرقام.",
        "<h2>أي خيار أستخدم؟</h2><ul><li><strong>إصلاح للبرامج التي لا تدعم العربية</strong> يحوّل الحروف إلى أشكالها المتصلة (أول الكلمة ووسطها وآخرها) ويعكس السطر. استخدمه في فوتوشوب دون ميزات الشرق الأوسط وUnity وبرامج المونتاج القديمة واللوحات الإعلانية.</li>"
        "<li><strong>RLM</strong> و<strong>العزل</strong> يضيفان علامات يونيكود غير مرئية، تفيد عندما تقفز علامات الترقيم أو الأرقام إلى الطرف الخطأ في الرسائل والتعليقات والجداول.</li></ul>"
        "<p>لا تستخدم النص المُصلَح في البرامج التي تدعم العربية مثل Word والمتصفحات والهواتف، لأنه سيظهر مقلوبًا فيها.</p>",
        [("لماذا تظهر العربية حروفًا منفصلة؟", "بعض البرامج لا تصل الحروف العربية ولا تعرضها من اليمين إلى اليسار، وهذه الأداة تقوم بالأمرين."), ("هل علامات الاتجاه مرئية؟", "لا. هي أحرف يونيكود غير مرئية تخبر البرامج باتجاه النص.")]),
})

L10N["es"]["ui"]["Your calculations appear here."] = "Aquí aparecerán tus cálculos."
L10N["ar"]["ui"]["Your calculations appear here."] = "ستظهر عملياتك الحسابية هنا."
