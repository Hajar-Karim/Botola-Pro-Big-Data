"""Squelette de scraping (ton code Playwright) -> matchs.csv

À lancer chez toi :
  pip install playwright beautifulsoup4 pandas && playwright install chromium
  python scraper_elbotola.py

⚠ Les sélecteurs CSS ci-dessous sont à ADAPTER : ouvre la page des
résultats, clic droit > Inspecter, et remplace-les par les vrais.
"""
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
import pandas as pd

URL = "https://www.elbotola.com/"  # remplace par la page des résultats voulue

with sync_playwright() as p:
    b = p.chromium.launch()
    page = b.new_page()
    page.goto(URL)
    page.wait_for_load_state("networkidle")
    html = page.content()
    b.close()

soup = BeautifulSoup(html, "html.parser")
rows = []
for m in soup.select(".match"):                      # <- à adapter
    try:
        rows.append({
            "d":  m.select_one(".date").text.strip(),       # ex. 30.07
            "t":  m.select_one(".heure").text.strip(),      # ex. 22:00
            "r":  m.select_one(".journee").text.strip(),    # numéro
            "h":  m.select_one(".home").text.strip(),
            "a":  m.select_one(".away").text.strip(),
            "hg": m.select_one(".score-home").text.strip(),
            "ag": m.select_one(".score-away").text.strip(),
        })
    except AttributeError:
        continue

pd.DataFrame(rows).to_csv("matchs.csv", index=False)
print(len(rows), "matchs -> matchs.csv")
