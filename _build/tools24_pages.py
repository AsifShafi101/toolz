# ---------------- Trending UK calculators, batch 5 (Dec 2026): savings interest tax, minimum wage checker, employer cost ----------------
_C = ("calc.js",)
MONEY_CALCS.update({"savings", "minwage", "empcost"})

tool_page("savings-interest-tax-calculator",
    "Tax on Savings Interest Calculator 2026/27 – Personal Savings Allowance | etoolbox",
    "Tax on savings interest calculator",
    "Work out the tax on your savings interest for 2026/27, using the Personal Savings Allowance (£1,000, £500 or £0) and the £5,000 starting rate for savings.",
    calc_ui("savings", """
<label for="interest">Savings interest this tax year (£, not in an ISA)</label><input type="text" id="interest" name="interest" inputmode="decimal" placeholder="e.g. 2500">
<label for="other">Other income, e.g. salary or pension (£ a year)</label><input type="text" id="other" name="other" inputmode="decimal" placeholder="e.g. 35000">"""),
    """<h2>How savings interest is taxed in 2026/27</h2>
<ul><li><strong>Personal Allowance:</strong> any of your £12,570 not used by other income covers interest first.</li>
<li><strong>Starting rate for savings:</strong> up to £5,000 of interest at 0%. It shrinks by £1 for every £1 of other income over £12,570, so it's gone once other income reaches £17,570.</li>
<li><strong>Personal Savings Allowance:</strong> £1,000 for basic-rate taxpayers, £500 for higher-rate and £0 for additional-rate.</li>
<li>Anything above that is taxed at 20%, 40% or 45%. Scottish taxpayers use these UK rates for savings.</li></ul>
<p>Example (GOV.UK): wages of £16,000 use up £3,430 of the starting rate, leaving £1,570, so £200 of interest is tax-free.</p>
<p>From <strong>April 2027</strong> savings rates rise to 22%, 42% and 47%. Interest in a Cash ISA stays tax-free.</p>
<p>Growing your savings? Try the <a href="/compound-interest-calculator/">compound interest calculator</a>.</p>""",
    [("Do I need to tell HMRC about savings interest?", "Banks report interest to HMRC, which usually collects any tax through your tax code. If you're in Self Assessment, include it on your return. Over £10,000 of interest means you need to register."),
     ("Is interest on fixed-rate bonds taxed when it's paid?", "Usually in the tax year it's paid or credited to you, which for some bonds is at the end of the term."),
     ("Does ISA interest count towards my allowance?", "No. ISA interest is tax-free and doesn't use your Personal Savings Allowance.")],
    _C)

