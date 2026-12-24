# ---------------- Cards & invitations (Dec 2026): wedding, Nikah/Shadi, birthday + /cards/ hub ----------------
_CJ = ("cards.js",)

def _cd_app(kind, fields, occ=""):
    return f"""
<div class="cd-app" data-cards="{kind}"{f' data-occ="{occ}"' if occ else ""}>
  <form id="cd-form" class="panel cd-form" novalidate>
    <h3 class="pc-step"><b>1</b> Choose a design</h3>
    <div class="cd-filter" id="cd-filter"></div>
    <div class="cd-gal" id="cd-gal" aria-label="Designs"></div>
    <h3 class="pc-step"><b>2</b> Colours and size</h3>
    <div class="cd-palrow"><div class="cd-pal" id="cd-pal"></div><span class="hint" id="cd-palname"></span></div>
    <label>More colours <span class="hint">(work with any design)</span></label>
    <div class="cd-themes" id="cd-themes"></div>
    <label>Animation <span class="hint">(plays in the preview and in the video)</span></label>
    <div class="cd-filter" id="cd-fx"></div>
    <label for="cd-size">Card size</label>
    <select id="cd-size"><option value="portrait">5 × 7 in card (2743 × 3840 px)</option><option value="a5">A5 card (2716 × 3840 px)</option><option value="square">Square, for WhatsApp &amp; Instagram (3840 × 3840 px)</option><option value="story">Story / status 9:16 (2160 × 3840 px)</option></select>
    <h3 class="pc-step"><b>3</b> Your details</h3>
    {fields}
    <h3 class="pc-step"><b>4</b> Make it yours <span class="cd-protag">PRO</span></h3>
    <p class="hint cd-pro-note">Pro unlocks your own colours and fonts, a photo, text size and position, a print-ready PDF and no credit line. <a href="/pricing/">See Pro →</a></p>
    <fieldset class="cd-pro locked" disabled>
      <div class="row3"><div><label for="pro-bg">Background</label><input type="color" id="pro-bg" name="pro_bg" value="#f8f3ea"></div>
      <div><label for="pro-ink">Text</label><input type="color" id="pro-ink" name="pro_ink" value="#3b3128"></div>
      <div><label for="pro-acc">Accent / gold</label><input type="color" id="pro-acc" name="pro_acc" value="#b08a3e"></div></div>
      <label for="pro-font">Fonts</label>
      <select id="pro-font" name="pro_font"><option value="">Design's own fonts</option><option value="classic">Classic script (Great Vibes + Cormorant)</option><option value="elegant">Elegant calligraphy (Pinyon Script)</option><option value="modern">Modern serif (Playfair + Montserrat)</option><option value="royal">Royal capitals (Cinzel)</option><option value="playful">Playful rounded (Fredoka)</option></select>
      <div class="row"><div><label for="pro-photo">Photo</label><input type="file" id="pro-photo" accept="image/*"></div>
      <div><label for="pro-shape">Photo frame</label><select id="pro-shape" name="pro_shape"><option value="circle">Circle</option><option value="arch">Arch</option></select></div></div>
      <div class="row"><div><label for="pro-scale">Text size</label><input type="range" id="pro-scale" name="pro_scale" min="80" max="125" value="100"></div>
      <div><label for="pro-shift">Move text up / down</label><input type="range" id="pro-shift" name="pro_shift" min="-10" max="10" value="0"></div></div>
      <label class="check"><input type="checkbox" name="pro_credit"> Remove the small “Made free at etoolbox.co.uk” line</label>
      <button type="button" class="btn secondary small" id="pro-reset">Reset to the design</button>
    </fieldset>
  </form>
  <div class="cd-side">
    <div class="cd-stage"><canvas id="cd-canvas" aria-label="Card preview"></canvas>
      <button type="button" class="cd-ctl" id="cd-play" aria-label="Pause animation">❚❚</button>
      <button type="button" class="cd-ctl cd-ctl2" id="cd-full" aria-label="Full screen preview">⛶</button></div>
    <div class="cd-actions">
      <button type="button" class="btn" id="cd-png">⬇ Download 4K PNG</button>
      <button type="button" class="btn secondary" id="cd-jpg">4K JPG</button>
      <button type="button" class="btn secondary" id="cd-vid">🎬 Video</button>
      <button type="button" class="btn secondary" id="cd-share">Share</button>
      <button type="button" class="btn secondary" id="cd-pdf">Print PDF <span class="cd-protag">PRO</span></button>
    </div>
    <p class="hint" id="cd-status" role="status">Every design is free to download in 4K, or as an animated video for WhatsApp status. Your details stay on this device.</p>
    <div class="cd-ecard">
      <h3>💌 Send as an animated e-card</h3>
      <p class="hint">Your card arrives in an envelope with a wax seal. One tap opens it: the card slides out, the animation plays and gentle music starts. The card is stored inside the link itself, so nothing is uploaded; anyone with the link can open it.</p>
      <div class="row"><div><label for="cd-envname">Name on the envelope</label><input type="text" id="cd-envname" maxlength="40" placeholder="e.g. Grandma"></div>
      <div><span class="lbl">Envelope colour</span><div class="cd-envs" id="cd-envs"></div></div></div>
      <label class="check"><input type="checkbox" id="cd-music" checked> Play gentle music when it opens</label>
      <div class="cd-actions"><button type="button" class="btn" id="cd-ecard-share">💌 Send e-card link</button><button type="button" class="btn secondary" id="cd-ecard-copy">Copy link</button><a class="btn secondary" id="cd-ecard-preview" href="/cards/open/" target="_blank" rel="noopener">Preview</a></div>
      <label class="check"><input type="checkbox" id="cd-vid-env" checked> Start the 🎬 video with the envelope opening</label>
    </div>
  </div>
</div>"""

