// Fehlertext: die Logik. Zuerst gebaut in lernapps/deutsch-zeitformen (src/components/Fehlertext.ts), E03
// Zeitformen. Kopien nennen diese Herkunft. Allgemein gebaut für E04 Satzzeichen und E18 Schwierige Fälle:
// Ein Text aus Wörtern; einige Stellen sind falsch. Das Kind tippt ein Wort an und schreibt die richtige Form.
// Welche Stellen falsch sind und was dort richtig ist, legt die Aufgabe fest (`stellen`), nie die Komponente.
// Woher die Aufgabe kommt, sagt die Prop `quelle`: E03 hat `zeitform` (ein Text im Präteritum, ein oder zwei Sätze
// rutschen ins Präsens). Wer kopiert, ergänzt eine eigene Quelle in `erzeuge`; check, reason und Anzeige bleiben.

import { baue, type Lexikon, type Satz, type Zeitform, zufall } from "./Satzbaukasten.ts";
import { fehlertext, mitZeitangabe, type Zeitangabe } from "./SatzbaukastenZeitformen.ts";
import { type Daten, text } from "./Wortarten.ts";
import { lexZeit } from "./Zeitstrahl.ts";

export interface Props extends Daten {
  /** Woher der Text kommt: zeitform (E03). */
  quelle: string;
  /** Quelle zeitform: die Zeitform des Textes und die, in die Sätze rutschen. */
  richtig?: string | undefined;
  falsch?: string | undefined;
  /** Wie viele Sätze der Text hat (3 bis 5) und wie viele Stellen falsch sind (höchstens). */
  saetze?: number | undefined;
  fehler?: number | undefined;
  /** Quelle zeitform: ein Satz (nie der erste, nie eine Fehlerstelle) steht im Plusquamperfekt mit „vorher“. */
  plusquam?: boolean | undefined;
  /** Zeitangaben mit Platz (src/data/zeitangaben.yaml), für den ersten Satz. */
  zeitangaben: Zeitangabe[];
}
/** Ein Wort des Textes mit dem Zeichen dahinter; `satz` zählt ab 1. */
export type Wort = { text: string; zeichen: string; satz: number; antippbar: boolean };
/** Eine falsche Stelle: das Wort, die richtigen Formen, die Angaben für die Meldung. */
export type Stelle = { wort: number; richtig: string[]; satz: number; grund: Record<string, string> };
export interface Task {
  auftrag: string;
  woerter: Wort[];
  stellen: Stelle[];
  /** Sätze (ab 1), die mit Absicht in einer anderen Zeitform stehen (z. B. Plusquamperfekt mit „vorher“). */
  feste?: number[];
  /** Platzhalter für die Meldungen, die für den ganzen Text gelten (z. B. {zeitform}). */
  werte: Record<string, string>;
}
/** Die Antwort: die angetippten Wörter mit der geschriebenen Form. */
export type Answer = { wort: number; text: string }[];

const norm = (s: string) => s.trim().replace(/\s+/g, " ");

// ---------- Erzeugen ----------
function ausSaetzen(saetze: Satz[]): Wort[] {
  const r: Wort[] = [];
  saetze.forEach((s, si) => {
    const nach = new Map(s.luecken.map((l) => [l.nach, l.muss]));
    for (const w of s.woerter) r.push({ text: w.text, zeichen: nach.get(w.i) ?? "", satz: si + 1, antippbar: true });
  });
  return r;
}

const ANSCHLUSS: Zeitangabe[] = [
  { id: "dann", text: "dann", woerter: ["adverb"], platz: "vergangen" },
  { id: "danach", text: "danach", woerter: ["adverb"], platz: "vergangen" },
  { id: "spaeter", text: "später", woerter: ["adverb"], platz: "vergangen" },
];

