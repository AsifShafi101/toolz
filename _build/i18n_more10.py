# Phase 5 translations, batch 4: watermark photos and photo collage maker (es + ar).

L10N["es"]["slugs"].update({"add-watermark-to-image": "marca-de-agua-fotos", "photo-collage-maker": "hacer-collage-fotos"})
L10N["ar"]["slugs"].update({s: s for s in ("add-watermark-to-image", "photo-collage-maker")})

_P10 = [
    # Watermark
    ("Choose photos or drop them here", "Elige fotos o arrástralas aquí", "اختر الصور أو اسحبها إلى هنا"),
    ("JPG, PNG or WebP · up to 50 at a time · never uploaded", "JPG, PNG o WebP · hasta 50 a la vez · sin subirlas", "JPG أو PNG أو WebP · حتى 50 صورة · لا تُرفع أبدًا"),
    ("Watermark type", "Tipo de marca de agua", "نوع العلامة المائية"), ("Logo / image", "Logo / imagen", "شعار / صورة"), ("Text", "Texto", "نص"),
    ("© Your Business", "© Tu negocio", "© نشاطك التجاري"), ("Quick text", "Texto rápido", "نص سريع"), ("SAMPLE", "MUESTRA", "عينة"), ("PROOF", "PRUEBA", "نسخة تجريبية"), ("Do not copy", "No copiar", "يُمنع النسخ"),
    ("Font", "Fuente", "الخط"), ("Helvetica Bold", "Helvetica negrita", "Helvetica عريض"), ("Helvetica", "Helvetica", "Helvetica"), ("Times Bold", "Times negrita", "Times عريض"), ("Courier Bold", "Courier negrita", "Courier عريض"),
    ("Choose your logo", "Elige tu logo", "اختر شعارك"), ("PNG with a transparent background works best", "Funciona mejor un PNG con fondo transparente", "الأفضل ملف PNG بخلفية شفافة"),
    ("Position", "Posición", "الموضع"), ("Tiled across the image (strongest)", "En mosaico por toda la imagen (la más segura)", "مكررة على كامل الصورة (الأقوى)"), ("Centre", "Centro", "الوسط"),
    ("Top left", "Arriba a la izquierda", "أعلى اليسار"), ("Top centre", "Arriba en el centro", "أعلى الوسط"), ("Top right", "Arriba a la derecha", "أعلى اليمين"),
    ("Middle left", "En medio a la izquierda", "منتصف اليسار"), ("Middle right", "En medio a la derecha", "منتصف اليمين"),
    ("Bottom left", "Abajo a la izquierda", "أسفل اليسار"), ("Bottom centre", "Abajo en el centro", "أسفل الوسط"), ("Bottom right", "Abajo a la derecha", "أسفل اليمين"),
    ("Angle:", "Ángulo:", "الزاوية:"), ("Size:", "Tamaño:", "الحجم:"), ("of the width", "del ancho", "من العرض"), ("Opacity:", "Opacidad:", "الشفافية:"), ("Tile spacing:", "Separación:", "التباعد:"),
    ("Add an outline so it shows on light and dark areas", "Añadir contorno para que se vea en zonas claras y oscuras", "إضافة حدّ لتظهر على المناطق الفاتحة والداكنة"),
    ("Same format as the original", "Mismo formato que el original", "نفس صيغة الأصل"), ("Watermark photos", "Poner marca de agua", "إضافة العلامة المائية"),
    ("Choose photos to see a live preview.", "Elige fotos para ver una vista previa.", "اختر الصور لرؤية معاينة مباشرة."), ("Download all (.zip)", "Descargar todo (.zip)", "تنزيل الكل (‎.zip)"),
    ("Please choose JPG, PNG or WebP images.", "Elige imágenes JPG, PNG o WebP.", "اختر صورًا بصيغة JPG أو PNG أو WebP."),
    ("Choose a logo or image to use as the watermark.", "Elige un logo o una imagen para la marca de agua.", "اختر شعارًا أو صورة لاستخدامها كعلامة مائية."),
    ("Type the watermark text.", "Escribe el texto de la marca de agua.", "اكتب نص العلامة المائية."),
    ("Watermarking {i} of {n}…", "Procesando {i} de {n}…", "جارٍ معالجة {i} من {n}…"), ("Download", "Descargar", "تنزيل"),
    # Collage
    ("Layout", "Diseño", "التخطيط"), ("2 photos side by side", "2 fotos una al lado de otra", "صورتان جنبًا إلى جنب"), ("2 photos stacked", "2 fotos una encima de otra", "صورتان فوق بعضهما"),
    ("3 photos: 1 large left", "3 fotos: 1 grande a la izquierda", "3 صور: واحدة كبيرة يسارًا"), ("3 photos: 1 large top", "3 fotos: 1 grande arriba", "3 صور: واحدة كبيرة في الأعلى"),
    ("4 photos: 2 × 2 grid", "4 fotos: cuadrícula 2 × 2", "4 صور: شبكة 2 × 2"), ("5 photos", "5 fotos", "5 صور"), ("6 photos: 3 × 2", "6 fotos: 3 × 2", "6 صور: 3 × 2"), ("9 photos: 3 × 3", "9 fotos: 3 × 3", "9 صور: 3 × 3"),
    ("Square (Instagram post)", "Cuadrado (publicación de Instagram)", "مربع (منشور إنستغرام)"), ("Portrait 4:5 (Instagram)", "Vertical 4:5 (Instagram)", "عمودي 4:5 (إنستغرام)"),
    ("Landscape 16:9", "Horizontal 16:9", "أفقي 16:9"), ("A4 print (300 dpi)", "Impresión A4 (300 ppp)", "طباعة A4 ‏(300 نقطة/بوصة)"),
    ("Spacing", "Separación", "التباعد"), ("Rounded corners", "Esquinas redondeadas", "زوايا مستديرة"), ("Background", "Fondo", "الخلفية"), ("Size", "Tamaño", "المقاس"), ("Format", "Formato", "الصيغة"),
    ("· Click an empty box to add a photo, or drop several at once. Drag a photo to change which part shows, or click it to replace it.",
     "· Haz clic en un hueco para añadir una foto o arrastra varias a la vez. Arrastra una foto para elegir qué parte se ve, o haz clic para cambiarla.",
     "· انقر على خانة فارغة لإضافة صورة أو اسحب عدة صور معًا. اسحب الصورة لاختيار الجزء الظاهر منها، أو انقر عليها لاستبدالها."),
    ("Add photos", "Añadir fotos", "إضافة صور"), ("Download collage", "Descargar collage", "تنزيل الكولاج"), ("+ Add photo", "+ Añadir foto", "+ إضافة صورة"),
    ("Collage. Click an empty box to add a photo, drag a photo to reposition it.", "Collage. Haz clic en un hueco para añadir una foto y arrástrala para colocarla.", "كولاج. انقر على خانة فارغة لإضافة صورة، واسحب الصورة لتغيير موضعها."),
]
for _en, _es, _ar in _P10:
    L10N["es"]["ui"][_en] = _es; L10N["ar"]["ui"][_en] = _ar

