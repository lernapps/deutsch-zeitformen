// Verbtabelle: die Logik. Eigene Komponente von E03 Zeitformen (lernapps/deutsch-zeitformen,
// src/components/Verbtabelle.ts), kein gemeinsames Konzept. Zeigt die Stammformen eines Verbs (Infinitiv,
// Präteritum, Partizip II, Hilfsverb) oder seine Formen in allen Personen, mit Lücken.
// Modus `luecke`: eine Stammform fehlt, das Kind schreibt sie. Modus `sortieren`: Infinitiv und Präteritum stehen da,
// das Kind wählt stark oder schwach. Modus `konjugieren`: eine Zeitform in allen Personen, drei Formen fehlen.
// Die Formen kommen aus den Wortlisten (src/data/verben.yaml) und SatzbaukastenZeitformen.ts.

import {
  type Numerus,
  type Person,
  praesens,
  type VerbEintrag,
  varianten,
  type Zeitform,
  zufall,
} from "./Satzbaukasten.ts";
import { hilfsverbe, duPraeteritumOffen, praeteritum } from "./SatzbaukastenZeitformen.ts";
import { mische, type Text, text } from "./Wortarten.ts";

export interface Props {
  /** Die Verben der Wortliste (src/data/verben.yaml). */
  verben: VerbEintrag[];
  /** Die Texte für Kinder (src/data/meldungen.yaml). */
  texte: Text[];
  /** luecke, sortieren oder konjugieren. */
  modus: string;
  /** Die Spalten der Stammformen: inf, praet, partizip2, hilfsverb. */
  spalten?: string[] | undefined;
  /** Welche Spalten eine Lücke haben dürfen. */
  luecken?: string[] | undefined;
  /** Welche Verben vorkommen: stark, schwach, gemischt. */
  klassen?: string[] | undefined;
  /** Nur diese Verben (ids); ohne: alle passenden. */
  auswahl?: string[] | undefined;
  /** Diese Verben (ids) nie fragen, z. B. Verben, die ohne Satz zwei Formen haben (erschrecken: erschrak, erschreckte). */
  ohne?: string[] | undefined;
  /** Modus konjugieren: die Zeitformen als Spalten; die letzte hat die Lücken. */
  zeitformen?: string[] | undefined;
}
export type Zelle = { text: string; luecke: boolean };
export interface Task {
  modus: string;
  auftrag: string;
  verb: string;
  klasse: string;
  kopf: string[];
  zeilen: { name: string; zellen: Zelle[] }[];
  /** Je Lücke die richtigen Formen (Varianten), in der Reihenfolge der Tabelle. */
  richtig: string[][];
  /** Je Lücke, was gefragt ist: Spalte (praet, partizip2 …) oder Person (praeteritum.2.sg …). */
  gefragt: string[];
  /** Modus sortieren: die Wahl. */
  optionen: { id: string; text: string }[];
}
/** Die Antwort: je Lücke die geschriebene Form; im Modus sortieren die gewählte Klasse. */
export type Answer = string[];

const PERSONEN: [Person, Numerus][] = [
  [1, "sg"],
  [2, "sg"],
  [3, "sg"],
  [1, "pl"],
  [2, "pl"],
  [3, "pl"],
];
const norm = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase();
const ER: Record<string, string> = { haben: "hat", sein: "ist" };

/** Die Form einer Spalte. Hilfsverb als „hat“ oder „ist“ (beide, wenn beide gehen). */
function stammform(v: VerbEintrag, spalte: string): string[] {
  if (spalte === "inf") return [v.inf];
  if (spalte === "praet") return varianten(v.praet ?? "");
  if (spalte === "partizip2") return varianten(v.partizip2 ?? "");
  return hilfsverbe(v).map((h) => ER[h] ?? h);
}

function verbenFuer(d: Props, spalten: string[]): VerbEintrag[] {
  const klassen = d.klassen ?? ["stark", "schwach"];
  return d.verben.filter(
    (v) =>
      !!v.praet &&
      !!v.partizip2 &&
      klassen.includes(v.klasse ?? "") &&
      (!d.auswahl || d.auswahl.includes(v.id)) &&
      !(d.ohne ?? []).includes(v.id) &&
      !v.trennbar &&
      (!spalten.includes("hilfsverb") || hilfsverbe(v).length === 1),
  );
}

