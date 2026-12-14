# ---------------- Trending UK calculators, Dec 2026: pro-rata salary, holiday entitlement, UCAS points, self-employed tax, fuel cost ----------------
_C = ("calc.js",)
MONEY_CALCS.update({"prorata", "selfemp", "fuel"})

def _sel(name, label, opts, hint=""):
    o = '<option value="">–</option>' + "".join(f'<option value="{v}">{v}</option>' for v in opts)
    return f'<div><label for="{name}">{label}</label><select id="{name}" name="{name}">{o}</select></div>'

tool_page("pro-rata-salary-calculator",
    "Pro Rata Salary Calculator UK – Part-Time Pay & Holiday | etoolbox",
    "Pro rata salary calculator",
    "Turn a full-time salary into your part-time pay. Enter the full-time (FTE) salary and your hours or days, and see your yearly, monthly and weekly pay, plus your pro-rata holiday.",
    calc_ui("prorata", f"""
<label for="fte">Full-time salary (£ a year)</label>
<input type="text" id="fte" name="fte" inputmode="decimal" placeholder="e.g. 30000">
<label>Work it out by</label>
{seg("by", [("hours", "Hours a week"), ("days", "Days a week")], "hours")}
<div data-show-when="by=hours"><div class="row">
  <div><label for="fullhours">Full-time hours a week</label><input type="text" id="fullhours" name="fullhours" inputmode="decimal" value="37.5"></div>
  <div><label for="myhours">Your hours a week</label><input type="text" id="myhours" name="myhours" inputmode="decimal" placeholder="e.g. 22.5"></div>
</div></div>
<div data-show-when="by=days"><div class="row">
  <div><label for="fulldays">Full-time days a week</label><input type="text" id="fulldays" name="fulldays" inputmode="decimal" value="5"></div>
  <div><label for="mydays">Your days a week</label><input type="text" id="mydays" name="mydays" inputmode="decimal" placeholder="e.g. 3"></div>
</div></div>
<label for="fullhol">Full-time holiday, days a year incl. bank holidays <span class="hint">(optional)</span></label>
<input type="text" id="fullhol" name="fullhol" inputmode="decimal" placeholder="e.g. 33">"""),
    """<h2>How pro rata pay is worked out</h2>
<p>“Pro rata” means “in proportion”. Your pay is the full-time salary multiplied by the share of full-time hours you work:</p>
<p><strong>Pro-rata salary = full-time salary × (your hours ÷ full-time hours)</strong></p>
<p>For example, a £30,000 job at 37.5 hours a week, worked for 22.5 hours, pays £30,000 × 22.5 ÷ 37.5 = <strong>£18,000</strong> a year (60%).</p>
<p>Holiday works the same way: 60% of a 33-day full-time allowance is 19.8 days. By law, part-time workers must not be treated less favourably than comparable full-time staff, so both pay and leave are normally pro-rated like this.</p>
<p>Want to see what you'll actually take home after tax? Put the pro-rata figure into the <a href="/take-home-pay-calculator/">take-home pay calculator</a>.</p>""",
    [("What does FTE mean?", "Full-time equivalent: the salary the job would pay if you worked the full-time hours. Job adverts often say “£30,000 FTE, pro rata”."),
     ("Is pro rata worked out on hours or days?", "Usually hours, because days can be different lengths. If every day is the same length, both methods give the same answer."),
     ("Does pro rata include holiday?", "Your holiday should be pro-rated too. Statutory leave is 5.6 weeks a year for everyone, so it grows or shrinks with the days you work.")],
    _C)

