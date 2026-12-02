# ---------------- Pricing ----------------

pricing_faqs = [
    ("What's the difference between free and Pro QR codes?", "Free (static) codes contain your link directly and can never change. Pro (dynamic) codes point to a short etoolbox link that you control, so you can change the destination at any time and see how many scans it gets."),
    ("What happens to my Pro codes if I cancel?", "We'll give you plenty of notice and a chance to move your links before anything stops. Your free codes are never affected."),
    ("Can I cancel any time?", "Yes. Monthly plans can be cancelled at any time."),
]
pricing = head("Pricing – Free Tools & etoolbox Pro | etoolbox",
               "Free QR codes for everyone. Pro adds editable dynamic QR codes, scan statistics and unbranded table cards for UK small businesses.",
               "/pricing/", faq_ld(pricing_faqs)) + """
<div class="wrap">
  <div class="hero" style="padding-bottom:24px">
    <h1>Simple pricing</h1>
    <p class="lead">Free tools for everyone. Upgrade when you need codes you can edit after printing.</p>
  </div>
  <div class="plans">
    <div class="plan">
      <h3>Free</h3>
      <p class="price">£0 <small>forever</small></p>
      <ul>
        <li>Unlimited static QR codes</li>
        <li>Website, menu, Wi-Fi, contact &amp; WhatsApp</li>
        <li>PNG &amp; SVG downloads</li>
        <li>Printable table cards</li>
        <li>Codes never expire</li>
      </ul>
      <a class="btn secondary" href="/qr-code-generator/">Start free</a>
    </div>
    <div class="plan featured">
      <h3>Pro <span class="badge pro">Early access</span></h3>
      <p class="price"><span data-price="proMonthlyPrice">£5.99</span> <small>/ month</small></p>
      <p class="hint" style="margin:4px 0 0">or <span data-price="proYearlyPrice">£49</span> a year (save over 30%)</p>
      <ul>
        <li>Everything in Free</li>
        <li><strong>Dynamic QR codes:</strong> change the link at any time</li>
        <li>Scan statistics: see what's working</li>
        <li>Up to 25 dynamic codes</li>
        <li>Your logo on invoices &amp; quotes</li>
        <li>Your logo in QR codes</li>
        <li>Table cards without etoolbox branding</li>
        <li>Invoices and quotes without “Powered by etoolbox”, with your own heading (Tax invoice, Receipt…)</li>
      </ul>
      <a class="btn" data-plan="monthly" href="#">Go Pro monthly</a>
      <a class="btn secondary" data-plan="yearly" href="#" style="margin-top:10px">Go Pro yearly</a>
    </div>
  </div>
  <div class="panel" id="pro-box" style="max-width:760px;margin:24px auto 0">
    <h3 style="margin-top:0">🔑 Activate Pro</h3><p id="pro-state" class="muted"></p>
    <div class="row" style="grid-template-columns:1fr auto"><input type="text" id="pro-key2" placeholder="ETB-XXXX-XXXX-XXXX-XXXX" autocomplete="off" aria-label="Pro key"><button type="button" class="btn" id="pro-go">Activate</button></div>
    <p id="pro-msg2" class="muted" role="status"></p>
  </div>
  """ + faq_html(pricing_faqs) + """
</div>
""" + FOOT
write("/pricing/", pricing)

# ---------------- Legal ----------------
ADS_PRIVACY = """<h2>Advertising and cookies</h2>
<p>To keep the tools free, some pages show adverts from <strong>Google AdSense</strong>. Pro members don't see adverts.</p>
<ul>
<li>Google and its partners use cookies and similar technology to show adverts, measure them and limit how often you see the same one. With your consent, they may also use your visits to this and other websites to show adverts based on your interests.</li>
<li>If you're in the UK, the EEA or Switzerland, a consent message from Google (a certified consent platform) asks for your choice before any advertising cookies are set. You can change your choice at any time with <button type="button" class="linkish" data-cookie-settings>Cookie settings</button>, also in the footer of every page.</li>
<li>If you decline, you may still see adverts, but they won't be personalised.</li>
<li>Adverts never receive the files or text you use in our tools: those stay in your browser.</li>
<li>Learn more in <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses information from sites that use its services</a>, and manage personalised adverts at <a href="https://adssettings.google.com/" rel="noopener">Google My Ad Center</a>.</li>
</ul>
"""


privacy = head("Privacy Policy | etoolbox", "How etoolbox handles your data.", "/privacy/") + f"""
<div class="wrap prose" style="padding-top:36px">
<h1>Privacy policy</h1>
<p><em>Last updated: {"29 November" if ADSENSE_CLIENT else "2 November"} {YEAR}</em></p>
<h2>The short version</h2>
<p>The free tools on etoolbox.co.uk run entirely in your web browser. What you type into them, including Wi-Fi passwords and contact details, is not sent to us or stored by us.</p>
<h2>What we collect</h2>
<ul>
<li><strong>Emails you send us:</strong> if you contact us or join early access, we keep your email so we can reply. We never sell it.</li>
<li><strong>Basic visit statistics:</strong> we may use privacy-friendly analytics (such as Cloudflare Web Analytics) that count page views without cookies or tracking you across sites.</li>
<li><strong>Usage counts and feedback:</strong> we count page visits and tool uses (just a number per tool, with no cookies or personal data). If you send feedback, we store your 👍/👎, your optional comment and a scrambled, daily-changing code used only to stop spam. It can't identify you.</li>
<li><strong>Uploaded logos:</strong> if you upload a logo to the email signature generator, we store that image so it can appear in your emails. Email hello@etoolbox.co.uk to have it removed.</li>
<li><strong>Payments:</strong> if you buy Pro, payment is handled by our payment provider (Stripe). We don't see or store your card details.</li>
</ul>
{ADS_PRIVACY if ADSENSE_CLIENT else ""}<h2>Your rights</h2>
<p>Under UK GDPR you can ask to see, correct or delete the personal data we hold about you. Email <a data-contact href="#"></a>.</p>
</div>
""" + FOOT
write("/privacy/", privacy)

