# ---------------- Phase 3/4 of the es/ar checklist: Arabic text tools, number to words, Zakat, IVA, DNI/NIE ----------------
_AR = ("arabic.js",)
_ZI = ("zakativa.js",)

tool_page("arabic-keyboard-converter",
    "Arabic Keyboard Converter – Fix Text Typed in the Wrong Layout | etoolbox",
    "Arabic keyboard layout converter",
    "Typed a whole sentence with the keyboard on the wrong language? Paste it here to turn “hgsghl ugd;l” into “السلام عليكم”, or Arabic letters back into the English you meant. Works both ways, instantly.",
    """
  <form class="panel" data-arkb novalidate>
    <label for="kb-in">Text typed with the wrong layout</label><textarea id="kb-in" name="inp" rows="5" dir="auto" spellcheck="false">hgsghl ugd;l</textarea>
    <div class="row"><div><label for="kb-dir">Convert</label><select id="kb-dir" name="dir"><option value="auto">Detect automatically</option><option value="en2ar">English keys → Arabic letters</option><option value="ar2en">Arabic letters → English keys</option></select></div>
    <div><label class="check" style="margin-top:30px"><input type="checkbox" name="caps" checked> Ignore Caps Lock</label></div></div>
    <p class="hint">Direction: <span id="kb-which"></span></p>
    <label for="kb-out">Corrected text</label><textarea id="kb-out" rows="5" readonly></textarea>
    <div class="actions"><button type="button" class="btn" id="kb-copy">Copy</button></div>
  </form>""",
    """<h2>How it works</h2><p>Each key on a keyboard has an English letter and an Arabic letter. The converter swaps every character for the one on the same key of the standard Arabic (101) layout used by Windows, macOS and most phones with a physical keyboard. For example <strong>h</strong> is <strong>ا</strong>, <strong>g</strong> is <strong>ل</strong> and <strong>b</strong> is <strong>لا</strong>.</p>
<p>Shifted keys give the diacritics (harakat), so a capital letter typed by mistake can add a fatha or kasra. Keep <strong>Ignore Caps Lock</strong> ticked unless you meant to type them.</p>
<p>Want to remove harakat from Arabic text? Use the <a href="/remove-arabic-diacritics/">diacritics remover</a>.</p>""",
    [("Which keyboard layout does it use?", "The standard Arabic (101) layout. Some keyboards, such as the French AZERTY Arabic layout, place a few letters differently."), ("Is my text sent anywhere?", "No. The conversion happens in your browser.")],
    _AR)

tool_page("remove-arabic-diacritics",
    "Remove Arabic Diacritics (Tashkeel) Online – Strip Harakat | etoolbox",
    "Remove Arabic diacritics (tashkeel)",
    "Strip fatha, damma, kasra, sukun, shadda, tanween and Quranic marks from Arabic text in one go. Optionally remove tatweel (ـ) and unify alef, yaa and taa marbuta forms for searching and data cleaning.",
    """
  <form class="panel" data-tashkeel novalidate>
    <label for="ts-in">Arabic text</label><textarea id="ts-in" name="inp" rows="6" dir="rtl" lang="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</textarea>
    <div class="checks"><label><input type="checkbox" name="tatweel" checked> Remove tatweel (ـ)</label><label><input type="checkbox" name="alef"> Unify alef (أ إ آ → ا)</label>
    <label><input type="checkbox" name="yaa"> Final ى → ي</label><label><input type="checkbox" name="taa"> Final ة → ه</label></div>
    <label for="ts-out">Text without diacritics</label><textarea id="ts-out" rows="6" dir="rtl" lang="ar" readonly></textarea>
    <div class="actions"><button type="button" class="btn" id="ts-copy">Copy</button><span class="hint" id="ts-stat"></span></div>
  </form>""",
    """<h2>What gets removed</h2><ul><li>Short vowels: fatha, damma and kasra, and their tanween forms.</li><li>Sukun, shadda and the dagger alef (ٰ).</li><li>Small Quranic annotation marks.</li><li>Optionally, the tatweel (kashida) used to stretch words.</li></ul>
<p>The letters themselves are never changed unless you tick one of the <strong>unify</strong> options. Those are useful for search indexes, spreadsheets and matching names that are spelled in different ways.</p>""",
    [("Will it change the letters?", "No. Only the marks above and below the letters are removed, unless you tick a unify option."), ("Does it work with Quran text?", "Yes. It removes Uthmani script marks too.")],
    _AR)

