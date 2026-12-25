// K-12 Zeitstrahl: die Logik. Zuerst gebaut in lernapps/deutsch-zeitformen (src/components/Zeitstrahl.ts), nach
// docs/konzepte/K-12-zeitstrahl.md im Branch konzepte/deutsch von lernapps/app-templates. Kopien nennen diese
// Herkunft. Erweitern (Modi, Baupläne) ja; Props plaetze, bezug, modus, die Plätze und die Tabelle bleiben.
//
// Modus `platz`: ein Satz in einer Zeitform, das Kind wählt den Platz auf dem Strahl.
// Modus `zeitform`: ein Platz ist fest, im Satz fehlt das Prädikat; das Kind wählt die Zeitform, wählt die Verbform
// oder tippt sie. Mit `gefuege` fehlt das Prädikat im Nebensatz (nachdem, als, während, bevor).
// Modus `reihenfolge`: ein Satzgefüge (nachdem, als, während, bevor; „als“ auch mit Plusquamperfekt) oder zwei Sätze
// ohne Konjunktion, von denen einer im Plusquamperfekt steht: kommt das eine Geschehen vorher, gleichzeitig, nachher?
// Die Sätze kommen aus dem Satzbaukasten (K-15) und SatzbaukastenZeitformen.ts; die Lösung steht vorher fest.

import {
  baue,
  type Lexikon,
  type Numerus,
  type Person,
  type Satz,
  type VerbEintrag,
  varianten,
  type Zeitform,
  zufall,
} from "./Satzbaukasten.ts";
import {
  gefuege,
  hilfsverbe,
  duPraeteritumOffen,
  inZeitform,
  mitZeitangabe,
  type Platz,
  praedikatTexte,
  type Zeitangabe,
  zeitfaehig,
  ZEITFORMEN as ZEITFORMEN_ALLE,
} from "./SatzbaukastenZeitformen.ts";
import { type Daten, lexikon, mische, text } from "./Wortarten.ts";

// ---------- Die feste Tabelle ----------
/** Platz → Zeitformen (K-12). Nutzer ergänzen sie nicht. `immer`: Präsens ohne Zeitbezug (was immer gilt). */
export const TABELLE: Record<Platz, Zeitform[]> = {
  vorvergangen: ["plusquamperfekt"],
  vergangen: ["praeteritum", "perfekt"],
  jetzt: ["praesens"],
  zukunft: ["futur1", "praesens"],
  vorzukunft: ["futur2"],
  immer: ["praesens"],
};
/** Die Plätze auf dem Strahl von links nach rechts (ohne das Band `immer`). */
export const REIHE: Platz[] = ["vorvergangen", "vergangen", "jetzt", "vorzukunft", "zukunft"];
/** Vermutung: Futur I mit „wohl“ liegt im Jetzt, Futur II mit „wohl“ vor dem Jetzt. */
const VERMUTUNG: Partial<Record<Zeitform, Platz>> = { futur1: "jetzt", futur2: "vergangen" };
/** Vor dem Jetzt neben einem „dann“-Satz: „da“ legt den Satz auf „dann“, also sicher nicht davor. */
const DA: Zeitangabe = { id: "da", text: "da", woerter: ["adverb"], platz: "vergangen" };
const TEXTSORTE: Record<string, Zeitform> = { geschichte: "praeteritum", gespraech: "perfekt" };

export interface Props extends Daten {
  /** platz, zeitform oder reihenfolge. */
  modus: string;
  /** Die offenen Plätze dieses Kapitels. */
  plaetze: string[];
  /** Wo der Pfeil „dann“ steht: vergangen, zukunft oder keiner (leer). */
  bezug?: string | undefined;
  /** Die Zeitformen, in denen die Sätze stehen (Modus platz) oder die zur Wahl stehen (Modus zeitform). */
  zeitformen: string[];
  /** Modus zeitform: zeitform (Namen wählen), form (Verbform wählen) oder tippen. */
  eingabe?: string | undefined;
  /** Modus zeitform: geschichte (nur Präteritum) oder gespraech (nur Perfekt) für den Platz vor dem Jetzt; wechsel: je
   * Aufgabe eins von beiden, das Kind entscheidet nach der Situation. */
  textsorte?: string | undefined;
  /** Sätze mit „wohl“ oder „sicher“ (Vermutung) mischen sich unter die Futur-Sätze. */
  vermutung?: boolean | undefined;
  /** Modus zeitform: nur die Zeitformen aus `zeitformen` gelten (z. B. auf den Seiten zum Futur kein Präsens). */
  streng?: boolean | undefined;
  /** Modus zeitform: die Lücke steht im Nebensatz eines Satzgefüges. */
  gefuege?: boolean | undefined;
  /** Die Zeitangaben mit ihrem Platz (src/data/zeitangaben.yaml). */
  zeitangaben: Zeitangabe[];
}
export type Option = { id: string; text: string };
/** Ein Stück des Satzes: Text, ob es ein Signal ist (Zeitangabe, Verbform), ob es die Lücke ist. */
export type Stueck = { text: string; signal: boolean; luecke: boolean };
export interface Task {
  modus: string;
  auftrag: string;
  /** Der Satz in Stücken, mit Satzzeichen. */
  stuecke: Stueck[];
  /** Der Satz, auf den der Pfeil „dann“ in der Vergangenheit zeigt; leer: keiner. */
  dannSatz: string;
  /** Kurzname des Pfeils „dann“ („Freitag“); leer: keiner. */
  dannName: string;
  bezug: "" | "vergangen" | "zukunft";
  /** Die offenen Plätze (Modus platz) oder der feste Platz (Modus zeitform). */
  plaetze: Platz[];
  /** Der Platz des Geschehens. */
  platz: Platz;
  zeitform: Zeitform;
  /** Das Verb im Infinitiv (Modus zeitform). */
  verb: string;
  /** Die Optionen zur Wahl; leer beim Tippen und im Modus platz. */
  optionen: Option[];
  /** Die richtigen Antworten: Plätze, Zeitformen, Verbformen (klein) oder Zeitverhältnis. */
  richtig: string[];
  /** Typische falsche Antwort mit ihrer Meldung (für wrong und reason). */
  fehler: { antwort: string; art: string }[];
  /** Die Signale als Text: Zeitangabe, Verbform, Konjunktion. */
  angabe: string;
  verbform: string;
  konjunktion: string;
  absurd: boolean;
  /** Die offenen Plätze des Kapitels, auch im Modus zeitform (zur Anzeige). */
  offen: Platz[];
  /** Das Subjekt des Satzes (Modus zeitform), für die Meldung zur Personalform. */
  subjekt: string;
  /** Modus zeitform, tippen: Kann die richtige Form zwei Teile haben? */
  mehrteilig: boolean;
  /** Den Hinweis zur Eingabe zeigen, auch wenn die Lücke einteilig ist (wechselnde Situation). */
  hinweis?: boolean;
  /** Modus zeitform, tippen: die Formen der geübten Zeitformen, die die Lösung zeigt. */
  anzeige: string[];
  /** Modus zeitform, tippen: Formen derselben Zeitform in anderen Personen (klein). */
  personen: string[];
  /** Modus zeitform, tippen: ein starkes Verb schwach gebildet (schwimmte), in allen Personen (klein). */
  schwach: string[];
  /** Modus zeitform, tippen: alle Formen des Verbs (klein), um ein anderes Verb zu erkennen. */
  bekannt: string[];
  /** Modus zeitform im Nebensatz: richtige Formen in der Stellung des Hauptsatzes (hat gelesen statt gelesen hat). */
  stellung: string[];
  /** Modus zeitform: die Textsorte der Aufgabe (geschichte, gespraech) oder leer. */
  textsorte: string;
  /** Mit `streng` und genau einer Zeitform: diese Zeitform ist verlangt (Auftrag und Rückmeldung nennen sie). */
  gesucht?: string;
  /** Modus zeitform: nur das Präteritum ist für den Platz vor dem Jetzt geübt. */
  nurPraeteritum: boolean;
}
export type Answer = string;

