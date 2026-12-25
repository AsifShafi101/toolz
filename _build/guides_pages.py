import re
# How-to guides. Each one answers a real question fully and links to the matching tool.
# Facts checked November 2026 (GOV.UK / HMRC VAT Notice 700, provider help pages).
GUIDE_DATE = "2026-11-06"
def pretty_date(d):
    y, m, dd = d.split("-")
    return f"{int(dd)} {['January','February','March','April','May','June','July','August','September','October','November','December'][int(m)-1]} {y}"


def cta(slug, text):
    name = dict((t[0], t[2]) for c in CATS for t in c[3]).get(slug, text)
    return (f'<div class="guide-cta">{tool_icon(slug)}<div><strong>{name}</strong><span>{text}</span></div>'
            f'<a class="btn" href="/{slug}/">Open the tool →</a></div>')


GUIDES = [
    ("how-to-create-a-vat-invoice", "invoice-generator",
     "How to Create a VAT Invoice in the UK (2026 Checklist) | etoolbox",
     "Exactly what a UK VAT invoice must show, when you can use a simplified invoice, and how to make one free in minutes.",
     "How to create a VAT invoice in the UK",
     f"""<p>If you're VAT-registered and you sell to another VAT-registered business, you normally have to give them a VAT invoice, usually within 30 days of the sale. Your customer needs it to reclaim the VAT, so getting it right matters to both of you. Here's what HMRC says it must include, in plain English.</p>
<h2>Do you need to charge VAT?</h2>
<p>Only VAT-registered businesses can charge VAT or issue VAT invoices. You must register once your taxable turnover goes over <strong>£90,000</strong> in any rolling 12 months (the threshold for 2026/27). Below that you can register voluntarily. If you're not registered, send a normal invoice and <strong>don't</strong> add VAT.</p>
<h2>What a full VAT invoice must show</h2>
<ol>
<li>A <strong>unique invoice number</strong> that follows on from your last one (INV-0041, INV-0042…).</li>
<li>Your business <strong>name, address</strong> and <strong>VAT registration number</strong>.</li>
<li>The <strong>invoice date</strong>, and the <strong>time of supply</strong> (tax point) if it's different.</li>
<li>Your customer's <strong>name</strong> (or trading name) and <strong>address</strong>.</li>
<li>A <strong>description</strong> of each item clear enough to identify what you supplied.</li>
<li>For each item: the <strong>quantity</strong>, the <strong>unit price excluding VAT</strong>, the <strong>VAT rate</strong> and the <strong>amount excluding VAT</strong>.</li>
<li>Any <strong>discount</strong> you've given.</li>
<li>The <strong>total excluding VAT</strong> and the <strong>total VAT</strong>, shown in pounds sterling.</li>
</ol>
<p>Prices in a foreign currency are fine, but the VAT amount must also be shown in sterling.</p>
<h2>Simplified invoices for £250 or less</h2>
<p>If the total including VAT is <strong>£250 or less</strong>, you can give a simplified VAT invoice instead. It only needs your name, address and VAT number, the time of supply, a description of the goods or services, and for each VAT rate the total including VAT and the rate charged. You don't need the customer's details.</p>
<h2>Make one in 3 minutes</h2>
<ol><li>Open the <a href="/invoice-generator/">free invoice generator</a> and enter your business details and VAT number. They're remembered for next time.</li>
<li>Add your customer and each item with its quantity, price and VAT rate (20%, 5% or 0%). The VAT and totals are worked out for you.</li>
<li>Add your bank details under payment details, then press <strong>Download PDF</strong>.</li></ol>
{cta("invoice-generator", "Free, with VAT, automatic numbering and PDF download. Nothing is uploaded.")}
<h2>Common mistakes</h2>
<ul><li>Charging VAT when you're not registered. That's not allowed.</li>
<li>Reusing or skipping invoice numbers. Keep one unbroken sequence.</li>
<li>Showing one total with no VAT breakdown. The VAT must be shown separately.</li>
<li>Forgetting your VAT number. Without it, your customer can't reclaim the VAT.</li></ul>
<p class="note">This guide is general information, not tax advice. See GOV.UK's “VAT guide (VAT Notice 700)” for the full rules.</p>""",
     [("Do I have to send a VAT invoice?", "Yes, if you're VAT-registered and selling to another VAT-registered business, normally within 30 days. For sales to the public you only need to if they ask."),
      ("Can I send a VAT invoice as a PDF?", "Yes. Electronic invoices are fine as long as your customer agrees and you keep a copy for your records."),
      ("What is the VAT rate in the UK?", "The standard rate is 20%. Some goods and services are 5% (reduced rate) or 0% (zero rate).")]),

    ("how-to-calculate-vat", "vat-calculator",
     "How to Calculate VAT at 20% – Add or Remove VAT (Simple Formulas) | etoolbox",
     "The two formulas for adding and removing 20% VAT, with worked examples, the common ÷1.2 mistake, and a free calculator.",
     "How to calculate VAT at 20% (add or remove it)",
     f"""<p>There are only two sums you'll ever need: adding VAT to a price, and taking VAT off a price that already includes it. Most mistakes come from using the wrong one.</p>
<h2>Adding 20% VAT</h2>
<p><strong>Price with VAT = price without VAT × 1.2</strong></p>
<p>Example: £250 + VAT = £250 × 1.2 = <strong>£300</strong>. The VAT is £50.</p>
<h2>Removing 20% VAT</h2>
<p><strong>Price without VAT = price with VAT ÷ 1.2</strong></p>
<p>Example: £300 including VAT ÷ 1.2 = <strong>£250</strong>. The VAT inside it is £300 − £250 = £50.</p>
<p>A quick way to find just the VAT in a price that includes it: divide by 6. £300 ÷ 6 = £50. This works because 20% VAT is one-sixth of the VAT-inclusive price.</p>
<h2>The common mistake</h2>
<p>Many people take 20% off a VAT-inclusive price: £300 − 20% = £240. That's wrong, because the VAT was 20% of £250, not of £300. Always divide by 1.2.</p>
<h2>Other VAT rates</h2>
<table class="sal-table"><thead><tr><th>Rate</th><th>Add VAT</th><th>Remove VAT</th><th>VAT in a gross price</th></tr></thead><tbody>
<tr><th>20% (standard)</th><td>× 1.2</td><td>÷ 1.2</td><td>÷ 6</td></tr>
<tr><th>5% (reduced)</th><td>× 1.05</td><td>÷ 1.05</td><td>÷ 21</td></tr>
<tr><th>0% (zero)</th><td colspan="3">No VAT to add or remove</td></tr></tbody></table>
<h2>Skip the maths</h2>
{cta("vat-calculator", "Add or remove VAT at 20%, 5% or any rate, and see the net, VAT and gross amounts instantly.")}
<p>Doing this for a whole invoice? The <a href="/invoice-generator/">invoice generator</a> works out the VAT line by line for you.</p>""",
     [("How do I work out 20% VAT on a calculator?", "To add VAT, multiply by 1.2. To remove VAT from a price that includes it, divide by 1.2."),
      ("How much VAT is in £100 including VAT?", "£16.67. £100 ÷ 1.2 = £83.33 before VAT, so the VAT is £16.67."),
      ("Is VAT 20% of the total price?", "No. It's 20% of the price before VAT, which works out to one-sixth (about 16.67%) of the price including VAT.")]),

    ("how-to-calculate-freelance-hourly-rate", "hourly-rate-calculator",
     "How to Calculate Your Freelance Hourly Rate (UK 2026) | etoolbox",
     "A simple 4-step method to set a freelance day or hourly rate that covers tax, holidays, expenses and unbilled time.",
     "How to work out your freelance hourly rate",
     f"""<p>The biggest mistake new freelancers make is taking their old salary and dividing it by 1,950 working hours. As a freelancer you pay your own holiday, sick days, pension and expenses, and you won't bill every hour you work. Here's a better way.</p>
<h2>Step 1: Decide what you want to earn</h2>
<p>Start with the yearly income you want before tax, the same as a salary. Then add what an employer would have paid on top: a typical workplace pension contribution is 3–5%, plus any training and kit they'd cover.</p>
<h2>Step 2: Add your business costs</h2>
<p>Add up a year of expenses: software, phone, insurance, accountant, equipment, travel, co-working and marketing. Many freelancers spend £2,000–£6,000 a year.</p>
<h2>Step 3: Work out your billable hours</h2>
<p>There are 52 weeks in a year. Take off holidays (say 5 weeks including bank holidays) and a week or two for illness and quiet spells, leaving about 45 weeks. Then be honest about how much of each week you actually bill: admin, sales and invoicing usually take 25–40% of your time. At 37.5 hours a week and 70% billable, that's about <strong>1,180 billable hours</strong> a year.</p>
<h2>Step 4: Divide</h2>
<p><strong>Hourly rate = (target income + costs) ÷ billable hours</strong></p>
<p>Example: (£45,000 + £4,000) ÷ 1,180 = <strong>£41.50 an hour</strong>, or about £310 a day. Compare that with £45,000 ÷ 1,950 = £23 an hour, which would leave you badly short.</p>
{cta("hourly-rate-calculator", "Enter your target income, costs, holidays and billable time and get your hourly and day rate.")}
<h2>Then sanity-check it</h2>
<ul><li>Look at what others in your field and area charge. Rate surveys, job boards and freelancer communities help.</li>
<li>If you're VAT-registered, add VAT on top of your rate.</li>
<li>Review your rate every year. Your costs and experience go up.</li></ul>
<p>Once you've agreed work, send a professional <a href="/quote-generator/">quote</a> and then an <a href="/invoice-generator/">invoice</a>.</p>""",
     [("What's a good day rate?", "It depends on your field and experience. Work out your minimum with the method above, then compare it with what others in your area charge."),
      ("How many billable hours should I plan for?", "Many freelancers plan for around 1,100–1,400 billable hours a year once holidays, sickness and admin are taken out."),
      ("Should I charge by the hour or by the project?", "Hourly is simplest at the start. As you get faster, fixed project prices usually earn you more for the same work.")]),

    ("how-to-reduce-pdf-size-for-email", "compress-pdf",
     "How to Reduce a PDF File Size for Email (Gmail & Outlook Limits) | etoolbox",
     "Why your PDF is too big to email, the real Gmail and Outlook limits, and 4 ways to make it smaller without losing readability.",
     "How to reduce a PDF's size so you can email it",
     f"""<p>“Attachment too large” usually means a PDF full of photos or scanned pages. Here's how big is too big, and how to fix it.</p>
<h2>How big can an email attachment be?</h2>
<ul><li><strong>Gmail:</strong> 25 MB in total per email.</li>
<li><strong>Outlook:</strong> 20 MB for many accounts; work Exchange accounts are often 10 MB.</li>
<li><strong>The hidden catch:</strong> email encoding makes files about a third bigger in transit, so a 20 MB PDF can bounce from a 25 MB limit.</li></ul>
<p>To be safe, aim for <strong>under 10 MB</strong>, especially when you don't know your recipient's email system.</p>
<h2>Why PDFs get so big</h2>
<p>Text takes almost no space. Large PDFs are nearly always caused by high-resolution images: phone photos, scans saved at 600 dpi, or slides with big pictures. Shrinking those images is what brings the size down.</p>
<h2>4 ways to make it smaller</h2>
<ol><li><strong>Compress it.</strong> Our <a href="/compress-pdf/">PDF compressor</a> shrinks the images inside your PDF. Try “Recommended” first, and “Strong” if it's still too big. Scans often drop by 70–90%.</li>
<li><strong>Remove pages you don't need</strong> with <a href="/split-pdf/">Split PDF</a>, keeping only the relevant pages.</li>
<li><strong>Send it in parts.</strong> Split a long document into two emails.</li>
<li><strong>Rescan at a lower setting.</strong> 150–200 dpi in greyscale is plenty for most documents.</li></ol>
{cta("compress-pdf", "Shrink PDFs in your browser: the file is never uploaded, so it's safe for contracts and ID.")}
<h2>Still too big?</h2>
<p>Share it with a link instead: Gmail offers Google Drive and Outlook offers OneDrive for large files. Check who can open the link before you send it.</p>""",
     [("Will compressing a PDF make the text blurry?", "No. Text stays sharp because it isn't an image. Only photos and scanned pages are reduced, and “Recommended” keeps them easy to read."),
      ("Is it safe to compress private documents?", "With etoolbox, yes: the PDF is processed on your own device and never uploaded."),
      ("What's the best size for email?", "Under 10 MB is safe for almost everyone. Under 20 MB usually works for Gmail-to-Gmail.")]),

    ("how-to-make-a-qr-code-for-your-business", "qr-code-generator",
     "How to Make a QR Code for Your Business (Free, No Expiry) | etoolbox",
     "Where QR codes help a small business, how to make one free that never expires, and the printing mistakes to avoid.",
     "How to make a QR code for your business",
     f"""<p>A QR code turns a printed sign, card or flyer into a one-tap link. They're free to make, and if you choose the right type they never expire.</p>
<h2>Good places to use one</h2>
<ul><li><strong>Menus and table cards:</strong> link to your online menu. See the <a href="/menu-qr-code-generator/">menu QR code generator</a>, which also makes a printable table card.</li>
<li><strong>Wi-Fi:</strong> guests scan to join without typing the password, with the <a href="/wifi-qr-code-generator/">Wi-Fi QR code</a>.</li>
<li><strong>Business cards:</strong> a <a href="/vcard-qr-code-generator/">vCard QR code</a> saves your details straight to their contacts.</li>
<li><strong>Reviews:</strong> link straight to your Google review page on receipts and the counter.</li>
<li><strong>WhatsApp:</strong> start a chat with you in one tap, using the <a href="/whatsapp-qr-code-generator/">WhatsApp QR code</a>.</li></ul>
<h2>Static or dynamic?</h2>
<p>A <strong>static</strong> QR code stores the link itself. It works forever and needs no account, but if the link changes you have to reprint it. A <strong>dynamic</strong> code points to a short link you can change later and track scans, which usually needs a subscription. For most small businesses a static code pointing at a page you control (like your own website) is all you need.</p>
<p>Be careful with “free” QR sites that quietly make dynamic codes, then stop them working unless you pay. etoolbox codes are static, so they never expire.</p>
<h2>How to make one</h2>
<ol><li>Open the <a href="/qr-code-generator/">QR code generator</a> and paste your link.</li>
<li>Pick colours if you like, keeping a dark code on a light background.</li>
<li>Download the PNG for screens, or SVG for print. SVG stays sharp at any size.</li></ol>
{cta("qr-code-generator", "Free static QR codes that never expire. PNG and SVG, no sign-up.")}
<h2>Printing tips</h2>
<ul><li>Print it at least <strong>2 × 2 cm</strong>, bigger if people will scan from a distance (roughly 1 cm of code per 10 cm of distance).</li>
<li>Leave a clear margin (the “quiet zone”) around it.</li>
<li>Always scan a test print with two different phones before printing hundreds.</li>
<li>Add a short label such as “Scan for our menu”, so people know what they'll get.</li></ul>""",
     [("Do free QR codes expire?", "Static QR codes never expire. Codes from sites that use a redirect (dynamic codes) can stop working if you stop paying."),
      ("Can I change the link later?", "Not with a static code. Point it at a page you control, like your website, and change that page instead."),
      ("What size should a QR code be?", "At least 2 × 2 cm for close scanning, and larger for posters or windows. Allow about 1 cm of code for every 10 cm of scanning distance.")]),
    ("youtube-to-mp3-your-own-videos", "video-to-mp3",
     "YouTube to MP3: Get the Audio From Your Own Videos (Free)",
     "The safe, allowed way to turn YouTube videos into MP3: download your own uploads from YouTube Studio, then convert the MP4 to MP3 in your browser.",
     "YouTube to MP3: how to get the audio from your own videos",
     f"""<p>Want an MP3 of a podcast, talk, sermon or lesson you've put on YouTube? You don't need a “YouTube downloader” site. YouTube lets you download your own uploads, and you can turn that file into an MP3 in a couple of minutes.</p>
<h2>Step 1: download your video from YouTube Studio</h2>
<ol><li>On a computer, sign in to <strong>YouTube Studio</strong> (studio.youtube.com) with the account that uploaded the video.</li>
<li>Select <strong>Content</strong> in the left-hand menu.</li>
<li>Point to the video, select the <strong>⋮ menu</strong>, then <strong>Download</strong>.</li></ol>
<p>You get an <strong>MP4</strong> file, in 720p or 360p depending on the video. For audio that doesn't matter: the sound quality is the same. YouTube limits each video to a few downloads a day, so save the file somewhere safe.</p>
<p>Need every video on your channel, or the original high-quality files? Use <strong>Google Takeout</strong> (takeout.google.com) and choose YouTube.</p>
<h2>Step 2: convert the MP4 to MP3</h2>
<ol><li>Open the <a href="/mp4-to-mp3/">MP4 to MP3 converter</a>.</li>
<li>Drop in the MP4 you downloaded. Long videos are fine: an hour-long talk works, because the file is read in small pieces rather than all at once.</li>
<li>Pick the quality: <strong>128 kbps</strong> is plenty for speech, <strong>192–320 kbps</strong> for music. Choose mono for a smaller file if it's just one voice.</li>
<li>Optionally set a start and end time to keep only part of it, then press <strong>Convert to MP3</strong>.</li></ol>
{cta("video-to-mp3", "Convert MP4, MOV, MKV or WebM to MP3 in your browser. The video is never uploaded.")}
<h2>What about other people's YouTube videos?</h2>
<p>YouTube's terms don't allow downloading videos except where YouTube shows a download button, and most videos are protected by copyright. UK law has no general right to copy music or videos for personal use. Instead:</p>
<ul><li>Use <strong>YouTube Premium</strong> to save videos for offline listening inside the YouTube app.</li>
<li><strong>Ask the creator</strong>: many podcasters and speakers will happily share the audio, or already publish it as a podcast.</li>
<li>Making your own videos? The <strong>YouTube Audio Library</strong> in YouTube Studio has free music and sound effects you can download.</li></ul>
<p>That's also why etoolbox doesn't offer a “paste a YouTube link” downloader: the converter works on files you already have the right to use.</p>""",
     [("Can I convert any YouTube video to MP3?", "Only videos you uploaded, or that the owner has given you permission to use. Download your own from YouTube Studio, then convert the MP4 to MP3."),
      ("Is the audio quality lower because the download is 720p?", "No. The resolution only affects the picture. The sound in the downloaded MP4 is the same, so a 128–192 kbps MP3 sounds just like the video."),
      ("Does the converter upload my video?", "No. The MP4 is converted on your own device, so private recordings stay private."),
      ("Can I convert a long video, like a one-hour talk?", "Yes. The converter reads the file in small pieces, so videos of an hour or more work in an up-to-date Chrome, Edge, Firefox or Safari.")]),

    ("how-to-merge-pdf-files", "merge-pdf",
     "How to Merge PDF Files on PC, Mac, iPhone and Android (Free) | etoolbox",
     "Combine several PDFs into one file on any device, without uploading them: step by step, how to order pages, and what to do with big or protected files.",
     "How to merge PDF files on any device",
     f"""<p>Joining PDFs is one of the most common document jobs: sending payslips and bank statements for a mortgage, putting a signed contract back together, or turning a stack of scanned receipts into one file for your accountant. You don't need Adobe Acrobat or an app; a browser is enough.</p>
<h2>On a computer (Windows, Mac, Chromebook)</h2>
<ol><li>Open the <a href="/merge-pdf/">Merge PDF tool</a>.</li><li>Click <strong>Choose PDFs</strong> or drag the files onto the page. You can add up to 50.</li><li>Use the ↑ and ↓ arrows to put them in the order you want.</li><li>Click <strong>Merge PDFs</strong> and download the combined file.</li></ol>
<h2>On an iPhone or Android phone</h2>
<p>The steps are the same in Safari or Chrome. When you tap <strong>Choose PDFs</strong>, your phone lets you pick files from Files, iCloud Drive, Google Drive or Downloads. The merged PDF is saved to your downloads, ready to share. On a Mac you can also merge in Preview by dragging thumbnails between documents, but the browser method works everywhere.</p>
{cta("merge-pdf", "Up to 50 PDFs, in your order, processed on your device. Nothing is uploaded.")}
<h2>Getting the pages right</h2>
<ul><li><strong>Only need some pages from a file?</strong> Take them out first with <a href="/split-pdf/">Split PDF</a> (e.g. pages <code>1-3, 7</code>), then merge.</li>
<li><strong>A page is sideways?</strong> Fix it with <a href="/rotate-pdf/">Rotate PDF</a>.</li>
<li><strong>Pages in the wrong order after merging?</strong> Drag them into place with <a href="/reorder-pdf-pages/">Reorder PDF pages</a>.</li>
<li><strong>Some of your documents are photos?</strong> Turn them into a PDF with <a href="/jpg-to-pdf/">JPG to PDF</a>, then merge.</li></ul>
<h2>Big or password-protected files</h2>
<p>Merging doesn't compress anything, so the result is roughly the size of all the files added together. If it's too big to email (most services limit attachments to 20–25 MB), run it through <a href="/compress-pdf/">Compress PDF</a>. A PDF that asks for a password when you open it can't be merged until you remove the password with <a href="/unlock-pdf/">Unlock PDF</a>, using the password you already have.</p>
<h2>Is it safe to merge confidential documents online?</h2>
<p>Many PDF websites upload your files to their servers to process them. etoolbox does the merging inside your browser, so bank statements, ID documents and contracts never leave your device.</p>""",
     [("Does merging PDFs reduce quality?", "No. Pages are copied as they are, without re-compressing text or images."),
      ("How many PDFs can I combine?", "Up to 50 files at once with the etoolbox tool. Very large files depend on your device's memory."),
      ("Can I merge PDFs without Adobe Acrobat?", "Yes. A browser-based tool does it for free on Windows, Mac, iPhone and Android.")]),

    ("how-to-convert-heic-to-jpg", "heic-to-jpg",
     "How to Convert iPhone HEIC Photos to JPG (Windows, Mac & Online) | etoolbox",
     "Why iPhone photos are HEIC, how to convert them to JPG for free on any computer, and how to make your iPhone take JPGs instead.",
     "How to convert iPhone HEIC photos to JPG",
     f"""<p>You've copied photos from your iPhone to a Windows PC, or tried to upload them to a website, and they won't open. The files end in <strong>.HEIC</strong>. Here's what that means and the quickest ways to fix it.</p>
<h2>What is a HEIC file?</h2>
<p>Since 2017, iPhones save photos as HEIC (High Efficiency Image Container) by default. The files are about half the size of a JPG of the same quality, which saves space on your phone. The catch is that many Windows apps, older software, printing kiosks and upload forms don't support it.</p>
<h2>Convert HEIC to JPG in your browser</h2>
<ol><li>Open the <a href="/heic-to-jpg/">HEIC to JPG converter</a>.</li><li>Choose your photos, up to 50 at a time.</li><li>Pick <strong>JPG</strong> (best for sharing) and download each photo, or all of them as a zip.</li></ol>
{cta("heic-to-jpg", "Converts up to 50 iPhone photos at once in your browser. Your photos are never uploaded.")}
<h2>Other ways</h2>
<ul><li><strong>On a Mac:</strong> open the photo in Preview, then File → Export and choose JPEG.</li>
<li><strong>On the iPhone itself:</strong> sharing a photo by email or AirDrop to a non-Apple device often converts it automatically. For files copied by cable on Windows, you can set Settings → Photos → Transfer to Mac or PC → <strong>Automatic</strong>.</li>
<li><strong>Stop it happening:</strong> Settings → Camera → Formats → <strong>Most Compatible</strong> makes the camera save JPGs from now on (the files are larger).</li></ul>
<h2>After converting</h2>
<ul><li>Photos too big for an email or upload form? Shrink them with the <a href="/image-compressor/">image compressor</a>.</li>
<li>Sending documents you photographed? Put them in one file with <a href="/jpg-to-pdf/">JPG to PDF</a>.</li>
<li>Sharing online? Photos can contain your GPS location; remove it with the <a href="/photo-metadata-remover/">photo metadata remover</a>.</li></ul>""",
     [("Does converting HEIC to JPG lose quality?", "At high quality settings the difference isn't visible. JPG files are usually larger than the HEIC originals."),
      ("Can Windows open HEIC files?", "Windows needs extra codecs from the Microsoft Store to open HEIC. Converting to JPG avoids that."),
      ("Are my photos uploaded when I convert them?", "Not with etoolbox. The conversion happens in your browser.")]),

    ("how-to-reduce-image-file-size", "image-compressor",
     "How to Reduce an Image's File Size Without It Looking Worse | etoolbox",
     "Make photos and images smaller for email, websites and upload forms: resize, choose the right format and quality, with worked examples and free tools.",
     "How to reduce an image's file size (without it looking worse)",
     f"""<p>A photo straight from a phone is often 3–5 MB and 4000 pixels wide, far bigger than any screen needs. Three changes, usually used together, bring it down to a few hundred kilobytes with no visible difference.</p>
<h2>1. Resize it to the size you need</h2>
<p>Pixels are the biggest factor. Halving the width and height cuts the number of pixels to a quarter. For most uses, 1600–2000 pixels on the longest side is plenty: it fills a laptop screen and looks sharp on phones. Use the <a href="/image-resizer/">image resizer</a> for exact sizes, or set a max width in the compressor.</p>
<h2>2. Choose the right format</h2>
<ul><li><strong>JPG</strong> for photos: small and accepted everywhere.</li><li><strong>WebP</strong> for websites: typically 25–35% smaller than JPG at the same quality.</li><li><strong>PNG</strong> only for logos, screenshots and images that need transparency; it's much larger for photos.</li></ul>
<p>Switch formats with the <a href="/image-converter/">image converter</a>.</p>
<h2>3. Lower the quality a little</h2>
<p>JPG and WebP quality settings between 70% and 85% remove detail your eye won't notice. Going below 60% starts to show blocky patches, especially in skies and skin.</p>
{cta("image-compressor", "Resize, convert and compress up to 30 images at once, in your browser.")}
<h2>Worked example</h2>
<table><thead><tr><th>Step</th><th>Typical size</th></tr></thead><tbody>
<tr><td>Original phone photo, 4032 × 3024 JPG</td><td>about 4 MB</td></tr>
<tr><td>Resized to 1600 px wide</td><td>about 700 KB</td></tr>
<tr><td>Saved at 75% quality</td><td>about 300 KB</td></tr>
<tr><td>Saved as WebP at 75%</td><td>about 200 KB</td></tr></tbody></table>
<p>Exact numbers vary with the photo: busy scenes like grass and crowds compress less than plain walls and skies.</p>
<h2>Hitting a specific limit</h2>
<p>Upload forms often ask for images under 1 MB, 500 KB or even 100 KB. Resize first, then lower the quality step by step until the file fits. For profile photos and ID uploads, 800 px on the longest side is usually enough. For a whole set of social images, the <a href="/social-media-image-resizer/">social media image resizer</a> has the right dimensions built in.</p>""",
     [("What's the best image size for a website?", "1600–2000 px wide for full-width images and 800–1200 px for images in the text, saved as WebP at 70–80% quality."),
      ("Does compressing an image remove its location data?", "Re-saving through the compressor doesn't keep EXIF data such as GPS location."),
      ("Why did my PNG get bigger as a JPG?", "It usually gets smaller. Very simple graphics with few colours can be smaller as PNG, so keep those as PNG.")]),

    ("how-to-scan-documents-to-pdf-with-your-phone", "jpg-to-pdf",
     "How to Scan Documents to PDF With Your Phone (Free, No App) | etoolbox",
     "Turn phone photos of letters, receipts and forms into a clean, readable PDF: how to take the photos, combine them, make them smaller and searchable.",
     "How to scan documents to PDF with your phone",
     f"""<p>You don't need a scanner to send a signed form, proof of address or a pile of receipts. A phone camera and a browser are enough, as long as you take the photos well.</p>
<h2>1. Take good photos</h2>
<ul><li>Put the page on a dark, plain surface so the edges stand out.</li><li>Use daylight or a bright room, and avoid your own shadow over the page.</li><li>Hold the phone directly above the page, not at an angle, and fill the screen.</li><li>Tap the screen on the text to focus before you take the picture.</li></ul>
<h2>2. Tidy them up (optional)</h2>
<p>Trim the background with the <a href="/image-cropper/">image cropper</a>. iPhone photos are often HEIC; convert them with <a href="/heic-to-jpg/">HEIC to JPG</a> if they won't load.</p>
<h2>3. Combine them into one PDF</h2>
<ol><li>Open <a href="/jpg-to-pdf/">JPG to PDF</a> and choose all the photos, up to 50.</li><li>Put them in page order with the arrows.</li><li>Choose <strong>A4</strong>, <strong>Automatic</strong> orientation and a small margin, then <strong>Create PDF</strong>.</li></ol>
{cta("jpg-to-pdf", "Photos to one PDF, sized to A4, in your browser. Nothing is uploaded.")}
<h2>4. Make it smaller or searchable</h2>
<ul><li>Too big to email or upload? <a href="/compress-pdf/">Compress PDF</a> with <strong>Recommended</strong> usually shrinks photo PDFs a lot.</li>
<li>Want to search or copy the text? Run it through <a href="/ocr-pdf/">OCR PDF</a>.</li>
<li>A page came out sideways? Fix it with <a href="/rotate-pdf/">Rotate PDF</a>.</li>
<li>Need to add a signature? Use <a href="/sign-pdf/">Sign PDF</a>.</li></ul>
<h2>Will it be accepted?</h2>
<p>Most landlords, employers, universities and online forms accept clear phone scans. Check that every corner of the page is visible and the text is readable when you zoom in. HMRC and other official services may set their own file type and size limits, so check the upload page before you submit.</p>""",
     [("Do I need a scanning app?", "No. Take photos with the normal camera and combine them into a PDF in your browser."),
      ("How do I make a scanned PDF searchable?", "Use OCR PDF, which adds a hidden text layer so you can search and copy the words."),
      ("Are my documents uploaded?", "No. JPG to PDF, Compress PDF and OCR PDF all run in your browser.")]),

    ("how-is-take-home-pay-calculated-uk", "take-home-pay-calculator",
     "How UK Take-Home Pay Is Calculated (2026/27 Tax and NI Explained) | etoolbox",
     "How Income Tax and National Insurance are taken from your salary in 2026/27, with worked examples for £35,000 and £60,000 and what changes your take-home pay.",
     "How UK take-home pay is calculated (2026/27)",
     f"""<p>Your take-home pay is your salary minus Income Tax, National Insurance and anything else taken through payroll, such as pension contributions and student loan repayments. Here's how the two main deductions work for the 2026/27 tax year (6 April 2026 to 5 April 2027) in England, Wales and Northern Ireland.</p>
<h2>Income Tax</h2>
<table><thead><tr><th>Band</th><th>Taxable income</th><th>Rate</th></tr></thead><tbody>
<tr><td>Personal Allowance</td><td>up to £12,570</td><td>0%</td></tr>
<tr><td>Basic rate</td><td>£12,571 to £50,270</td><td>20%</td></tr>
<tr><td>Higher rate</td><td>£50,271 to £125,140</td><td>40%</td></tr>
<tr><td>Additional rate</td><td>over £125,140</td><td>45%</td></tr></tbody></table>
<p>The Personal Allowance shrinks by £1 for every £2 of income over £100,000, so it disappears completely at £125,140. Scotland has its own Income Tax bands; the calculator lets you choose Scotland.</p>
<h2>National Insurance</h2>
<p>Employees pay Class 1 National Insurance of <strong>8%</strong> on earnings between £12,570 and £50,270 a year, and <strong>2%</strong> on anything above that. You stop paying it once you reach State Pension age.</p>
<h2>Worked example: £35,000 salary</h2>
<ul><li>Income Tax: (£35,000 − £12,570) × 20% = <strong>£4,486</strong></li>
<li>National Insurance: (£35,000 − £12,570) × 8% = <strong>£1,794.40</strong></li>
<li>Take-home pay: £35,000 − £4,486 − £1,794.40 = <strong>£28,719.60 a year</strong>, about £2,393 a month.</li></ul>
<h2>Worked example: £60,000 salary</h2>
<ul><li>Income Tax: £37,700 × 20% = £7,540, plus (£60,000 − £50,270) × 40% = £3,892, so <strong>£11,432</strong> in total.</li>
<li>National Insurance: £37,700 × 8% = £3,016, plus £9,730 × 2% = £194.60, so <strong>£3,210.60</strong>.</li>
<li>Take-home pay: <strong>£45,357.40 a year</strong>, about £3,780 a month.</li></ul>
{cta("take-home-pay-calculator", "Add your pension, student loan, tax code and region for your exact figure.")}
<h2>What else changes your take-home pay?</h2>
<ul><li><strong>Pension contributions:</strong> through salary sacrifice they reduce both tax and NI. See the <a href="/salary-sacrifice-calculator/">salary sacrifice calculator</a>.</li>
<li><strong>Student loans:</strong> you repay a percentage of earnings above your plan's threshold. Check yours with the <a href="/student-loan-repayment-calculator/">student loan repayment calculator</a>.</li>
<li><strong>Your tax code:</strong> 1257L is standard. A different code (for example, for company benefits or a second job) changes how much tax is taken.</li>
<li><strong>Earning between £100,000 and £125,140:</strong> the allowance taper creates an effective 60% tax rate. The <a href="/100k-tax-trap-calculator/">£100k tax trap calculator</a> shows how pension contributions can help.</li></ul>
<p>Want a quick look-up? See <a href="/salary-after-tax/35000/">£35,000 after tax</a> and other salaries, or work out your <a href="/monthly-salary-after-tax/">monthly take-home pay</a>.</p>
<p class="note">General information, not tax advice. Rates from GOV.UK for 2026/27.</p>""",
     [("How much tax do I pay on £30,000?", "In 2026/27, Income Tax is £3,486 and National Insurance £1,394.40, leaving £25,119.60 a year (England, Wales and NI, no pension or student loan)."),
      ("What is the tax-free Personal Allowance for 2026/27?", "£12,570, reduced by £1 for every £2 of income over £100,000."),
      ("Do I pay National Insurance on all my salary?", "No. Employees pay 8% on earnings between £12,570 and £50,270, and 2% above that.")]),
]

