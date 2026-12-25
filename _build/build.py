"""Generates the static HTML pages for etoolbox.co.uk into the repo."""
import os
here = os.path.dirname(os.path.abspath(__file__))
G = {}
exec(open(os.path.join(here, "core.py")).read(), G)
G["OUT"] = os.path.dirname(here)  # site root = repo root
for part in ("tool_extra.py", "tool_extra2.py", "guides_more_links.py", "i18n_es.py", "i18n_ar.py", "i18n_more.py", "i18n_more2.py", "i18n_more3.py", "i18n_more4.py", "i18n_more5.py", "i18n_more6.py", "i18n_more7.py", "i18n_more8.py", "i18n_more9.py", "i18n_more10.py", "i18n_more11.py", "i18n_more12.py", "i18n_more13.py", "i18n_more14.py", "variants_data.py", "units_pages.py", "loan_data.py", "qr_pages.py", "tools_pages.py", "tools2_pages.py", "tools3_pages.py", "tools4_pages.py", "tools5_pages.py", "tools6_pages.py", "tools7_pages.py", "tools8_pages.py", "tools9_pages.py", "tools10_pages.py", "tools11_pages.py", "tools12_pages.py", "tools13_pages.py", "tools14_pages.py", "tools15_pages.py", "tools16_pages.py", "tools17_pages.py", "tools18_pages.py", "tools19_pages.py", "tools20_pages.py", "tools21_pages.py", "tools22_pages.py", "tools23_pages.py", "tools24_pages.py", "tools25_pages.py", "variants_pages.py",
             "services_page.py", "home_page.py", "salary_pages.py", "loan_pages.py", "pay_pages.py", "embed_pages.py", "guides_pages.py", "i18n_pages.py", "cards_i18n_pages.py", "occasions_data.py", "occasions.py", "es_loan_pages.py", "rest_pages.py"):
    exec(open(os.path.join(here, part)).read(), G)
G["write_index"]()
G["build_sprite"](os.path.join(here, "lucide"))
G["write_cache_headers"]()
