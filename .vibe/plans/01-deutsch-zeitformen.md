---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 2
failedChecks: { checks-pass: 4 }
---

# Plan: deutsch-zeitformen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-13. Explore, Plan, Code, Commit.*

## Goal

Kinder legen Sätze auf einen Zeitstrahl (jetzt, vorher, noch früher, später, vor einem Zeitpunkt der Zukunft),
wählen für einen Platz die passende Zeitform und bilden sie: starke und schwache Verben, Präsens, Präteritum,
Perfekt, Plusquamperfekt, Futur I und II. Am Ende ordnen sie zwei Geschehen (vorher, gleichzeitig) und halten eine
Zeitform im Text durch.

## Key decisions

- Archetyp `explainer`, Format 2, `strand: deutsch/sprache`: so verlangt es der Auftrag (Issue lernapps/apps#1479, Epic #488).
- Kapitel wie im Issue (5 Kapitel, 5 Bausteine), mehrere Seiten je Baustein (Nachtrag 2 der Regeln).
- Wiederholung innerhalb der App (Kap. 1 in Kap. 2, Kap. 1–2 in Kap. 3, Kap. 3 in Kap. 5) wird keine Recap-Seite,
  sondern ein kurzer Absatz „Erinnerung“ am Kapitelanfang: structure.md erlaubt keine Recap-Seite für einen Baustein,
  den die App selbst übt (wie in E01). Recap-Seiten nur für `verb-konjugieren` (E01): am Anfang von Kap. 1 und, kompakt
  mit „werden“, von Kap. 4.
- Kein `scope`: Die App hat keine offene Aufgabe (`open-task`) und folgt keinem Material des Creators.
- Zeitstrahl (K-12) baue ich als erste App nach der Beschreibung; Satzbaukasten (K-15) kopiere ich aus
  lernapps/deutsch-wortarten (Branch `work`) mit Herkunft im Dateikopf.
- Selbsteinschätzung in jedem Kapitel: je zwei Hauptseiten mit je zwei Übungen (Komponenten oder `generated`), 20
  Aufgaben für die ganze App. Nicht abgefragt: Stammformen, Gebrauch des Präsens, Erzählen, Haben oder sein,
  Gespräch und Text, Vermutung, Zeitform durchhalten (sonst über 30 Aufgaben). Ein Lauf im Browser: jede Aufgabe
  ohne Seite verständlich, Tutor-Lauf endet bei „Zurück zum Tutor“. Fund in der Vorlage (an den Orchestrator):
  auf `/einschaetzung/` meldet Vue im Dev-Server eine Hydration-Abweichung der `useId`-Ids (Server: Anker der Übung,
  Browser: `aufgabe-aN`); auf den Inhaltsseiten nicht.

## Notes

### Strang und Bausteine (aus https://lernapps.net/apps/map/deutsch.json, geöffnet am 2026-12-13)

Strang `deutsch/sprache`, `explainerFocus: competency`. Alle 5 Bausteine Richtstufe 5-6, keiner wird bisher geübt.

| Kap. | id | Schritt | requires | öffnet |
|---|---|---|---|---|
| 1 | `starke-und-schwache-verben` | 2 | verb-konjugieren (E01) | 12 |
| 2 | `tempus-praesens-praeteritum` | 3 | starke-und-schwache-verben | 11 |
| 3 | `tempus-perfekt-plusquamperfekt` | 4 | tempus-praesens-praeteritum | 2 |
| 4 | `tempus-futur` | 2 | verb-konjugieren (E01) | 0 |
| 5 | `zeitverhaeltnisse` | 5 | tempus-perfekt-plusquamperfekt | 0 |

`tempus-futur` (Schritt 2) käme nach der Karte früher; das Issue stellt es nach Kap. 3, weil Futur II Partizip II und
Hilfsverb braucht. Erlaubt (`prerequisites-in-order` verlangt nur „vorher“). Einzige Voraussetzung von außen:
`verb-konjugieren` (E01) → Recap-Seite am Anfang von Kap. 1, kompakt noch einmal („werden“) am Anfang von Kap. 4.

### Seiten und Kapitel (Entwurf)

| Kapitel | Seite (Datei) | id | Inhalt |
|---|---|---|---|
| 1 Starke und schwache Verben | `verben/wiederholung` | recap: verb-konjugieren | Infinitiv, Personalform, Endungen (kompakt) |
| | `verben/praeteritum` | starke-und-schwache-verben | „-te“ oder neuer Vokal; sortieren |
| | `verben/partizip` | starke-und-schwache-verben | ge-…-t oder ge-…-en |
| | `verben/stammformen` | starke-und-schwache-verben | Stammformenreihe; gehen, ging, gegangen; Merkkasten bringen, denken |
| 2 Präsens und Präteritum | `jetzt-und-vorher/zeitstrahl` | tempus-praesens-praeteritum | der Strahl, Pfeil „jetzt“; Satz auf den Strahl legen |
| | `jetzt-und-vorher/konjugieren` | tempus-praesens-praeteritum | Präsens und Präteritum in allen Personen (ich sang, du sangst) |
| | `jetzt-und-vorher/gebrauch` | tempus-praesens-praeteritum | Präsens: jetzt, immer, mit Zeitangabe für später |
| | `jetzt-und-vorher/erzaehlen` | tempus-praesens-praeteritum | kurzer Text vom Präsens ins Präteritum |
| 3 Perfekt und Plusquamperfekt | `perfekt/perfekt-bilden` | tempus-perfekt-plusquamperfekt | haben/sein im Präsens + Partizip II |
| | `perfekt/haben-oder-sein` | tempus-perfekt-plusquamperfekt | Ortswechsel, Zustandsänderung, sein/bleiben/werden |
| | `perfekt/plusquamperfekt` | tempus-perfekt-plusquamperfekt | zweiter Pfeil „dann“; noch früher |
| | `perfekt/gespraech-und-text` | tempus-perfekt-plusquamperfekt | Perfekt im Gespräch, Präteritum im Text |
| 4 Futur I und II | `futur/wiederholung` | recap: verb-konjugieren | Personalformen von „werden“ |
| | `futur/futur-eins` | tempus-futur | werden + Infinitiv; rechts vom Jetzt |
| | `futur/futur-zwei` | tempus-futur | werden + Partizip II + haben/sein; „dann“ in der Zukunft |
| | `futur/vermutung` | tempus-futur | „wohl“, „sicher“; Präsens mit Zeitangabe reicht oft |
| 5 Zeitverhältnisse | `zeitverhaeltnisse/vorher-gleichzeitig` | zeitverhaeltnisse | zwei Geschehen ordnen; nachdem, als, während, bevor |
| | `zeitverhaeltnisse/zeitformen-paare` | zeitverhaeltnisse | Präteritum + Plusquamperfekt, Präsens + Perfekt |
| | `zeitverhaeltnisse/durchhalten` | zeitverhaeltnisse | Fehlertext: Geschichte rutscht ins Präsens |

### Wie die Kinder hinkommen, und welcher Fehler abgefangen wird

- `starke-und-schwache-verben`: Sie bilden „ich … gestern“ und hören, ob „-te“ kommt oder der Vokal wechselt; die
  Stammformen zeigen das Muster. Fehler: „schwimmte“, „gesingt“; „brachte“ als schwach (Merkkasten gemischt).
- `tempus-praesens-praeteritum`: Sie suchen Zeitangabe und Verbform und legen den Satz auf den Strahl. Fehler: Platz
  nur nach der Zeitangabe oder nur nach dem Verb; Präsens nur als „jetzt“ (Allgemeingültiges, Zukunft mit „morgen“);
  „du sangest“.
- `tempus-perfekt-plusquamperfekt`: Sie fragen: Bewegt sich etwas von einem Ort zum anderen, ändert sich ein Zustand?
  Fehler: „hat gegangen“; Plusquamperfekt auf den Platz „vor dem Jetzt“ statt vor den Pfeil „dann“; Perfekt und
  Präteritum nach dem Platz statt nach dem Gebrauch unterschieden.
- `tempus-futur`: Sie zählen die Teile des Prädikats und suchen den Pfeil „dann“. Fehler: Futur II auf „nach dem
  Jetzt“; „wird wohl schlafen“ als Zukunft gelesen; Futur I mit Partizip.
- `zeitverhaeltnisse`: Sie legen beide Geschehen auf den Strahl: Was vorher geschah, steht eine Stufe weiter links.
  Fehler: „Nachdem er aß, …“ (Präteritum statt Plusquamperfekt); Text springt ins Präsens.

### Umfang

- Drin: die 5 Bausteine; alle sechs Zeitformen im Indikativ Aktiv; Aussagesätze; Satzgefüge mit „nachdem“, „als“,
  „während“, „bevor“.
- Nicht drin: Personalformen und Infinitiv als eigenes Thema (E01, nur Wiederholung), Passiv, Modalverben, Konjunktiv
  (E17), Zeitform als Mittel des Erzählens im eigenen Text (E10, E11), trennbare Verben (der Satzbaukasten kann sie
  noch nicht stellen; sie stehen nur im Erklärtext, z. B. „einschlafen“), Verben mit regional schwankendem Hilfsverb
  (liegen, sitzen, stehen; nur im Erklärtext).
- Daten: die Verben aus E01 (rund 40) mit Präteritum, Partizip II, Hilfsverb und Klasse ergänzt, dazu neue Verben der
  Bewegung und der Zustandsänderung (gehen, fliegen, klettern, schwimmen, rennen, wachsen, schmelzen, verschwinden …)
  und häufige starke Verben mit ungewohntem Wechsel; Zeitangaben mit Platz auf dem Strahl. Jede Form am Wörterbuch
  geprüft (Duden, DWDS, Wiktionary).
- Sprache: nur Deutsch.

### Prüfung der Musterseite (2026-12-13)

Lernender (Klasse 5) und Fachprüfung (Deutsch). Behoben:
- Merke „Die Verbform zeigt den Platz immer“ war falsch fürs Präsens (DWDS „Präsens“). Neu: Das Präteritum zeigt allein
  „vorbei“; das Präsens kann mit Zeitangabe Späteres meinen (spätere Seite). Definitionen Präsens/Präteritum ohne
  „Merkwort“, Präsens „vor allem jetzt“; Definition Zeitangabe ergänzt; „Pfeil jetzt“ = Dreieck über dem Strahl.
- Triviale Fragen ersetzt: true-false zu einem Satz ohne Zeitangabe mit starkem Verb, multiple-choice „Welche Sätze
  ohne Zeitangabe liegen vor dem Jetzt?“, single-choice „Fehler finden“ (Gestern singt …). Platz-Aufgaben: 60 % der
  Präteritum-Sätze ohne Zeitangabe.
- Generator: Richtung nur „auf“ + Möbel, „in“ + Ort (ohne Wiese, See); keine Dativobjekte (las sich als Genitiv);
  Akkusativobjekt und Ortsangabe im Singular; „wandern“ und „backen“ aus den Bauplänen; Zustandsverben ohne absurde
  Subjekte (keine platzenden Tiere), wachsen nur Pflanzen; neu erschrecken, zerbrechen, erblühen; „im Moment“ gestrichen.
- Rückmeldung nach Fehlerart beim Tippen: falsche Person („Die Zeitform stimmt. Aber die Endung passt nicht zu …“),
  starkes Verb schwach gebildet (alle Personen, auch gemischte Verben), anderes Verb, sonst Platz; ohne „Subjekt“.
  Perfekt nicht mehr in Lösung und Meldung, wo nur Präteritum geübt ist; Hinweis „zwei Teile“ nur bei mehrteiligen Formen.
- Modus zeitform: die anderen Plätze des Kapitels bleiben gestrichelt sichtbar.
Offen gelassen: „✓“ am gewählten Platz liest ein Kind vor „Prüfen“ als „richtig“; K-12 verlangt das Häkchen (an den
Orchestrator gemeldet). Doppelte Lösung nach „Richtig!“ zeichnet die Runtime.

### Wortlisten am Wörterbuch geprüft (2026-12-14)

78 Verben, 384 Formen (praet, partizip2, hilfsverb, klasse je 78; du, er je 18) an de.wiktionary.org (Vorlage „Deutsch
Verb Übersicht“), bei rollen und zerbrechen zusätzlich dwds.de. Keine Abweichung bei Formen und Klasse. Hilfsverb:
zerbrechen (Wiktionary nur „haben“, DWDS „hat/ist“) und rollen (Wiktionary „haben“, Nebenform „sein“; DWDS „ist/hat“)
bleiben „sein“, weil die App sie nur ohne Objekt braucht (die Tasse ist zerbrochen, der Ball ist gerollt).
schwimmen bleibt „sein|haben“ (Duden laut Wiktionary: beim Vorgang beides). fliegen, fahren, laufen, schmelzen: „sein“
in der Bedeutung der App (Fortbewegung, flüssig werden). liegen, sitzen, stehen: beides, darum „schwankt“.

### Prüfung der ganzen App (2026-12-14): Lernender (Klasse 5-6) und Fachprüfung (Deutsch)

Behoben:
- Zweiteilige Formen beim Tippen: zwei Lücken (Satzklammer: „Bis Freitag ___ die Ente das Klavier ___.“); der Satz
  steht in der geübten Zeitform. Nebensatz: falsche Stellung („hatte gegessen“) bekommt eine eigene Meldung, die Seite
  „Zeitformen-Paare“ erklärt die Wortstellung im Nebensatz; Hauptsatz und Nebensatz im Glossar.
- Reihenfolge fragt jetzt nach dem Nebensatz (nachdem → vorher, bevor → nachher), wie Tabelle und Zuordnung der Seite;
  nach „als“ gilt auch das Plusquamperfekt; Meldungen zu „bevor“ und „gleichzeitig“ ohne „derselben Stufe“.
- Textsorte: Die andere Zeitform vor dem Jetzt gilt als „nicht falsch, passt aber nicht zur Textsorte“ (eigene Meldung).
- Vermutung: Futur I nur mit Verben der Dauer und „jetzt … wohl“ (Bauplan `zeit-dauer`), Futur II mit Zustandswechsel;
  Subjekt immer ein Nomen; eigene Meldung für Futur II; der Pfeil „dann“ zeigt bei Vermutungen auf nichts.
- „Der Pfeil „dann“ zeigt auf .“ behoben; Text „steht bei: Freitag“.
- Plusquamperfekt in 60 % der Sätze ohne „vorher“; die neue Zeitform des Kapitels kommt öfter dran.
- Futur-Seiten werten nur das Futur (`streng`); auf „Das Perfekt bilden“ nur Verben mit „haben“.
- Präteritum: nach s, ß, z, x, sch auch „-est“ und „-t“ (du lasest|last, du wuchsest|wuchst, Wiktionary); Regel auf der
  Seite und Meldung ergänzt. Partizip ohne zusätzliches ge-: be-, emp-, ent-, er-, ge-, miss-, ver-, zer- (gehört).
- „backen“ entfernt (passte nicht zur Definition „gemischt“); „trinken“ aus den Bauplänen (trank einen Kuchen).
- Fehlertexte als kleine Geschichte: Bauplan `zeit-erzaehlen` (Nomen im Singular mit Artikel), kein Verb doppelt;
  auf „durchhalten“ ein Satz im Plusquamperfekt mit „vorher“, der stehen bleiben muss. Meldungen ohne „Endung zur
  Person“, Nomen angetippt: „ist richtig so“.
- Seiten: „Prädikat“ ersetzt; „Stufe“ überall „Platz“; Plätze-Zählung in Plusquamperfekt und Futur II richtig; Futur I
  knüpft an das Präsens mit Zeitangabe an; „sein“ nicht mehr bei den starken Verben; Stammformen-Definition
  abgeschwächt; Richtig/Falsch zur Geschichte ohne szenisches Präsens; wörtliche Rede im Präsens erwähnt; doppelte
  Übungen ersetzt (Perfekt: Strahl; Stammformen: besondere Verben; Vermutung: feste Frage); mehrdeutige Ordnungsaufgaben
  durch „Welcher Satz ist richtig gebaut?“ ersetzt; „sitzen“ (Lösung in der Tabelle) durch „liegen“, „finden“ durch
  „lesen“; Präsens-Tabelle vor Präteritum-Tabelle; Kap. 2 „Gebrauch“ legt nur Präsens-Sätze auf den Strahl.

Offen gelassen (Gründe):
- Ablenker der `generated`-Auswahl sind Formen anderer Verben oder der Infinitiv, keine falsch gebildeten Formen
  (singte): `generated` kann keine Texte zusammensetzen. Falsch gebildete Formen übt die Verbtabelle.
- Futur II steht immer mit „bis …“ (ohne Zeitangabe wäre es eine Vermutung).
- Rückmeldung von Richtig/Falsch, Zuordnen und Ordnen zeichnet die Runtime („Lies dazu noch einmal …“).
- Plural ohne Artikel kommt vor („Hamster tanzten“); grammatisch richtig.

### Quellen (geöffnet)

- Auftrag: Issue lernapps/apps#1479, Epic #488 mit Kommentar „Gemeinsame Regeln“ (Nachträge 1–3); Konzepte K-12 und
  K-15 mit Mockups und README (lernapps/app-templates, Branch `konzepte/deutsch`, `docs/konzepte/`).
- Satzbaukasten in lernapps/deutsch-wortarten, Branch `work` (Stand 516b450): Kern, Wortlisten, Plan von E01.
- Karte: deutsch.json und die Seiten der 5 Bausteine und von `verb-konjugieren`.
- Recherche des Fachs: `.vibe/research-deutsch.md` in lernapps/apps, Zeilen 214–218 (KMK 4.5 Tempus S. 41; HE Jg 5/6;
  BY D5/D6 4.2; NW): alle 5-6.
- Noch nicht geöffnet: Amtliches Regelwerk (hier kaum betroffen, nur Schreibung der Formen), Duden-Grammatik zum
  Hilfsverb; die einzelnen Verbformen (kommt mit den Wortlisten).

### Offene Fragen an den Orchestrator (Recherche)

1. Der Kern von `baue` baut nur Präsens: `zeitform` im Bauplan wird nicht gelesen. Vorschlag: ein Modul neben dem
   Kern, `SatzbaukastenZeitformen.ts`, setzt einen gebauten `Satz` in eine andere Zeitform (finites Verb tauschen,
   Partizip oder Infinitiv als zweite Prädikatskarte an das Ende des Teilsatzes, Indizes neu zählen). Der Kern bleibt
   unverändert.
2. Nebensatz vorn („Nachdem der Kühlschrank gesungen hatte, applaudierten die Tomaten.“): Der Kern stellt den
   Nebensatz nur hinter den Hauptsatz. Vorschlag: in E03 nur Nebensatz hinten, oder Umstellung im Modul neben dem Kern.
3. K-12, offene Punkte 3 und 4: Allgemeingültiges Präsens und Vermutung im Futur.
4. Fehlertext (Kap. 5): eigene Komponente oder Modus des Zeitstrahls?

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator für den Creator, 2026-12-13: Schnitt mit 5 Kapiteln und 19 Seiten und die drei Entscheidungen einverstanden; generated-Block über verben in Kap. 1 gut. 1) SatzbaukastenZeitformen.ts ja, allgemein für spätere Apps (E17, E20). 2) Nebensatz hinten reicht. 3) K-12: optionaler sechster Platz immer als Band; Vermutung mit wohl/sicher, reason nennt das Signalwort. 4) Eigene Komponente Fehlertext, allgemein; fehlertext(...) ins Modul. Auf den Seiten Zeitform statt Tempus.

