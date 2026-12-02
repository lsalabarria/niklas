"""Datenmodell des Kennzahlenkatalogs.

Der Katalog besteht aus Stammdaten (Kategorien), Kennzahlen und Sportart-Profilen.
Alle Inhalte liegen als TOML in ``daten/``; dieses Modul liest sie ein, prüft sie
und leitet ab, auf welcher Ebene eine Kennzahl für eine Sportart vorliegt.
"""

from __future__ import annotations

from collections import Counter
from dataclasses import asdict, dataclass, field
from typing import Any

SKALA = {1: "gering", 2: "mittel", 3: "hoch"}


@dataclass(frozen=True)
class Nutzung:
    """Wer entscheidet mit einer Kennzahl was."""

    gruppe: str
    entscheidung: str


@dataclass(frozen=True)
class Kennzahl:
    id: str
    name: str
    dimension: str
    definition: str
    typ: str
    qualitaet: str
    verfuegbarkeit: str
    aufwand: str
    quellen: tuple[str, ...]
    sdg: str
    literatur: str
    grenze: str
    sportartbezug: str
    sportartbezug_text: str
    nutzung: tuple[Nutzung, ...]
    steuerung: str | None = None

    @classmethod
    def from_dict(cls, d: dict[str, Any]) -> Kennzahl:
        d = dict(d)
        d["quellen"] = tuple(d["quellen"])
        d["nutzung"] = tuple(Nutzung(**n) for n in d["nutzung"])
        return cls(**d)

    def nutzergruppen(self) -> set[str]:
        return {n.gruppe for n in self.nutzung}


@dataclass(frozen=True)
class Sportart:
    name: str
    verband: str
    cluster: str
    setting: str
    olympisch: bool
    paralympisch: bool
    vereinsdaten_sportartgenau: bool
    merkmale: dict[str, int] = field(hash=False)

    @classmethod
    def from_dict(cls, d: dict[str, Any]) -> Sportart:
        return cls(**d)


@dataclass(frozen=True)
class Stammdaten:
    dimensionen: list[str]
    nutzergruppen: list[str]
    datenquellen: list[str]
    indikatortypen: list[str]
    qualitaet: dict[str, str]
    verfuegbarkeit: dict[str, dict[str, str]]
    sportartbezug: dict[str, str]
    ebenen: dict[str, dict[str, str]]
    merkmale: dict[str, str]
    steuerung: dict[str, dict[str, str]]


def ebene(k: Kennzahl, s: Sportart) -> str:
    """Ebene, auf der Kennzahl ``k`` für Sportart ``s`` vorliegt.

    - direkt   → ``sportart``
    - merkmale → ``modelliert``
    - vereine  → ``sportart``, wenn genug Einspartenvereine im SEB, sonst ``cluster``
    - national → ``national``
    """
    match k.sportartbezug:
        case "direkt":
            return "sportart"
        case "merkmale":
            return "modelliert"
        case "vereine":
            return "sportart" if s.vereinsdaten_sportartgenau else "cluster"
        case "national":
            return "national"
    raise ValueError(f"Unbekannter Sportartbezug {k.sportartbezug!r} bei {k.id}")


@dataclass
class Katalog:
    stamm: Stammdaten
    kennzahlen: list[Kennzahl]
    sportarten: list[Sportart]

    # ---------- Prüfung ----------
    def pruefen(self) -> list[str]:
        """Gibt eine Liste von Fehlern zurück (leer = gültig)."""
        st, fehler = self.stamm, []
        ids = Counter(k.id for k in self.kennzahlen)
        fehler += [f"Doppelte Kennzahl-ID {i}" for i, n in ids.items() if n > 1]
        for k in self.kennzahlen:
            pruef = {
                "dimension": (k.dimension, st.dimensionen),
                "typ": (k.typ, st.indikatortypen),
                "qualitaet": (k.qualitaet, st.qualitaet),
                "verfuegbarkeit": (k.verfuegbarkeit, st.verfuegbarkeit),
                "sportartbezug": (k.sportartbezug, st.sportartbezug),
            }
            for feld, (wert, erlaubt) in pruef.items():
                if wert not in erlaubt:
                    fehler.append(f"{k.id}: {feld}={wert!r} nicht in {list(erlaubt)}")
            if k.steuerung is not None and k.steuerung not in st.steuerung:
                fehler.append(f"{k.id}: steuerung={k.steuerung!r} unbekannt")
            fehler += [f"{k.id}: Quelle {q!r} unbekannt" for q in k.quellen if q not in st.datenquellen]
            fehler += [f"{k.id}: Nutzergruppe {g!r} unbekannt" for g in k.nutzergruppen() if g not in st.nutzergruppen]
            if not k.nutzung:
                fehler.append(f"{k.id}: keine Nutzung angegeben")
        namen = Counter(s.name for s in self.sportarten)
        fehler += [f"Doppelte Sportart {n}" for n, c in namen.items() if c > 1]
        for s in self.sportarten:
            if set(s.merkmale) != set(st.merkmale):
                fehler.append(f"{s.name}: Merkmale {sorted(s.merkmale)} ≠ {sorted(st.merkmale)}")
            fehler += [f"{s.name}: {m}={v} nicht in 1–3" for m, v in s.merkmale.items() if v not in SKALA]
        return fehler

    # ---------- Auswertungen ----------
    def zaehle(self, attr: str) -> dict[str, int]:
        return dict(Counter(getattr(k, attr) for k in self.kennzahlen))

    def ebenen_je_sportart(self) -> dict[str, dict[str, str]]:
        return {s.name: {k.id: ebene(k, s) for k in self.kennzahlen} for s in self.sportarten}

    def vergleichsgruppe(self, s: Sportart) -> list[str]:
        return [o.name for o in self.sportarten if o.cluster == s.cluster and o.name != s.name]

    def nach_steuerung(self) -> dict[str, list[str]]:
        out: dict[str, list[str]] = {key: [] for key in self.stamm.steuerung}
        for k in self.kennzahlen:
            if k.steuerung:
                out[k.steuerung].append(k.id)
        return out

    def to_dict(self) -> dict[str, Any]:
        """Serialisierbare Form für die Webseite, inkl. abgeleiteter Größen."""
        return {
            "stamm": asdict(self.stamm),
            "kennzahlen": [asdict(k) for k in self.kennzahlen],
            "sportarten": [asdict(s) | {"vergleichsgruppe": self.vergleichsgruppe(s)} for s in self.sportarten],
            "abgeleitet": {
                "anzahl": len(self.kennzahlen),
                "verfuegbarkeit": self.zaehle("verfuegbarkeit"),
                "qualitaet": self.zaehle("qualitaet"),
                "sportartbezug": self.zaehle("sportartbezug"),
                "ebenen": self.ebenen_je_sportart(),
                "steuerung": self.nach_steuerung(),
                "skala": SKALA,
            },
        }