tool_page("arabic-text-direction",
    "Fix Reversed Arabic Text – RTL Text Fixer & Direction Marks | etoolbox",
    "Arabic text direction fixer",
    "Arabic showing as separate, backwards letters in Photoshop, a game engine or an old app? Convert it to joined, right-to-left text those apps can show. Or add RTL marks so Arabic lines display correctly next to English and numbers.",
    """
  <form class="panel" data-textdir novalidate>
    <label for="dr-in">Your text</label><textarea id="dr-in" name="inp" rows="5" dir="auto">مرحبا بالعالم 2026</textarea>
    <label for="dr-mode">What do you need?</label><select id="dr-mode" name="mode">
      <option value="fix">Fix for apps without Arabic support (join letters, reverse)</option>
      <option value="rlm">Add a right-to-left mark (RLM) to each line</option>
      <option value="rli">Isolate each line as right-to-left</option>
      <option value="lri">Isolate each line as left-to-right</option>
      <option value="strip">Remove all direction marks</option></select>
    <label class="check" id="dr-marks"><input type="checkbox" name="marks"> Keep harakat</label>
    <label for="dr-out">Result</label><textarea id="dr-out" rows="5" readonly></textarea>
    <div class="actions"><button type="button" class="btn" id="dr-copy">Copy</button></div>
  </form>""",
    """<h2>Which option should I use?</h2><ul><li><strong>Fix for apps without Arabic support</strong> turns letters into their joined forms (initial, middle, final) and reverses the line. Use it for Photoshop without the Middle Eastern features, Unity, older video editors and LED signs.</li><li><strong>RLM</strong> and <strong>isolate</strong> add invisible Unicode marks. They help when punctuation or numbers jump to the wrong end of a line in messages, captions and spreadsheets.</li><li><strong>Remove all direction marks</strong> cleans invisible characters out of copied text.</li></ul>
<p>Don't use the fixed text in apps that already support Arabic, such as Word, browsers and phones: it will show backwards there.</p>""",
    [("Why does Arabic appear as separate letters?", "Some apps don't join Arabic letters or lay them out right to left. The fixer does both, so they show correctly."), ("Are the direction marks visible?", "No. They are invisible Unicode characters that tell apps which way to lay out text.")],
    _AR)

tool_page("number-to-words",
    "Number to Words Converter – English, Spanish & Arabic, for Cheques | etoolbox",
    "Number to words converter",
    "Write any number or amount in words for cheques, invoices and contracts, in English, Spanish or Arabic. Supports pounds, euros, dollars, Mexican pesos, riyals, dirhams and Egyptian pounds, with pence, céntimos and halalas.",
    """
  <form class="panel" data-numwords novalidate>
    <div class="row3"><div><label for="nw-num">Number</label><input type="text" id="nw-num" name="num" inputmode="decimal" value="1250.75" autocomplete="off"></div>
    <div><label for="nw-lang">Language</label><select id="nw-lang" name="lang"><option value="en">English</option><option value="es">Español</option><option value="ar">العربية</option></select></div>
    <div><label for="nw-cur">Currency</label><select id="nw-cur" name="cur"></select></div></div>
    <div id="nw-out" class="words-out" aria-live="polite"></div>
    <div class="actions"><button type="button" class="btn" id="nw-copy">Copy</button></div>
  </form>""",
    """<h2>Good to know</h2><ul><li><strong>English</strong> uses British style, with “and” after hundreds: one hundred and five.</li><li><strong>Spanish</strong> follows RAE rules: veintiún euros, un millón de euros, and mil millones for a billion. Choose Mexican pesos for cheque style (… pesos 50/100 M.N.).</li><li><strong>Arabic</strong> uses the formal style for cheques and invoices, “فقط … لا غير”, with the correct dual and plural forms of the currency.</li></ul>
<p>Always check the words against the figures before you sign a cheque or contract.</p>""",
    [("How big a number can it write?", "Up to 999 trillion, with up to two decimal places for currencies."), ("Can I type Arabic numerals?", "Yes. Eastern Arabic digits such as ١٢٣ work too.")],
    _AR)