export function generate(seed: number, d: Props): Task {
  const z = zufall(Math.imul(seed, 2654435761) ^ 7321);
  const spalten = d.spalten ?? ["inf", "praet", "partizip2"];
  const kandidaten = verbenFuer(d, spalten);
  if (kandidaten.length === 0) throw new Error("Verbtabelle: kein Verb passt");
  const v = z.wahl(kandidaten);
  const kopf = spalten.map((s) => text(d, `spalte.${s}`));
  if (d.modus === "sortieren") {
    return {
      modus: "sortieren",
      auftrag: text(d, "verbtabelle.auftrag.sortieren"),
      verb: v.inf,
      klasse: v.klasse ?? "",
      kopf: [text(d, "spalte.inf"), text(d, "spalte.praet")],
      zeilen: [
        {
          name: "",
          zellen: [
            { text: v.inf, luecke: false },
            { text: haupt1(v.praet), luecke: false },
          ],
        },
      ],
      richtig: [[v.klasse ?? ""]],
      gefragt: ["klasse"],
      optionen: ["stark", "schwach"].map((id) => ({ id, text: text(d, `klasse.${id}`) })),
    };
  }
  if (d.modus === "konjugieren") {
    const zfs = (d.zeitformen ?? ["praesens", "praeteritum"]) as Zeitform[];
    const frage = zfs[zfs.length - 1] ?? "praeteritum";
    // Index 1 ist „du“.
    const luecken = mische([0, 1, 2, 3, 4, 5], seed)
      .filter((i) => !(i === 1 && frage === "praeteritum" && duPraeteritumOffen(v)))
      .slice(0, 3)
      .sort((a, b) => a - b);
    const richtig: string[][] = [];
    const gefragt: string[] = [];
    const zeilen = PERSONEN.map(([p, n], i) => {
      const zellen = zfs.map((zf) => {
        const formen = varianten(zf === "praesens" ? praesens(v, p, n) : praeteritum(v, p, n));
        const luecke = zf === frage && luecken.includes(i);
        if (luecke) {
          richtig.push(formen);
          gefragt.push(`${zf}.${p}.${n}`);
        }
        return { text: luecke ? "" : (formen[0] ?? ""), luecke };
      });
      return { name: text(d, `person.${p}.${n}`), zellen };
    });
    return {
      modus: "konjugieren",
      auftrag: text(d, "verbtabelle.auftrag.konjugieren", { verb: v.inf, zeitform: text(d, `zeitform.${frage}`) }),
      verb: v.inf,
      klasse: v.klasse ?? "",
      kopf: [text(d, "spalte.person"), ...zfs.map((zf) => text(d, `zeitform.${zf}`))],
      zeilen,
      richtig,
      gefragt,
      optionen: [],
    };
  }
  // Modus luecke
  const erlaubt = (d.luecken ?? spalten.filter((s) => s !== "inf")).filter((s) => spalten.includes(s));
  const spalte = z.wahl(erlaubt);
  return {
    modus: "luecke",
    auftrag: text(d, `verbtabelle.auftrag.${spalte}`, { verb: v.inf }),
    verb: v.inf,
    klasse: v.klasse ?? "",
    kopf,
    zeilen: [
      {
        name: "",
        zellen: spalten.map((s) => ({ text: s === spalte ? "" : (stammform(v, s)[0] ?? ""), luecke: s === spalte })),
      },
    ],
    richtig: [stammform(v, spalte)],
    gefragt: [spalte],
    optionen: [],
  };
}
const haupt1 = (s: string | undefined) => varianten(s ?? "")[0] ?? "";

export function check(task: Task, answer: Answer | undefined): boolean {
  if (!answer || answer.length !== task.richtig.length) return false;
  if (task.modus === "sortieren") return answer[0] === task.richtig[0]?.[0];
  return task.richtig.every((r, i) => {
    const a = norm(answer[i] ?? "");
    if (task.gefragt[i] === "hilfsverb") return r.some((x) => a === x || a === (x === "hat" ? "haben" : "sein"));
    return r.some((x) => norm(x) === a);
  });
}
export function solution(task: Task): Answer {
  return task.richtig.map((r) => r[0] ?? "");
}
/** Typisch falsch: das starke Verb schwach gebildet, das schwache stark; im Modus sortieren die andere Klasse. */
export function wrong(task: Task): Answer {
  if (task.modus === "sortieren") return [task.klasse === "stark" ? "schwach" : "stark"];
  return task.richtig.map((r, i) => {
    const g = task.gefragt[i] ?? "";
    const stamm = task.verb.replace(/e?n$/, "");
    if (g === "praet") return task.klasse === "stark" ? `${stamm}te` : `${stamm}`;
    if (g === "partizip2") return task.klasse === "schwach" ? `ge${stamm}en` : `ge${stamm}t`;
    if (g === "hilfsverb") return r[0] === "ist" ? "hat" : "ist";
    // konjugieren: Endung des Infinitivs angehängt
    return `${r[0] ?? ""}e`.replace(/ee$/, "est");
  });
}

