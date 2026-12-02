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
   "Kommunen",
   "Öffentlichkeit"
  ],
  "datenquellen": [
   "SSK",
   "SEB",
   "DOSB-Bestandserhebung",
   "DBS",
   "RKI",
   "DWD",
   "Eurostat",
   "Verbandsmeldung",
   "SDS-Projekt",
   "Neue Stichprobe",
   "GUIDE-Survey"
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
   "direkt": "direkt nach Sportart",
   "merkmale": "modelliert über Merkmalsprofil",
   "vereine": "über Vereine (SEB)",
   "national": "nur national"
  },
  "ebenen": {
   "sportart": {
    "label": "Sportart",
    "detail": "direkt gemessen"
   },
   "modelliert": {
    "label": "Sportart, modelliert",
    "detail": "aus dem Merkmalsprofil"
   },
   "cluster": {
    "label": "Cluster",
    "detail": "zu wenige Vereine für die Sportart"
   },
   "national": {
    "label": "Nur national",
    "detail": "Kontext, kein Sportartbezug"
   }
  },
  "merkmale": {
   "anlagenbindung": "Anlagenbindung",
   "wetter": "Wetterabhängigkeit",
   "ausruestung": "Ausrüstungsintensität",
   "reisen": "Reiseintensität Wettkampf"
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
  }
 },
 "kennzahlen": [
  {
   "id": "Ö1",
   "name": "Sportbezogene Bruttowertschöpfung",
   "dimension": "Ökonomisch",
   "definition": "Bruttowertschöpfung der Sportwirtschaft und ihr Anteil an der gesamten Wertschöpfung, soweit möglich je Sportarten-Cluster.",
   "typ": "Output",
   "qualitaet": "M",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "SSK"
   ],
   "sdg": "SDG 8",
   "literatur": "Ahlert 2013 (Q17)",
   "grenze": "Aufschlüsselung nach Sportarten nur teilweise im SSK vorhanden.",
   "sportartbezug": "national",
   "sportartbezug_text": "Das SSK weist Wertschöpfung nur teilweise nach Sportarten aus; ob sich das aufteilen lässt, ist zu prüfen.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Wirtschaftliche Bedeutung des Sports in Haushalts- und Förderdebatten belegen"
    },
    {
     "gruppe": "Spitzenverbände",
     "entscheidung": "Wirtschaftliche Relevanz der eigenen Sportart darstellen"
    }
   ],
   "steuerung": "wert"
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
   "literatur": "Ahlert 2013 (Q17); Eurostat sprt_emp_age",
   "grenze": "Nicht nach Sportarten, nur national.",
   "sportartbezug": "national",
   "sportartbezug_text": "Die Beschäftigungsstatistik kennt keine Sportarten.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Deutschland im EU-Vergleich einordnen"
    },
    {
     "gruppe": "Öffentlichkeit",
     "entscheidung": "Sport als Arbeitsmarkt sichtbar machen"
    }
   ],
   "steuerung": null
  },
  {
   "id": "Ö3",
   "name": "Sportkonsum je Aktivem",
   "dimension": "Ökonomisch",
   "definition": "Private Ausgaben je aktiver Person und Jahr nach Sportart: Ausrüstung, Beiträge, Kurse, Sportreisen.",
   "typ": "Output",
   "qualitaet": "B",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "SSK"
   ],
   "sdg": "SDG 12",
   "literatur": "Preuß, Alfs & Ahlert 2012 (Q18); Ahlert & Preuß 2019 (Q19); Preuss et al. 2021 (Q20)",
   "grenze": "Aktualität der letzten Konsumerhebung prüfen.",
   "sportartbezug": "direkt",
   "sportartbezug_text": "Die SSK-Konsumerhebung ist nach Sportarten gegliedert.",
   "nutzung": [
    {
     "gruppe": "Spitzenverbände",
     "entscheidung": "Konsum- und Ausrüstungsintensität der eigenen Sportart kennen"
    },
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Marktgröße und Konsummuster im Zeitverlauf"
    }
   ],
   "steuerung": null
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
    "SEB"
   ],
   "sdg": "SDG 8",
   "literatur": "Wicker, Longley & Breuer 2015 (Q22); Feiler et al. 2023 (Q24); Cordery et al. 2013 (Q82)",
   "grenze": "Problemeinschätzung ist Stufe C; Einnahmenstruktur Stufe B.",
   "sportartbezug": "vereine",
   "sportartbezug_text": "Einspartenvereine im SEB; bei kleinen Sportarten nur für das Cluster.",
   "nutzung": [
    {
     "gruppe": "DOSB/LSB",
     "entscheidung": "Beratung und Förderprogramme auf gefährdete Vereinstypen ausrichten"
    },
    {
     "gruppe": "Spitzenverbände",
     "entscheidung": "Tragfähigkeit der Vereinsbasis der eigenen Sportart einschätzen"
    }
   ],
   "steuerung": "outcome"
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
   "literatur": "Wicker & Breuer 2014 (Q25); Winand et al. 2010 (Q80)",
   "grenze": "Kennzahl aus geprüften Abschlüssen; einheitliche Meldung im Rahmen der Zielvereinbarungen nötig.",
   "sportartbezug": "direkt",
   "sportartbezug_text": "Meldung je Spitzenverband.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Risiken bei Förderkürzungen erkennen, Zielvereinbarungen gestalten"
    },
    {
     "gruppe": "Spitzenverbände",
     "entscheidung": "Einnahmen strategisch verbreitern"
    }
   ],
   "steuerung": "prozess"
  },
  {
   "id": "Ö6",
   "name": "Vermiedene Gesundheitskosten",
   "dimension": "Ökonomisch",
   "definition": "In Geld bewerteter Gesundheitsnutzen des organisierten Sports: Aktive × Effektgrößen aus der Literatur × Krankheitskosten (SROI-Logik).",
   "typ": "Outcome",
   "qualitaet": "M",
   "verfuegbarkeit": "pilot",
   "aufwand": "keiner",
   "quellen": [
    "DOSB-Bestandserhebung",
    "RKI"
   ],
   "sdg": "SDG 3",
   "literatur": "Davies et al. 2019 (Q27); Ding et al. 2016 (Q29)",
   "grenze": "Modellannahmen bestimmen das Ergebnis; Bandbreiten statt Punktwerte berichten.",
   "sportartbezug": "national",
   "sportartbezug_text": "Über Aktive je Sportart und Belastungsintensität modellierbar, die Effektgrößen sind aber nicht sportartspezifisch.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Öffentliche Sportförderung gegenüber Haushalt und Gesundheitspolitik begründen"
    },
    {
     "gruppe": "Öffentlichkeit",
     "entscheidung": "Gesellschaftlichen Wert des Sports in einer Zahl kommunizieren"
    }
   ],
   "steuerung": "wert"
  },
  {
   "id": "E1",
   "name": "CO₂ je Aktivem und Sportart",
   "dimension": "Ökologisch",
   "definition": "Jährliche Emissionen je aktiver Person aus Wegen zu Training und Wettkampf, Sportreisen und Ausrüstung, hochgerechnet je Sportarten-Cluster.",
   "typ": "Outcome",
   "qualitaet": "M",
   "verfuegbarkeit": "pilot",
   "aufwand": "keiner",
   "quellen": [
    "Neue Stichprobe",
    "DOSB-Bestandserhebung",
    "SSK"
   ],
   "sdg": "SDG 13",
   "literatur": "Wicker 2019 (Q31); Wicker 2018 (Q32); Preuss et al. 2021 (Q20)",
   "grenze": "Stichprobe ca. alle vier Jahre; Vereine müssen nichts bilanzieren.",
   "sportartbezug": "merkmale",
   "sportartbezug_text": "Reiseradius, Wettkampfhäufigkeit und Ausrüstung aus dem Merkmalsprofil, geeicht mit der Stichprobe.",
   "nutzung": [
    {
     "gruppe": "Spitzenverbände",
     "entscheidung": "Wettkampfsysteme und Reisewege überprüfen"
    },
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Beitrag des Sports zur Klimaberichterstattung"
    }
   ],
   "steuerung": null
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
   "literatur": "Santini & Henderson 2021 (Q77); Piller & Nagel 2024 (Q78); EMAS-Kernindikatoren",
   "grenze": "Aufwand für kleine Verbände: nach Fördersumme staffeln.",
   "sportartbezug": "direkt",
   "sportartbezug_text": "Bilanz und Plan je Spitzenverband.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Nachhaltigkeitsplan als Förderbedingung wie bei UK Sport"
    },
    {
     "gruppe": "Spitzenverbände",
     "entscheidung": "Eigene Ziele setzen und Fortschritt belegen"
    }
   ],
   "steuerung": "prozess"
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
    "DOSB-Bestandserhebung"
   ],
   "sdg": "SDG 11, 15",
   "literatur": "Hallmann et al. 2012 (Q33); EMAS-Kernindikator Flächenverbrauch",
   "grenze": "Normflächen sind Planwerte, keine gemessene Nutzung.",
   "sportartbezug": "merkmale",
   "sportartbezug_text": "Normfläche und Anlagenbindung aus dem Merkmalsprofil × Aktive.",
   "nutzung": [
    {
     "gruppe": "Kommunen",
     "entscheidung": "Flächenbedarf verschiedener Sportarten bei Planungen vergleichen"
    },
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Ressourcenintensität der Sportarten einordnen"
    }
   ],
   "steuerung": null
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
   "literatur": "Orr & Inoue 2019 (Q07); Orr et al. 2022 (Q06); BISp Roadmap NiKlas (Q74)",
   "grenze": "Klassifikation der Sportarten nach Exposition muss einmalig festgelegt werden.",
   "sportartbezug": "merkmale",
   "sportartbezug_text": "Setting und Wetterabhängigkeit aus dem Merkmalsprofil × DWD-Klimadaten.",
   "nutzung": [
    {
     "gruppe": "Spitzenverbände",
     "entscheidung": "Anpassung von Trainings- und Wettkampfzeiten planen"
    },
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Forschungsschwerpunkt NiKlas: gefährdete Sportarten priorisieren"
    }
   ],
   "steuerung": null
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
   "literatur": "Orr & Inoue 2019 (Q07)",
   "grenze": "Neue Faktenfrage im SEB nötig.",
   "sportartbezug": "vereine",
   "sportartbezug_text": "Einspartenvereine im SEB; bei kleinen Sportarten nur für das Cluster.",
   "nutzung": [
    {
     "gruppe": "DOSB/LSB",
     "entscheidung": "Beratung zu Klimaanpassung gezielt anbieten"
    },
    {
     "gruppe": "Kommunen",
     "entscheidung": "Anpassungsbedarf an öffentlichen Anlagen erkennen"
    }
   ],
   "steuerung": "prozess"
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
   "literatur": "SEB W9 Frage 23 (Q35, Q72); Gallagher et al. 2018 (Q76)",
   "grenze": "Heute nur Zustimmungsitems (Stufe C); Umbau zu Faktenfragen hebt auf Stufe B.",
   "sportartbezug": "vereine",
   "sportartbezug_text": "Einspartenvereine im SEB; bei kleinen Sportarten nur für das Cluster.",
   "nutzung": [
    {
     "gruppe": "DOSB/LSB",
     "entscheidung": "Fortschritt der Vereinsbasis verfolgen"
    },
    {
     "gruppe": "Vereine",
     "entscheidung": "Mit ähnlichen Vereinen vergleichen"
    }
   ],
   "steuerung": "prozess"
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
   "literatur": "Eime et al. 2016 (Q46)",
   "grenze": "Mitgliedschaften, nicht Personen; Mehrfachmitgliedschaften möglich.",
   "sportartbezug": "direkt",
   "sportartbezug_text": "Die DOSB-Bestandserhebung ist nach Spitzenverbänden gegliedert.",
   "nutzung": [
    {
     "gruppe": "Spitzenverbände",
     "entscheidung": "Zielgruppenstrategien ausrichten"
    },
    {
     "gruppe": "DOSB/LSB",
     "entscheidung": "Entwicklung des organisierten Sports beobachten"
    }
   ],
   "steuerung": null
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
    "DOSB-Bestandserhebung"
   ],
   "sdg": "SDG 3",
   "literatur": "Crane & Temple 2015 (Q47); Back et al. 2022 (Q48); Eime et al. 2016 (Q46)",
   "grenze": "Näherung über Alterskohorten, keine individuellen Verläufe.",
   "sportartbezug": "direkt",
   "sportartbezug_text": "Die DOSB-Bestandserhebung ist nach Spitzenverbänden gegliedert.",
   "nutzung": [
    {
     "gruppe": "Spitzenverbände",
     "entscheidung": "Nachwuchsbindung, besonders bei Mädchen, verbessern"
    },
    {
     "gruppe": "DOSB/LSB",
     "entscheidung": "Programme gegen Drop-out priorisieren"
    }
   ],
   "steuerung": "outcome"
  },
  {
   "id": "S3",
   "name": "Kosten der Ausübung",
   "dimension": "Sozial",
   "definition": "Jährliche Kosten je Aktivem und Sportart (Beitrag, Ausrüstung, Reisen), auch im Verhältnis zum Einkommen des unteren Fünftels der Haushalte.",
   "typ": "Input",
   "qualitaet": "B",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "SSK",
    "SEB"
   ],
   "sdg": "SDG 10",
   "literatur": "Preuß, Alfs & Ahlert 2012 (Q18); Cost of Sport Study (Q56); Kroshus et al. 2021 (Q54)",
   "grenze": "Aktualität der Konsumdaten prüfen.",
   "sportartbezug": "direkt",
   "sportartbezug_text": "Ausgaben aus dem SSK je Sportart, Beiträge aus dem SEB.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Teilhabehürden nach Sportart erkennen"
    },
    {
     "gruppe": "Spitzenverbände",
     "entscheidung": "Günstige Einstiegsangebote entwickeln"
    }
   ],
   "steuerung": null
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
   "literatur": "Klenk et al. 2019 (Q50); Seemüller & Reimers 2025 (Q52)",
   "grenze": "DBS-Daten müssen erst erschlossen werden.",
   "sportartbezug": "vereine",
   "sportartbezug_text": "DBS-Mitglieder je Fachbereich direkt, inklusive Angebote über den SEB.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Paralympischen Sport und Inklusion gezielt fördern"
    },
    {
     "gruppe": "Spitzenverbände",
     "entscheidung": "Para-Angebote ausbauen"
    }
   ],
   "steuerung": null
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
    "DOSB-Bestandserhebung"
   ],
   "sdg": "SDG 5.5",
   "literatur": "SEB W9-Studie (Q35): hängt positiv mit Umweltpraktiken zusammen",
   "grenze": "Für Verbände als Feld der Bestandserhebung ergänzen.",
   "sportartbezug": "vereine",
   "sportartbezug_text": "Verbandspräsidien direkt, Vereinsvorstände über den SEB.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Gleichstellungsziele in Förderbedingungen verankern"
    },
    {
     "gruppe": "DOSB/LSB",
     "entscheidung": "Fortschritt der Gleichstellung verfolgen"
    }
   ],
   "steuerung": "prozess"
  },
  {
   "id": "S6",
   "name": "Gesundheitswirksame Aktivität",
   "dimension": "Sozial",
   "definition": "Anteil der Erwachsenen, die die Bewegungsempfehlung erreichen, im Vergleich von Vereinsmitgliedern und Nichtmitgliedern.",
   "typ": "Outcome",
   "qualitaet": "B",
   "verfuegbarkeit": "sofort",
   "aufwand": "keiner",
   "quellen": [
    "RKI"
   ],
   "sdg": "SDG 3.4",
   "literatur": "Eime et al. 2013 (Q43, Q44); Eather et al. 2023 (Q45)",
   "grenze": "Nur national, nicht nach Sportart.",
   "sportartbezug": "national",
   "sportartbezug_text": "Gesundheitssurveys erfassen die Sportart nicht in ausreichender Tiefe.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Beitrag des Vereinssports zur Gesundheit belegen"
    },
    {
     "gruppe": "Öffentlichkeit",
     "entscheidung": "Entwicklung der Bewegung in der Bevölkerung"
    }
   ],
   "steuerung": "outcome"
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
   "literatur": "Jaitner et al. 2026, GUIDE (Q40); Orlowski & Wicker 2019 (Q42)",
   "grenze": "Einstellungsmessung ist hier gewollt: Akzeptanz ist eine Einstellung.",
   "sportartbezug": "national",
   "sportartbezug_text": "Bezieht sich auf den Spitzensport insgesamt; Zusatzfragen je Sportart wären möglich.",
   "nutzung": [
    {
     "gruppe": "BMI/BISp",
     "entscheidung": "Legitimation der Spitzensportförderung belegen"
    },
    {
     "gruppe": "Spitzenverbände",
     "entscheidung": "Gesellschaftliche Wirkung kommunizieren"
    }
   ],
   "steuerung": "outcome"
  }
 ],
 "sportarten": [
  {
   "name": "Fußball",
   "verband": "Deutscher Fußball-Bund",
   "cluster": "Feld-Teamsport",
   "setting": "Freiluftanlage",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": true,
   "merkmale": {
    "anlagenbindung": 3,
    "wetter": 2,
    "ausruestung": 1,
    "reisen": 2
   },
   "vergleichsgruppe": []
  },
  {
   "name": "Handball",
   "verband": "Deutscher Handballbund",
   "cluster": "Hallen-Teamsport",
   "setting": "Halle",
   "olympisch": true,
   "paralympisch": false,
   "vereinsdaten_sportartgenau": true,
   "merkmale": {
    "anlagenbindung": 3,
    "wetter": 1,
    "ausruestung": 1,
    "reisen": 2
   },
   "vergleichsgruppe": [
    "Basketball",
    "Volleyball"
   ]
  },
  {
   "name": "Basketball",
   "verband": "Deutscher Basketball Bund",
   "cluster": "Hallen-Teamsport",
   "setting": "Halle",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": false,
   "merkmale": {
    "anlagenbindung": 3,
    "wetter": 1,
    "ausruestung": 1,
    "reisen": 2
   },
   "vergleichsgruppe": [
    "Handball",
    "Volleyball"
   ]
  },
  {
   "name": "Volleyball",
   "verband": "Deutscher Volleyball-Verband",
   "cluster": "Hallen-Teamsport",
   "setting": "Halle",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": false,
   "merkmale": {
    "anlagenbindung": 3,
    "wetter": 1,
    "ausruestung": 1,
    "reisen": 2
   },
   "vergleichsgruppe": [
    "Handball",
    "Basketball"
   ]
  },
  {
   "name": "Tennis",
   "verband": "Deutscher Tennis Bund",
   "cluster": "Rückschlagsport",
   "setting": "Freiluftanlage und Halle",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": true,
   "merkmale": {
    "anlagenbindung": 3,
    "wetter": 2,
    "ausruestung": 2,
    "reisen": 2
   },
   "vergleichsgruppe": [
    "Tischtennis"
   ]
  },
  {
   "name": "Tischtennis",
   "verband": "Deutscher Tischtennis-Bund",
   "cluster": "Rückschlagsport",
   "setting": "Halle",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": true,
   "merkmale": {
    "anlagenbindung": 2,
    "wetter": 1,
    "ausruestung": 1,
    "reisen": 2
   },
   "vergleichsgruppe": [
    "Tennis"
   ]
  },
  {
   "name": "Turnen",
   "verband": "Deutscher Turner-Bund",
   "cluster": "Halle individuell und Kampfsport",
   "setting": "Halle",
   "olympisch": true,
   "paralympisch": false,
   "vereinsdaten_sportartgenau": true,
   "merkmale": {
    "anlagenbindung": 3,
    "wetter": 1,
    "ausruestung": 2,
    "reisen": 1
   },
   "vergleichsgruppe": [
    "Judo"
   ]
  },
  {
   "name": "Judo",
   "verband": "Deutscher Judo-Bund",
   "cluster": "Halle individuell und Kampfsport",
   "setting": "Halle",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": false,
   "merkmale": {
    "anlagenbindung": 2,
    "wetter": 1,
    "ausruestung": 1,
    "reisen": 2
   },
   "vergleichsgruppe": [
    "Turnen"
   ]
  },
  {
   "name": "Leichtathletik",
   "verband": "Deutscher Leichtathletik-Verband",
   "cluster": "Ausdauer und Leichtathletik",
   "setting": "Freiluftanlage",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": false,
   "merkmale": {
    "anlagenbindung": 2,
    "wetter": 2,
    "ausruestung": 1,
    "reisen": 2
   },
   "vergleichsgruppe": [
    "Radsport"
   ]
  },
  {
   "name": "Radsport",
   "verband": "Bund Deutscher Radfahrer",
   "cluster": "Ausdauer und Leichtathletik",
   "setting": "Straße und Natur",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": false,
   "merkmale": {
    "anlagenbindung": 1,
    "wetter": 3,
    "ausruestung": 3,
    "reisen": 3
   },
   "vergleichsgruppe": [
    "Leichtathletik"
   ]
  },
  {
   "name": "Schwimmen",
   "verband": "Deutscher Schwimm-Verband",
   "cluster": "Wassersport",
   "setting": "Bad",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": false,
   "merkmale": {
    "anlagenbindung": 3,
    "wetter": 1,
    "ausruestung": 1,
    "reisen": 2
   },
   "vergleichsgruppe": [
    "Rudern",
    "Kanu"
   ]
  },
  {
   "name": "Rudern",
   "verband": "Deutscher Ruderverband",
   "cluster": "Wassersport",
   "setting": "Gewässer",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": false,
   "merkmale": {
    "anlagenbindung": 2,
    "wetter": 3,
    "ausruestung": 3,
    "reisen": 3
   },
   "vergleichsgruppe": [
    "Schwimmen",
    "Kanu"
   ]
  },
  {
   "name": "Kanu",
   "verband": "Deutscher Kanu-Verband",
   "cluster": "Wassersport",
   "setting": "Gewässer",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": false,
   "merkmale": {
    "anlagenbindung": 1,
    "wetter": 3,
    "ausruestung": 2,
    "reisen": 2
   },
   "vergleichsgruppe": [
    "Schwimmen",
    "Rudern"
   ]
  },
  {
   "name": "Ski alpin",
   "verband": "Deutscher Skiverband",
   "cluster": "Wintersport",
   "setting": "Schnee und Lifte",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": false,
   "merkmale": {
    "anlagenbindung": 3,
    "wetter": 3,
    "ausruestung": 3,
    "reisen": 3
   },
   "vergleichsgruppe": []
  },
  {
   "name": "Golf",
   "verband": "Deutscher Golf Verband",
   "cluster": "Natur und Fläche",
   "setting": "Naturanlage",
   "olympisch": true,
   "paralympisch": false,
   "vereinsdaten_sportartgenau": true,
   "merkmale": {
    "anlagenbindung": 3,
    "wetter": 2,
    "ausruestung": 2,
    "reisen": 2
   },
   "vergleichsgruppe": [
    "Reiten"
   ]
  },
  {
   "name": "Reiten",
   "verband": "Deutsche Reiterliche Vereinigung",
   "cluster": "Natur und Fläche",
   "setting": "Anlage und Natur, mit Tier",
   "olympisch": true,
   "paralympisch": true,
   "vereinsdaten_sportartgenau": true,
   "merkmale": {
    "anlagenbindung": 3,
    "wetter": 2,
    "ausruestung": 3,
    "reisen": 3
   },
   "vergleichsgruppe": [
    "Golf"
   ]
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
   "direkt": 6,
   "vereine": 5,
   "merkmale": 3
  },
  "ebenen": {
   "Fußball": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "sportart",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "sportart",
    "E6": "sportart",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "sportart",
    "S5": "sportart",
    "S6": "national",
    "S7": "national"
   },
   "Handball": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "sportart",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "sportart",
    "E6": "sportart",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "sportart",
    "S5": "sportart",
    "S6": "national",
    "S7": "national"
   },
   "Basketball": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "cluster",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "cluster",
    "E6": "cluster",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "cluster",
    "S5": "cluster",
    "S6": "national",
    "S7": "national"
   },
   "Volleyball": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "cluster",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "cluster",
    "E6": "cluster",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "cluster",
    "S5": "cluster",
    "S6": "national",
    "S7": "national"
   },
   "Tennis": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "sportart",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "sportart",
    "E6": "sportart",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "sportart",
    "S5": "sportart",
    "S6": "national",
    "S7": "national"
   },
   "Tischtennis": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "sportart",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "sportart",
    "E6": "sportart",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "sportart",
    "S5": "sportart",
    "S6": "national",
    "S7": "national"
   },
   "Turnen": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "sportart",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "sportart",
    "E6": "sportart",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "sportart",
    "S5": "sportart",
    "S6": "national",
    "S7": "national"
   },
   "Judo": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "cluster",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "cluster",
    "E6": "cluster",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "cluster",
    "S5": "cluster",
    "S6": "national",
    "S7": "national"
   },
   "Leichtathletik": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "cluster",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "cluster",
    "E6": "cluster",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "cluster",
    "S5": "cluster",
    "S6": "national",
    "S7": "national"
   },
   "Radsport": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "cluster",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "cluster",
    "E6": "cluster",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "cluster",
    "S5": "cluster",
    "S6": "national",
    "S7": "national"
   },
   "Schwimmen": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "cluster",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "cluster",
    "E6": "cluster",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "cluster",
    "S5": "cluster",
    "S6": "national",
    "S7": "national"
   },
   "Rudern": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "cluster",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "cluster",
    "E6": "cluster",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "cluster",
    "S5": "cluster",
    "S6": "national",
    "S7": "national"
   },
   "Kanu": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "cluster",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "cluster",
    "E6": "cluster",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "cluster",
    "S5": "cluster",
    "S6": "national",
    "S7": "national"
   },
   "Ski alpin": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "cluster",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "cluster",
    "E6": "cluster",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "cluster",
    "S5": "cluster",
    "S6": "national",
    "S7": "national"
   },
   "Golf": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "sportart",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "sportart",
    "E6": "sportart",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "sportart",
    "S5": "sportart",
    "S6": "national",
    "S7": "national"
   },
   "Reiten": {
    "Ö1": "national",
    "Ö2": "national",
    "Ö3": "sportart",
    "Ö4": "sportart",
    "Ö5": "sportart",
    "Ö6": "national",
    "E1": "modelliert",
    "E2": "sportart",
    "E3": "modelliert",
    "E4": "modelliert",
    "E5": "sportart",
    "E6": "sportart",
    "S1": "sportart",
    "S2": "sportart",
    "S3": "sportart",
    "S4": "sportart",
    "S5": "sportart",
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
  },
  "skala": {
   "1": "gering",
   "2": "mittel",
   "3": "hoch"
  }
 }
};