tool_page("holiday-entitlement-calculator",
    "Holiday Entitlement Calculator UK – Annual Leave Days & Hours | etoolbox",
    "Holiday entitlement calculator",
    "Work out your statutory annual leave in the UK. It covers full-time, part-time and irregular-hours workers, and people who start or leave part way through the leave year.",
    calc_ui("holiday", f"""
<label>How do you work?</label>
{seg("pattern", [("days", "Same days each week"), ("hours", "Same hours each week"), ("irregular", "Irregular hours")], "days")}
<div data-show-when="pattern=days"><label for="daysweek">Days worked a week</label><input type="text" id="daysweek" name="daysweek" inputmode="decimal" value="5"></div>
<div data-show-when="pattern=hours"><label for="hoursweek">Hours worked a week</label><input type="text" id="hoursweek" name="hoursweek" inputmode="decimal" placeholder="e.g. 20"></div>
<div data-show-when="pattern=irregular"><label for="hoursworked">Hours worked in the pay period</label><input type="text" id="hoursworked" name="hoursworked" inputmode="decimal" placeholder="e.g. 100"></div>
<div data-show-when="pattern=days|hours">
<label>Started or leaving part way through the leave year?</label>
{seg("part", [("no", "No, full year"), ("yes", "Yes")], "no")}
<div data-show-when="part=yes"><label for="months">Months worked in the leave year</label><input type="text" id="months" name="months" inputmode="decimal" placeholder="e.g. 6"></div>
</div>"""),
    """<h2>UK statutory holiday entitlement</h2>
<ul><li>Almost all workers get <strong>5.6 weeks' paid holiday a year</strong>. For a 5-day week that's <strong>28 days</strong>.</li>
<li>Part-time: multiply the days you work each week by 5.6. Three days a week gives <strong>16.8 days</strong>.</li>
<li>Statutory paid holiday is <strong>capped at 28 days</strong>, even if you work 6 days a week.</li>
<li>Your employer can count the 8 bank holidays as part of the 28 days.</li></ul>
<h2>Irregular hours and part-year workers</h2>
<p>For leave years starting on or after 1 April 2024, irregular-hours and part-year workers build up holiday at <strong>12.07% of the hours they work</strong> in each pay period. 100 hours worked earns 12 hours of holiday. Half an hour or more rounds up to the next hour.</p>
<h2>Starting or leaving mid-year</h2>
<p>If you only work part of the leave year, you get a proportion of the full entitlement. In your first year, leave builds up at one-twelfth a month, rounded up to the nearest half day.</p>
<p>Need to count working days for a booking? Try the <a href="/working-days-calculator/">working days calculator</a>.</p>""",
    [("Do bank holidays count towards my 28 days?", "They can. Your contract says whether bank holidays are included in your leave or given on top. There's no legal right to have bank holidays off as extra paid leave."),
     ("Why is the cap 28 days if I work 6 days a week?", "The law limits statutory paid holiday to 28 days. Your employer can give you more in your contract."),
     ("What does 12.07% come from?", "5.6 weeks of holiday divided by the 46.4 weeks left in the year that you actually work: 5.6 ÷ 46.4 = 12.07%.")],
    _C)

