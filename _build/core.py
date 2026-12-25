import re
"""Shared layout helpers for the etoolbox static site generator."""
import json, os, html

OUT = "/home/claude/toolz"
SITE = "https://etoolbox.co.uk"
YEAR = "2026"

# The logo mark is a small 3D cube (each face shows the etoolbox mark) that tumbles in different directions.
LOGO = ('<span class="logo-mark cube3d" aria-hidden="true"><span class="cube3d-in">'
        + "".join(f'<i class="cf cf{i}"></i>' for i in range(1, 7)) + '</span></span>')


STAT_TXT = {
    "en": {"aria": "etoolbox in numbers", "tools": ("Free tools", "PDFs, images & more"), "langs": ("Languages", "EN · ES · عربي"),
           "up": ("Files uploaded", "Runs on your device"), "free": ("Free", "No sign-up needed"), "used": ("Times used", "and counting")},
    "es": {"aria": "etoolbox en cifras", "tools": ("Herramientas gratis", "PDF, imágenes y más"), "langs": ("Idiomas", "EN · ES · عربي"),
           "up": ("Archivos subidos", "Todo en tu dispositivo"), "free": ("Gratis", "Sin registro"), "used": ("Usos", "y subiendo")},
    "ar": {"aria": "etoolbox بالأرقام", "tools": ("أداة مجانية", "PDF وصور والمزيد"), "langs": ("لغات", "EN · ES · عربي"),
           "up": ("ملفات تُرفع", "كل شيء على جهازك"), "free": ("مجاني", "بدون تسجيل"), "used": ("مرة استخدام", "والعدد في ازدياد")},
}


def stat_bar(lang, n_tools):
    t = STAT_TXT[lang]
    def tile(num, key, suffix="", extra=""):
        a, b = t[key]
        return (f'<li class="sbi sb-{key}"{extra}><span class="sb-sq" aria-hidden="true"></span><div class="sb-txt">'
                f'<strong class="sb-n" dir="ltr"><span data-count="{num}">{num}</span>{f"<b>{suffix}</b>" if suffix else ""}</strong>'
                f'<span class="sb-l">{a}</span><span class="sb-s">{b}</span></div></li>')
    return (f'<div class="wrap sb-wrap"><ul class="sb-bar" aria-label="{t["aria"]}">' + tile(n_tools, "tools")
            + tile(3, "langs") + tile(0, "up") + tile(100, "free", "%") + tile(0, "used", "", ' id="stat-used" hidden') + "</ul></div>")


def big_cube():
    """Hero 3x3x3 cube made of small cubes in the logo colours; the top layer twists like a puzzle cube."""
    accents = {(0, 0, 2): "o", (2, 0, 2): "w", (0, 2, 2): "w", (2, 2, 2): "o", (1, 1, 2): "n",
               (2, 0, 0): "o", (0, 1, 0): "w", (2, 2, 1): "o", (0, 0, 1): "w", (1, 2, 0): "o"}
    def cubelet(x, y, z):
        acc = accents.get((x, y, z), "")
        faces = "".join(f'<i class="bf bf{i}{" acc-" + acc if acc and i == (1 if z == 2 else 3 if z == 0 else 2 if x == 2 else 4) else ""}"></i>' for i in range(1, 7))
        return f'<span class="bc" style="--x:{x - 1};--y:{y - 1};--z:{z - 1}">{faces}</span>'
    top = "".join(cubelet(x, 0, z) for x in range(3) for z in range(3))
    rest = "".join(cubelet(x, y, z) for y in (1, 2) for x in range(3) for z in range(3))
    return ('<div class="hero-cube" aria-hidden="true"><div class="hc-rot">'
            f'<div class="hc-layer hc-top">{top}</div><div class="hc-layer">{rest}</div></div><div class="hc-floor"></div></div>')


