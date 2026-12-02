"""Exportiert den Katalog für die statische Webseite in ``web/``.

    uv run niklas-web              # schreibt web/data/katalog.json und katalog.js
    uv run niklas-web --serve      # danach lokal unter http://localhost:8000 ansehen
"""

from __future__ import annotations

import argparse
import functools
import http.server
import json
from pathlib import Path

from niklas.kennzahlen.katalog import lade_katalog

WEB = Path(__file__).resolve().parents[3] / "web"


def exportiere(web: Path = WEB) -> list[Path]:
    kat = lade_katalog()
    daten = kat.to_dict()
    ziel = web / "data"
    ziel.mkdir(parents=True, exist_ok=True)
    text = json.dumps(daten, ensure_ascii=False, indent=1)
    js = ziel / "katalog.js"
    js.write_text(f"// automatisch erzeugt mit `uv run niklas-web` – nicht von Hand bearbeiten\nwindow.KATALOG = {text};\n", encoding="utf-8")
    (ziel / "katalog.json").write_text(text + "\n", encoding="utf-8")
    return [js, ziel / "katalog.json"]


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--web", type=Path, default=WEB, help="Ordner der Webseite (Standard: web/)")
    ap.add_argument("--serve", action="store_true", help="Webseite nach dem Export lokal ausliefern")
    ap.add_argument("--port", type=int, default=8000)
    args = ap.parse_args(argv)

    for p in exportiere(args.web):
        print("geschrieben:", p)
    if args.serve:
        handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(args.web))
        print(f"http://localhost:{args.port}  (Strg+C beendet)")
        http.server.ThreadingHTTPServer(("", args.port), handler).serve_forever()


if __name__ == "__main__":
    main()
