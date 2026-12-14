# ---------------- Trending UK calculators, batch 3 (Dec 2026): redundancy, maternity, paternity, pension tax relief ----------------
_C = ("calc.js",)
MONEY_CALCS.update({"redundancy", "smp", "pensionrelief"})
_REG = seg("region", [("ruk", "England, Wales or NI"), ("scotland", "Scotland")], "ruk")
def _earn(label, ph):
    return f'''<div class="row"><div><label for="earn">{label}</label><input type="text" id="earn" name="earn" inputmode="decimal" placeholder="{ph}"></div>
<div><label for="payper">Per</label><select id="payper" name="payper"><option value="week">Week</option><option value="month">Month</option><option value="year">Year</option></select></div></div>'''

tool_page("redundancy-pay-calculator",
    "Redundancy Pay Calculator UK 2026 – Statutory Redundancy (£751 Cap) | etoolbox",
    "Redundancy pay calculator",
    "Work out your statutory redundancy pay from your age, years of service and weekly pay, using the £751 weekly cap that applies from 6 April 2026.",
    calc_ui("redundancy", """
<div class="row"><div><label for="age">Age on the date you're made redundant</label><input type="text" id="age" name="age" inputmode="numeric" placeholder="e.g. 45"></div>
<div><label for="years">Full years of service</label><input type="text" id="years" name="years" inputmode="numeric" placeholder="e.g. 12"></div></div>
<div class="row"><div><label for="weekly">Pay before tax</label><input type="text" id="weekly" name="weekly" inputmode="decimal" placeholder="e.g. 650"></div>
<div><label for="payper">Per</label><select id="payper" name="payper"><option value="week">Week</option><option value="month">Month</option><option value="year">Year</option></select></div></div>
<label for="nation">Where you work</label><select id="nation" name="nation"><option value="gb">England, Scotland or Wales (£751 cap)</option><option value="ni">Northern Ireland (£783 cap)</option></select>"""),
    """<h2>How statutory redundancy pay works</h2>
<p>If you've worked for your employer for at least <strong>2 years</strong>, you're entitled to:</p>
<ul><li><strong>half a week's pay</strong> for each full year you were under 22</li>
<li><strong>one week's pay</strong> for each full year you were 22 or older, but under 41</li>
<li><strong>one and a half weeks' pay</strong> for each full year you were 41 or older</li></ul>
<p>Only the last <strong>20 years</strong> count, and a week's pay is capped at <strong>£751</strong> (from 6 April 2026; £783 in Northern Ireland). The most you can get is <strong>£22,530</strong>.</p>
<p>Example: aged 45 with 12 years' service on £650 a week: 4 years at 1.5 weeks and 8 years at 1 week = 14 weeks × £650 = <strong>£9,100</strong>.</p>
<p>The first £30,000 of redundancy pay is usually tax-free. Your contract may give you more than the legal minimum (enhanced redundancy pay).</p>
<p>Planning the next step? Check your new job with the <a href="/take-home-pay-calculator/">take-home pay calculator</a>, or the <a href="/self-employed-tax-calculator/">self-employed tax calculator</a> if you're going it alone.</p>""",
    [("Do I get redundancy pay with less than 2 years' service?", "Not statutory redundancy pay. You still get notice pay and any holiday you've built up, and your contract may offer more."),
     ("Is redundancy pay taxed?", "Statutory and enhanced redundancy pay together are tax-free up to £30,000. Notice pay, holiday pay and bonuses are taxed as normal."),
     ("What counts as a week's pay?", "Usually your normal weekly pay before tax. If your hours or pay vary, it's the average over the 12 weeks before notice was given.")],
    _C)

tool_page("maternity-pay-calculator",
    "Maternity Pay Calculator UK 2026/27 – Statutory Maternity Pay (SMP) | etoolbox",
    "Maternity pay calculator",
    "Work out your Statutory Maternity Pay for 2026/27: 90% of your earnings for 6 weeks, then £194.32 a week (or 90% if lower) for 33 weeks.",
    calc_ui("smp", '<input type="hidden" name="kind" value="maternity">' + _earn("Average earnings before tax", "e.g. 2500")),
    """<h2>Statutory Maternity Pay rates 2026/27</h2>
<ul><li><strong>Weeks 1–6:</strong> 90% of your average weekly earnings, with no cap.</li>
<li><strong>Weeks 7–39:</strong> £194.32 a week, or 90% of your average weekly earnings if that's lower.</li>
<li><strong>Weeks 40–52:</strong> unpaid statutory leave (your employer may pay more).</li></ul>
<p>To qualify you must earn at least <strong>£129 a week</strong> on average and have worked for your employer continuously for at least 26 weeks up to the 15th week before your due date. If you don't qualify, you may get <strong>Maternity Allowance</strong> instead.</p>
<p>Your average weekly earnings are worked out over the 8 weeks up to and including the 15th week before the due week, so a pay rise in that period increases your SMP.</p>
<p>Partner taking time off? See the <a href="/paternity-pay-calculator/">paternity pay calculator</a>. Track the big dates with the <a href="/pregnancy-due-date-calculator/">pregnancy due date calculator</a>.</p>""",
    [("Is maternity pay taxed?", "Yes. SMP is paid through payroll, so Income Tax and National Insurance come off as normal."),
     ("When does SMP go up?", "Each April. For 2027/28 the government has proposed £201.11 a week from April 2027."),
     ("Can I get SMP if I'm self-employed?", "No, but you may get Maternity Allowance, which you claim from Jobcentre Plus.")],
    _C)

