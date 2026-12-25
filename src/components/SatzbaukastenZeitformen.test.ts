// Test der Erweiterung Zeitformen des Satzbaukastens (K-15): jeder Bauplan von E03 mit 1000 Seeds in jeder Zeitform,
// mit Zeitangabe und als Satzgefüge; Formen nach Regel gegen Tabellen; trennbare Verben; Fehlertexte.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import zeitangabenYaml from "../data/zeitangaben.yaml?raw";
import { baue, type Satz, type VerbEintrag, varianten } from "./Satzbaukasten.ts";
import { lexikon, plaene } from "./Satzbaukasten.test.ts";
import {
  fehlertext,
  gefuege,
  hilfsverbe,
  inZeitform,
  mitZeitangabe,
  praedikat,
  praedikatTexte,
  praeteritum,
  verbformen,
  type Zeitangabe,
  zeitangabeVon,
  zeitfaehig,
  ZEITFORMEN,
  zeitformenVon,
} from "./SatzbaukastenZeitformen.ts";

const zeitangaben: Zeitangabe[] = parse(zeitangabenYaml);
const E03 = ["zeit-akk", "zeit-ohne", "zeit-bewegung", "zeit-zustand"];
const SEEDS = 1000;
const plan = (id: string) => {
  const p = plaene.find((x) => x.id === id);
  if (!p) throw new Error(id);
  return p;
};
const verb = (id: string) => lexikon.verben.find((v) => v.id === id) as VerbEintrag;

/** Gemeinsame Regeln für jeden umgesetzten Satz. */
function pruefe(satz: Satz, ort: string): void {
  expect(satz.text, ort).toMatch(/^[A-ZÄÖÜ]/);
  expect(satz.text.endsWith("."), ort).toBe(true);
  expect(satz.text, ort).not.toMatch(/ {2}|undefined|\| /);
  satz.woerter.forEach((w, i) => {
    expect(w.i, ort).toBe(i);
    expect(satz.karten[w.karte]?.woerter, ort).toContain(i);
    if (w.wortart === "nomen") expect(w.text, ort).toMatch(/^[A-ZÄÖÜ]/);
    expect(w.text.length, ort).toBeGreaterThan(0);
  });
  const nachLuecke = satz.luecken.map((l) => l.nach);
  expect(new Set(nachLuecke).size, ort).toBe(nachLuecke.length);
  for (const t of satz.teilsaetze) {
    const f = satz.woerter[t.finit];
    expect(f?.wortart, ort).toBe("verb");
    expect(f?.merkmale.finit, ort).toBe(true);
    const karten = t.karten.map((k) => satz.karten[k]);
    const rest = karten.findIndex((k) => k?.extra?.["teil"] === "rest");
    const fk = karten.findIndex((k) => k?.woerter.includes(t.finit));
    if (t.art === "haupt") {
      expect(fk, ort).toBeLessThanOrEqual(1);
      if (rest >= 0) expect(rest, ort).toBe(karten.length - 1);
    } else {
      expect(fk, ort).toBe(karten.length - 1);
      if (rest >= 0) expect(rest, ort).toBe(karten.length - 2);
    }
  }
}

