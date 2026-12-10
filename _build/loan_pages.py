# Programmatic "£X loan calculator" pages (/loan-calculator/34000/) and the /loan-repayments/ hub.
# Google already shows the main loan calculator for searches like "£34000 loan calculator" and "34000 loan over 5 years".

_LOAN_UI_FIELDS = """
<label for="amount">Amount to borrow (£)</label><input type="text" id="amount" name="amount" inputmode="decimal" value="{amount}">
<label for="apr">APR (%)</label><input type="text" id="apr" name="apr" inputmode="decimal" value="{apr}">
<div class="row"><div><label for="term">Term</label><input type="text" id="term" name="term" inputmode="decimal" value="5"></div>
<div><label for="termunit">&nbsp;</label><select id="termunit" name="termunit"><option value="years">Years</option><option value="months">Months</option></select></div></div>"""


def loan_page(n):
    path = loan_slug(n)
    N = gbp0(n)
    ex5 = loan_pay(n, LOAN_EX_APR, 5)
    tot5 = ex5 * 60
    title = f"{N} Loan Calculator – Monthly Repayments Over 1 to 10 Years | etoolbox"
    desc = (f"Borrowing {N}? At an example {LOAN_EX_APR}% APR you'd repay {gbp2(ex5)} a month over 5 years, {gbp0(tot5)} in total. "
            f"See repayments at APRs from 4.9% to 29.9% and terms from 1 to 10 years.")
    # Repayment grid
    head_row = "".join(f"<th>{t} yr{'s' if t > 1 else ''}</th>" for t in LOAN_TERMS)
    grid = "".join(f"<tr><th>{a}% APR</th>" + "".join(f"<td>{gbp2(loan_pay(n, a, t))}</td>" for t in LOAN_TERMS) + "</tr>" for a in LOAN_APRS)
    grid = f'<div class="table-scroll"><table class="sal-table loan-grid"><thead><tr><th>Monthly repayment</th>{head_row}</tr></thead><tbody>{grid}</tbody></table></div>'
    cost = "".join(f"<tr><th>{t} year{'s' if t > 1 else ''}</th><td>{gbp2(loan_pay(n, LOAN_EX_APR, t))}</td><td>{gbp0(loan_pay(n, LOAN_EX_APR, t) * t * 12)}</td><td>{gbp0(loan_pay(n, LOAN_EX_APR, t) * t * 12 - n)}</td></tr>" for t in LOAN_TERMS)
    cost = f'<table class="sal-table"><thead><tr><th>Term</th><th>Monthly</th><th>Total repaid</th><th>Total interest</th></tr></thead><tbody>{cost}</tbody></table>'
    stats = "".join(f'<div class="sal-stat{" big" if b else ""}"><span>{l}</span><strong>{v}</strong></div>' for l, v, b in [
        ("Monthly over 5 years", gbp2(ex5), True), ("Total repaid", gbp0(tot5), False), ("Total interest", gbp0(tot5 - n), False),
        ("Monthly over 3 years", gbp2(loan_pay(n, LOAN_EX_APR, 3)), False), ("Monthly over 10 years", gbp2(loan_pay(n, LOAN_EX_APR, 10)), False)])
    big = ("Many UK lenders offer unsecured personal loans up to about £25,000, and a few go higher. For larger amounts, lenders often ask for security such as your home, so check the risks carefully."
           if n > 25000 else "Amounts like this are usually available as unsecured personal loans, if you pass the lender's credit checks.")
    faqs = [
        (f"How much would a {N} loan cost per month?", f"At an example {LOAN_EX_APR}% APR, about {gbp2(loan_pay(n, LOAN_EX_APR, 3))} a month over 3 years, {gbp2(ex5)} over 5 years or {gbp2(loan_pay(n, LOAN_EX_APR, 7))} over 7 years. Your rate depends on your credit history and the lender."),
        (f"How much interest would I pay on {N} over 5 years?", f"About {gbp0(tot5 - n)} at {LOAN_EX_APR}% APR, so you'd repay {gbp0(tot5)} in total. At 14.9% APR the interest would be about {gbp0(loan_pay(n, 14.9, 5) * 60 - n)}."),
        (f"Can I borrow {N}?", big),
        ("Is 6.9% the rate I'll get?", "Not necessarily. It's an example rate. Lenders only have to give the advertised representative APR to 51% of accepted applicants, so check your personal rate with eligibility tools that don't affect your credit score."),
    ]
    crumbs_ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
        {"@type": "ListItem", "position": 2, "name": "Loan calculator", "item": SITE + "/loan-calculator/"},
        {"@type": "ListItem", "position": 3, "name": f"{N} loan", "item": SITE + path}]}
    near = [x for x in (n - 5000, n - 2000, n - 1000, n - 500, n + 500, n + 1000, n + 2000, n + 5000, n + 10000) if x in LOAN_AMOUNTS]
    near_links = "".join(f'<a class="pop" href="{loan_slug(x)}">{gbp0(x)}</a>' for x in near)
    nav = (f'<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span>'
           f'<a href="/loan-calculator/">Loan calculator</a><span aria-hidden="true">›</span><span aria-current="page">{N}</span></nav>')
    page = head(title, desc, path, faq_ld(faqs) + f'<script type="application/ld+json">{json.dumps(crumbs_ld)}</script>\n') + f"""
<div class="wrap">
  {nav}
  <div class="page-head"><div class="ph-row">{tool_icon("loan-calculator")}<h1>{N} loan calculator: monthly repayments</h1></div>
  <p>Borrowing <strong>{N}</strong> at an example <strong>{LOAN_EX_APR}% APR</strong> costs <strong>{gbp2(ex5)} a month over 5 years</strong>,
  or {gbp0(tot5)} in total including {gbp0(tot5 - n)} interest. Change the rate and term below to see your own repayments.</p></div>
  <div class="sal-stats">{stats}</div>
  <p class="note">Example rate only, not an offer. Your APR depends on your credit history and the lender.</p>
  {calc_ui("loan", _LOAN_UI_FIELDS.format(amount=n, apr=LOAN_EX_APR))}
  {share_bar(path, f"{N} loan: {gbp2(ex5)} a month over 5 years at {LOAN_EX_APR}% APR")}
  <section class="prose">
    <h2>{N} loan repayments by APR and term</h2>{grid}
    <h2>Total cost of a {N} loan at {LOAN_EX_APR}% APR</h2>{cost}
    <p>A longer term lowers the monthly repayment but adds interest. Over 10 years instead of 5, you'd pay about
    <strong>{gbp0(loan_pay(n, LOAN_EX_APR, 10) * 120 - tot5)}</strong> more interest on {N} at {LOAN_EX_APR}% APR.</p>
    <h2>Before you borrow</h2><ul><li>Compare lenders' eligibility checkers. They use a soft search that doesn't affect your credit score.</li>
    <li>Check for arrangement fees and early repayment charges. The APR includes compulsory fees.</li>
    <li>Only borrow what you can afford to repay. If you're struggling with debt, MoneyHelper and StepChange offer free advice.</li></ul>
    <p class="note">Repayments use the standard formula with a monthly rate worked out from the APR. Lenders' figures can differ by a few pence. This isn't financial advice.</p>
  </section>
  <section><h2>Other loan amounts</h2><div class="pops sal-near">{near_links}</div>
  <p><a href="/loan-repayments/">See repayments for every amount from £1,000 to £100,000 →</a> · <a href="/mortgage-calculator/">Mortgage calculator →</a></p></section>
  {faq_html(faqs)}
</div>
""" + foot(("calc.js",))
    write(path, page)