tool_page("paternity-pay-calculator",
    "Paternity Pay Calculator UK 2026/27 – Statutory Paternity Pay (SPP) | etoolbox",
    "Paternity pay calculator",
    "Work out your Statutory Paternity Pay for 1 or 2 weeks in 2026/27: £194.32 a week, or 90% of your average weekly earnings if that's lower.",
    calc_ui("smp", '<input type="hidden" name="kind" value="paternity">' + _earn("Average earnings before tax", "e.g. 2800") + f"""
<label>Weeks of paternity leave</label>
{seg("weeks", [("2", "2 weeks"), ("1", "1 week")], "2")}"""),
    """<h2>Statutory Paternity Pay 2026/27</h2>
<p>You get <strong>£194.32 a week</strong> or 90% of your average weekly earnings, whichever is lower, for 1 or 2 weeks. You can take the weeks together or separately, within 52 weeks of the birth or adoption.</p>
<p>To qualify you must earn at least <strong>£129 a week</strong> on average and have worked for your employer for at least 26 weeks by the end of the 15th week before the due week. Paternity leave itself is a day-one right from April 2026, but the pay still needs the 26 weeks' service.</p>
<p>See your partner's pay with the <a href="/maternity-pay-calculator/">maternity pay calculator</a>.</p>""",
    [("Can I take paternity leave in separate weeks?", "Yes. You can take 1 week, 2 weeks together, or 2 separate weeks, any time in the first 52 weeks."),
     ("Is paternity pay taxed?", "Yes. Income Tax and National Insurance come off as normal.")],
    _C)

tool_page("pension-tax-relief-calculator",
    "Pension Tax Relief Calculator UK 2026/27 – Higher-Rate Relief to Claim | etoolbox",
    "Pension tax relief calculator",
    "See how much tax relief you get on pension contributions in 2026/27, what a contribution really costs you, and any extra higher-rate relief you need to claim from HMRC.",
    calc_ui("pensionrelief", f"""
<label for="income">Your income before tax (£ a year)</label><input type="text" id="income" name="income" inputmode="decimal" placeholder="e.g. 60000">
<label>How do you pay in?</label>
{seg("method", [("ras", "Personal pension / SIPP (relief at source)"), ("netpay", "Workplace, before tax (net pay)")], "ras")}
<div data-show-when="method=ras"><label>The amount below is</label>{seg("entered", [("net", "What I pay in"), ("gross", "Total incl. top-up")], "net")}</div>
<label for="amount">Contribution (£ a year)</label><input type="text" id="amount" name="amount" inputmode="decimal" placeholder="e.g. 8000">
<label>Where do you live?</label>{_REG}"""),
    """<h2>How pension tax relief works</h2>
<ul><li><strong>Relief at source</strong> (most personal pensions and SIPPs, and some workplace schemes): you pay in £80 and your provider claims £20 from HMRC, so £100 goes in. Higher and additional-rate taxpayers must <strong>claim the extra</strong> through Self Assessment or by contacting HMRC.</li>
<li><strong>Net pay</strong>: your employer takes the contribution before tax, so you get full relief automatically.</li></ul>
<p>Example: earning £60,000 and paying £8,000 into a SIPP. The provider adds £2,000, making £10,000. As £9,730 of that would have been taxed at 40%, you can claim about £1,946 more, so the £10,000 really costs you about £6,054.</p>
<p>Limits: the annual allowance is <strong>£60,000</strong> (lower for very high earners and once you've drawn taxable pension income), and you can only get relief on contributions up to 100% of your UK earnings, or £3,600 if that's higher.</p>
<p>Paying in through work? A <a href="/salary-sacrifice-calculator/">salary sacrifice</a> saves National Insurance too. Over £100,000? See the <a href="/100k-tax-trap-calculator/">£100k tax trap calculator</a>.</p>""",
    [("How do I claim higher-rate pension tax relief?", "Put your gross contributions in the pension section of your Self Assessment return, or if you don't fill one in, contact HMRC, who can adjust your tax code."),
     ("Do non-taxpayers get pension tax relief?", "Yes, with relief at source. Your provider adds 20% on contributions of up to £2,880 a year (£3,600 including the top-up)."),
     ("Is salary sacrifice the same as tax relief?", "It gives the same Income Tax saving as net pay, plus a National Insurance saving, because your salary is actually reduced.")],
    _C)
