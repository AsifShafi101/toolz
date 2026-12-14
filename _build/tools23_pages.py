# ---------------- Trending UK calculators, batch 4 (Dec 2026): SSP, Marriage Allowance, Child Benefit charge, landlord tax ----------------
_C = ("calc.js",)
MONEY_CALCS.update({"ssp", "marriage", "hicbc", "landlord"})
_REG = seg("region", [("ruk", "England, Wales or NI"), ("scotland", "Scotland")], "ruk")

tool_page("sick-pay-calculator",
    "Statutory Sick Pay Calculator 2026/27 – SSP From Day One | etoolbox",
    "Statutory Sick Pay calculator",
    "Work out your Statutory Sick Pay under the new rules from April 2026: paid from the first day off sick, at £123.25 a week or 80% of your earnings if lower.",
    calc_ui("ssp", """
<div class="row"><div><label for="earn">Average earnings before tax</label><input type="text" id="earn" name="earn" inputmode="decimal" placeholder="e.g. 450"></div>
<div><label for="payper">Per</label><select id="payper" name="payper"><option value="week">Week</option><option value="month">Month</option><option value="year">Year</option></select></div></div>
<div class="row"><div><label for="qdays">Days you normally work a week</label><input type="text" id="qdays" name="qdays" inputmode="numeric" value="5"></div>
<div><label for="sickdays">Working days off sick</label><input type="text" id="sickdays" name="sickdays" inputmode="numeric" placeholder="e.g. 7"></div></div>"""),
    """<h2>Statutory Sick Pay from 6 April 2026</h2>
<ul><li>SSP is paid from the <strong>first day</strong> you're off sick. The 3 unpaid waiting days have gone.</li>
<li>There's no minimum earnings level any more, so part-time and lower-paid workers qualify.</li>
<li>You get <strong>£123.25 a week</strong>, or <strong>80% of your average weekly earnings</strong> if that's lower.</li>
<li>It's paid for up to <strong>28 weeks</strong>, for the days you would normally work (your "qualifying days").</li></ul>
<p>Example: earning £100 a week, you'd get £80 a week (80%). Earning £450 a week, you'd get the full £123.25.</p>
<p>SSP is taxed like normal pay. You need a fit note from a doctor if you're off for more than 7 days in a row.</p>""",
    [("Do I get sick pay for my first day off?", "Yes, since 6 April 2026 SSP is paid from the first full day you're off sick."),
     ("How is SSP worked out for part-time workers?", "The weekly rate is divided by the number of days you normally work, and you're paid that for each of those days you're off."),
     ("What happens after 28 weeks?", "SSP stops. You may be able to claim Universal Credit or Employment and Support Allowance.")],
    _C)

tool_page("marriage-allowance-calculator",
    "Marriage Allowance Calculator 2026/27 – Save £252 a Year | etoolbox",
    "Marriage Allowance calculator",
    "Check if you can get Marriage Allowance and how much you'd save. If one of you earns under £12,570, you may be able to cut your partner's tax by up to £252.",
    calc_ui("marriage", f"""
<div class="row"><div><label for="lower">Lower earner's income (£ a year)</label><input type="text" id="lower" name="lower" inputmode="decimal" placeholder="e.g. 8000"></div>
<div><label for="higher">Higher earner's income (£ a year)</label><input type="text" id="higher" name="higher" inputmode="decimal" placeholder="e.g. 35000"></div></div>
<label>Where do you live?</label>{_REG}"""),
    """<h2>How Marriage Allowance works</h2>
<p>If you're married or in a civil partnership, the lower earner can transfer <strong>£1,260</strong> of their Personal Allowance to their partner. That cuts the partner's tax by up to <strong>£252</strong> a year.</p>
<ul><li>The lower earner must have income below <strong>£12,570</strong>.</li>
<li>The higher earner must pay the basic rate, with income up to <strong>£50,270</strong> (in Scotland, starter, basic or intermediate rate: up to about <strong>£43,662</strong>).</li>
<li>You can backdate a claim for up to 4 earlier tax years if you were eligible then.</li></ul>
<p>If the lower earner earns between £11,310 and £12,570, they'll pay some tax on the transferred amount, so the saving is smaller. The calculator takes this into account.</p>
<p>Apply free on GOV.UK. You don't need a claims company.</p>""",
    [("Can unmarried couples get Marriage Allowance?", "No. You must be married or in a civil partnership."),
     ("Who applies?", "The lower earner applies, because they're the one giving up part of their allowance."),
     ("What if one of us was born before 6 April 1935?", "You may get Married Couple's Allowance instead, which is usually worth more.")],
    _C)