function zeitformText(seed: number, d: Props): Task {
  const z = zufall(Math.imul(seed, 2654435761) ^ 4243);
  const lex: Lexikon = lexZeit(d);
  const anzahl = Math.max(3, Math.min(5, d.saetze ?? 4));
  const saetze: Satz[] = [];
  const benutzt = new Set<string>();
  const verbId = (s: Satz) => s.woerter[s.teilsaetze[0]?.finit ?? 0]?.lex ?? "";
  const vorherIdx = d.plusquam ? 1 + z.ganz(anzahl - 1) : -1;
  const vorher = d.zeitangaben.find((a) => a.id === "vorher");
  for (let i = 0; i < anzahl; i++) {
    const id = z.wahl(d.plaene);
    const plan = d.bauplaene.find((p) => p.id === id);
    if (!plan) throw new Error(`Bauplan ${id} fehlt in den Daten`);
    // kein Verb zweimal im selben Text
    let s = baue(plan, seed * 17 + i * 7919 + 3, lex, d.bauplaene);
    for (let versuch = 1; versuch < 12 && benutzt.has(verbId(s)); versuch++)
      s = baue(plan, seed * 17 + i * 7919 + 3 + versuch * 104729, lex, d.bauplaene);
    benutzt.add(verbId(s));
    if (i === 0) {
      const angaben = d.zeitangaben.filter((a) => a.platz === "vergangen" && !a.signal);
      if (angaben.length > 0) s = mitZeitangabe(s, z.wahl(angaben));
    } else if (i === vorherIdx && vorher) s = mitZeitangabe(s, vorher);
    else if (z.zahl() < 0.6) s = mitZeitangabe(s, z.wahl(ANSCHLUSS));
    saetze.push(s);
  }
  const richtig = (d.richtig ?? "praeteritum") as Zeitform;
  const falsch = (d.falsch ?? "praesens") as Zeitform;
  // fehler 1 oder 2: so viele Stellen höchstens (zufällig); mehr: alle Sätze außer dem ersten (Text umsetzen).
  const umsetzen = (d.fehler ?? 2) > 2;
  const fest: Record<number, Zeitform> = vorherIdx > 0 ? { [vorherIdx]: "plusquamperfekt" } : {};
  const fehlerZahl = umsetzen
    ? anzahl - 1 - Object.keys(fest).length
    : 1 + z.ganz(Math.max(1, Math.min(2, d.fehler ?? 2)));
  // Beim Fehler-Suchen darf auch der erste Satz falsch sein, sonst lernt man: „der erste stimmt immer“.
  const r = fehlertext(saetze, { richtig, falsch, anzahl: fehlerZahl, seed, fest, ersterDarf: !umsetzen }, lex);
  const woerter = ausSaetzen(r.saetze);
  // Index des ersten Wortes jedes Satzes
  const start: number[] = [];
  let n = 0;
  for (const s of r.saetze) {
    start.push(n);
    n += s.woerter.length;
  }
  const stellen: Stelle[] = r.fehler.map((f) => {
    const s = r.saetze[f.satz] as Satz;
    const w = s.woerter[f.woerter[0] ?? 0];
    const verb = lex.verben.find((v) => v.id === (w?.extra?.["verb"] ?? w?.lex));
    return {
      wort: (start[f.satz] ?? 0) + (f.woerter[0] ?? 0),
      richtig: f.richtig,
      satz: f.satz + 1,
      grund: { verb: verb?.inf ?? "", falsch: text(d, `zeitform.${falsch}`) },
    };
  });
  return {
    auftrag: text(d, umsetzen ? "fehlertext.auftrag.umsetzen" : "fehlertext.auftrag.zeitform", {
      zeitform: text(d, `zeitform.${richtig}`),
    }),
    woerter,
    stellen,
    feste: Object.keys(fest).map((i) => Number(i) + 1),
    werte: { zeitform: text(d, `zeitform.${richtig}`) },
  };
}

export function generate(seed: number, d: Props): Task {
  if (d.quelle === "zeitform") return zeitformText(seed, d);
  throw new Error(`Fehlertext: unbekannte Quelle ${d.quelle}`);
}