for _n in LOAN_AMOUNTS:
    loan_page(_n)

_rows = "".join(
    f'<tr><th><a href="{loan_slug(n)}">{gbp0(n)}</a></th><td>{gbp2(loan_pay(n, LOAN_EX_APR, 3))}</td><td>{gbp2(loan_pay(n, LOAN_EX_APR, 5))}</td><td>{gbp2(loan_pay(n, LOAN_EX_APR, 7))}</td></tr>'
    for n in LOAN_AMOUNTS)
_faqs = [("Which APR is used in the table?", f"An example {LOAN_EX_APR}% APR. Each amount's page shows repayments from 4.9% to 29.9% APR."),
         ("Is this financial advice?", "No. It's a guide to help you compare. Check your personal rate with lenders before you apply.")]
write("/loan-repayments/", head("Loan Repayment Table UK – Monthly Cost of £1,000 to £100,000 Loans | etoolbox",
      f"Monthly repayments for UK loans from £1,000 to £100,000 over 3, 5 and 7 years at an example {LOAN_EX_APR}% APR. Tap an amount for every rate and term.",
      "/loan-repayments/", faq_ld(_faqs)) + f"""
<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><a href="/loan-calculator/">Loan calculator</a><span aria-hidden="true">›</span><span aria-current="page">Loan repayment table</span></nav>
  <div class="page-head"><div class="ph-row">{tool_icon("loan-calculator")}<h1>Loan repayment table: £1,000 to £100,000</h1></div>
  <p>Monthly repayments at an example {LOAN_EX_APR}% APR. Tap an amount to see repayments at other rates and terms.</p></div>
  <p><a class="btn" href="/loan-calculator/">Work out your exact repayments →</a></p>
  <section class="prose"><table class="sal-table"><thead><tr><th>Loan</th><th>3 years</th><th>5 years</th><th>7 years</th></tr></thead><tbody>{_rows}</tbody></table>
  <p class="note">Example rate only, not an offer. This isn't financial advice.</p></section>
  {faq_html(_faqs)}
</div>
""" + foot(()))

