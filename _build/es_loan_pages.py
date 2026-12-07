# Spanish loan-amount pages: /es/calculadora-prestamos/10000/ ("préstamo de 10.000 euros", "cuota préstamo 10000 euros 5 años").
# Same maths and calculator as /es/calculadora-prestamos/ (calc.js, monthly rate from the TAE).

ES_LOAN_AMOUNTS = list(range(1000, 20001, 1000)) + list(range(25000, 60001, 5000)) + [3500, 7500]
ES_LOAN_AMOUNTS = sorted(set(ES_LOAN_AMOUNTS))
ES_TAES = [5, 7, 9, 12, 15, 20]
ES_TERMS = [1, 2, 3, 4, 5, 6, 8]
ES_EX = 7


def eur0(x):
    return f"{x:,.0f}".replace(",", ".") + " €"


def eur2(x):
    return f"{x:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".") + " €"


def es_loan_slug(n):
    return f"/es/calculadora-prestamos/{n}/"


def es_loan_page(n):
    path = es_loan_slug(n)
    N = eur0(n)
    ex = loan_pay(n, ES_EX, 5)
    title = f"Préstamo de {N}: cuota mensual a 1, 3, 5 u 8 años | etoolbox"
    desc = (f"¿Cuánto se paga al mes por un préstamo de {N}? Con un TAE de ejemplo del {ES_EX}%, {eur2(ex)} al mes durante 5 años ({eur0(ex * 60)} en total). "
            f"Tabla de cuotas del 5% al 20% TAE y de 1 a 8 años.")
    head_row = "".join(f"<th>{t} año{'s' if t > 1 else ''}</th>" for t in ES_TERMS)
    grid = "".join(f"<tr><th>{a}% TAE</th>" + "".join(f"<td>{eur2(loan_pay(n, a, t))}</td>" for t in ES_TERMS) + "</tr>" for a in ES_TAES)
    grid = f'<div class="table-scroll"><table class="sal-table loan-grid"><thead><tr><th>Cuota mensual</th>{head_row}</tr></thead><tbody>{grid}</tbody></table></div>'
    cost = "".join(f"<tr><th>{t} año{'s' if t > 1 else ''}</th><td>{eur2(loan_pay(n, ES_EX, t))}</td><td>{eur0(loan_pay(n, ES_EX, t) * t * 12)}</td><td>{eur0(loan_pay(n, ES_EX, t) * t * 12 - n)}</td></tr>" for t in ES_TERMS)
    cost = f'<table class="sal-table"><thead><tr><th>Plazo</th><th>Cuota</th><th>Total a devolver</th><th>Intereses</th></tr></thead><tbody>{cost}</tbody></table>'
    stats = "".join(f'<div class="sal-stat{" big" if b else ""}"><span>{l}</span><strong>{v}</strong></div>' for l, v, b in [
        ("Cuota a 5 años", eur2(ex), True), ("Total a devolver", eur0(ex * 60), False), ("Intereses", eur0(ex * 60 - n), False),
        ("Cuota a 3 años", eur2(loan_pay(n, ES_EX, 3)), False), ("Cuota a 8 años", eur2(loan_pay(n, ES_EX, 8)), False)])
    faqs = [(f"¿Cuánto se paga al mes por un préstamo de {N}?", f"Con un {ES_EX}% TAE de ejemplo, unos {eur2(loan_pay(n, ES_EX, 3))} al mes a 3 años, {eur2(ex)} a 5 años o {eur2(loan_pay(n, ES_EX, 8))} a 8 años. Tu tipo real depende del banco y de tu perfil."),
            (f"¿Cuántos intereses pagaré por {N} a 5 años?", f"Unos {eur0(ex * 60 - n)} al {ES_EX}% TAE, es decir, {eur0(ex * 60)} en total. Al 12% TAE serían unos {eur0(loan_pay(n, 12, 5) * 60 - n)}."),
            ("¿Qué diferencia hay entre TIN y TAE?", "El TIN es el interés que se aplica al préstamo. La TAE incluye además las comisiones obligatorias y la frecuencia de pago, por eso es la cifra que sirve para comparar ofertas."),
            ("¿Cuánto debería suponer la cuota?", "Como orientación, el total de tus deudas no debería superar el 30–35% de tus ingresos netos mensuales.")]
    loc = L10N["es"]; c = loc["chrome"]
    bl = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": c["home"], "item": SITE + loc["home"]},
        {"@type": "ListItem", "position": 2, "name": "Calculadora de préstamos", "item": SITE + "/es/calculadora-prestamos/"},
        {"@type": "ListItem", "position": 3, "name": f"Préstamo de {N}", "item": SITE + path}]}
    i = ES_LOAN_AMOUNTS.index(n)
    near = "".join(f'<a class="pop" href="{es_loan_slug(x)}">{eur0(x)}</a>' for x in ES_LOAN_AMOUNTS[max(0, i - 4):i] + ES_LOAN_AMOUNTS[i + 1:i + 5])
    ui = tr_html(TOOL_SRC["loan-calculator"]["ui"], "es").replace('id="amount" name="amount"', f'id="amount" name="amount" value="{n}"').replace('id="apr" name="apr"', f'id="apr" name="apr" value="{ES_EX}"')
    page = head(title, desc, path, faq_ld(faqs) + f'<script type="application/ld+json">{json.dumps(bl, ensure_ascii=False)}</script>\n') + f"""
<div class="wrap">
  <nav class="crumbs" aria-label="{c["crumbs"]}"><a href="{loc["home"]}">{c["home"]}</a><span aria-hidden="true">›</span><a href="/es/calculadora-prestamos/">Calculadora de préstamos</a><span aria-hidden="true">›</span><span aria-current="page">{N}</span></nav>
  <div class="page-head"><div class="ph-row">{tool_icon("loan-calculator")}<h1>Préstamo de {N}: cuota mensual</h1></div>
  <p>Un préstamo de <strong>{N}</strong> con un <strong>{ES_EX}% TAE</strong> de ejemplo supone una cuota de <strong>{eur2(ex)} al mes durante 5 años</strong>:
  {eur0(ex * 60)} en total, de los que {eur0(ex * 60 - n)} son intereses. Cambia el tipo y el plazo para ver tu cuota.</p></div>
  <div class="sal-stats">{stats}</div>
  <p class="note">Tipo de ejemplo, no es una oferta. Tu TAE dependerá del banco y de tu perfil.</p>
  {ui}
  <section class="prose">
    <h2>Cuotas de un préstamo de {N} según TAE y plazo</h2>{grid}
    <h2>Coste total de {N} al {ES_EX}% TAE</h2>{cost}
    <p>Un plazo más largo baja la cuota pero aumenta los intereses: a 8 años en lugar de 5 pagarías unos <strong>{eur0(loan_pay(n, ES_EX, 8) * 96 - ex * 60)}</strong> más.</p>
    <h2>Antes de pedirlo</h2><ul><li>Compara la TAE, no solo el TIN, y revisa las comisiones de apertura y de amortización anticipada.</li>
    <li>Desconfía de los préstamos rápidos con TAE muy altas.</li><li>Pide solo lo que puedas devolver con comodidad.</li></ul>
    <p class="note">Cálculo con el sistema francés de cuota constante. Los bancos pueden variar unos céntimos. Esto no es asesoramiento financiero.</p>
  </section>
  <section><h2>Otros importes</h2><div class="pops sal-near">{near}</div><p><a href="/es/calculadora-prestamos/">← Calculadora de préstamos</a></p></section>
  {l_faq(faqs, c)}
</div>
""" + foot(("calc.js",))
    leftovers(page[page.index("<main"):], path)
    write(path, page)


LANG = "es"
for _n in ES_LOAN_AMOUNTS:
    es_loan_page(_n)
LANG = "en"
EXTRA_PATHS = EXTRA_PATHS + [es_loan_slug(n) for n in ES_LOAN_AMOUNTS]