_A = ["A*", "A", "B", "C", "D", "E"]
tool_page("ucas-points-calculator",
    "UCAS Points Calculator 2026 – A Levels, BTEC, T Levels & Highers | etoolbox",
    "UCAS points calculator",
    "Add up your UCAS Tariff points from A levels, AS levels, the EPQ, BTECs, T Levels and Scottish Highers. Use predicted grades to see which university offers you could meet.",
    calc_ui("ucas", f"""
<label>Qualifications</label>
{seg("system", [("uk", "A levels, BTEC & T Levels"), ("scotland", "Scottish Highers")], "uk")}
<div data-show-when="system=uk">
<div class="row">{_sel("a1", "A level 1", _A)}{_sel("a2", "A level 2", _A)}</div>
<div class="row">{_sel("a3", "A level 3", _A)}{_sel("a4", "A level 4", _A)}</div>
<div class="row">{_sel("as1", "AS level 1", ["A", "B", "C", "D", "E"])}{_sel("as2", "AS level 2", ["A", "B", "C", "D", "E"])}</div>
<div class="row">{_sel("epq1", "Extended Project (EPQ)", _A)}{_sel("tl1", "T Level", ["D*", "D", "M", "P (C+ core)", "P (D/E core)"])}</div>
<div class="row">{_sel("bec1", "BTEC Extended Certificate 1", ["D*", "D", "M", "P"])}{_sel("bec2", "BTEC Extended Certificate 2", ["D*", "D", "M", "P"])}</div>
{_sel("bed1", "BTEC Extended Diploma", ["D*D*D*", "D*D*D", "D*DD", "DDD", "DDM", "DMM", "MMM", "MMP", "MPP", "PPP"])}
</div>
<div data-show-when="system=scotland">
<div class="row">{_sel("hi1", "Higher 1", ["A", "B", "C", "D"])}{_sel("hi2", "Higher 2", ["A", "B", "C", "D"])}</div>
<div class="row">{_sel("hi3", "Higher 3", ["A", "B", "C", "D"])}{_sel("hi4", "Higher 4", ["A", "B", "C", "D"])}</div>
{_sel("hi5", "Higher 5", ["A", "B", "C", "D"])}
<div class="row">{_sel("ah1", "Advanced Higher 1", ["A", "B", "C", "D"])}{_sel("ah2", "Advanced Higher 2", ["A", "B", "C", "D"])}</div>
{_sel("ah3", "Advanced Higher 3", ["A", "B", "C", "D"])}
</div>"""),
    """<h2>UCAS Tariff points table</h2>
<table class="sal-table"><thead><tr><th>Grade</th><th>A level</th><th>AS level</th><th>EPQ</th></tr></thead><tbody>
<tr><td>A*</td><td>56</td><td>–</td><td>28</td></tr><tr><td>A</td><td>48</td><td>20</td><td>24</td></tr><tr><td>B</td><td>40</td><td>16</td><td>20</td></tr>
<tr><td>C</td><td>32</td><td>12</td><td>16</td></tr><tr><td>D</td><td>24</td><td>10</td><td>12</td></tr><tr><td>E</td><td>16</td><td>6</td><td>8</td></tr></tbody></table>
<ul><li><strong>BTEC Extended Diploma:</strong> D*D*D* 168, DDD 144, MMM 96, PPP 48. <strong>BTEC Extended Certificate:</strong> D* 56, D 48, M 32, P 16.</li>
<li><strong>T Levels:</strong> Distinction* 168, Distinction 144, Merit 120, Pass 96 (C or above on the core) or 72 (D or E on the core).</li>
<li><strong>Scottish Highers:</strong> A 33, B 27, C 21, D 15. <strong>Advanced Highers:</strong> A 56, B 48, C 40, D 32.</li></ul>
<p>Common offers: AAA = 144 points, ABB = 128, BBB = 120, BCC = 104, CCC = 96.</p>
<p>Points from different qualifications are added together, but some universities only count your best three A levels or ask for specific grades in named subjects. Always check the course page.</p>
<p>Heading to university? See what you'll repay with the <a href="/student-loan-repayment-calculator/">student loan calculator</a>.</p>""",
    [("How many UCAS points is AAA?", "144 points: three A levels at grade A, each worth 48."),
     ("Do AS levels count for UCAS points?", "Yes, if you cash in the AS as a separate qualification. An AS grade A is worth 20 points. An AS that becomes part of a full A level doesn't count twice."),
     ("Does the EPQ give UCAS points?", "Yes. An A* in the Extended Project is worth 28 points, the same as half an A* A level.")],
    _C)

tool_page("self-employed-tax-calculator",
    "Self-Employed Tax Calculator UK 2026/27 – Sole Trader Tax & NI | etoolbox",
    "Self-employed tax calculator",
    "Estimate the Income Tax and Class 4 National Insurance you'll pay as a sole trader in 2026/27, how much to put aside each month, and what you'll keep.",
    calc_ui("selfemp", f"""
<label for="income">Self-employed income (turnover, £ a year)</label>
<input type="text" id="income" name="income" inputmode="decimal" placeholder="e.g. 40000">
<label>Expenses</label>
{seg("trading", [("no", "Claim my expenses"), ("yes", "Use the £1,000 trading allowance")], "no")}
<div data-show-when="trading=no"><label for="expenses">Allowable expenses (£ a year)</label><input type="text" id="expenses" name="expenses" inputmode="decimal" placeholder="e.g. 5000"></div>
<label>Where do you live?</label>
{seg("region", [("ruk", "England, Wales or NI"), ("scotland", "Scotland")], "ruk")}"""),
    """<h2>Self-employed tax rates 2026/27</h2>
<ul><li><strong>Personal Allowance:</strong> the first £12,570 of profit is tax-free. It's reduced by £1 for every £2 of income over £100,000.</li>
<li><strong>Income Tax</strong> (England, Wales and NI): 20% basic rate, 40% from £50,271, 45% over £125,140. Scotland has its own six bands.</li>
<li><strong>Class 4 National Insurance:</strong> 6% on profits between £12,570 and £50,270, then 2% above that.</li>
<li><strong>Class 2 National Insurance</strong> is no longer compulsory. If your profit is £7,105 or more it's treated as paid. Below that you can pay £3.65 a week voluntarily to protect your State Pension.</li></ul>
<h2>When you pay</h2>
<p>You pay through Self Assessment. The balance for 2026/27 is due by <strong>31 January 2028</strong>. If your bill is over £1,000, HMRC usually asks for two <strong>payments on account</strong> towards the next year, each half of this year's bill, on 31 January and 31 July.</p>
<p>Claiming mileage? The <a href="/mileage-allowance-calculator/">mileage calculator</a> uses the 55p HMRC rate. Setting your prices? Try the <a href="/hourly-rate-calculator/">hourly rate calculator</a>.</p>""",
    [("How much should I save for tax as a sole trader?", "The calculator shows a monthly amount to set aside. Many basic-rate sole traders put away 20–25% of their profit; higher earners need more."),
     ("What is the trading allowance?", "If your self-employed income is small, you can deduct a flat £1,000 instead of your actual expenses. If your income is £1,000 or less you may not need to tell HMRC at all."),
     ("Does this include student loan or employment income?", "No. It's for self-employment income only. If you also have a job, your Personal Allowance and bands are shared, so your bill will be higher.")],
    _C)

