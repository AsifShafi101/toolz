import re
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
      <a class="btn paypal-btn" data-paypal href="#" hidden style="margin-top:10px" rel="noopener">Pay with PayPal</a>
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

# Real <lastmod> per page: fingerprint each page's own content (h1 + <main>, without the
# "more tools" card grids, header or footer) and keep the date it last changed in lastmod.json.
import hashlib, json as _json
LASTMOD_FILE = os.path.join(OUT, "_build", "lastmod.json")
def page_fingerprint(path):
    fp = os.path.join(OUT, path.strip("/"), "index.html") if path != "/" else os.path.join(OUT, "index.html")
    try:
        s = open(fp, encoding="utf-8").read()
    except FileNotFoundError:
        return None
    m = re.search(r"<main.*?</main>", s, re.S)
    body = m.group(0) if m else s
    body = re.sub(r"<section>(?:(?!</section>).)*?<div class=\"grid\">.*?</section>", "", body, flags=re.S)
    body = re.sub(r"\?v=[0-9a-f]+", "", body)
    body = re.sub(r'<section class="prose links">.*?</section>', "", body, flags=re.S)  # link lists aren't content changes
    body = re.sub(r"\s+", " ", body)
    return hashlib.sha1(body.encode("utf-8")).hexdigest()[:16]
try:
    LASTMOD = _json.load(open(LASTMOD_FILE))
except FileNotFoundError:
    LASTMOD = {}
def lastmod(path):
    h = page_fingerprint(path)
    rec = LASTMOD.get(path)
    if not rec or (h and rec.get("h") != h):
        LASTMOD[path] = rec = {"h": h, "d": TODAY}
    return rec["d"]

paths = ["/", "/pricing/"] + [f"/{t[0]}/" for t in TOOLS] + ["/about/", "/contact/", "/privacy/", "/terms/"] + EXTRA_PATHS
with open(os.path.join(OUT, "sitemap.xml"), "w") as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n')
    for p in paths:
        alts = alternates(p)  # language versions, so Google pairs English, Spanish and Arabic pages
        links = "".join(f'<xhtml:link rel="alternate" hreflang="{"en-GB" if c == "en" else c}" href="{SITE}{q}"/>' for c, q in alts.items()) + f'<xhtml:link rel="alternate" hreflang="x-default" href="{SITE}{alts["en"]}"/>' if alts else ""
        f.write(f"  <url><loc>{SITE}{p}</loc><lastmod>{lastmod(p)}</lastmod>{links}</url>\n")
    f.write("</urlset>\n")
with open(LASTMOD_FILE, "w") as f:
    _json.dump({k: LASTMOD[k] for k in sorted(LASTMOD) if k in set(paths)}, f, indent=0, sort_keys=True)
