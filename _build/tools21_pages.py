# ---------------- Trending UK money calculators, batch 2 (Dec 2026): NI, salary sacrifice, pay rise, net-to-gross, £100k trap, dividend tax, CGT ----------------
_C = ("calc.js",)
MONEY_CALCS.update({"ni", "sacrifice", "payrise", "reverse", "trap100k", "dividend", "cgt"})
_LOAN = '<div><label for="loan">Student loan</label><select id="loan" name="loan"><option value="none">None</option><option value="plan1">Plan 1</option><option value="plan2">Plan 2</option><option value="plan4">Plan 4 (Scotland)</option><option value="plan5">Plan 5</option></select></div>'
_REG = seg("region", [("ruk", "England, Wales or NI"), ("scotland", "Scotland")], "ruk")
_TH = '<p>See your full pay slip with the <a href="/take-home-pay-calculator/">take-home pay calculator</a>.</p>'

tool_page("national-insurance-calculator",
    "National Insurance Calculator 2026/27 – Employee & Employer NI | etoolbox",
    "National Insurance calculator",
    "Work out the Class 1 National Insurance you and your employer pay on your wages in 2026/27, per week, per month or per year.",
    calc_ui("ni", f"""
<div class="row"><div><label for="pay">Pay before tax (£)</label><input type="text" id="pay" name="pay" inputmode="decimal" placeholder="e.g. 3000"></div>
<div><label for="period">Paid</label><select id="period" name="period"><option value="month">Monthly</option><option value="week">Weekly</option><option value="year">Yearly</option></select></div></div>
<label class="check"><input type="checkbox" name="young" value="yes"> Under 21, or an apprentice under 25 (employer pays 0% up to the upper limit)</label>"""),
    """<h2>National Insurance rates 2026/27 (category A)</h2>
<table class="sal-table"><thead><tr><th></th><th>Weekly</th><th>Monthly</th><th>Yearly</th></tr></thead><tbody>
<tr><td>Employees start paying 8% (Primary Threshold)</td><td>£242</td><td>£1,048</td><td>£12,570</td></tr>
<tr><td>Employees pay 2% above (Upper Earnings Limit)</td><td>£967</td><td>£4,189</td><td>£50,270</td></tr>
<tr><td>Employers pay 15% above (Secondary Threshold)</td><td>£96</td><td>£417</td><td>£5,000</td></tr></tbody></table>
<p>NI is worked out for each pay period on its own, so a one-off bonus month can mean more 2% NI and less 8% than spreading the same pay evenly. Unlike Income Tax, there's no yearly catch-up for most employees.</p>
<p>Self-employed? Use the <a href="/self-employed-tax-calculator/">self-employed tax calculator</a> for Class 4 NI.</p>""" + _TH,
    [("Do I pay National Insurance after State Pension age?", "No. Employees stop paying Class 1 NI once they reach State Pension age, but employers still pay theirs."),
     ("Why did my NI go up in a bonus month?", "NI uses the thresholds for that pay period only. Pay above £4,189 in a month is charged at 2%, and pay between £1,048 and £4,189 at 8%."),
     ("What is employer's NI?", "A 15% charge your employer pays on your earnings above £5,000 a year. It doesn't come out of your pay, but it is part of what you cost to employ.")],
    _C)