EXTRA_PATHS = globals().get("EXTRA_PATHS", []) + ["/loan-repayments/"] + [loan_slug(n) for n in LOAN_AMOUNTS]


# ---------------- "£X plus VAT" pages ----------------
def vat_page(n):
    path = vat_slug(n)
    N = gbp0(n) if n == int(n) else gbp2(n)
    inc, vat = n * 1.2, n * 0.2
    net_in, vat_in = n / 1.2, n - n / 1.2
    title = f"{N} Plus VAT is {gbp2(inc)} – Add or Remove 20% VAT | etoolbox"
    desc = (f"{N} plus 20% VAT is {gbp2(inc)}: the VAT is {gbp2(vat)}. If {N} already includes VAT, the price before VAT is {gbp2(net_in)} "
            f"and the VAT is {gbp2(vat_in)}. Also at the 5% reduced rate.")
    faqs = [(f"What is {N} plus VAT?", f"{gbp2(inc)} at the standard 20% rate. The VAT is {gbp2(vat)}."),
            (f"How much VAT is in {N}?", f"If {N} includes 20% VAT, the VAT is {gbp2(vat_in)} and the price before VAT is {gbp2(net_in)}. Divide by 1.2 to remove VAT, don't take off 20%."),
            (f"What is {N} plus 5% VAT?", f"{gbp2(n * 1.05)}. The 5% reduced rate applies to things like home energy and children's car seats.")]
    stats = "".join(f'<div class="sal-stat{" big" if b else ""}"><span>{l}</span><strong>{v}</strong></div>' for l, v, b in [
        (f"{N} + 20% VAT", gbp2(inc), True), ("VAT added", gbp2(vat), False), (f"{N} without VAT*", gbp2(net_in), False), ("VAT included*", gbp2(vat_in), False), (f"{N} + 5% VAT", gbp2(n * 1.05), False)])
    rates = "".join(f"<tr><th>{r}%</th><td>{gbp2(n * r / 100)}</td><td>{gbp2(n * (1 + r / 100))}</td><td>{gbp2(n - n / (1 + r / 100))}</td><td>{gbp2(n / (1 + r / 100))}</td></tr>" for r in (20, 5, 0))
    rates = f'<table class="sal-table"><thead><tr><th>Rate</th><th>VAT on {N}</th><th>{N} + VAT</th><th>VAT inside {N}</th><th>{N} before VAT</th></tr></thead><tbody>{rates}</tbody></table>'
    crumbs_ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
        {"@type": "ListItem", "position": 2, "name": "VAT calculator", "item": SITE + "/vat-calculator/"},
        {"@type": "ListItem", "position": 3, "name": f"{N} plus VAT", "item": SITE + path}]}
    i = VAT_AMOUNTS.index(n)
    near = VAT_AMOUNTS[max(0, i - 4):i] + VAT_AMOUNTS[i + 1:i + 5]
    near_links = "".join(f'<a class="pop" href="{vat_slug(x)}">{gbp0(x)}</a>' for x in near)
    fields = f"""
<label>What do you want to do?</label>
{seg("mode", [("add", "Add VAT"), ("remove", "Remove VAT")], "add")}
<label for="amount">Amount (£)</label>
<input type="text" id="amount" name="amount" inputmode="decimal" value="{n}">
<label>VAT rate</label>
{seg("rate", [("20", "20% standard"), ("5", "5% reduced"), ("0", "0% zero"), ("custom", "Other")], "20")}
<div data-show-when="rate=custom"><label for="custom">Custom rate (%)</label><input type="text" id="custom" name="custom" inputmode="decimal" placeholder="e.g. 12.5"></div>"""
    page = head(title, desc, path, faq_ld(faqs) + f'<script type="application/ld+json">{json.dumps(crumbs_ld)}</script>\n') + f"""
<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><a href="/vat-calculator/">VAT calculator</a><span aria-hidden="true">›</span><span aria-current="page">{N} plus VAT</span></nav>
  <div class="page-head"><div class="ph-row">{tool_icon("vat-calculator")}<h1>{N} plus VAT is {gbp2(inc)}</h1></div>
  <p>Adding 20% VAT to <strong>{N}</strong> gives <strong>{gbp2(inc)}</strong>, so the VAT is <strong>{gbp2(vat)}</strong>.
  If {N} is a price that already includes VAT, the amount before VAT is <strong>{gbp2(net_in)}</strong> and the VAT is {gbp2(vat_in)}.</p></div>
  <div class="sal-stats">{stats}</div>
  <p class="note">*If {N} already includes 20% VAT.</p>
  {calc_ui("vat", fields)}
  <section class="prose">
    <h2>{N} with VAT at each UK rate</h2>{rates}
    <h2>How it's worked out</h2><ul><li><strong>Add VAT:</strong> {N} × 1.2 = {gbp2(inc)}.</li>
    <li><strong>Remove VAT:</strong> {N} ÷ 1.2 = {gbp2(net_in)}. Taking 20% off ({gbp2(n * 0.8)}) would be wrong, because the VAT was 20% of the smaller, pre-VAT price.</li></ul>
    <p>Writing an invoice? The <a href="/invoice-generator/">free invoice generator</a> adds VAT for you, and <a href="/guides/how-to-calculate-vat/">our VAT guide</a> explains the rules.</p>
  </section>
  <section><h2>Other amounts plus VAT</h2><div class="pops sal-near">{near_links}</div>
  <p><a href="/vat-table/">See every amount plus VAT →</a></p></section>
  {faq_html(faqs)}
</div>
""" + foot(("calc.js",))
    write(path, page)