tool_page("child-benefit-tax-charge-calculator",
    "Child Benefit Tax Charge Calculator 2026/27 – HICBC £60k–£80k | etoolbox",
    "Child Benefit tax charge calculator",
    "Work out the High Income Child Benefit Charge for 2026/27. If the higher earner in your home has income over £60,000, part of your Child Benefit is paid back.",
    calc_ui("hicbc", """
<label for="kids">Children you get Child Benefit for</label><input type="number" id="kids" name="kids" value="2" min="1">
<label for="income">Higher earner's income before tax (£ a year)</label><input type="text" id="income" name="income" inputmode="decimal" placeholder="e.g. 70000">
<label for="pension">Their pension contributions or Gift Aid (gross, £ a year) <span class="hint">(optional)</span></label><input type="text" id="pension" name="pension" inputmode="decimal" placeholder="e.g. 4000">"""),
    """<h2>Child Benefit and the tax charge in 2026/27</h2>
<ul><li>Child Benefit is <strong>£27.05 a week</strong> for the eldest or only child and <strong>£17.90 a week</strong> for each other child.</li>
<li>If either parent has adjusted net income over <strong>£60,000</strong>, the higher earner pays back <strong>1% for every £200</strong> over.</li>
<li>At <strong>£80,000</strong> or more, it's all paid back.</li></ul>
<p>Example: with 2 children (£2,337.40 a year) and income of £70,000, you'd pay back 50%: <strong>£1,168</strong>.</p>
<p>Pension contributions and Gift Aid reduce adjusted net income, so they can cut or remove the charge. Even if you pay it all back, claiming still gives a non-working parent National Insurance credits towards their State Pension.</p>
<p>Also over £100,000? See the <a href="/100k-tax-trap-calculator/">£100k tax trap calculator</a>.</p>""",
    [("Is the charge based on household income?", "No. It's based on the individual income of the higher earner, not the two incomes added together."),
     ("How do I pay the charge?", "Through Self Assessment, or employees can now ask HMRC to collect it through their tax code."),
     ("Should I still claim if I earn over £80,000?", "Yes, usually. You can claim and opt out of the payments, which protects National Insurance credits for a parent who isn't working.")],
    _C)

tool_page("rental-income-tax-calculator",
    "Rental Income Tax Calculator UK 2026/27 – Landlord Tax & Section 24 | etoolbox",
    "Rental income tax calculator",
    "Estimate the Income Tax on your rental income for 2026/27, including the 20% mortgage interest credit (Section 24) or the £1,000 property allowance.",
    calc_ui("landlord", f"""
<label for="rent">Rent received (£ a year)</label><input type="text" id="rent" name="rent" inputmode="decimal" placeholder="e.g. 14400">
<label>Costs</label>
{seg("allowance", [("no", "Claim my expenses"), ("yes", "Use the £1,000 property allowance")], "no")}
<div data-show-when="allowance=no"><div class="row">
  <div><label for="expenses">Allowable expenses (£ a year)</label><input type="text" id="expenses" name="expenses" inputmode="decimal" placeholder="e.g. 2400"></div>
  <div><label for="interest">Mortgage interest (£ a year)</label><input type="text" id="interest" name="interest" inputmode="decimal" placeholder="e.g. 6000"></div></div></div>
<label for="other">Your other income, e.g. salary (£ a year)</label><input type="text" id="other" name="other" inputmode="decimal" placeholder="e.g. 45000">
<label>Where do you live?</label>{_REG}"""),
    """<h2>How landlords are taxed in 2026/27</h2>
<ul><li>Your rental profit (rent minus allowable expenses) is added to your other income and taxed at your normal Income Tax rates.</li>
<li><strong>Mortgage interest</strong> can't be deducted as an expense. Instead you get a tax credit of <strong>20%</strong> of the interest (Section 24). Higher-rate landlords therefore pay more than before 2017.</li>
<li>If your costs are small, you can deduct a flat <strong>£1,000 property allowance</strong> instead of your expenses.</li>
<li>From <strong>April 2027</strong>, property income in England, Wales and NI gets its own rates: 22%, 42% and 47%.</li></ul>
<p>Allowable expenses include letting agent fees, repairs (not improvements), insurance, ground rent and service charges, and utility bills you pay for tenants.</p>
<p>Selling a rental property? Use the <a href="/capital-gains-tax-calculator/">Capital Gains Tax calculator</a>. Buying one? See the <a href="/stamp-duty-calculator/">stamp duty calculator</a>.</p>""",
    [("Can I deduct mortgage capital repayments?", "No. Only the interest counts, and it gives a 20% tax credit rather than a deduction."),
     ("Do I need to register for Self Assessment?", "Usually, if your rental income is over £1,000 a year. Tell HMRC about the income and they'll confirm whether you need to file a return or can pay through your tax code."),
     ("What about Making Tax Digital?", "From April 2026 landlords and sole traders with combined income over £50,000 must keep digital records and send quarterly updates. The limit falls to £30,000 in April 2027.")],
    _C)
