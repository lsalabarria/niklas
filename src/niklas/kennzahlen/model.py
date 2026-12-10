"""Datenmodell des Kennzahlenkatalogs.

Der Katalog besteht aus Stammdaten (Kategorien, Verbände), Kennzahlen, den 71 Sportarten
des Sportsatellitenkontos und dem Quellenverzeichnis. Alle Inhalte liegen als YAML in
``daten/``; dieses Modul liest sie ein, prüft sie und leitet ab, auf welcher Ebene eine
Kennzahl für eine Sportart vorliegt.
"""

from __future__ import annotations

import re
import unicodedata
from collections import Counter
from dataclasses import asdict, dataclass, field
from typing import Any


@dataclass(frozen=True)
class Nutzung:
    """Wer nutzt eine Kennzahl wofür (zweck: entscheidung | begruendung | beobachtung)."""

    gruppe: str
    zweck: str
    verwendung: str


@dataclass(frozen=True)
class Kennzahl:
    id: str
    name: str
    dimension: str
    definition: str
    einheit: str
    typ: str
    qualitaet: str
    verfuegbarkeit: str
    belastung: str
    belastung_text: str
    aufbau: str
    aufbau_text: str
    quellen: tuple[str, ...]
    sdg: str
    literatur: tuple[str, ...]
    grenze: str
    sportartbezug: str
    sportartbezug_text: str
    nutzung: tuple[Nutzung, ...]
    steuerung: str | None = None
    literatur_hinweis: str | None = None
    abgrenzung: str | None = None
    abgeleitet_von: str | None = None

    @classmethod
    def from_dict(cls, d: dict[str, Any]) -> Kennzahl:
        d = dict(d)
        d["quellen"] = tuple(d["quellen"])
        d["literatur"] = tuple(d["literatur"])
        d["nutzung"] = tuple(Nutzung(**n) for n in d["nutzung"])
        return cls(**d)

    def nutzergruppen(self) -> set[str]:
        return {n.gruppe for n in self.nutzung}


DOI = re.compile(r"doi:\s*(10\.\S+?)(?=[;,\s]|$)", re.I)


def _ascii(s: str) -> str:
    return unicodedata.normalize("NFKD", s.replace("ß", "ss")).encode("ascii", "ignore").decode().lower()


@dataclass(frozen=True)
class Quelle:
    """Eintrag des Quellenverzeichnisses (daten/quellen.yaml)."""

    id: str
    kurz: str
    typ: str
    titel: str
    ort: str

    @property
    def sortierschluessel(self) -> str:
        return _ascii(self.kurz)

    @property
    def doi(self) -> str | None:
        m = DOI.search(self.ort)
        return m.group(1) if m else None

    @property
    def url(self) -> str | None:
        return f"https://doi.org/{self.doi}" if self.doi else None


@dataclass(frozen=True)
class Sportart:
    """Ein Eintrag der 71 SSK-Sportarten(cluster)."""

    name: str
    verbaende: tuple[str, ...]
    olympisch: str
    paralympisch: str
    hinweis: str | None = None

    @classmethod
    def from_dict(cls, d: dict[str, Any]) -> Sportart:
        d = dict(d)
        d["verbaende"] = tuple(d.get("verbaende") or ())
        return cls(**d)


TERM_ARTEN = ("daten", "kennzahl", "parameter", "annahme")


@dataclass(frozen=True)
class Term:
    """Bestandteil einer Formel und woher sein Wert kommt."""

    symbol: str
    bedeutung: str
    art: str
    quelle: str | None = None
    literatur: tuple[str, ...] = ()


@dataclass(frozen=True)
class Berechnung:
    """Berechnungslogik einer Kennzahl (daten/berechnung.yaml)."""

    id: str
    formeln: tuple[dict[str, str], ...]
    terme: tuple[Term, ...]
    schritte: tuple[str, ...]
    hinweise: str | None = None

    @classmethod
    def from_dict(cls, d: dict[str, Any]) -> Berechnung:
        d = dict(d)
        d["formeln"] = tuple(d["formeln"])
        d["terme"] = tuple(Term(**(t | {"literatur": tuple(t.get("literatur", ()))})) for t in d["terme"])
        d["schritte"] = tuple(d["schritte"])
        return cls(**d)

    def datenquellen(self) -> list[str]:
        out: list[str] = []
        for t in self.terme:
            if t.art == "daten" and t.quelle not in out:
                out.append(t.quelle)
        return out