_W_FIELDS = """
<label for="inv">Opening line</label><input type="text" id="inv" name="inv" value="Together with their families" maxlength="80">
<div class="row"><div><label for="n1">First name(s)</label><input type="text" id="n1" name="n1" value="Amelia Rose" maxlength="40"></div>
<div><label for="n2">Second name(s)</label><input type="text" id="n2" name="n2" value="James Edward" maxlength="40"></div></div>
<div class="row"><div><label for="amp">Joining word</label><select id="amp" name="amp"><option>&amp;</option><option>and</option><option>+</option></select></div>
<div><label for="req">Invitation line</label><input type="text" id="req" name="req" value="request the pleasure of your company at their wedding" maxlength="90"></div></div>
<div class="row"><div><label for="date">Date</label><input type="date" id="date" name="date" value="2027-06-12"></div>
<div><label for="time">Time</label><input type="time" id="time" name="time" value="14:00"></div></div>
<label for="venue">Venue</label><input type="text" id="venue" name="venue" value="The Orangery" maxlength="60">
<label for="addr">Address</label><input type="text" id="addr" name="addr" value="Kensington Gardens, London W8" maxlength="80">
<label for="extra">Extra line</label><input type="text" id="extra" name="extra" value="Reception and dinner to follow" maxlength="80">
<label for="rsvp">RSVP</label><input type="text" id="rsvp" name="rsvp" value="RSVP by 1 May · 07700 900123" maxlength="80">"""