tool_page("salary-sacrifice-calculator",
    "Salary Sacrifice Calculator UK 2026/27 – Pension Tax & NI Savings | etoolbox",
    "Salary sacrifice pension calculator",
    "See how much a salary sacrifice pension really costs you. Enter your salary and how much you'd sacrifice to see the Income Tax and National Insurance you save and your new take-home pay.",
    calc_ui("sacrifice", f"""
<label for="salary">Salary before sacrifice (£ a year)</label><input type="text" id="salary" name="salary" inputmode="decimal" placeholder="e.g. 45000">
<label>How much to sacrifice</label>
{seg("how", [("pct", "Percentage of salary"), ("amount", "Fixed amount")], "pct")}
<div data-show-when="how=pct"><label for="pctamt">Percentage (%)</label><input type="text" id="pctamt" name="pctamt" inputmode="decimal" value="5"></div>
<div data-show-when="how=amount"><label for="amount">Amount (£ a year)</label><input type="text" id="amount" name="amount" inputmode="decimal" placeholder="e.g. 3000"></div>
<label>Where do you live?</label>{_REG}
{_LOAN}"""),
    """<h2>How salary sacrifice saves you money</h2>
<p>You agree to a lower salary, and your employer pays the difference into your pension. Because your salary is lower, you pay less Income Tax <strong>and</strong> less National Insurance, so £100 in your pension can cost you £72 or less as a basic-rate taxpayer, or about £58 as a higher-rate taxpayer.</p>
<p>Your employer also saves 15% employer's NI on the amount you sacrifice, and some pass this on to your pension.</p>
<h2>Things to check first</h2>
<ul><li>Your salary can't go below the National Minimum Wage.</li>
<li>A lower salary can reduce things based on salary, such as mortgage borrowing, statutory maternity pay or life cover.</li>
<li><strong>From April 2029</strong> only the first £2,000 a year of salary sacrifice pension contributions will be free of National Insurance. The Income Tax saving stays the same.</li></ul>
<p>Earning over £100,000? Salary sacrifice can win back your Personal Allowance: see the <a href="/100k-tax-trap-calculator/">£100k tax trap calculator</a>.</p>""",
    [("Is salary sacrifice better than a normal pension contribution?", "Usually yes, because it saves National Insurance as well as Income Tax. A net pay or relief at source contribution only saves Income Tax."),
     ("Does salary sacrifice affect my student loan?", "Yes, it lowers it too, because student loan repayments are based on your salary after the sacrifice. The calculator includes this."),
     ("Can I sacrifice my bonus?", "Many employers let you sacrifice part or all of a bonus into your pension. The savings work the same way.")],
    _C)

tool_page("pay-rise-calculator",
    "Pay Rise Calculator UK 2026/27 – Take-Home After a Raise | etoolbox",
    "Pay rise calculator",
    "Find out how much of your pay rise you'll actually take home after Income Tax, National Insurance, pension and student loan. Enter a percentage, an amount or your new salary.",
    calc_ui("payrise", f"""
<label for="salary">Current salary (£ a year)</label><input type="text" id="salary" name="salary" inputmode="decimal" placeholder="e.g. 35000">
<label>Pay rise</label>
{seg("how", [("pct", "Percentage"), ("amount", "Amount"), ("new", "New salary")], "pct")}
<div data-show-when="how=pct"><label for="risepct">Rise (%)</label><input type="text" id="risepct" name="risepct" inputmode="decimal" placeholder="e.g. 4"></div>
<div data-show-when="how=amount"><label for="rise">Rise (£ a year)</label><input type="text" id="rise" name="rise" inputmode="decimal" placeholder="e.g. 2000"></div>
<div data-show-when="how=new"><label for="newsal">New salary (£ a year)</label><input type="text" id="newsal" name="newsal" inputmode="decimal" placeholder="e.g. 38000"></div>
<label>Where do you live?</label>{_REG}
<div class="row"><div><label for="pension">Pension (% of salary)</label><input type="text" id="pension" name="pension" inputmode="decimal" value="5"></div>{_LOAN}</div>"""),
    """<h2>Why you don't take home all of a pay rise</h2>
<p>Each extra pound is taxed at your top rate. A basic-rate taxpayer in England keeps about 72p of each extra £1 (20% tax and 8% NI), before pension and student loan. A higher-rate taxpayer keeps about 58p.</p>
<p>Watch out near <strong>£100,000</strong>: between £100,000 and £125,140 you lose your Personal Allowance and keep as little as 38p of each extra £1.</p>
<p>Want to know what salary to ask for? The <a href="/net-to-gross-salary-calculator/">net to gross calculator</a> works backwards from the take-home you want.</p>""",
    [("Is my pay rise above inflation?", "Compare the percentage with the latest CPI inflation figure from the ONS. If your rise is lower, your pay buys less than before."),
     ("Does the calculator include my pension?", "Yes. Enter your pension percentage and it's taken off both the old and new salary.")],
    _C)