tool_page("zakat-calculator",
    "Zakat Calculator 2026 – Cash, Gold, Silver & Savings | etoolbox",
    "Zakat calculator",
    "Work out the zakat due on your cash, gold, silver, investments and business stock. Enter today's gold and silver prices, choose the gold or silver nisab, and see your zakat at 2.5%. Works in any currency.",
    """
  <div class="gen">
    <form class="panel" data-zakatcalc autocomplete="off" novalidate>
      <p class="hint">Enter amounts in your own currency. Leave anything that doesn't apply empty.</p>
      <div class="row"><div><label for="zk-gp">Gold price per gram today</label><input type="text" id="zk-gp" name="goldPrice" inputmode="decimal" placeholder="e.g. 105"></div>
      <div><label for="zk-sp">Silver price per gram today</label><input type="text" id="zk-sp" name="silverPrice" inputmode="decimal" placeholder="e.g. 1.25"></div></div>
      <label for="zk-basis">Nisab based on</label><select id="zk-basis" name="basis"><option value="silver">Silver: 595 grams (lower threshold)</option><option value="gold">Gold: 85 grams</option></select>
      <h3>Your assets</h3>
      <label for="zk-cash">Cash at home and in bank accounts</label><input type="text" id="zk-cash" name="cash" inputmode="decimal">
      <div class="row"><div><label for="zk-gg">Gold you own (grams)</label><input type="text" id="zk-gg" name="goldGrams" inputmode="decimal"></div>
      <div><label for="zk-sg">Silver you own (grams)</label><input type="text" id="zk-sg" name="silverGrams" inputmode="decimal"></div></div>
      <label for="zk-inv">Shares, funds and other investments</label><input type="text" id="zk-inv" name="invest" inputmode="decimal">
      <label for="zk-bus">Business stock and trade goods</label><input type="text" id="zk-bus" name="business" inputmode="decimal">
      <label for="zk-owed">Money owed to you that you expect to get back</label><input type="text" id="zk-owed" name="owed" inputmode="decimal">
      <h3>Deductions</h3>
      <label for="zk-debt">Debts and bills due now</label><input type="text" id="zk-debt" name="debts" inputmode="decimal">
    </form>
    <div class="panel preview"><div id="zk-out" class="calc-out" aria-live="polite"></div>
      <p class="note">Calculated on your device. We don't store prices or amounts.</p></div>
  </div>""",
    """<h2>How it's worked out</h2><ol><li>Your gold and silver are valued at the prices you enter.</li><li>Everything is added up, and debts due now are taken away.</li><li>If the result is at or above the <strong>nisab</strong> and you have held it for one lunar (Hijri) year, zakat is 2.5% (one fortieth) of it.</li></ol>
<h2>Gold or silver nisab?</h2><p>The nisab is 85 grams of gold or 595 grams of silver. Scholars differ on which to use for cash and savings. The silver nisab is much lower, so more people pass it and more is given to those in need. Many charities recommend it for that reason. Others use gold because its value is more stable. Follow the scholar or organisation you trust.</p>
<p class="note">Some organisations use slightly different weights, such as 87.48 g of gold and 612.36 g of silver. This calculator gives general guidance only. For property, pensions, business partnerships or anything you're unsure about, ask a qualified scholar.</p>
<p>Need the Hijri date your zakat year ends? Use the <a href="/hijri-date-converter/">Hijri date converter</a>.</p>""",
    [("Why do I have to enter the gold and silver prices?", "Prices change every day and differ by country and currency. Enter today's price per gram from a local dealer or bank so the nisab is right for you."),
     ("Is jewellery included?", "Scholars differ on gold and silver jewellery worn regularly. Include it if your school of thought does. Gemstones and other personal belongings are not usually included."),
     ("Is my information saved?", "No. Everything is worked out in your browser.")],
    _ZI)