tool_page("minimum-wage-calculator",
    "Minimum Wage Checker UK 2026 – Am I Paid £12.71 an Hour? | etoolbox",
    "Minimum wage checker",
    "Check if you're paid at least the National Minimum Wage or National Living Wage from April 2026. Works from your hourly rate or your salary and hours.",
    calc_ui("minwage", f"""
<label for="group">Your age or situation</label>
<select id="group" name="group"><option value="21">21 or over (National Living Wage)</option><option value="18">18 to 20</option><option value="16">Under 18</option><option value="app">Apprentice (under 19, or in the first year)</option></select>
<label>Your pay</label>
{seg("how", [("hourly", "Hourly rate"), ("salary", "Salary and hours")], "hourly")}
<div data-show-when="how=hourly"><label for="hourly">Hourly pay before tax (£)</label><input type="text" id="hourly" name="hourly" inputmode="decimal" placeholder="e.g. 12.50"></div>
<div data-show-when="how=salary"><div class="row"><div><label for="salary">Pay before tax (£)</label><input type="text" id="salary" name="salary" inputmode="decimal" placeholder="e.g. 24000"></div>
<div><label for="salper">Per</label><select id="salper" name="salper"><option value="year">Year</option><option value="month">Month</option><option value="week">Week</option></select></div></div></div>
<label for="hours">Hours worked a week</label><input type="text" id="hours" name="hours" inputmode="decimal" placeholder="e.g. 37.5">"""),
    """<h2>Minimum wage rates from 1 April 2026</h2>
<table class="sal-table"><thead><tr><th>Age or group</th><th>Hourly rate</th></tr></thead><tbody>
<tr><td>21 and over (National Living Wage)</td><td>£12.71</td></tr><tr><td>18 to 20</td><td>£10.85</td></tr>
<tr><td>Under 18</td><td>£8.00</td></tr><tr><td>Apprentice</td><td>£8.00</td></tr></tbody></table>
<p>The apprentice rate applies if you're under 19, or 19 or over and in the first year of your apprenticeship. After that you get the rate for your age.</p>
<p>Check all the hours you work, including required training, travel between jobs and time spent on duty. Deductions for uniform or tools can take you below the minimum, which isn't allowed.</p>
<p>See your take-home pay with the <a href="/take-home-pay-calculator/">take-home pay calculator</a>.</p>""",
    [("What if I'm paid less than the minimum wage?", "Talk to your employer first. You can get free, confidential advice from Acas, or complain to HMRC, which can order the employer to pay back what you're owed."),
     ("Does the minimum wage apply to salaried staff?", "Yes. Divide your pay by the hours you actually work; if it's below the minimum, you're underpaid."),
     ("Do tips count towards the minimum wage?", "No. Tips can't be used to make up the minimum wage.")],
    _C)

tool_page("employee-cost-calculator",
    "Employee Cost Calculator UK 2026/27 – True Cost of Employing Someone | etoolbox",
    "Employee cost calculator",
    "Work out the true cost of employing someone in 2026/27: salary, 15% employer's National Insurance, Employment Allowance and workplace pension contributions.",
    calc_ui("empcost", f"""
<label for="salary">Salary (£ a year)</label><input type="text" id="salary" name="salary" inputmode="decimal" placeholder="e.g. 30000">
<div class="row"><div><label for="penpct">Employer pension (%)</label><input type="text" id="penpct" name="penpct" inputmode="decimal" value="3"></div>
<div><label for="penbasis">Pension worked out on</label><select id="penbasis" name="penbasis"><option value="qe">Qualifying earnings (£6,240–£50,270)</option><option value="full">Full salary</option></select></div></div>
<label class="check"><input type="checkbox" name="young" value="yes"> Under 21, or an apprentice under 25 (0% employer NI up to £50,270)</label>
<label class="check"><input type="checkbox" name="ea" value="yes"> Claim Employment Allowance (up to £10,500 off employer NI)</label>"""),
    """<h2>What it costs to employ someone in 2026/27</h2>
<ul><li><strong>Employer's National Insurance:</strong> 15% on pay above £5,000 a year. It's 0% up to £50,270 for employees under 21 and apprentices under 25.</li>
<li><strong>Employment Allowance:</strong> most employers can take up to £10,500 a year off their employer NI bill. It's per business, not per employee, and can't be claimed by a company whose only employee is a director.</li>
<li><strong>Workplace pension:</strong> the legal minimum is 3% from the employer on qualifying earnings between £6,240 and £50,270 (8% in total with the employee's share).</li></ul>
<p>Example: a £30,000 salary costs £3,750 in employer NI and £713 in minimum pension, a total of <strong>£34,463</strong> before any Employment Allowance.</p>
<p>Other costs to budget for: holiday cover, sick pay, recruitment, equipment and employer's liability insurance (a legal requirement).</p>
<p>Check the employee's side with the <a href="/national-insurance-calculator/">National Insurance calculator</a>.</p>""",
    [("Can I claim Employment Allowance?", "Most employers can. Since April 2025 there's no limit on the size of your previous NI bill. You can't claim if you're a company whose only paid employee is a director, or for most public-sector work."),
     ("Do I have to pay into an employee's pension?", "Yes, if they're eligible for automatic enrolment: aged 22 to State Pension age, earning over £10,000 a year and working in the UK.")],
    _C)