// ---------- Hilfen ----------
const PLATZ: readonly Platz[] = ["vorvergangen", "vergangen", "jetzt", "vorzukunft", "zukunft", "immer"];
const istPlatz = (x: string): x is Platz => (PLATZ as readonly string[]).includes(x);
const norm = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase();
/** Das Lexikon für Sätze in allen Zeitformen: nur Verben mit Stammformen und festem Hilfsverb; Präpositionen der
 * Richtung, die zu Bewegungen passen. */
export function lexZeit(d: Daten): Lexikon {
  const l = lexikon(d);
  return {
    ...l,
    verben: l.verben.filter((v) => zeitfaehig(v)),
    // Richtung: „auf“ mit Möbeln (auf den Tisch), „in“ mit Orten (in den Garten); andere Paare klingen schief.
    praepositionen: l.praepositionen
      .filter((p) => p.fall !== "wechsel" || p.wort === "auf" || p.wort === "in")
      .map((p) =>
        p.wort === "auf" ? { ...p, gruppen: ["moebel"] } : p.wort === "in" ? { ...p, gruppen: ["ort"] } : p,
      ),
    nomen: l.nomen.filter((n) => !["wiese", "see"].includes(n.id)),
  };
}
function satzAusPlan(seed: number, d: Props, lex: Lexikon, plaene?: string[]): Satz {
  const z = zufall(Math.imul(seed, 3266489917) ^ 131);
  const id = z.wahl(plaene ?? d.plaene);
  const plan = d.bauplaene.find((p) => p.id === id);
  if (!plan) throw new Error(`Bauplan ${id} fehlt in den Daten`);
  return baue(plan, seed, lex, d.bauplaene);
}
const verbVon = (satz: Satz, lex: Lexikon, teil = 0): VerbEintrag | undefined => {
  const f = satz.woerter[satz.teilsaetze[teil]?.finit ?? 0];
  const id = (f?.extra?.["verb"] as string | undefined) ?? f?.lex;
  return lex.verben.find((v) => v.id === id);
};
/** Person und Numerus eines Teilsatzes, vom finiten Verb (im Nebensatz steht das Partizip davor). */
const personVon = (satz: Satz, teil: number): { p: Person; n: Numerus } => {
  const m = satz.woerter[satz.teilsaetze[teil]?.finit ?? -1]?.merkmale;
  return { p: (m?.person as Person | undefined) ?? 3, n: (m?.numerus as Numerus | undefined) ?? "sg" };
};
/** Der Kern des Subjekts im Hauptsatz: das Nomen (lex) oder das Pronomen (Text), für Paare vom selben Subjekt. */
const subjektKern = (satz: Satz): string => {
  const k = satz.karten.find((x) => x.rolle === "subjekt" && x.teilsatz === 0);
  const ws = (k?.woerter ?? []).map((i) => satz.woerter[i]);
  const nomen = ws.find((w) => w?.wortart === "nomen");
  if (nomen) return `n:${nomen.lex ?? nomen.text}:${String(nomen.merkmale.numerus ?? "")}`;
  const pron = ws.find((w) => w?.wortart === "pronomen");
  return pron ? `p:${pron.text.toLowerCase()}` : "";
};
/** Ein „du“-Satz mit einem Verb, dessen Präteritum mit „du“ nicht verlangt wird. */
const duOffen = (satz: Satz, lex: Lexikon, teil = 0): boolean => {
  const { p, n } = personVon(satz, teil);
  const v = verbVon(satz, lex, teil);
  return p === 2 && n === "sg" && !!v && duPraeteritumOffen(v);
};
/** Die Wörter des Prädikats eines Teilsatzes (finites Verb und Rest). */
const praedikatWoerter = (satz: Satz, teil: number, verb: string) =>
  satz.woerter.filter(
    (w) =>
      w.wortart === "verb" && satz.karten[w.karte]?.teilsatz === teil && (w.extra?.["verb"] === verb || w.lex === verb),
  );
