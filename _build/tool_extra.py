# Extra how-to content for tool pages that had the least text (AdSense "low value content" review, Dec 2026).
# Appended to the page body by tool_page(). Keep it specific and practical: worked examples, UK context, common mistakes.

TOOL_EXTRA = {
"compound-interest-calculator": """
<h2>Worked example</h2><p>Save £5,000 at 4% a year, compounded monthly, and add £100 a month for 10 years. You'd pay in £17,000 in total, and interest would add roughly £5,200 more, giving about £22,200. Without the monthly £100, the same £5,000 would grow to about £7,450.</p>
<h2>Things that change the result</h2><ul><li><strong>AER vs gross rate:</strong> UK savings accounts quote an AER (Annual Equivalent Rate), which already includes compounding. Enter the AER with yearly compounding to match the bank's figures.</li>
<li><strong>Tax:</strong> most basic-rate taxpayers can earn £1,000 of savings interest a year tax-free (£500 for higher-rate). Interest inside a cash ISA is always tax-free.</li>
<li><strong>Inflation:</strong> if prices rise faster than your interest rate, your savings buy less over time even as the balance grows.</li></ul>""",
"discount-calculator": """
<h2>Examples</h2><ul><li>25% off £80 = £80 × 0.75 = <strong>£60</strong> (you save £20).</li><li>A price cut from £120 to £90 is a <strong>25% discount</strong>: (£120 − £90) ÷ £120.</li>
<li>Two discounts don't add up: 20% off and then a further 10% off is 28% off in total, not 30% (0.8 × 0.9 = 0.72).</li></ul>
<h2>Is it really a bargain?</h2><p>UK price rules say a "was" price should be one the item genuinely sold at for a reasonable time. Compare the sale price with other shops, and watch for multi-buy deals where the single price has gone up.</p>""",
"days-between-dates": """
<h2>Common uses</h2><ul><li><strong>Notice periods and contracts:</strong> count calendar days or working days between two dates.</li><li><strong>Countdowns:</strong> days until a holiday, wedding or due date.</li>
<li><strong>Age of an invoice:</strong> how many days a bill is overdue (many UK invoices are due in 30 days).</li></ul>
<h2>Including or excluding the end date</h2><p>From 1 March to 3 March is 2 days if you count the gap, or 3 days if you count both the first and last day (for example hotel nights vs days of a holiday). The calculator includes both dates by default. Untick "Include the end date" to count only the gap.</p>""",
"percentage-calculator": """
<h2>Quick formulas</h2><ul><li><strong>X% of Y:</strong> Y × X ÷ 100. For example 15% of £240 = £36.</li><li><strong>X is what % of Y:</strong> X ÷ Y × 100. For example 45 out of 60 = 75%.</li>
<li><strong>Percentage change:</strong> (new − old) ÷ old × 100. A rent rise from £900 to £990 is a 10% increase.</li><li><strong>Reverse a percentage:</strong> a price of £84 after a 30% discount was £84 ÷ 0.7 = £120.</li></ul>
<p>Percentage <em>points</em> are different from percent: an interest rate going from 4% to 5% is a rise of 1 percentage point, but a 25% increase.</p>""",
"age-calculator": """
<h2>Ages that matter in the UK</h2><ul><li><strong>16:</strong> you're sent your National Insurance number and can leave school (but must stay in education or training until 18 in England).</li><li><strong>18:</strong> adult in law, can vote and sign contracts.</li>
<li><strong>21:</strong> the full National Living Wage applies.</li><li><strong>State Pension age:</strong> currently 66, rising to 67 between 2026 and 2028.</li></ul>
<p>The calculator counts whole years, then months, then days, the same way as official forms. People born on 29 February usually celebrate on 28 February or 1 March in other years.</p>""",
"case-converter": """
<h2>Which case should I use?</h2><ul><li><strong>Sentence case</strong> for most headings, buttons and emails. It's easier to read and is the style used by GOV.UK.</li>
<li><strong>Title Case</strong> for book, film and article titles. Short words like "and", "of" and "the" usually stay lower case.</li>
<li><strong>UPPER CASE</strong> sparingly, for short labels or warnings. Long upper-case text is hard to read and can feel like shouting.</li>
<li><strong>lower case</strong> for usernames, email addresses and web addresses.</li></ul>
<p>Pasting text that was typed with Caps Lock on? Use "Sentence case" to fix it in one click, then check names and places.</p>""",
"word-counter": """
<h2>Typical word limits</h2><ul><li>UCAS personal statement: 4,000 characters (about 550–600 words).</li><li>University essays: usually a set limit with ±10% allowed. Check your module guide.</li>
<li>Meta descriptions: about 150–160 characters. Tweets/X posts: 280 characters.</li><li>Reading time: most adults read about 200–250 words a minute.</li></ul>
<p>Word counts can differ slightly between tools. Hyphenated words, numbers and URLs are the usual cause.</p>""",
"png-to-jpg": """
<h2>PNG or JPG?</h2><ul><li><strong>JPG</strong> is best for photos. Files are much smaller, which helps with email attachments and upload limits.</li>
<li><strong>PNG</strong> is best for screenshots, logos and images with text or a transparent background.</li></ul>
<p>JPG doesn't support transparency, so transparent areas become white (or the colour you choose). If a site rejects your file for being too big, convert to JPG at 80–90% quality: it usually cuts the size by 70% or more with no visible difference.</p>""",
"rotate-pdf": """
<h2>Common problems this fixes</h2><ul><li>Scanned pages that came out sideways or upside down.</li><li>A landscape page in a portrait document, such as a wide spreadsheet.</li><li>Photos taken with a phone and saved as PDF in the wrong orientation.</li></ul>
<p>Rotation is saved in the PDF itself, so the pages stay the right way up when you email or print the file. It doesn't reduce quality, because nothing is re-scanned or re-compressed.</p>""",
"add-page-numbers-to-pdf": """
<h2>Tips</h2><ul><li>Start numbering at a later page if your document has a cover or contents page. Most reports start at page 1 on the first page of content.</li>
<li>Use "Page 1 of 10" for legal and HR documents so nobody can remove a page unnoticed.</li><li>Bottom centre is the most common position.</li></ul>""",
"budget-planner": """
<h2>The 50/30/20 rule</h2><p>Split your take-home pay into <strong>50% needs</strong> (rent or mortgage, bills, food, transport), <strong>30% wants</strong> (eating out, subscriptions, holidays) and <strong>20% savings and debt repayments</strong>. On £2,000 a month that's £1,000, £600 and £400.</p>
<p>In much of the UK, housing alone can take more than half of take-home pay. If so, adjust the split rather than give up: the aim is to know where your money goes. Free, impartial help with budgeting and debt is available from MoneyHelper and StepChange.</p>""",
"travel-budget-planner": """
<h2>Costs people forget</h2><ul><li>Airport parking or transfers, and baggage fees on budget airlines.</li><li>Travel insurance, visas and travel authorisations such as the US ESTA.</li>
<li>Card fees abroad. Many UK debit cards charge about 3% on foreign spending, so a fee-free travel card can save a lot.</li><li>Tourist taxes, often charged per person per night at the hotel.</li></ul>
<p>Add 10–15% as a buffer for things that go wrong, such as a missed connection or a taxi instead of the bus.</p>""",
"meeting-time-finder": """
<h2>Tips for meetings across time zones</h2><ul><li>Remember the clocks change on different dates: the UK and EU change on the last Sunday of March and October, the US two to three weeks earlier and one week later.</li>
<li>Rotate early and late slots so the same people don't always lose their evenings.</li><li>Send invites from a calendar app, which converts the time for each person automatically.</li></ul>""",
"recipe-scaler": """
<h2>Scaling tips</h2><ul><li>Baking times don't scale with quantities. A larger cake in a bigger tin needs a lower temperature and longer time. Check it early.</li>
<li>Round eggs sensibly: for 1.5 eggs, beat 2 eggs and use three-quarters of the mix.</li><li>Salt, spices and yeast don't always scale exactly. Start with a little less when doubling and adjust to taste.</li></ul>""",
}