_N_FIELDS = """
<label class="check"><input type="checkbox" name="bism" checked> Bismillah in Arabic at the top</label>
<label class="check"><input type="checkbox" name="bismtr"> Add the English meaning under it</label>
<div class="row"><div><label for="ev">Event</label><select id="ev" name="ev">
<option value="nikah" data-head="Nikah Ceremony">Nikah</option><option value="shadi" data-head="Shadi Celebration">Shadi (wedding)</option><option value="walima" data-head="Walima Reception">Walima</option><option value="mehndi" data-head="Mehndi Night">Mehndi</option><option value="barat" data-head="Barat">Barat</option><option value="rukhsati" data-head="Rukhsati">Rukhsati</option><option value="engagement" data-head="Engagement">Engagement (Mangni)</option><option value="custom" data-head="">Other…</option></select></div>
<div data-evcustom hidden><label for="evcustom">Event name</label><input type="text" id="evcustom" name="evcustom" maxlength="40" placeholder="e.g. Dholki"></div></div>
<label for="intro">Opening line</label><input type="text" id="intro" name="intro" value="With the blessings of Allah, we request the honour of your presence at the" maxlength="100">
<div class="row"><div><label for="n1">Bride's name</label><input type="text" id="n1" name="n1" value="Ayesha Khan" maxlength="40"></div>
<div><label for="p1">Bride's family</label><input type="text" id="p1" name="p1" value="daughter of Mr &amp; Mrs Tariq Khan" maxlength="70"></div></div>
<div class="row"><div><label for="n2">Groom's name</label><input type="text" id="n2" name="n2" value="Omar Malik" maxlength="40"></div>
<div><label for="p2">Groom's family</label><input type="text" id="p2" name="p2" value="son of Mr &amp; Mrs Imran Malik" maxlength="70"></div></div>
<div class="row"><div><label for="amp">Joining word</label><select id="amp" name="amp"><option>&amp;</option><option>with</option><option>and</option></select></div>
<div><label for="date">Date</label><input type="date" id="date" name="date" value="2027-06-12"></div></div>
<label class="check"><input type="checkbox" name="hijri" checked> Show the Islamic (Hijri) date too</label>
<div class="row"><div><label for="time">Time</label><input type="time" id="time" name="time" value="15:00"></div>
<div><label for="venue">Venue</label><input type="text" id="venue" name="venue" value="Grand Banqueting Hall" maxlength="60"></div></div>
<label for="addr">Address</label><input type="text" id="addr" name="addr" value="Leeds Road, Bradford BD1" maxlength="80">
<label for="extra">Extra line</label><input type="text" id="extra" name="extra" value="Dinner will be served after the Nikah" maxlength="80">
<label for="rsvp">RSVP</label><input type="text" id="rsvp" name="rsvp" value="RSVP Mr Tariq Khan · 07700 900456" maxlength="80">"""

_B_FIELDS = """
<div class="seg" role="radiogroup" aria-label="Card or invitation"><label><input type="radio" name="mode" value="card" checked><span>Birthday card</span></label><label><input type="radio" name="mode" value="invite"><span>Party invitation</span></label></div>
<div class="row"><div><label for="name">Name</label><input type="text" id="name" name="name" value="Sophie" maxlength="40"></div>
<div><label for="age">Age <span class="hint">(optional)</span></label><input type="number" id="age" name="age" value="30" min="1" max="120"></div></div>
<div data-card><label for="head">Heading</label><input type="text" id="head" name="head" value="Happy Birthday" maxlength="40">
<label for="msg">Message</label><textarea id="msg" name="msg" rows="3" maxlength="220">Wishing you a year full of laughter, adventure and everything that makes you smile.</textarea>
<label for="from">From</label><input type="text" id="from" name="from" value="With love, Mum &amp; Dad" maxlength="60"></div>
<div data-inv hidden><label for="ihead">Heading</label><input type="text" id="ihead" name="ihead" value="You're invited" maxlength="40">
<label for="sub">Line under the heading</label><input type="text" id="sub" name="sub" value="Join us to celebrate" maxlength="60">
<div class="row"><div><label for="date">Date</label><input type="date" id="date" name="date" value="2027-03-20"></div>
<div><label for="time">Start time</label><input type="time" id="time" name="time" value="19:00"></div></div>
<div class="row"><div><label for="endtime">End time</label><input type="time" id="endtime" name="endtime" value="23:00"></div>
<div><label for="venue">Venue</label><input type="text" id="venue" name="venue" value="The Garden Rooms" maxlength="60"></div></div>
<label for="addr">Address</label><input type="text" id="addr" name="addr" value="12 High Street, Manchester M1" maxlength="80">
<label for="imsg">Extra line</label><input type="text" id="imsg" name="imsg" value="Drinks, dinner and dancing" maxlength="80">
<label for="rsvp">RSVP</label><input type="text" id="rsvp" name="rsvp" value="RSVP to Tom · 07700 900789" maxlength="80"></div>"""

