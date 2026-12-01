

"""
AVERTISSEMENT : les sélecteurs CSS ci-dessous doivent être adaptes
apres inspection de la page des resultats dans le navigateur.
"""
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
import pandas as pd

URL = "https://www.elbotola.com/"  # remplace par la page des résultats voulue

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto(URL, wait_until="domcontentloaded", timeout=60_000)
    page.wait_for_timeout(3_000)
    html = page.content()
    browser.close()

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

if not rows:
    raise RuntimeError(
        "Aucun match extrait. Adaptez les sélecteurs CSS du script "
        "a la structure actuelle de la page Elbotola."
    )

pd.DataFrame(rows).to_csv("matchs.csv", index=False)
print(len(rows), "matchs -> matchs.csv")