for _n in VAT_AMOUNTS:
    vat_page(_n)

_rows = "".join(f'<tr><th><a href="{vat_slug(n)}">{gbp0(n)}</a></th><td>{gbp2(n * .2)}</td><td>{gbp2(n * 1.2)}</td><td>{gbp2(n / 1.2)}</td></tr>' for n in VAT_AMOUNTS)
_faqs = [("What's the UK VAT rate?", "The standard rate is 20%. Some goods and services are 5% (reduced) or 0% (zero-rated).")]
write("/vat-table/", head("VAT Table UK – Common Amounts Plus 20% VAT, £50 to £100,000 | etoolbox",
      "Ready-reckoner VAT table: what common amounts from £50 to £100,000 come to with 20% VAT added, and what they are before VAT.",
      "/vat-table/", faq_ld(_faqs)) + f"""
<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><a href="/vat-calculator/">VAT calculator</a><span aria-hidden="true">›</span><span aria-current="page">VAT table</span></nav>
  <div class="page-head"><div class="ph-row">{tool_icon("vat-calculator")}<h1>VAT table: amounts plus 20% VAT</h1></div>
  <p>Common amounts with 20% VAT added, and the price before VAT if the amount already includes it. Tap an amount for the 5% rate and the working.</p></div>
  <p><a class="btn" href="/vat-calculator/">Use the VAT calculator →</a></p>
  <section class="prose"><table class="sal-table"><thead><tr><th>Amount</th><th>20% VAT</th><th>Plus VAT</th><th>Before VAT (if VAT included)</th></tr></thead><tbody>{_rows}</tbody></table></section>
  {faq_html(_faqs)}
</div>
""" + foot(()))

