// Test von Zeitstrahl (K-12): jeder Modus mit vielen Seeds. Die Lösung besteht, typische Fehler nicht; die feste
// Tabelle gilt; jede Meldung ist ein fertiger Text aus den Daten.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import meldungen from "../data/meldungen.yaml?raw";
import zeitangabenYaml from "../data/zeitangaben.yaml?raw";
import { lexikon, plaene } from "./Satzbaukasten.test.ts";
import { type Zeitangabe } from "./SatzbaukastenZeitformen.ts";
import {
  about,
  check,
  describe,
  generate,
  reason,
  satzText,
  solution,
  TABELLE,
  wrong,
  type Props,
} from "./Zeitstrahl.ts";

const texte: { id: string; text: string }[] = parse(meldungen);
const zeitangaben: Zeitangabe[] = parse(zeitangabenYaml);
const plaeneE03 = ["zeit-akk", "zeit-ohne", "zeit-bewegung", "zeit-zustand"];
const basis = { ...lexikon, bauplaene: plaene, texte, zeitangaben, plaene: plaeneE03 };
const fertig = (s: string | undefined) => {
  expect(s).toBeTruthy();
  expect(s).not.toMatch(/[{}]/);
  expect(s).not.toMatch(/^[a-z-]+\.[a-z.-]+$/);
  expect(s).not.toContain("undefined");
};

const faelle: Props[] = [
  { ...basis, modus: "platz", plaetze: ["vergangen", "jetzt", "zukunft"], zeitformen: ["praesens", "praeteritum"] },
  {
    ...basis,
    modus: "platz",
    plaetze: ["vergangen", "jetzt", "zukunft", "immer"],
    zeitformen: ["praesens", "praeteritum"],
  },
  {
    ...basis,
    modus: "platz",
    plaetze: ["vorvergangen", "vergangen", "jetzt"],
    bezug: "vergangen",
    zeitformen: ["praesens", "praeteritum", "perfekt", "plusquamperfekt"],
  },
  {
    ...basis,
    modus: "platz",
    plaetze: ["vergangen", "jetzt", "vorzukunft", "zukunft"],
    bezug: "zukunft",
    zeitformen: ["praesens", "praeteritum", "futur1", "futur2"],
    vermutung: true,
  },
  {
    ...basis,
    modus: "zeitform",
    plaetze: ["vergangen", "jetzt", "zukunft"],
    zeitformen: ["praesens", "praeteritum", "futur1"],
    eingabe: "zeitform",
  },
  {
    ...basis,
    modus: "zeitform",
    plaetze: ["vergangen"],
    zeitformen: ["praesens", "praeteritum", "perfekt"],
    eingabe: "tippen",
    textsorte: "geschichte",
  },
  {
    ...basis,
    modus: "zeitform",
    plaetze: ["vergangen", "vorvergangen"],
    bezug: "vergangen",
    zeitformen: ["praeteritum", "perfekt", "plusquamperfekt"],
    eingabe: "tippen",
  },
  {
    ...basis,
    modus: "zeitform",
    plaetze: ["vorzukunft", "zukunft"],
    bezug: "zukunft",
    zeitformen: ["futur1", "futur2", "praesens"],
    eingabe: "form",
  },
  { ...basis, modus: "zeitform", plaetze: ["vergangen"], zeitformen: [], eingabe: "tippen", gefuege: true },
  { ...basis, modus: "reihenfolge", plaetze: [], zeitformen: [] },
  {
    ...basis,
    modus: "zeitform",
    plaetze: ["vergangen"],
    zeitformen: ["praeteritum"],
    eingabe: "tippen",
    textsorte: "geschichte",
  },
  { ...basis, modus: "zeitform", plaetze: ["jetzt", "zukunft", "immer"], zeitformen: ["praesens"], eingabe: "tippen" },
];

test("jeder Modus: Lösung richtig, Fehler falsch, Meldungen fertig, gleicher Seed gleiche Aufgabe", () => {
  for (const props of faelle) {
    const plaetze = new Set<string>();
    for (let seed = 1; seed <= 300; seed++) {
      const task = generate(seed, props);
      const ort = `${props.modus}/${props.eingabe ?? ""} #${seed}: ${satzText(task)}`;
      expect(generate(seed, props), ort).toEqual(task);
      expect(check(task, solution(task)), ort).toBe(true);
      expect(task.fehler.length, ort).toBeGreaterThan(0);
      for (const f of task.fehler) {
        expect(check(task, f.antwort), `${ort} → ${f.antwort}`).toBe(false);
        fertig(reason(task, f.antwort, props));
      }
      expect(check(task, wrong(task)), ort).toBe(false);
      expect(check(task, undefined), ort).toBe(false);
      fertig(reason(task, undefined, props));
      expect(reason(task, solution(task), props), ort).toBeUndefined();
      fertig(task.auftrag);
      const d = describe(task, props, "de");
      fertig(d.task);
      fertig(d.solution);
      plaetze.add(task.platz);
      if (task.modus === "platz") {
        expect(props.plaetze, ort).toContain(task.platz);
        // Die Zeitform passt nach der festen Tabelle, oder es ist eine Vermutung mit Signalwort
        if (!TABELLE[task.platz].includes(task.zeitform)) expect(task.angabe, ort).toMatch(/^(wohl|sicher)( schon)?$/);
        // Präsens steht nie ohne Zeitangabe (sonst wäre jetzt und immer beides möglich)
        if (task.zeitform === "praesens" && (props.plaetze.includes("zukunft") || props.plaetze.includes("immer")))
          expect(task.angabe, ort).not.toBe("");
      }
      if (task.modus === "zeitform" && !props.gefuege) {
        expect(task.stuecke.filter((s) => s.luecke).length, ort).toBe(
          task.mehrteilig && props.eingabe === "tippen" ? 2 : 1,
        );
        if (props.textsorte === "geschichte" && task.platz === "vergangen")
          expect(task.zeitform, ort).toBe("praeteritum");
      }
    }
    // Jeder offene Platz kommt vor
    if (props.modus === "platz")
      for (const p of props.plaetze) expect(plaetze, `${p} in ${props.plaetze.join(",")}`).toContain(p);
  }
}, 120000);