_FONT_PRELOAD = '<link rel="preload" href="/assets/fonts/cards/great-vibes.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="/assets/fonts/cards/cormorant-500.woff2" as="font" type="font/woff2" crossorigin>\n'

tool_page("wedding-invitation-maker",
    "Wedding Invitation Maker – Free 4K Invitation Cards | etoolbox",
    "Wedding invitation maker",
    "Design a wedding invitation in minutes: choose from modern, abstract, art deco, botanical and vintage designs, add your names, date and venue, and download it free in 4K. Print it or send it on WhatsApp. Nothing is uploaded.",
    _cd_app("wedding", _W_FIELDS),
    """<h2>How to make your wedding invitation</h2>
<ol class="steps"><li><strong>Pick a design.</strong> Filter by style: modern, abstract, art deco, minimal, antique or royal.</li>
<li><strong>Choose the colours</strong> from each design's colourways, and the size: a 5×7 card, A5, a square for WhatsApp and Instagram, or a 9:16 story.</li>
<li><strong>Type your details.</strong> The preview updates as you type, and long names shrink to fit.</li>
<li><strong>Download in 4K</strong> as a PNG or JPG, or as an <strong>8-second animated video</strong> with gold shimmer, sparkles or falling petals, perfect for WhatsApp status. Or share it straight from your phone.</li></ol>
<h2>What to write on a wedding invitation</h2>
<p>A traditional UK invitation names who is hosting (“Together with their families” or the bride's parents), the couple's names, the date written out in full, the time, the venue and its address, and an RSVP date. Add a line about the reception if guests are invited for the whole day. If you're inviting some guests to the evening only, make a second version with an “evening reception” line and the later time.</p>
<h2>Printing tips</h2>
<ul><li>The 5×7 in size (127 × 178 mm) fits a standard C6 or 5×7 envelope. A5 fits a C5 envelope.</li>
<li>Our 4K files are 2743 × 3840 pixels, which is about 550 dpi at 5×7 in: sharp enough for any printer or print shop.</li>
<li>Print on 300–350 gsm card for a premium feel. Pro members also get a print-ready PDF.</li></ul>
<p>Planning a Muslim wedding? Try the <a href="/nikah-card-maker/">Nikah and Shadi card maker</a>, with Bismillah in Arabic and the Hijri date.</p>""",
    [("Is the wedding invitation maker really free?", "Yes. Every design can be edited and downloaded in 4K for free. Pro adds extras like your own colours, fonts, a photo and a print-ready PDF."),
     ("Can I print the invitations?", "Yes. Download the 4K PNG or JPG and print it at home or at a print shop. At 5×7 in the image is about 550 dpi, so text and gold details stay sharp."),
     ("Can I send the invitation on WhatsApp?", "Yes. Choose the square or story size, then use Share on your phone, or download the image and send it."),
     ("Are my details uploaded anywhere?", "No. The card is drawn in your browser and your details stay on your device.")],
    _CJ, _FONT_PRELOAD)