CATS = [
    ("docs", "Invoices & business documents", "Professional documents in minutes, saved as a PDF.", [
        ("invoice-generator", "🧾", "Invoice generator", "Make a professional invoice with VAT and save it as a PDF."),
        ("quote-generator", "📝", "Quote generator", "Send customers a clear, professional quote or estimate."),
        ("shipping-label-maker", "📦", "4×6 shipping label maker", "Make a print-ready 4×6 address label for a parcel, with a barcode."),
        ("email-signature-generator", "✉️", "Email signature generator", "A professional signature for Gmail, Outlook and Apple Mail."),
        ("barcode-generator", "▥", "Barcode generator", "EAN-13, UPC-A and Code 128 barcodes for products and stock."),
    ]),
    ("pdf", "PDF tools", "Merge, split, convert and number PDFs. Files never leave your device.", [
        ("merge-pdf", "📑", "Merge PDF", "Combine several PDFs into one file, in any order."),
        ("split-pdf", "✂️", "Split PDF", "Extract pages, remove pages or split into separate files."),
        ("delete-pdf-pages", "🗑️", "Delete PDF pages", "Remove pages from a PDF by clicking them. See every page first."),
        ("extract-pdf-pages", "📑", "Extract PDF pages", "Pick the pages you need and save them as a new PDF."),
        ("reorder-pdf-pages", "🔀", "Reorder PDF pages", "Drag pages into a new order, rotate them and save."),
        ("crop-pdf", "✂️", "Crop PDF", "Trim margins or cut pages down to the part you need."),
        ("redact-pdf", "⬛", "Redact PDF", "Black out names and numbers permanently, with text search."),
        ("fill-pdf-form", "📝", "Fill PDF form", "Type into fillable PDF forms and download the completed file."),
        ("pdf-header-footer", "📑", "Add header & footer to PDF", "Page X of Y, dates, file names and text on every page."),
        ("flatten-pdf", "🧱", "Flatten PDF", "Lock form fields, comments and stamps so they can't be edited."),
        ("extract-images-from-pdf", "🖼️", "Extract images from PDF", "Save every picture inside a PDF as PNG or JPG."),
        ("n-up-pdf", "🔲", "Multiple pages per sheet", "Print 2, 4, 6, 8, 9 or 16 PDF pages on each sheet."),
        ("pdf-booklet-maker", "📖", "PDF booklet maker", "Print, fold and staple an A5 booklet from any PDF."),
        ("pdf-to-text", "📝", "PDF to text", "Get all the text out of a PDF, including scanned pages."),
        ("ocr-pdf", "🔍", "OCR PDF", "Read the text in a scanned PDF so you can copy and search it."),
        ("jpg-to-pdf", "🖼️", "JPG to PDF", "Turn photos and scans into a single PDF."),
        ("pdf-to-jpg", "🏞️", "PDF to JPG", "Save every PDF page as a JPG or PNG image."),
        ("rotate-pdf", "🔃", "Rotate PDF", "Fix sideways or upside-down pages."),
        ("add-page-numbers-to-pdf", "🔢", "Add page numbers", "Number the pages of any PDF."),
        ("compress-pdf", "🗜️", "Compress PDF", "Make PDFs smaller for email and uploads."),
        ("add-watermark-to-pdf", "💧", "Add watermark to PDF", "Stamp text or your logo on every page, tiled or centred."),
        ("remove-watermark-from-pdf", "🧽", "Remove watermark from PDF", "Strip DRAFT, CONFIDENTIAL or SAMPLE layers from your own PDFs."),
        ("sign-pdf", "✍️", "Sign PDF", "Draw, type or upload your signature and place it on a PDF."),
        ("protect-pdf", "🔒", "Protect PDF", "Add a password with strong AES-256 encryption."),
        ("unlock-pdf", "🔓", "Unlock PDF", "Remove the password from a PDF you can open."),
        ("pdf-to-excel", "📊", "PDF to Excel", "Turn PDF tables and statements into an Excel spreadsheet."),
        ("pdf-to-word", "📄", "PDF to Word", "Turn PDF text into an editable Word document."),
        ("word-to-pdf", "📘", "Word to PDF", "Convert .docx documents to PDF."),
        ("compare-documents", "🆚", "Compare documents", "Spot every change between two PDFs, Word files or texts."),
        ("image-to-text", "🔤", "Image to text (OCR)", "Copy text out of screenshots, photos and scans."),
        ("invoice-data-extractor", "🧮", "Invoice data extractor", "Pull totals, VAT and dates from PDF invoices into a spreadsheet."),
    ]),
    ("files", "File tools", "Bulk-rename, de-duplicate and verify files. They never leave your computer.", [
        ("batch-file-renamer", "🏷️", "Batch file renamer", "Rename hundreds of files at once with patterns and numbering."),
        ("duplicate-file-finder", "👯", "Duplicate file finder", "Find identical files in a folder and see how much space you can free."),
        ("file-checksum", "🔏", "File checksum checker", "Get MD5/SHA-256 hashes and verify downloads."),
    ]),
    ("money", "Money & tax calculators", "UK pay, VAT, pricing and borrowing, using 2026/27 rates.", [
        ("stamp-duty-calculator", "🏠", "Stamp duty calculator", "SDLT, LBTT and LTT for first-time buyers, movers and second homes."),
        ("student-loan-repayment-calculator", "🎓", "Student loan repayment calculator", "Monthly repayments for Plan 1, 2, 4, 5 and Postgraduate loans."),
        ("savings-interest-tax-calculator", "💷", "Tax on savings interest calculator", "Personal Savings Allowance and the £5,000 starting rate."),
        ("minimum-wage-calculator", "⏱️", "Minimum wage checker", "Check your pay against the April 2026 minimum wage rates."),
        ("employee-cost-calculator", "🧑‍💼", "Employee cost calculator", "Salary plus employer NI and pension: the true cost of hiring."),
        ("sick-pay-calculator", "🤒", "Statutory Sick Pay calculator", "SSP from day one: £123.25 a week or 80% of pay (2026/27)."),
        ("marriage-allowance-calculator", "💍", "Marriage Allowance calculator", "Check if you can save £252 a year as a couple."),
        ("child-benefit-tax-charge-calculator", "🧸", "Child Benefit tax charge calculator", "The High Income Child Benefit Charge between £60k and £80k."),
        ("rental-income-tax-calculator", "🏠", "Rental income tax calculator", "Landlord tax with the 20% mortgage interest credit."),
        ("pension-tax-relief-calculator", "🏦", "Pension tax relief calculator", "Tax relief on pension contributions and the extra to claim."),
        ("redundancy-pay-calculator", "📦", "Redundancy pay calculator", "Statutory redundancy pay with the £751 weekly cap (2026)."),
        ("maternity-pay-calculator", "🤱", "Maternity pay calculator", "Statutory Maternity Pay over 39 weeks (2026/27)."),
        ("paternity-pay-calculator", "👶", "Paternity pay calculator", "Statutory Paternity Pay for 1 or 2 weeks (2026/27)."),
        ("national-insurance-calculator", "🧮", "National Insurance calculator", "Employee and employer NI per week, month or year (2026/27)."),
        ("salary-sacrifice-calculator", "🐷", "Salary sacrifice calculator", "What a salary sacrifice pension really costs you."),
        ("pay-rise-calculator", "📈", "Pay rise calculator", "How much of a raise you actually take home."),
        ("net-to-gross-salary-calculator", "🔄", "Net to gross salary calculator", "The salary you need for the take-home you want."),
        ("100k-tax-trap-calculator", "🪤", "£100k tax trap calculator", "The 60% band, lost Personal Allowance and how to fix it."),
        ("dividend-tax-calculator", "💹", "Dividend tax calculator", "Tax on dividends at 10.75%, 35.75% and 39.35% (2026/27)."),
        ("capital-gains-tax-calculator", "🏷️", "Capital Gains Tax calculator", "CGT on shares, crypto and property at 18% and 24%."),
        ("self-employed-tax-calculator", "🧾", "Self-employed tax calculator", "Sole trader Income Tax and Class 4 NI for 2026/27."),
        ("pro-rata-salary-calculator", "⚖️", "Pro rata salary calculator", "Part-time pay and holiday from a full-time salary."),
        ("holiday-entitlement-calculator", "🏖️", "Holiday entitlement calculator", "Statutory annual leave for full-time, part-time and irregular hours."),
        ("take-home-pay-calculator", "💰", "Take-home pay calculator", "Your UK salary after tax, NI, pension and student loan (2026/27)."),
        ("vat-calculator", "💷", "VAT calculator", "Add or remove UK VAT at 20%, 5% or any rate."),
        ("profit-margin-calculator", "📈", "Profit margin calculator", "Work out margin, markup and the right selling price."),
        ("hourly-rate-calculator", "⏱️", "Hourly rate calculator", "Find the rate you need to charge as a freelancer."),
        ("mileage-allowance-calculator", "🚗", "Mileage allowance calculator", "HMRC mileage at the 2026/27 rates (55p/25p)."),
        ("loan-calculator", "🏦", "Loan calculator", "Monthly payments and total interest on a loan."),
        ("mortgage-calculator", "🏠", "Mortgage calculator", "Monthly repayments, LTV and total interest."),
        ("compound-interest-calculator", "🌱", "Savings & compound interest", "See how your savings could grow."),
        ("discount-calculator", "🏷️", "Discount calculator", "Sale prices and percentage off."),
        ("percentage-calculator", "➗", "Percentage calculator", "Percentages of numbers, and percentage increases and decreases."),
        ("zakat-calculator", "🌙", "Zakat calculator", "Zakat on cash, gold, silver and savings, with your choice of nisab."),
        ("iva-calculator", "🇪🇸", "IVA calculator (Spain & Mexico)", "Add or remove Spanish IVA (21%, 10%, 4%) or Mexican IVA (16%, 8%)."),
        ("currency-converter", "💱", "Currency converter", "Convert pounds, euros, dollars and 30 currencies at today's ECB rates."),
    ]),
    ("qr", "QR code tools", "Menus, Wi-Fi, contact cards and more. Free codes never expire.", [
        ("qr-code-generator", "🔗", "Website QR code", "Send people to any web page, review page or booking link."),
        ("menu-qr-code-generator", "🍽️", "Menu QR code + table card", "Print-ready table cards for cafés, pubs and takeaways."),
        ("wifi-qr-code-generator", "📶", "Wi-Fi QR code", "Guests scan to join your Wi-Fi. No more spelling out passwords."),
        ("vcard-qr-code-generator", "👤", "Contact card QR code", "Put your contact details on business cards and flyers."),
        ("whatsapp-qr-code-generator", "💬", "WhatsApp QR code", "Customers scan to start a WhatsApp chat with you."),
    ]),
    ("cards", "Cards & invitations", "Wedding, Nikah and birthday cards with premium designs, free in 4K.", [
        ("wedding-invitation-maker", "💍", "Wedding invitation maker", "Modern, abstract, art deco and vintage invitations, free in 4K."),
        ("nikah-card-maker", "🌙", "Nikah & Shadi card maker", "Islamic wedding cards with Bismillah, Hijri date and Mughal designs."),
        ("ramadan-card-maker", "🏮", "Ramadan card maker", "Ramadan Mubarak cards and Iftar invitations with Arabic calligraphy."),
        ("eid-card-maker", "🌙", "Eid Mubarak card maker", "Eid al-Fitr and Eid al-Adha cards and party invitations."),
        ("birthday-card-maker", "🎂", "Birthday card maker", "Birthday cards and party invitations: confetti, balloons, neon and more."),
    ]),
    ("images", "Image tools", "Resize and shrink photos for your website and social media. Nothing is uploaded.", [
        ("passport-photo-maker", "🛂", "Passport photo maker", "UK and international passport and visa photos, plus a 6×4 print sheet."),
        ("image-cropper", "✂️", "Image cropper", "Crop photos freely or to an exact ratio, rotate and flip."),
        ("circle-crop-image", "⭕", "Circle crop & profile picture maker", "Crop any photo into a circle for profile pictures and logos."),
        ("image-compressor", "🗜️", "Image compressor", "Make JPG, PNG and WebP files smaller without visible quality loss."),
        ("image-resizer", "📐", "Image resizer", "Resize photos to exact pixels or by percentage."),
        ("image-converter", "🔄", "Image converter", "Convert between JPG, PNG and WebP."),
        ("background-remover", "✨", "Background remover (AI)", "Remove the background from any photo with AI, on your device."),
        ("add-watermark-to-image", "©️", "Watermark photos", "Add a text or logo watermark to up to 50 photos at once."),
        ("photo-object-eraser", "🪄", "Photo object eraser", "Brush over date stamps, blemishes or unwanted objects and they disappear."),
        ("heic-to-jpg", "📱", "HEIC to JPG", "Convert iPhone HEIC photos to JPG, up to 50 at once."),
        ("jpg-to-png", "🖼️", "JPG to PNG", "Convert JPG photos to PNG."),
        ("png-to-jpg", "📷", "PNG to JPG", "Convert PNG images to smaller JPGs."),
        ("webp-to-jpg", "🌐", "WebP to JPG", "Open-anywhere JPGs from WebP images."),
        ("colour-picker", "🎨", "Colour picker", "HEX, RGB, HSL and CMYK codes, shades and contrast checks."),
        ("add-text-to-image", "🔤", "Add text to image", "Put text on any photo with outlines, shadows and boxes."),
        ("meme-generator", "😂", "Meme generator", "Classic top and bottom text or a caption bar on your own photo."),
        ("photo-collage-maker", "🧩", "Photo collage maker", "Combine 2 to 9 photos in one picture for posts, Stories or print."),
        ("social-media-image-resizer", "📲", "Social media image resizer", "Every size for Instagram, Facebook, X, LinkedIn, YouTube and TikTok."),
        ("instagram-grid-splitter", "🔳", "Instagram grid splitter", "Split one photo into a 3, 6, 9 or 12-post profile grid."),
        ("favicon-generator", "⭐", "Favicon generator", "favicon.ico, app icons and a web manifest from a logo or letter."),
        ("svg-to-png", "🖌️", "SVG to PNG", "Convert SVG files to sharp PNG, JPG or WebP at any size."),
        ("colour-palette-from-image", "🌈", "Colour palette from image", "Extract the main colours and HEX codes from any picture."),
        ("photo-metadata-remover", "📍", "Photo metadata & GPS remover", "See what your photos reveal and strip location and camera data."),
    ]),
    ("web", "Website & developer tools", "Handy tools for your website and online presence.", [
        ("meta-description-generator", "🔍", "Meta description generator", "Write meta descriptions and preview your Google listing."),
        ("website-screenshot", "🖥️", "Website screenshot", "Capture any website on desktop, tablet or mobile."),
        ("json-formatter", "{ }", "JSON formatter", "Format, validate and minify JSON."),
        ("html-formatter", "</>", "HTML formatter", "Beautify or minify HTML code."),
        ("website-speed-test", "⚡", "Website speed test", "Core Web Vitals and Google PageSpeed scores for any page."),
        ("dns-checker", "🌍", "DNS propagation checker", "See what 8 public DNS providers return for your domain."),
        ("email-dns-checker", "🛡️", "SPF, DKIM & DMARC checker", "Check your domain's email security records."),
        ("email-header-analyzer", "📨", "Email header analyser", "Trace an email's route and check SPF/DKIM/DMARC results."),
        ("api-request-builder", "🔌", "API request builder", "Send HTTP requests and get cURL, JavaScript and Python code."),
        ("jwt-decoder", "🔑", "JWT decoder", "Decode JSON Web Tokens and check expiry."),
        ("regex-tester", ".*", "Regex tester", "Test regular expressions with highlights, groups and replace."),
        ("base64-encode-decode", "🔤", "Base64 encode & decode", "Text and files to and from Base64, UTF-8 safe."),
        ("url-encode-decode", "🔗", "URL encode & decode", "Percent-encode text and read every query parameter."),
        ("uuid-generator", "🆔", "UUID generator", "Random v4 and time-ordered v7 UUIDs, in bulk."),
        ("hash-generator", "#️⃣", "Hash generator", "MD5, SHA-1 and SHA-256 of text or files; verify checksums."),
        ("unix-timestamp-converter", "⏱️", "Unix timestamp converter", "Epoch time to UK time and back, BST handled."),
        ("csv-to-json", "🔄", "CSV ↔ JSON converter", "Convert CSV to JSON and JSON to CSV, quotes handled."),
        ("sql-formatter", "🗄️", "SQL formatter", "Beautify or minify SQL queries in your browser."),
        ("cron-expression-generator", "📅", "Cron expression generator", "Cron schedules in plain English with next run times."),
        ("css-gradient-generator", "🎨", "CSS gradient generator", "Linear, radial and conic gradients with CSS and PNG."),
    ]),
    ("plan", "Planners & trackers", "Saved privately in your browser, with no account needed.", [
        ("countdown-timer", "⏳", "Countdown timer", "Count down a time or to a date, with an alarm and full screen."),
        ("stopwatch", "⏱️", "Stopwatch", "Accurate stopwatch with laps and splits."),
        ("pomodoro-timer", "🍅", "Pomodoro timer", "25-minute focus sessions with breaks and notifications."),
        ("budget-planner", "📊", "Monthly budget planner", "Plan income and spending with the 50/30/20 rule."),
        ("subscription-tracker", "🔁", "Subscription tracker", "Track every subscription and add renewal reminders to your calendar."),
        ("travel-budget-planner", "🧳", "Travel budget planner", "Estimate trip costs per person, in pounds and local currency."),
        ("trip-cost-splitter", "🤝", "Trip cost splitter", "Split shared costs and see who owes whom."),
        ("meeting-time-finder", "🕒", "Meeting time finder", "Find a time that works across time zones."),
    ]),
    ("media", "Media & audio", "Video to MP3, YouTube, speech and audio helpers.", [
        ("video-to-mp3", "🎵", "Video to MP3 converter", "Extract MP3 audio from any video, even 2-hour files. Nothing uploaded."),
        ("audio-cutter", "✂️", "Audio cutter", "Trim MP3, WAV and M4A with fades. Make ringtones and clips."),
        ("mp3-to-wav", "🎼", "MP3 to WAV", "Convert MP3 and other audio to standard WAV."),
        ("youtube-thumbnail-downloader", "▶️", "YouTube thumbnail downloader", "Get any video's thumbnail in HD."),
        ("text-to-speech", "🔊", "Text to speech", "Listen to any text read aloud in natural voices."),
        ("speech-to-text", "🎙️", "Speech to text", "Dictate and get a written transcript."),
    ]),
    ("maths", "Maths calculators", "Scientific, fraction and statistics calculators, plus number base conversion.", [
        ("scientific-calculator", "🧮", "Scientific calculator", "Fractions, surds, trig, logs, nCr, memory and a table of values."),
        ("fraction-calculator", "➗", "Fraction calculator", "Add, subtract, multiply and divide fractions, with working."),
        ("statistics-calculator", "📊", "Mean, median & mode calculator", "Mean, median, mode, range, quartiles and standard deviation."),
        ("hex-to-decimal-converter", "🔢", "Hex, binary & decimal converter", "Convert between hex, decimal, binary and octal, plus bitwise maths."),
    ]),
    ("everyday", "Everyday tools", "Quick answers you need every day.", [
        ("wheel-spinner", "🎡", "Wheel spinner", "Spin a wheel to pick a random name, prize or decision."),
        ("random-name-picker", "🎯", "Random name picker & teams", "Pick names at random without repeats, or make fair teams."),
        ("coin-flip", "🪙", "Flip a coin", "Heads or tails, with a tally and streaks."),
        ("dice-roller", "🎲", "Dice roller", "Roll up to 10 dice, from d4 to d20."),
        ("fuel-cost-calculator", "⛽", "Fuel cost calculator", "Journey cost in petrol, diesel or electric, split between passengers."),
        ("working-days-calculator", "💼", "Working days calculator", "Working days between dates, skipping UK bank holidays."),
        ("digital-postcard-maker", "💌", "Digital postcard maker", "Send a free postcard from Paris, London, New York, Lahore and 23 more famous places, with your message."),
        ("age-calculator", "🎂", "Age calculator", "Exact age in years, months and days."),
        ("hijri-date-converter", "🌙", "Hijri date converter", "Islamic to Gregorian dates and back, Umm al-Qura calendar."),
        ("dni-nie-validator", "🪪", "DNI & NIE validator", "Check a Spanish DNI or NIE, or find its letter."),
        ("days-between-dates", "📅", "Days between dates", "Count days and working days, or add days to a date."),
        ("unit-converter", "📏", "Unit converter", "Length, weight, volume, temperature and more."),
        ("bmi-calculator", "⚖️", "BMI calculator", "Body mass index with NHS categories, in metric or imperial."),
        ("calorie-calculator", "🔥", "Calorie calculator", "Calories you burn each day, and how many to eat to lose or gain weight."),
        ("body-fat-calculator", "📏", "Body fat calculator", "Estimate body fat with a tape measure (US Navy method)."),
        ("ideal-weight-calculator", "🎯", "Ideal weight calculator", "Healthy weight range for your height, plus four classic formulas."),
        ("pregnancy-due-date-calculator", "🤰", "Pregnancy due date calculator", "Your due date, how many weeks pregnant you are, and key dates."),
        ("ovulation-calculator", "🌸", "Ovulation calculator", "Your fertile window and ovulation day for the next 3 cycles."),
        ("recipe-scaler", "🍳", "Recipe scaler", "Scale ingredients up or down and convert cups to grams."),
        ("webcam-mic-test", "🎥", "Webcam & mic test", "Check your camera, microphone and speakers before a call."),
        ("word-counter", "🔤", "Word counter", "Count words, characters and reading time."),
        ("case-converter", "🔠", "Case converter", "UPPER, lower, Title Case, Sentence case and more."),
        ("number-to-words", "🔢", "Number to words", "Write numbers and amounts in words in English, Spanish or Arabic."),
        ("arabic-keyboard-converter", "⌨️", "Arabic keyboard converter", "Fix text typed with the wrong keyboard layout, Arabic ⇄ English."),
        ("remove-arabic-diacritics", "ـَ", "Remove Arabic diacritics", "Strip tashkeel (harakat) and tatweel from Arabic text."),
        ("arabic-text-direction", "↔️", "Arabic text direction fixer", "Fix reversed or broken Arabic text, and add RTL marks."),
        ("remove-extra-spaces", "␣", "Remove extra spaces", "Clean up spaces, line breaks and invisible characters."),
        ("reverse-text", "🔁", "Reverse text", "Write text backwards or reverse words and lines."),
        ("lorem-ipsum-generator", "📃", "Lorem ipsum generator", "Placeholder text by paragraphs, sentences or words."),
        ("find-and-replace-text", "🔁", "Find and replace text", "Replace words in any text, with regex support."),
        ("sort-lines-remove-duplicates", "🔤", "Sort lines & remove duplicates", "Sort lists A–Z, remove duplicate and empty lines."),
        ("slug-generator", "🔗", "URL slug generator", "Turn titles into clean, SEO-friendly URL slugs."),
        ("text-diff-checker", "🆚", "Text diff checker", "Compare two texts and highlight every change."),
        ("ucas-points-calculator", "🎒", "UCAS points calculator", "UCAS Tariff points from A levels, BTECs, T Levels and Highers."),
        ("degree-classification-calculator", "🎓", "Degree classification calculator", "First, 2:1 or 2:2? Work out your UK degree class."),
        ("final-grade-calculator", "💯", "Final grade calculator", "What you need on your final exam to get your target grade."),
        ("harvard-referencing-generator", "📚", "Harvard referencing generator", "Cite Them Right references for books, journals and websites."),
        ("password-generator", "🔐", "Password generator", "Strong random passwords, made on your device."),
    ]),
]
TOOLS = [t for c in CATS for t in c[3]]
CAT_OF = {t[0]: c for c in CATS for t in c[3]}