with open(os.path.join(OUT, "robots.txt"), "w") as f:
    f.write(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
print("built", len(paths), "pages")


# ---------------- _redirects: retired programmatic pages → nearest page (301) ----------------
import shutil as _sh
_redir = ["# Generated by _build/rest_pages.py"]
for _n in VAT_REMOVED:
    _redir.append(f"/vat-calculator/{_n}/ /vat-table/ 301")
    _p = os.path.join(OUT, "vat-calculator", str(_n))
    if os.path.isdir(_p): _sh.rmtree(_p)
for _h in HOURLY_REMOVED:
    _near = min(HOURLY, key=lambda k: (abs(k - _h), k))
    _redir.append(f"{hr_slug(_h)} {hr_slug(_near)} 301")
    _p = os.path.join(OUT, hr_slug(_h).strip("/"))
    if os.path.isdir(_p): _sh.rmtree(_p)
with open(os.path.join(OUT, "_redirects"), "w") as f:
    f.write("\n".join(_redir) + "\n")


# ---------------- About ----------------

about = head("About etoolbox – Free, Private Online Tools Made in the UK", "Who runs etoolbox, how the tools work in your browser without uploading your files, where our figures come from and how we keep them up to date.", "/about/",
    '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@type": "AboutPage", "url": SITE + "/about/",
      "mainEntity": {"@type": "Organization", "name": "etoolbox", "url": SITE + "/", "email": "hello@etoolbox.co.uk", "logo": SITE + "/favicon.svg", "areaServed": ["GB", "ES", "SA", "AE", "EG", "MX"]}}) + "</script>\n") + f"""
<div class="wrap">
  <div class="page-head"><h1>About etoolbox</h1><p>etoolbox is a small, independent UK website with free tools for everyday jobs: PDFs, images, money and tax, text, QR codes and more.</p></div>
  <section class="prose">
    <h2>Why we built it</h2>
    <p>Most online tool sites make you upload your files to their servers, sign up, or wait through adverts before you can download anything. We wanted the opposite: tools that open instantly, do one job well, and keep your files on your own device.</p>
    <h2>How the tools work</h2>
    <ul><li><strong>In your browser:</strong> almost every tool runs on your device. PDFs, photos, documents and the numbers you type are processed locally and never uploaded.</li>
    <li><strong>The exceptions:</strong> a few tools need the internet to do their job, such as the website screenshot, DNS checker and currency rates. Each one says so on its page.</li>
    <li><strong>No account needed:</strong> every tool is free to use. An optional <a href="/pricing/">Pro plan</a> adds extras such as your logo on invoices and dynamic QR codes.</li></ul>
    <h2>Where our figures come from</h2>
    <p>The UK money tools use official rates and thresholds from GOV.UK and HMRC for the current tax year (2026/27), and each calculator page says which year it uses. The Spanish IVA rates come from the Agencia Tributaria, and Mexican IVA from the SAT. Currency rates come from the European Central Bank. When rates change, for example each April, we update the tools and their explanations.</p>
    <p>Calculators are a guide, not financial, legal or tax advice. For decisions that matter, check with the organisation concerned or a qualified adviser.</p>
    <h2>Languages</h2>
    <p>The most-used tools are also available in <a href="/es/">Spanish</a> and <a href="/ar/">Arabic</a>, with local formats such as decimal commas, right-to-left layout and Arabic numerals.</p>
    <h2>How we check our tools</h2>
    <p>Our tools have automated tests that run in a real browser before changes go live, and the calculators are checked against worked examples. If you spot a mistake, please tell us. Use the "Was this tool helpful?" box at the bottom of any tool or email <a href="mailto:hello@etoolbox.co.uk">hello@etoolbox.co.uk</a>, and we'll fix it.</p>
    <h2>Advertising</h2>
    <p>etoolbox is kept free by adverts from Google. Pages where you work with private files, such as the background remover and passport photo maker, have no adverts at all. You can change your cookie choices at any time from the footer. See our <a href="/privacy/">privacy policy</a>.</p>
    <h2>Contact</h2>
    <p>Questions, ideas for new tools or business enquiries: <a href="/contact/">contact us</a>.</p>
  </section>
</div>
""" + FOOT
write("/about/", about)

