"""Einlesen des Katalogs aus den TOML-Dateien in ``daten/``."""

from __future__ import annotations

import tomllib
from importlib.resources import files
from pathlib import Path

from niklas.kennzahlen.model import Katalog, Kennzahl, Sportart, Stammdaten

DATEN = files("niklas.kennzahlen") / "daten"


def _lies(ordner, name: str) -> dict:
    return tomllib.loads((ordner / name).read_text(encoding="utf-8"))


def lade_katalog(ordner: str | Path | None = None, pruefen: bool = True) -> Katalog:
    """Liest Stammdaten, Kennzahlen und Sportarten und prüft sie.

    ``ordner`` überschreibt den mitgelieferten Datenordner (z. B. für Varianten).
    Bei ``pruefen=True`` wird ein ``ValueError`` mit allen Fehlern ausgelöst.
    """
    ordner = Path(ordner) if ordner else DATEN
    kat = Katalog(
        stamm=Stammdaten(**_lies(ordner, "stammdaten.toml")),
        kennzahlen=[Kennzahl.from_dict(d) for d in _lies(ordner, "kennzahlen.toml")["kennzahl"]],
        sportarten=[Sportart.from_dict(d) for d in _lies(ordner, "sportarten.toml")["sportart"]],
    )
    if pruefen and (fehler := kat.pruefen()):
        raise ValueError("Katalog ungültig:\n- " + "\n- ".join(fehler))
    return kat