/** Der Satz in Stücken. Lücken: eine je zusammenhängender Gruppe von Wörtern (`getrennt`), sonst eine einzige. */
function stuecke(satz: Satz, signale: number[], luecke: number[] = [], getrennt = false): Stueck[] {
  const nach = new Map(satz.luecken.map((l) => [l.nach, l.muss]));
  const r: Stueck[] = [];
  for (const w of satz.woerter) {
    if (luecke.includes(w.i)) {
      const vorher = luecke.includes(w.i - 1);
      if (getrennt ? !vorher : !r.some((s) => s.luecke)) r.push({ text: "", signal: false, luecke: true });
      const z = nach.get(w.i);
      if (z) r.push({ text: z, signal: false, luecke: false });
      continue;
    }
    r.push({ text: w.text, signal: signale.includes(w.i), luecke: false });
    const z = nach.get(w.i);
    if (z) r.push({ text: z, signal: false, luecke: false });
  }
  return r;
}
/** Der Satz als Text, Lücke als „___“. */
export function satzText(task: Task): string {
  let s = "";
  for (const st of task.stuecke) {
    const t = st.luecke ? "___" : st.text;
    s += /^[.,!?]$/.test(t) ? t : `${s ? " " : ""}${t}`;
  }
  return s;
}
const angabenFuer = (d: Props, platz: Platz, opt: { signal?: boolean } = {}) =>
  d.zeitangaben.filter((a) => a.platz === platz && !!a.signal === !!opt.signal);
const zeitformName = (d: Props, z: string) => text(d, `zeitform.${z}`);
const platzName = (d: Props, p: string) => text(d, `platz.${p}`);
const kurz = (s: string) => s.replace(/[.,]$/, "");

// ---------- Erzeugen ----------
/** Welche Plätze kann eine Zeitform in diesem Kapitel haben (mit offener Zeitangabe)? */
function plaetzeFuer(z: Zeitform, offen: Platz[], vermutung: boolean): Platz[] {
  const r = (Object.keys(TABELLE) as Platz[]).filter((p) => (TABELLE[p] ?? []).includes(z) && offen.includes(p));
  const v = VERMUTUNG[z];
  if (vermutung && v && offen.includes(v)) r.push(v);
  return r;
}

