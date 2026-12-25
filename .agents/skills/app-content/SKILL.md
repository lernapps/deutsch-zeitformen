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
Der erste Absatz jeder Seite knüpft an die vorige an; das ersetzt Recap-Seiten für Bausteine, die die App selbst übt.

## Content structure

- Das Modell ist der **Zeitstrahl** (K-12): Pfeil „jetzt“ fest, Pfeil „dann“ ab Kapitel 3. Feste Plätze, von links:
  `vorvergangen` („vor dem Dann“ in der Vergangenheit, Name „noch früher“), `vergangen` („vor dem Jetzt“), `jetzt`,
  `vorzukunft` („vor dem Dann“ in der Zukunft), `zukunft` („nach dem Jetzt“), dazu das Band `immer`. Der Strahl wächst:
  Kap. 2 vergangen/jetzt/zukunft/immer, Kap. 3 + vorvergangen, Kap. 4 + vorzukunft, Kap. 5 zwei Geschehen.
- Aufbau je Seite (Nachtrag 7 zu #488): (1) `text`: Anschluss an die vorige Seite und wozu, an einer Lage aus dem
  Leben des Kindes, nie „Hier lernst du …“; (2) `einstieg`: ein Fund an ausgedachtem Zettel oder Nachricht und eine
  Frage, an der das Kind selbst etwas bemerkt; (3) `regel`: eine Erklärung im Fließtext, die genau diesen Fund
  erklärt, mit einem **Merke**-Satz im Text; (4) `uebung`. Kein Merke-Kasten, keine Tabelle oder Liste mit demselben
  Inhalt wie der Text; eine Tabelle nur für Formen, die der Text nicht aufzählt; `definition` nur für neue Fachwörter.
- Üben heißt begründen und anwenden: keine reinen Etiketten („Welche Zeitform?“) und keine Wahr-falsch-Ratefragen.
  Fragen mit Begründung haben drei Angebote aus demselben Satz; Anwendung als `multiple-choice` oder `ordering`.
- Beispiele in Erklärungen und Fragen sind alltäglich; absurde Sätze nur in den generierten Übungen.
- Höchstens 350 Wörter Text je Seite (offene Aufgabe nicht mitgezählt), mindestens vier Übungen, nicht alle von einer
  Art (Komponenten zählen für die Regel `explainer-interaction` nicht). Innerhalb der Seite von
  Erkennen über Wählen zum Bilden; die letzte Seite jedes Kapitels endet mit einer offenen Aufgabe.
- `scope` steht in `src/app.yaml` (text, out) und auf jeder Seite (Fließtext für den Tutor: was die Seite lehrt; auf
  Seiten mit offener Aufgabe auch, woran eine gute Antwort zu erkennen ist). Pflicht, weil die App `open-task` hat.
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

Komponenten in `src/components/` (Logik in `<Name>.ts`, Test in `<Name>.test.ts`). Jeder Block bekommt die Data-Props
`{ data: … }` (siehe eine bestehende Seite); `texte: { data: meldungen }` liefert alle Texte für Kinder.

- **Satz auf den Strahl** (`Zeitstrahl`, `modus: platz`): Props `plaetze` (offene Plätze), `bezug` (vergangen,
  zukunft: Pfeil „dann“), `zeitformen` (Zeitformen der Sätze), `vermutung` (Futur mit „wohl“, „sicher“), `plaene`.
  Die neue Zeitform des Kapitels (Plusquamperfekt, Futur II) kommt zu 40 % dran. Präsens nie ohne Zeitangabe, außer wenn nur „vor dem Jetzt“ und „jetzt“ offen sind.
  Beispiel: `src/perfekt/plusquamperfekt.yaml`, `strahl-dann`.
- **Form für einen Platz** (`Zeitstrahl`, `modus: zeitform`): `eingabe: tippen` (Form schreiben; Groß- und
  Kleinschreibung egal), `form` (Form wählen; Ablenker nur aus den Zeitformen in `zeitformen`, sonst falsche Person)
  oder `zeitform` (Namen wählen); `textsorte: geschichte` (nur Präteritum), `gespraech` (nur Perfekt) oder `wechsel`
  (je Aufgabe eins davon, als „Situation: …“ im Auftrag; erst ab `perfekt/gespraech-und-text`); `gefuege: true` (Lücke
  im Nebensatz nach nachdem, als, während, bevor). Präteritum und Perfekt gelten beide vor dem Jetzt, außer mit
  Textsorte. `streng: true` mit genau einer Zeitform: der Auftrag nennt sie („Schreib … im Perfekt“). Beispiel:
  `src/perfekt/haben-oder-sein.yaml`, `hilfsverb-satz`.
- **Zwei Geschehen ordnen** (`Zeitstrahl`, `modus: reihenfolge`): Satzgefüge (auch „als“ mit Plusquamperfekt) oder,
  in gut einem Drittel der Aufgaben, zwei Sätze ohne Konjunktion vom selben Subjekt, einer im Plusquamperfekt. Antwort
  vorher, gleichzeitig, nachher. Der Auftrag zitiert beide Teile als Hauptsätze.
- **Pfeil „dann“**: in der Vergangenheit ein Satz vom selben Subjekt; in der Zukunft immer ein Name (bei Futur II der
  Zeitpunkt aus „bis …“, bei Futur I und Präsens die Zeitangabe des Satzes selbst, sonst ein beliebiger Zeitpunkt).
  Der Pfeil steht auf der Grenze: links davon „vor dem Dann“, rechts davon der nächste Platz. Jede Aufgabe hat genau
  eine vertretbare Lösung: neben einem „dann“-Satz kein Perfekt, und ein Satz „vor dem Jetzt“ beginnt mit „Da“; die
  Vermutung im Futur II steht mit einer Zeitangabe der Vergangenheit („Gestern wird er wohl …“).
  Vermutungsseiten mischen „wohl/sicher“ auch in echte Zukunftssätze; Futur I als Vermutung steht mit „jetzt/gerade“.
- **„du“ im Präteritum**: verlangt nur, was der Duden führt (du wuschst, du aßest oder aßt, du gossest, du saßest,
  du schmolzest). Bei lesen und wachsen ist das nicht geprüft: Sie werden mit „du“ im Präteritum nie gefragt
  (`duPraeteritumOffen`).
- **Stammformen** (`Verbtabelle`): `modus: luecke` (eine Spalte aus `luecken` fehlt; `spalten`: inf, praet, partizip2,
  hilfsverb), `sortieren` (stark oder schwach; nie gemischte Verben), `konjugieren` (`zeitformen`: Spalten, die letzte
  mit drei Lücken). Props nur `verben`, `texte`. `ohne`: Verben, die nie gefragt werden: überall `[erschrecken]`
  (auch schwach: jemanden erschrecken), beim Hilfsverb ohne Satz zusätzlich rollen, zerbrechen, schmelzen, fahren,
  fliegen (mit Akkusativobjekt „haben“).
- **Baupläne von E03** (`src/data/bauplaene.yaml`, Abschnitt „E03 Zeitformen“): `zeit-akk` (haben), `zeit-ohne`
  (haben), `zeit-bewegung` und `zeit-zustand` (sein), `zeit-dauer` (Vermutung im Futur I), `zeit-erzaehlen`
  (Fehlertexte: Nomen im Singular mit Artikel). `streng: true` am Zeitstrahl wertet nur die Zeitformen aus `zeitformen`
  (Futur-Seiten). Fehlertext mit `plusquam: true`: ein Satz im Plusquamperfekt mit „vorher“ bleibt richtig.
- **Fehlertext** (`Fehlertext`, `quelle: zeitform`): Text aus `saetze` Sätzen im Präteritum; `fehler: 1` oder `2`
  setzt so viele Sätze ins Präsens (auch der erste kann es sein), `fehler` größer als 2 alle außer dem ersten (Text
  umsetzen, Kap. 2). Der Satz im Plusquamperfekt (`plusquam: true`) hat eine eigene Meldung, wenn man ihn antippt.
- **Stammform wählen** (`generated` über `{ data: falschformen }`, Kap. 1): nur starke Verben; Ablenker aus demselben
  Verb (stehte, standte, gesteht; Reihen mit je einer falschen Form). `compare: { choice: … }`; die Reihenfolge der
  Optionen wird über `k: { oneOf: [0, 1, 2] }` gemischt (die Runtime mischt Auswahl-Optionen nicht).
- **Offene Aufgabe** (`open-task`, Sektion `selbst` auf der letzten Seite jedes Kapitels, 1 bis 5): eine Lage mit
  Adressat und abgedrucktem Material (`material`), die mehr verlangt als die Aufgaben davor (unterscheiden,
  entscheiden, was bleibt). 3 bis 4 Punkte, die den Inhalt an diesem Material nennen („‚gehte‘ heißt ‚ging‘, weil
  …“), nicht die Form; jeder mit `source`; eine Musterlösung, die genau diese Punkte erfüllt. Vorhanden:
  `stammformen` (Nachricht mit Verbfehlern), `erzaehlen` (Sportfest-Notizen zum Bericht), `gespraech-und-text`
  (Sprachnachricht zum Bericht), `vermutung` (Katze der Nachbarin), `durchhalten` (Ball auf dem Dach).
- **Pflichtfrage** je Seite: feste Frage zum typischen Fehler, jede Option mit `info`; die Art wechselt. Die richtige
  Option steht nicht immer an derselben Stelle (die Runtime mischt nicht): Stellen über die Seiten verteilen.
- Rückmeldung (`reason`) nennt, worauf das Kind achten soll (Zeitangabe, Verbform, Signalwort, Frage nach dem
  Hilfsverb, Endung zur Person), nie die Lösung (Orchestrator 2026-12-13). Gewählte Knöpfe tragen „➜“, nie „✓“.
- Die Logik der Zeitformen steht in `SatzbaukastenZeitformen.ts` (`inZeitform`, `mitZeitangabe`, `gefuege`,
  `fehlertext`, `praedikat`), Erweiterung des Satzbaukastens (K-15), dessen Kern nie geändert wird.
- `examples` der Komponenten-Blöcke: Lösung und typischer Fehler von Aufgabe 1 (`solution`, `wrong` mit Seed 1).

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
   Wörterbuch geprüft. Liegen, sitzen, stehen nie (`hilfsverb: schwankt`). Ein neues starkes Verb auch in
   `src/data/falschformen.yaml` (die Datei lässt sich aus `verben.yaml` erzeugen: Regeln im Dateikopf).
4. Übungen aus den Mustern oben.
5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt. In
   dieser App: je Kapitel zwei Seiten, je Seite zwei Übungen (Zeitstrahl- oder Verbtabelle-Komponente, sonst ein
   `generated`); eine Seite mit nur einer passenden Komponente steht zweimal drin.
6. `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- Präsens nie ohne Zeitangabe auf den Strahl legen, wenn „nach dem Jetzt“ oder „immer“ offen ist (mehrdeutig); der Merke-Kasten sagt nicht
  „die Verbform zeigt den Platz immer“ (Fachprüfung der Musterseite).
- Richtungsangaben nur „auf“ + Möbel und „in“ + Ort (ohne Wiese, See); keine Dativobjekte in Zeitsätzen (lasen sich als
  Genitivattribut); Zustandsverben ohne absurde Subjekte (keine platzenden Tiere).
- Rückmeldung nach Fehlerart (Person, starkes Verb schwach gebildet, anderes Verb), ohne das Wort „Subjekt“.
- Ein `generated`-Block mischt Auswahl-Optionen nicht: Reihenfolge selbst mischen.
- `ß` wird mit `toUpperCase` zu „SS“: in Tests nur den ersten Buchstaben groß schreiben.
- Eine Komponente setzt Eingabe und Wahl nur mit `watch(() => props.seed, …)` zurück, nie mit `watch(task, …)`, und
  `generate` liest kein `checked`: sonst löscht „Prüfen“ die Wahl (Fund aus E04, Regel im README der Konzepte).
- Fable-Prüfung (2026-12-23): Person im Nebensatz vom finiten Verb nehmen, nie vom ersten Verbwort (das Partizip
  steht davor); ein Test prüft, dass die Form im Satz selbst besteht. Ablenker aus demselben Verb, nie aus fremden
  Verben. Eine Übung, die die Wahl nach Situation lehrt, muss die Situation wechseln. Kein Signal (Konjunktion,
  Signalwort, Anzeige des Pfeils) darf allein die Lösung tragen: Gegenbeispiele mischen. „du fandest“ und „du fandst“
  gelten beide. Nach „ge“ als Vorsilbe fragen, nicht nach dem Buchstaben (gehen, geben haben keine).
- Erst das Modell, dann die Karten: Im Zeitstrahl steht der Strahl unter dem Auftrag, darunter der „dann“-Satz, der
  Satz und die Eingabe (Rückmeldung des Menschen, Regel im README der Konzepte). Beschriftungen über dem Strahl dürfen
  bei 360 px nicht über den Rand ragen.
- Nachtrag 7 (Überarbeitung 2026-12-25): Text, Tabelle, Kasten und Karte mit demselben Inhalt waren der
  Hauptmangel; eine offene Aufgabe ohne Material prüft nichts, was die Checkliste prüfen könnte.
- Prüferfunde 2026-12-25: „haben/sein“ entscheidet der ganze Satz (mit „wen oder was?“ oder „sich“: „haben“; so auch
  die Hueber-Grammatik zu transitiven und reflexiven Verben). Eine Checkliste darf keine Form verlangen, die der
  Auftrag nicht nennt („werden“, „Nachdem …“), sonst lehnt sie richtige Antworten ab. Nach der meist üblichen Zeitform
  fragen, nicht nach der „natürlichen“.