tool_page("net-to-gross-salary-calculator",
    "Net to Gross Salary Calculator UK 2026/27 – Salary for Your Take-Home | etoolbox",
    "Net to gross salary calculator",
    "Work backwards from the take-home pay you want to the salary you need before tax, NI, pension and student loan, using 2026/27 UK rates.",
    calc_ui("reverse", f"""
<div class="row"><div><label for="target">Take-home pay you want (£)</label><input type="text" id="target" name="target" inputmode="decimal" placeholder="e.g. 2500"></div>
<div><label for="period">Per</label><select id="period" name="period"><option value="month">Month</option><option value="year">Year</option></select></div></div>
<label>Where do you live?</label>{_REG}
<div class="row"><div><label for="pension">Pension (% of salary)</label><input type="text" id="pension" name="pension" inputmode="decimal" value="5"></div>{_LOAN}</div>"""),
    """<h2>How it works</h2>
<p>The calculator runs our take-home pay calculation in reverse, trying salaries until the take-home matches what you entered, to the penny. It uses the 2026/27 Income Tax bands, 8% and 2% employee National Insurance, your pension percentage and student loan plan.</p>
<p>Useful when negotiating a job offer, pricing a contract role, or checking what you'd need to earn to cover your monthly bills.</p>""" + _TH,
    [("What salary do I need to take home £2,000 a month?", "Enter £2,000 per month above. With no pension or student loan in England, it's about £28,450 a year."),
     ("Does this include employer pension contributions?", "No, only what comes out of your pay. Employer contributions are on top.")],
    _C)

tool_page("100k-tax-trap-calculator",
    "£100k Tax Trap Calculator 2026/27 – 60% Tax & Personal Allowance | etoolbox",
    "£100k tax trap calculator",
    "Earning over £100,000? See how much Personal Allowance you lose, the extra tax it costs, and how much pension contribution would win it back.",
    calc_ui("trap100k", f"""
<label for="income">Total income before tax (£ a year, incl. bonus)</label><input type="text" id="income" name="income" inputmode="decimal" placeholder="e.g. 115000">
<label for="pension">Pension contributions already made (£ a year) <span class="hint">(optional)</span></label><input type="text" id="pension" name="pension" inputmode="decimal" placeholder="e.g. 5000">
<label>Where do you live?</label>{_REG}"""),
    """<h2>What is the £100k tax trap?</h2>
<p>Your £12,570 Personal Allowance shrinks by £1 for every £2 of adjusted net income over <strong>£100,000</strong>, and is gone completely at <strong>£125,140</strong>. Each extra £1 in that range is taxed at 40% and also removes 50p of allowance, which is then taxed at 40% too: an effective <strong>60% Income Tax rate</strong>, or 62% with National Insurance. In Scotland it's 67.5%.</p>
<h2>How to get out of it</h2>
<ul><li><strong>Pension contributions</strong> (especially by salary sacrifice) lower your adjusted net income pound for pound.</li>
<li><strong>Gift Aid donations</strong> also reduce adjusted net income by the grossed-up amount.</li></ul>
<p>Over £100,000 you can also lose Tax-Free Childcare and the extra free childcare hours for working parents in England, so getting below the line can be worth far more than the tax alone.</p>
<p>Model the pension option with the <a href="/salary-sacrifice-calculator/">salary sacrifice calculator</a>.</p>""",
    [("What is adjusted net income?", "Your total taxable income minus things like pension contributions made gross (including salary sacrifice) and the grossed-up value of Gift Aid donations."),
     ("Is it really 60% tax?", "In effect, yes, for income between £100,000 and £125,140 in England, Wales and NI. The rate drops back to 45% above £125,140.")],
    _C)