export function generate(seed: number, d: Props): Task {
  if (d.modus === "reihenfolge") return generateReihenfolge(seed, d);
  if (d.modus === "zeitform" && d.gefuege) return generateGefuege(seed, d);
  // Wechselnde Situation: eine Lücke für die ganze Form, sonst verriete die Zahl der Lücken die Zeitform.
  const wechsel = d.textsorte === "wechsel";
  if (wechsel)
    d = { ...d, textsorte: zufall(Math.imul(seed, 374761393) ^ 59).zahl() < 0.5 ? "geschichte" : "gespraech" };
  const z = zufall(Math.imul(seed, 2654435761) ^ 977);
  const lex = lexZeit(d);
  const offen = d.plaetze.filter(istPlatz);
  const bezug = d.bezug === "vergangen" || d.bezug === "zukunft" ? d.bezug : "";
  const vermutung = !!d.vermutung;
  let zeitform: Zeitform;
  let platz: Platz;
  let istVermutung = false;
  if (d.modus === "zeitform") {
    platz = z.wahl(offen);
    const passend = (TABELLE[platz] ?? []).filter((x) => d.zeitformen.includes(x));
    zeitform = passend[0] ?? TABELLE[platz]?.[0] ?? "praesens";
    if (d.textsorte && platz === "vergangen") zeitform = TEXTSORTE[d.textsorte] ?? zeitform;
  } else {
    // Neben einem „dann“-Satz im Präteritum kein Perfekt: ob das Geschehen vor „dann“ war, bliebe offen.
    const moeglich = (d.zeitformen as Zeitform[]).filter(
      (x) => plaetzeFuer(x, offen, vermutung).length > 0 && !(bezug === "vergangen" && x === "perfekt"),
    );
    // Die neue Zeitform des Kapitels (Plusquamperfekt, Futur II) kommt öfter dran.
    const neu = moeglich.filter((x) => x === "plusquamperfekt" || x === "futur2");
    zeitform = neu.length > 0 && z.zahl() < 0.4 ? z.wahl(neu) : z.wahl(moeglich);
    platz = z.wahl(plaetzeFuer(zeitform, offen, vermutung));
    istVermutung = VERMUTUNG[zeitform] === platz && !(TABELLE[platz] ?? []).includes(zeitform);
  }
  // Satz bauen
  // Vermutung: Futur I nur mit einem Verb des Zustands oder der Dauer (schlafen, warten) und „jetzt“ davor, Futur II
  // mit einem Zustandswechsel; Subjekt immer ein Nomen (keine Vermutung über „ich“).
  const vermutungsPlan = zeitform === "futur1" ? "zeit-dauer" : "zeit-zustand";
  let basis =
    istVermutung && d.bauplaene.some((p) => p.id === vermutungsPlan)
      ? satzAusPlan(seed, d, lex, [vermutungsPlan])
      : satzAusPlan(seed, d, lex);
  // „du lasest“ oder „du last“: Wo das Präteritum gefragt sein kann, ein anderer Satz.
  if (d.modus === "zeitform" && d.eingabe !== "zeitform" && d.zeitformen.includes("praeteritum"))
    for (let k = 1; k < 50 && duOffen(basis, lex); k++) basis = satzAusPlan(seed + k * 6841, d, lex);
  let satz = inZeitform(basis, zeitform, lex);
  let angabe: Zeitangabe | undefined;
  if (istVermutung) {
    angabe = z.wahl(angabenFuer(d, "jetzt", { signal: true }));
    // Die Vermutung braucht eine Zeitangabe: Futur I eine des Jetzt (sonst wäre es Zukunft), Futur II eine der
    // Vergangenheit (sonst ließe es sich auch als „vor dem Dann (später)“ lesen).
    const zeiten = angabenFuer(d, zeitform === "futur1" ? "jetzt" : "vergangen");
    if (zeiten.length > 0) satz = mitZeitangabe(satz, z.wahl(zeiten));
  } else if (d.modus === "platz" && bezug === "vergangen" && platz === "vergangen") {
    angabe = DA;
  } else {
    const liste = angabenFuer(d, platz);
    // Ohne Zeitangabe nur, wo die Zeitform allein den Platz zeigt (Präteritum, Perfekt, Futur I ohne Präsens).
    const ohneGeht =
      d.modus === "platz" &&
      ((platz === "vergangen" && !vermutung) ||
        (platz === "zukunft" && zeitform === "futur1" && !vermutung && bezug !== "zukunft") ||
        platz === "vorvergangen" ||
        // Präsens ohne Zeitangabe nur, wenn weder „nach dem Jetzt“ noch „immer“ offen ist (sonst mehrdeutig).
        (platz === "jetzt" && zeitform === "praesens" && !offen.includes("zukunft") && !offen.includes("immer")));
    if (liste.length > 0 && !(ohneGeht && z.zahl() < 0.6)) angabe = z.wahl(liste);
  }
  if (angabe) satz = mitZeitangabe(satz, angabe);
  // Gegenbeispiel zur Vermutung: Zukunft mit Zeitangabe und Signalwort („Morgen wird es sicher regnen“) bleibt Zukunft.
  if (vermutung && !istVermutung && zeitform === "futur1" && platz === "zukunft" && z.zahl() < 0.5) {
    const signale = angabenFuer(d, "jetzt", { signal: true });
    if (signale.length > 0) satz = mitZeitangabe(satz, z.wahl(signale));
  }
  // Pfeil „dann“
  let dannSatz = "";
  let dannName = "";
  if (bezug === "vergangen") {
    // Der „dann“-Satz handelt vom selben Subjekt (gleiches Nomen oder Pronomen), damit beide Sätze eine Geschichte sind.
    const kern = subjektKern(satz);
    let anderer = satzAusPlan(seed + 7919, d, lex);
    for (let k = 1; k < 200 && kern && subjektKern(anderer) !== kern; k++)
      anderer = satzAusPlan(seed + 7919 + k * 31, d, lex);
    dannSatz = inZeitform(anderer, "praeteritum", lex).text;
  } else if (bezug === "zukunft") {
    // Der Pfeil „dann“ steht immer bei einem Zeitpunkt der Zukunft. Futur II: der Zeitpunkt aus „bis …“. Zukunft mit
    // Zeitangabe: genau diese Zeitangabe (das Geschehen ist bei „dann“). Sonst ein Zeitpunkt, der den Satz nicht betrifft.
    // Kein Name, der im Satz schon für eine andere Zeit steht („Letzten Sommer …“ neben „dann (Sommer)“).
    const namen = d.zeitangaben
      .filter((a) => a.platz === "vorzukunft")
      .map((a) => a.text.replace(/^bis (zum )?/, ""))
      .filter((name) => !satz.text.includes(name));
    dannName =
      !istVermutung && angabe?.platz === "vorzukunft"
        ? angabe.text.replace(/^bis (zum )?/, "")
        : !istVermutung && angabe?.platz === "zukunft"
          ? angabe.text
          : z.wahl(namen);
  }
  const verb = verbVon(satz, lex);
  if (!verb) throw new Error("Zeitstrahl: Verb fehlt");
  const pw = praedikatWoerter(satz, 0, verb.id);
  const angabeIdx = satz.woerter.filter((w) => w.extra?.["zeitangabe"] !== undefined).map((w) => w.i);
  const { p, n } = personVon(satz, 0);
  const verbform = pw.map((w) => w.text).join(" ");
  const sk = satz.karten.find((k) => k.rolle === "subjekt" && k.teilsatz === 0);
  const subjekt = sk ? sk.woerter.map((i) => satz.woerter[i]?.text ?? "").join(" ") : "";
  const base = {
    offen,
    subjekt,
    mehrteilig: false,
    anzeige: [] as string[],
    personen: [] as string[],
    schwach: [] as string[],
    bekannt: [] as string[],
    nurPraeteritum: false,
    stellung: [] as string[],
    textsorte: "",
    dannSatz,
    dannName,
    bezug,
    platz,
    zeitform,
    verb: verb.inf,
    angabe: angabe?.text ?? "",
    verbform,
    konjunktion: "",
    absurd: satz.absurd,
  } as const;
  if (d.modus === "zeitform") {
    const tabelle = TABELLE[platz] ?? [];
    const nurGeuebt = d.streng ? tabelle.filter((x) => d.zeitformen.includes(x)) : [];
    const erlaubt = d.textsorte && platz === "vergangen" ? [zeitform] : nurGeuebt.length > 0 ? nurGeuebt : tabelle;
    const eingabe = d.eingabe ?? "zeitform";
    // Verlangt die Übung genau eine Zeitform (streng), sagt der Auftrag welche: sonst wären andere auch richtig.
    const gesucht = d.streng && d.zeitformen.length === 1 ? (d.zeitformen[0] ?? "") : "";
    let optionen: Option[] = [];
    let richtig: string[] = [];
    const fehler: { antwort: string; art: string }[] = [];
    const formen = (zf: Zeitform) => praedikatTexte(verb, zf, p, n).map((t) => t.split("|")[0] ?? t);
    if (eingabe === "zeitform") {
      optionen = (d.zeitformen as Zeitform[]).map((x) => ({ id: x, text: zeitformName(d, x) }));
      richtig = erlaubt.filter((x) => d.zeitformen.includes(x));
      for (const o of optionen) if (!richtig.includes(o.id)) fehler.push({ antwort: o.id, art: "zeitform" });
    } else {
      richtig = erlaubt.flatMap((x) => praedikatTexte(verb, x, p, n)).map(norm);
      const falsche: { antwort: string; art: string }[] = [];
      // Formen anderer Zeitformen: die geübten, dazu Präsens und Perfekt als häufige Verwechslung
      // Beim Wählen der Form nur geübte Zeitformen als Ablenker (keine, die die Seite noch nicht erklärt hat).
      const andereZf =
        eingabe === "form" ? (d.zeitformen as Zeitform[]) : [...(d.zeitformen as Zeitform[]), "praesens", "perfekt"];
      for (const x of new Set(andereZf as Zeitform[]))
        if (!erlaubt.includes(x))
          for (const f of formen(x)) if (!richtig.includes(norm(f))) falsche.push({ antwort: f, art: "zeitform" });
      // Typische Fehler der Form: falsches Hilfsverb, Partizip nach falschem Muster
      const geuebt = erlaubt.filter((x) => d.zeitformen.includes(x));
      for (const x of geuebt.length > 0 ? geuebt : erlaubt) {
        const pr = praedikatTexte(verb, x, p, n)[0] ?? "";
        if (["perfekt", "plusquamperfekt", "futur2"].includes(x)) {
          const hv = hilfsverbe(verb);
          if (hv.length === 1) {
            const anders = hv[0] === "sein" ? "haben" : "sein";
            const f = praedikatTexte({ ...verb, hilfsverb: anders }, x, p, n)[0];
            if (f && !richtig.includes(norm(f))) falsche.unshift({ antwort: f, art: "hilfsverb" });
          }
          const muster = verb.klasse === "stark" ? verb.partizip2?.replace(/en$/, "t") : undefined;
          if (muster && verb.partizip2) {
            const f = pr.replace(verb.partizip2, muster);
            if (!richtig.includes(norm(f))) falsche.push({ antwort: f, art: "partizip" });
          }
        }
        if (x === "praeteritum" && verb.klasse !== "schwach") {
          const stamm = verb.inf.replace(/e?n$/, "");
          const w = { ...verb, praet: `${stamm}${/[dt]$/.test(stamm) ? "ete" : "te"}`, extra: {} };
          const f = praedikatTexte(w, x, p, n)[0];
          if (f && !richtig.includes(norm(f)) && pr) falsche.unshift({ antwort: f, art: "praeteritum" });
        }
      }
      // Textsorte: die andere Zeitform vor dem Jetzt ist nicht falsch, passt aber nicht zur Textsorte
      if (d.textsorte && platz === "vergangen") {
        const andere: Zeitform = d.textsorte === "geschichte" ? "perfekt" : "praeteritum";
        for (const f of formen(andere))
          if (!richtig.includes(norm(f))) falsche.unshift({ antwort: f, art: "textsorte" });
      }
      const gesehen = new Set<string>();
      for (const f of falsche)
        if (!gesehen.has(norm(f.antwort))) {
          gesehen.add(norm(f.antwort));
          fehler.push(f);
        }
      const personen: string[] = [];
      const schwach: string[] = [];
      const bekannt = new Set<string>();
      for (const [pp, nn] of [
        [1, "sg"],
        [2, "sg"],
        [3, "sg"],
        [1, "pl"],
        [2, "pl"],
        [3, "pl"],
      ] as const) {
        for (const x of ZEITFORMEN_ALLE)
          for (const f of praedikatTexte(verb, x, pp, nn)) for (const w of norm(f).split(" ")) bekannt.add(w);
        for (const x of geuebt.length > 0 ? geuebt : erlaubt) {
          for (const f of praedikatTexte(verb, x, pp, nn)) if (!richtig.includes(norm(f))) personen.push(norm(f));
          if (x === "praeteritum" && verb.klasse !== "schwach") {
            const stamm = verb.inf.replace(/e?n$/, "");
            const w = { ...verb, praet: `${stamm}${/[dt]$/.test(stamm) ? "ete" : "te"}`, extra: {} };
            for (const f of praedikatTexte(w, x, pp, nn)) schwach.push(norm(f));
          }
        }
      }
      Object.assign(base, {
        personen,
        schwach,
        bekannt: [...bekannt],
        // zwei Lücken, wenn der Satz selbst eine zweiteilige Form hat (Perfekt, Plusquamperfekt, Futur)
        mehrteilig: !wechsel && zeitform !== "praesens" && zeitform !== "praeteritum",
        hinweis: wechsel,
        anzeige: (geuebt.length > 0 ? geuebt : erlaubt).flatMap((x) => praedikatTexte(verb, x, p, n)),
        nurPraeteritum: platz === "vergangen" && !d.zeitformen.includes("perfekt") && !d.textsorte,
        textsorte: d.textsorte ?? "",
      });
      if (eingabe === "form") {
        const richtigeForm = formen(erlaubt.find((x) => d.zeitformen.includes(x)) ?? erlaubt[0] ?? "praesens")[0] ?? "";
        const ablenker = fehler.slice(0, 3).map((f) => f.antwort);
        // Zu wenig Ablenker (schwaches Verb beim Jetzt): eine Form mit falscher Personalendung dazu.
        for (const f of personen)
          if (ablenker.length < 2 && !ablenker.some((a) => norm(a) === f) && norm(richtigeForm) !== f) ablenker.push(f);
        optionen = mische([richtigeForm, ...ablenker], seed).map((t) => ({ id: t, text: t }));
        richtig = optionen.map((o) => o.id).filter((t) => richtig.includes(norm(t)));
      }
    }
    return {
      ...base,
      modus: "zeitform",
      gesucht,
      auftrag:
        text(
          d,
          eingabe === "zeitform"
            ? "auftrag.zeitform"
            : eingabe === "form"
              ? "auftrag.form"
              : gesucht
                ? "auftrag.tippen.zeitform"
                : "auftrag.tippen",
          { verb: verb.inf, zeitform: gesucht ? zeitformName(d, gesucht) : "" },
        ) + (d.textsorte ? ` ${text(d, `textsorte.${d.textsorte}`)}` : ""),
      stuecke: stuecke(
        satz,
        angabeIdx,
        pw.map((w) => w.i),
        eingabe === "tippen" && (base as { mehrteilig: boolean }).mehrteilig,
      ),
      plaetze: [platz],
      optionen,
      richtig,
      fehler,
    };
  }
  // Modus platz
  const richtig = [platz];
  const fehler: { antwort: string; art: string }[] = [];
  const typisch: Partial<Record<Platz, Platz[]>> = {
    vorvergangen: ["vergangen"],
    vorzukunft: ["zukunft"],
    vergangen: istVermutung ? ["vorzukunft", "zukunft"] : ["vorvergangen", "jetzt"],
    jetzt: istVermutung ? ["zukunft"] : ["zukunft", "vergangen"],
    zukunft: ["jetzt", "vorzukunft"],
    immer: ["jetzt"],
  };
  for (const x of [...(typisch[platz] ?? []), ...offen])
    if (x !== platz && offen.includes(x) && !fehler.some((f) => f.antwort === x))
      fehler.push({ antwort: x, art: "platz" });
  return {
    ...base,
    modus: "platz",
    auftrag: text(
      d,
      bezug === "zukunft" && dannName
        ? "auftrag.platz.dann"
        : bezug === "vergangen"
          ? "auftrag.platz.dannsatz"
          : "auftrag.platz",
      { dann: dannName },
    ),
    stuecke: stuecke(satz, [...angabeIdx, ...pw.map((w) => w.i)]),
    plaetze: offen,
    optionen: [],
    richtig,
    fehler,
  };
}