# ---------- /admin/: private settings + dashboard (no index, no ads, not in the sitemap) ----------
ADMIN_CSS = """
body.adm { background: var(--bg); } .adm-wrap { max-width: 1040px; margin: 0 auto; padding: 28px 20px 60px; }
.adm-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 22px; }
.adm-top .logo { font-size: 1.15rem; } .adm-top .logo small { font-weight: 600; color: var(--ink-soft); margin-left: 6px; }
.adm-login { max-width: 420px; margin: 8vh auto 0; }
.adm-tabs { display: flex; gap: 6px; margin-bottom: 18px; } .adm-tabs button { border: 1px solid var(--line); background: var(--card); color: var(--ink); border-radius: 999px; padding: 8px 16px; font: inherit; font-weight: 700; cursor: pointer; }
.adm-tabs button[aria-selected="true"] { background: var(--ink); color: var(--card); border-color: var(--ink); }
.adm-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; margin-bottom: 14px; }
.adm-card, .adm-panel, .adm-group { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 18px; box-shadow: var(--shadow); }
.adm-card span { color: var(--ink-soft); font-size: .85rem; font-weight: 600; } .adm-card strong { display: block; font-size: 1.9rem; letter-spacing: -.03em; margin: 4px 0; } .adm-card small { color: var(--ink-soft); }
.adm-panel { margin-bottom: 14px; } .adm-panel h2 { font-size: 1rem; margin: 0 0 12px; }
.adm-chart { display: flex; align-items: flex-end; gap: 6px; height: 160px; padding-bottom: 18px; }
.adm-bar { flex: 1; height: 100%; position: relative; display: flex; align-items: flex-end; justify-content: center; gap: 2px; }
.adm-bar i { display: block; width: 42%; border-radius: 4px 4px 0 0; min-height: 2px; } .adm-bar span { position: absolute; bottom: -18px; font-size: .7rem; color: var(--ink-soft); }
.v { background: #c9d1e3; } .u { background: var(--brand); } .adm-key { font-size: .82rem; margin: 10px 0 0; } .adm-key i { display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin: 0 4px 0 10px; vertical-align: -1px; }
.adm-two { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; } @media (max-width: 760px) { .adm-two { grid-template-columns: 1fr; } }
.adm-table { width: 100%; border-collapse: collapse; font-size: .9rem; } .adm-table td { padding: 7px 0; border-bottom: 1px solid var(--line); } .adm-table td:last-child { text-align: right; font-weight: 700; }
.adm-comments { list-style: none; padding: 0; margin: 0; font-size: .9rem; } .adm-comments li { padding: 8px 0; border-bottom: 1px solid var(--line); } .adm-comments li > span { display: block; margin-bottom: 2px; }
.adm-group { margin: 0 0 14px; } .adm-group legend { font-weight: 800; padding: 0 6px; }
.adm-field { display: block; margin: 10px 0 14px; } .adm-field span { display: block; font-weight: 700; margin-bottom: 6px; } .adm-field small { display: block; color: var(--ink-soft); margin-top: 5px; }
.adm-field input.bad { border-color: #d64545; box-shadow: 0 0 0 3px rgba(214,69,69,.15); }
.adm-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16px; } @media (max-width: 700px) { .adm-grid { grid-template-columns: 1fr; } }
.adm-steps { margin: 0; padding-left: 20px; } .adm-steps li { margin: 0 0 6px; }
.adm-newkey { margin-top: 16px; padding: 16px; border-radius: 14px; background: color-mix(in srgb, var(--accent) 8%, var(--card)); border: 1px solid color-mix(in srgb, var(--accent) 30%, var(--line)); }
.adm-newkey code { display: block; font-size: 1.35rem; font-weight: 800; letter-spacing: .06em; margin: 6px 0 12px; }
.adm-newkey textarea { width: 100%; min-height: 150px; font: inherit; font-size: .88rem; margin-top: 10px; }
.adm-table .rev td { opacity: .5; text-decoration: line-through; } .adm-table .rev td:last-child { text-decoration: none; opacity: 1; }
.adm-table th { text-align: left; font-size: .8rem; color: var(--ink-soft); padding: 6px 8px 6px 0; } .adm-table td { padding-right: 8px; vertical-align: top; } .adm-table td:last-child { white-space: nowrap; }
.adm-mini { border: 1px solid var(--line); background: var(--card); color: var(--ink); border-radius: 8px; padding: 4px 10px; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; }
.adm-save { position: sticky; bottom: 0; background: color-mix(in srgb, var(--bg) 92%, transparent); padding: 12px 0; display: flex; gap: 14px; align-items: center; backdrop-filter: blur(6px); }
"""
admin_html = f"""<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Admin · etoolbox</title><meta name="robots" content="noindex, nofollow"><meta name="referrer" content="no-referrer">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="{ver('style.css')}"><style>{ADMIN_CSS}</style></head>
<body class="adm"><div class="adm-wrap">
<div class="adm-top"><a class="logo" href="/">{LOGO}<span>e<b>tool</b>box</span><small>admin</small></a><button type="button" class="btn secondary" id="adm-logout" style="display:none">Sign out</button></div>
<section id="adm-login" class="adm-login panel">
  <h1 style="font-size:1.4rem;margin:0 0 6px">Sign in</h1><p class="muted" style="margin:0 0 16px">Enter the admin key you saved in Cloudflare as <code>ADMIN_TOKEN</code>. It stays in this tab only.</p>
  <form id="adm-login-form"><label for="adm-key" style="font-weight:700">Admin key</label>
  <input type="password" id="adm-key" autocomplete="current-password" style="margin:6px 0 14px">
  <button class="btn" type="submit" style="width:100%">Sign in</button><p id="adm-login-msg" class="warn" role="status" style="margin:10px 0 0"></p></form>
</section>
<div id="adm-app" hidden>
  <div class="adm-tabs" role="tablist"><button type="button" role="tab" data-adm-tab="dash" aria-selected="true">Dashboard</button><button type="button" role="tab" data-adm-tab="set" aria-selected="false">Payments &amp; settings</button><button type="button" role="tab" data-adm-tab="keys" aria-selected="false">Pro keys</button></div>
  <div id="adm-tab-dash"><div style="display:flex;justify-content:flex-end;margin-bottom:10px"><button type="button" class="btn secondary" id="adm-refresh">Refresh</button></div><div id="adm-dash"></div></div>
  <div id="adm-tab-keys" hidden>
    <section class="adm-panel"><h2>Before you create a key: confirm the payment</h2>
      <ol class="adm-steps"><li>Open the PayPal app or <a href="https://www.paypal.com/myaccount/activities" target="_blank" rel="noopener">paypal.com → Activity</a>. Don't rely on an email alone: fake "payment received" emails exist.</li>
      <li>The payment should show as <b>Completed</b>, for the right amount, with the buyer's email.</li>
      <li>Copy the <b>Transaction ID</b> from the payment details and paste it below, so every key is tied to a real payment.</li></ol></section>
    <form id="adm-key-form" class="adm-panel" novalidate><h2>Create a Pro key</h2>
      <div class="adm-grid"><label class="adm-field"><span>Customer email</span><input type="email" name="email" autocomplete="off" placeholder="customer@example.com"></label>
      <label class="adm-field"><span>Length</span><select name="months"><option value="1">1 month</option><option value="12" selected>12 months</option><option value="3">3 months</option><option value="6">6 months</option><option value="24">24 months</option></select></label>
      <label class="adm-field"><span>PayPal transaction ID</span><input type="text" name="ref" autocomplete="off" maxlength="60" placeholder="e.g. 8AB12345CD678901E"></label>
      <label class="adm-field"><span>Note <small style="display:inline">(optional)</small></span><input type="text" name="note" autocomplete="off" maxlength="120" placeholder="e.g. monthly, paid £5.99"></label></div>
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button class="btn" type="submit">Create key</button><span id="adm-key-msg" class="muted" role="status"></span></div>
      <div id="adm-key-new" hidden></div></form>
    <section class="adm-panel"><h2>All keys</h2><div id="adm-key-list"><p class="muted">Loading…</p></div></section>
  </div>
  <form id="adm-tab-set" hidden novalidate><div id="adm-fields"></div>
    <div class="adm-save"><button class="btn" type="submit">Save changes</button><span id="adm-save-msg" class="muted" role="status"></span></div></form>
</div>
</div>
<script>try{{var t=localStorage.getItem("etb-theme");if(t)document.documentElement.setAttribute("data-theme",t);}}catch(e){{}}</script>
<script src="{ver('admin.js')}"></script>
</body></html>
"""
write("/admin/", admin_html)