GUIDE_DATES = {"youtube-to-mp3-your-own-videos": "2026-12-20", "how-to-merge-pdf-files": "2026-12-25", "how-to-convert-heic-to-jpg": "2026-12-25", "how-to-reduce-image-file-size": "2026-12-25", "how-to-scan-documents-to-pdf-with-your-phone": "2026-12-25", "how-is-take-home-pay-calculated-uk": "2026-12-25"}

for slug, tool, title, desc, h1, body, faqs in GUIDES:
    path = f"/guides/{slug}/"
    ld = {"@context": "https://schema.org", "@type": "Article", "headline": html.unescape(h1), "description": desc,
          "datePublished": GUIDE_DATES.get(slug, GUIDE_DATE), "dateModified": GUIDE_DATES.get(slug, GUIDE_DATE), "mainEntityOfPage": SITE + path,
          "author": {"@type": "Organization", "name": "etoolbox", "url": SITE + "/"},
          "publisher": {"@type": "Organization", "name": "etoolbox", "logo": {"@type": "ImageObject", "url": SITE + "/assets/og.png"}}}
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
        {"@type": "ListItem", "position": 2, "name": "Guides", "item": SITE + "/guides/"},
        {"@type": "ListItem", "position": 3, "name": html.unescape(h1), "item": SITE + path}]}
    others = "".join(f'<li><a href="/guides/{g[0]}/">{g[4]}</a></li>' for g in GUIDES if g[0] != slug)
    _names = dict((t[0], t[2]) for c in CATS for t in c[3])
    _used = []
    for _m in re.finditer(r'href="/([a-z0-9-]+)/"', body):
        if _m.group(1) in _names and _m.group(1) not in _used:
            _used.append(_m.group(1))
    tools_box = ('<section class="guide-tools"><h2>Tools in this guide</h2><div class="pops">' + "".join(f'<a class="pop" href="/{t}/">{_names[t]}</a>' for t in _used[:10]) + "</div></section>") if _used else ""
    write(path, head(title, desc, path, faq_ld(faqs) + f'<script type="application/ld+json">{json.dumps(ld)}</script>\n<script type="application/ld+json">{json.dumps(bc)}</script>\n') + f"""
<div class="wrap guide">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><a href="/guides/">Guides</a><span aria-hidden="true">›</span><span aria-current="page">{h1}</span></nav>
  <article class="prose guide-body">
    <h1>{h1}</h1>
    <p class="guide-meta">Updated {pretty_date(GUIDE_DATES.get(slug, GUIDE_DATE))} · etoolbox guides</p>
    {body}
  </article>
  {share_bar(path, html.unescape(h1))}
  {tools_box}
  {faq_html(faqs)}
  <section class="prose"><h2>More guides</h2><ul>{others}</ul></section>
</div>
""" + foot(()))

_cards = "".join(f'<a class="guide-card" href="/guides/{g[0]}/">{tool_icon(g[1])}<strong>{g[4]}</strong><span>{g[3]}</span></a>' for g in GUIDES)
write("/guides/", head("Guides – PDFs, Images, VAT, Take-Home Pay & Invoices Explained | etoolbox",
      "Plain-English how-to guides: VAT invoices and sums, take-home pay, hourly rates, merging and shrinking PDFs, scanning with your phone, HEIC photos, image sizes and QR codes.", "/guides/") + f"""
<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><span aria-current="page">Guides</span></nav>
  <div class="page-head"><h1>Guides</h1><p>Short, plain-English answers to everyday questions about documents, photos, money and business, each with a free tool to get it done.</p></div>
  <div class="guide-grid">{_cards}</div>
</div>
""" + foot(()))

EXTRA_PATHS = EXTRA_PATHS + ["/guides/"] + [f"/guides/{g[0]}/" for g in GUIDES]
