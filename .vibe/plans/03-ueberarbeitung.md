---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-25. Explore, Plan, Code, Commit.*

## Goal

Jede Seite sagt, wozu sie da ist, erklärt einen Fund einmal und übt Begründen; jedes Kapitel endet mit einer offenen Aufgabe an echtem Material (Nachtrag 7).

## Key decisions

- Branch `ueberarbeitung` statt `increment/03-…` (Auftrag des Orchestrators).
- 17 Seiten mit Stoff umbauen, 2 Wiederholungen nur im ersten Absatz; Komponenten, Daten, Ids der Komponenten und geprüfte Formen bleiben.
- Eine `regel`-Sektion je Seite, ein Merksatz im Text; `merke`-Kästen und doppelnde Tabellen fallen weg; Definitionskarten nur für neue Fachwörter.
- Reine Etiketten-Aufgaben und Wahr-falsch-Fragen werden zu Fragen mit Begründung (drei Angebote) oder Anwendung an Sätzen.
- Kapitel 1 bekommt erstmals eine offene Aufgabe (Nachtrag 5).
- Kein `lernapps update`: Tooling 0.27.1 und Templates 0.45.6 sind die neuesten (npm, geprüft).

## Notes

Keine neuen Bausteine, keine neuen Quellen: Grammatik wie bisher (Leitfaden). Befunde im Bestand: Einstiege beginnen mit „Erinnerung“/„Auf dieser Seite lernst du“; Text, Tabelle, Kasten und Karten sagen oft dasselbe; Beispiele in Erklärungen sind absurd (Nachtrag 6 erlaubt das nur in generierten Übungen); offene Aufgaben sind freie Schreibaufträge ohne Material, die Checklisten nennen die Form; „tanzen“ als falsche Option bei „Perfekt mit sein“ ist anfechtbar (mit Ortswechsel „ist getanzt“) und wird ersetzt.
`scope` bleibt Pflicht (`open-task`).

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator für den Creator: Ja für Recherche und Plan. Die fünf offenen Aufgaben sind konkret und steigen. Bei Aufgabe 4 Vermutung über jetzt (Futur I) von Vermutung über Vergangenes (Futur II) unterscheiden, je ein Beispiel aus dem Material. Weiter bis Fertig ohne Zwischenstopp.

### Answers

- Auftrag (Orchestrator, für den Creator): „Überarbeite ‚Zeitformen‘ … nach Nachtrag 7 der gemeinsamen Regeln.“ Stehendes Ja des Creators: darf live gehen, wenn schlüssig; den Merge macht der Orchestrator.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente oder Übungsart) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator für den Creator: Ja für Recherche und Plan. Die fünf offenen Aufgaben sind konkret und steigen. Bei Aufgabe 4 Vermutung über jetzt (Futur I) von Vermutung über Vergangenes (Futur II) unterscheiden, je ein Beispiel aus dem Material. Weiter bis Fertig ohne Zwischenstopp.

### Content method

- Jede Seite: Text (Anschluss, Wozu), `einstieg` (Fund an ausgedachtem Zettel oder Nachricht, erste Aufgabe), `regel` (Fließtext, ein Merksatz), `uebung` (Komponenten wie bisher, Fragen mit Begründung).
- Offene Aufgabe am Kapitelende (`open-task`): Lage, Adressat, abgedrucktes Material; Checkliste mit Inhalt; Musterlösung.
- Keine neue Komponente, keine Abbildung, kein neues Muster.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Tooling 0.27.1 und Templates 0.45.6 sind die neuesten) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Kapitel verben: 3 Seiten, Wiederholung, offene Aufgabe (selbst)
- [x] Kapitel jetzt-und-vorher: 4 Seiten, offene Aufgabe (selbst)
- [x] Kapitel perfekt: 4 Seiten, offene Aufgabe (selbst)
- [x] Kapitel futur: 3 Seiten, Wiederholung, offene Aufgabe (selbst)
- [x] Kapitel zeitverhaeltnisse: 3 Seiten, offene Aufgabe (selbst)
<!-- tasks: slices (5 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator für den Creator: Wenn sie Nachtrag 7 folgen, bekommst du ein Ja, und du baust danach ohne weiteren Zwischenstopp bis Fertig.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] (skipped: Selbsteinschätzung nutzt nur die unveränderten Komponenten-Aufgaben) Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: guck Dir die PRs an und merge, wenn es für Dich schlüssig ist
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag unverändert (Schuljahre, Zusammenfassung)) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Plan kommt mit dem Folge-PR nach main; nie selbst auf main pushen) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Alle vier. Recherche und Plan bestätigt, PR #8 gemergt und veröffentlicht (Adresse geprüft). Lern-, Fach- und Fable-Prüfung, danach Nachprüfung der geänderten Seiten. Folge-PR: drei Bewertungsfehler in den Komponenten behoben, mit Tests.

### Creator turns after the plan

0 (Checkpoints beantwortet der Orchestrator: ein Ja, ein Hinweis zu Checkpoints, ein Folgeauftrag).

### Where I had to guess

Komponentenfunde zuerst nur gemeldet (Auftrag), drei davon im Folge-PR behoben (neuer Auftrag). Formen mit „du“ an den DWDS-Konjugationstabellen geprüft (Duden-Seiten zum Teil nicht lesbar). Gelöst durch „Da …“ (vor dem Jetzt neben dem „dann“-Satz), „Gestern wird … wohl“ (Vermutung im Futur II) und den Pfeil „dann“ auf der Grenze zweier Kästen (guess). Branch `ueberarbeitung` statt `increment/…` (Auftrag). Kein Musterseiten-Zwischenstopp (Orchestrator).