@dataclass(frozen=True)
class Laenderbeispiel:
    """Beispiel, wie ein anderes Land Sport über Kennzahlen oder Anforderungen steuert."""

    land: str
    organisation: str
    instrument: str
    stand: str
    baustein: str
    beschreibung: str
    kennzahlen: tuple[str, ...]
    lehre: str
    quellen: tuple[dict[str, str], ...]

    @classmethod
    def from_dict(cls, d: dict[str, Any]) -> Laenderbeispiel:
        d = dict(d)
        d["kennzahlen"] = tuple(d["kennzahlen"])
        d["quellen"] = tuple(d["quellen"])
        return cls(**d)


@dataclass(frozen=True)
class Stammdaten:
    dimensionen: list[str]
    nutzergruppen: list[str]
    datenquellen: list[dict[str, str]]
    indikatortypen: dict[str, str]
    qualitaet: dict[str, str]
    verfuegbarkeit: dict[str, dict[str, str]]
    sportartbezug: dict[str, str]
    ebenen: dict[str, dict[str, str]]
    steuerung: dict[str, dict[str, str]]
    zwecke: dict[str, str]
    stufen: dict[str, str]
    olympisch: dict[str, str]
    paralympisch: dict[str, str]
    dosb_spitzenverbaende: dict[str, list[str]]
    datenquellen_status: dict[str, str]
    weitere_ssk_sportarten: dict[str, list[str]] = field(default_factory=dict)

    def quellennamen(self) -> list[str]:
        return [d["name"] for d in self.datenquellen]

    def verbandskategorie(self, verband: str) -> str | None:
        for kat, namen in self.dosb_spitzenverbaende.items():
            if verband in namen:
                return kat
        return None