/** Zeitverhältnis des Nebensatzes zum Hauptsatz (wie auf den Seiten): nachdem vorher, bevor nachher. */
const VERHAELTNIS: Record<string, string> = {
  nachdem: "vorher",
  als: "gleichzeitig",
  waehrend: "gleichzeitig",
  bevor: "nachher",
};

function baueGefuege(seed: number, d: Props, lex: Lexikon) {
  const z = zufall(Math.imul(seed, 2246822519) ^ 389);
  const konjIds = Object.keys(VERHAELTNIS).filter((k) => lex.konjunktionen.some((x) => x.id === k));
  // Im Modus zeitform (Zeitformen-Paare) kommt „nachdem“ in der Hälfte der Aufgaben.
  const konjId = d.gefuege && konjIds.includes("nachdem") && z.zahl() < 0.5 ? "nachdem" : z.wahl(konjIds);
  const konj = lex.konjunktionen.find((k) => k.id === konjId);
  if (!konj) throw new Error("Zeitstrahl: Konjunktion fehlt");
  const praesens = konj.id !== "als" && z.zahl() < 0.3;
  const hauptZ: Zeitform = praesens ? "praesens" : "praeteritum";
  // Beim Ordnen: „als“ auch mit Plusquamperfekt („Als er gegessen hatte, …“): dann entscheidet die Zeitform.
  const alsVorher = d.modus === "reihenfolge" && konj.id === "als" && z.zahl() < 0.4;
  const nebenZ: Zeitform =
    konj.id === "nachdem" ? (praesens ? "perfekt" : "plusquamperfekt") : alsVorher ? "plusquamperfekt" : hauptZ;
  const a = satzAusPlan(seed, d, lex);
  const b = satzAusPlan(seed + 104729, d, lex);
  const satz = inZeitform(gefuege(a, b, konj), [hauptZ, nebenZ], lex);
  return { satz, konj, hauptZ, nebenZ, a, b };
}