tool_page("dividend-tax-calculator",
    "Dividend Tax Calculator 2026/27 – 10.75%, 35.75% & £500 Allowance | etoolbox",
    "Dividend tax calculator",
    "Work out the tax on your dividends for 2026/27. It uses the £500 dividend allowance and the new 10.75% and 35.75% rates, stacked on top of your salary or other income.",
    calc_ui("dividend", f"""
<label for="other">Salary and other income (£ a year) <span class="hint">(optional)</span></label><input type="text" id="other" name="other" inputmode="decimal" placeholder="e.g. 12570">
<label for="dividends">Dividends (£ a year)</label><input type="text" id="dividends" name="dividends" inputmode="decimal" placeholder="e.g. 40000">"""),
    """<h2>Dividend tax rates 2026/27</h2>
<ul><li><strong>Dividend allowance:</strong> the first £500 of dividends is tax-free.</li>
<li><strong>Basic rate:</strong> 10.75% (up from 8.75%). <strong>Higher rate:</strong> 35.75% (up from 33.75%). <strong>Additional rate:</strong> 39.35%.</li></ul>
<p>Dividends sit on top of your other income, so your salary decides which band they fall in. Scottish taxpayers use these same UK dividend rates and bands.</p>
<p>Example: wages of £29,570 and dividends of £3,000. The first £500 of dividends is tax-free and the other £2,500 is taxed at 10.75%: <strong>£268.75</strong>.</p>
<p>Company director? Many take a salary of £12,570 and the rest in dividends. Check the National Insurance side with the <a href="/national-insurance-calculator/">NI calculator</a>.</p>""",
    [("Do I need to tell HMRC about dividends?", "If your dividends are over your unused Personal Allowance and the £500 dividend allowance, you need to report them, usually through Self Assessment."),
     ("Are dividends in an ISA taxed?", "No. Dividends from shares held in an ISA or pension are tax-free and don't use your allowance.")],
    _C)

tool_page("capital-gains-tax-calculator",
    "Capital Gains Tax Calculator UK 2026/27 – Shares, Property & Crypto | etoolbox",
    "Capital Gains Tax calculator",
    "Estimate Capital Gains Tax on shares, crypto, a second home or other assets for 2026/27, using the £3,000 allowance and the 18% and 24% rates.",
    calc_ui("cgt", f"""
<label>Your gain</label>
{seg("how", [("sale", "Work it out from sale and cost"), ("gain", "I know my gain")], "sale")}
<div data-show-when="how=sale"><div class="row">
  <div><label for="sale">Sale price (£)</label><input type="text" id="sale" name="sale" inputmode="decimal" placeholder="e.g. 250000"></div>
  <div><label for="cost">What you paid (£)</label><input type="text" id="cost" name="cost" inputmode="decimal" placeholder="e.g. 180000"></div></div>
  <label for="costs">Buying and selling costs, improvements (£)</label><input type="text" id="costs" name="costs" inputmode="decimal" placeholder="e.g. 6000"></div>
<div data-show-when="how=gain"><label for="gain">Gain (£)</label><input type="text" id="gain" name="gain" inputmode="decimal" placeholder="e.g. 12600"></div>
<div class="row"><div><label for="income">Your income this tax year (£)</label><input type="text" id="income" name="income" inputmode="decimal" placeholder="e.g. 32570"></div>
<div><label for="losses">Losses to set off (£)</label><input type="text" id="losses" name="losses" inputmode="decimal" placeholder="0"></div></div>
<label class="check"><input type="checkbox" name="badr" value="yes"> Business Asset Disposal Relief (18% on qualifying business gains)</label>"""),
    """<h2>Capital Gains Tax rates 2026/27</h2>
<ul><li><strong>Tax-free allowance (annual exempt amount):</strong> £3,000.</li>
<li><strong>18%</strong> on gains that fall within your unused basic-rate band (£37,700 of taxable income), and <strong>24%</strong> above it. The same rates apply to shares, crypto and residential property.</li>
<li><strong>Business Asset Disposal Relief:</strong> 18% from 6 April 2026, up to a £1 million lifetime limit.</li></ul>
<p>Example (GOV.UK): taxable income of £20,000 and a gain of £12,600. After the £3,000 allowance, £9,600 is taxed at 18%: <strong>£1,728</strong>.</p>
<p>Scottish taxpayers use these UK bands for Capital Gains Tax. Your main home is usually exempt. Sales of UK residential property must be reported within 60 days.</p>""",
    [("What can I deduct from my gain?", "Buying and selling costs such as solicitor and estate agent fees, stamp duty, and the cost of improvements (not repairs or maintenance)."),
     ("Is crypto subject to Capital Gains Tax?", "Yes. Selling, swapping or spending crypto can create a taxable gain, at the same 18% and 24% rates."),
     ("Can I use losses?", "Yes. Losses in the same year are set off first; losses from earlier years can be carried forward if you reported them to HMRC.")],
    _C)
