# Legge Database_viaggi_v2.xlsx (primo foglio) e crea data.js, i dati del sito.
# Uso:  python converti.py          (serve:  pip install openpyxl)
import json, sys, datetime as dt
from openpyxl import load_workbook

FILE = sys.argv[1] if len(sys.argv) > 1 else "Database_viaggi_v2.xlsx"
COLONNE = {  # campo: intestazione nell'Excel
    "arrivo": "Data Arrivo", "partenza": "Data Partenza", "nazione": "Nazione",
    "localita": "Località", "area": "Area / Campeggio", "note": "Note e Luoghi visitati",
    "ristorante": "Ristorante", "mappa_loc": "Mappa Località", "mappa_area": "Mappa Area",
    "mappa_rist": "Mappa Ristorante", "mappa_luogo": "Mappa Luogo",
    "album": "Album Foto", "link": "Link", "lat": "Lat", "lon": "Lon"}

def data(v):
    if isinstance(v, (int, float)):
        v = dt.datetime(1899, 12, 30) + dt.timedelta(days=v)
    return v.date().isoformat() if isinstance(v, (dt.datetime, dt.date)) else None

ws = load_workbook(FILE, data_only=True).worksheets[0]
rows = list(ws.iter_rows(values_only=True))
head = [str(h or "").strip().lower() for h in rows[0]]
idx = {k: head.index(v.lower()) if v.lower() in head else None for k, v in COLONNE.items()}
def get(r, k):
    i = idx[k]
    v = r[i] if i is not None and i < len(r) else None
    return "" if v is None else (v if k in ("arrivo", "partenza", "lat", "lon") else str(v).strip())

out = []
for r in rows[1:]:
    if not get(r, "localita"):
        continue
    a = data(get(r, "arrivo")); p = data(get(r, "partenza")) or a
    area = get(r, "area"); al = area.lower()
    tipo = ("campeggio" if any(x in al for x in ("camping", "campeggio")) else
            "agriturismo" if "agri" in al else "area camper" if area else "")
    e = {k: get(r, k) for k in COLONNE if k not in ("arrivo", "partenza", "lat", "lon")}
    e.update(arrivo=a, partenza=p, tipo=tipo, lat=get(r, "lat") or None, lon=get(r, "lon") or None)
    if not e["nazione"]: e["nazione"] = "Italia"
    out.append(e)
out.sort(key=lambda x: x["arrivo"] or "")
open("data.js", "w", encoding="utf-8").write("const VIAGGI = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
print(len(out), "tappe scritte in data.js")