tool_page("nikah-card-maker",
    "Nikah Card Maker – Free Islamic Wedding & Shadi Cards | etoolbox",
    "Nikah and Shadi card maker",
    "Make a beautiful Nikah, Shadi, Walima or Mehndi invitation for free. Islamic arch, geometric, Mughal and crescent designs with Bismillah in Arabic and the Hijri date. Download in 4K, print or share on WhatsApp.",
    _cd_app("nikah", _N_FIELDS),
    """<h2>Invitations for every Muslim wedding event</h2>
<p>Choose the event and the heading changes for you: <strong>Nikah</strong>, <strong>Shadi</strong>, <strong>Walima</strong>, <strong>Mehndi</strong>, <strong>Barat</strong>, <strong>Rukhsati</strong> or <strong>Engagement (Mangni)</strong>, or type your own, such as Dholki. Make one card for each event in the same design so they match as a set.</p>
<h2>Designs</h2>
<ul><li><strong>Mihrab Arch</strong> and <strong>Arabesque Medallion</strong>: pointed Islamic arches and geometric star patterns.</li>
<li><strong>Emerald Girih</strong>: deep emerald with gold eight-point stars.</li>
<li><strong>Mughal Jharokha</strong>: a scalloped Mughal arch in crimson, rani pink or marigold, ideal for a Shadi or Barat.</li>
<li><strong>Crescent Night</strong>: a crescent moon and lanterns on a night sky.</li>
<li><strong>Mehndi Mandala</strong>: henna-style mandalas in green and marigold.</li>
<li><strong>Pearl Calligraphy</strong>: a minimal card with a large Bismillah in Ruqaa calligraphy.</li></ul>
<h2>Bismillah and the Hijri date</h2>
<p>Tick the box to add <span lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span> at the top, with the English meaning underneath if you like. The Islamic date is worked out from your date using the Umm al-Qura calendar; it can differ by a day from your local moon sighting, so check it with your masjid.</p>
<p>Out of respect, please don't throw away printed cards that carry the Bismillah: many families prefer to send digital cards on WhatsApp, or ask guests to recycle them respectfully.</p>""",
    [("Can I make a Walima or Mehndi card?", "Yes. Choose Walima, Mehndi, Barat, Rukhsati or Engagement from the Event list, or pick Other and type any event name."),
     ("Does it show the Islamic date?", "Yes. Tick “Show the Islamic (Hijri) date” and it's added under the date, calculated with the Umm al-Qura calendar."),
     ("Can I write the names in Urdu or Arabic?", "The headings and Bismillah support Arabic script. For the names, type them in English for the best look in these fonts."),
     ("Is it free?", "Yes. All designs are free to download in 4K. Pro adds your own colours and fonts, a photo, print PDF and no credit line.")],
    _CJ, _FONT_PRELOAD + '<link rel="preload" href="/assets/fonts/cards/amiri-ar-700.woff2" as="font" type="font/woff2" crossorigin>\n')

tool_page("birthday-card-maker",
    "Birthday Card Maker – Free Printable Cards & Invites | etoolbox",
    "Birthday card and invitation maker",
    "Make a birthday card or party invitation for free: confetti, balloons, neon, Memphis, golden milestone and kids' designs. Add a name, age and message, then download in 4K or share it.",
    _cd_app("birthday", _B_FIELDS),
    """<h2>Cards and party invitations</h2>
<p>Switch between <strong>Birthday card</strong> (a greeting with a message and who it's from) and <strong>Party invitation</strong> (date, time, venue and RSVP). Add the age to get “30th”, “21st” or “1st” written correctly, and the Golden Milestone design shows the number large in gold.</p>
<h2>Ideas for what to write</h2>
<ul><li>“Wishing you a year full of laughter, adventure and everything that makes you smile.”</li>
<li>“Here's to another trip around the sun. Have the best day!”</li>
<li>For a milestone: “Thirty and thriving. Happy birthday!”</li>
<li>For a child: “Hip hip hooray, it's your birthday today!”</li></ul>
<p>Sending it digitally? The square and story sizes look great on WhatsApp, Instagram and Facebook. On a phone, the Share button sends the image straight to your apps.</p>""",
    [("Can I make a birthday party invitation?", "Yes. Choose “Party invitation”, then add the date, time, venue and an RSVP line."),
     ("Is it free to download?", "Yes, every design downloads free in 4K as a PNG or JPG."),
     ("Can I add a photo?", "With Pro you can add a photo in a circle or arch frame, change the colours and fonts, and remove the credit line.")],
    _CJ, _FONT_PRELOAD.replace("great-vibes", "fredoka-600"))