EXTRA_PATHS = EXTRA_PATHS + ["/vat-table/"] + [vat_slug(n) for n in VAT_AMOUNTS]


# ---------------- "£X mortgage" pages ----------------
def mort_page(n):
    path = mort_slug(n)
    N, K = gbp0(n), f"£{n // 1000}k"
    ex = mort_pay(n, MORT_EX_RATE, 25)
    io = n * MORT_EX_RATE / 100 / 12
    title = f"{N} Mortgage – Monthly Repayments Over 10 to 35 Years | etoolbox"
    desc = (f"A {N} mortgage at an example {MORT_EX_RATE}% costs {gbp2(ex)} a month over 25 years ({gbp2(io)} interest-only). "
            f"See repayments at 3.5% to 6% over 10 to 35 years, and the income lenders usually look for.")
    head_row = "".join(f"<th>{t} yrs</th>" for t in MORT_TERMS)
    grid = "".join(f"<tr><th>{a:g}%</th>" + "".join(f"<td>{gbp0(mort_pay(n, a, t))}</td>" for t in MORT_TERMS) + "</tr>" for a in MORT_RATES)
    grid = f'<div class="table-scroll"><table class="sal-table loan-grid"><thead><tr><th>Monthly repayment</th>{head_row}</tr></thead><tbody>{grid}</tbody></table></div>'
    cost = "".join(f"<tr><th>{t} years</th><td>{gbp2(mort_pay(n, MORT_EX_RATE, t))}</td><td>{gbp0(mort_pay(n, MORT_EX_RATE, t) * t * 12 - n)}</td></tr>" for t in MORT_TERMS)
    cost = f'<table class="sal-table"><thead><tr><th>Term</th><th>Monthly</th><th>Total interest</th></tr></thead><tbody>{cost}</tbody></table>'
    stats = "".join(f'<div class="sal-stat{" big" if b else ""}"><span>{l}</span><strong>{v}</strong></div>' for l, v, b in [
        ("Monthly over 25 years", gbp2(ex), True), ("Interest-only monthly", gbp2(io), False), ("Over 30 years", gbp2(mort_pay(n, MORT_EX_RATE, 30)), False),
        ("Over 35 years", gbp2(mort_pay(n, MORT_EX_RATE, 35)), False), ("Total interest (25 yrs)", gbp0(ex * 300 - n), False)])
    inc45 = n / 4.5
    faqs = [(f"How much is a {N} mortgage a month?", f"About {gbp2(ex)} a month over 25 years at an example {MORT_EX_RATE}% rate, or {gbp2(mort_pay(n, MORT_EX_RATE, 30))} over 30 years. On interest only it's {gbp2(io)} a month, but you still owe the full {N} at the end."),
            (f"What salary do I need for a {N} mortgage?", f"Many UK lenders lend up to about 4 to 4.5 times income, so a {N} mortgage usually needs a household income of roughly {gbp0(n / 4.5)} to {gbp0(n / 4)}. Some lend more to higher earners or certain professions, after an affordability check."),
            (f"How much does 1% on the rate change a {N} mortgage?", f"Over 25 years, going from 4.5% to 5.5% adds about {gbp2(mort_pay(n, 5.5, 25) - ex)} a month."),
            ("Is 4.5% the rate I'll get?", "Not necessarily. It's an example. Your rate depends on the deal, your deposit (loan-to-value) and your circumstances. A mortgage adviser or broker can compare deals for you.")]
    crumbs_ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
        {"@type": "ListItem", "position": 2, "name": "Mortgage calculator", "item": SITE + "/mortgage-calculator/"},
        {"@type": "ListItem", "position": 3, "name": f"{N} mortgage", "item": SITE + path}]}
    i = MORT_AMOUNTS.index(n)
    near = MORT_AMOUNTS[max(0, i - 4):i] + MORT_AMOUNTS[i + 1:i + 5]
    near_links = "".join(f'<a class="pop" href="{mort_slug(x)}">£{x // 1000}k</a>' for x in near)
    page = head(title, desc, path, faq_ld(faqs) + f'<script type="application/ld+json">{json.dumps(crumbs_ld)}</script>\n') + f"""
<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><a href="/mortgage-calculator/">Mortgage calculator</a><span aria-hidden="true">›</span><span aria-current="page">{N} mortgage</span></nav>
  <div class="page-head"><div class="ph-row">{tool_icon("mortgage-calculator")}<h1>{N} mortgage: monthly repayments</h1></div>
  <p>A <strong>{N}</strong> repayment mortgage at an example <strong>{MORT_EX_RATE}%</strong> rate costs <strong>{gbp2(ex)} a month over 25 years</strong>.
  On interest only it would be {gbp2(io)} a month. Lenders usually look for a household income of about <strong>{gbp0(inc45)}</strong> or more for a {K} mortgage.</p></div>
  <div class="sal-stats">{stats}</div>
  <p class="note">Example rate only, not an offer. Assumes the same rate for the whole term.</p>
  <p><a class="btn" href="/mortgage-calculator/?price={n}&amp;deposit=0&amp;rate={MORT_EX_RATE}&amp;years=25">Add your deposit and rate in the calculator →</a></p>
  {share_bar(path, f"{N} mortgage: {gbp2(ex)} a month over 25 years at {MORT_EX_RATE}%")}
  <section class="prose">
    <h2>{N} mortgage repayments by rate and term</h2>{grid}
    <h2>Total interest at {MORT_EX_RATE}%</h2>{cost}
    <h2>Good to know</h2><ul><li>Most UK deals are fixed for 2 to 5 years. After that you move to the lender's standard variable rate unless you remortgage.</li>
    <li>A bigger deposit (lower loan-to-value) usually gets a better rate. 60%, 75%, 85% and 90% are common cut-offs.</li>
    <li>Repayments don't include fees, insurance or Stamp Duty. Use the <a href="/stamp-duty-calculator/">Stamp Duty calculator</a> for that.</li></ul>
    <p class="note">Your home may be repossessed if you don't keep up repayments on your mortgage. This is a guide, not financial advice.</p>
  </section>
  <section><h2>Other mortgage sizes</h2><div class="pops sal-near">{near_links}</div>
  <p><a href="/mortgage-repayments/">See repayments for every amount from £25k to £1m →</a> · <a href="/salary-after-tax/">Salary after tax →</a></p></section>
  {faq_html(faqs)}
</div>
""" + foot(())
    write(path, page)