ICONS = {
    "invoice-generator": "receipt", "zakat-calculator": "hand-coins", "iva-calculator": "receipt-euro", "number-to-words": "spell-check", "arabic-keyboard-converter": "keyboard", "remove-arabic-diacritics": "eraser", "arabic-text-direction": "pilcrow-right", "dni-nie-validator": "id-card", "remove-extra-spaces": "remove-formatting", "reverse-text": "arrow-left-right", "html-formatter": "code-xml", "hijri-date-converter": "moon-star", "regex-tester": "regex", "base64-encode-decode": "binary", "url-encode-decode": "link", "uuid-generator": "fingerprint", "hash-generator": "hash", "unix-timestamp-converter": "clock", "csv-to-json": "sheet", "sql-formatter": "database", "cron-expression-generator": "calendar-clock", "css-gradient-generator": "blend", "crop-pdf": "crop", "redact-pdf": "eye-off", "fill-pdf-form": "text-cursor-input", "pdf-header-footer": "panel-top", "flatten-pdf": "layers", "extract-images-from-pdf": "images", "n-up-pdf": "layout-grid", "pdf-booklet-maker": "book-open-text", "audio-cutter": "scissors", "mp3-to-wav": "file-music", "add-text-to-image": "type", "meme-generator": "laugh", "photo-collage-maker": "layout-grid", "social-media-image-resizer": "scaling", "instagram-grid-splitter": "grid-3x3", "favicon-generator": "app-window", "svg-to-png": "file-image", "colour-palette-from-image": "palette", "lorem-ipsum-generator": "pilcrow", "find-and-replace-text": "replace", "sort-lines-remove-duplicates": "arrow-down-a-z", "slug-generator": "link-2", "text-diff-checker": "diff", "degree-classification-calculator": "award", "final-grade-calculator": "percent", "harvard-referencing-generator": "book-open", "calorie-calculator": "flame", "body-fat-calculator": "activity", "ideal-weight-calculator": "scale", "stamp-duty-calculator": "house", "student-loan-repayment-calculator": "graduation-cap", "wheel-spinner": "disc-3", "random-name-picker": "users", "coin-flip": "coins", "dice-roller": "dice-5", "working-days-calculator": "briefcase", "countdown-timer": "hourglass", "stopwatch": "timer", "pomodoro-timer": "alarm-clock", "passport-photo-maker": "id-card", "image-cropper": "crop", "circle-crop-image": "circle-user", "delete-pdf-pages": "file-minus", "extract-pdf-pages": "file-output", "reorder-pdf-pages": "list-ordered", "pdf-to-text": "file-text", "ocr-pdf": "scan-text", "pregnancy-due-date-calculator": "baby", "ovulation-calculator": "calendar-heart", "shipping-label-maker": "package", "quote-generator": "file-pen-line", "email-signature-generator": "mail", "barcode-generator": "barcode",
    "merge-pdf": "files", "split-pdf": "scissors", "jpg-to-pdf": "file-image", "pdf-to-jpg": "image-down", "rotate-pdf": "rotate-cw",
    "add-page-numbers-to-pdf": "list-ordered", "compress-pdf": "file-down", "add-watermark-to-pdf": "stamp", "pdf-to-word": "file-type",
    "word-to-pdf": "file-output", "compare-documents": "git-compare", "image-to-text": "scan-text", "invoice-data-extractor": "file-spreadsheet",
    "batch-file-renamer": "text-cursor-input", "duplicate-file-finder": "copy", "file-checksum": "fingerprint",
    "take-home-pay-calculator": "wallet", "vat-calculator": "percent", "profit-margin-calculator": "trending-up", "hourly-rate-calculator": "timer",
    "savings-interest-tax-calculator": "piggy-bank", "minimum-wage-calculator": "clock", "employee-cost-calculator": "users",
    "sick-pay-calculator": "thermometer", "marriage-allowance-calculator": "heart-handshake", "child-benefit-tax-charge-calculator": "baby", "rental-income-tax-calculator": "house",
    "pension-tax-relief-calculator": "landmark", "redundancy-pay-calculator": "package-open", "maternity-pay-calculator": "baby", "paternity-pay-calculator": "baby",
    "national-insurance-calculator": "id-card", "salary-sacrifice-calculator": "piggy-bank", "pay-rise-calculator": "trending-up", "net-to-gross-salary-calculator": "arrow-left-right", "100k-tax-trap-calculator": "triangle-alert", "dividend-tax-calculator": "chart-line", "capital-gains-tax-calculator": "chart-candlestick",
    "wedding-invitation-maker": "heart", "nikah-card-maker": "heart-handshake", "birthday-card-maker": "cake", "ramadan-card-maker": "lamp", "eid-card-maker": "moon-star",
    "self-employed-tax-calculator": "briefcase", "pro-rata-salary-calculator": "scale", "holiday-entitlement-calculator": "tree-palm", "ucas-points-calculator": "graduation-cap", "fuel-cost-calculator": "fuel",
    "mileage-allowance-calculator": "car", "loan-calculator": "landmark", "mortgage-calculator": "house", "compound-interest-calculator": "piggy-bank",
    "discount-calculator": "tag", "percentage-calculator": "percent", "currency-converter": "arrow-left-right",
    "qr-code-generator": "qr-code", "menu-qr-code-generator": "utensils", "wifi-qr-code-generator": "wifi", "vcard-qr-code-generator": "contact",
    "whatsapp-qr-code-generator": "message-circle", "image-compressor": "minimize-2", "image-resizer": "scaling", "image-converter": "repeat",
    "background-remover": "eraser", "add-watermark-to-image": "copyright", "jpg-to-png": "image-plus", "png-to-jpg": "images", "webp-to-jpg": "image",
    "colour-picker": "pipette", "photo-metadata-remover": "map-pin-off", "meta-description-generator": "search", "website-screenshot": "monitor",
    "json-formatter": "braces", "website-speed-test": "gauge", "dns-checker": "globe", "email-dns-checker": "shield-check", "email-header-analyzer": "mail-search",
    "api-request-builder": "plug", "jwt-decoder": "key-round", "budget-planner": "chart-pie", "subscription-tracker": "refresh-cw",
    "travel-budget-planner": "luggage", "trip-cost-splitter": "handshake", "meeting-time-finder": "clock", "youtube-thumbnail-downloader": "play", "video-to-mp3": "file-audio", "digital-postcard-maker": "stamp", "remove-watermark-from-pdf": "eraser", "photo-object-eraser": "wand-sparkles",
    "text-to-speech": "volume-2", "speech-to-text": "mic", "age-calculator": "cake", "days-between-dates": "calendar-days", "unit-converter": "ruler",
    "bmi-calculator": "scale", "recipe-scaler": "chef-hat", "webcam-mic-test": "webcam", "word-counter": "type", "case-converter": "case-sensitive",
    "password-generator": "lock-keyhole", "sign-pdf": "signature", "protect-pdf": "file-lock", "unlock-pdf": "lock-keyhole-open",
    "pdf-to-excel": "sheet", "heic-to-jpg": "image-up", "scientific-calculator": "calculator", "fraction-calculator": "divide",
    "statistics-calculator": "chart-column", "hex-to-decimal-converter": "binary",
}
CAT_ICON = {"docs": "receipt", "pdf": "file-text", "files": "folder-search", "money": "wallet", "qr": "qr-code", "images": "image", "cards": "mail-open",
            "web": "globe", "plan": "calendar-days", "media": "volume-2", "everyday": "calculator", "maths": "sigma"}
