"""Kennzahlenkatalog Nachhaltigkeit im Sport (Prototyp).

    from niklas.kennzahlen import lade_katalog
    kat = lade_katalog()
    kat.pruefen()          # [] wenn gültig
    kat.ebenen_je_sportart()["Rudern"]
"""

from niklas.kennzahlen.katalog import lade_katalog
from niklas.kennzahlen.model import Katalog, Kennzahl, Sportart, ebene

__all__ = ["Katalog", "Kennzahl", "Sportart", "ebene", "lade_katalog"]
