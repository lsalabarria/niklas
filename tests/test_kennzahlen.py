import json

from niklas.kennzahlen import lade_katalog
from niklas.kennzahlen.build import exportiere
from niklas.kennzahlen.model import Berechnung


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
    assert kat.ebene(k, s["Klettern/Bouldern"]) == "verband"  # Alpenverein auch Bergsteigen (außerhalb der Liste)


def test_ebene_vereine_unter_vorbehalt():
    kat = lade_katalog()
    k = next(k for k in kat.kennzahlen if k.sportartbezug == "vereine")
    assert all(kat.ebene(k, s) == "offen" for s in kat.sportarten)


def test_seb_annahme_dokumentiert():
    kat = lade_katalog()
    seb = next(d for d in kat.stamm.datenquellen if d["name"] == "SEB")
    assert seb["annahmen"]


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


def test_belastung_und_aufbau():
    kat = lade_katalog()
    e1 = next(k for k in kat.kennzahlen if k.id == "E1")
    assert (e1.belastung, e1.aufbau) == ("gering", "hoch")


def test_laenderbeispiele():
    kat = lade_katalog()
    assert len(kat.laender) >= 10
    assert all(b.quellen for b in kat.laender)


def test_berechnung_fuer_jede_kennzahl():
    kat = lade_katalog()
    assert {b.id for b in kat.berechnungen} == {k.id for k in kat.kennzahlen}
    assert all(k.einheit for k in kat.kennzahlen)


def test_berechnung_quellen_passen_zur_kennzahl():
    kat = lade_katalog()
    b = next(b for b in kat.berechnungen if b.id == "E1")
    assert "UBA" in b.datenquellen()
    kat.berechnungen[0] = Berechnung.from_dict(
        {"id": "Ö1", "formeln": [{"label": "x", "formel": "x"}], "terme": [], "schritte": []})
    assert any("passen nicht" in f for f in kat.pruefen())


def test_laender_nach_land_sortiert():
    laender = [b["land"] for b in lade_katalog().to_dict()["laender"]]
    assert laender == sorted(laender)