### Answers

Die Antworten stehen im Auftrag (Issue #1479), den der Orchestrator für den Creator vertritt.

- Goal: what learners do in the app, what they learn. → Issue: „Ich lege jede Zeitform auf einen Zeitstrahl: Was ist
  jetzt, was war vorher, was war noch früher, was kommt? So bilde ich die Formen und wähle die passende.“
- Learners: subject, school year, prior knowledge. → Deutsch, Richtstufe 5-6; Verben konjugieren (E01) wird vorausgesetzt.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel). → Issue: Modell „Zeitstrahl“ mit Pfeil „jetzt“ und „dann“; alle Aufgaben generiert.
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments. → Issue: schwach und
  stark verwechselt („schwimmte“); Hilfsverb haben/sein; Plusquamperfekt auf den Platz des Präteritums, Futur II auf
  den des Futur I; Futur der Vermutung als Zukunft gelesen; Präsens nur als „jetzt“; Präteritum und Perfekt nach dem
  Platz unterschieden; Text rutscht ins Präsens.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests). → ich, nach Issue und Quellen; kein eigenes Material.
- Amount: how much content in the first version; what comes later. → alle 5 Kapitel, 5 Bausteine.
- Languages: German only, or German and English. Never English only. → nur Deutsch (Regeln #488, Abschnitt 2).
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode. → fixed by the archetype.
- Terms: the creator's words for the main things in the app, used everywhere. → Fachausdrücke der KMK (Regeln #488):
  Präsens, Präteritum, Perfekt, Plusquamperfekt, Futur I, Futur II; Infinitiv, Personalform, Partizip II, Hilfsverb,
  starkes/schwaches Verb, Stammformen; „Zeitstrahl“, Pfeil „jetzt“ und „dann“, Platz. Keine Klassenstufe in Texten.
- Finding the app: what teachers and parents would search for. → offen bis zum Katalogeintrag (macht der Orchestrator).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator für den Creator, 2026-12-13: Ja. Musterseite in Kap. 2 (jetzt-und-vorher/zeitstrahl) richtig. Plan, Komponenten, Baupläne einverstanden. inZeitform soll trennbare Verben richtig bilden (eingeschlafen, schlief … ein), sobald ein Verb trennbar hat, mit Test. Zeitstrahl, SatzbaukastenZeitformen, Verbtabelle, Fehlertext melden, sobald sie stehen.

### Content method

**Bausteine der App (Code)**
- `Satzbaukasten.ts` (K-15, Kopie aus lernapps/deutsch-wortarten, Branch `work`, mit Herkunft im Dateikopf): Kern
  unverändert. Daten in `src/data/` (`nomen`, `verben`, `adjektive`, `adverbien`, `praepositionen`, `konjunktionen`,
  `bauplaene`), neu `zeitangaben.yaml` und `meldungen.yaml` (Texte und `reason`-Vorlagen).
- `SatzbaukastenZeitformen.ts` (neu, zuerst hier gebaut, allgemein für E17/E20): `inZeitform(satz, zeitform, lex,
  { zeitangabe? })` setzt einen gebauten `Satz` in eine der sechs Zeitformen (finites Verb tauschen; Partizip II oder
  Infinitiv als zweite Prädikatskarte ans Ende des Teilsatzes, im Nebensatz vor das finite Verb; Indizes neu;
  `Karte.zeit` und `merkmale.zeitform`). `verbformen(verb)` liefert Präteritum aller Personen, Partizip II, Hilfsverb,
  Klasse aus den Lexikonfeldern. `fehlertext(saetze, fehler, seed)` setzt 1–2 Sätze eines Präteritum-Textes ins
  Präsens und kennt die Stellen. Zeitangaben mit Platz und Pfeil „dann“. Test mit 1000 Seeds je Bauplan.
- `Zeitstrahl` (K-12, zuerst hier gebaut, nach der Beschreibung): Props `plaetze`, `bezug`, `modus` und Data-Props.
  Modi `platz` (Satz → Platz), `zeitform` (Platz und Satzrahmen → Zeitform wählen oder Verbform wählen/tippen),
  `reihenfolge` (zwei Geschehen → vorher/gleichzeitig/nachher). Sechster Platz `immer` als Band, nur wenn `plaetze`
  ihn nennt. Feste Tabelle Platz → Zeitformen im Logikmodul. Prüft gegen Bauplan und Tabelle; kann nicht: freie
  Sätze des Kindes.
- `Verbtabelle` (eigene Komponente): Modi `luecke` (Stammformen mit einer Lücke: Infinitiv, Präteritum, Partizip II,
  Hilfsverb; Antwort getippt), `sortieren` (Verb mit Präteritum → stark oder schwach), `konjugieren` (Präsens oder
  Präteritum in allen Personen, Lücken getippt). `reason` zeigt das Muster (schwach: „-te“, „ge-…-t“; stark: neuer
  Vokal, „ge-…-en“). Gemischte Verben (bringen, denken) nie in `sortieren`.
- `Fehlertext` (eigene Komponente, allgemein für E04/E18): ein Text aus Sätzen; das Kind tippt ein Wort an und
  schreibt die richtige Form. Was falsch ist, kommt aus der Aufgabe (`fehlertext` im Modul). Prüft: alle Stellen
  gefunden, keine richtige Stelle geändert, Form richtig.
- Warum Komponenten (`prefer-built-in-block`): Ein `generated`-Block kann keine Sätze bauen und keinen Strahl zeigen;
  Fragen-Typen kennen keinen Platz auf einem Strahl und kein Antippen im Text.

**Pflichtübung je Seite:** eine feste Frage zur Probe oder zum typischen Fehler (single-choice, multiple-choice,
true-false, matching, ordering), mit `info` je Option. In Kap. 1 zusätzlich `generated` über `{ data: verben }`
(Präteritum oder Partizip II eines Verbs tippen) als echte generierte Pflichtübung.

**Muster (exercise-patterns)**
- Erkennen/zuordnen: Zeitstrahl `platz`; Verbtabelle `sortieren`; matching Zeitform → Platz.
- Bilden: Verbtabelle `luecke`, `konjugieren`; Zeitstrahl `zeitform` (Form tippen); `generated` Stammform.
- Ordnen: Zeitstrahl `reihenfolge`; ordering der Plätze.
- Entscheiden mit Grund: feste Fragen mit `info`; Fehlertext.
- Falsche Antwort: `reason` nennt Zeitangabe, Verbform und den Platz, auf den sie zeigen; bei Hilfsverb die Frage
  „Bewegt sich etwas von einem Ort zum anderen, oder ändert sich ein Zustand?“; bei Vermutung das Signalwort.

**Baupläne (in `bauplaene.yaml`, zu denen aus E01):** `zeit-einfach` (Subjekt, Prädikat, Objekt, Zeitangabe),
`zeit-bewegung` (Verb der Bewegung oder Zustandsänderung, Hilfsverb sein), `zeit-immer` (Allgemeingültiges ohne
Zeitangabe; kuratierte Aussagen), `zeit-vermutung` (wohl/sicher), `zeit-gefuege` (Hauptsatz + nachdem/als/während/
bevor, festes Zeitverhältnis), `zeit-text` (3–5 Sätze im Präteritum für Fehlertexte). Zeitangaben: gestern, letzte
Woche, früher (vergangen); jetzt, gerade, heute (jetzt); morgen, nächste Woche, bald (zukunft); bis Freitag, bis
morgen Abend (vorzukunft, Pfeil „dann“); vorher, schon (vorvergangen, mit „dann“).

**Je Seite (Engagement):** Einstieg = erste Aufgabe vor der Erklärung; Wechsel = sehen/tun/lesen; Lohn = ein Platz
mehr auf dem Strahl (Kap. 2: 2 Plätze, Kap. 3: 3, Kap. 4: 5, Kap. 5: alle mit zwei Geschehen); Geschichte = keine
(Anker: die Sprache ist der Gegenstand).
- verben/wiederholung (recap): Selbstcheck „Kannst du konjugieren?“, Tabelle Infinitiv/Personalform, 1–2 Fragen.
- verben/praeteritum: Einstieg „Gestern ___ der Toaster (schwimmen).“; Regel -te / Vokal; Verbtabelle sortieren;
  generated Präteritum tippen; Frage „schwimmte?“.
- verben/partizip: Einstieg „Ich habe ___ (singen).“; Verbtabelle luecke Partizip; generated Partizip; matching.
- verben/stammformen: Stammformenreihen, Merkkasten gemischt (bringen, denken); Verbtabelle luecke alle Spalten;
  ordering einer Reihe; Lohn: deine Stammformentabelle.
- jetzt-und-vorher/zeitstrahl: Einstieg Satz mit „gestern“; Strahl mit Pfeil „jetzt“; Zeitstrahl platz (vergangen,
  jetzt); true-false „Die Zeitangabe allein entscheidet“.
- jetzt-und-vorher/konjugieren: Verbtabelle konjugieren (Präsens, Präteritum); single-choice „du sangst/sangest“.
- jetzt-und-vorher/gebrauch: Platz `immer` und `zukunft` mit Präsens; Zeitstrahl platz mit 4 Plätzen; matching.
- jetzt-und-vorher/erzaehlen: Text im Präsens → Zeitstrahl zeitform (Präteritum tippen); Frage zur Textsorte.
- perfekt/perfekt-bilden: Einstieg „Die Ente hat … gegossen“: zwei Teile; Zeitstrahl zeitform (Perfekt tippen);
  Prädikat farbig in zwei Teilen; ordering „hat / gegossen“.
- perfekt/haben-oder-sein: Frage „Bewegt sich etwas …?“; Zeitstrahl zeitform mit Wahl haben/sein; multiple-choice.
- perfekt/plusquamperfekt: Pfeil „dann“ erscheint; Zeitstrahl platz (vorvergangen, vergangen, jetzt); bilden.
- perfekt/gespraech-und-text: Perfekt im Gespräch, Präteritum im Text; Zeitstrahl zeitform mit Textsorte;
  single-choice; Lohn: drei Plätze links vom Jetzt verstanden.
- futur/wiederholung (recap): „werden“ in allen Personen, Selbstcheck.
- futur/futur-eins: rechts vom Jetzt; Zeitstrahl platz/zeitform (Futur I tippen); Frage „Präsens mit morgen?“.
- futur/futur-zwei: Pfeil „dann“ in der Zukunft; Zeitstrahl platz (zukunft, vorzukunft); bilden.
- futur/vermutung: Signalwort „wohl“; Zeitstrahl platz (jetzt oder Zukunft?); true-false; Lohn: der volle Strahl.
- zeitverhaeltnisse/vorher-gleichzeitig: Zeitstrahl reihenfolge; matching Konjunktion → Zeitverhältnis.
- zeitverhaeltnisse/zeitformen-paare: Zeitstrahl zeitform im Satzgefüge (Plusquamperfekt nach „nachdem“);
  single-choice „Nachdem er aß“.
- zeitverhaeltnisse/durchhalten: Fehlertext; Frage; Rückblick auf alle Plätze.

**Voraussetzungen außerhalb der App:** nur `verb-konjugieren` (E01) → Recap-Seiten verben/wiederholung und
futur/wiederholung. Erinnerungsabsatz am Anfang von Kap. 2, 3, 5.

**Später ergänzen:** neuer Bauplan in `bauplaene.yaml` und in die Liste des Tests; neues Verb mit allen Feldern
(`praet`, `partizip2`, `hilfsverb`, `klasse`) in `verben.yaml`, am Wörterbuch geprüft.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Satzbaukasten aus deutsch-wortarten kopieren (Herkunft im Kopf), Verben um praet, partizip2, hilfsverb, klasse ergänzen, Zeitangaben anlegen; SatzbaukastenZeitformen.ts mit inZeitform und Test mit 1000 Seeds; Größe gzip messen
- [x] Zeitstrahl (K-12) mit Logikmodul und Test: Modus platz, Plätze und Pfeile, Tabelle Platz → Zeitformen
- [x] Musterseite jetzt-und-vorher/zeitstrahl: Text, Strahl mit Pfeil jetzt, Zeitstrahl platz, feste Frage; als Lernender prüfen
<!-- tasks: pattern (3 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator für den Creator, 2026-12-13: Fachlich und didaktisch gut, die übrigen Seiten dürfen dem Muster folgen; Aussehen und Ton prüft der Mensch bei der Freigabe. Häkchen: ➜ oder Rahmen, nie ✓. reason sagt, worauf das Kind achten soll, nicht den richtigen Platz. Tutor-Tabelle optional. Als Nächstes Fehlertext (Kap. 5) bauen und den Commit melden.
- [x] Kapitel 1: Verbtabelle (luecke, sortieren), generated über verben; Seiten verben/wiederholung, praeteritum, partizip, stammformen
- [x] Kapitel 2 fertig: Verbtabelle konjugieren, Platz immer, Zeitstrahl zeitform; Seiten konjugieren, gebrauch, erzaehlen
- [x] Kapitel 3: Perfekt und Plusquamperfekt in inZeitform, Pfeil dann; Seiten perfekt-bilden, haben-oder-sein, plusquamperfekt, gespraech-und-text
- [x] Kapitel 4: Futur I und II, Vermutung; Seiten futur/wiederholung, futur-eins, futur-zwei, vermutung
- [x] Kapitel 5: Zeitstrahl reihenfolge, Bauplan zeit-gefuege, Fehlertext mit fehlertext(); Seiten vorher-gleichzeitig, zeitformen-paare, durchhalten
- [x] Jede Verbform und jedes Hilfsverb der Wortlisten an Duden, DWDS oder Wiktionary prüfen; Zahl unter Notes
- [x] Zwei Prüfer starten (Kind der Klasse 5-6, fachlich Deutsch mit Regelwerk), Funde beheben und unter Notes festhalten
<!-- tasks: pages (7 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Freigabe des Menschen (über den Orchestrator): Deine App darf online gehen.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Checkpoints Recherche, Plan, Musterseite und Veröffentlichen bestanden; online seit main 8baad3a (Squash-Merge
durch den Orchestrator, weil die Berechtigungsprüfung dieser Session den Merge ablehnte). Katalogeintrag legt der
Orchestrator an.

### Creator turns after the plan

Der Creator schrieb einmal „Weiter“. Über den Orchestrator kamen nach dem Plan: Freigabe der Musterseite (mit „➜“ statt
„✓“ und Rückmeldung ohne Lösung), Übernahme der E01-Fixes, Fix aus E04 (Zurücksetzen nur bei neuer Aufgabennummer),
„erst das Modell, dann die Karten“, Freigabe zum Veröffentlichen.

### Where I had to guess

- Auswahl der Selbsteinschätzung: je Kapitel zwei Hauptseiten, sieben Seiten nicht abgefragt (Begrenzung auf 20
  Aufgaben).
- Hilfsverb von zerbrechen und rollen als „sein“ (Wörterbücher uneinig, App nutzt sie ohne Objekt).
- Anteile im Generator (neue Zeitform 40 %, vorvergangen ohne „vorher“ 60 %, „nachdem“ 50 %).
- Pages-Einstellung nicht über die API prüfbar (Pfad gesperrt); die Vorschau und die Live-Adresse laufen.
