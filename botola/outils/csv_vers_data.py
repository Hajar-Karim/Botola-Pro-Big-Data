"""Convertit un CSV de matchs en data.js (format attendu par le site).

Usage :  python csv_vers_data.py matchs.csv ../data.js

Colonnes CSV obligatoires (en-tête exact) :
  d   date, ex. 30.07
  t   heure, ex. 22:00
  r   numéro de journée, ex. 17
  h   équipe à domicile
  a   équipe à l'extérieur
  hg  buts domicile
  ag  buts extérieur

Les noms d'équipes doivent correspondre aux clés de l'objet T dans app.js
(ex. "Raja Casablanca", "Wydad", "FAR Rabat"...). Le script signale les
noms inconnus pour que tu ajoutes l'équipe dans T.
"""
import sys, re, json
import pandas as pd

src, dst = sys.argv[1], sys.argv[2]
df = pd.read_csv(src, dtype={"d": str, "t": str})
need = ["d", "t", "r", "h", "a", "hg", "ag"]
miss = [c for c in need if c not in df.columns]
if miss:
    sys.exit(f"Colonnes manquantes : {miss}")

df = df[need].dropna()
for c in ("r", "hg", "ag"):
    df[c] = df[c].astype(int)
for c in ("d", "t", "h", "a"):
    df[c] = df[c].str.strip()

# vérifie les équipes par rapport à app.js
try:
    app = open(dst.replace("data.js", "app.js"), encoding="utf-8").read()
    keys = set(re.findall(r'"([^"]+)":\["', app.split("const $=")[0]))
    inconnues = (set(df.h) | set(df.a)) - keys
    if inconnues:
        print("⚠ Équipes absentes de T dans app.js :", sorted(inconnues))
except FileNotFoundError:
    pass

rows = df.to_dict("records")
open(dst, "w", encoding="utf-8").write(
    "const MATCHES=" + json.dumps(rows, ensure_ascii=False) + ";"
)
print(f"{len(rows)} matchs écrits dans {dst}")