function generateGefuege(seed: number, d: Props): Task {
  const lex = lexZeit(d);
  let gefuegt = baueGefuege(seed, d, lex);
  for (let k = 1; k < 50 && gefuegt.nebenZ === "praeteritum" && duOffen(gefuegt.satz, lex, 1); k++)
    gefuegt = baueGefuege(seed + k * 6841, d, lex);
  const { satz, konj, hauptZ, nebenZ } = gefuegt;
  const verb = verbVon(satz, lex, 1);
  if (!verb) throw new Error("Zeitstrahl: Verb fehlt");
  const pw = praedikatWoerter(satz, 1, verb.id);
  const { p, n } = personVon(satz, 1);
  // Nach „als“ ist auch das Plusquamperfekt richtig (vorzeitig: „Als er gegessen hatte, …“).
  const auch: Zeitform[] = konj.id === "als" ? ["plusquamperfekt"] : [];
  const richtig = [nebenZ, ...auch].flatMap((x) => praedikatTexte(verb, x, p, n, true)).map(norm);
  const stellung = [nebenZ, ...auch]
    .flatMap((x) => praedikatTexte(verb, x, p, n, false))
    .map(norm)
    .filter((x) => !richtig.includes(x));
  const fehler: { antwort: string; art: string }[] = [];
  const kandidaten: Zeitform[] =
    nebenZ === "plusquamperfekt"
      ? ["praeteritum", "perfekt"]
      : nebenZ === "perfekt"
        ? ["praesens", "praeteritum"]
        : ["plusquamperfekt", "praesens", "perfekt"];
  for (const x of kandidaten) {
    const f = praedikatTexte(verb, x, p, n, true)[0];
    if (f && !richtig.includes(norm(f)) && !fehler.some((e) => norm(e.antwort) === norm(f)))
      fehler.push({ antwort: f, art: x === hauptZ ? "gleich" : "zeitform" });
  }
  const platz: Platz =
    konj.id === "nachdem"
      ? hauptZ === "praeteritum"
        ? "vorvergangen"
        : "vergangen"
      : hauptZ === "praeteritum"
        ? "vergangen"
        : "jetzt";
  const hauptVerb = verbVon(satz, lex, 0);
  const hauptForm = hauptVerb
    ? praedikatWoerter(satz, 0, hauptVerb.id)
        .map((w) => w.text)
        .join(" ")
    : "";
  const kw = satz.woerter.find((w) => w.wortart === "konjunktion");
  return {
    modus: "zeitform",
    auftrag: text(d, "auftrag.gefuege", { verb: verb.inf }),
    stuecke: stuecke(
      satz,
      kw ? [kw.i] : [],
      pw.map((w) => w.i),
    ),
    dannSatz: "",
    dannName: "",
    bezug: platz === "vorvergangen" ? "vergangen" : "",
    plaetze: [platz],
    platz,
    zeitform: nebenZ,
    verb: verb.inf,
    optionen: [],
    richtig,
    fehler,
    angabe: hauptForm,
    verbform: pw.map((w) => w.text).join(" "),
    konjunktion: konj.wort,
    absurd: satz.absurd,
    offen: [],
    subjekt: "",
    mehrteilig: true,
    anzeige: richtig,
    personen: [],
    schwach: [],
    bekannt: [],
    nurPraeteritum: false,
    stellung,
    textsorte: "",
  };
}