test("Präteritum nach Regel, gegen Tabellen geprüft", () => {
  const tabelle: Record<string, string[]> = {
    putzen: ["putzte", "putztest", "putzte", "putzten", "putztet", "putzten"],
    warten: ["wartete", "wartetest", "wartete", "warteten", "wartetet", "warteten"],
    singen: ["sang", "sangst", "sang", "sangen", "sangt", "sangen"],
    finden: ["fand", "fandest|fandst", "fand", "fanden", "fandet", "fanden"],
    lesen: ["las", "lasest|last", "las", "lasen", "last", "lasen"],
    essen: ["aß", "aßest|aßt", "aß", "aßen", "aßt", "aßen"],
    waschen: ["wusch", "wuschst", "wusch", "wuschen", "wuscht", "wuschen"],
    giessen: ["goss", "gossest|gosst", "goss", "gossen", "gosst", "gossen"],
    sitzen: ["saß", "saßest|saßt", "saß", "saßen", "saßt", "saßen"],
    schmelzen: ["schmolz", "schmolzest|schmolzt", "schmolz", "schmolzen", "schmolzt", "schmolzen"],
    gehen: ["ging", "gingst", "ging", "gingen", "gingt", "gingen"],
    schlafen: ["schlief", "schliefst", "schlief", "schliefen", "schlieft", "schliefen"],
    bringen: ["brachte", "brachtest", "brachte", "brachten", "brachtet", "brachten"],
    sein: ["war", "warst", "war", "waren", "wart", "waren"],
  };
  const personen = [
    [1, "sg"],
    [2, "sg"],
    [3, "sg"],
    [1, "pl"],
    [2, "pl"],
    [3, "pl"],
  ] as const;
  for (const [id, formen] of Object.entries(tabelle)) {
    const v = verb(id);
    const ist = personen.map(([p, n]) => praeteritum(v, p, n));
    // sein hat eine eigene Liste (wart statt waret)
    if (id === "sein") continue;
    expect(ist, id).toEqual(formen);
  }
});

test("jedes Verb des Lexikons hat Stammformen und Klasse", () => {
  for (const v of lexikon.verben) {
    expect(v.praet, v.id).toBeTruthy();
    expect(v.partizip2, v.id).toBeTruthy();
    expect(["schwach", "stark", "gemischt", "unregelmaessig"], v.id).toContain(v.klasse);
    expect(v.hilfsverb, v.id).toBeTruthy();
    // schwache Verben: Präteritum auf -te, Partizip auf -t
    if (v.klasse === "schwach") {
      expect(v.praet, v.id).toMatch(/te$/);
      expect(v.partizip2, v.id).toMatch(/t$/);
    }
    if (v.klasse === "stark") {
      expect(v.praet, v.id).not.toMatch(/te$/);
      expect(v.partizip2, v.id).toMatch(/en$/);
    }
  }
  expect(hilfsverbe(verb("liegen"))).toEqual([]);
  expect(zeitfaehig(verb("sitzen"))).toBe(false);
  expect(hilfsverbe(verb("schwimmen"))).toEqual(["sein", "haben"]);
});

test("Prädikat in allen Zeitformen", () => {
  const g = verb("giessen");
  const f = verb("fliegen");
  const t = (v: VerbEintrag, z: (typeof ZEITFORMEN)[number], neben = false) => praedikatTexte(v, z, 3, "sg", neben);
  expect(t(g, "praesens")).toEqual(["gießt"]);
  expect(t(g, "praeteritum")).toEqual(["goss"]);
  expect(t(g, "perfekt")).toEqual(["hat gegossen"]);
  expect(t(g, "plusquamperfekt")).toEqual(["hatte gegossen"]);
  expect(t(g, "futur1")).toEqual(["wird gießen"]);
  expect(t(g, "futur2")).toEqual(["wird gegossen haben"]);
  expect(t(f, "perfekt")).toEqual(["ist geflogen"]);
  expect(t(f, "futur2", true)).toEqual(["geflogen sein wird"]);
  expect(praedikatTexte(verb("schwimmen"), "perfekt", 1, "pl")).toEqual(["sind geschwommen", "haben geschwommen"]);
  expect(praedikatTexte(verb("singen"), "praeteritum", 2, "sg")).toEqual(["sangst"]);
  expect(verbformen(verb("singen"))["praeteritum.2.pl"]).toBe("sangt");
});

