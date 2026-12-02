"""Kennzahlenkatalog Nachhaltigkeit im Sport (Prototyp).

    from niklas.kennzahlen import lade_katalog
    kat = lade_katalog()
    kat.pruefen()          # [] wenn gültig
    kat.ebenen_je_sportart()["Rudern"]   # Ebene je Kennzahl
"""

from niklas.kennzahlen.katalog import lade_katalog
from niklas.kennzahlen.model import Katalog, Kennzahl, Quelle, Sportart

__all__ = ["Katalog", "Kennzahl", "Quelle", "Sportart", "lade_katalog"]