for _n in MORT_AMOUNTS:
    mort_page(_n)

_rows = "".join(f'<tr><th><a href="{mort_slug(n)}">{gbp0(n)}</a></th><td>{gbp2(mort_pay(n, MORT_EX_RATE, 25))}</td><td>{gbp2(mort_pay(n, MORT_EX_RATE, 30))}</td><td>{gbp2(n * MORT_EX_RATE / 1200)}</td></tr>' for n in MORT_AMOUNTS)
_faqs = [("Which rate is used?", f"An example {MORT_EX_RATE}%. Each amount's page shows 3.5% to 6% over 10 to 35 years.")]
write("/mortgage-repayments/", head("Mortgage Repayment Table UK – £25k to £1m Monthly Repayments | etoolbox",
      f"Monthly repayments for UK mortgages from £25,000 to £1,000,000 over 25 and 30 years at an example {MORT_EX_RATE}% rate, plus interest-only.",
      "/mortgage-repayments/", faq_ld(_faqs)) + f"""
<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><a href="/mortgage-calculator/">Mortgage calculator</a><span aria-hidden="true">›</span><span aria-current="page">Mortgage repayment table</span></nav>
  <div class="page-head"><div class="ph-row">{tool_icon("mortgage-calculator")}<h1>Mortgage repayment table: £25k to £1m</h1></div>
  <p>Monthly repayments at an example {MORT_EX_RATE}% rate. Tap an amount for other rates and terms.</p></div>
  <p><a class="btn" href="/mortgage-calculator/">Use the mortgage calculator →</a></p>
  <section class="prose"><table class="sal-table"><thead><tr><th>Mortgage</th><th>25 years</th><th>30 years</th><th>Interest only</th></tr></thead><tbody>{_rows}</tbody></table>
  <p class="note">Example rate only, not an offer. This isn't financial advice.</p></section>
  {faq_html(_faqs)}
</div>
""" + foot(()))

EXTRA_PATHS = EXTRA_PATHS + ["/mortgage-repayments/"] + [mort_slug(n) for n in MORT_AMOUNTS]
