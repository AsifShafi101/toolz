# More how-to content for the busiest tool pages (Dec 2026 content review). Appended after each page's own text by tool_page().
# Facts match how each tool actually works (see assets/*.js): in-browser processing, file limits, options.

TOOL_FAQS = globals().get("TOOL_FAQS", {})

TOOL_EXTRA.update({
"merge-pdf": """
<h2>Merging PDFs on a phone</h2><p>It works the same on an iPhone or Android phone. Tap <strong>Choose PDFs</strong>, pick the files from Files, Google Drive or your downloads, put them in order with the arrows, then tap <strong>Merge PDFs</strong>. The combined file downloads to your phone, ready to attach to an email or upload to a form.</p>
<h2>Tips for a tidy result</h2><ul>
<li><strong>Need only some pages?</strong> Take them out first with <a href="/split-pdf/">Split PDF</a>, or remove unwanted ones with <a href="/delete-pdf-pages/">Delete PDF pages</a>, then merge.</li>
<li><strong>Wrong order inside a file?</strong> Fix it afterwards with <a href="/reorder-pdf-pages/">Reorder PDF pages</a>.</li>
<li><strong>Too big to email?</strong> Run the merged file through <a href="/compress-pdf/">Compress PDF</a>. Most email services cap attachments at 20–25 MB.</li>
<li><strong>Photos or scans as images?</strong> Turn them into a PDF with <a href="/jpg-to-pdf/">JPG to PDF</a> first.</li></ul>
<h2>Does merging change quality?</h2><p>No. Pages are copied into the new file exactly as they are, with no re-compression, so text stays sharp and searchable and images keep their quality. Bookmarks and form fields from the originals may not carry over.</p>""",
"compress-pdf": """
<h2>How much smaller will it get?</h2><p>It depends on what's inside. A scanned document or a PDF full of photos often shrinks by 60–90% at <strong>Recommended</strong> or <strong>Strong</strong>, because the page images are re-saved at a lower resolution. A PDF that's mostly typed text is already small, so <strong>Light</strong> may only save a little, and that's normal.</p>
<h2>Common size limits</h2><ul><li>Email attachments: usually 20–25 MB (Gmail, Outlook).</li><li>Job and university application portals: often 2–10 MB per file.</li><li>Government and HMRC upload forms: check the limit shown on the form; many are under 10 MB.</li></ul>
<p>If one file still won't fit, <a href="/split-pdf/">split it</a> into parts and send them separately.</p>""",
"pdf-to-word": """
<h2>Step by step</h2><ol><li>Choose your PDF.</li><li>Click <strong>Convert to Word</strong>. The text is read page by page and rebuilt as paragraphs and headings.</li><li>Download the .docx and open it in Word, Google Docs, Pages or LibreOffice.</li></ol>
<h2>Which tool should I use?</h2><ul><li>Want to <strong>edit the wording</strong> of a letter, report or CV? PDF to Word is the right choice.</li>
<li>Only need the <strong>plain text</strong> to copy somewhere? <a href="/pdf-to-text/">PDF to text</a> is faster and also reads scans with OCR.</li>
<li>Working with <strong>tables of numbers</strong>, such as bank statements? Try <a href="/pdf-to-excel/">PDF to Excel</a>.</li>
<li>Need to <strong>change a few words</strong> but keep the exact look? It's often easier to edit the original Word file, or to add text with a PDF editor.</li></ul>""",
"word-to-pdf": """
<h2>Step by step</h2><ol><li>Choose your .docx file. A preview of the document appears.</li><li>Click <strong>Download PDF</strong>. Your browser's print window opens.</li><li>Choose <strong>Save as PDF</strong> as the printer and save. On an iPhone, use Share → Print, then pinch out on the preview to get the PDF.</li></ol>
<h2>Why use a PDF?</h2><p>A PDF looks the same on every device and can't be changed by accident, which is why CVs, invoices, contracts and applications are usually sent as PDFs. If the result is too large, use <a href="/compress-pdf/">Compress PDF</a>; to add a signature, use <a href="/sign-pdf/">Sign PDF</a>.</p>
<h2>Fonts</h2><p>The PDF uses fonts available in your browser. If your document uses an unusual font, a similar one is used instead. For an exact match of a complex design, export to PDF from Word itself (File → Save As → PDF).</p>""",
"jpg-to-pdf": """
<h2>Turn phone photos of documents into one PDF</h2><ol><li>Photograph each page flat, in good light, filling the frame.</li><li>Choose all the photos here (up to 50) and put them in page order.</li><li>Pick <strong>A4</strong> and <strong>Automatic</strong> orientation, then <strong>Create PDF</strong>.</li></ol>
<p>Crop away the table or background first with the <a href="/image-cropper/">image cropper</a> for a cleaner look. iPhone HEIC photos? Convert them with <a href="/heic-to-jpg/">HEIC to JPG</a> first. Need the text to be searchable? Run the finished file through <a href="/ocr-pdf/">OCR PDF</a>.</p>
<h2>Page size options</h2><ul><li><strong>A4</strong>: the UK standard for letters, forms and printing.</li><li><strong>US Letter</strong>: for documents going to the USA or Canada.</li><li><strong>Same as image</strong>: each page is exactly the size of its picture, good for screenshots and artwork.</li></ul>""",
"pdf-to-jpg": """
<h2>Step by step</h2><ol><li>Choose a PDF.</li><li>Pick JPG or PNG and a quality level.</li><li>Click <strong>Convert to images</strong> and download each page, or all of them at once.</li></ol>
<h2>Which resolution?</h2><ul><li><strong>72 dpi</strong>: small files for quick previews and messages.</li><li><strong>144 dpi</strong>: sharp on phones and laptops, good for websites, social posts and slides.</li><li><strong>216 dpi</strong>: for printing or zooming in on detail.</li></ul>
<p>Need only one page as an image? Take it out first with <a href="/extract-pdf-pages/">Extract PDF pages</a>. Want the text instead of a picture of it? Use <a href="/pdf-to-text/">PDF to text</a>.</p>""",
"split-pdf": """
<h2>Examples</h2><ul><li><strong>Send just the signed page of a contract:</strong> choose Extract pages and type its page number, e.g. <code>7</code>.</li>
<li><strong>Remove a blank page or a cover:</strong> choose Remove pages and type <code>1</code>.</li>
<li><strong>Break a 30-page scan into chapters:</strong> choose Split into files with 10 pages per file to get three PDFs.</li>
<li><strong>Bank statement for a mortgage application:</strong> extract only the months the lender asked for.</li></ul>
<h2>Related tools</h2><p>Prefer clicking thumbnails to typing page numbers? Use <a href="/delete-pdf-pages/">Delete PDF pages</a> or <a href="/extract-pdf-pages/">Extract PDF pages</a>. To put files back together, use <a href="/merge-pdf/">Merge PDF</a>.</p>""",
"rotate-pdf": """
<h2>Step by step</h2><ol><li>Choose the PDF.</li><li>Pick the direction: 90° right, 180° or 90° left.</li><li>Rotate all pages, or choose <strong>Some pages</strong> and type them, e.g. <code>2, 4-6</code>.</li><li>Click <strong>Rotate PDF</strong> and download.</li></ol>
<p>Mixed problems in one file? Run it twice: once for the pages that need 90°, once for the upside-down ones. If pages are in the wrong order as well, use <a href="/reorder-pdf-pages/">Reorder PDF pages</a>.</p>""",
"image-compressor": """
<h2>Worked example</h2><p>A 4 MB, 4032 × 3024 phone photo, compressed to <strong>WebP</strong> at 75% quality with a max width of 1600 px, typically ends up around 150–300 KB. It still looks the same on a laptop or phone screen, and a web page with ten such photos loads many times faster.</p>
<h2>Settings that work</h2><ul><li><strong>Website photos:</strong> WebP, 70–80% quality, max width 1600–2000 px.</li><li><strong>Email or WhatsApp:</strong> JPG, 75–85% quality, max width 1600 px.</li><li><strong>Upload forms with a size limit:</strong> start at 80% and lower the quality until it fits.</li><li><strong>Logos and screenshots with sharp edges:</strong> keep them as PNG, or convert to WebP rather than JPG.</li></ul>
<p>Need an exact pixel size instead? Use the <a href="/image-resizer/">image resizer</a>. Need a different format? Use the <a href="/image-converter/">image converter</a>.</p>""",
"image-resizer": """
<h2>Step by step</h2><ol><li>Choose up to 30 images.</li><li>Pick <strong>Pixels</strong> and type a width and/or height, or pick <strong>Percentage</strong> (e.g. 50%).</li><li>Leave <strong>Keep proportions</strong> on so nothing looks stretched.</li><li>Choose an output format and download.</li></ol>
<h2>Pixels, inches and print size</h2><p>For printing, multiply the print size in inches by 300 to get the pixels you need. A 6 × 4 inch photo print needs about 1800 × 1200 pixels; an A4 print needs about 2480 × 3508. Making a small image bigger than its original size won't add detail.</p>
<p>Resizing for Instagram, Facebook, X or YouTube? The <a href="/social-media-image-resizer/">social media image resizer</a> has the right sizes built in. To cut out part of a photo, use the <a href="/image-cropper/">image cropper</a>.</p>""",
"image-converter": """
<h2>Step by step</h2><ol><li>Choose up to 30 images (JPG, PNG or WebP).</li><li>Pick the format to convert to.</li><li>For JPG, choose the quality and the colour for any transparent areas.</li><li>Download each image, or all of them.</li></ol>
<h2>Which format should I pick?</h2><ul><li><strong>Uploading to a form that rejects your file?</strong> JPG is accepted almost everywhere.</li><li><strong>Logo or screenshot that must stay sharp?</strong> PNG.</li><li><strong>Images for your own website?</strong> WebP is the smallest at the same quality.</li></ul>
<p>iPhone photos are usually HEIC, which needs <a href="/heic-to-jpg/">HEIC to JPG</a>. To make files smaller without changing format, use the <a href="/image-compressor/">image compressor</a>.</p>""",
"jpg-to-png": """
<h2>When converting JPG to PNG makes sense</h2><ul><li>You're going to edit the image several more times. PNG doesn't lose detail each time it's saved, while JPG does.</li><li>A website, app or print shop asks specifically for PNG.</li><li>You want to add a transparent background next. Convert, then use the <a href="/background-remover/">background remover</a>.</li></ul>
<h2>Step by step</h2><ol><li>Choose your JPG photos (up to 30).</li><li>Make sure <strong>PNG</strong> is selected.</li><li>Download each PNG, or all of them at once.</li></ol>
<p>Expect the PNG to be bigger than the JPG, often 3–10 times. If size matters more than editing, keep the JPG or <a href="/image-compressor/">compress it</a>.</p>""",
"png-to-jpg": """
<h2>Step by step</h2><ol><li>Choose your PNG images (up to 30).</li><li>Make sure <strong>JPG</strong> is selected and set the quality (80–90% is a good balance).</li><li>Pick the colour for transparent areas, white by default.</li><li>Download each JPG, or all of them.</li></ol>
<h2>Example</h2><p>A 2.4 MB PNG screenshot of a photo often becomes a 300–500 KB JPG at 85% quality. A PNG of a logo or text may show slight blurring around sharp edges as a JPG, so keep logos as PNG or use WebP.</p>""",
"webp-to-jpg": """
<h2>Step by step</h2><ol><li>Choose your .webp files (up to 30), or drag them in.</li><li>Pick <strong>JPG</strong> for photos, or <strong>PNG</strong> if the image has a transparent background.</li><li>Download the converted images.</li></ol>
<h2>Why does Windows or my app not open WebP?</h2><p>WebP is newer than JPG and PNG. Modern browsers all support it, but some photo editors, older versions of Windows apps, print shops and upload forms don't. Converting to JPG gives you a file that opens everywhere. To make WebP files for your own website, use <a href="/png-to-webp/">PNG to WebP</a> or <a href="/jpg-to-webp/">JPG to WebP</a>.</p>""",
"heic-to-jpg": """
<h2>JPG or PNG?</h2><ul><li><strong>JPG</strong>: smaller files and opens everywhere. Best for emailing, uploading and printing photos.</li><li><strong>PNG</strong>: lossless, but files are much bigger. Only choose it if you need to edit the photo further without any quality loss.</li></ul>
<h2>After converting</h2><ul><li>Too large to email? Shrink them with the <a href="/image-compressor/">image compressor</a>.</li><li>Need them in one document? Combine them with <a href="/jpg-to-pdf/">JPG to PDF</a>.</li><li>Want to hide where a photo was taken? The <a href="/photo-metadata-remover/">photo metadata remover</a> strips GPS location and camera details.</li></ul>
<p>Live Photos convert as a still image; the short video part isn't included.</p>""",
"quote-generator": """
<h2>What to put on a quote</h2><ol><li>Your business name and contact details, and your VAT number if you're registered.</li><li>The customer's name and address.</li><li>A quote number and date, so you can refer to it later.</li><li>A clear description of each item or piece of work, with quantities and prices.</li><li>VAT shown separately if you charge it.</li><li>A <strong>valid until</strong> date, typically 14–30 days, so prices don't stay fixed forever.</li><li>Payment terms and anything not included (materials, parking, call-out fees).</li></ol>
<h2>Quote or estimate?</h2><p>A <strong>quote</strong> is a fixed price; if the customer accepts it, that's normally what they pay. An <strong>estimate</strong> is your best guess and can change. Use the document heading to say which it is. When the job is done, turn it into an invoice with the <a href="/invoice-generator/">free invoice generator</a>.</p>""",
"mortgage-calculator": """
<h2>Worked example</h2><p>A £250,000 home with a £25,000 deposit (10%) means a £225,000 mortgage at 90% LTV. At 4.5% over 25 years on repayment, the monthly payment is about <strong>£1,250.62</strong>, and you'd pay around £150,187 in interest over the full term if the rate stayed the same. Interest only on the same loan would be £843.75 a month, but you'd still owe the £225,000 at the end.</p>
<h2>What changes your payment most</h2><ul><li><strong>Rate:</strong> the same £225,000 at 5.5% costs about £1,381.70 a month, £131 more.</li><li><strong>Term:</strong> stretching to 30 years lowers it to about £1,140, but total interest rises to roughly £185,400.</li><li><strong>Deposit:</strong> crossing an LTV band (90% → 85% → 75% → 60%) usually unlocks cheaper rates.</li></ul>
<p>Budget for <a href="/stamp-duty-calculator/">Stamp Duty</a>, legal fees and surveys too. This calculator is a guide, not mortgage advice.</p>""",
"loan-calculator": """
<h2>Worked example</h2><p>Borrowing £10,000 at 6.9% APR over 5 years costs about <strong>£196.56 a month</strong>, £11,793 in total, so the interest is about £1,793. Over 3 years the payment rises to about £307 a month, but the interest falls to about £1,065.</p>
<h2>Tips before you borrow</h2><ul><li><strong>Representative APR</strong> is what at least 51% of accepted applicants get. You may be offered a higher rate.</li><li>A shorter term means higher payments but less interest overall.</li><li>Check for arrangement or early-repayment fees; they aren't included here.</li><li>Use eligibility checkers that use a soft search, so they don't affect your credit score.</li></ul>
<p>Comparing a car finance deal or a mortgage? See the <a href="/mortgage-calculator/">mortgage calculator</a>; to plan repayments alongside bills, try the <a href="/budget-planner/">budget planner</a>.</p>""",
"profit-margin-calculator": """
<h2>Worked examples</h2><ul><li><strong>Find your margin:</strong> cost £12, selling price £20. Profit £8, margin 40%, markup 66.67%.</li>
<li><strong>Price for a target margin:</strong> cost £13, you want a 35% margin. Price = £13 ÷ (1 − 0.35) = <strong>£20.00</strong>. If you're VAT-registered, the shelf price including 20% VAT is £24.00.</li>
<li><strong>Price for a markup:</strong> cost £13 with a 50% markup = £19.50, which is a 33.3% margin.</li></ul>
<h2>Don't forget hidden costs</h2><p>Include payment fees (card readers and marketplaces often take 1.5–15%), postage and packaging in your cost price, or your real margin will be lower than it looks. To turn prices into documents, use the <a href="/quote-generator/">quote</a> and <a href="/invoice-generator/">invoice</a> generators; to add or remove VAT, use the <a href="/vat-calculator/">VAT calculator</a>.</p>""",
"age-calculator": """
<h2>Example</h2><p>Someone born on 14 March 1990 is 36 years, 9 months and 11 days old on 25 December 2026. The calculator also shows the total number of days lived and how long until the next birthday.</p>
<h2>Other date tools</h2><ul><li>Count the days between any two dates with <a href="/days-between-dates/">days between dates</a>.</li><li>Count only Monday to Friday, skipping bank holidays, with the <a href="/working-days-calculator/">working days calculator</a>.</li><li>Convert an Islamic (Hijri) date of birth with the <a href="/hijri-date-converter/">Hijri date converter</a>.</li></ul>""",
"word-counter": """
<h2>How words are counted</h2><p>A word is any run of letters or numbers separated by spaces, so “state-of-the-art” counts as one word and “£1,250” as one. Characters are shown with and without spaces, because some forms count spaces and others don't.</p>
<h2>Handy for</h2><ul><li>Essays and coursework with a word limit.</li><li>Job application answers and personal statements.</li><li>Google Business Profile descriptions, bios and adverts with character limits.</li><li>Speeches: at about 150 words a minute, a 5-minute speech is roughly 750 words.</li></ul>
<p>Need to tidy the text too? Try <a href="/case-converter/">case converter</a>, <a href="/remove-extra-spaces/">remove extra spaces</a> or <a href="/find-and-replace-text/">find and replace</a>.</p>""",
"pdf-to-text": """
<h2>Text PDF or scanned PDF?</h2><p>If you can select words in the PDF with your mouse, it has a text layer, and extraction is instant and exact. If you can't, it's a scan (a picture of a page), and OCR reads the words from the image, which takes a little longer and may make the odd mistake with small or blurry text.</p>
<h2>Tips for better OCR</h2><ul><li>Scan at 200–300 dpi rather than taking a photo from an angle.</li><li>Rotate sideways pages first with <a href="/rotate-pdf/">Rotate PDF</a>.</li><li>For a searchable PDF instead of a .txt file, use <a href="/ocr-pdf/">OCR PDF</a>.</li><li>For a single screenshot or photo, use <a href="/image-to-text/">image to text</a>.</li></ul>""",
"image-to-text": """
<h2>Step by step</h2><ol><li>Choose an image, drag it in, or paste a screenshot with Ctrl+V (Cmd+V on a Mac).</li><li>Pick the language of the text.</li><li>Wait a moment while the text is read, then edit, copy or download it.</li></ol>
<h2>Good uses</h2><ul><li>Copying text from a screenshot of an email, web page or app.</li><li>Typing up a printed letter, receipt or business card.</li><li>Getting quotes out of a photo of a book page for your notes.</li></ul>
<p>Working with a whole PDF? Use <a href="/pdf-to-text/">PDF to text</a> or make it searchable with <a href="/ocr-pdf/">OCR PDF</a>. Need the totals from invoices in a spreadsheet? Try the <a href="/invoice-data-extractor/">invoice data extractor</a>.</p>""",
"unlock-pdf": """
<h2>Two kinds of PDF protection</h2><ul><li><strong>Open password</strong> (user password): you have to type it to see the document. Enter it here once and download a copy that opens without it.</li><li><strong>Restrictions</strong> (owner password): the PDF opens, but printing, copying or editing is blocked. These are removed automatically.</li></ul>
<h2>Keep it secure</h2><p>An unlocked copy can be opened by anyone who gets the file, so store it somewhere safe and delete it when you no longer need it. To add a new password of your own, use <a href="/protect-pdf/">Protect PDF</a>.</p>""",
"vat-calculator": """
<h2>Worked examples</h2><ul><li><strong>Invoice total:</strong> £1,250 of work + 20% VAT = £250 VAT, £1,500 total.</li><li><strong>VAT inside a receipt:</strong> £89.99 including VAT ÷ 1.2 = £74.99 net, so the VAT is £15.00.</li><li><strong>Reduced rate:</strong> a £150 domestic energy bill + 5% VAT = £157.50.</li></ul>
<h2>Do I need to register for VAT?</h2><p>You must register if your VAT-taxable turnover goes over <strong>£90,000</strong> in any rolling 12-month period. Below that, registering is optional. Once registered, show VAT separately on your invoices; the <a href="/invoice-generator/">free invoice generator</a> does the sums for you, and <a href="/vat-table/">the VAT table</a> lists common amounts.</p>""",
})

