import json

from niklas.kennzahlen import ebene, lade_katalog
from niklas.kennzahlen.build import exportiere


def test_katalog_gueltig():
    kat = lade_katalog(pruefen=False)
    assert kat.pruefen() == []
    assert len(kat.kennzahlen) == 19


def test_jede_dimension_hat_kennzahlen():
    kat = lade_katalog()
    for d in kat.stamm.dimensionen:
        assert any(k.dimension == d for k in kat.kennzahlen)


def test_ebene_vereine_haengt_an_fallzahl():
    kat = lade_katalog()
    k = next(k for k in kat.kennzahlen if k.sportartbezug == "vereine")
    gross = next(s for s in kat.sportarten if s.vereinsdaten_sportartgenau)
    klein = next(s for s in kat.sportarten if not s.vereinsdaten_sportartgenau)
    assert ebene(k, gross) == "sportart"
    assert ebene(k, klein) == "cluster"


def test_pruefung_findet_fehler():
    kat = lade_katalog()
    kat.kennzahlen.append(kat.kennzahlen[0])  # doppelte ID
    assert any("Doppelte" in f for f in kat.pruefen())


def test_export(tmp_path):
    js, js_on = exportiere(tmp_path)
    daten = json.loads(js_on.read_text(encoding="utf-8"))
    assert daten["abgeleitet"]["anzahl"] == 19
    assert js.read_text(encoding="utf-8").startswith("// automatisch")
