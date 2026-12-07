# Programmatic "£X loan calculator" pages: shared data. Runs before the tool pages so the loan calculator links to them.
# Same maths as assets/calc.js (UK APR: monthly rate = (1 + APR)^(1/12) − 1).

LOAN_AMOUNTS = list(range(1000, 10001, 500)) + list(range(11000, 50001, 1000)) + list(range(55000, 100001, 5000))
LOAN_APRS = [4.9, 6.9, 9.9, 14.9, 19.9, 29.9]
LOAN_TERMS = [1, 2, 3, 4, 5, 7, 10]
LOAN_EX_APR = 6.9  # example rate used in headlines, clearly labelled as an example


def loan_pay(P, apr, years):
    n = years * 12
    r = (1 + apr / 100) ** (1 / 12) - 1
    return P / n if r == 0 else P * r / (1 - (1 + r) ** -n)


def loan_slug(n):
    return f"/loan-calculator/{n}/"


def gbp0(x):
    return f"£{x:,.0f}"


def gbp2(x):
    return f"£{x:,.2f}"


VARIANT_HEADS = globals().get("VARIANT_HEADS", {})
VARIANT_HEADS["loan-calculator"] = "Repayments for popular loan amounts"
VARIANT_LINKS["loan-calculator"] = [(loan_slug(n).strip("/"), gbp0(n) + " loan") for n in
                                    (1000, 2000, 3000, 5000, 7500, 10000, 15000, 20000, 25000, 30000, 35000, 40000, 50000, 60000, 75000, 100000)] + [("loan-repayments", "All amounts →")]

# Programmatic "£X plus VAT" pages (/vat-calculator/1400/)
VAT_AMOUNTS = (list(range(10, 100, 10)) + list(range(100, 1000, 50)) + list(range(1000, 5000, 100))
               + list(range(5000, 20000, 500)) + list(range(20000, 100001, 5000)))


def vat_slug(n):
    return f"/vat-calculator/{n}/"


VARIANT_HEADS["vat-calculator"] = "Popular amounts plus VAT"
VARIANT_LINKS["vat-calculator"] = [(vat_slug(n).strip("/"), gbp0(n) + " + VAT") for n in
                                   (50, 100, 250, 500, 750, 1000, 1500, 2000, 2500, 5000, 10000, 20000)] + [("vat-table", "All amounts →")]

# Programmatic "£X mortgage" pages (/mortgage-calculator/150000/). Same maths as calc.js: monthly rate = rate / 12.
MORT_AMOUNTS = list(range(25000, 200000, 5000)) + list(range(200000, 500000, 10000)) + list(range(500000, 1000001, 50000))
MORT_RATES = [3.5, 4.0, 4.5, 5.0, 5.5, 6.0]
MORT_TERMS = [10, 15, 20, 25, 30, 35]
MORT_EX_RATE = 4.5


def mort_pay(L, rate, years):
    n, r = years * 12, rate / 100 / 12
    return L / n if r == 0 else L * r / (1 - (1 + r) ** -n)


def mort_slug(n):
    return f"/mortgage-calculator/{n}/"


VARIANT_HEADS["mortgage-calculator"] = "Repayments for popular mortgage sizes"
VARIANT_LINKS["mortgage-calculator"] = [(mort_slug(n).strip("/"), f"£{n // 1000}k mortgage") for n in
                                        (50000, 100000, 125000, 150000, 175000, 200000, 250000, 300000, 350000, 400000, 500000)] + [("mortgage-repayments", "All amounts →")]