@dataclass
class Katalog:
    stamm: Stammdaten
    kennzahlen: list[Kennzahl]
    sportarten: list[Sportart]
    quellen: list[Quelle] = field(default_factory=list)
    laender: list[Laenderbeispiel] = field(default_factory=list)
    berechnungen: list[Berechnung] = field(default_factory=list)

    # ---------- Ableitungen ----------
    def sportarten_je_verband(self) -> dict[str, list[str]]:
        """Verband → alle SSK-Sportarten, die er abdeckt (auch solche außerhalb der Liste)."""
        out: dict[str, list[str]] = {}
        for s in self.sportarten:
            for v in s.verbaende:
                out.setdefault(v, []).append(s.name)
        for v, weitere in self.stamm.weitere_ssk_sportarten.items():
            out.setdefault(v, []).extend(weitere)
        return out

    def ebene(self, k: Kennzahl, s: Sportart) -> str:
        """Ebene, auf der Kennzahl ``k`` für Sportart ``s`` vorliegt (Schlüssel aus stammdaten.ebenen).

        - ssk      → ``sportart`` (SSK ist nach den 71 Sportarten gegliedert)
        - verband  → ``keine`` ohne Spitzenverband; ``sportart``, wenn die Verbände nur diese
                     SSK-Sportart abdecken; sonst ``verband`` (Werte gelten für den ganzen Verband)
        - merkmale → ``modelliert``
        - vereine  → ``offen`` (hängt an der Annahme ausreichender Fallzahlen im SEB, siehe stammdaten)
        - national → ``national``
        """
        match k.sportartbezug:
            case "ssk":
                return "sportart"
            case "verband":
                if not s.verbaende:
                    return "keine"
                je_verband = self.sportarten_je_verband()
                exklusiv = all(je_verband[v] == [s.name] for v in s.verbaende)
                return "sportart" if exklusiv else "verband"
            case "merkmale":
                return "modelliert"
            case "vereine":
                return "offen"
            case "national":
                return "national"
        raise ValueError(f"Unbekannter Sportartbezug {k.sportartbezug!r} bei {k.id}")

    def ebenen_je_sportart(self) -> dict[str, dict[str, str]]:
        return {s.name: {k.id: self.ebene(k, s) for k in self.kennzahlen} for s in self.sportarten}

    def dosb_kategorie(self, s: Sportart) -> str:
        kats = {self.stamm.verbandskategorie(v) for v in s.verbaende}
        if "olympisch" in kats:
            return "olympisch"
        if "nichtolympisch" in kats:
            return "nichtolympisch"
        return "kein Spitzenverband"

    def zitiert_in(self) -> dict[str, list[str]]:
        """Quellen-ID → Kennzahlen, die sie zitieren."""
        out: dict[str, list[str]] = {q.id: [] for q in self.quellen}
        for k in self.kennzahlen:
            for q in k.literatur:
                out.setdefault(q, []).append(k.id)
        return out

    def quellen_sortiert(self) -> list[Quelle]:
        """Alphabetisch nach Kurzbeleg (Reihenfolge des Verzeichnisses)."""
        return sorted(self.quellen, key=lambda q: q.sortierschluessel)

    def zaehle(self, attr: str) -> dict[str, int]:
        return dict(Counter(getattr(k, attr) for k in self.kennzahlen))

    def nach_steuerung(self) -> dict[str, list[str]]:
        out: dict[str, list[str]] = {key: [] for key in self.stamm.steuerung}
        for k in self.kennzahlen:
            if k.steuerung:
                out[k.steuerung].append(k.id)
        return out

    # ---------- Prüfung ----------
    def pruefen(self) -> list[str]:
        """Gibt eine Liste von Fehlern zurück (leer = gültig)."""
        st, fehler = self.stamm, []
        ids = Counter(k.id for k in self.kennzahlen)
        fehler += [f"Doppelte Kennzahl-ID {i}" for i, n in ids.items() if n > 1]
        bekannt_q = {q.id for q in self.quellen}
        for k in self.kennzahlen:
            pruef = {
                "dimension": (k.dimension, st.dimensionen),
                "typ": (k.typ, st.indikatortypen),
                "qualitaet": (k.qualitaet, st.qualitaet),
                "verfuegbarkeit": (k.verfuegbarkeit, st.verfuegbarkeit),
                "sportartbezug": (k.sportartbezug, st.sportartbezug),
                "belastung": (k.belastung, st.stufen),
                "aufbau": (k.aufbau, [s for s in st.stufen if s != "keine"]),
            }
            for feld, (wert, erlaubt) in pruef.items():
                if wert not in erlaubt:
                    fehler.append(f"{k.id}: {feld}={wert!r} nicht in {list(erlaubt)}")
            if k.steuerung is not None and k.steuerung not in st.steuerung:
                fehler.append(f"{k.id}: steuerung={k.steuerung!r} unbekannt")
            if k.abgeleitet_von is not None and k.abgeleitet_von not in ids:
                fehler.append(f"{k.id}: abgeleitet_von={k.abgeleitet_von!r} unbekannt")
            fehler += [f"{k.id}: Quelle {q!r} unbekannt" for q in k.quellen if q not in st.quellennamen()]
            fehler += [f"{k.id}: Literatur {q!r} nicht in quellen.yaml" for q in k.literatur if q not in bekannt_q]
            for n in k.nutzung:
                if n.gruppe not in st.nutzergruppen:
                    fehler.append(f"{k.id}: Nutzergruppe {n.gruppe!r} unbekannt")
                if n.zweck not in st.zwecke:
                    fehler.append(f"{k.id}: Zweck {n.zweck!r} nicht in {list(st.zwecke)}")
            if not k.nutzung:
                fehler.append(f"{k.id}: keine Nutzung angegeben")
        for d in st.datenquellen:
            if d.get("status") not in st.datenquellen_status:
                fehler.append(f"Datenquelle {d.get('name')!r}: status={d.get('status')!r} unbekannt")
        for b in self.laender:
            if b.baustein not in st.steuerung:
                fehler.append(f"Länderbeispiel {b.land}/{b.instrument}: baustein={b.baustein!r} unbekannt")
            fehler += [f"Länderbeispiel {b.land}/{b.instrument}: Kennzahl {i!r} unbekannt" for i in b.kennzahlen if i not in ids]
            fehler += [f"Länderbeispiel {b.land}/{b.instrument}: Quelle ohne url" for q in b.quellen if not q.get("url")]
        fehler += self._pruefe_berechnungen(ids, bekannt_q)
        qids = Counter(q.id for q in self.quellen)
        fehler += [f"Doppelte Quellen-ID {i}" for i, n in qids.items() if n > 1]
        namen = Counter(s.name for s in self.sportarten)
        fehler += [f"Doppelte Sportart {n}" for n, c in namen.items() if c > 1]
        for s in self.sportarten:
            if s.olympisch not in st.olympisch:
                fehler.append(f"{s.name}: olympisch={s.olympisch!r} nicht in {list(st.olympisch)}")
            if s.paralympisch not in st.paralympisch:
                fehler.append(f"{s.name}: paralympisch={s.paralympisch!r} nicht in {list(st.paralympisch)}")
            fehler += [f"{s.name}: Verband {v!r} nicht in stammdaten.dosb_spitzenverbaende"
                       for v in s.verbaende if st.verbandskategorie(v) is None]
        fehler += [f"weitere_ssk_sportarten: Verband {v!r} unbekannt"
                   for v in st.weitere_ssk_sportarten if st.verbandskategorie(v) is None]
        return fehler

    def _pruefe_berechnungen(self, ids: Counter, bekannt_q: set[str]) -> list[str]:
        st, fehler = self.stamm, []
        je_id = {b.id: b for b in self.berechnungen}
        fehler += [f"{k.id}: keine Berechnung in berechnung.yaml" for k in self.kennzahlen if k.id not in je_id]
        for b in self.berechnungen:
            if b.id not in ids:
                fehler.append(f"Berechnung {b.id}: Kennzahl unbekannt")
                continue
            if not b.formeln:
                fehler.append(f"Berechnung {b.id}: keine Formel")
            for t in b.terme:
                ort = f"Berechnung {b.id}, Term {t.symbol}"
                if t.art not in TERM_ARTEN:
                    fehler.append(f"{ort}: art={t.art!r} nicht in {list(TERM_ARTEN)}")
                elif t.art == "daten" and t.quelle not in st.quellennamen():
                    fehler.append(f"{ort}: Datenquelle {t.quelle!r} unbekannt")
                elif t.art == "kennzahl" and t.quelle not in ids:
                    fehler.append(f"{ort}: Kennzahl {t.quelle!r} unbekannt")
                fehler += [f"{ort}: Literatur {q!r} unbekannt" for q in t.literatur if q not in bekannt_q]
            k = next(k for k in self.kennzahlen if k.id == b.id)
            if set(b.datenquellen()) != set(k.quellen):
                fehler.append(f"{b.id}: Datenquellen der Kennzahl {sorted(k.quellen)} passen nicht zur Berechnung {sorted(b.datenquellen())}")
        return fehler

    # ---------- Export ----------
    def to_dict(self) -> dict[str, Any]:
        """Serialisierbare Form für die Webseite, inkl. abgeleiteter Größen."""
        ebenen = self.ebenen_je_sportart()
        return {
            "stamm": asdict(self.stamm),
            "kennzahlen": [asdict(k) for k in self.kennzahlen],
            "sportarten": [
                asdict(s) | {
                    "dosb_kategorie": self.dosb_kategorie(s),
                    "verbaende_kategorie": {v: self.stamm.verbandskategorie(v) for v in s.verbaende},
                    "anzahl_sportart": sum(1 for e in ebenen[s.name].values() if e == "sportart"),
                }
                for s in self.sportarten
            ],
            "quellen": [
                asdict(q) | {"url": q.url, "zitiert_in": self.zitiert_in()[q.id]}
                for q in self.quellen_sortiert()
            ],
            "laender": [asdict(b) for b in sorted(self.laender, key=lambda b: _ascii(b.land))],
            "berechnungen": [asdict(b) for b in self.berechnungen],
            "abgeleitet": {
                "anzahl": len(self.kennzahlen),
                "verfuegbarkeit": self.zaehle("verfuegbarkeit"),
                "qualitaet": self.zaehle("qualitaet"),
                "sportartbezug": self.zaehle("sportartbezug"),
                "ebenen": ebenen,
                "steuerung": self.nach_steuerung(),
                "belastung": self.zaehle("belastung"),
                "aufbau": self.zaehle("aufbau"),
            },
        }