/** Zwei Sätze ohne Konjunktion, vom selben Subjekt; einer im Plusquamperfekt. Gefragt: der zweite, verglichen mit dem ersten. */
function generatePaar(seed: number, d: Props, lex: Lexikon, zweiterVorher: boolean): Task {
  // Ein Paar vom selben Subjekt suchen; der zweite Satz ohne unbestimmten Artikel („Ein Opa …. Der Opa …“).
  const unbestimmt = (s: Satz) => {
    const k = s.karten.find((x) => x.rolle === "subjekt" && x.teilsatz === 0);
    const w = s.woerter[k?.woerter[0] ?? -1];
    return w?.wortart === "artikel" && /^ein/i.test(w.text);
  };
  let a = satzAusPlan(seed + 7, d, lex);
  let b = satzAusPlan(seed + 7 + 15485863, d, lex);
  suche: for (let o = 0; o < 6; o++) {
    a = satzAusPlan(seed + 7 + o * 7919, d, lex);
    const kern = subjektKern(a);
    for (let k = 0; k < 120; k++) {
      b = satzAusPlan(seed + 7 + 15485863 + o * 104729 + k * 37, d, lex);
      if (kern && subjektKern(b) === kern && !unbestimmt(b)) break suche;
    }
  }
  const sa = inZeitform(a, zweiterVorher ? "praeteritum" : "plusquamperfekt", lex);
  const sb = inZeitform(b, zweiterVorher ? "plusquamperfekt" : "praeteritum", lex);
  const va = verbVon(sa, lex);
  const vb = verbVon(sb, lex);
  const fa = va ? praedikatWoerter(sa, 0, va.id) : [];
  const fb = vb ? praedikatWoerter(sb, 0, vb.id) : [];
  const verhaeltnis = zweiterVorher ? "vorher" : "nachher";
  const optionen = ["vorher", "gleichzeitig", "nachher"].map((id) => ({ id, text: text(d, `verhaeltnis.${id}`) }));
  const pq = zweiterVorher ? fb : fa;
  return {
    ...leereReihenfolge(),
    auftrag: text(d, "auftrag.reihenfolge.paar"),
    stuecke: [
      ...stuecke(
        sa,
        fa.map((w) => w.i),
      ),
      ...stuecke(
        sb,
        fb.map((w) => w.i),
      ),
    ],
    optionen,
    richtig: [verhaeltnis],
    fehler: optionen.filter((o) => o.id !== verhaeltnis).map((o) => ({ antwort: o.id, art: "verhaeltnis" })),
    angabe: pq.map((w) => w.text).join(" "),
    verbform: (zweiterVorher ? fa : fb).map((w) => w.text).join(" "),
    konjunktion: "",
    absurd: sa.absurd || sb.absurd,
    zeitform: "plusquamperfekt",
  };
}

function leereReihenfolge(): Task {
  return {
    modus: "reihenfolge",
    auftrag: "",
    stuecke: [],
    dannSatz: "",
    dannName: "",
    bezug: "",
    plaetze: [],
    platz: "vergangen",
    zeitform: "praeteritum",
    verb: "",
    optionen: [],
    richtig: [],
    fehler: [],
    angabe: "",
    verbform: "",
    konjunktion: "",
    absurd: false,
    offen: [],
    subjekt: "",
    mehrteilig: false,
    anzeige: [],
    personen: [],
    schwach: [],
    bekannt: [],
    nurPraeteritum: false,
    stellung: [] as string[],
    textsorte: "",
  };
}

function generateReihenfolge(seed: number, d: Props): Task {
  const lex = lexZeit(d);
  const z = zufall(Math.imul(seed, 1597334677) ^ 61);
  // Ein gutes Drittel der Aufgaben ohne Konjunktion: dann zeigt nur die Zeitform, was vorher war.
  if (z.zahl() < 0.35) return generatePaar(seed, d, lex, z.zahl() < 0.5);
  const { satz, konj, nebenZ, hauptZ, a, b } = baueGefuege(seed, d, lex);
  const kw = satz.woerter.find((w) => w.wortart === "konjunktion");
  // Im Auftrag stehen beide Teile als Hauptsätze, nicht mit dem Verb am Ende.
  const hauptText = kurz(inZeitform(a, hauptZ, lex).text);
  const nebenText = kurz(inZeitform(b, nebenZ, lex).text);
  const v0 = verbVon(satz, lex, 0);
  const v1 = verbVon(satz, lex, 1);
  const f0 = v0 ? praedikatWoerter(satz, 0, v0.id).map((w) => w.i) : [];
  const f1 = v1 ? praedikatWoerter(satz, 1, v1.id).map((w) => w.i) : [];
  const verhaeltnis = nebenZ === "plusquamperfekt" ? "vorher" : (VERHAELTNIS[konj.id] ?? "gleichzeitig");
  const optionen = ["vorher", "gleichzeitig", "nachher"].map((id) => ({ id, text: text(d, `verhaeltnis.${id}`) }));
  return {
    modus: "reihenfolge",
    auftrag: text(d, "auftrag.reihenfolge", { haupt: hauptText, neben: nebenText }),
    stuecke: stuecke(satz, [...(kw ? [kw.i] : []), ...f0, ...f1]),
    dannSatz: "",
    dannName: "",
    bezug: "",
    plaetze: [],
    platz: "vergangen",
    // „als“ mit Plusquamperfekt: die Rückmeldung zeigt auf die Zeitform, nicht auf die Konjunktion.
    zeitform: konj.id === "als" && nebenZ === "plusquamperfekt" ? "plusquamperfekt" : "praeteritum",
    verb: "",
    optionen,
    richtig: [verhaeltnis],
    fehler: optionen.filter((o) => o.id !== verhaeltnis).map((o) => ({ antwort: o.id, art: "verhaeltnis" })),
    angabe: f1.map((i) => satz.woerter[i]?.text ?? "").join(" "),
    verbform: f0.map((i) => satz.woerter[i]?.text ?? "").join(" "),
    konjunktion: konj.wort,
    absurd: satz.absurd,
    offen: [],
    subjekt: "",
    mehrteilig: false,
    anzeige: [],
    personen: [],
    schwach: [],
    bekannt: [],
    nurPraeteritum: false,
    stellung: [] as string[],
    textsorte: "",
  };
}

// ---------- Prüfen ----------
export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined) return false;
  if (task.modus === "zeitform" && task.optionen.length === 0) return task.richtig.includes(norm(answer));
  return task.richtig.includes(answer);
}
export function solution(task: Task): Answer {
  if (task.modus === "zeitform" && task.optionen.length === 0) {
    // die Hauptform, wie sie im Satz stünde
    return task.richtig[0] ?? "";
  }
  return task.richtig[0] ?? "";
}
export function wrong(task: Task): Answer {
  return task.fehler[0]?.antwort ?? "";
}