test("Präteritum und Perfekt gelten beide vor dem Jetzt, außer die Aufgabe nennt eine Textsorte", () => {
  const props: Props = {
    ...basis,
    modus: "zeitform",
    plaetze: ["vergangen"],
    zeitformen: ["praeteritum", "perfekt", "praesens"],
    eingabe: "zeitform",
  };
  const task = generate(4, props);
  expect(check(task, "praeteritum")).toBe(true);
  expect(check(task, "perfekt")).toBe(true);
  expect(check(task, "praesens")).toBe(false);
  const geschichte = generate(4, { ...props, textsorte: "geschichte" });
  expect(check(geschichte, "praeteritum")).toBe(true);
  expect(check(geschichte, "perfekt")).toBe(false);
});

test("„du“ im Präteritum: nie gefragt für lesen und wachsen; bei waschen gilt nur „wuschst“", () => {
  const props: Props = {
    ...basis,
    modus: "zeitform",
    plaetze: ["vergangen"],
    zeitformen: ["praeteritum"],
    eingabe: "tippen",
    plaene: ["zeit-akk", "zeit-ohne", "zeit-bewegung"],
    textsorte: "geschichte",
  };
  let waschen = 0;
  for (let seed = 1; seed <= 3000; seed++) {
    const task = generate(seed, props);
    const du = task.stuecke.some((s) => /^du$/i.test(s.text));
    if (!du) continue;
    expect(["lesen", "wachsen"], `#${seed}: ${satzText(task)}`).not.toContain(task.verb);
    if (task.verb === "waschen") {
      waschen++;
      expect(check(task, "wuschst")).toBe(true);
      expect(check(task, "wuscht")).toBe(false);
    }
  }
  expect(waschen).toBeGreaterThan(0);
});

test("Pfeil „dann“: jede Aufgabe nennt genau, wo der Satz liegt", () => {
  const vergangen: Props = {
    ...basis,
    modus: "platz",
    plaetze: ["vorvergangen", "vergangen", "jetzt"],
    bezug: "vergangen",
    zeitformen: ["praesens", "praeteritum", "perfekt", "plusquamperfekt"],
  };
  const vermutung: Props = {
    ...basis,
    modus: "platz",
    plaetze: ["vergangen", "jetzt", "vorzukunft", "zukunft"],
    bezug: "zukunft",
    zeitformen: ["futur1", "futur2"],
    vermutung: true,
  };
  let vermutet = 0;
  for (let seed = 1; seed <= 500; seed++) {
    const a = generate(seed, vergangen);
    expect(a.zeitform, `#${seed}`).not.toBe("perfekt");
    if (a.platz === "vergangen") expect(a.angabe, `#${seed}: ${satzText(a)}`).toBe("da");
    const b = generate(seed, vermutung);
    if (b.platz === "vergangen" && b.zeitform === "futur2") {
      vermutet++;
      expect(satzText(b), `#${seed}`).toMatch(/gestern|vorgestern|letzte Woche|letzten Sommer/i);
      expect(satzText(b), `#${seed}`).not.toContain(b.dannName);
    }
  }
  expect(vermutet).toBeGreaterThan(0);
});

test("Tippen: Groß- und Kleinschreibung und Leerzeichen egal, Hilfsverb und Partizip zählen", () => {
  const props: Props = {
    ...basis,
    modus: "zeitform",
    plaetze: ["vergangen"],
    zeitformen: ["praeteritum", "perfekt"],
    eingabe: "tippen",
    plaene: ["zeit-bewegung"],
  };
  for (let seed = 1; seed <= 100; seed++) {
    const task = generate(seed, props);
    expect(check(task, `  ${solution(task).toUpperCase()} `)).toBe(true);
    const hv = task.fehler.find((f) => f.art === "hilfsverb");
    if (
      task.richtig.some((r) => /^(ist|bin|bist|sind|seid) /.test(r)) &&
      !task.richtig.some((r) => /^(hat|habe|hast|haben|habt) /.test(r))
    )
      expect(hv).toBeTruthy();
  }
});

test("about nennt Aufgabe, Antwort, Richtig und Fehler", () => {
  expect(about.task).toBeTruthy();
  expect(about.mistakes.length).toBeGreaterThan(1);
});

test("Satzgefüge: die Form, die im Satz steht, besteht (Person vom finiten Verb, nicht vom Partizip)", () => {
  const props: Props = {
    ...basis,
    modus: "zeitform",
    plaetze: ["vergangen"],
    zeitformen: [],
    eingabe: "tippen",
    gefuege: true,
  };
  let mehrzahl = 0;
  for (let seed = 1; seed <= 400; seed++) {
    const task = generate(seed, props);
    expect(check(task, task.verbform), `#${seed}: ${satzText(task)} → ${task.verbform}`).toBe(true);
    if (/(waren|hatten|wart|hattet|warst|hattest|waren|sind|haben)$/.test(task.verbform)) mehrzahl++;
  }
  expect(mehrzahl).toBeGreaterThan(0);
});
