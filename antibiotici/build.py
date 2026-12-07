"""Genera index.html incorporando dati.json in template.html.

Uso (dalla cartella): python build.py
Si modifica solo dati.json: l'HTML si rigenera.
"""
import json
from pathlib import Path

base = Path(__file__).parent
dati = json.loads((base / "dati.json").read_text(encoding="utf-8"))
testo = json.dumps(dati, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
html = (base / "template.html").read_text(encoding="utf-8").replace("/*DATI*/", testo)
(base / "index.html").write_text(html, encoding="utf-8")
print(f"index.html: {len(dati['schemi'])} righe di schema, {len(dati['farmaci'])} farmaci, "
      f"{len(dati['schede'])} schede, {len(dati['segnalazioni'])} segnalazioni")
