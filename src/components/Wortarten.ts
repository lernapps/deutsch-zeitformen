// Gemeinsame Hilfen von WortProbe (K-03) und WortartenRegal: die Daten aus den Props, Texte mit Platzhaltern, die
// Wahl des Bauplans und Angaben zu einer Nominalgruppe. Zuerst gebaut in lernapps/deutsch-wortarten.
import {
  baue,
  BESTIMMT_NOM,
  gruppeInFall,
  haupt,
  praesens,
  type AdjektivEintrag,
  type AdverbEintrag,
  type Bauplan,
  type KonjEintrag,
  type Lexikon,
  type NomenEintrag,
  type PraepEintrag,
  type Satz,
  type VerbEintrag,
  type Wort,
  zufall,
} from "./Satzbaukasten.ts";

/** Ein Text der App für Kinder, mit Platzhaltern in geschweiften Klammern (src/data/meldungen.yaml). */
export type Text = { id: string; text: string };

/** Die Daten, die jede Komponente als Props bekommt. */
export interface Daten {
  nomen: NomenEintrag[];
  verben: VerbEintrag[];
  adjektive: AdjektivEintrag[];
  adverbien: AdverbEintrag[];
  praepositionen: PraepEintrag[];
  konjunktionen: KonjEintrag[];
  bauplaene: Bauplan[];
  texte: Text[];
  /** Die ids der Baupläne, aus denen die Aufgaben kommen. */
  plaene: string[];
}

export const lexikon = (d: Daten): Lexikon => ({
  nomen: d.nomen,
  verben: d.verben,
  adjektive: d.adjektive,
  adverbien: d.adverbien,
  praepositionen: d.praepositionen,
  konjunktionen: d.konjunktionen,
});

/** Ein Text mit gefüllten Platzhaltern; ein fehlender Text ergibt seine id (der Test findet ihn). */
export function text(d: Pick<Daten, "texte">, id: string, werte: Record<string, string> = {}): string {
  const vorlage = d.texte.find((t) => t.id === id)?.text ?? id;
  return vorlage.replace(/\{(\w+)\}/g, (_, k: string) => werte[k] ?? `{${k}}`);
}

/** Der Satz zu einem Seed: Bauplan aus `plaene`, dann `baue`. */
export function satzFuer(seed: number, d: Daten): Satz {
  const z = zufall(seed * 131 + 7);
  const id = z.wahl(d.plaene);
  const plan = d.bauplaene.find((p) => p.id === id);
  if (!plan) throw new Error(`Bauplan ${id} fehlt in den Daten`);
  return baue(plan, seed, lexikon(d), d.bauplaene);
}

/** Wörter, die nie gefragt werden (Teil einer Form wie „am“ in „am gelbsten“, „als“ im Vergleich). */
export const fragbar = (w: Wort) => !w.extra?.["ohneFach"];

/** Der Text einer Karte. */
export const kartenText = (satz: Satz, karte: number) =>
  (satz.karten[karte]?.woerter ?? []).map((i) => satz.woerter[i]?.text ?? "").join(" ");

/** Die Indizes der Nominalgruppe eines Nomens: Begleiter, Adjektiv, Nomen (ohne Präposition und Attribut). */
export function gruppenIndizes(satz: Satz, nomen: Wort): number[] {
  const r = [nomen.i];
  for (let i = nomen.i - 1; i >= 0; i--) {
    const w = satz.woerter[i];
    if (!w || w.karte !== nomen.karte || !["artikel", "pronomen", "adjektiv"].includes(w.wortart)) break;
    if (w.wortart === "pronomen" && !w.merkmale.begleiter) break;
    r.unshift(i);
  }
  return r;
}

/** Die Nominalgruppe eines Nomens als Text, wie im Satz. */
export const gruppeVon = (satz: Satz, nomen: Wort) =>
  gruppenIndizes(satz, nomen)
    .map((i) => satz.woerter[i]?.text ?? "")
    .join(" ");

/** Der bestimmte Artikel im Nominativ Singular eines Nomens. */
export const artikelVon = (lex: Lexikon, nomen: Wort) => {
  const n = lex.nomen.find((x) => x.id === nomen.lex);
  return n ? BESTIMMT_NOM[n.genus as "m" | "f" | "n"] : "der";
};

/** Das finite Verb des Teilsatzes, in dem ein Wort steht. */
export function finitVon(satz: Satz, w: Wort): Wort | undefined {
  const k = satz.karten[w.karte];
  const t = satz.teilsaetze[k?.teilsatz ?? 0];
  return t ? satz.woerter[t.finit] : undefined;
}

/** Das Subjekt (Kopf: Nomen oder Pronomen) des Teilsatzes eines Wortes, als Text der Gruppe. */
export function subjektVon(satz: Satz, w: Wort): string {
  const k = satz.karten[w.karte];
  const t = satz.teilsaetze[k?.teilsatz ?? 0];
  const sk = t?.karten.map((i) => satz.karten[i]).find((x) => x?.rolle === "subjekt");
  return sk ? sk.woerter.map((i) => satz.woerter[i]?.text ?? "").join(" ") : "";
}

/** Die Ich- und Du-Form eines Verbs (Hauptform). */
export function ichDu(lex: Lexikon, verb: Wort): { ich: string; du: string } {
  const v = lex.verben.find((x) => x.id === verb.lex);
  if (!v) return { ich: verb.text, du: verb.text };
  return { ich: haupt(praesens(v, 1, "sg")), du: haupt(praesens(v, 2, "sg")) };
}

/** Mischt eine Liste mit einem Seed. */
export function mische<T>(xs: T[], seed: number): T[] {
  const z = zufall(seed * 17 + 3);
  const r = [...xs];
  for (let i = r.length - 1; i > 0; i--) {
    const j = z.ganz(i + 1);
    const t = r[i] as T;
    r[i] = r[j] as T;
    r[j] = t;
  }
  return r;
}

export { gruppeInFall };