L10N["es"]["pages"].update({
    "add-watermark-to-image": _pg("Marca de agua en fotos", "Añade tu texto o logo como marca de agua a hasta 50 fotos a la vez.",
        "Poner marca de agua a fotos gratis – Texto o logo en JPG y PNG | etoolbox", "Poner marca de agua a tus fotos",
        "Protege tus fotos con una marca de agua de texto o con tu logo. Hasta 50 imágenes JPG, PNG o WebP a la vez, en mosaico o en una esquina, y descárgalas todas en un zip. Gratis, sin registro y sin subir nada.",
        "<h2>Cómo poner marca de agua</h2><ol><li>Elige una o varias fotos (hasta 50).</li><li>Escribe tu texto, por ejemplo <em>© Tu negocio</em>, o sube tu logo.</li><li>Elige <strong>En mosaico</strong> para la máxima protección o una esquina para algo discreto, y ajusta el tamaño y la opacidad.</li><li>Pulsa <strong>Poner marca de agua</strong> y descárgalas una a una o en un zip.</li></ol>"
        "<h2>Consejos</h2><ul><li>Una marca en mosaico es mucho más difícil de recortar o borrar que un logo en una esquina.</li><li>Una opacidad del 30–50% protege sin estropear la foto.</li><li>Guarda siempre tus originales sin marca.</li></ul>"
        "<h2>Ideal para</h2><ul><li>Fotos de productos para Wallapop, Vinted, Etsy o tu web</li><li>Fotos de pisos en venta o alquiler</li><li>Pruebas de sesiones fotográficas</li></ul>",
        [("¿Es gratis?", "Sí. Sin registro, sin límites y sin añadir nuestra marca a tus fotos."), ("¿Se suben mis fotos?", "No. La marca de agua se añade en tu navegador."),
         ("¿Puedo quitar la marca de agua de una foto de otra persona?", "No. etoolbox solo añade marcas de agua. Quitar la de otra persona suele infringir sus derechos de autor.")]),
    "photo-collage-maker": _pg("Hacer collage de fotos", "Junta de 2 a 9 fotos en una sola imagen para Instagram o para imprimir.",
        "Hacer un collage de fotos gratis online | etoolbox", "Hacer un collage de fotos",
        "Junta de 2 a 9 fotos en una sola imagen. Elige un diseño y un tamaño para Instagram, historias, Facebook o para imprimir en A4, y ajusta la separación, las esquinas y el fondo. Gratis, sin marca de agua y sin subir nada.",
        "<h2>Cómo hacer un collage</h2><ol><li>Elige un diseño y el tamaño que necesitas.</li><li>Pulsa <strong>Añadir fotos</strong> y selecciónalas todas a la vez, o haz clic en cada hueco.</li><li>Arrastra dentro de una foto para elegir qué parte se ve.</li><li>Ajusta la separación, las esquinas y el fondo, y pulsa <strong>Descargar collage</strong>.</li></ol>"
        "<h2>¿Qué tamaño elijo?</h2><ul><li><strong>Cuadrado</strong> o <strong>vertical 4:5</strong> para publicaciones de Instagram y Facebook.</li><li><strong>Historia 9:16</strong> para historias de Instagram, Facebook y WhatsApp.</li><li><strong>A4</strong> para imprimir.</li></ul>",
        [("¿Cuántas fotos puedo usar?", "De 2 a 9, según el diseño."), ("¿Lleva marca de agua?", "No. El collage se guarda sin marcas ni logos."), ("¿Se suben mis fotos?", "No. El collage se crea en tu navegador.")]),
})
L10N["ar"]["pages"].update({
    "add-watermark-to-image": _pg("إضافة علامة مائية للصور", "أضف نصك أو شعارك كعلامة مائية إلى 50 صورة دفعة واحدة.",
        "إضافة علامة مائية على الصور مجانًا – نص أو شعار | etoolbox", "إضافة علامة مائية إلى الصور",
        "احمِ صورك بعلامة مائية نصية أو بشعارك. حتى 50 صورة JPG أو PNG أو WebP دفعة واحدة، مكررة على الصورة أو في زاوية، ثم نزّلها كلها في ملف zip. مجاني وبدون تسجيل ولا يُرفع أي شيء.",
        "<h2>طريقة الاستخدام</h2><ol><li>اختر صورة أو أكثر (حتى 50).</li><li>اكتب النص مثل <em>© اسم متجرك</em> أو ارفع شعارك.</li><li>اختر <strong>مكررة على كامل الصورة</strong> لأقوى حماية أو زاوية لعلامة خفيفة، ثم اضبط الحجم والشفافية.</li><li>اضغط <strong>إضافة العلامة المائية</strong> ونزّل الصور واحدة واحدة أو في ملف zip.</li></ol>"
        "<h2>نصائح</h2><ul><li>العلامة المكررة أصعب بكثير في القص أو الإزالة من شعار في الزاوية.</li><li>شفافية بين 30 و50% تحمي الصورة دون أن تفسدها.</li><li>احتفظ دائمًا بنسخك الأصلية دون علامة.</li></ul>"
        "<h2>مناسبة لـ</h2><ul><li>صور المنتجات للمتاجر الإلكترونية وإنستغرام</li><li>صور العقارات للبيع أو الإيجار</li><li>نماذج جلسات التصوير للعملاء</li></ul>",
        [("هل الأداة مجانية؟", "نعم، بدون تسجيل وبدون حدود ودون إضافة علامتنا إلى صورك."), ("هل تُرفع صوري؟", "لا. تُضاف العلامة المائية في متصفحك."),
         ("هل يمكنني إزالة علامة مائية من صورة شخص آخر؟", "لا. هذه الأداة تضيف العلامات فقط، وإزالة علامة غيرك تنتهك حقوقه عادةً.")]),
    "photo-collage-maker": _pg("صانع الكولاج", "اجمع من 2 إلى 9 صور في صورة واحدة لإنستغرام أو للطباعة.",
        "عمل كولاج صور مجانًا أونلاين – دمج الصور في صورة واحدة | etoolbox", "عمل كولاج صور",
        "اجمع من 2 إلى 9 صور في صورة واحدة. اختر التخطيط والمقاس لإنستغرام أو القصص أو فيسبوك أو للطباعة بحجم A4، واضبط التباعد والزوايا والخلفية. مجاني وبدون علامة مائية ولا يُرفع أي شيء.",
        "<h2>طريقة عمل الكولاج</h2><ol><li>اختر التخطيط والمقاس الذي تحتاجه.</li><li>اضغط <strong>إضافة صور</strong> واختر الصور كلها مرة واحدة، أو انقر على كل خانة.</li><li>اسحب داخل الصورة لاختيار الجزء الظاهر.</li><li>اضبط التباعد والزوايا والخلفية ثم اضغط <strong>تنزيل الكولاج</strong>.</li></ol>"
        "<h2>أي مقاس أختار؟</h2><ul><li><strong>مربع</strong> أو <strong>عمودي 4:5</strong> لمنشورات إنستغرام وفيسبوك.</li><li><strong>قصة 9:16</strong> لقصص إنستغرام وفيسبوك وواتساب.</li><li><strong>A4</strong> للطباعة.</li></ul>",
        [("كم صورة يمكنني استخدامها؟", "من 2 إلى 9 حسب التخطيط."), ("هل توجد علامة مائية؟", "لا. يُحفظ الكولاج دون أي علامة أو شعار."), ("هل تُرفع صوري؟", "لا. يُصنع الكولاج في متصفحك.")]),
})