/** Die Meldung bei falscher Antwort: Signal, Merkmal, Platz. Nie nur „falsch“. */
export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === "") return unanswered(props);
  if (check(task, answer)) return undefined;
  const werte = {
    angabe: task.angabe,
    verbform: task.verbform,
    zeitform: zeitformName(props, task.zeitform),
    platz: platzName(props, task.platz),
    gewaehlt: istPlatz(answer) ? platzName(props, answer) : answer,
    verb: task.verb,
    konjunktion: task.konjunktion,
    hilfsverb: "",
    subjekt: task.subjekt,
  };
  if (task.modus === "platz") {
    const vermutung = !TABELLE[task.platz].includes(task.zeitform);
    if (vermutung) return text(props, task.zeitform === "futur2" ? "grund.vermutung.futur2" : "grund.vermutung", werte);
    if (task.platz === "vorvergangen" || task.platz === "vorzukunft") return text(props, `grund.${task.platz}`, werte);
    if (task.platz === "immer") return text(props, "grund.immer", werte);
    return text(props, task.angabe ? "grund.platz" : "grund.platz.ohne", werte);
  }
  if (task.modus === "reihenfolge")
    return task.zeitform === "plusquamperfekt"
      ? text(props, "grund.reihenfolge.zeitform", werte)
      : text(props, `grund.reihenfolge.${task.richtig[0] ?? ""}`, werte);
  // Modus zeitform
  const f = task.fehler.find((x) => norm(x.antwort) === norm(answer));
  if (task.konjunktion && task.stellung.includes(norm(answer))) return text(props, "grund.gefuege.stellung", werte);
  if (f?.art === "textsorte") return text(props, `grund.textsorte.${task.textsorte}`, werte);
  if (task.konjunktion === "bevor") return text(props, "grund.gefuege.bevor", werte);
  if (task.konjunktion) return text(props, `grund.gefuege.${task.zeitform}`, werte);
  if (f?.art === "hilfsverb") return text(props, "grund.hilfsverb", werte);
  if (f?.art === "partizip") return text(props, "grund.partizip", werte);
  const a = norm(answer);
  if (f?.art === "praeteritum" || task.schwach.includes(a)) return text(props, "grund.praeteritum", werte);
  if (task.personen.includes(a)) return text(props, "grund.person", werte);
  // Ein starkes Verb wie ein schwaches gebildet („fliegte“, „hat gefallt“): Meldung zur Form, nicht „anderes Verb“.
  const stamm = task.verb.replace(/e?n$/, "");
  if (task.schwach.length > 0 && stamm.length > 2) {
    const woerter = a.split(" ");
    if (woerter.some((w) => w.startsWith(`ge${stamm}`) && w.endsWith("t"))) return text(props, "grund.partizip", werte);
    if (woerter.some((w) => w.startsWith(stamm) && /te(st|n|t)?$/.test(w)))
      return text(props, "grund.praeteritum", werte);
  }
  if (task.optionen.length === 0 && task.bekannt.length > 0 && !a.split(" ").some((w) => task.bekannt.includes(w)))
    return text(props, "grund.anderesverb", werte);
  if (task.gesucht) return text(props, "grund.form.gesucht", werte);
  return text(props, task.nurPraeteritum ? "grund.form.vergangen.praeteritum" : `grund.form.${task.platz}`, werte);
}
export function unanswered(props: Props, _lang?: string): string {
  if (props.modus === "platz") return text(props, "leer.platz");
  if (props.modus === "reihenfolge") return text(props, "leer.reihenfolge");
  return text(props, props.eingabe === "tippen" || props.gefuege ? "leer.tippen" : "leer.zeitform");
}

// ---------- Für Leser ohne Bild und den Tutor ----------
export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const dann = task.dannSatz
    ? `\n\n${text(props, "dann.satz")}: ${task.dannSatz}`
    : task.dannName
      ? `\n\n${text(props, "dann.name")}: ${task.dannName}`
      : "";
  const wahl =
    task.modus === "platz"
      ? `\n\n${text(props, "plaetze")}: ${task.plaetze.map((p) => platzName(props, p)).join(" · ")}`
      : task.optionen.length > 0
        ? `\n\n${task.optionen.map((o) => o.text).join(" · ")}`
        : task.modus === "zeitform"
          ? `\n\n${text(props, "fester.platz")}: ${platzName(props, task.platz)}`
          : "";
  const loesung =
    task.modus === "platz"
      ? platzName(props, task.platz)
      : task.modus === "reihenfolge"
        ? text(props, `verhaeltnis.${task.richtig[0] ?? ""}`)
        : task.optionen.length > 0
          ? task.optionen
              .filter((o) => task.richtig.includes(o.id))
              .map((o) => o.text)
              .join(" oder ")
          : (task.anzeige.length > 0 ? task.anzeige : task.richtig).join(" oder ");
  return { task: `${task.auftrag}\n\n${satzText(task)}${dann}${wahl}`, solution: loesung };
}

export const about = {
  task: "Ein Satz aus dem Satzbaukasten und ein Zeitstrahl mit festen Plätzen (noch früher, vor dem Jetzt, jetzt, vor dem Dann in der Zukunft, nach dem Jetzt, dazu das Band „immer“). Je nach Modus legt das Kind den Satz auf einen Platz, setzt für einen festen Platz die passende Zeitform oder Verbform ein, oder sagt, ob ein Geschehen vorher, gleichzeitig oder nachher war. Danach drückt es „Prüfen“.",
  answer:
    "Ein Platz auf dem Strahl, eine Zeitform oder Verbform (gewählt oder getippt), oder vorher, gleichzeitig, nachher.",
  correct:
    "Richtig, wenn der Platz zu Zeitangabe und Zeitform passt (feste Tabelle: Präteritum und Perfekt liegen beide vor dem Jetzt), wenn die Form zum Platz passt, oder wenn das Zeitverhältnis zur Konjunktion passt.",
  mistakes: [
    "Plusquamperfekt auf den Platz vor dem Jetzt gelegt statt vor das „dann“; Futur II nach dem Jetzt statt vor das „dann“.",
    "Die Form falsch gebildet: falsches Hilfsverb (hat geflogen), schwaches Muster bei einem starken Verb (schwimmte, gesingt).",
    "Nach „nachdem“ das Präteritum statt des Plusquamperfekts gesetzt.",
  ],
};

export { varianten };
