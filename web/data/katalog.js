// automatisch erzeugt mit `uv run niklas-web` – nicht von Hand bearbeiten
window.KATALOG = {
 "stamm": {
  "dimensionen": [
   "Ökonomisch",
   "Ökologisch",
   "Sozial"
  ],
  "nutzergruppen": [
   "BMI/BISp",
   "Spitzenverbände",
   "DOSB/LSB",
   "Vereine",
   "Kommunen"
  ],
  "datenquellen": [
   {
    "name": "SSK",
    "titel": "Sportsatellitenkonto",
    "traeger": "Im Auftrag von Bundeswirtschaftsministerium und BISp",
    "rhythmus": "unregelmäßig, mehrere Berichtsjahre",
    "status": "vorhanden",
    "beschreibung": "Ökonomische Kennzahlen der Sportwirtschaft (Wertschöpfung, Beschäftigung) in der Systematik der Volkswirtschaftlichen Gesamtrechnung; dazu eine Konsumerhebung der privaten Haushalte nach 71 Sportarten."
   },
   {
    "name": "SEB",
    "titel": "Sportentwicklungsbericht",
    "traeger": "BISp, DOSB und Landessportbünde; Durchführung Deutsche Sporthochschule Köln",
    "rhythmus": "etwa alle zwei Jahre (Wellen 1–9)",
    "status": "vorhanden",
    "beschreibung": "Bundesweite Online-Befragung von Sportvereinen zu Angebot, Mitgliedern, Finanzen, Personal, Anlagen und Problemen; in Welle 9 auch Fragen zu Nachhaltigkeit."
   },
   {
    "name": "DOSB-Bestandserhebung",
    "titel": "Bestandserhebung des DOSB",
    "traeger": "Deutscher Olympischer Sportbund",
    "rhythmus": "jährlich, Stichtag 1. Januar",
    "status": "vorhanden",
    "beschreibung": "Mitgliedschaften in Sportvereinen nach Landessportbund und Spitzenverband, nach Alter und Geschlecht. Zählt Mitgliedschaften, nicht Personen."
   },
   {
    "name": "DBS",
    "titel": "Mitgliedsdaten des Behindertensports",
    "traeger": "Deutscher Behindertensportverband",
    "rhythmus": "jährlich",
    "status": "zugang_klaeren",
    "beschreibung": "Mitglieder im Behinderten- und Rehabilitationssport, nach Fachbereichen. Gliederung und Zugang sind noch zu klären."
   },
   {
    "name": "RKI",
    "titel": "Gesundheitssurveys des Robert Koch-Instituts",
    "traeger": "Robert Koch-Institut",
    "rhythmus": "regelmäßige Befragungswellen",
    "status": "vorhanden",
    "beschreibung": "Repräsentative Befragungen zur Gesundheit der Bevölkerung (u. a. GEDA, für Kinder KiGGS), darin körperliche Aktivität und Erreichen der Bewegungsempfehlung."
   },
   {
    "name": "DWD",
    "titel": "Klimadaten des Deutschen Wetterdienstes",
    "traeger": "Deutscher Wetterdienst",
    "rhythmus": "laufend; Klimaprojektionen",
    "status": "vorhanden",
    "beschreibung": "Beobachtete und projizierte Klimakenngrößen wie Hitzetage, Starkregen und Schneetage, frei verfügbar über das Climate Data Center."
   },
   {
    "name": "Eurostat",
    "titel": "Sportstatistiken von Eurostat",
    "traeger": "Statistisches Amt der EU",
    "rhythmus": "jährlich",
    "status": "vorhanden",
    "beschreibung": "Europäisch vergleichbare Kennzahlen zum Sport, u. a. Beschäftigung im Sport aus der Arbeitskräfteerhebung."
   },
   {
    "name": "Verbandsmeldung",
    "titel": "Einheitliche Meldung der Spitzenverbände",
    "traeger": "Spitzenverbände, z. B. über die Zielvereinbarungen mit DOSB und BMI",
    "rhythmus": "jährlich (vorgeschlagen)",
    "status": "neu",
    "beschreibung": "Gibt es noch nicht. Wenige Pflichtangaben je Spitzenverband, etwa Einnahmenstruktur, Treibhausgasbilanz und Frauenanteil im Präsidium, angedockt an bestehende Meldewege."
   },
   {
    "name": "SDS-Projekt",
    "titel": "Datengrundlage zu Sportstätten und Flächen",
    "traeger": "zu klären",
    "rhythmus": "zu klären",
    "status": "zugang_klaeren",
    "beschreibung": "Grundlage für Flächen- und Anlagenbedarf je Sportart (Normflächen, Anlagenbestand). Bezeichnung, Träger und Zugang sind noch zu klären."
   },
   {
    "name": "Neue Stichprobe",
    "titel": "Befragung aktiver Sporttreibender zu Mobilität und Ausrüstung",
    "traeger": "neu aufzusetzen",
    "rhythmus": "etwa alle vier Jahre (vorgeschlagen)",
    "status": "neu",
    "beschreibung": "Gibt es noch nicht. Erfasst Wege zu Training und Wettkampf, Verkehrsmittel, Sportreisen und Ausrüstung je Sportart, als Grundlage für CO₂ je Aktivem (Vorbild Wicker 2019)."
   },
   {
    "name": "GUIDE-Survey",
    "titel": "Bevölkerungsbefragung GUIDE",
    "traeger": "BISp-Projekt (Jaitner et al. 2026)",
    "rhythmus": "einmalig, Wiederholung nötig",
    "status": "neu",
    "beschreibung": "Befragung zur gesellschaftlichen Bedeutung des Spitzensports, u. a. Zustimmung zur Förderung und Vorbildwirkung. Für eine Zeitreihe müsste sie regelmäßig wiederholt werden."
   },
   {
    "name": "MiD",
    "titel": "Mobilität in Deutschland",
    "traeger": "Im Auftrag des Bundesverkehrsministeriums (infas, DLR u. a.)",
    "rhythmus": "mehrjährig (zuletzt 2023/24)",
    "status": "vorhanden",
    "beschreibung": "Große Haushaltsbefragung zum Alltagsverkehr mit Wegezweck, Verkehrsmittel und Weglänge. Grundlage für Wege zu Training und Wettkampf; ob Sportwege getrennt ausgewiesen sind, ist zu prüfen. Nicht nach Sportart."
   },
   {
    "name": "UBA",
    "titel": "Emissionsfaktoren des Umweltbundesamts",
    "traeger": "Umweltbundesamt",
    "rhythmus": "regelmäßig aktualisiert",
    "status": "vorhanden",
    "beschreibung": "Treibhausgasemissionen je Personenkilometer und Verkehrsmittel (u. a. aus dem Modell TREMOD). Macht aus Wegen und Reisen CO₂-Werte."
   },
   {
    "name": "BBSR",
    "titel": "Vergleichswerte für den Energieverbrauch von Nichtwohngebäuden",
    "traeger": "Bundesinstitut für Bau-, Stadt- und Raumforschung",
    "rhythmus": "bei Fortschreibung der Bekanntmachung",
    "status": "vorhanden",
    "beschreibung": "Typische Wärme- und Stromverbräuche je Quadratmeter für Gebäudearten, darunter Sporthallen und Hallenbäder. Grundlage, um Anlagenbedarf in Energie umzurechnen."
   },
   {
    "name": "SOEP",
    "titel": "Sozio-oekonomisches Panel",
    "traeger": "DIW Berlin",
    "rhythmus": "jährlich, Panel seit 1984",
    "status": "zugang_klaeren",
    "beschreibung": "Wiederholte Befragung derselben Haushalte und Personen, mit Einkommen und Fragen zur Sportaktivität. Erlaubt Auswertungen von Sport nach Einkommen und im Lebensverlauf. Datenzugang über Nutzungsvertrag."
   },
   {
    "name": "ZiviZ-Survey",
    "titel": "ZiviZ-Survey",
    "traeger": "ZiviZ im Stifterverband",
    "rhythmus": "etwa alle fünf bis sechs Jahre (2012, 2017, 2023)",
    "status": "vorhanden",
    "beschreibung": "Repräsentative Befragung zivilgesellschaftlicher Organisationen, mit Sonderauswertung für Sportvereine (2023). Zweite Quelle neben dem SEB, etwa zu Finanzierungsmix und Ehrenamt."
   },
   {
    "name": "MoMo",
    "titel": "Motorik-Modul-Längsschnittstudie",
    "traeger": "Karlsruher Institut für Technologie, Modul der KiGGS-Studie des RKI",
    "rhythmus": "Wellen 2003–06, 2009–12, 2014–17, 2018–20",
    "status": "zugang_klaeren",
    "beschreibung": "Motorik und körperlich-sportliche Aktivität von Kindern und Jugendlichen, teils dieselben Personen über mehrere Wellen. Ergänzt S6 für junge Menschen und erlaubt echte Verläufe statt Kohortenvergleich beim Drop-out."
   },
   {
    "name": "DOSB-Gleichstellungsbericht",
    "titel": "Gleichstellungsbericht des DOSB",
    "traeger": "Deutscher Olympischer Sportbund",
    "rhythmus": "jährlich",
    "status": "vorhanden",
    "beschreibung": "Frauenanteile in Präsidien, Gremien und Geschäftsstellen der DOSB-Mitgliedsorganisationen, auf Basis einer Abfrage bei den Verbänden."
   },
   {
    "name": "BA-Statistik BuT",
    "titel": "Statistik zu Bildung und Teilhabe",
    "traeger": "Statistik der Bundesagentur für Arbeit",
    "rhythmus": "laufend",
    "status": "vorhanden",
    "beschreibung": "Inanspruchnahme der Leistungen aus dem Bildungs- und Teilhabepaket, darunter der monatliche Teilhabebetrag, der z. B. für Vereinsbeiträge genutzt werden kann. Zeigt, ob Teilhabeförderung ankommt."
   }
  ],
  "indikatortypen": [
   "Input",
   "Prozess",
   "Output",
   "Outcome"
  ],
  "qualitaet": {
   "A": "gemessen, amtlich oder Register",
   "B": "faktische Selbstauskunft",
   "C": "Einschätzung oder Zustimmung",
   "M": "modelliert aus mehreren Quellen"
  },
  "verfuegbarkeit": {
   "sofort": {
    "label": "Heute berechenbar",
    "detail": "aus vorhandenen Daten"
   },
   "melde": {
    "label": "Kleine Ergänzung",
    "detail": "bestehender Meldewege"
   },
   "pilot": {
    "label": "Pilot nötig",
    "detail": "neue Stichprobe oder Modell"
   }
  },
  "sportartbezug": {
   "ssk": "direkt nach SSK-Sportart",
   "verband": "über den DOSB-Spitzenverband",
   "merkmale": "modelliert über Merkmalsprofil",
   "vereine": "über Vereine (SEB)",
   "national": "nur national"
  },
  "ebenen": {
   "sportart": {
    "label": "Sportart",
    "detail": "Werte für genau diese Sportart"
   },
   "verband": {
    "label": "Spitzenverband gesamt",
    "detail": "Verband deckt weitere Sportarten mit ab"
   },
   "modelliert": {
    "label": "Modelliert",
    "detail": "aus einem Merkmalsprofil, das noch festzulegen ist"
   },
   "offen": {
    "label": "Fallzahl offen",
    "detail": "Vereine der Sportart im SEB noch nicht ausgezählt"
   },
   "zu_wenig": {
    "label": "Zu wenige Vereine",
    "detail": "keine eigenen Werte aus dem SEB"
   },
   "keine": {
    "label": "Nicht verfügbar",
    "detail": "kein eigener Spitzenverband"
   },
   "national": {
    "label": "Nur national",
    "detail": "Kontextkennzahl ohne Sportartbezug"
   }
  },
  "steuerung": {
   "outcome": {
    "titel": "Outcome-Kennzahlen aus Befragungen",
    "text": "Wenige Wirkungskennzahlen, regelmäßig erhoben. England misst Beteiligung mit dem Active Lives Survey; die Niederlande begleiten den Sportpakt mit festen Langfrist-Indikatoren."
   },
   "prozess": {
    "titel": "Prozessanforderungen an Geförderte",
    "text": "Geförderte Organisationen weisen Pläne und wenige Kennzahlen nach. UK Sport und Sport England knüpfen Förderung an Nachhaltigkeits-Aktionspläne und einen Governance-Code, gestaffelt nach Fördersumme."
   },
   "wert": {
    "titel": "Wert in Geld",
    "text": "Eine monetarisierte Kennzahl für die politische Argumentation. Sport England beziffert den sozialen Wert des Breitensports jährlich."
   }
  },
  "zwecke": {
   "entscheidung": "Entscheidung",
   "begruendung": "Begründung",
   "beobachtung": "Beobachtung"
  },
  "olympisch": {
   "sommer": "olympisch (Sommer, LA 2028)",
   "winter": "olympisch (Winter, Milano Cortina 2026)",
   "teilweise": "teilweise olympisch",
   "nein": "nicht olympisch"
  },
  "paralympisch": {
   "ja": "paralympisch",
   "teilweise": "teilweise paralympisch",
   "nein": "nicht paralympisch"
  },
  "dosb_spitzenverbaende": {
   "olympisch": [
    "American Football",
    "Alpenverein",
    "Badminton",
    "Base-/Softball",
    "Basketball",
    "Bob&Schlitten",
    "Boxsport",
    "Cricket",
    "Curling",
    "Eishockey",
    "Eislaufen",
    "Eisschnelllauf",
    "Fechten",
    "Fußball",
    "Gewichtheben",
    "Golf",
    "Handball",
    "Hockey",
    "Judo",
    "Kanu",
    "Lacrosse",
    "Leichtathletik",
    "Mod. Fünfkampf",
    "Radsport",
    "Reiten",
    "Ringen",
    "Rollsport",
    "Rudern",
    "Rugby",
    "Schützen",
    "Schwimmen",
    "Segeln",
    "Ski",
    "Snowboard",
    "Squash",
    "Taekwondo",
    "Tennis",
    "Tischtennis",
    "Triathlon",
    "Turnen",
    "Volleyball",
    "Wellenreiten"
   ],
   "nichtolympisch": [
    "Aero",
    "Behindertensport",
    "Billard",
    "Boccia, Boule",
    "Cheerleading",
    "Dart",
    "Eisstockschießen",
    "Floorball",
    "Frisbee",
    "Gehörlosensport",
    "Ju-Jutsu",
    "Karate",
    "Kegeln",
    "Kickboxen",
    "Kraftdreikampf",
    "DLRG",
    "Minigolf",
    "Motorsportbund",
    "Motoryacht",
    "Rasenkraftsport",
    "Schach",
    "Skibob",
    "Special Olympics",
    "Sportakrobatik",
    "Sporttauchen",
    "Tanzen",
    "Wasserski"
   ]
  },
  "datenquellen_status": {
   "vorhanden": "vorhanden",
   "zugang_klaeren": "Zugang klären",
   "neu": "neu zu erheben"
  }
 },
 "kennzahlen": [
  {
   "id": "Ö1",
   "name": "Sportbezogene Bruttowertschöpfung",
   "dimension": "Ökonomisch",
   "definition": "Bruttowertschöpfung der Sportwirtschaft und ihr Anteil an der gesamten Wertschöpfung.",
   "typ": "Output",
   "qualitaet": "M",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "SSK"
   ],
   "sdg": "SDG 8",
   "literatur": [
    "ahlert2013"
   ],
   "grenze": "Aufschlüsselung nach Sportarten nur teilweise im SSK vorhanden.",
   "sportartbezug": "national",
   "sportartbezug_text": "Das SSK weist Wertschöpfung nur teilweise nach Sportarten aus; ob sich das aufteilen lässt, ist zu prüfen.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "zweck": "begruendung",
     "verwendung": "Höhe der Bundessportförderung gegenüber dem Haushalt begründen"
    },
    {
     "gruppe": "Spitzenverbände",
     "zweck": "begruendung",
     "verwendung": "Wirtschaftliche Bedeutung der Sportart gegenüber Politik und Sponsoren belegen"
    }
   ],
   "steuerung": "wert",
   "literatur_hinweis": null,
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "Ö2",
   "name": "Beschäftigung im Sport",
   "dimension": "Ökonomisch",
   "definition": "Anteil der Erwerbstätigen in der Sportwirtschaft an allen Erwerbstätigen, im EU-Vergleich.",
   "typ": "Output",
   "qualitaet": "A",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "SSK",
    "Eurostat"
   ],
   "sdg": "SDG 8.5",
   "literatur": [
    "ahlert2013",
    "eurostat-destatis"
   ],
   "grenze": "Nicht nach Sportarten, nur national.",
   "sportartbezug": "national",
   "sportartbezug_text": "Die Beschäftigungsstatistik kennt keine Sportarten.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "zweck": "beobachtung",
     "verwendung": "Arbeitsmarkt Sport im EU-Vergleich verfolgen"
    },
    {
     "gruppe": "DOSB/LSB",
     "zweck": "entscheidung",
     "verwendung": "Programme für hauptamtliches Personal und Qualifizierung planen"
    }
   ],
   "steuerung": null,
   "literatur_hinweis": null,
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "Ö3",
   "name": "Sportkonsum je Sportart",
   "dimension": "Ökonomisch",
   "definition": "Ausgaben der privaten Haushalte für eine Sportart insgesamt (Marktvolumen) und ihre Zusammensetzung: Ausrüstung, Beiträge, Kurse, Sportreisen.",
   "typ": "Output",
   "qualitaet": "B",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "SSK"
   ],
   "sdg": "SDG 12",
   "literatur": [
    "preuss2012",
    "ahlert2019",
    "preuss2021"
   ],
   "grenze": "Aktualität der letzten Konsumerhebung prüfen.",
   "sportartbezug": "ssk",
   "sportartbezug_text": "Die SSK-Konsumerhebung ist nach den 71 SSK-Sportarten gegliedert.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "zweck": "beobachtung",
     "verwendung": "Entwicklung der Sportwirtschaft je Sportart verfolgen (Sportsatellitenkonto)"
    },
    {
     "gruppe": "Spitzenverbände",
     "zweck": "entscheidung",
     "verwendung": "Material- und Ausrüstungsregeln im Wettkampf mit Blick auf Kosten und Ressourcen prüfen"
    }
   ],
   "steuerung": null,
   "literatur_hinweis": null,
   "abgrenzung": "Gleiche Datenbasis wie S3. Ö3 betrachtet die Sportart als Wirtschaftsfaktor (Summe aller Ausgaben), S3 die Belastung der einzelnen Person.",
   "abgeleitet_von": null
  },
  {
   "id": "Ö4",
   "name": "Finanzielle Resilienz der Vereine",
   "dimension": "Ökonomisch",
   "definition": "Diversifizierung der Einnahmen (Konzentrationsindex) und Anteil der Vereine mit existenziellem Finanzproblem, je Sportart über Einspartenvereine.",
   "typ": "Outcome",
   "qualitaet": "B",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "SEB",
    "ZiviZ-Survey"
   ],
   "sdg": "SDG 8",
   "literatur": [
    "wicker2015",
    "feiler2023",
    "cordery2013"
   ],
   "grenze": "Problemeinschätzung ist Stufe C; Einnahmenstruktur Stufe B.",
   "sportartbezug": "vereine",
   "sportartbezug_text": "Über Einspartenvereine im SEB; bei zu wenigen Vereinen einer Sportart keine eigenen Werte.",
   "nutzung": [
    {
     "gruppe": "DOSB/LSB",
     "zweck": "entscheidung",
     "verwendung": "Beratungs- und Förderprogramme auf finanziell gefährdete Vereinstypen ausrichten"
    },
    {
     "gruppe": "Spitzenverbände",
     "zweck": "beobachtung",
     "verwendung": "Tragfähigkeit der Vereinsbasis der eigenen Sportart einschätzen"
    }
   ],
   "steuerung": "outcome",
   "literatur_hinweis": null,
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "Ö5",
   "name": "Förderabhängigkeit der Spitzenverbände",
   "dimension": "Ökonomisch",
   "definition": "Anteil öffentlicher Mittel an den Gesamteinnahmen eines Spitzenverbands und Streuung der übrigen Einnahmequellen.",
   "typ": "Input",
   "qualitaet": "A",
   "verfuegbarkeit": "melde",
   "aufwand": "gering (Verbände)",
   "quellen": [
    "Verbandsmeldung"
   ],
   "sdg": "SDG 17",
   "literatur": [
    "wicker2014",
    "winand2010"
   ],
   "grenze": "Kennzahl aus geprüften Abschlüssen; einheitliche Meldung im Rahmen der Zielvereinbarungen nötig.",
   "sportartbezug": "verband",
   "sportartbezug_text": "Meldung je Spitzenverband.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "zweck": "entscheidung",
     "verwendung": "Zielvereinbarungen und Förderbedingungen gestalten, Folgen von Kürzungen abschätzen"
    },
    {
     "gruppe": "Spitzenverbände",
     "zweck": "entscheidung",
     "verwendung": "Einnahmen strategisch verbreitern"
    }
   ],
   "steuerung": "prozess",
   "literatur_hinweis": null,
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "Ö6",
   "name": "Vermiedene Gesundheitskosten",
   "dimension": "Ökonomisch",
   "definition": "Der Gesundheitsnutzen aus S6 in Geld: zusätzliche gesundheitswirksam aktive Personen durch den Vereinssport × vermiedene Krankheitskosten je Person (SROI-Logik).",
   "typ": "Outcome",
   "qualitaet": "M",
   "verfuegbarkeit": "pilot",
   "aufwand": "keiner",
   "quellen": [
    "DOSB-Bestandserhebung",
    "RKI"
   ],
   "sdg": "SDG 3",
   "literatur": [
    "davies2019",
    "ding2016"
   ],
   "grenze": "Modellannahmen bestimmen das Ergebnis; Bandbreiten statt Punktwerte berichten.",
   "sportartbezug": "national",
   "sportartbezug_text": "Über Aktive je Sportart und Belastungsintensität modellierbar, die Effektgrößen sind aber nicht sportartspezifisch.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "zweck": "begruendung",
     "verwendung": "Sportförderung gegenüber Haushalt und Gesundheitspolitik begründen"
    }
   ],
   "steuerung": "wert",
   "literatur_hinweis": null,
   "abgrenzung": "Keine eigene Messung, sondern die Umrechnung von S6 in Geld. In einer Gesamtbewertung nur S6 oder Ö6 verwenden, sonst zählt dieselbe Wirkung doppelt.",
   "abgeleitet_von": "S6"
  },
  {
   "id": "E1",
   "name": "CO₂ je Aktivem und Sportart",
   "dimension": "Ökologisch",
   "definition": "Jährliche Emissionen je aktiver Person aus Wegen zu Training und Wettkampf, Sportreisen und Ausrüstung, je Sportart.",
   "typ": "Outcome",
   "qualitaet": "M",
   "verfuegbarkeit": "pilot",
   "aufwand": "keiner",
   "quellen": [
    "Neue Stichprobe",
    "DOSB-Bestandserhebung",
    "SSK",
    "MiD",
    "UBA"
   ],
   "sdg": "SDG 13",
   "literatur": [
    "wicker2019",
    "wicker2018",
    "preuss2021"
   ],
   "grenze": "Stichprobe ca. alle vier Jahre; Vereine müssen nichts bilanzieren.",
   "sportartbezug": "merkmale",
   "sportartbezug_text": "Reiseradius, Wettkampfhäufigkeit und Ausrüstung aus dem Merkmalsprofil, geeicht mit der Stichprobe.",
   "nutzung": [
    {
     "gruppe": "Spitzenverbände",
     "zweck": "entscheidung",
     "verwendung": "Wettkampfsysteme, Ligazuschnitte und Reisewege überprüfen"
    },
    {
     "gruppe": "BMI/BISp",
     "zweck": "beobachtung",
     "verwendung": "Beitrag des Sports in der Klimaberichterstattung ausweisen"
    }
   ],
   "steuerung": null,
   "literatur_hinweis": null,
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "E2",
   "name": "Umweltbilanz und -plan der Spitzenverbände",
   "dimension": "Ökologisch",
   "definition": "Liegt eine Treibhausgasbilanz (mindestens Energie und Reisen) und ein Umweltplan mit Zielen vor? Wenn ja: Emissionen je Mitglied.",
   "typ": "Prozess",
   "qualitaet": "B",
   "verfuegbarkeit": "melde",
   "aufwand": "mittel (Verbände)",
   "quellen": [
    "Verbandsmeldung"
   ],
   "sdg": "SDG 12, 13",
   "literatur": [
    "santini2021",
    "piller2024",
    "emas"
   ],
   "grenze": "Aufwand für kleine Verbände: nach Fördersumme staffeln.",
   "sportartbezug": "verband",
   "sportartbezug_text": "Bilanz und Plan je Spitzenverband.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "zweck": "entscheidung",
     "verwendung": "Nachhaltigkeitsplan als Förderbedingung einführen (Modell UK Sport)"
    },
    {
     "gruppe": "Spitzenverbände",
     "zweck": "entscheidung",
     "verwendung": "Eigene Klimaziele setzen und Fortschritt belegen"
    }
   ],
   "steuerung": "prozess",
   "literatur_hinweis": null,
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "E3",
   "name": "Flächen- und Infrastrukturintensität",
   "dimension": "Ökologisch",
   "definition": "Normflächen- und Anlagenbedarf je 1.000 Aktive einer Sportart; Anteil der Ausübung, die an Anlagen gebunden ist.",
   "typ": "Input",
   "qualitaet": "M",
   "verfuegbarkeit": "pilot",
   "aufwand": "keiner",
   "quellen": [
    "SDS-Projekt",
    "DOSB-Bestandserhebung",
    "BBSR"
   ],
   "sdg": "SDG 11, 15",
   "literatur": [
    "hallmann2012",
    "emas"
   ],
   "grenze": "Normflächen sind Planwerte, keine gemessene Nutzung.",
   "sportartbezug": "merkmale",
   "sportartbezug_text": "Normfläche und Anlagenbindung aus dem Merkmalsprofil × Aktive.",
   "nutzung": [
    {
     "gruppe": "Kommunen",
     "zweck": "entscheidung",
     "verwendung": "Flächenbedarf verschiedener Sportarten in der Sportentwicklungsplanung abwägen"
    },
    {
     "gruppe": "BMI/BISp",
     "zweck": "beobachtung",
     "verwendung": "Ressourcenintensität der Sportarten einordnen"
    }
   ],
   "steuerung": null,
   "literatur_hinweis": "EMAS-Kernindikator Flächenverbrauch",
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "E4",
   "name": "Klimaexposition je Sportart",
   "dimension": "Ökologisch",
   "definition": "Wetter- und Outdoorabhängigkeit einer Sportart, verknüpft mit Hitzetagen, Starkregen und Schneetagen heute und in Klimaprojektionen.",
   "typ": "Input",
   "qualitaet": "A",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "DWD"
   ],
   "sdg": "SDG 13.1",
   "literatur": [
    "orr2019",
    "orr2022",
    "bisp-roadmap2025"
   ],
   "grenze": "Klassifikation der Sportarten nach Exposition muss einmalig festgelegt werden.",
   "sportartbezug": "merkmale",
   "sportartbezug_text": "Setting und Wetterabhängigkeit aus dem Merkmalsprofil × DWD-Klimadaten.",
   "nutzung": [
    {
     "gruppe": "Spitzenverbände",
     "zweck": "entscheidung",
     "verwendung": "Trainings- und Wettkampfzeiten sowie Kalender an Hitze und Schneemangel anpassen"
    },
    {
     "gruppe": "BMI/BISp",
     "zweck": "entscheidung",
     "verwendung": "Forschungs- und Förderschwerpunkte zur Klimaanpassung priorisieren"
    }
   ],
   "steuerung": null,
   "literatur_hinweis": null,
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "E5",
   "name": "Anpassungsmaßnahmen der Vereine",
   "dimension": "Ökologisch",
   "definition": "Anteil der Vereine mit Maßnahmen gegen Hitze und Extremwetter: Hitzeplan, verlegte Trainingszeiten, Beschattung, Trinkwasser.",
   "typ": "Prozess",
   "qualitaet": "B",
   "verfuegbarkeit": "melde",
   "aufwand": "gering (SEB-Frage)",
   "quellen": [
    "SEB"
   ],
   "sdg": "SDG 13.1",
   "literatur": [
    "orr2019"
   ],
   "grenze": "Neue Faktenfrage im SEB nötig.",
   "sportartbezug": "vereine",
   "sportartbezug_text": "Über Einspartenvereine im SEB; bei zu wenigen Vereinen einer Sportart keine eigenen Werte.",
   "nutzung": [
    {
     "gruppe": "DOSB/LSB",
     "zweck": "entscheidung",
     "verwendung": "Beratung zur Klimaanpassung gezielt anbieten"
    },
    {
     "gruppe": "Kommunen",
     "zweck": "entscheidung",
     "verwendung": "Anpassungsbedarf an öffentlichen Anlagen priorisieren"
    }
   ],
   "steuerung": "prozess",
   "literatur_hinweis": null,
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "E6",
   "name": "Umweltmaßnahmen der Vereine",
   "dimension": "Ökologisch",
   "definition": "Anteil der Vereine, die in den letzten drei Jahren konkrete Maßnahmen umgesetzt haben: Ökostrom, LED, PV, Mehrweg, organisierte Fahrgemeinschaften.",
   "typ": "Prozess",
   "qualitaet": "B",
   "verfuegbarkeit": "melde",
   "aufwand": "gering (SEB-Frage)",
   "quellen": [
    "SEB"
   ],
   "sdg": "SDG 12, 13",
   "literatur": [
    "seb",
    "seb-w9-jsm2026",
    "seb-teil4-2026",
    "gallagher2018"
   ],
   "grenze": "Heute nur Zustimmungsitems (Stufe C); Umbau zu Faktenfragen hebt auf Stufe B.",
   "sportartbezug": "vereine",
   "sportartbezug_text": "Über Einspartenvereine im SEB; bei zu wenigen Vereinen einer Sportart keine eigenen Werte.",
   "nutzung": [
    {
     "gruppe": "DOSB/LSB",
     "zweck": "beobachtung",
     "verwendung": "Fortschritt der Vereinsbasis verfolgen"
    },
    {
     "gruppe": "Vereine",
     "zweck": "entscheidung",
     "verwendung": "Maßnahmen im Vergleich mit ähnlichen Vereinen auswählen"
    }
   ],
   "steuerung": "prozess",
   "literatur_hinweis": "Heute über SEB W9 Frage 23",
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "S1",
   "name": "Kinder, Frauen und Ältere je Sportart",
   "dimension": "Sozial",
   "definition": "Anteile von Kindern und Jugendlichen, Frauen und Mädchen sowie Menschen über 60 an den Mitgliedschaften je Spitzenverband.",
   "typ": "Output",
   "qualitaet": "A",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "DOSB-Bestandserhebung"
   ],
   "sdg": "SDG 3, 5",
   "literatur": [
    "eime2016",
    "dosb-bestandserhebung"
   ],
   "grenze": "Mitgliedschaften, nicht Personen; Mehrfachmitgliedschaften möglich.",
   "sportartbezug": "verband",
   "sportartbezug_text": "Die DOSB-Bestandserhebung ist nach Spitzenverbänden gegliedert, nicht nach SSK-Sportarten.",
   "nutzung": [
    {
     "gruppe": "Spitzenverbände",
     "zweck": "entscheidung",
     "verwendung": "Zielgruppenstrategien ausrichten"
    },
    {
     "gruppe": "DOSB/LSB",
     "zweck": "beobachtung",
     "verwendung": "Entwicklung des organisierten Sports verfolgen"
    }
   ],
   "steuerung": null,
   "literatur_hinweis": null,
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "S2",
   "name": "Drop-out im Jugendalter",
   "dimension": "Sozial",
   "definition": "Rückgang der Mitgliedschaften zwischen den Altersgruppen 15–18 und 19–26 Jahre je Spitzenverband und Geschlecht, im Zeitverlauf.",
   "typ": "Outcome",
   "qualitaet": "A",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "DOSB-Bestandserhebung",
    "MoMo"
   ],
   "sdg": "SDG 3",
   "literatur": [
    "crane2015",
    "back2022",
    "eime2016"
   ],
   "grenze": "Näherung über Alterskohorten der Bestandserhebung, keine individuellen Verläufe. MoMo bietet echte Verläufe, aber nicht je Sportart.",
   "sportartbezug": "verband",
   "sportartbezug_text": "Die DOSB-Bestandserhebung ist nach Spitzenverbänden gegliedert, nicht nach SSK-Sportarten.",
   "nutzung": [
    {
     "gruppe": "Spitzenverbände",
     "zweck": "entscheidung",
     "verwendung": "Maßnahmen zur Nachwuchsbindung, besonders bei Mädchen, planen"
    },
    {
     "gruppe": "DOSB/LSB",
     "zweck": "entscheidung",
     "verwendung": "Programme gegen Drop-out priorisieren"
    }
   ],
   "steuerung": "outcome",
   "literatur_hinweis": null,
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "S3",
   "name": "Kosten der Ausübung",
   "dimension": "Sozial",
   "definition": "Typische jährliche Kosten für eine aktive Person einer Sportart (Beitrag, Ausrüstung, Reisen) im Verhältnis zum verfügbaren Einkommen des unteren Fünftels der Haushalte.",
   "typ": "Input",
   "qualitaet": "B",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "SSK",
    "SEB",
    "SOEP",
    "BA-Statistik BuT"
   ],
   "sdg": "SDG 10",
   "literatur": [
    "preuss2012",
    "asc-cost-of-sport",
    "kroshus2021"
   ],
   "grenze": "Aktualität der Konsumdaten prüfen.",
   "sportartbezug": "ssk",
   "sportartbezug_text": "Ausgaben aus dem SSK je Sportart, Beiträge aus dem SEB.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "zweck": "beobachtung",
     "verwendung": "Teilhabehürden nach Sportart erkennen"
    },
    {
     "gruppe": "Spitzenverbände",
     "zweck": "entscheidung",
     "verwendung": "Günstige Einstiegsangebote entwickeln"
    }
   ],
   "steuerung": null,
   "literatur_hinweis": null,
   "abgrenzung": "Gleiche Datenbasis wie Ö3, aber je Person und im Verhältnis zum Einkommen: misst die Hürde für Teilhabe, nicht die Marktgröße.",
   "abgeleitet_von": null
  },
  {
   "id": "S4",
   "name": "Inklusion",
   "dimension": "Sozial",
   "definition": "Mitglieder im Behindertensport je Sportart und Anteil der Vereine mit inklusiven Angeboten.",
   "typ": "Output",
   "qualitaet": "B",
   "verfuegbarkeit": "melde",
   "aufwand": "keiner",
   "quellen": [
    "DBS",
    "SEB"
   ],
   "sdg": "SDG 10",
   "literatur": [
    "klenk2019",
    "seemuller2025",
    "dbs-mitglieder"
   ],
   "grenze": "DBS-Daten müssen erst erschlossen werden.",
   "sportartbezug": "vereine",
   "sportartbezug_text": "DBS-Mitglieder je Fachbereich direkt, inklusive Angebote über den SEB.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "zweck": "entscheidung",
     "verwendung": "Förderung von Para-Sport und Inklusion ausrichten"
    },
    {
     "gruppe": "Spitzenverbände",
     "zweck": "entscheidung",
     "verwendung": "Para-Angebote ausbauen"
    }
   ],
   "steuerung": null,
   "literatur_hinweis": null,
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "S5",
   "name": "Frauen in Führung",
   "dimension": "Sozial",
   "definition": "Frauenanteil in Vorständen von Vereinen und im Präsidium der Spitzenverbände.",
   "typ": "Prozess",
   "qualitaet": "B",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "SEB",
    "DOSB-Bestandserhebung",
    "DOSB-Gleichstellungsbericht"
   ],
   "sdg": "SDG 5.5",
   "literatur": [
    "seb-w9-jsm2026"
   ],
   "grenze": "Für Verbände als Feld der Bestandserhebung ergänzen.",
   "sportartbezug": "vereine",
   "sportartbezug_text": "Verbandspräsidien direkt, Vereinsvorstände über den SEB.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "zweck": "entscheidung",
     "verwendung": "Gleichstellungsziele in Förderbedingungen verankern"
    },
    {
     "gruppe": "DOSB/LSB",
     "zweck": "beobachtung",
     "verwendung": "Fortschritt der Gleichstellung verfolgen"
    }
   ],
   "steuerung": "prozess",
   "literatur_hinweis": "Frauen in Vorständen hängen dort positiv mit Umweltpraktiken zusammen",
   "abgrenzung": null,
   "abgeleitet_von": null
  },
  {
   "id": "S6",
   "name": "Gesundheitswirksame Aktivität",
   "dimension": "Sozial",
   "definition": "Anteil der Erwachsenen, die die WHO-Bewegungsempfehlung erreichen, getrennt nach Vereinsmitgliedern und Nichtmitgliedern (in Prozent).",
   "typ": "Outcome",
   "qualitaet": "B",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "RKI",
    "SOEP",
    "MoMo"
   ],
   "sdg": "SDG 3.4",
   "literatur": [
    "eime2013a",
    "eime2013b",
    "eather2023"
   ],
   "grenze": "Nur national, nicht nach Sportart.",
   "sportartbezug": "national",
   "sportartbezug_text": "Gesundheitssurveys erfassen die Sportart nicht in ausreichender Tiefe.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "zweck": "begruendung",
     "verwendung": "Gesundheitswirkung des Vereinssports belegen"
    },
    {
     "gruppe": "DOSB/LSB",
     "zweck": "entscheidung",
     "verwendung": "Gesundheitssportangebote für wenig aktive Gruppen ausbauen"
    }
   ],
   "steuerung": "outcome",
   "literatur_hinweis": null,
   "abgrenzung": "Misst die Gesundheitswirkung in Personen. Ö6 rechnet dieselbe Wirkung in Geld um.",
   "abgeleitet_von": null
  },
  {
   "id": "S7",
   "name": "Akzeptanz des Spitzensports",
   "dimension": "Sozial",
   "definition": "Zustimmung der Bevölkerung zu öffentlicher Förderung, wahrgenommene Vorbildwirkung und Stolz auf Erfolge, regelmäßig wiederholt.",
   "typ": "Outcome",
   "qualitaet": "C",
   "verfuegbarkeit": "pilot",
   "aufwand": "keiner",
   "quellen": [
    "GUIDE-Survey"
   ],
   "sdg": "SDG 16",
   "literatur": [
    "jaitner2026",
    "orlowski2019"
   ],
   "grenze": "Einstellungsmessung ist hier gewollt: Akzeptanz ist eine Einstellung.",
   "sportartbezug": "national",
   "sportartbezug_text": "Bezieht sich auf den Spitzensport insgesamt; Zusatzfragen je Sportart wären möglich.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "zweck": "begruendung",
     "verwendung": "Legitimation der Spitzensportförderung belegen"
    },
    {
     "gruppe": "Spitzenverbände",
     "zweck": "begruendung",
     "verwendung": "Gesellschaftliche Wirkung der Sportart darstellen"
    }
   ],
   "steuerung": "outcome",
   "literatur_hinweis": null,
   "abgrenzung": null,
   "abgeleitet_von": null
  }
 ],
 "sportarten": [
  {
   "name": "American Football",
   "verbaende": [
    "American Football"
   ],
   "olympisch": "teilweise",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Olympisch nur Flag Football (LA 2028).",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "American Football": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Badminton",
   "verbaende": [
    "Badminton"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Badminton": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Baseball/Softball/Cricket",
   "verbaende": [
    "Base-/Softball",
    "Cricket"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Baseball, Softball und Cricket sind im Programm von LA 2028.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Base-/Softball": "olympisch",
    "Cricket": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Basketball",
   "verbaende": [
    "Basketball"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Paralympisch als Rollstuhlbasketball.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Basketball": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Beachvolleyball",
   "verbaende": [
    "Volleyball"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Volleyball": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Biathlon",
   "verbaende": [
    "Ski"
   ],
   "olympisch": "winter",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Ski": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Bobfahren/Schlittenfahren",
   "verbaende": [
    "Bob&Schlitten"
   ],
   "olympisch": "winter",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Bob&Schlitten": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Bogenschießen",
   "verbaende": [
    "Schützen"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Schützen": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Boxen",
   "verbaende": [
    "Boxsport"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Boxen wurde im März 2025 ins Programm von LA 2028 aufgenommen.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Boxsport": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Curling/Eisstockschießen",
   "verbaende": [
    "Curling",
    "Eisstockschießen"
   ],
   "olympisch": "teilweise",
   "paralympisch": "teilweise",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Olympisch nur Curling; paralympisch als Rollstuhlcurling.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Curling": "olympisch",
    "Eisstockschießen": "nichtolympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Eishockey",
   "verbaende": [
    "Eishockey"
   ],
   "olympisch": "winter",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Paralympisch als Para-Eishockey.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Eishockey": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Eislaufen",
   "verbaende": [
    "Eislaufen",
    "Eisschnelllauf"
   ],
   "olympisch": "winter",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Eislaufen": "olympisch",
    "Eisschnelllauf": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Fechten",
   "verbaende": [
    "Fechten"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Paralympisch als Rollstuhlfechten.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Fechten": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Fußball",
   "verbaende": [
    "Fußball"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Paralympisch als Blindenfußball.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Fußball": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Gewichtheben",
   "verbaende": [
    "Gewichtheben"
   ],
   "olympisch": "sommer",
   "paralympisch": "teilweise",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Paralympisch als Para-Powerlifting (Bankdrücken).",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Gewichtheben": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Golf",
   "verbaende": [
    "Golf"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Golf": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Gymnastik",
   "verbaende": [
    "Turnen"
   ],
   "olympisch": "teilweise",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Olympisch nur Rhythmische Sportgymnastik.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Turnen": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Handball",
   "verbaende": [
    "Handball"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Handball": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Hockey",
   "verbaende": [
    "Hockey"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Hockey": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Kampfsport",
   "verbaende": [
    "Judo",
    "Taekwondo",
    "Karate",
    "Ju-Jutsu",
    "Kickboxen"
   ],
   "olympisch": "teilweise",
   "paralympisch": "teilweise",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Olympisch und paralympisch sind Judo und Taekwondo.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Judo": "olympisch",
    "Taekwondo": "olympisch",
    "Karate": "nichtolympisch",
    "Ju-Jutsu": "nichtolympisch",
    "Kickboxen": "nichtolympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Kanufahren/Kajak",
   "verbaende": [
    "Kanu"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Kanu": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Klettern/Bouldern",
   "verbaende": [
    "Alpenverein"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Paralympisch ab LA 2028 (Para-Klettern).",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Alpenverein": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Laufen (Joggen)",
   "verbaende": [
    "Leichtathletik"
   ],
   "olympisch": "teilweise",
   "paralympisch": "teilweise",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Freizeitlaufen; olympisch und paralympisch sind die Laufdisziplinen der Leichtathletik.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Leichtathletik": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Leichtathletik",
   "verbaende": [
    "Leichtathletik"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Leichtathletik": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Moderner Fünfkampf",
   "verbaende": [
    "Mod. Fünfkampf"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Mod. Fünfkampf": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Radsport",
   "verbaende": [
    "Radsport"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Radsport": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Reiten",
   "verbaende": [
    "Reiten"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Reiten": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Ringen",
   "verbaende": [
    "Ringen"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Ringen": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Rudern",
   "verbaende": [
    "Rudern"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Rudern": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Rugby",
   "verbaende": [
    "Rugby"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Paralympisch als Rollstuhlrugby.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Rugby": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Schützensport",
   "verbaende": [
    "Schützen"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Schützen": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Schwimmen",
   "verbaende": [
    "Schwimmen"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Schwimmen": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Segeln",
   "verbaende": [
    "Segeln"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Segeln": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Skateboarden",
   "verbaende": [
    "Rollsport"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Rollsport": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Skifahren",
   "verbaende": [
    "Ski"
   ],
   "olympisch": "winter",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Ski": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Snowboarden",
   "verbaende": [
    "Snowboard"
   ],
   "olympisch": "winter",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Snowboard": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Squash",
   "verbaende": [
    "Squash"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Neu im Programm von LA 2028.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Squash": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Tennis",
   "verbaende": [
    "Tennis"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Paralympisch als Rollstuhltennis.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Tennis": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Tischtennis",
   "verbaende": [
    "Tischtennis"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Tischtennis": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Triathlon",
   "verbaende": [
    "Triathlon"
   ],
   "olympisch": "sommer",
   "paralympisch": "ja",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Triathlon": "olympisch"
   },
   "anzahl_sportart": 6
  },
  {
   "name": "Turnen",
   "verbaende": [
    "Turnen"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Turnen": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Volleyball/Faustball",
   "verbaende": [
    "Volleyball",
    "Turnen"
   ],
   "olympisch": "teilweise",
   "paralympisch": "teilweise",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Olympisch nur Volleyball, paralympisch als Sitzvolleyball; Faustball ist im Deutschen Turner-Bund organisiert (prüfen).",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Volleyball": "olympisch",
    "Turnen": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Wasserball",
   "verbaende": [
    "Schwimmen"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Schwimmen": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Wasserspringen",
   "verbaende": [
    "Schwimmen"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": null,
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Schwimmen": "olympisch"
   },
   "anzahl_sportart": 2
  },
  {
   "name": "Windsurfen/Wellenreiten",
   "verbaende": [
    "Segeln",
    "Wellenreiten"
   ],
   "olympisch": "sommer",
   "paralympisch": "nein",
   "vereinsdaten_sportartgenau": null,
   "hinweis": "Windsurfen (iQFoil) und Wellenreiten sind olympisch.",
   "dosb_kategorie": "olympisch",
   "verbaende_kategorie": {
    "Segeln": "olympisch",
    "Wellenreiten": "olympisch"
   },
   "anzahl_sportart": 2
  }
 ],
 "quellen": [
  {
   "id": "agostino2025",
   "kurz": "Agostino & Thomasson (2025)",
   "typ": "Paper",
   "titel": "Translating social sustainability: contextualising reporting practices in European football clubs",
   "ort": "Accounting, Auditing & Accountability Journal; doi:10.1108/AAAJ-11-2024-7494",
   "url": "https://doi.org/10.1108/AAAJ-11-2024-7494",
   "zitiert_in": []
  },
  {
   "id": "ahlert2019",
   "kurz": "Ahlert & Preuß (2019)",
   "typ": "Bericht",
   "titel": "Sport inner- oder außerhalb des Sportvereins: Sportaktivität und Sportkonsum nach Organisationsform",
   "ort": "BMWi/BISp, Aktuelle Daten zur Sportwirtschaft, Februar 2019",
   "url": null,
   "zitiert_in": [
    "Ö3"
   ]
  },
  {
   "id": "ahlert2013",
   "kurz": "Ahlert (2013)",
   "typ": "Bericht",
   "titel": "Die wirtschaftliche Bedeutung des Sports in Deutschland",
   "ort": "GWS Research Report 2013/2",
   "url": null,
   "zitiert_in": [
    "Ö1",
    "Ö2"
   ]
  },
  {
   "id": "albrecht2021",
   "kurz": "Albrecht et al. (2021)",
   "typ": "Paper",
   "titel": "Just taking part? Menschen mit Behinderung in Sportvereinen",
   "ort": "Sport und Gesellschaft (2021)",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "annesi2023",
   "kurz": "Annesi, Battaglia & Frey (2023)",
   "typ": "Review",
   "titel": "Sustainability in sport-related studies: A non-systematic review to increase the sports contribution to the 2030 agenda",
   "ort": "Physical Culture and Sport. Studies and Research 98, 81–98",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "asc-cost-of-sport",
   "kurz": "Australian Sports Commission: Cost of Sport Study",
   "typ": "Bericht",
   "titel": "Cost of Sport Study (Play Well Strategy)",
   "ort": "ausport.gov.au",
   "url": null,
   "zitiert_in": [
    "S3"
   ]
  },
  {
   "id": "back2022",
   "kurz": "Back et al. (2022)",
   "typ": "Review",
   "titel": "Drop-out from team sport among adolescents: A systematic review and meta-analysis of prospective studies",
   "ort": "Psychology of Sport & Exercise 61, 102205",
   "url": null,
   "zitiert_in": [
    "S2"
   ]
  },
  {
   "id": "bacsne-baba2021",
   "kurz": "Bácsné-Bába et al. (2021)",
   "typ": "Review",
   "titel": "Sustainability-Sport-Physical Activity",
   "ort": "IJERPH 18(4), 1455; doi:10.3390/ijerph18041455",
   "url": "https://doi.org/10.3390/ijerph18041455",
   "zitiert_in": []
  },
  {
   "id": "banucha2025",
   "kurz": "Banucha, Szopik-Depczyńska & Ioppolo (2025)",
   "typ": "Review",
   "titel": "Game Plan for the Planet: A Systematic Look at Sustainable Development in Sports Organizations",
   "ort": "Sustainable Development 33, 8479–8498 (2025); doi:10.1002/sd.70098",
   "url": "https://doi.org/10.1002/sd.70098",
   "zitiert_in": []
  },
  {
   "id": "barth2018",
   "kurz": "Barth, Emrich & Daumann (2018)",
   "typ": "Review",
   "titel": "Approaches and methods used for measuring organizational performance in national sport governing bodies from 1986 to 2014. A systematized review",
   "ort": "Current Issues in Sport Science 3 (2018); doi:10.15203/CISS_2018.010",
   "url": "https://doi.org/10.15203/CISS_2018.010",
   "zitiert_in": []
  },
  {
   "id": "bauer2025",
   "kurz": "Bauer et al. (2025)",
   "typ": "Paper",
   "titel": "Physical activity, sports participation, and sustainable development in the Ibero-American region: a pilot implementation of indicators in Chile, Costa Rica, and Ecuador",
   "ort": "Frontiers in Sports and Active Living 7 (2025); doi:10.3389/fspor.2025.1607167",
   "url": "https://doi.org/10.3389/fspor.2025.1607167",
   "zitiert_in": []
  },
  {
   "id": "bielefeld-bisp",
   "kurz": "Bielefelder BISp-Projekt (vermutl. Wicker 2024)",
   "typ": "Projekt",
   "titel": "BISp-gefördertes Projekt, AB Sport und Gesellschaft, Universität Bielefeld",
   "ort": "In der Ausschreibung zitiert (SURF WE020241200189) – Zuordnung prüfen",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "bisp-roadmap2025",
   "kurz": "BISp (2025) – Roadmap NiKlas",
   "typ": "Policy",
   "titel": "Roadmap Nachhaltigkeit und Klimaanpassung im Leistungssport (Katthage, Schorr, Scholten, Streppelhoff & Zinckernagel)",
   "ort": "BISp, September 2025",
   "url": null,
   "zitiert_in": [
    "E4"
   ]
  },
  {
   "id": "bmuv2025",
   "kurz": "BMUV (2025)",
   "typ": "Policy",
   "titel": "Nachhaltiger Sport 2030 – Verantwortung für Natur, Umwelt und Gesellschaft",
   "ort": "BMUV 2025",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "seb-teil2-2026",
   "kurz": "Breuer & Feiler (2026) – SEB Teil 2",
   "typ": "Bericht",
   "titel": "Situation und Entwicklung der Trainerinnen/Trainer und Übungsleiterinnen/Übungsleiter in Sportvereinen in Deutschland (SEB 2023–2025, Teil 2)",
   "ort": "BISp 2026; doi:10.4126/FRL01-006526443",
   "url": "https://doi.org/10.4126/FRL01-006526443",
   "zitiert_in": []
  },
  {
   "id": "seb-teil4-2026",
   "kurz": "Breuer & Feiler (Red.) (2026) – SEB Teil 4",
   "typ": "Bericht",
   "titel": "Nachhaltigkeit, Spenden und Entwicklungen im Laufe der Zeit. Weiterführende Analysen zu Sportvereinen in Deutschland (SEB 2023–2025, Teil 4)",
   "ort": "BISp 2026; doi:10.4126/FRL01-006527681",
   "url": "https://doi.org/10.4126/FRL01-006527681",
   "zitiert_in": [
    "E6"
   ]
  },
  {
   "id": "breuer2011",
   "kurz": "Breuer & Hallmann (2011)",
   "typ": "Bericht",
   "titel": "Die gesellschaftliche Relevanz des Spitzensports in Deutschland",
   "ort": "Bibliografie prüfen",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "campillo-sanchez2025",
   "kurz": "Campillo-Sánchez et al. (2025)",
   "typ": "Review",
   "titel": "Sports and Sustainable Development: A Systematic Review of Their Contribution to the SDGs and Public Health",
   "ort": "Sustainability 17, 562 (2025); doi:10.3390/su17020562",
   "url": "https://doi.org/10.3390/su17020562",
   "zitiert_in": []
  },
  {
   "id": "carlini2021",
   "kurz": "Carlini, Pavlidis, Thomson & Morrison (2021)",
   "typ": "Review",
   "titel": "Delivering on social good – corporate social responsibility and professional sport: a systematic quantitative literature review",
   "ort": "Journal of Strategic Marketing; doi:10.1080/0965254X.2021.1881147",
   "url": "https://doi.org/10.1080/0965254X.2021.1881147",
   "zitiert_in": []
  },
  {
   "id": "chen2025",
   "kurz": "Chen & Park (2025)",
   "typ": "Review",
   "titel": "An evaluation method of the Olympic sustainability: A systematic review",
   "ort": "International Review for the Sociology of Sport; doi:10.1177/10126902251347476",
   "url": "https://doi.org/10.1177/10126902251347476",
   "zitiert_in": []
  },
  {
   "id": "commonwealth2019",
   "kurz": "Commonwealth Secretariat (2019)",
   "typ": "Framework",
   "titel": "Sport and SDG Model Indicators Toolkit v3.1",
   "ort": "thecommonwealth.org",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "commonwealth2026",
   "kurz": "Commonwealth Secretariat (2026)",
   "typ": "Bericht",
   "titel": "The Global Sport and Sustainable Development Goals Baseline and Initial Impact Report",
   "ort": "thecommonwealth.org (Februar 2026)",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "cordery2013",
   "kurz": "Cordery, Sim & Baskerville (2013)",
   "typ": "Paper",
   "titel": "Three models, one goal: Assessing financial vulnerability in New Zealand amateur sports clubs",
   "ort": "Sport Management Review 16, 186–199; doi:10.1016/j.smr.2012.08.002",
   "url": "https://doi.org/10.1016/j.smr.2012.08.002",
   "zitiert_in": [
    "Ö4"
   ]
  },
  {
   "id": "crane2015",
   "kurz": "Crane & Temple (2015)",
   "typ": "Review",
   "titel": "A systematic review of dropout from organized sport among children and youth",
   "ort": "Zeitschrift prüfen (vermutl. European Physical Education Review)",
   "url": null,
   "zitiert_in": [
    "S2"
   ]
  },
  {
   "id": "cury2022",
   "kurz": "Cury, Kennelly & Howes (2022)",
   "typ": "Review",
   "titel": "Environmental sustainability in sport: a systematic literature review",
   "ort": "European Sport Management Quarterly 23(1), 13–37; doi:10.1080/16184742.2022.2126511",
   "url": "https://doi.org/10.1080/16184742.2022.2126511",
   "zitiert_in": []
  },
  {
   "id": "davies2019",
   "kurz": "Davies, Taylor, Ramchandani & Christy (2019)",
   "typ": "Paper",
   "titel": "Social return on investment (SROI) in sport: a model for measuring the value of participation in England",
   "ort": "International Journal of Sport Policy and Politics; doi:10.1080/19406940.2019.1596967",
   "url": "https://doi.org/10.1080/19406940.2019.1596967",
   "zitiert_in": [
    "Ö6"
   ]
  },
  {
   "id": "dbs-mitglieder",
   "kurz": "DBS-Mitgliedsdaten",
   "typ": "Datenbestand",
   "titel": "Mitgliedsdaten des Behindertensports",
   "ort": "prüfen",
   "url": null,
   "zitiert_in": [
    "S4"
   ]
  },
  {
   "id": "dcms-klima",
   "kurz": "DCMS (UK)",
   "typ": "Bericht",
   "titel": "Exploring the financial implications of climate change on grassroots sport",
   "ort": "gov.uk",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "dfl-nachhaltigkeit",
   "kurz": "DFL-Nachhaltigkeitsrichtlinie",
   "typ": "Managementsystem",
   "titel": "Anhang XIV der DFL-Lizenzierungsordnung",
   "ort": "DFL, Beschluss 2022",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "dgv-golf-natur",
   "kurz": "DGV Golf&Natur",
   "typ": "Managementsystem",
   "titel": "Qualitätsmanagement Golf&Natur",
   "ort": "Deutscher Golf Verband, seit 2005",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "ding2016",
   "kurz": "Ding et al. (2016)",
   "typ": "Paper",
   "titel": "The economic burden of physical inactivity: a global analysis of major non-communicable diseases",
   "ort": "The Lancet 388(10051), 1311–1324; doi:10.1016/S0140-6736(16)30383-X",
   "url": "https://doi.org/10.1016/S0140-6736(16)30383-X",
   "zitiert_in": [
    "Ö6"
   ]
  },
  {
   "id": "ding2017",
   "kurz": "Ding et al. (2017)",
   "typ": "Review",
   "titel": "The economic burden of physical inactivity: a systematic review and critical appraisal",
   "ort": "British Journal of Sports Medicine",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "dosb-bestandserhebung",
   "kurz": "DOSB-Bestandserhebung",
   "typ": "Datenbestand",
   "titel": "Bestandserhebung (Mitgliedschaften nach Landessportbund, Spitzenverband, Alter, Geschlecht)",
   "ort": "dosb.de/service/bestandserhebung",
   "url": null,
   "zitiert_in": [
    "S1"
   ]
  },
  {
   "id": "china-dpsir",
   "kurz": "DPSIR/TOPSIS-Studie Leistungssport China",
   "typ": "Paper",
   "titel": "Constructing an evaluation model for the comprehensive level of sustainable development of provincial competitive sports in China based on DPSIR and MCDM",
   "ort": "PMC11020774 – Autor:innen, Jahr, Zeitschrift prüfen",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "eather2023",
   "kurz": "Eather, Wade, Pankowiak & Eime (2023)",
   "typ": "Review",
   "titel": "The impact of sports participation on mental health and social outcomes in adults",
   "ort": "Systematic Reviews; doi:10.1186/s13643-023-02264-8",
   "url": "https://doi.org/10.1186/s13643-023-02264-8",
   "zitiert_in": [
    "S6"
   ]
  },
  {
   "id": "eime2013a",
   "kurz": "Eime et al. (2013a)",
   "typ": "Review",
   "titel": "A systematic review of the psychological and social benefits of participation in sport for children and adolescents",
   "ort": "IJBNPA 10:98",
   "url": null,
   "zitiert_in": [
    "S6"
   ]
  },
  {
   "id": "eime2013b",
   "kurz": "Eime et al. (2013b)",
   "typ": "Review",
   "titel": "A systematic review of the psychological and social benefits of participation in sport for adults",
   "ort": "IJBNPA 10:135",
   "url": null,
   "zitiert_in": [
    "S6"
   ]
  },
  {
   "id": "eime2016",
   "kurz": "Eime, Harvey, Charity & Payne (2016)",
   "typ": "Paper",
   "titel": "Population levels of sport participation: implications for sport policy",
   "ort": "BMC Public Health (2016); doi:10.1186/s12889-016-3463-5",
   "url": "https://doi.org/10.1186/s12889-016-3463-5",
   "zitiert_in": [
    "S1",
    "S2"
   ]
  },
  {
   "id": "emas",
   "kurz": "EMAS-Verordnung, Anhang IV",
   "typ": "Norm",
   "titel": "Verordnung (EG) Nr. 1221/2009 (EMAS), Anhang IV: Kernindikatoren der Umweltberichterstattung",
   "ort": "Amtsblatt der EU",
   "url": null,
   "zitiert_in": [
    "E2",
    "E3"
   ]
  },
  {
   "id": "eurostat-destatis",
   "kurz": "Eurostat, Eurobarometer, Destatis ZVE",
   "typ": "Datenbestand",
   "titel": "Nationale Kennzahlen zu Sport",
   "ort": "u. a. Eurostat sprt_emp_age",
   "url": null,
   "zitiert_in": [
    "Ö2"
   ]
  },
  {
   "id": "feiler2023diss",
   "kurz": "Feiler (2023)",
   "typ": "Dissertation",
   "titel": "Financing nonprofit sports clubs – Perspectives on core income sources and financial problems",
   "ort": "Deutsche Sporthochschule Köln",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "feiler2023",
   "kurz": "Feiler, Coates, Wicker & Breuer (2023)",
   "typ": "Paper",
   "titel": "The perceived financial situation of nonprofit sports clubs explained by objective financial measures",
   "ort": "Sport Management Review 26(4), 607–627; doi:10.1080/14413523.2022.2152936",
   "url": "https://doi.org/10.1080/14413523.2022.2152936",
   "zitiert_in": [
    "Ö4"
   ]
  },
  {
   "id": "france2026",
   "kurz": "France, Dickson, McDonald-Kerr & Ozdil (2026)",
   "typ": "Review",
   "titel": "A scoping review of sport organisations’ accountability",
   "ort": "Managing Sport and Leisure 31(4), 605–640; doi:10.1080/23750472.2024.2365208",
   "url": "https://doi.org/10.1080/23750472.2024.2365208",
   "zitiert_in": []
  },
  {
   "id": "gallagher2018",
   "kurz": "Gallagher et al. (2018)",
   "typ": "Paper",
   "titel": "A comprehensive three-dimensional sustainability measure: The ‘missing P’ of ‘people’ – a vital stakeholder in sustainable development",
   "ort": "Corporate Social Responsibility and Environmental Management 25(5), 772–787; doi:10.1002/csr.1493",
   "url": "https://doi.org/10.1002/csr.1493",
   "zitiert_in": [
    "E6"
   ]
  },
  {
   "id": "girginov2026",
   "kurz": "Girginov (2026)",
   "typ": "Paper",
   "titel": "Sport Management and Sustainability: An Impossible Theorem?",
   "ort": "Journal of Global Sport Management; doi:10.1080/24704067.2026.2685861",
   "url": "https://doi.org/10.1080/24704067.2026.2685861",
   "zitiert_in": []
  },
  {
   "id": "glibo2022",
   "kurz": "Glibo, Misener & Koenigstorfer (2022)",
   "typ": "Paper",
   "titel": "Strategic Sustainable Development in International Sport Organisations: A Delphi Study",
   "ort": "Sustainability 14, 9874 (2022); doi:10.3390/su14169874",
   "url": "https://doi.org/10.3390/su14169874",
   "zitiert_in": []
  },
  {
   "id": "gregori-faus2025",
   "kurz": "Gregori-Faus et al. (2025)",
   "typ": "Review",
   "titel": "State-of-the-art of sustainability in sports facilities: a systematic review",
   "ort": "Environment, Development and Sustainability; doi:10.1007/s10668-024-05854-1",
   "url": "https://doi.org/10.1007/s10668-024-05854-1",
   "zitiert_in": []
  },
  {
   "id": "gss-spi2026",
   "kurz": "GSS SPI Index (2026)",
   "typ": "Index",
   "titel": "SPI Index – Seven Sustainable Pillars of Sport",
   "ort": "globalsustainablesport.com",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "hallmann2012",
   "kurz": "Hallmann, Wicker, Breuer & Schönherr (2012)",
   "typ": "Paper",
   "titel": "Understanding the importance of sport infrastructure for participation in different sports – findings from multi-level modeling",
   "ort": "European Sport Management Quarterly 12(5), 525–544; doi:10.1080/16184742.2012.687756",
   "url": "https://doi.org/10.1080/16184742.2012.687756",
   "zitiert_in": [
    "E3"
   ]
  },
  {
   "id": "jaitner2026",
   "kurz": "Jaitner, Mutz, John, Reinke & Hilpisch (2026) – GUIDE",
   "typ": "Bericht",
   "titel": "Gesellschaftliche Bedeutung des Spitzen- und Leistungssports in Deutschland – Ergebnisse des Forschungsprojekts GUIDE",
   "ort": "BISp 2026; doi:10.4126/FRL01-006527679",
   "url": "https://doi.org/10.4126/FRL01-006527679",
   "zitiert_in": [
    "S7"
   ]
  },
  {
   "id": "seb-w9-jsm2026",
   "kurz": "JSM-Artikel zu SEB Welle 9 (2026)",
   "typ": "Paper",
   "titel": "Ecological sustainability practices in community sport organizations (Triple Bottom Line, Organizational Capacity)",
   "ort": "Journal of Sport Management 2026; doi:10.1123/jsm.2025-0058 – Autor:innen und Titel prüfen",
   "url": "https://doi.org/10.1123/jsm.2025-0058",
   "zitiert_in": [
    "E6",
    "S5"
   ]
  },
  {
   "id": "katthage2022",
   "kurz": "Katthage (2022)",
   "typ": "Dissertation",
   "titel": "Nachhaltigkeit von bestehenden Sportfreianlagen",
   "ort": "TU München",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "klenk2019",
   "kurz": "Klenk et al. (2019)",
   "typ": "Review",
   "titel": "Social participation of people with disabilities in organized community sport: A systematic review",
   "ort": "Zeitschrift prüfen",
   "url": null,
   "zitiert_in": [
    "S4"
   ]
  },
  {
   "id": "kroshus2021",
   "kurz": "Kroshus et al. (2021)",
   "typ": "Paper",
   "titel": "Socioeconomic status and parent perceptions about the costs and benefits of youth sport",
   "ort": "PLoS ONE; doi:10.1371/journal.pone.0258885",
   "url": "https://doi.org/10.1371/journal.pone.0258885",
   "zitiert_in": [
    "S3"
   ]
  },
  {
   "id": "lindsey2019",
   "kurz": "Lindsey & Darby (2019)",
   "typ": "Paper",
   "titel": "Sport and the Sustainable Development Goals: Where is the policy coherence?",
   "ort": "International Review for the Sociology of Sport 54(7), 793–812; doi:10.1177/1012690217752651",
   "url": "https://doi.org/10.1177/1012690217752651",
   "zitiert_in": []
  },
  {
   "id": "lindsey2008",
   "kurz": "Lindsey (2008)",
   "typ": "Paper",
   "titel": "Conceptualising sustainability in sports development",
   "ort": "Leisure Studies 27(3), 279–294; doi:10.1080/02614360802048886",
   "url": "https://doi.org/10.1080/02614360802048886",
   "zitiert_in": []
  },
  {
   "id": "mallen2011",
   "kurz": "Mallen, Stevens & Adams (2011)",
   "typ": "Review",
   "titel": "A Content Analysis of Environmental Sustainability Research in a Sport-Related Journal Sample",
   "ort": "Journal of Sport Management 25, 240–256",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "mccullough2020",
   "kurz": "McCullough, Orr & Kellison (2020)",
   "typ": "Paper",
   "titel": "Sport Ecology: Conceptualizing an Emerging Subdiscipline Within Sport Management",
   "ort": "Journal of Sport Management 34, 509–520; doi:10.1123/jsm.2019-0294",
   "url": "https://doi.org/10.1123/jsm.2019-0294",
   "zitiert_in": []
  },
  {
   "id": "moustakas2023",
   "kurz": "Moustakas & Wagner (2023)",
   "typ": "Review",
   "titel": "Conceptualisation and Measurement of Social Cohesion within the Sport and Physical Activity Context: A Scoping Review",
   "ort": "Sports 11, 231 (2023); doi:10.3390/sports11120231",
   "url": "https://doi.org/10.3390/sports11120231",
   "zitiert_in": []
  },
  {
   "id": "n-charta-bw",
   "kurz": "N!-Charta Sport Baden-Württemberg",
   "typ": "Managementsystem",
   "titel": "N!-Charta Sport",
   "ort": "Nachhaltigkeitsstrategie Baden-Württemberg",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "orlowski2019",
   "kurz": "Orlowski & Wicker (2019)",
   "typ": "Review",
   "titel": "Monetary valuation of non-market goods and services: A review of conceptual approaches and empirical applications in sports",
   "ort": "European Sport Management Quarterly 19, 456–480",
   "url": null,
   "zitiert_in": [
    "S7"
   ]
  },
  {
   "id": "orr2019",
   "kurz": "Orr & Inoue (2019)",
   "typ": "Paper",
   "titel": "Sport versus climate: Introducing the climate vulnerability of sport organizations framework",
   "ort": "Sport Management Review 22(4), 452–463; doi:10.1016/j.smr.2018.09.007",
   "url": "https://doi.org/10.1016/j.smr.2018.09.007",
   "zitiert_in": [
    "E4",
    "E5"
   ]
  },
  {
   "id": "orr2022",
   "kurz": "Orr, Inoue, Seymour & Dingle (2022)",
   "typ": "Review",
   "titel": "Impacts of climate change on organized sport: A scoping review",
   "ort": "WIREs Climate Change 13(3), e760; doi:10.1002/wcc.760",
   "url": "https://doi.org/10.1002/wcc.760",
   "zitiert_in": [
    "E4"
   ]
  },
  {
   "id": "piller2024",
   "kurz": "Piller & Nagel (2024)",
   "typ": "Paper",
   "titel": "Environmental sustainability in sport federations: a Swiss case study of environmental policy genesis",
   "ort": "German Journal of Exercise and Sport Research 54, 97–106; doi:10.1007/s12662-023-00906-6",
   "url": "https://doi.org/10.1007/s12662-023-00906-6",
   "zitiert_in": [
    "E2"
   ]
  },
  {
   "id": "potas",
   "kurz": "PotAS",
   "typ": "Datenbestand",
   "titel": "Potenzialanalysesystem für Spitzenverbände",
   "ort": "prüfen",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "preuss2012",
   "kurz": "Preuß, Alfs & Ahlert (2012)",
   "typ": "Buch",
   "titel": "Sport als Wirtschaftsbranche. Der Sportkonsum privater Haushalte in Deutschland",
   "ort": "Springer Gabler; doi:10.1007/978-3-658-00733-1",
   "url": "https://doi.org/10.1007/978-3-658-00733-1",
   "zitiert_in": [
    "Ö3",
    "S3"
   ]
  },
  {
   "id": "preuss2021",
   "kurz": "Preuss, an der Heiden, Alfs & Schubert (2021)",
   "typ": "Paper",
   "titel": "Active sport tourism consumption by German private households",
   "ort": "Current Issues in Sport Science 6, 003; doi:10.36950/2021ciss003",
   "url": "https://doi.org/10.36950/2021ciss003",
   "zitiert_in": [
    "Ö3",
    "E1"
   ]
  },
  {
   "id": "china-psr2022",
   "kurz": "PSR/DEA-Studie Leistungssport China (2022)",
   "typ": "Paper",
   "titel": "Research on Sustainable Development of Competitive Sports in China Based on PSR and DEA Model",
   "ort": "Frontiers in Psychology (2022); doi:10.3389/fpsyg.2022.925909 – Autor:innen prüfen",
   "url": "https://doi.org/10.3389/fpsyg.2022.925909",
   "zitiert_in": []
  },
  {
   "id": "reuter2025",
   "kurz": "Reuter, Berger & Burstert (2025)",
   "typ": "Bericht",
   "titel": "BUNA – Vergleichende Analyse und Handlungsempfehlungen zur Förderung von Umweltschutz und einer Nachhaltigen Entwicklung im Breitensport",
   "ort": "LAG 21 NRW, Juli 2025; gefördert vom BMUKN (REFOPLAN, FKZ UM23160011)",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "kosten-review2025",
   "kurz": "Review zu Kosten des Vereinssports (2025)",
   "typ": "Review",
   "titel": "Costs of participating in and delivering community sport",
   "ort": "Frontiers in Sports and Active Living (2025); doi:10.3389/fspor.2025.1641527 – Autor:innen und Titel prüfen",
   "url": "https://doi.org/10.3389/fspor.2025.1641527",
   "zitiert_in": []
  },
  {
   "id": "roth2025",
   "kurz": "Roth & Jansen (2025)",
   "typ": "Buchkapitel",
   "titel": "Nachhaltigkeit und Sport, in: Jansen & Roth (Hrsg.), Nachhaltigkeit im Sport",
   "ort": "Springer, S. 1–19",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "roth2012",
   "kurz": "Roth (2012)",
   "typ": "Bericht",
   "titel": "Beitrag in: Nachhaltigkeitsstrategien von Sportverbänden. Dokumentation des 19. Symposiums zur nachhaltigen Entwicklung des Sports",
   "ort": "DOSB-Schriftenreihe Sport und Umwelt, Heft 31 (2012)",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "santini2021",
   "kurz": "Santini & Henderson (2021)",
   "typ": "Paper",
   "titel": "The winners and losers in the race to environmental sustainability: a ranking of Summer Olympic International Federation progress",
   "ort": "Emerald Open Research 3:12 (2021); doi:10.35241/emeraldopenres.14195.1",
   "url": "https://doi.org/10.35241/emeraldopenres.14195.1",
   "zitiert_in": [
    "E2"
   ]
  },
  {
   "id": "scharfenkamp2024",
   "kurz": "Scharfenkamp, Wicker & Davies (2024)",
   "typ": "Paper",
   "titel": "Individuals with disabilities in grassroots football clubs: volunteering and social capital",
   "ort": "German Journal of Exercise and Sport Research; doi:10.1007/s12662-024-01009-6",
   "url": "https://doi.org/10.1007/s12662-024-01009-6",
   "zitiert_in": []
  },
  {
   "id": "seb",
   "kurz": "SEB Wellen 7–9",
   "typ": "Datenbestand",
   "titel": "Vereins-, Vorstands-, Trainer-, Mitglieder- und Schiedsrichterbefragung",
   "ort": "Sportentwicklungsbericht, Wellen 7–9",
   "url": null,
   "zitiert_in": [
    "E6"
   ]
  },
  {
   "id": "seemuller2025",
   "kurz": "Seemüller & Reimers (2025)",
   "typ": "Paper",
   "titel": "Physical activity and sports behavior of children and adolescents with and without disabilities from Germany: results from the cross-sectional KiGGS wave 2 study",
   "ort": "Zeitschrift prüfen",
   "url": null,
   "zitiert_in": [
    "S4"
   ]
  },
  {
   "id": "sport-positive",
   "kurz": "Sport Positive Leagues",
   "typ": "Index",
   "titel": "Sport Positive Leagues",
   "ort": "sportpositivesummit.com",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "china-sportindustrie2020",
   "kurz": "Sportindustrie und regionale Entwicklung China (2020)",
   "typ": "Paper",
   "titel": "Research on Coordination and Driving Factors of Sports Industry and Regional Sustainable Development",
   "ort": "Sustainability 12(3), 813; doi:10.3390/su12030813 – Autor:innen prüfen",
   "url": "https://doi.org/10.3390/su12030813",
   "zitiert_in": []
  },
  {
   "id": "sportscotland",
   "kurz": "sportscotland",
   "typ": "Managementsystem",
   "titel": "Sport and Climate Change Framework and Self-Assessment",
   "ort": "sportscotland.org.uk",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "sroi-review2024",
   "kurz": "SROI-Review (2024)",
   "typ": "Review",
   "titel": "Systematic review of Social Return on Investment applied to physical activity and sport",
   "ort": "Journal of Physical Activity and Health; doi:10.1123/jpah.2024-0174 – Autor:innen prüfen",
   "url": "https://doi.org/10.1123/jpah.2024-0174",
   "zitiert_in": []
  },
  {
   "id": "ssk-cluster",
   "kurz": "SSK-Sportarten- und Clusterliste",
   "typ": "Datenbestand",
   "titel": "Sportarten und Sportartencluster des Sportsatellitenkontos",
   "ort": "sportsatellitenkonto.de (sportarten_sportcluster_fin-1.pdf)",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "thormann2021a",
   "kurz": "Thormann & Wicker (2021a)",
   "typ": "Paper",
   "titel": "Willingness-to-Pay for Environmental Measures in Non-Profit Sport Clubs",
   "ort": "Sustainability 13(5), 2841",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "thormann2021b",
   "kurz": "Thormann & Wicker (2021b)",
   "typ": "Paper",
   "titel": "Determinants of pro-environmental behavior among voluntary sport club members",
   "ort": "German Journal of Exercise and Sport Research 51(1), 29–38",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "walzel2018",
   "kurz": "Walzel, Robertson & Anagnostopoulos (2018)",
   "typ": "Review",
   "titel": "Corporate Social Responsibility in Professional Team Sports Organizations: An Integrative Review",
   "ort": "Journal of Sport Management 32, 511–530; doi:10.1123/jsm.2017-0227",
   "url": "https://doi.org/10.1123/jsm.2017-0227",
   "zitiert_in": []
  },
  {
   "id": "wicker2014",
   "kurz": "Wicker & Breuer (2014)",
   "typ": "Paper",
   "titel": "Examining the Financial Condition of Sport Governing Bodies: The Effects of Revenue Diversification and Organizational Success Factors",
   "ort": "Voluntas 25(4), 929–948; doi:10.1007/s11266-013-9387-0",
   "url": "https://doi.org/10.1007/s11266-013-9387-0",
   "zitiert_in": [
    "Ö5"
   ]
  },
  {
   "id": "euro2024-evaluation",
   "kurz": "Wicker & Breuer (2024) – Evaluation UEFA EURO 2024",
   "typ": "Projekt",
   "titel": "Evaluationsstudie zur UEFA EURO 2024",
   "ort": "Universität Bielefeld und DSHS Köln, Bundesweiter Endbericht, November 2024",
   "url": null,
   "zitiert_in": []
  },
  {
   "id": "wicker2018",
   "kurz": "Wicker (2018)",
   "typ": "Paper",
   "titel": "The carbon footprint of active sport tourists: an empirical analysis of skiers and boarders",
   "ort": "Journal of Sport & Tourism 22(2), 151–171",
   "url": null,
   "zitiert_in": [
    "E1"
   ]
  },
  {
   "id": "wicker2019",
   "kurz": "Wicker (2019)",
   "typ": "Paper",
   "titel": "The carbon footprint of active sport participants",
   "ort": "Sport Management Review 22(4), 513–526; doi:10.1016/j.smr.2018.07.001",
   "url": "https://doi.org/10.1016/j.smr.2018.07.001",
   "zitiert_in": [
    "E1"
   ]
  },
  {
   "id": "wicker2013a",
   "kurz": "Wicker, Feiler & Breuer (2013)",
   "typ": "Paper",
   "titel": "Organizational Mission and Revenue Diversification among Non-profit Sports Clubs",
   "ort": "International Journal of Financial Studies 1(4), 119–136; doi:10.3390/ijfs1040119",
   "url": "https://doi.org/10.3390/ijfs1040119",
   "zitiert_in": []
  },
  {
   "id": "wicker2013b",
   "kurz": "Wicker, Hallmann & Breuer (2013)",
   "typ": "Paper",
   "titel": "Analyzing the impact of sport infrastructure on sport participation using geo-coded data: Evidence from multi-level models",
   "ort": "Sport Management Review 16(1), 54–67; doi:10.1016/j.smr.2012.05.001",
   "url": "https://doi.org/10.1016/j.smr.2012.05.001",
   "zitiert_in": []
  },
  {
   "id": "wicker2015",
   "kurz": "Wicker, Longley & Breuer (2015)",
   "typ": "Paper",
   "titel": "Revenue Volatility in German Nonprofit Sports Clubs",
   "ort": "Nonprofit and Voluntary Sector Quarterly 44(1), 5–24; doi:10.1177/0899764013499072",
   "url": "https://doi.org/10.1177/0899764013499072",
   "zitiert_in": [
    "Ö4"
   ]
  },
  {
   "id": "winand2010",
   "kurz": "Winand, Zintz, Bayle & Robinson (2010)",
   "typ": "Paper",
   "titel": "Organizational performance of Olympic sport governing bodies: dealing with measurement and priorities",
   "ort": "Managing Leisure 15(4), 279–307; doi:10.1080/13606719.2010.508672",
   "url": "https://doi.org/10.1080/13606719.2010.508672",
   "zitiert_in": [
    "Ö5"
   ]
  },
  {
   "id": "zhang2022",
   "kurz": "Zhang, Wang & Shao (2022)",
   "typ": "Review",
   "titel": "Predictors of Persistent Participation in Youth Sport: A Systematic Review and Meta-Analysis",
   "ort": "Frontiers in Psychology 13:871936",
   "url": null,
   "zitiert_in": []
  }
 ],
 "abgeleitet": {
  "anzahl": 19,
  "verfuegbarkeit": {
   "sofort": 10,
   "melde": 5,
   "pilot": 4
  },
  "qualitaet": {
   "M": 4,
   "A": 5,
   "B": 9,
   "C": 1
  },
  "sportartbezug": {
   "national": 5,
   "ssk": 2,
   "vereine": 5,
   "verband": 4,
   "merkmale": 3
  },
  "ebenen": {
   "American Football": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Badminton": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Baseball/Softball/Cricket": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Basketball": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Beachvolleyball": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Biathlon": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Bobfahren/Schlittenfahren": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Bogenschießen": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Boxen": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Curling/Eisstockschießen": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Eishockey": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Eislaufen": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Fechten": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Fußball": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Gewichtheben": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Golf": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Gymnastik": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Handball": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Hockey": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Kampfsport": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Kanufahren/Kajak": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Klettern/Bouldern": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Laufen (Joggen)": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Leichtathletik": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Moderner Fünfkampf": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Radsport": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Reiten": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Ringen": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Rudern": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Rugby": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Schützensport": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Schwimmen": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Segeln": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Skateboarden": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Skifahren": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Snowboarden": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Squash": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Tennis": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Tischtennis": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Triathlon": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Turnen": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Volleyball/Faustball": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Wasserball": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Wasserspringen": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   },
   "Windsurfen/Wellenreiten": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "offen",
    "Ö5": "verband",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "verband",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "offen",
    "E6": "offen",
    "S1": "verband",
    "S2": "verband",
    "S3": "sportart",
    "S4": "offen",
    "S5": "offen",
    "S6": "national",
    "S7": "national"
   }
  },
  "steuerung": {
   "outcome": [
    "Ö4",
    "S2",
    "S6",
    "S7"
   ],
   "prozess": [
    "Ö5",
    "E2",
    "E5",
    "E6",
    "S5"
   ],
   "wert": [
    "Ö1",
    "Ö6"
   ]
  }
 }
};