CAT_SHORT = {"docs": "Business docs", "pdf": "PDF", "files": "Files", "money": "Money & tax", "qr": "QR codes", "images": "Images", "cards": "Cards",
             "web": "Website", "plan": "Planners", "media": "Media", "maths": "Maths", "everyday": "Everyday"}
UI_ICONS = ["globe", "lock", "shield", "sparkles", "zap", "smartphone", "badge-percent", "search", "arrow-right", "check", "upload", "download", "x", "share-2", "link", "message-circle", "mail"]


def svg(name, cls="ic"):
    return f'<svg class="{cls}" aria-hidden="true"><use href="/assets/icons.svg#{name}"/></svg>'


def tool_icon(slug):
    return f'<span class="ti c-{CAT_OF[slug][0]}">{svg(ICONS.get(slug, "sparkles"))}</span>'


def card(slug, name, desc, extra=""):
    return f'<a class="tool-card" href="/{slug}/"{extra}>{tool_icon(slug)}<h3>{name}</h3><p>{desc}</p></a>'


def build_sprite(src_dir):
    import re as _re
    names = sorted(set(list(ICONS.values()) + list(CAT_ICON.values()) + UI_ICONS))
    out = ['<svg xmlns="http://www.w3.org/2000/svg"><!-- Lucide icons (ISC licence) https://lucide.dev -->']
    for n in names:
        body = open(os.path.join(src_dir, n + ".svg")).read()
        inner = _re.sub(r"^.*?<svg[^>]*>|</svg>\s*$", "", body, flags=_re.S).strip()
        inner = _re.sub(r"\s+", " ", inner)
        out.append(f'<symbol id="{n}" viewBox="0 0 24 24">{inner}</symbol>')
    out.append("</svg>")
    with open(os.path.join(OUT, "assets", "icons.svg"), "w") as f:
        f.write("".join(out))


