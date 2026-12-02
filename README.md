# niklas

Expertise „Systematik zur Nachhaltigkeit in der Sportentwicklung“ (NiKlas_NSE, Hochschule Koblenz).

## Kennzahlenkatalog (Prototyp)

Modell in Python, Darstellung als statische Webseite.

```
src/niklas/kennzahlen/
  daten/stammdaten.toml   Kategorien: Qualitätsstufen, Verfügbarkeit, Nutzergruppen, Quellen, Merkmale
  daten/kennzahlen.toml   Kennzahlen mit Steckbrief (hier wird inhaltlich gearbeitet)
  daten/sportarten.toml   Sportart-Profile mit Cluster und Merkmalen
  model.py                Dataclasses, Prüfung, Ableitungen (z. B. Ebene je Sportart)
  katalog.py              lade_katalog(): TOML einlesen und prüfen
  build.py                Export nach web/data/
web/
  index.html, style.css, app.js   statische Seite, liest data/katalog.js
  data/katalog.js|.json           erzeugt, nicht von Hand bearbeiten
```

Nach jeder Änderung an den TOML-Dateien:

```bash
uv run niklas-web            # prüft den Katalog und schreibt web/data/
uv run niklas-web --serve    # zusätzlich lokal unter http://localhost:8000
uv run pytest                # Tests (pytest ggf. mit `uv add --dev pytest`)
```

`web/` ist die fertige Seite: direkt im Browser öffnen oder den Ordner auf einen
beliebigen statischen Host legen (GitHub Pages, Hochschulserver).

Im Python-Code:

```python
from niklas.kennzahlen import lade_katalog
kat = lade_katalog()
kat.ebenen_je_sportart()["Rudern"]   # {'Ö1': 'national', 'Ö3': 'sportart', ...}
```
