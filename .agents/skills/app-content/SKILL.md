---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Zeitformen“ (Deutsch), Auftrag lernapps/apps#1479 (E03 im Epic #488). Format 2, `strand: deutsch/sprache`.
Leitidee: Ich lege jede Zeitform auf einen Zeitstrahl: Was ist jetzt, was war vorher, was war noch früher, was kommt?
So bilde ich die Formen und wähle die passende.

## Curriculum

- Richtstufe 5-6 (Lernlandkarte Deutsch). Texte nennen keine Klassenstufe (Regeln #488, Nachtrag 1).
- Ordnung nach der Lernlandkarte `https://lernapps.net/apps/map/deutsch.json`, kein Landeslehrplan. Die Recherche
  des Fachs (`.vibe/research-deutsch.md` in lernapps/apps, Z. 214–218) zeigt KMK (4.5 Tempus, S. 41), HE, BY und NW
  für alle 5 Bausteine in 5-6.
- Fachausdrücke nach den KMK-Bildungsstandards Deutsch und dem VGGF (grammis.ids-mannheim.de/vggf).

## Competencies

| Kapitel (Ordner) | Seiten (Dateien) | Baustein (`competencies`) |
|---|---|---|
| 1 `verben` Starke und schwache Verben | `wiederholung` (recap `verb-konjugieren`), `praeteritum`, `partizip`, `stammformen` | `starke-und-schwache-verben` |
| 2 `jetzt-und-vorher` Präsens und Präteritum | `zeitstrahl`, `konjugieren`, `gebrauch`, `erzaehlen` | `tempus-praesens-praeteritum` |
| 3 `perfekt` Perfekt und Plusquamperfekt | `perfekt-bilden`, `haben-oder-sein`, `plusquamperfekt`, `gespraech-und-text` | `tempus-perfekt-plusquamperfekt` |
| 4 `futur` Futur I und II | `wiederholung` (recap `verb-konjugieren`: „werden“), `futur-eins`, `futur-zwei`, `vermutung` | `tempus-futur` |
| 5 `zeitverhaeltnisse` Zeitverhältnisse | `vorher-gleichzeitig`, `zeitformen-paare`, `durchhalten` | `zeitverhaeltnisse` |

Die „Ich kann“-Sätze stehen wörtlich in der Karte; nie umformulieren. Recap-Seiten nur für `verb-konjugieren` (E01).
Am Anfang von Kapitel 2, 3 und 5 steht ein Absatz „Erinnerung“ an das Kapitel davor (keine Recap-Seite, weil die App
den Baustein selbst übt).

## Content structure

- Das Modell ist der **Zeitstrahl** (K-12): Pfeil „jetzt“ fest, Pfeil „dann“ ab Kapitel 3. Feste Plätze, von links:
  `vorvergangen` („vor dem Dann“ in der Vergangenheit, Name „noch früher“), `vergangen` („vor dem Jetzt“), `jetzt`,
  `vorzukunft` („vor dem Dann“ in der Zukunft), `zukunft` („nach dem Jetzt“), dazu das Band `immer`. Der Strahl wächst:
  Kap. 2 vergangen/jetzt/zukunft/immer, Kap. 3 + vorvergangen, Kap. 4 + vorzukunft, Kap. 5 zwei Geschehen.
- Sektionen je Seite (ids gleich, Titel passend zur Seite): `einstieg` (erste Aufgabe vor der Erklärung), `regel`
  (die Regel, mit Beispiel), `merke` (wo nötig: typischer Fehler), `uebung` (Komponenten und feste Frage).
- Höchstens 350 Wörter Text je Seite, mindestens vier Übungen, nicht alle von einer Art.
- Anker: keiner. Die Sprache ist der Gegenstand. Keine Figuren, keine Geschichte. Ab und zu ein absurder Satz
  („Gestern schwamm der Toaster durch die Suppe.“), nie Gewalt, Beleidigung, echte Personen.

## Terminology

- Zeitformen: Präsens, Präteritum, Perfekt, Plusquamperfekt, Futur I, Futur II (immer „Zeitform“, nie „Tempus“).
  Infinitiv (Grundform), Personalform, Partizip II, Hilfsverb (haben, sein, werden), starkes Verb, schwaches Verb,
  Stammformen, Prädikat (zweiteilig). Beim ersten Auftreten mit Merkwort, ins Glossar (`definition`).
- Zeitverhältnisse: vorher (vorzeitig), gleichzeitig, nachher. Zeitangabe, Signalwort („wohl“, „sicher“).
- App-Wörter: „Zeitstrahl“, „Pfeil jetzt“, „Pfeil dann“, „Platz“, „Verbtabelle“.
- Anrede „du“, einfache Sprache, kurze Sätze. Keine Klassenstufe.

## Exercise patterns

- **Satz auf den Strahl** (`Zeitstrahl`, Modus `platz`): Satz aus dem Satzbaukasten in einer Zeitform, das Kind
  wählt den Platz. Props `plaetze`, `bezug`, `modus`, `auswahl` (Bauplan-ids), `zeitformen`.
- **Zeitform für einen Platz** (`Zeitstrahl`, Modus `zeitform`): Platz fest, Satzrahmen mit Infinitiv; Zeitform
  wählen oder Verbform tippen (`eingabe`). Präteritum und Perfekt gelten beide, außer die Aufgabe nennt eine
  Textsorte.
- **Zwei Geschehen ordnen** (`Zeitstrahl`, Modus `reihenfolge`): Satzgefüge mit nachdem, als, während, bevor.
- **Stammformen** (`Verbtabelle`, Modi `luecke`, `sortieren`, `konjugieren`).
- **Fehlertext** (`Fehlertext`): Text im Präteritum mit 1–2 Sätzen im Präsens; antippen und berichtigen.
- **Stammform tippen** (`generated` über `{ data: verben }`, Kap. 1): Präteritum oder Partizip II eines Verbs.
- **Pflichtfrage** je Seite: feste Frage zum typischen Fehler, jede Option mit `info`; die Art wechselt.
- Rückmeldung nennt Zeitangabe, Verbform und Platz, oder Muster der Stammformen, oder die Frage nach dem Hilfsverb,
  nie nur „falsch“. Texte aus `src/data/meldungen.yaml`.

## Figures

- Der Strahl ist die Komponente `Zeitstrahl`, gezeichnet wie im Mockup K-12, nur mit den Variablen der Runtime.
  Plätze sind Knöpfe mit Namen, gewählter Platz mit Rahmen, Häkchen und Marke (nie nur Farbe). Statische Figuren nur
  als eigenes SVG in `src/images/`, mit `alt`.

## Sources

- Auftrag: lernapps/apps#1479, Regeln und Überblick #488; Konzepte K-12, K-15 im Branch `konzepte/deutsch` von
  lernapps/app-templates.
- Satzbaukasten: lernapps/deutsch-wortarten, Branch `work`, `src/components/Satzbaukasten.ts` (Kopie, Herkunft im
  Dateikopf).
- Verbformen und Hilfsverben je Verb geprüft an duden.de, dwds.de oder de.wiktionary.org (Zahl unter Notes im Plan).

## Adding a chapter or round

1. Baustein-id aus der Karte, Kapitel-Ordner `src/<kapitel>/` mit `chapter.yaml` und Seiten.
2. Neue Baupläne in `src/data/bauplaene.yaml` und in die Liste des Tests `SatzbaukastenZeitformen.test.ts`.
3. Neue Verben mit allen Feldern (`praet`, `partizip2`, `hilfsverb`, `klasse`) in `src/data/verben.yaml`, am
   Wörterbuch geprüft. Liegen, sitzen, stehen nie (`hilfsverb: schwankt`).
4. Übungen aus den Mustern oben, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

None yet.
