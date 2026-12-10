"""Einlesen des Katalogs aus den YAML-Dateien in ``daten/``."""

from __future__ import annotations

from importlib.resources import files
from pathlib import Path

import yaml

from niklas.kennzahlen.model import Berechnung, Katalog, Kennzahl, Laenderbeispiel, Quelle, Sportart, Stammdaten

DATEN = files("niklas.kennzahlen") / "daten"


def _lies(ordner, name: str) -> dict:
    return yaml.safe_load((ordner / name).read_text(encoding="utf-8"))


def lade_katalog(ordner: str | Path | None = None, pruefen: bool = True) -> Katalog:
    """Liest Stammdaten, Kennzahlen, Sportarten, Quellen, Länderbeispiele und Berechnungen und prüft sie.

    ``ordner`` überschreibt den mitgelieferten Datenordner (z. B. für Varianten).
    Bei ``pruefen=True`` wird ein ``ValueError`` mit allen Fehlern ausgelöst.
    """
    ordner = Path(ordner) if ordner else DATEN
    kat = Katalog(
        stamm=Stammdaten(**_lies(ordner, "stammdaten.yaml")),
        kennzahlen=[Kennzahl.from_dict(d) for d in _lies(ordner, "kennzahlen.yaml")["kennzahlen"]],
        sportarten=[Sportart.from_dict(d) for d in _lies(ordner, "sportarten.yaml")["sportarten"]],
        quellen=[Quelle(**d) for d in _lies(ordner, "quellen.yaml")["quellen"]],
        laender=[Laenderbeispiel.from_dict(d) for d in _lies(ordner, "laender.yaml")["beispiele"]],
        berechnungen=[Berechnung.from_dict(d) for d in _lies(ordner, "berechnung.yaml")["berechnungen"]],
    )
    if pruefen and (fehler := kat.pruefen()):
        raise ValueError("Katalog ungültig:\n- " + "\n- ".join(fehler))
    return kat
