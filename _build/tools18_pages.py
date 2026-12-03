# ---------------- Text cleaning, reverse text, HTML formatter (Phase 2 of the es/ar checklist) ----------------
_TC = ("textclean.js",)

tool_page("remove-extra-spaces",
    "Remove Extra Spaces & Line Breaks – Clean Up Text Online | etoolbox",
    "Remove extra spaces",
    "Clean up text pasted from PDFs, emails and websites: remove double spaces, line breaks, empty lines, tabs and invisible characters, and trim each line. The result updates as you type, and nothing leaves your browser.",
    """
  <form class="panel" data-tclean novalidate>
    <label for="tc-in">Your text</label><textarea id="tc-in" name="inp" rows="7" dir="auto" placeholder="Paste your text here…">This   text  has    too many   spaces .

And   extra    empty lines ,  pasted from a PDF.</textarea>
    <div class="checks"><label><input type="checkbox" name="spaces" checked> Remove double spaces</label><label><input type="checkbox" name="trim" checked> Trim each line</label><label><input type="checkbox" name="empty"> Remove empty lines</label>
    <label><input type="checkbox" name="breaks"> Join lines (remove line breaks)</label><label><input type="checkbox" name="tabs" checked> Tabs to spaces</label><label><input type="checkbox" name="nbsp" checked> Fix invisible characters</label><label><input type="checkbox" name="punct" checked> Remove spaces before punctuation</label></div>
    <label for="tc-out">Clean text</label><textarea id="tc-out" rows="7" dir="auto" readonly></textarea>
    <div class="actions"><button type="button" class="btn" id="tc-copy">Copy</button><span class="hint" id="tc-stat"></span></div>
  </form>""",
    """<h2>When to use it</h2><ul><li><strong>Text copied from a PDF</strong> often has a line break at the end of every line. Tick <strong>Join lines</strong>.</li><li><strong>Text from websites and emails</strong> can contain non-breaking and zero-width spaces that break searches and spreadsheets. <strong>Fix invisible characters</strong> removes them.</li><li><strong>Typed text</strong> often has double spaces after full stops.</li></ul>
<p>Works with any language, including Arabic punctuation (، ؛ ؟). Need to change capital letters? Use the <a href="/case-converter/">case converter</a>.</p>""",
    [("Will it change my words?", "No. It only changes spaces, line breaks and invisible characters."), ("Is my text sent anywhere?", "No. Everything happens in your browser.")],
    _TC)

tool_page("reverse-text",
    "Reverse Text Generator – Backwards Text, Words or Lines | etoolbox",
    "Reverse text",
    "Write text backwards, reverse the order of words or lines, or flip each word in place. Handles emoji and accented letters correctly. Free and instant.",
    """
  <form class="panel" data-treverse novalidate>
    <label for="rv-in">Your text</label><textarea id="rv-in" name="inp" rows="6" dir="auto">Hello world! 👋
Second line</textarea>
    <label for="rv-mode">Reverse</label><select id="rv-mode" name="mode"><option value="chars">Whole text, letter by letter</option><option value="words">Word order</option><option value="each">Each word in place</option><option value="lines">Line order</option></select>
    <label for="rv-out">Result</label><textarea id="rv-out" rows="6" dir="auto" readonly></textarea>
    <div class="actions"><button type="button" class="btn" id="rv-copy">Copy</button></div>
  </form>""",
    """<h2>Ideas</h2><ul><li>Make puzzles, secret messages and social media posts.</li><li>Reverse a list by flipping the <strong>line order</strong>.</li><li>Check palindromes: a palindrome reads the same backwards.</li></ul>""",
    [("Does it work with emoji?", "Yes. Emoji, flags and accented letters stay whole instead of breaking into symbols."), ("Is it free?", "Yes, and it works in your browser.")],
    _TC)

tool_page("html-formatter",
    "HTML Formatter & Beautifier – Format or Minify HTML Online | etoolbox",
    "HTML formatter",
    "Tidy messy HTML into clean, indented code, or minify it to one line to make pages smaller. Keeps the contents of pre, script, style and textarea exactly as they were. Runs in your browser.",
    """
  <form class="panel" data-htmlfmt novalidate>
    <label for="hf-in">HTML</label><textarea id="hf-in" name="inp" rows="8" class="mono" spellcheck="false"><div class="card"><h2>Title</h2><p>Some <strong>bold</strong> text and a <a href="/">link</a>.</p><ul><li>One</li><li>Two</li></ul><img src="a.png" alt=""></div></textarea>
    <div class="row3"><div><label for="hf-mode">Style</label><select id="hf-mode" name="mode"><option value="fmt">Format (beautify)</option><option value="min">Minify</option></select></div>
    <div><label for="hf-ind">Indent</label><select id="hf-ind" name="indent"><option value="2">2 spaces</option><option value="4">4 spaces</option><option value="tab">Tab</option></select></div>
    <div><label class="check" style="margin-top:30px"><input type="checkbox" name="comments" checked> Keep comments when minifying</label></div></div>
    <label for="hf-out">Result</label><textarea id="hf-out" rows="14" class="mono" readonly></textarea>
    <div class="actions"><button type="button" class="btn" id="hf-copy">Copy</button><span class="hint" id="hf-stat"></span></div>
  </form>""",
    """<h2>What it does</h2><ul><li>Puts each block element (div, p, ul, li, table…) on its own line, indented to show the structure.</li><li>Keeps inline elements such as strong, a and span inside their line of text.</li><li>Leaves pre, textarea, script and style contents unchanged, so code and preformatted text aren't broken.</li></ul>
<p>The formatter only changes whitespace. It doesn't fix invalid HTML. Formatting JSON instead? Use the <a href="/json-formatter/">JSON formatter</a>.</p>""",
    [("Is my code uploaded?", "No. Formatting happens in your browser."), ("Will minifying break my page?", "It removes spaces between tags, which is safe for nearly all pages. Check inline layouts that rely on a space between elements.")],
    _TC)