tool_page("fuel-cost-calculator",
    "Fuel Cost Calculator UK – Journey Cost in Petrol, Diesel or EV | etoolbox",
    "Fuel cost calculator",
    "Find out what a car journey costs in petrol, diesel or electricity. Enter the distance, your car's MPG and today's price per litre, and split the cost between passengers.",
    calc_ui("fuel", f"""
<div class="row"><div><label for="distance">Distance</label><input type="text" id="distance" name="distance" inputmode="decimal" placeholder="e.g. 120"></div>
<div><label for="dunit">&nbsp;</label><select id="dunit" name="dunit"><option value="miles">Miles</option><option value="km">Kilometres</option></select></div></div>
<label class="check"><input type="checkbox" name="returnjourney" value="yes"> Return journey (double it)</label>
<label>Fuel</label>
{seg("fueltype", [("petrol", "Petrol or diesel"), ("ev", "Electric")], "petrol")}
<div data-show-when="fueltype=petrol"><div class="row">
  <div><label for="eff">Fuel economy</label><input type="text" id="eff" name="eff" inputmode="decimal" placeholder="e.g. 45"></div>
  <div><label for="effunit">&nbsp;</label><select id="effunit" name="effunit"><option value="mpg">MPG (UK)</option><option value="l100">Litres per 100 km</option></select></div>
</div>
<label for="ppl">Price per litre (pence)</label><input type="text" id="ppl" name="ppl" inputmode="decimal" placeholder="e.g. 135.9"></div>
<div data-show-when="fueltype=ev"><div class="row">
  <div><label for="mpkwh">Miles per kWh</label><input type="text" id="mpkwh" name="mpkwh" inputmode="decimal" value="3.5"></div>
  <div><label for="pkwh">Price per kWh (pence)</label><input type="text" id="pkwh" name="pkwh" inputmode="decimal" placeholder="e.g. 7"></div>
</div></div>
<label for="people">People sharing the cost</label><input type="number" id="people" name="people" value="1" min="1">"""),
    """<h2>How it's worked out</h2>
<p>UK MPG uses the imperial gallon (4.546 litres). Fuel used = miles ÷ MPG × 4.546 litres, and the cost is that times the price per litre.</p>
<p>Example: 120 miles in a 45 MPG car uses 12.1 litres. At 135.9p a litre that's <strong>£16.48</strong>.</p>
<p>For an electric car, energy used = miles ÷ miles per kWh. Charging at home on an off-peak tariff can cost a fraction of a rapid public charger, so try both prices.</p>
<p>Driving for work? Your employer can pay up to <strong>55p a mile tax-free</strong> for the first 10,000 business miles. See the <a href="/mileage-allowance-calculator/">mileage allowance calculator</a>.</p>""",
    [("Is UK MPG different from US MPG?", "Yes. A UK gallon is about 20% bigger than a US gallon, so the same car shows a higher MPG in the UK. Use the UK figure here."),
     ("Where do I find my car's MPG?", "Your dashboard trip computer is the most realistic figure. The official WLTP figure in the brochure is usually a little optimistic."),
     ("How do I split fuel costs fairly?", "Set the number of people sharing. Some drivers also add a few pence a mile for wear and tear.")],
    _C)