test("trennbare Verben: schlief … ein, eingeschlafen", () => {
  const einschlafen: VerbEintrag = {
    id: "einschlafen",
    inf: "einschlafen",
    du: "schläfst",
    er: "schläft",
    valenz: [],
    subjekt: ["person", "tier"],
    praet: "schlief",
    partizip2: "eingeschlafen",
    hilfsverb: "sein",
    klasse: "stark",
    trennbar: "ein",
  };
  const lex = { ...lexikon, verben: [...lexikon.verben, einschlafen] };
  expect(praedikatTexte(einschlafen, "praesens", 3, "sg")).toEqual(["schläft ein"]);
  expect(praedikatTexte(einschlafen, "praeteritum", 3, "sg")).toEqual(["schlief ein"]);
  expect(praedikatTexte(einschlafen, "praeteritum", 3, "sg", true)).toEqual(["einschlief"]);
  expect(praedikatTexte(einschlafen, "perfekt", 1, "sg")).toEqual(["bin eingeschlafen"]);
  expect(praedikatTexte(einschlafen, "futur1", 3, "pl")).toEqual(["werden einschlafen"]);
  expect(praedikat(einschlafen, "praesens", 1, "sg").finit.text).toBe("schlafe");
  // In einem Satz: Das Verb des Satzes wird gegen das trennbare getauscht, dann umgesetzt.
  const basis = baue(plan("zeit-ohne"), 3, lexikon, plaene);
  const satz: Satz = {
    ...basis,
    woerter: basis.woerter.map((w) => (w.wortart === "verb" ? { ...w, lex: "einschlafen", text: "schläft" } : w)),
  };
  for (const z of ZEITFORMEN) {
    const s = inZeitform(satz, z, lex);
    pruefe(s, `${z}: ${s.text}`);
    if (z === "praeteritum") expect(s.text).toMatch(/schlief\w* (.* )?ein\.$/);
    if (z === "perfekt") expect(s.text).toMatch(/eingeschlafen\.$/);
  }
  const ich = inZeitform(satz, "praesens", lex);
  expect(ich.text).toMatch(/ ein\.$/);
});

test("jeder Bauplan von E03 in jeder Zeitform, 1000 Seeds", () => {
  for (const id of E03) {
    for (let seed = 1; seed <= SEEDS; seed++) {
      const satz = baue(plan(id), seed, lexikon, plaene);
      const z = ZEITFORMEN[seed % ZEITFORMEN.length] ?? "praesens";
      const s = inZeitform(satz, z, lexikon);
      const ort = `${id} #${seed} ${z}: ${s.text}`;
      pruefe(s, ort);
      expect(zeitformenVon(s), ort).toEqual([z]);
      const finit = s.woerter[s.teilsaetze[0]?.finit ?? 0];
      expect(finit?.merkmale.zeitform, ort).toBe(z);
      // Das Prädikat im Text ist eine erlaubte Fassung
      const v = verb(String(finit?.extra?.["verb"]));
      const p = finit?.merkmale.person ?? 3;
      const n = finit?.merkmale.numerus ?? "sg";
      const teile = s.woerter
        .filter((w) => w.wortart === "verb" && w.extra?.["verb"] === v.id)
        .map((w) => w.text.toLowerCase());
      expect(
        praedikatTexte(v, z, p, n).map((x) => x.toLowerCase()),
        ort,
      ).toContain(teile.join(" "));
      // Hilfsverb: Bewegung und Zustand mit sein, die anderen mit haben
      if (z === "perfekt" && id !== "zeit-ohne")
        expect(finit?.grund, ort).toBe(id === "zeit-bewegung" || id === "zeit-zustand" ? "sein" : "haben");
      // Derselbe Seed liefert denselben Satz
      expect(inZeitform(baue(plan(id), seed, lexikon, plaene), z, lexikon).text, ort).toBe(s.text);
      // Wiederholt umsetzen geht: Perfekt → Präteritum ergibt dasselbe wie direkt
      expect(inZeitform(s, "praeteritum", lexikon).text, ort).toBe(inZeitform(satz, "praeteritum", lexikon).text);
    }
  }
});