tool_page("iva-calculator",
    "IVA Calculator – Add or Remove Spanish & Mexican VAT | etoolbox",
    "IVA calculator (Spain & Mexico)",
    "Add IVA to a price or take it out of a total. Covers Spain's 21%, 10% and 4% rates and Mexico's 16% general rate and 8% border-region rate, or any other rate.",
    """
  <div class="gen">
    <form class="panel" data-ivacalc autocomplete="off" novalidate>
      <label for="iv-amount">Amount</label><input type="text" id="iv-amount" name="amount" inputmode="decimal" value="100">
      <div class="row"><div><label for="iv-country">Country</label><select id="iv-country" name="country"><option value="es">Spain</option><option value="mx">Mexico</option></select></div>
      <div><label for="iv-rate">IVA rate</label><select id="iv-rate" name="rate"></select></div></div>
      <div id="iv-custom" hidden><label for="iv-c">Rate (%)</label><input type="text" id="iv-c" name="custom" inputmode="decimal" value="7"></div>
      <label>The amount</label>""" + seg("mode", [("add", "Doesn't include IVA (add it)"), ("remove", "Includes IVA (take it out)")], "add") + """
      <p class="hint" id="iv-mx" hidden>The 8% rate only applies to businesses registered for the northern or southern border-region tax incentive.</p>
    </form>
    <div class="panel preview"><div id="iv-out" class="calc-out" aria-live="polite"></div>
      <p class="note">Calculated on your device. Rounded to 2 decimal places.</p></div>
  </div>""",
    """<h2>IVA rates</h2><ul><li><strong>Spain:</strong> 21% general rate, 10% reduced rate (for example hospitality and some food) and 4% super-reduced rate (for example bread, milk, books and medicines). The Canary Islands use IGIC instead, and Ceuta and Melilla use IPSI.</li><li><strong>Mexico:</strong> 16% general rate. Registered businesses in the northern and southern border regions can apply 8% under the tax incentive, which has been extended to 2026.</li></ul>
<h2>The formulas</h2><p>Adding IVA: total = amount × (1 + rate ÷ 100). Taking it out: amount before IVA = total ÷ (1 + rate ÷ 100).</p><p>Charging UK VAT instead? Use the <a href="/vat-calculator/">VAT calculator</a>.</p>""",
    [("How do I remove 21% IVA from a price?", "Divide the price by 1.21. For example, €121 including IVA is €100 before IVA plus €21 of IVA."),
     ("Does this work for invoices?", "It gives you the figures. Check which rate applies to your product or service with the tax authority (AEAT in Spain, SAT in Mexico).")],
    _ZI)

tool_page("dni-nie-validator",
    "DNI & NIE Validator – Check the Letter of a Spanish ID | etoolbox",
    "DNI & NIE letter checker",
    "Check whether a Spanish DNI or NIE number is valid, or work out its control letter from the numbers. Instant, and the number never leaves your browser.",
    """
  <form class="panel" data-dnicheck autocomplete="off" novalidate>
    <label for="dn-id">DNI or NIE</label><input type="text" id="dn-id" name="id" value="12345678Z" autocapitalize="characters" spellcheck="false" style="font-size:1.3rem;letter-spacing:.06em">
    <p id="dn-out" class="dni-res" aria-live="polite"></p>
  </form>""",
    """<h2>How the letter is worked out</h2><p>The control letter is the remainder when the number is divided by 23, looked up in the table TRWAGMYFPDXBNJZSQVHLCKE. For an NIE, the first letter is replaced by a number first: X = 0, Y = 1, Z = 2.</p>
<p>A correct letter only means the number is well formed. It doesn't prove that the document exists or belongs to anyone. The example 12345678Z is not a real person's number.</p>""",
    [("Is the number sent anywhere?", "No. The check runs in your browser and nothing is stored."), ("Can I enter it with spaces or dashes?", "Yes. Spaces, dots and dashes are ignored.")],
    _ZI)