def _er_fields(kind):
    eid = kind == "eid"
    heroes = (["عيد مبارك", "عيد سعيد", "تقبل الله منا ومنكم", "كل عام وأنتم بخير"] if eid else ["رمضان كريم", "رمضان مبارك", "كل عام وأنتم بخير"])
    hero = "".join(f'<option{" selected" if i == 0 else ""}>{h}</option>' for i, h in enumerate(heroes))
    d = dict(greet="Eid Mubarak" if eid else "Ramadan Mubarak", year="Eid al-Fitr 1448 · 2027" if eid else "Ramadan 1448 · 2027",
             msg=("May Allah accept your fasts and prayers, and fill your home with peace, love and barakah. Eid Mubarak!" if eid else
                  "May this blessed month bring you peace, mercy and countless blessings. Ramadan Kareem!"),
             ihead="Eid Dinner" if eid else "Iftar Dinner", date="2027-03-10" if eid else "2027-02-20", time="18:00" if eid else "17:45",
             imsg="Food, family and Eid gifts for the children" if eid else "Iftar at sunset, followed by Maghrib prayer and dinner",
             inv="Eid party invitation" if eid else "Iftar invitation")
    return f"""
<div class="seg" role="radiogroup" aria-label="Card or invitation"><label><input type="radio" name="mode" value="card" checked><span>Greeting card</span></label><label><input type="radio" name="mode" value="invite"><span>{d["inv"]}</span></label></div>
<label for="hero">Arabic calligraphy</label><select id="hero" name="hero">{hero}<option value="">None</option></select>
<div data-card><label for="greet">Greeting</label><input type="text" id="greet" name="greet" value="{d["greet"]}" maxlength="40">
<label for="yearline">Year line</label><input type="text" id="yearline" name="yearline" value="{d["year"]}" maxlength="50">
<label for="to">To</label><input type="text" id="to" name="to" value="Dear Aunty Fatima &amp; family" maxlength="60">
<label for="msg">Message</label><textarea id="msg" name="msg" rows="3" maxlength="240">{d["msg"]}</textarea>
<label for="from">From</label><input type="text" id="from" name="from" value="With love, Sara &amp; Yusuf" maxlength="60"></div>
<div data-inv hidden><label for="host">Host</label><input type="text" id="host" name="host" value="The Khan family" maxlength="60">
<label for="isub">Invitation line</label><input type="text" id="isub" name="isub" value="warmly invites you to" maxlength="60">
<label for="ihead">Event</label><input type="text" id="ihead" name="ihead" value="{d["ihead"]}" maxlength="40">
<div class="row"><div><label for="date">Date</label><input type="date" id="date" name="date" value="{d["date"]}"></div>
<div><label for="time">Time</label><input type="time" id="time" name="time" value="{d["time"]}"></div></div>
<label class="check"><input type="checkbox" name="hijri" checked> Show the Islamic (Hijri) date too</label>
<div class="row"><div><label for="venue">Venue</label><input type="text" id="venue" name="venue" value="Our home" maxlength="60"></div>
<div><label for="addr">Address</label><input type="text" id="addr" name="addr" value="24 Oak Avenue, Birmingham B12" maxlength="80"></div></div>
<label for="imsg">Extra line</label><input type="text" id="imsg" name="imsg" value="{d["imsg"]}" maxlength="80">
<label for="rsvp">RSVP</label><input type="text" id="rsvp" name="rsvp" value="RSVP to Sara · 07700 900321" maxlength="80"></div>"""

_AR_PRELOAD = _FONT_PRELOAD + '<link rel="preload" href="/assets/fonts/cards/aref-ruqaa-700.woff2" as="font" type="font/woff2" crossorigin>\n'