TOOL_FAQS.update({
"merge-pdf": [("How many PDFs can I merge at once?", "Up to 50 files in one go. Put them in order with the arrows before you merge."),
              ("Can I merge PDFs on my phone?", "Yes. It works in Safari and Chrome on iPhone and Android, with no app to install.")],
"compress-pdf": [("Why didn't my PDF get smaller?", "Text-only PDFs are already compact. Try Recommended or Strong for scans and image-heavy files. If compressing would make the file bigger, the original is kept.")],
"pdf-to-word": [("Will tables and images be converted?", "No, the converter keeps the text, paragraphs, headings and page breaks. Tables come out as text and images are left out.")],
"word-to-pdf": [("Can I convert old .doc files?", "Not directly. Open the .doc in Word, Google Docs or LibreOffice and save it as .docx first.")],
"jpg-to-pdf": [("Can I add HEIC photos from an iPhone?", "Convert them with HEIC to JPG first, then add the JPGs here.")],
"pdf-to-jpg": [("Can I convert just one page?", "The tool converts every page; download only the ones you need, or extract the page first with Extract PDF pages.")],
"split-pdf": [("Is there a page limit?", "No fixed limit; very large files depend on your device's memory.")],
"image-compressor": [("Does compressing remove photo location data?", "Re-saved images don't keep EXIF details such as GPS location. To remove them without compressing, use the photo metadata remover.")],
"image-resizer": [("How do I resize an image to a specific file size?", "Resize it to a sensible width (e.g. 1600 px), then use the image compressor and lower the quality until it's under the limit.")],
"heic-to-jpg": [("Does it work on Windows?", "Yes. It runs in any modern browser, so you don't need to install HEIC codecs.")],
"mortgage-calculator": [("Does it include Stamp Duty or fees?", "No. It shows the mortgage payment only. Use the Stamp Duty calculator for the tax, and add legal and lender fees separately.")],
"loan-calculator": [("Why is my lender's payment slightly different?", "Lenders may round differently, add fees, or calculate interest daily. The difference is usually a few pence.")],
"profit-margin-calculator": [("Should I include VAT?", "No. If you're VAT-registered, use prices without VAT, because the VAT you collect is paid to HMRC.")],
"vat-calculator": [("How do I find the VAT in a price that includes VAT?", "Divide the price by 6 for the standard 20% rate. For example, £120 ÷ 6 = £20 of VAT.")],
"word-counter": [("Does it count words in other languages?", "Yes, for languages that separate words with spaces, such as Spanish and Arabic.")],
"image-to-text": [("Which languages can it read?", "English, Spanish and Arabic, or Arabic and English together.")],
})
