// Test der Verbtabelle: jeder Modus mit vielen Seeds. Die Lösung besteht, typische Fehler nicht; die Meldungen
// verraten die Form nicht und sind fertig; die Formen stimmen mit festen Tabellen.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import meldungen from "../data/meldungen.yaml?raw";
import { lexikon } from "./Satzbaukasten.test.ts";
import { about, check, describe, generate, reason, solution, wrong, type Props } from "./Verbtabelle.ts";

const texte: { id: string; text: string }[] = parse(meldungen);
const basis = { verben: lexikon.verben, texte };
const fertig = (s: string | undefined) => {
  expect(s).toBeTruthy();
  expect(s).not.toMatch(/[{}]/);
  expect(s).not.toMatch(/^[a-z]+\.[a-z0-9.]+$/);
};
const faelle: Props[] = [
  { ...basis, modus: "sortieren", klassen: ["stark", "schwach"] },
  { ...basis, modus: "luecke", spalten: ["inf", "praet", "partizip2"], luecken: ["praet"] },
  { ...basis, modus: "luecke", spalten: ["inf", "praet", "partizip2"], luecken: ["partizip2"] },
  { ...basis, modus: "luecke", spalten: ["inf", "praet", "partizip2"], klassen: ["stark", "schwach", "gemischt"] },
  { ...basis, modus: "luecke", spalten: ["inf", "praet", "partizip2", "hilfsverb"], luecken: ["hilfsverb"] },
  { ...basis, modus: "konjugieren", zeitformen: ["praesens", "praeteritum"] },
  { ...basis, modus: "konjugieren", zeitformen: ["praesens"] },
];

test("jeder Modus: Lösung richtig, typischer Fehler falsch, Meldung ohne die Lösung", () => {
  for (const props of faelle) {
    const verben = new Set<string>();
    for (let seed = 1; seed <= 300; seed++) {
      const task = generate(seed, props);
      const ort = `${props.modus} #${seed}: ${task.verb}`;
      expect(generate(seed, props), ort).toEqual(task);
      expect(check(task, solution(task)), ort).toBe(true);
      expect(check(task, wrong(task)), ort).toBe(false);
      const r = reason(task, wrong(task), props);
      fertig(r);
      // Die Meldung nennt die gesuchte Form nicht
      for (const formen of task.richtig)
        for (const f of formen) if (f.length > 3 && f !== task.verb) expect(r, ort).not.toContain(`„${f}“`);
      fertig(reason(task, undefined, props));
      expect(reason(task, solution(task), props), ort).toBeUndefined();
      const d = describe(task, props, "de");
      fertig(d.task);
      fertig(d.solution);
      verben.add(task.verb);
      if (props.modus === "sortieren") expect(["stark", "schwach"], ort).toContain(task.klasse);
      if (props.modus === "konjugieren") expect(task.richtig.length, ort).toBe(3);
    }
    expect(verben.size, props.modus).toBeGreaterThan(15);
  }
  expect(about.mistakes.length).toBe(3);
});

test("Stammformen und Endungen: feste Beispiele", () => {
  const props: Props = {
    ...basis,
    modus: "luecke",
    spalten: ["inf", "praet", "partizip2", "hilfsverb"],
    auswahl: ["schwimmen"],
  };
  // schwimmen hat haben und sein: im Modus mit Hilfsverb kommt es nicht vor
  expect(() => generate(1, { ...props, luecken: ["hilfsverb"] })).toThrow();
  const s = generate(1, { ...props, spalten: ["inf", "praet", "partizip2"], luecken: ["partizip2"] });
  expect(s.richtig).toEqual([["geschwommen"]]);
  expect(check(s, ["Geschwommen "])).toBe(true);
  expect(reason(s, ["geschwimmt"], props)).toContain("starkes Verb");
  const r = generate(1, {
    ...props,
    auswahl: ["reparieren"],
    spalten: ["inf", "praet", "partizip2"],
    luecken: ["partizip2"],
  });
  expect(reason(r, ["gerepariert"], props)).toContain("kein zusätzliches „ge-“");
  // gehen und geben: „ge“ gehört zum Stamm, die Meldung zum fehlenden ge- passt nicht
  for (const [v, falsch] of [
    ["geben", "gegebt"],
    ["gehen", "gegeht"],
  ] as const) {
    const g = generate(1, { ...props, auswahl: [v], spalten: ["inf", "praet", "partizip2"], luecken: ["partizip2"] });
    expect(reason(g, [falsch], props)).not.toContain("kein zusätzliches");
  }
  const k = generate(2, { ...basis, modus: "konjugieren", zeitformen: ["praeteritum"], auswahl: ["finden"] });
  const du = k.gefragt.indexOf("praeteritum.2.sg");
  if (du >= 0) expect(k.richtig[du]).toEqual(["fandest", "fandst"]);
  const h = generate(3, {
    ...basis,
    modus: "luecke",
    spalten: ["inf", "praet", "partizip2", "hilfsverb"],
    luecken: ["hilfsverb"],
    auswahl: ["fliegen"],
  });
  expect(check(h, ["ist"])).toBe(true);
  expect(check(h, ["sein"])).toBe(true);
  expect(check(h, ["hat"])).toBe(false);
});