tool_page("ramadan-card-maker",
    "Ramadan Card Maker – Free Ramadan Mubarak & Iftar Cards | etoolbox",
    "Ramadan card maker",
    "Make a Ramadan Mubarak or Ramadan Kareem card, or an Iftar invitation, for free. Lantern, mosque, paper-cut, star rosette and stained-glass designs with Arabic calligraphy. Download in 4K or as an animated video for WhatsApp.",
    _cd_app("ramadan", _er_fields("ramadan")),
    """<h2>Ramadan 2027 (1448 AH)</h2>
<p>Ramadan 1448 is expected to begin on or around <strong>Monday 8 February 2027</strong>, depending on the sighting of the crescent moon, with Eid al-Fitr on <strong>9 or 10 March 2027</strong>. Send your Ramadan greetings in the last days of Sha'ban, and your Iftar invitations a week or two ahead.</p>
<h2>Greeting card or Iftar invitation</h2>
<ul><li><strong>Greeting card:</strong> add Arabic calligraphy (رمضان كريم or رمضان مبارك), your greeting, the year, a message and who it's from.</li>
<li><strong>Iftar invitation:</strong> add your family name, the date (with the Hijri date if you like), time, venue and an RSVP line.</li></ul>
<h2>Designs</h2>
<p><strong>Fanoos Lanterns</strong> with coloured glass, <strong>Mosque at Dusk</strong>, layered <strong>Paper-cut Arches</strong>, a 16-point <strong>Star Rosette</strong>, <strong>Moroccan Zellige</strong> tiles, a stained-glass <strong>Qamariya Window</strong>, minimal <strong>Moon Phases</strong>, and more. Pick an animation such as twinkling stars or gold shimmer and download an 8-second video for WhatsApp status.</p>
<p>Next: make your <a href="/eid-card-maker/">Eid Mubarak card</a> in the same design.</p>""",
    [("What's the difference between Ramadan Kareem and Ramadan Mubarak?", "Both are common greetings. Ramadan Mubarak means “blessed Ramadan” and Ramadan Kareem means “generous Ramadan”. Use whichever your family prefers."),
     ("Can I make an Iftar invitation?", "Yes. Choose “Iftar invitation”, then add the date, time, place and RSVP. The Hijri date can be shown under the date."),
     ("Can I send it on WhatsApp?", "Yes. Use Share on your phone, or download the animated video for your WhatsApp status."),
     ("Is it free?", "Yes. All designs download free in 4K and as video. Pro adds your own colours, fonts, a photo and a print-ready PDF.")],
    _CJ, _AR_PRELOAD)

tool_page("eid-card-maker",
    "Eid Mubarak Card Maker – Free Eid al-Fitr & Eid al-Adha Cards | etoolbox",
    "Eid Mubarak card maker",
    "Make a beautiful Eid Mubarak card or Eid party invitation for free, for Eid al-Fitr or Eid al-Adha. Arabic calligraphy, lanterns, mosques, zellige and paper-cut designs. Download in 4K or as an animated video.",
    _cd_app("eid", _er_fields("eid")),
    """<h2>Eid 2027 dates</h2>
<p><strong>Eid al-Fitr 1448</strong> is expected on <strong>Tuesday 9 or Wednesday 10 March 2027</strong>, and <strong>Eid al-Adha</strong> on <strong>16 or 17 May 2027</strong>. The exact day depends on the sighting of the moon where you live. For Eid al-Adha, change the year line to “Eid al-Adha 1448 · 2027”.</p>
<h2>What to write on an Eid card</h2>
<ul><li><strong>Eid Mubarak</strong> (عيد مبارك): “blessed Eid”, the most common greeting.</li>
<li><strong>Taqabbal Allahu minna wa minkum</strong> (تقبل الله منا ومنكم): “may Allah accept it from us and from you”.</li>
<li><strong>Kul ‘am wa antum bi-khair</strong> (كل عام وأنتم بخير): “may you be well every year”.</li>
<li>A short personal message, for example: “Wishing you and your family a joyful Eid filled with peace, love and blessings.”</li></ul>
<h2>Eid party and dinner invitations</h2>
<p>Switch to <strong>Eid party invitation</strong> to invite family and friends to Eid dinner, a family gathering or an Eid party for the children, with the date, time, place and RSVP.</p>
<p>Also see the <a href="/ramadan-card-maker/">Ramadan card maker</a> for Ramadan greetings and Iftar invitations.</p>""",
    [("Can I make a card for Eid al-Adha?", "Yes. Use the same designs and change the year line or greeting to Eid al-Adha. You can also choose “Eid Mubarak” or “Taqabbal Allahu minna wa minkum” in Arabic."),
     ("Can I write the card in Arabic?", "Yes. Type any line in Arabic and it switches to an Arabic calligraphy or naskh font automatically, written right to left."),
     ("Can I send an animated Eid card?", "Yes. Pick an animation, such as sparkles or falling petals, and tap Video to download an 8-second clip for WhatsApp, Instagram or TikTok."),
     ("Is it free?", "Yes, every design is free in 4K and as video. Pro adds custom colours and fonts, a photo, print PDF and no credit line.")],
    _CJ, _AR_PRELOAD)