/** Die Meldung bei falscher Antwort: das Muster des Verbs und worauf das Kind achten soll, nie die Form selbst. */
export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!answer || answer.every((a) => !a.trim())) return unanswered(props);
  if (check(task, answer)) return undefined;
  const werte = { verb: task.verb };
  if (task.modus === "sortieren") return text(props, `verbtabelle.grund.sortieren.${task.klasse}`, werte);
  for (let i = 0; i < task.richtig.length; i++) {
    const r = task.richtig[i] ?? [];
    const a = norm(answer[i] ?? "");
    const g = task.gefragt[i] ?? "";
    if (r.some((x) => norm(x) === a)) continue;
    if (g === "hilfsverb" && (a === "hat" || a === "haben" || a === "ist" || a === "sein"))
      return text(props, "verbtabelle.grund.hilfsverb", werte);
    if (!a) return text(props, "verbtabelle.grund.leer", werte);
    if (g === "praet" || g.startsWith("praeteritum")) {
      if (task.klasse === "stark" && /te[nt]?$|test$/.test(a)) return text(props, "verbtabelle.grund.stark.te", werte);
      if (task.klasse === "schwach" && !/te/.test(a)) return text(props, "verbtabelle.grund.schwach.te", werte);
      if (task.klasse === "gemischt") return text(props, "verbtabelle.grund.gemischt", werte);
    }
    if (g === "partizip2") {
      // kein zusätzliches ge-: Partizip ohne ge- (repariert) oder Verb mit der Vorsilbe ge- (gehören, gehört).
      // gehen und geben haben keine Vorsilbe: ihr Partizip hat „ge-“ vor dem Stamm „g…“ (ge-gangen, ge-geben).
      const p2 = r[0] ?? "";
      const ohneGe = !p2.startsWith("ge") || (task.verb.startsWith("ge") && !p2.slice(2).startsWith("g"));
      if (!ohneGe && !a.startsWith("ge")) return text(props, "verbtabelle.grund.ge", werte);
      if (ohneGe && a.startsWith("ge")) return text(props, "verbtabelle.grund.ohnege", werte);
      if (task.klasse === "stark" && a.endsWith("t")) return text(props, "verbtabelle.grund.stark.en", werte);
      if (task.klasse === "schwach" && a.endsWith("en")) return text(props, "verbtabelle.grund.schwach.t", werte);
      if (task.klasse === "gemischt") return text(props, "verbtabelle.grund.gemischt", werte);
    }
    if (g.includes(".")) {
      const [zf, p, n] = g.split(".");
      return text(props, `verbtabelle.grund.endung.${zf}.${p}.${n}`, {
        ...werte,
        person: text(props, `person.${p}.${n}`),
      });
    }
    return text(props, `verbtabelle.grund.${g}`, werte);
  }
  return text(props, "verbtabelle.grund.leer", werte);
}
export function unanswered(props: Props, _lang?: string): string {
  return text(props, props.modus === "sortieren" ? "verbtabelle.leer.sortieren" : "verbtabelle.leer");
}

export function tabelleText(task: Task): string {
  // Ohne Tabelle (eingeschränktes Markdown): eine Zeile je Zeile der Tabelle, Spalte und Wert mit Doppelpunkt.
  const spalten = task.modus === "konjugieren" ? task.kopf.slice(1) : task.kopf;
  return task.zeilen
    .map((z) => {
      const werte = z.zellen.map((c, i) => `${spalten[i] ?? ""}: ${c.luecke ? "___" : c.text}`).join(" · ");
      return z.name ? `${z.name}: ${werte}` : werte;
    })
    .join("\n\n");
}
export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const wahl = task.optionen.length > 0 ? `\n\n${task.optionen.map((o) => o.text).join(" · ")}` : "";
  const loesung =
    task.modus === "sortieren"
      ? text(props, `klasse.${task.klasse}`)
      : task.richtig.map((r) => r.join(" oder ")).join(", ");
  return { task: `${task.auftrag}\n\n${tabelleText(task)}${wahl}`, solution: loesung };
}
export const about = {
  task: "Eine Tabelle mit den Stammformen eines Verbs (Infinitiv, Präteritum, Partizip II, Hilfsverb) oder mit seinen Formen in allen Personen. Je nach Modus schreibt das Kind die fehlende Form, entscheidet stark oder schwach, oder füllt drei Personalformen aus. Danach drückt es „Prüfen“.",
  answer: "Die geschriebenen Formen der Lücken, oder die Wahl stark oder schwach.",
  correct:
    "Richtig, wenn jede Form der Wortliste entspricht (erlaubte Varianten zählen, Groß- und Kleinschreibung nicht) oder die Klasse stimmt.",
  mistakes: [
    "Ein starkes Verb schwach gebildet: schwimmte, geschwimmt.",
    "Ein schwaches Verb stark gebildet, oder das „ge-“ vergessen.",
    "Die Endung zur Person falsch: du sangest statt du sangst.",
  ],
};