NAV = [("pdf", "PDF tools"), ("images", "Image tools"), ("money", "Calculators")]


import hashlib as _hl
_VER = {}
def ver(name):
    """Content hash for /assets/<name>, so files can be cached for a year and still update instantly."""
    if name not in _VER and name == "tools-index.js":  # written at the end of the build, so hash its source data
        _VER[name] = _hl.md5(json.dumps(TOOLS, sort_keys=True, default=str).encode()).hexdigest()[:8]
    if name not in _VER:
        try:
            _VER[name] = _hl.md5(open(os.path.join(OUT, "assets", name), "rb").read()).hexdigest()[:8]
        except OSError:
            _VER[name] = "0"
    return f"/assets/{name}?v={_VER[name]}"


def write_cache_headers():
    """Versioned assets (?v=hash) can be cached for a year; keep the list in _headers in step."""
    fp = os.path.join(OUT, "_headers"); txt = open(fp).read()
    a, b = "# BEGIN versioned assets (generated)", "# END versioned assets"
    if a in txt:
        txt = txt[:txt.index(a)] + txt[txt.index(b) + len(b):].lstrip("\n")
    block = (a + "\n/assets/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n"
             + "".join(f"/assets/{n}\n  Cache-Control: public, max-age=31536000, immutable\n" for n in sorted(_VER) if "/" not in n) + b + "\n")
    open(fp, "w").write(txt.rstrip("\n") + "\n\n" + block)


# ---------- Languages ----------
# English is the main site. Translated sections live under /es/ and /ar/ (data in i18n_es.py / i18n_ar.py).
LANG = "en"
L10N = {}
LANG_LIST = [("en", "English"), ("es", "Español"), ("ar", "العربية")]
CHROME_EN = {"skip": "Skip to content", "logo": "etoolbox home", "search_label": "Search tools", "search_tip": "Tip: press / to search",
             "pricing": "Pricing", "contact": "Contact", "theme": "Switch light or dark mode", "theme_t": "Light / dark mode",
             "pro": "Pro is active on this device", "lang": "Language", "main_nav": "Main"}


def CH(k):
    d = L10N[LANG]["chrome"] if LANG != "en" else CHROME_EN
    return d.get(k, CHROME_EN.get(k, ""))


def lpath(slug, lang):
    """Path of a tool page (or the homepage when slug is '') in a language."""
    if lang == "en":
        return "/" + (slug + "/" if slug else "")
    return L10N[lang]["home"] + (L10N[lang]["slugs"][slug] + "/" if slug else "")


EXTRA_ALTS = [{"en": "/cards/", "es": "/es/tarjetas/", "ar": "/ar/cards/"}]


def alternates(path):
    """{lang: path} for a page that exists in every language, else None."""
    if len(L10N) + 1 < len(LANG_LIST):
        return None
    for g in EXTRA_ALTS:
        if path in g.values():
            return dict(g)
    for s in [""] + list(dict.fromkeys(list(L10N["es"]["slugs"]) + list(L10N["ar"]["slugs"]))):
        group = {c: lpath(s, c) for c, _ in LANG_LIST if c == "en" or not s or s in L10N[c]["slugs"]}
        if path in group.values():
            return group if len(group) > 1 else None
    return None


