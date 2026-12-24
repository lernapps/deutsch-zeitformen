// Test von Fehlertext: Quelle zeitform mit vielen Seeds. Die Lösung besteht; die Stelle gefunden, aber nicht
// geändert, besteht nicht; ein richtiges Wort angetippt, besteht nicht; jede Meldung ist fertig.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import meldungen from "../data/meldungen.yaml?raw";
import zeitangabenYaml from "../data/zeitangaben.yaml?raw";
import { about, check, describe, generate, reason, solution, textVon, wrong, type Props } from "./Fehlertext.ts";
import { lexikon, plaene } from "./Satzbaukasten.test.ts";
import { type Zeitangabe } from "./SatzbaukastenZeitformen.ts";

const texte: { id: string; text: string }[] = parse(meldungen);
const zeitangaben: Zeitangabe[] = parse(zeitangabenYaml);
const props: Props = {
  ...lexikon,
  bauplaene: plaene,
  texte,
  zeitangaben,
  plaene: ["zeit-akk", "zeit-ohne", "zeit-bewegung", "zeit-zustand"],
  quelle: "zeitform",
  richtig: "praeteritum",
  falsch: "praesens",
  saetze: 4,
  fehler: 2,
};
const fertig = (s: string | undefined) => {
  expect(s).toBeTruthy();
  expect(s).not.toMatch(/[{}]/);
  expect(s).not.toContain("undefined");
};

test("Quelle zeitform: Lösung richtig, typische Fehler falsch, Meldungen fertig", () => {
  const anzahlen = new Set<number>();
  let ersterSatz = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const task = generate(seed, props);
    const ort = `#${seed}: ${textVon(task)}`;
    expect(generate(seed, props), ort).toEqual(task);
    expect(task.stellen.length, ort).toBeGreaterThanOrEqual(1);
    expect(task.stellen.length, ort).toBeLessThanOrEqual(2);
    anzahlen.add(task.stellen.length);
    // auch im ersten Satz möglich (sonst lernt man „der erste stimmt immer“); das falsche Wort ist nie schon richtig
    for (const s of task.stellen) {
      if (s.satz === 1) ersterSatz++;
      expect(s.richtig, ort).not.toContain(task.woerter[s.wort]?.text);
    }
    expect(check(task, solution(task)), ort).toBe(true);
    // Großschreibung zählt nicht, Leerzeichen auch nicht
    expect(
      check(
        task,
        solution(task).map((a) => ({ ...a, text: ` ${a.text.charAt(0).toUpperCase()}${a.text.slice(1)} ` })),
      ),
      ort,
    ).toBe(true);
    expect(check(task, wrong(task)), ort).toBe(false);
    fertig(reason(task, wrong(task), props));
    // ein richtiges Wort dazu angetippt
    const anderes = task.woerter.findIndex((_, i) => !task.stellen.some((s) => s.wort === i));
    const mehr = [...solution(task), { wort: anderes, text: "x" }];
    expect(check(task, mehr), ort).toBe(false);
    fertig(reason(task, mehr, props));
    // eine Stelle fehlt
    const weniger = solution(task).slice(1);
    expect(check(task, weniger), ort).toBe(false);
    if (weniger.length > 0) fertig(reason(task, weniger, props));
    // Stelle angetippt, Feld leer
    fertig(reason(task, [{ wort: task.stellen[0]?.wort ?? 0, text: "" }], props));
    expect(check(task, undefined)).toBe(false);
    fertig(reason(task, undefined, props));
    expect(reason(task, solution(task), props)).toBeUndefined();
    const d = describe(task, props, "de");
    fertig(d.task);
    fertig(d.solution);
  }
  expect([...anzahlen].sort((a, b) => a - b)).toEqual([1, 2]);
  expect(ersterSatz).toBeGreaterThan(0);
  expect(about.mistakes.length).toBe(3);
}, 60000);
