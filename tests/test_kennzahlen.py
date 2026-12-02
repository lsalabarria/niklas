import json

from niklas.kennzahlen import lade_katalog
from niklas.kennzahlen.build import exportiere


def test_katalog_gueltig():
    kat = lade_katalog(pruefen=False)
    assert kat.pruefen() == []
    assert len(kat.kennzahlen) == 19


def test_nur_olympische_und_paralympische_sportarten():
    kat = lade_katalog()
    assert len(kat.sportarten) == 45
    assert all(s.olympisch != "nein" or s.paralympisch != "nein" for s in kat.sportarten)


def test_jede_dimension_hat_kennzahlen():
    kat = lade_katalog()
    for d in kat.stamm.dimensionen:
        assert any(k.dimension == d for k in kat.kennzahlen)


def test_ebene_verband():
    kat = lade_katalog()
    s = {s.name: s for s in kat.sportarten}
    k = next(k for k in kat.kennzahlen if k.id == "S1")  # über Spitzenverband
    assert kat.ebene(k, s["Fußball"]) == "sportart"          # DFB nur für Fußball
    assert kat.ebene(k, s["Wasserball"]) == "verband"        # DSV deckt mehrere SSK-Sportarten ab


def test_ebene_vereine_haengt_an_fallzahl():
    kat = lade_katalog()
    k = next(k for k in kat.kennzahlen if k.sportartbezug == "vereine")
    s = kat.sportarten[0]
    assert kat.ebene(k, s) == "offen"  # noch nicht ausgezählt


def test_pruefung_findet_fehler():
    kat = lade_katalog()
    kat.kennzahlen.append(kat.kennzahlen[0])  # doppelte ID
    assert any("Doppelte" in f for f in kat.pruefen())


def test_abgeleitete_kennzahl():
    kat = lade_katalog()
    assert next(k for k in kat.kennzahlen if k.id == "Ö6").abgeleitet_von == "S6"


def test_export(tmp_path):
    js, js_on = exportiere(tmp_path)
    daten = json.loads(js_on.read_text(encoding="utf-8"))
    assert daten["abgeleitet"]["anzahl"] == 19
    assert js.read_text(encoding="utf-8").startswith("// automatisch")


def test_literatur_verweise_aufloesbar():
    kat = lade_katalog()
    ids = {q.id for q in kat.quellen}
    assert all(q in ids for k in kat.kennzahlen for q in k.literatur)
    assert kat.zitiert_in()["wicker2019"] == ["E1"]
    assert next(q for q in kat.quellen if q.id == "ding2016").url == "https://doi.org/10.1016/S0140-6736(16)30383-X"


def test_quellen_alphabetisch():
    daten = lade_katalog().to_dict()["quellen"]
    assert daten[0]["kurz"].startswith("Agostino")