// ---------- Prüfen ----------
export function check(task: Task, answer: Answer | undefined): boolean {
  if (!answer || answer.length !== task.stellen.length) return false;
  return task.stellen.every((s) => {
    const a = answer.find((x) => x.wort === s.wort);
    return !!a && s.richtig.some((r) => norm(r).toLowerCase() === norm(a.text).toLowerCase());
  });
}
export function solution(task: Task): Answer {
  return task.stellen.map((s) => ({ wort: s.wort, text: s.richtig[0] ?? "" }));
}
/** Typische falsche Antwort: die falsche Stelle gefunden, aber die Form unverändert gelassen. */
export function wrong(task: Task): Answer {
  return task.stellen.map((s) => ({ wort: s.wort, text: task.woerter[s.wort]?.text ?? "" }));
}

/** Die Meldung: zuerst ein zu Unrecht angetipptes Wort, dann eine falsche Form, dann eine fehlende Stelle. */
export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!answer || answer.length === 0) return unanswered(props);
  if (check(task, answer)) return undefined;
  for (const a of answer) {
    if (!task.stellen.some((s) => s.wort === a.wort)) {
      const w = task.woerter[a.wort];
      const id = task.feste?.includes(w?.satz ?? 0) ? "fehlertext.richtig.fest" : "fehlertext.richtig";
      return text(props, id, { ...task.werte, satz: String(w?.satz ?? ""), wort: w?.text ?? "" });
    }
  }
  for (const s of task.stellen) {
    const a = answer.find((x) => x.wort === s.wort);
    if (!a) continue;
    if (!norm(a.text))
      return text(props, "fehlertext.leer", {
        ...task.werte,
        ...s.grund,
        satz: String(s.satz),
        wort: task.woerter[s.wort]?.text ?? "",
      });
    if (!s.richtig.some((r) => norm(r).toLowerCase() === norm(a.text).toLowerCase()))
      return text(props, "fehlertext.form", {
        ...task.werte,
        ...s.grund,
        satz: String(s.satz),
        wort: task.woerter[s.wort]?.text ?? "",
        antwort: norm(a.text),
      });
  }
  const fehlen = task.stellen.filter((s) => !answer.some((a) => a.wort === s.wort)).length;
  return text(props, fehlen === 1 ? "fehlertext.fehlt.eine" : "fehlertext.fehlt", {
    ...task.werte,
    anzahl: String(fehlen),
  });
}
export function unanswered(props: Props, _lang?: string): string {
  return text(props, "fehlertext.keine");
}

// ---------- Für Leser ohne Bild und den Tutor ----------
export function textVon(task: Task, markiere: number[] = []): string {
  return task.woerter.map((w, i) => (markiere.includes(i) ? `**${w.text}**` : w.text) + w.zeichen).join(" ");
}
export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  return {
    task: `${task.auftrag}\n\n${textVon(task)}`,
    solution: task.stellen
      .map((s) =>
        text(props, "fehlertext.loesung", {
          satz: String(s.satz),
          wort: task.woerter[s.wort]?.text ?? "",
          richtig: s.richtig.join(" oder "),
        }),
      )
      .join("\n\n"),
  };
}
export const about = {
  task: "Ein kurzer Text aus Sätzen. Ein oder zwei Wörter passen nicht, zum Beispiel ein Verb im Präsens in einer Geschichte im Präteritum. Das Kind tippt die Wörter an, die nicht passen, schreibt zu jedem die richtige Form und drückt „Prüfen“.",
  answer: "Die angetippten Wörter, zu jedem eine geschriebene Form.",
  correct:
    "Richtig, wenn genau die falschen Stellen angetippt sind und jede Form stimmt (Groß- und Kleinschreibung zählt nicht).",
  mistakes: [
    "Die falsche Stelle gefunden, aber die Form nicht geändert.",
    "Ein richtiges Wort angetippt, das zur Zeitform des Textes passt.",
    "Eine Stelle übersehen.",
  ],
};