_CARD_CATS = [("Weddings & Nikah", "Invitations for the big day, from a classic church or registry wedding to Nikah, Shadi and Walima.", [
                   ("wedding-invitation-maker", "Wedding invitations", "Modern, abstract, art deco, botanical, vintage and royal designs.", "wedding"),
                   ("nikah-card-maker", "Nikah & Shadi cards", "Islamic arches, geometric stars, Mughal and crescent designs, with Bismillah and the Hijri date.", "nikah")]),
              ("Islamic occasions", "Ramadan greetings, Iftar invitations and Eid Mubarak cards for Eid al-Fitr and Eid al-Adha.", [
                   ("ramadan-card-maker", "Ramadan cards & Iftar invites", "Lanterns, mosques, paper-cut arches and stained glass, with Arabic calligraphy.", "ramadan"),
                   ("eid-card-maker", "Eid Mubarak cards", "Eid greetings and Eid party invitations, for Eid al-Fitr and Eid al-Adha.", "eid")]),
              ("Celebrations", "Birthday cards and party invitations for every age.", [
                   ("birthday-card-maker", "Birthday cards & invites", "Confetti, balloons, neon, Memphis, golden milestone and kids' designs.", "birthday")])]
_CARD_TOOLS = [x for _, _, xs in _CARD_CATS for x in xs]
def _hub_card(s, t, d, k, cta="Make yours free →", alt="{t} example design", base=""):
    return f'<a class="cd-hub-card" href="{base}/{s}/"><img src="/assets/cards/{k}.webp" width="600" height="840" alt="{alt.format(t=t)}" loading="lazy"><strong>{t}</strong><span>{d}</span><em>{cta}</em></a>'
_cc = "".join(f'<section class="cd-cat"><h2>{n}</h2><p class="muted">{dd}</p><div class="cd-hub">{"".join(_hub_card(*x) for x in xs)}</div></section>' for n, dd, xs in _CARD_CATS)
write("/cards/", head("Free Card & Invitation Maker – Wedding, Nikah, Eid, Birthday",
      "Design wedding invitations, Nikah and Shadi cards, Ramadan and Eid Mubarak cards and birthday cards online for free. Premium designs, 16 colour themes, animations, 4K and video downloads. Nothing uploaded.", "/cards/",
      '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@type": "CollectionPage", "name": "Cards & invitations", "url": SITE + "/cards/",
        "mainEntity": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": t, "url": SITE + "/" + s + "/"} for i, (s, t, d, k) in enumerate(_CARD_TOOLS)]}}) + '</script>\n'
      + '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"}, {"@type": "ListItem", "position": 2, "name": "Cards", "item": SITE + "/cards/"}]}) + '</script>\n') + f"""
<div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><span aria-current="page">Cards</span></nav>
  <div class="page-head"><h1>Cards &amp; invitations</h1><p>Premium designs, free to download in 4K or as an animated video. Pick a card, type your details and print it or share it on WhatsApp. Everything happens in your browser.</p></div>
  {_cc}
  <section class="prose">
    <h2>Why use etoolbox cards?</h2>
    <ul><li><strong>Free 4K downloads</strong> of every design, sharp enough for printing at 5×7 in or A5.</li>
    <li><strong>Animated cards</strong>: gold shimmer, sparkles, falling petals, confetti, hearts or twinkling stars, saved as an 8-second video for WhatsApp, Instagram and TikTok.</li>
    <li><strong>16 extra colour themes</strong> that work with any design, on top of each design's own colourways.</li>
    <li><strong>Unique designs drawn by code</strong>: gold arches, filigree, geometric stars and mandalas, not the same stock templates seen everywhere.</li>
    <li><strong>Private:</strong> names, dates and addresses never leave your device.</li>
    <li><strong>Pro extras</strong>: your own colours and fonts, a photo, text size and position, print-ready PDF and no credit line. <a href="/pricing/">See Pro</a>.</li></ul>
  </section>
</div>
""" + foot(()))
EXTRA_PATHS = globals().get("EXTRA_PATHS", []) + ["/cards/"]