def lang_menu(path):
    alts = alternates(path)
    items = "".join(
        '<li><a href="' + (alts.get(c, lpath("", c)) if alts else lpath("", c)) + f'" hreflang="{c}" lang="{c}"' + (' dir="rtl"' if c == "ar" else "")
        + (' aria-current="true"' if c == LANG else "") + f">{n}</a></li>" for c, n in LANG_LIST)
    short = {"en": "EN", "es": "ES", "ar": "عربي"}[LANG]
    return (f'<details class="lang-menu"><summary title="{CH("lang")}" aria-label="{CH("lang")}: {dict(LANG_LIST)[LANG]}">{svg("globe")}<span>{short}</span></summary>'
            f'<ul>{items}</ul></details>')


def hreflang_links(path):
    alts = alternates(path)
    if not alts:
        return ""
    tags = "".join(f'<link rel="alternate" hreflang="{"en-GB" if c == "en" else c}" href="{SITE}{p}">\n' for c, p in alts.items())
    return tags + f'<link rel="alternate" hreflang="x-default" href="{SITE}{alts["en"]}">\n'


def seo_title(t):
    # Google shows ~60 characters; drop the brand suffix when it would push the title past that.
    for suf in (" | etoolbox", " – etoolbox", " · etoolbox"):
        if len(t) > 60 and t.endswith(suf):
            return t[: -len(suf)]
    return t


def seo_desc(d):
    # Plain text, cut at a sentence (or word) boundary so it fits Google's ~155-character snippet.
    d = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", html.unescape(d))).strip()
    if len(d) <= 158:
        return d
    cut = d[:158]
    ends = [m.end() for m in re.finditer(r"[.!?。؟](?=\s|$)", cut)]
    if ends and ends[-1] >= 80:
        return cut[: ends[-1]].strip()
    return cut[: cut.rfind(" ")].rstrip(",;:–- ") + "…"


def head(title, desc, path, extra="", body_class=""):
    title, desc = seo_title(title), seo_desc(desc)
    url = SITE + path
    loc = L10N.get(LANG)
    home = loc["home"] if loc else "/"
    navlinks = "".join(f'<a class="hide-md" href="{home}#{k}">{t}</a>' for k, t in (loc["chrome"]["nav"] if loc else NAV))
    search_ph = loc["chrome"]["search_ph"] if loc else f"Search {len(TOOLS)} free tools…"
    font_pre = "plex-arabic-400.woff2" if LANG == "ar" else "instrument-serif.woff2"
    return f"""<!doctype html>
<html lang="{loc["html"] if loc else "en-GB"}" dir="{loc["dir"] if loc else "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="etoolbox">
<meta property="og:locale" content="{loc["og"] if loc else "en_GB"}">
{hreflang_links(path)}
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a2745">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/{font_pre}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{ver("style.css")}">
{ads_head(path)}
<script>try{{var t=localStorage.getItem("etb-theme");if(t)document.documentElement.setAttribute("data-theme",t);}}catch(e){{}}</script>
{extra}</head>
<body{(' class="' + body_class + '"') if body_class else ""}>
<a class="skip" href="#main">{CH("skip")}</a>
<header class="site-header"><div class="wrap">
  <a class="logo" href="{home}" aria-label="{CH("logo")}">{LOGO}<span>e<b>tool</b>box</span><span class="pro-badge" title="{CH("pro")}">PRO</span></a>
  <div class="search" role="search"><label for="tool-search" class="sr-only">{CH("search_label")}</label>
    {svg("search", "ic search-ic")}<input type="search" id="tool-search" placeholder="{search_ph}" title="{CH("search_tip")}" autocomplete="off" role="combobox" aria-autocomplete="list" aria-controls="search-results" aria-expanded="false">
    <ul class="search-results" id="search-results" role="listbox" hidden></ul></div>
  <nav class="nav" aria-label="{CH("main_nav")}">
    {navlinks}
    {(lambda h, t: f'<a href="{h}"' + (' aria-current="page"' if path == h else '') + f'>{t}</a>')(*{"en": ("/cards/", "Cards"), "es": ("/es/tarjetas/", "Tarjetas"), "ar": ("/ar/cards/", "البطاقات")}[LANG])}
    {'<a class="nav-svc" href="/web-development/"' + (' aria-current="page"' if path == '/web-development/' else '') + '>Web design</a>' if LANG == "en" else ''}
    <a class="nav-pricing" href="/pricing/"{' aria-current="page"' if path == '/pricing/' else ''}>{CH("pricing")}</a>
    <a class="nav-contact" href="/contact/"{' aria-current="page"' if path == '/contact/' else ''} title="hello@etoolbox.co.uk">{svg("mail")}<span>{CH("contact")}</span></a>
    {lang_menu(path)}
    <button type="button" class="icon-toggle" id="theme-toggle" aria-label="{CH("theme")}" title="{CH("theme_t")}">◐</button>
  </nav>
</div></header>
<main id="main">
"""


# Footer shows the main tools of each category plus a link to the full list (the homepage lists everything).
FOOT_PICKS = {"pdf": ["merge-pdf", "compress-pdf", "split-pdf", "pdf-to-word", "jpg-to-pdf"],
              "images": ["background-remover", "image-compressor", "image-resizer", "passport-photo-maker", "image-to-text"],
              "money": ["take-home-pay-calculator", "vat-calculator", "loan-calculator", "mortgage-calculator", "percentage-calculator"],
              "web": ["json-formatter", "meta-description-generator", "website-speed-test", "dns-checker"],
              "cards": ["wedding-invitation-maker", "nikah-card-maker", "ramadan-card-maker", "eid-card-maker", "birthday-card-maker"],
              "everyday": ["age-calculator", "word-counter", "bmi-calculator", "wheel-spinner", "password-generator"]}


def directory():
    cols = []
    for key, title, blurb, tools in CATS:
        by = {t[0]: t for t in tools}
        picks = [by[x] for x in FOOT_PICKS.get(key, []) if x in by] or tools[:4]
        links = "".join(f'<li><a href="/{s}/">{n}</a></li>' for s, i, n, d in picks)
        more = f'<li class="dir-more"><a href="/#{key}">All {len(tools)} →</a></li>' if len(tools) > len(picks) else ""
        cols.append(f'<div><h3><a href="/#{key}">{CAT_SHORT[key]}</a></h3><ul>{links}{more}</ul></div>')
    return '<nav class="directory" aria-label="Popular tools by category">' + "".join(cols) + "</nav>"


# ---------- Google AdSense ----------
# Paste the publisher ID from AdSense (looks like ca-pub-1234567890123456) and rebuild. Empty = no ads anywhere.
ADSENSE_CLIENT = os.environ.get("ETB_ADSENSE", "").strip() or "ca-pub-4901933588397482"
# Pages that never show ads: tools that need strict browser isolation, and pages about money or legal terms.
NO_ADS_PATHS = {"/background-remover/", "/es/quitar-fondo-imagen/", "/ar/background-remover/", "/passport-photo-maker/", "/pricing/", "/privacy/", "/terms/", "/contact/", "/about/", "/web-development/", "/404"}


def ads_head(path):
    if not ADSENSE_CLIENT:
        return ""
    tag = f'<meta name="google-adsense-account" content="{ADSENSE_CLIENT}">\n'
    if path not in NO_ADS_PATHS:
        tag += f'<script>window.ETB_ADS="{ADSENSE_CLIENT}";</script>\n'
    if path == "/":  # the exact snippet Google's site check looks for (other pages load it from app.js, skipping Pro users)
        tag += f'<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={ADSENSE_CLIENT}" crossorigin="anonymous"></script>\n'
    return tag