test("Zeitangabe vorn, Signalwort hinter dem finiten Verb", () => {
  for (let seed = 1; seed <= SEEDS; seed++) {
    const a = zeitangaben[seed % zeitangaben.length] as Zeitangabe;
    const satz = inZeitform(
      baue(plan(E03[seed % E03.length] ?? "zeit-akk"), seed, lexikon, plaene),
      "praeteritum",
      lexikon,
    );
    const s = mitZeitangabe(satz, a);
    const ort = `#${seed} ${a.id}: ${s.text}`;
    pruefe(s, ort);
    const k = zeitangabeVon(s);
    expect(k?.extra?.["zeitangabe"], ort).toBe(a.id);
    const erstes = s.woerter[0];
    if (a.signal) {
      expect(s.karten.indexOf(k as never), ort).toBe(2);
    } else {
      expect(s.text.toLowerCase().startsWith(a.text.toLowerCase()), ort).toBe(true);
      expect(erstes?.extra?.["zeitangabe"], ort).toBe(a.id);
      // das alte erste Glied steht klein hinter dem finiten Verb (Pronomen „ich“ klein, Nomen groß)
      expect(s.text, ort).not.toMatch(/ (Der|Die|Das|Ein|Eine|Ich|Du|Er|Sie|Es|Wir|Ihr) /);
    }
  }
});

test("Satzgefüge mit nachdem, als, während, bevor; Nebensatz mit Verb am Ende", () => {
  const konj = ["nachdem", "als", "waehrend", "bevor"].map((id) => lexikon.konjunktionen.find((k) => k.id === id));
  expect(konj.every(Boolean)).toBe(true);
  for (let seed = 1; seed <= SEEDS; seed++) {
    const a = baue(plan(E03[seed % E03.length] ?? "zeit-akk"), seed, lexikon, plaene);
    const b = baue(plan(E03[(seed + 1) % E03.length] ?? "zeit-ohne"), seed + 5000, lexikon, plaene);
    const k = konj[seed % konj.length];
    if (!k) continue;
    const g = gefuege(a, b, k);
    const zf =
      k.id === "nachdem" ? (["praeteritum", "plusquamperfekt"] as const) : (["praeteritum", "praeteritum"] as const);
    const s = inZeitform(g, [...zf], lexikon);
    const ort = `#${seed}: ${s.text}`;
    pruefe(s, ort);
    expect(s.teilsaetze.length, ort).toBe(2);
    expect(s.text, ort).toContain(`, ${k.wort} `);
    expect(s.teilsaetze[1]?.art, ort).toBe("neben");
    expect(zeitformenVon(s), ort).toEqual([...zf]);
    const letztesWort = s.woerter[s.woerter.length - 1];
    expect(letztesWort?.merkmale.finit, ort).toBe(true);
  }
});

test("Fehlertext: genau die gewählten Sätze weichen ab, die Stellen stimmen", () => {
  for (let seed = 1; seed <= 300; seed++) {
    const saetze = [0, 1, 2, 3].map((i) =>
      mitZeitangabe(
        baue(plan(E03[(seed + i) % E03.length] ?? "zeit-akk"), seed * 10 + i, lexikon, plaene),
        zeitangaben[0] as Zeitangabe,
      ),
    );
    const anzahl = 1 + (seed % 2);
    const r = fehlertext(saetze, { richtig: "praeteritum", falsch: "praesens", anzahl, seed }, lexikon);
    expect(r.fehler.length).toBe(anzahl);
    for (const f of r.fehler) {
      expect(f.satz).toBeGreaterThan(0);
      const s = r.saetze[f.satz] as Satz;
      const w = s.woerter[f.woerter[0] ?? 0];
      expect(w?.merkmale.zeitform).toBe("praesens");
      expect(f.richtig).not.toContain(w?.text);
      for (const x of f.richtig) expect(varianten(x).length).toBe(1);
    }
    r.saetze.forEach((s, i) => {
      if (!r.fehler.some((f) => f.satz === i)) expect(zeitformenVon(s)).toEqual(["praeteritum"]);
    });
  }
});