terms = head("Terms of Use | etoolbox", "Terms for using etoolbox.co.uk.", "/terms/") + f"""
<div class="wrap prose" style="padding-top:36px">
<h1>Terms of use</h1>
<p><em>Last updated: {"29 November" if ADSENSE_CLIENT else "2 November"} {YEAR}</em></p>
<ul>
<li>The free tools are provided as they are, at no cost. Always test a QR code with your own phone before printing it.</li>
<li>You're responsible for the content your QR codes link to. Don't use etoolbox for anything illegal, misleading or harmful.</li>
<li>You can use codes and table cards you make here for personal and commercial purposes.</li>
<li>Paid plans renew automatically until you cancel. You can cancel at any time and keep access until the end of the period you've paid for.</li>
<li>Logos you upload to the email signature generator are stored by us and publicly viewable by anyone with the link, so they display in emails. Only upload images you have the right to use. We may remove anything unlawful or unrelated to email signatures.</li>
<li>These terms are governed by the laws of England and Wales.</li>
</ul>
<p>Questions? Email <a data-contact href="#"></a>.</p>
</div>
""" + FOOT
write("/terms/", terms)


# contact
contact = head("Contact etoolbox – Email hello@etoolbox.co.uk", "Get in touch with etoolbox: questions, feedback, tool ideas, Pro and business enquiries. Email hello@etoolbox.co.uk.", "/contact/",
    '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@type": "ContactPage", "url": SITE + "/contact/",
      "mainEntity": {"@type": "Organization", "name": "etoolbox", "url": SITE + "/", "email": "hello@etoolbox.co.uk",
        "contactPoint": {"@type": "ContactPoint", "contactType": "customer support", "email": "hello@etoolbox.co.uk", "areaServed": "GB", "availableLanguage": "English"}}}) + "</script>\n") + f"""
<div class="wrap">
  <div class="page-head"><h1>Contact us</h1><p>We're a small UK business and read every email. We aim to reply within 3–5 working days.</p></div>
  <div class="contact-card panel">
    <span class="ti c-docs">{svg("mail")}</span>
    <div><h2>Email</h2><p class="contact-mail"><a href="mailto:hello@etoolbox.co.uk">hello@etoolbox.co.uk</a></p>
    <a class="btn" href="mailto:hello@etoolbox.co.uk?subject=etoolbox%20enquiry">Send us an email</a></div>
  </div>
  <section class="prose">
    <h2>What can we help with?</h2>
    <ul>
      <li><strong>A tool isn't working:</strong> tell us which tool, your browser (e.g. Chrome on Windows) and what happened. A screenshot helps. Please don't send confidential files.</li>
      <li><strong>Ideas for new tools:</strong> we build what people ask for.</li>
      <li><strong>etoolbox Pro:</strong> licence keys, invoices and account questions. See <a href="/pricing/">pricing</a>.</li>
      <li><strong>Business and partnerships:</strong> custom tools, embedding a calculator on your website, or bulk licences.</li>
      <li><strong>Privacy requests:</strong> for example, removing a logo you uploaded to the email signature generator. See our <a href="/privacy/">privacy policy</a>.</li>
    </ul>
    <p>You can also use the <strong>"Was this tool helpful?"</strong> box at the bottom of every tool to send quick feedback.</p>
  </section>
</div>
""" + FOOT
write("/contact/", contact)

# 404
with open(os.path.join(OUT, "404.html"), "w") as f:
    f.write(head("Page not found | etoolbox", "Page not found.", "/404") + """
<div class="wrap hero"><h1>Page not found</h1><p class="lead">That page doesn't exist, but the free tools do.</p>
<a class="btn" href="/">Go to the homepage</a></div>
""" + FOOT)

# sitemap + robots
import datetime
TODAY = datetime.date.today().isoformat()
if ADSENSE_CLIENT:  # ads.txt authorises Google to sell ad space on this site
    with open(os.path.join(OUT, "ads.txt"), "w") as f:
        f.write(f"google.com, {ADSENSE_CLIENT.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n")
elif os.path.exists(os.path.join(OUT, "ads.txt")):
    os.remove(os.path.join(OUT, "ads.txt"))

paths = ["/", "/pricing/"] + [f"/{t[0]}/" for t in TOOLS] + ["/contact/", "/privacy/", "/terms/"] + EXTRA_PATHS
with open(os.path.join(OUT, "sitemap.xml"), "w") as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n')
    for p in paths:
        alts = alternates(p)  # language versions, so Google pairs English, Spanish and Arabic pages
        links = "".join(f'<xhtml:link rel="alternate" hreflang="{"en-GB" if c == "en" else c}" href="{SITE}{q}"/>' for c, q in alts.items()) + f'<xhtml:link rel="alternate" hreflang="x-default" href="{SITE}{alts["en"]}"/>' if alts else ""
        f.write(f"  <url><loc>{SITE}{p}</loc><lastmod>{TODAY}</lastmod>{links}</url>\n")
    f.write("</urlset>\n")
with open(os.path.join(OUT, "robots.txt"), "w") as f:
    f.write(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
print("built", len(paths), "pages")