I18N_CATS = [("pdf", ["merge-pdf", "compress-pdf", "split-pdf", "pdf-to-word", "pdf-to-excel", "word-to-pdf", "sign-pdf", "jpg-to-pdf", "pdf-to-jpg", "rotate-pdf", "protect-pdf", "unlock-pdf"]),
             ("images", ["background-remover", "image-to-text", "image-compressor", "image-resizer", "image-cropper", "image-converter", "jpg-to-png", "png-to-jpg", "heic-to-jpg", "add-watermark-to-image", "photo-collage-maker", "youtube-thumbnail-downloader", "video-to-mp3"]),
             ("maths", ["scientific-calculator", "age-calculator", "hijri-date-converter", "percentage-calculator", "unit-converter", "days-between-dates", "currency-converter", "zakat-calculator", "iva-calculator", "loan-calculator", "mortgage-calculator", "bmi-calculator", "pregnancy-due-date-calculator", "ovulation-calculator", "compound-interest-calculator", "discount-calculator", "fraction-calculator"]),
             ("more", ["qr-code-generator", "wifi-qr-code-generator", "whatsapp-qr-code-generator", "menu-qr-code-generator", "word-counter", "case-converter", "remove-extra-spaces", "reverse-text", "text-to-speech", "speech-to-text", "password-generator", "wheel-spinner", "random-name-picker", "stopwatch", "countdown-timer", "json-formatter", "html-formatter", "csv-to-json", "barcode-generator", "colour-picker", "number-to-words", "arabic-keyboard-converter", "remove-arabic-diacritics", "arabic-text-direction", "dni-nie-validator", "invoice-generator"])]


def foot_localized(tags, home=False):
    loc = L10N[LANG]; c = loc["chrome"]; P = loc["pages"]
    def col(k, ss):
        ss = [x for x in ss if x in loc["slugs"]]; picks = ss[:5]
        more = (f'<li class="dir-more"><a href="{loc["home"]}#{k}">' + ("Ver las {n} →" if LANG == "es" else "عرض الكل ({n}) ←").format(n=len(ss)) + "</a></li>") if len(ss) > 5 else ""
        return (f'<div><h3><a href="{loc["home"]}#{k}">{loc["cats"][k][0]}</a></h3><ul>'
                + "".join(f'<li><a href="{lpath(x, LANG)}">{P[x]["name"]}</a></li>' for x in picks) + more + "</ul></div>")
    cols = "" if home else "".join(col(k, ss) for k, ss in I18N_CATS)
    return f"""</main>
<footer class="site-footer"><div class="wrap">
  {f'<nav class="directory" aria-label="{c["dir"]}">{cols}</nav>' if cols else ""}
  <div class="foot-bottom">
    <div class="foot-brand"><a class="logo" href="{loc["home"]}">{LOGO}<span>e<b>tool</b>box</span></a><p>{c["blurb"]}</p>
      <p class="foot-mail">{svg("mail")} <a href="mailto:hello@etoolbox.co.uk">hello@etoolbox.co.uk</a></p></div>
    <div class="foot-links"><a href="{loc["home"]}">{c["home"]}</a><a href="/">{c["all_en"]}</a><a href="/contact/">{c["contact"]}</a><a href="/privacy/">{c["privacy"]}</a><a href="/terms/">{c["terms"]}</a><a href="#" data-donate hidden rel="noopener">{"Apoya etoolbox (PayPal)" if LANG == "es" else "ادعم etoolbox ‏(PayPal)"}</a></div>
  </div>
  <p class="foot-copy">© {YEAR} etoolbox.co.uk · {c["made"]}</p>
</div></footer>
{tags}
</body>
</html>
"""


def foot(scripts=("qrcode.js",)):
    files = ["config.js", "tools-index.js"] + list(scripts) + ["app.js"] + ([] if "network-bg.js" in scripts else ["network-bg.js"])
    if LANG != "en":
        files = [f"i18n-{LANG}.js", "i18n.js"] + files
    tags = "\n".join(f'<script src="{ver(x)}"></script>' for x in files)
    if LANG != "en":
        return foot_localized(tags, "network-bg.js" in scripts)
    return f"""</main>
<footer class="site-footer"><div class="wrap">
  {"" if "network-bg.js" in scripts else directory()}
  <div class="foot-bottom">
    <div class="foot-brand"><a class="logo" href="/">{LOGO}<span>e<b>tool</b>box</span></a><p>Free online tools for UK small businesses, freelancers and everyone else. Files are processed in your browser.</p>
      <p class="foot-mail">{svg("mail")} <a href="mailto:hello@etoolbox.co.uk">hello@etoolbox.co.uk</a></p></div>
    <div class="foot-links"><a href="/web-development/">Website &amp; tool development</a><a href="/pricing/">Pricing</a><a href="/guides/">Guides</a><a href="/embed/">Free calculators for your site</a><a href="#" data-donate hidden rel="noopener">Support etoolbox (PayPal)</a>{'<button type="button" class="linkish" data-cookie-settings>Cookie settings</button>' if ADSENSE_CLIENT else ""}<a href="/salary-after-tax/">Salary after tax</a><a href="/loan-repayments/">Loan repayments</a><a href="/vat-table/">VAT table</a><a href="/mortgage-repayments/">Mortgage repayments</a><a href="/hourly-wage/">Hourly wage to salary</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></div>
  </div>
  <p class="foot-copy">© {YEAR} etoolbox.co.uk · Made in the UK</p>
</div></footer>
{tags}
</body>
</html>
"""


FOOT = foot(())


def write(path, content):
    fp = os.path.join(OUT, path.strip("/"), "index.html") if path != "/" else os.path.join(OUT, "index.html")
    os.makedirs(os.path.dirname(fp), exist_ok=True)
    with open(fp, "w") as f:
        f.write(content)


def faq_html(faqs):
    items = "".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in faqs)
    return f'<section class="faq prose"><h2>Questions</h2>{items}</section>'


def faq_ld(faqs):
    data = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": html.unescape(q), "acceptedAnswer": {"@type": "Answer", "text": html.unescape(a)}} for q, a in faqs]}
    return f'<script type="application/ld+json">{json.dumps(data)}</script>\n'


def related(current):
    cat = CAT_OF[current]
    lst = cat[3]
    i = next(k for k, t in enumerate(lst) if t[0] == current)
    # neighbours either side in the category list, so every tool gets in-links from several pages
    ring = [lst[(i + d) % len(lst)] for d in (1, -1, 2, -2, 3, -3) if len(lst) > 1]
    seen, others = set(), []
    for t in ring:
        if t[0] != current and t[0] not in seen:
            seen.add(t[0]); others.append(t)
    popular = ("merge-pdf", "compress-pdf", "background-remover", "invoice-generator", "pdf-to-word", "take-home-pay-calculator", "vat-calculator")
    extra = [t for t in TOOLS if t[0] in popular and t[0] != current and t not in others]
    picks = others[:6] + extra
    cards = "".join(card(slug, name, desc) for slug, icon, name, desc in picks[:8])
    return f'<section><h2>More free tools</h2><div class="grid">{cards}</div></section>'


def crumbs(slug, h1):
    cat = CAT_OF[slug]
    d = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
        {"@type": "ListItem", "position": 2, "name": html.unescape(cat[1]), "item": SITE + "/#" + cat[0]},
        {"@type": "ListItem", "position": 3, "name": html.unescape(h1), "item": SITE + "/" + slug + "/"}]}
    nav = f'<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><a href="/#{cat[0]}">{cat[1]}</a><span aria-hidden="true">›</span><span aria-current="page">{dict((t[0], t[2]) for t in cat[3])[slug]}</span></nav>'
    return nav, f'<script type="application/ld+json">{json.dumps(d)}</script>\n'


def app_ld(h1, path):
    d = {"@context": "https://schema.org", "@type": "WebApplication", "name": html.unescape(h1), "url": SITE + path,
         "applicationCategory": "BusinessApplication", "operatingSystem": "Any",
         "offers": {"@type": "Offer", "price": "0", "priceCurrency": "GBP"}}
    return f'<script type="application/ld+json">{json.dumps(d)}</script>\n'


