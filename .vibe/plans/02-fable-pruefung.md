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
failedChecks: { checks-pass: 3 }
---

# Increment: fable-pruefung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Die veröffentlichte App wird ein letztes Mal geprüft: Ein Fable-Prüfer beantwortet die vier Prüffragen aus Nachtrag 4
der Epic-Regeln (#488). Ich behebe seine Funde an der App; Funde an Vorlage, Werkzeug oder Karte melde ich dem
Orchestrator.

## Key decisions

- Branch `work` statt `increment/02-fable-pruefung`: so verlangt es der Auftrag des Orchestrators.
- `main` (Tooling-Update 0.26.7, app-templates 0.45.5) per Merge in `work` geholt. Konflikte: Tooling-Dateien und
  Skill-Symlinks von `main`, Plan 01 mit der Retrospektive von `work`.
- Recherche- und Plan-Checkpoint: Der Auftrag des Orchestrators ist Recherche und Plan zugleich (Prüfer, vier Fragen,
  Funde beheben, PR, melden). Neue Inhalte kommen nicht dazu, die Inhaltsmethode der ersten Version gilt. Der einzige
  Halt ist die Meldung mit dem PR; dort wartet die Arbeit auf Freigabe. (guess)
- `scope` ab jetzt in `app.yaml` und auf jeder Seite: nötig für die offenen Aufgaben (der Tutor beurteilt sie nach dem
  scope).
- Kartenänderung #1597 (`tempus-futur` baut auf `tempus-perfekt-plusquamperfekt` auf): Kapitel „Perfekt“ steht schon vor
  „Futur“, `lernapps check` besteht. Keine Änderung nötig.

## Notes

- Neu in der Vorlage seit der ersten Version (README explainer): `useId()` je Komponente eigen (betrifft vermutlich den
  gemeldeten Hydration-Fund auf `/einschaetzung/`; geprüft: mit 0.45.5 meldet der Dev-Server dort weiter
  „Hydration attribute mismatch“, Server `<übung>--0-form`, Client `aufgabe-a<n>-0-form`; der Produktions-Build
  schweigt. Fund an der Vorlage, bleibt gemeldet), Ereignis `reset` für Komponenten mit eigenem „Zurücksetzen“,
  Baustein „Annotated text“. Für diese Prüfung zählt nur der erste Punkt; ich prüfe ihn im Browser.
- Fable-Bericht: 20 Funde an der App (A1–A20), 3 an Vorlage und Werkzeug (B1–B3); alle A behoben bis auf die im
  Vorschau-PR #7 unter „Was offen bleibt“ genannten Teile. Danach Lernenden- und Fachprüfung der geänderten Seiten,
  Funde behoben.
- Keine neuen Kompetenzen. Umfang: Funde des Fable-Prüfers an den 19 Seiten, den Komponenten und den Daten.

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
- [x] (skipped: Keine neuen Inhalte; der Auftrag des Orchestrators (vom Creator gewünscht) legt Umfang und Prüffragen fest) Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] (skipped: Keine neuen Kompetenzen, keine Recherche nötig) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] (skipped: Didaktischer Ansatz der ersten Version gilt; Änderungen folgen aus den Funden) Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: Keine neue Inhaltsart) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator, vom Creator gewünscht: Fable-Prüfung der veröffentlichten App, Funde auf work beheben, Vorschau-PR nach main mit Funden, Korrekturen und Offenem, nicht mergen, dann melden und warten.

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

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
- [x] (skipped: Keine neue Komponente; Änderungen an bestehenden Komponenten stehen unter Content method) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] (skipped: Der Orchestrator hat Umfang und Ablauf vorgegeben; Rückfragen nicht nötig) Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator, vom Creator gewünscht: Funde der Fable-Prüfung auf work beheben; Funde an Vorlage, Werkzeug oder Karte melden; Vorschau-PR, nicht mergen.

### Content method

- Muster des Leitfadens bleiben: Zeitstrahl (platz, zeitform, reihenfolge), Verbtabelle, Fehlertext, generated mit
  gemischter Reihenfolge, Pflichtfrage zum typischen Fehler.
- Neu im Zeitstrahl, Modus `reihenfolge`: ein gutes Drittel der Aufgaben sind zwei Sätze ohne Konjunktion, einer im
  Plusquamperfekt; „als“ kommt auch mit Plusquamperfekt. Das Kind muss die Zeitform lesen, nicht nur die Konjunktion.
- Neu in der Verbtabelle: Prop `ohne` (Verben, die ohne Satz zwei Formen haben). Neue Daten `falschformen.yaml`:
  typische falsche Formen starker Verben als Ablenker für `generated`.
- Neu: `open-task` am Ende der Kapitel 2 bis 5 (eigener Text mit Checkliste und Musterlösung); dafür `scope` auf
  jeder Seite und in `app.yaml`.
- Vorwissen: unverändert wie in Plan 01.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch work laut Auftrag des Orchestrators; Plan dort committet) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Update kam mit dem Merge von main (tooling 0.26.7, app-templates 0.45.5); check ohne Fund) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Slice 1 Komponenten (A1, A7, A8, A9, A10, A13, A14, A18, A20): Fehler in Zeitstrahl, Verbtabelle, Fehlertext, Satzbaukasten-Erweiterung und Daten beheben, mit Tests. Ich selbst; parallel schreibt ein Sub-Agent nur die scope-Felder (Slice 4a).
- [x] Slice 2 Auswahlfragen (A2, A5, A6, A17, A19, A20): Positionen der richtigen Optionen verteilen, Ablenker aus demselben Verb, Zuordnungen und Texte korrigieren. Ich selbst, nach Slice 1.
- [x] Slice 3 Übungen schärfen (A4, A11, A12, A15, A16): Perfekt oder Präteritum als Entscheidung, Futur-I-Auftrag, Gebrauch der Zukunft, fehlende Erklärungen. Ich selbst.
- [x] Slice 4 Offene Aufgaben (A3): scope in app.yaml und auf jeder Seite (4a, Sub-Agent), je Kapitel 2 bis 5 am Ende eine open-task mit Punkten und Musterlösung (ich).
<!-- tasks: slices (4 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator: Weiter mit der Fable-Prüfung, mach dort weiter, wo du warst, und melde dich am Ende wie im Auftrag beschrieben.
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
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [ ] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [ ] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, content guide, messages or answers, and your choice. "None" if none. -->
