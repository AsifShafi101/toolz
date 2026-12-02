# ---------------- Hijri ↔ Gregorian date converter ----------------
tool_page("hijri-date-converter",
    "Hijri Date Converter – Islamic to Gregorian Calendar & Back | etoolbox",
    "Hijri ↔ Gregorian date converter",
    "Convert any date between the Islamic (Hijri) calendar and the Gregorian calendar, using the Umm al-Qura calendar of Saudi Arabia. See today's Hijri date, the weekday, and when every month of a Hijri year begins.",
    """
  <form class="panel" data-hijri-conv novalidate>
    <p class="hj-today">Today: <span id="hj-today"></span></p>
    <h3>Gregorian to Hijri</h3>
    <label for="hj-g">Gregorian date</label><input type="date" id="hj-g" name="gdate" min="1883-01-01" max="2174-12-31">
    <div class="calc-out" id="hj-out1" aria-live="polite"></div>
    <h3>Hijri to Gregorian</h3>
    <div class="row3"><div><label for="hj-d">Day</label><input type="number" id="hj-d" name="hd" min="1" max="30" inputmode="numeric"></div>
    <div><label for="hj-m">Month</label><select id="hj-m" name="hm"></select></div>
    <div><label for="hj-y">Year</label><input type="number" id="hj-y" name="hy" min="1300" max="1600" inputmode="numeric"></div></div>
    <div class="calc-out" id="hj-out2" aria-live="polite"></div>
    <h3 id="hj-year-h"></h3>
    <table class="sal-table hj-table"><thead><tr><th>Month</th><th>Starts on</th><th>Days</th></tr></thead><tbody id="hj-year"></tbody></table>
  </form>""",
    """<h2>About the Hijri calendar</h2><p>The Islamic calendar is lunar: each month begins with the new crescent moon and lasts 29 or 30 days, so a Hijri year has 354 or 355 days, about 11 days fewer than a Gregorian year. That's why Ramadan and Eid move earlier each year.</p>
<p>This converter uses the <strong>Umm al-Qura</strong> calendar, the official calendar of Saudi Arabia, which is calculated in advance from astronomical data.</p>
<p class="note">Many countries and communities start Ramadan, Eid and other months by sighting the moon, so the actual date where you live can differ by a day or two. Check with your local mosque or religious authority for important dates.</p>""",
    [("What is today's Hijri date?", "It's shown at the top of the converter, worked out from your device's date."),
     ("Why does my mosque's date differ by a day?", "This tool follows the Umm al-Qura calendar. Where months begin with a local moon sighting, the date can be a day or two different."),
     ("Which years can I convert?", "Hijri years 1300 to 1600, which is roughly 1883 to 2174 in the Gregorian calendar.")],
    ("hijri.js",))