SERVER_NOTE = {
    "website-screenshot": "🌐 Uses our server: the page is opened in a browser on Cloudflare",
    "dns-checker": "🌐 Uses our server to ask several public DNS resolvers",
    "email-dns-checker": "🌐 Uses our server to look up public DNS records",
    "website-speed-test": "🌐 Sends the web address to Google PageSpeed Insights",
    "currency-converter": "🌐 Downloads exchange rates from the ECB (Frankfurter)",
    "speech-to-text": "🌐 Speech is recognised by your browser's provider (e.g. Google)",
    "api-request-builder": "🌐 Requests go straight from your browser to the API you choose",
}


def privacy_tag(slug):
    if slug in SERVER_NOTE:
        return f'<span class="privacy-tag server">{svg("globe")} {SERVER_NOTE[slug].replace("🌐 ", "")}</span>'
    return f'<span class="privacy-tag">{svg("lock")} Runs in your browser. Nothing is uploaded.</span>'


def share_bar(path, text):
    from urllib.parse import quote
    u = quote(SITE + path, safe=""); t = quote(text, safe="")
    links = [("WhatsApp", f"https://wa.me/?text={t}%20{u}", "message-circle"),
             ("X", f"https://x.com/intent/post?text={t}&url={u}", None),
             ("LinkedIn", f"https://www.linkedin.com/sharing/share-offsite/?url={u}", None),
             ("Facebook", f"https://www.facebook.com/sharer/sharer.php?u={u}", None),
             ("Email", f"mailto:?subject={t}&body={u}", "mail")]
    a = "".join(f'<a class="sh" href="{h}" target="_blank" rel="noopener nofollow" data-net="{n}">{svg(i) if i else ""}{n}</a>' for n, h, i in links)
    return (f'<div class="share-bar" data-url="{SITE}{path}" data-text="{html.escape(text)}"><span class="sh-lead">{svg("share-2")} Useful? Share it free:</span>'
            f'<button type="button" class="sh sh-native" hidden>{svg("share-2")}Share</button>{a}'
            f'<button type="button" class="sh sh-copy">{svg("link")}<span>Copy link</span></button></div>')


TOOL_SRC = {}
GUIDE_LINKS = {  # tool slug -> (guide slug, title); guides live in guides_pages.py
    "invoice-generator": ("how-to-create-a-vat-invoice", "How to create a VAT invoice in the UK"),
    "vat-calculator": ("how-to-calculate-vat", "How to calculate VAT at 20%"),
    "hourly-rate-calculator": ("how-to-calculate-freelance-hourly-rate", "How to work out your freelance hourly rate"),
    "compress-pdf": ("how-to-reduce-pdf-size-for-email", "How to reduce a PDF's size for email"),
    "qr-code-generator": ("how-to-make-a-qr-code-for-your-business", "How to make a QR code for your business"),
    "menu-qr-code-generator": ("how-to-make-a-qr-code-for-your-business", "How to make a QR code for your business"),
}
VARIANT_LINKS = {}  # base slug -> [(slug, label)], filled from _build/variants.py data


def variant_links(slug):
    v = VARIANT_LINKS.get(slug)
    if not v:
        return ""
    return ('<section class="var-links"><h2>' + globals().get("VARIANT_HEADS", {}).get(slug, "Popular conversions") + '</h2><div class="pops">'
            + "".join(f'<a class="pop" href="/{s}/">{l}</a>' for s, l in v) + "</div></section>")


def tool_guides(slug):
    gl = ([GUIDE_LINKS[slug]] if slug in GUIDE_LINKS else []) + [g for g in globals().get("GUIDE_MORE", {}).get(slug, []) if not (slug in GUIDE_LINKS and g[0] == GUIDE_LINKS[slug][0])]
    if not gl:
        return ""
    return '<p class="guide-link">📘 ' + ("Guide" if len(gl) == 1 else "Guides") + ": " + " · ".join(f'<a href="/guides/{g}/">{t}</a>' for g, t in gl) + "</p>"


def tool_page(slug, title, h1, intro, ui, body, faqs, scripts, extra=""):
    body = body + globals().get("TOOL_EXTRA", {}).get(slug, "")
    faqs = list(faqs) + [q for q in globals().get("TOOL_FAQS", {}).get(slug, []) if q[0] not in [f[0] for f in faqs]]
    TOOL_SRC[slug] = {"ui": ui, "scripts": scripts, "extra": extra}
    path = f"/{slug}/"
    nav, bld = crumbs(slug, h1)
    page = head(title, intro, path, faq_ld(faqs) + app_ld(h1, path) + bld + extra) + f"""
<div class="wrap">
  {nav}
  <div class="page-head" data-slug="{slug}"><div class="ph-row">{tool_icon(slug)}<h1>{h1}<button type="button" class="fav-btn" aria-pressed="false">☆ Add to favourites</button></h1></div><p>{intro}</p>{privacy_tag(slug)}</div>
  {ui}
  {share_bar(path, html.unescape(h1) + " – free, no sign-up, nothing uploaded")}
  {'<p class="embed-cta">Run a website or blog? <a href="/embed/">Add this calculator to your site for free →</a></p>' if slug in ("take-home-pay-calculator", "vat-calculator", "mileage-allowance-calculator", "hourly-rate-calculator") else ""}
  {tool_guides(slug)}
  <section class="prose">{body}</section>
  {variant_links(slug)}
  {faq_html(faqs)}
  {related(slug)}
</div>
""" + foot(scripts)
    write(path, page)


# ---------- QR generator helpers ----------

STYLE_OPTS = """
<details class="style-opts">
  <summary>Colours &amp; download size</summary>
  <div class="colors" style="margin-top:12px">
    <label class="check">Code <input type="color" name="fg" value="#000000"></label>
    <label class="check">Background <input type="color" name="bg" value="#ffffff"></label>
  </div>
  <div class="row">
    <div><label for="ecc">Error correction <span class="hint">(higher survives scratches)</span></label>
      <select id="ecc" name="ecc"><option value="L">Low</option><option value="M" selected>Medium</option><option value="Q">High</option><option value="H">Highest</option></select></div>
    <div><label for="size">PNG size</label>
      <select id="size" name="size"><option value="512">512 px</option><option value="1024" selected>1024 px</option><option value="2048">2048 px (print)</option></select></div>
  </div>
</details>
"""


def preview(card=False):
    card_btn = '<button type="button" class="btn" id="dl-card">Download table card</button>' if card else ""
    return f"""
<div class="panel preview" aria-live="polite">
  <div id="qr-empty" class="empty">Your QR code will appear here as you type.</div>
  <canvas id="qr-canvas" width="640" height="640" hidden aria-label="Generated QR code"></canvas>
  <div id="qr-warn" class="warn" role="status"></div>
  <div id="qr-actions" class="actions" hidden>
    {card_btn}
    <button type="button" class="btn{' secondary' if card else ''}" id="dl-png">Download PNG</button>
    <button type="button" class="btn secondary" id="dl-svg">Download SVG</button>
  </div>
  <p class="note">Made in your browser. Nothing you type is uploaded or stored.<br>Free codes never expire.</p>
</div>"""


UPSELL = """
<div class="upsell">
  <div><h3>Printed it already and need to change the link?</h3>
  <p>Pro dynamic QR codes let you change where a code points at any time, and show you how many scans each one gets.</p></div>
  <a class="btn" href="/pricing/">See Pro</a>
</div>"""


def gen_page(slug, title, h1, intro, tool, fields, body, faqs, card=False):
    ui = f"""
  <div class="gen">
    <form class="panel" id="qr-form" data-tool="{tool}" autocomplete="off" novalidate>
      {fields}
      {STYLE_OPTS}
    </form>
    {preview(card)}
  </div>
  {UPSELL}"""
    tool_page(slug, title, h1, intro, ui, body, faqs, ("qrcode.js",))


def write_index():
    data = [[slug, tool_icon(slug), html.unescape(name), desc, html.unescape(cat[1]), cat[0]] for cat in CATS for slug, icon, name, desc in cat[3]]
    with open(os.path.join(OUT, "assets", "tools-index.js"), "w") as f:
        f.write("window.ETB_TOOLS=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
