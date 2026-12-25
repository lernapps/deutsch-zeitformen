<script setup lang="ts">
// K-12 Zeitstrahl. Zuerst gebaut in lernapps/deutsch-zeitformen (src/components/Zeitstrahl.vue), nach
// docs/konzepte/K-12-zeitstrahl.md und dem Mockup K-12 im Branch konzepte/deutsch von lernapps/app-templates. Kopien
// nennen diese Herkunft. Ein waagrechter Strahl mit festen Plätzen; der Pfeil „jetzt“ steht fest, der Pfeil „dann“
// nur, wenn `bezug` ihn zeigt. Die Logik ist in Zeitstrahl.ts; „Prüfen“, Rückmeldung und „Lösung zeigen“ zeichnet
// die Runtime.
import { computed, nextTick, ref, useId, watch } from "vue";
import { generate, REIHE, type Answer } from "./Zeitstrahl.ts";

const props = defineProps<{
  /** platz, zeitform oder reihenfolge. @verbatim */
  modus: string;
  /** Die offenen Plätze: vorvergangen, vergangen, jetzt, vorzukunft, zukunft, immer. @verbatim */
  plaetze: string[];
  /** Wo der Pfeil „dann“ steht: vergangen oder zukunft; ohne: kein Pfeil „dann“. @verbatim */
  bezug?: string;
  /** Die Zeitformen der Sätze (platz) oder zur Wahl (zeitform). @verbatim */
  zeitformen: string[];
  /** Modus zeitform: zeitform, form oder tippen. @verbatim */
  eingabe?: string;
  /** Modus zeitform: geschichte, gespraech oder wechsel (je Aufgabe eins davon). @verbatim */
  textsorte?: string;
  /** Sätze mit „wohl“ oder „sicher“ mischen. */
  vermutung?: boolean;
  /** Modus zeitform: nur die Zeitformen aus `zeitformen` gelten. */
  streng?: boolean;
  /** Modus zeitform: Lücke im Nebensatz eines Satzgefüges. */
  gefuege?: boolean;
  /** Die ids der Baupläne, aus denen die Sätze kommen. @verbatim */
  plaene: string[];
  /** Zeitangaben mit Platz (src/data/zeitangaben.yaml). */
  zeitangaben: { id: string; text: string; woerter: string[]; platz: string; dann?: boolean; signal?: boolean }[];
  /** Wortlisten und Baupläne des Satzbaukastens (src/data/). */
  nomen: { id: string; grund: string; genus: string; plural?: string; genSg: string; obl?: string; gruppe: string }[];
  verben: {
    id: string;
    inf: string;
    du?: string;
    er?: string;
    praesens?: string[];
    valenz: string[];
    subjekt: string[];
    akk?: string[];
    dat?: string[];
    lage?: string;
    satz?: string;
    praet?: string;
    partizip2?: string;
    hilfsverb?: string;
    klasse?: string;
    trennbar?: string;
  }[];
  adjektive: {
    id: string;
    grund: string;
    komp: string;
    sup: string;
    attr?: string;
    attributiv?: boolean;
    gruppen: string[];
  }[];
  adverbien: { id: string; wort: string; art: string; komp?: string; sup?: string; verwandt?: boolean }[];
  praepositionen: {
    id: string;
    wort: string;
    fall: string;
    gruppen: string[];
    verschmilzt?: string[];
    plural?: boolean;
  }[];
  konjunktionen: { id: string; wort: string; art: string; bedeutung: string; meiden?: boolean; braucht?: string }[];
  bauplaene: {
    id: string;
    satzart: string;
    verbstellung: string;
    zeitform: string;
    verb?: { ids?: string[]; lage?: string; satz?: string };
    verbunden?: { art: string; bedeutung?: string[]; teile: string[] };
    relativ?: { an: string; teil: string };
    absurd?: number;
    glieder: {
      rolle: string;
      form: string[];
      fall?: string;
      praep?: string[];
      genitiv?: number;
      begleiter?: string[];
      adjektiv?: number;
      numerus?: string[];
      person?: number[];
      gruppe?: string[];
      adverbart?: string[];
      vielleicht?: number;
      stufe?: string[];
      vergleich?: number;
      pronomen?: string;
      bezug?: string;
      infinitiv?: number;
    }[];
  }[];
  /** Die Texte der App für Kinder (src/data/meldungen.yaml). */
  texte: { id: string; text: string }[];
  /** Die Aufgabennummer, die der Explainer gibt. */
  seed: number;
  /** Ob der Explainer die Antwort geprüft hat. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const id = useId();
const t = (key: string) => props.texte.find((x) => x.id === key)?.text ?? key;
const gewaehlt = ref("");
const getippt = ref("");
const knoepfe = ref<HTMLButtonElement[]>([]);

// Nur eine neue Aufgabennummer setzt die Eingabe zurück, nicht jede Neuberechnung von task (Regel K-README).
watch(
  () => props.seed,
  () => {
    gewaehlt.value = "";
    getippt.value = "";
  },
);

/** Die Spalten des Strahls: drei ohne „dann“, sonst fünf. */
const spalten = computed(() => {
  const alle = task.value.plaetze.concat([task.value.platz]);
  const fuenf = !!task.value.bezug || alle.some((p) => p === "vorvergangen" || p === "vorzukunft");
  return fuenf ? REIHE : REIHE.filter((p) => p !== "vorvergangen" && p !== "vorzukunft");
});
const dannSpalte = computed(() =>
  task.value.bezug === "vergangen" ? "vergangen" : task.value.bezug === "zukunft" ? "zukunft" : "",
);
const fest = computed(() => task.value.modus === "zeitform");
const offen = (p: string) => (fest.value ? p === task.value.platz : task.value.plaetze.includes(p as never));
/** Im Modus zeitform: die anderen Plätze des Kapitels, sichtbar, aber nicht markiert. */
const sichtbar = (p: string) => fest.value && p !== task.value.platz && task.value.offen.includes(p as never);
const band = computed(() => (fest.value ? task.value.platz === "immer" : task.value.plaetze.includes("immer")));
/** Die wählbaren Plätze in der Reihenfolge der Tastatur: links nach rechts, dann das Band. */
const reihe = computed(() => [...spalten.value.filter((p) => offen(p)), ...(band.value ? ["immer"] : [])]);

function platzLabel(p: string): string {
  const teile = [t(`platz.${p}`)];
  if (p === "jetzt") teile.push(t("pfeil.hier.jetzt"));
  // Der Pfeil „dann“ steht auf der Grenze zwischen dem Platz davor und seiner Spalte.
  const i = dannSpalte.value ? spalten.value.indexOf(dannSpalte.value) : -1;
  const grenze = p === dannSpalte.value ? "pfeil.nach.dann" : p === spalten.value[i - 1] ? "pfeil.vor.dann" : "";
  if (grenze) teile.push(t(grenze) + (task.value.dannName ? ` (${task.value.dannName})` : ""));
  return teile.join(", ");
}
function melde(): void {
  if (task.value.modus === "platz") emit("answer", gewaehlt.value || undefined);
  else if (task.value.optionen.length > 0) emit("answer", gewaehlt.value || undefined);
  else emit("answer", getippt.value.trim() ? getippt.value : undefined);
}
function waehle(x: string): void {
  gewaehlt.value = x;
  melde();
}
async function taste(e: KeyboardEvent, liste: string[], x: string): Promise<void> {
  const d = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key];
  if (!d) return;
  e.preventDefault();
  const i = liste.indexOf(x);
  const n = liste[(i + d + liste.length) % liste.length] ?? x;
  waehle(n);
  await nextTick();
  knoepfe.value.find((b) => b.dataset["wert"] === n)?.focus();
}
const tab = (liste: string[], x: string) =>
  gewaehlt.value ? (gewaehlt.value === x ? 0 : -1) : liste[0] === x ? 0 : -1;
</script>

<template>
  <div class="zeitstrahl">
    <p class="zs-auftrag">{{ task.auftrag }}</p>
    <div v-if="task.modus !== 'reihenfolge'" class="zs-strahl" :style="{ '--n': spalten.length }">
      <div class="zs-reihe zs-pfeile" aria-hidden="true">
        <span v-for="p in spalten" :key="p" class="zs-pfeilplatz">
          <span v-if="p === 'jetzt'" class="zs-pfeil">{{ t("pfeil.jetzt") }}</span>
          <span v-else-if="p === dannSpalte" class="zs-pfeil zs-dannpfeil"
            >{{ t("pfeil.dann")
            }}<template v-if="task.dannName"
              ><br /><span class="zs-dannname">({{ task.dannName }})</span></template
            ></span
          >
        </span>
      </div>
      <div
        :role="fest ? 'img' : 'radiogroup'"
        :aria-label="fest ? `${t('strahl.name')}, ${t('fester.platz')}: ${t(`platz.${task.platz}`)}` : t('strahl.name')"
      >
        <div class="zs-reihe zs-linie">
          <template v-for="p in spalten" :key="p">
            <span v-if="fest && offen(p)" class="zs-platz zs-fest">{{ t(`platz.${p}`) }}</span>
            <button
              v-else-if="!fest && offen(p)"
              ref="knoepfe"
              type="button"
              class="zs-platz"
              role="radio"
              :data-wert="p"
              :aria-checked="gewaehlt === p"
              :aria-label="platzLabel(p)"
              :tabindex="tab(reihe, p)"
              @click="waehle(p)"
              @keydown="taste($event, reihe, p)"
            >
              <span v-if="gewaehlt === p" aria-hidden="true">➜ </span>{{ t(`platz.${p}`) }}
            </button>
            <span v-else-if="sichtbar(p)" class="zs-platz zs-anderer" aria-hidden="true">{{ t(`platz.${p}`) }}</span>
            <span v-else class="zs-platz zs-zu" aria-hidden="true"></span>
          </template>
        </div>
        <div v-if="band" class="zs-band">
          <span v-if="fest" class="zs-platz zs-fest zs-bandknopf">{{ t("band.immer") }}</span>
          <button
            v-else
            ref="knoepfe"
            type="button"
            class="zs-platz zs-bandknopf"
            role="radio"
            data-wert="immer"
            :aria-checked="gewaehlt === 'immer'"
            :aria-label="t('band.immer')"
            :tabindex="tab(reihe, 'immer')"
            @click="waehle('immer')"
            @keydown="taste($event, reihe, 'immer')"
          >
            <span v-if="gewaehlt === 'immer'" aria-hidden="true">➜ </span>{{ t("band.immer") }}
          </button>
        </div>
      </div>
      <div class="zs-enden" aria-hidden="true">
        <span>{{ t("strahl.frueher") }}</span
        ><span>{{ t("strahl.spaeter") }}</span>
      </div>
    </div>

    <p v-if="task.dannSatz" class="zs-dann">
      <span class="zs-dann-marke">{{ t("pfeil.dann") }}</span> {{ task.dannSatz }}
    </p>
    <p class="zs-satz">
      <template v-for="(s, i) in task.stuecke" :key="i"
        ><template v-if="i > 0 && !/^[.,!?]$/.test(s.text)">{{ " " }}</template
        ><span v-if="s.luecke" class="zs-luecke"
          ><span class="zs-sr">{{ t("luecke") }}</span
          ><span aria-hidden="true">______</span></span
        ><span v-else-if="s.signal && checked" class="zs-signal">{{ s.text }}</span
        ><template v-else>{{ s.text }}</template></template
      ><template v-if="task.verb && task.modus === 'zeitform'">{{ " " }}({{ task.verb }})</template>
    </p>

    <div
      v-if="task.optionen.length > 0"
      class="zs-wahl"
      role="radiogroup"
      :aria-label="task.modus === 'reihenfolge' ? task.auftrag : t('eingabe.form')"
    >
      <button
        v-for="o in task.optionen"
        :key="o.id"
        ref="knoepfe"
        type="button"
        role="radio"
        :data-wert="o.id"
        :aria-checked="gewaehlt === o.id"
        :tabindex="
          tab(
            task.optionen.map((x) => x.id),
            o.id,
          )
        "
        @click="waehle(o.id)"
        @keydown="
          taste(
            $event,
            task.optionen.map((x) => x.id),
            o.id,
          )
        "
      >
        <span v-if="gewaehlt === o.id" aria-hidden="true">➜ </span>{{ o.text }}
      </button>
    </div>
    <div v-else-if="task.modus === 'zeitform'" class="zs-tippen">
      <label :for="`${id}-form`">{{ t("eingabe.form") }}</label>
      <input
        :id="`${id}-form`"
        v-model="getippt"
        type="text"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        :aria-describedby="task.mehrteilig || task.hinweis ? `${id}-hinweis` : undefined"
        @input="melde"
      />
      <p v-if="task.mehrteilig || task.hinweis" :id="`${id}-hinweis`" class="zs-hinweis">{{ t("eingabe.hinweis") }}</p>
    </div>
  </div>
</template>

<style scoped>
.zeitstrahl {
  display: grid;
  gap: 0.75rem;
}
.zs-auftrag,
.zs-dann,
.zs-satz,
.zs-hinweis {
  margin: 0;
}
.zs-satz {
  font-size: 1.15rem;
  line-height: 1.6;
}
.zs-dann {
  border-left: 3px solid var(--page-border);
  padding-left: 0.5rem;
}
.zs-dann-marke {
  font-weight: 700;
  border: 2px solid var(--page-text);
  border-radius: 0.3rem;
  padding: 0 0.3rem;
}
.zs-signal {
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}
.zs-luecke {
  font-weight: 700;
}
.zs-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.zs-strahl {
  display: grid;
  gap: 0.25rem;
}
.zs-reihe {
  display: grid;
  grid-template-columns: repeat(var(--n, 5), minmax(0, 1fr));
  gap: 0.25rem;
  text-align: center;
}
.zs-pfeile {
  font-size: 0.85rem;
  font-weight: 700;
  min-height: 2.6rem;
  align-items: end;
}
.zs-pfeil {
  display: inline-block;
  line-height: 1.1;
}
.zs-pfeil::after {
  content: "▼";
  display: block;
}
.zs-dannpfeil {
  /* Auf die Grenze zwischen den Plätzen: „vor dem Dann“ endet hier. */
  position: relative;
  left: -50%;
  color: var(--page-muted);
}
.zs-pfeil {
  max-width: 100%;
}
.zs-dannname {
  font-size: 0.75rem;
  font-weight: 400;
  hyphens: auto;
  overflow-wrap: anywhere;
}
.zs-linie {
  position: relative;
  padding: 0.35rem 0;
}
.zs-linie::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0.6rem;
  top: 50%;
  border-top: 3px solid var(--page-text);
}
.zs-linie::after {
  content: "";
  position: absolute;
  right: 0;
  top: calc(50% - 0.45rem);
  border: 0.45rem solid transparent;
  border-left: 0.65rem solid var(--page-text);
  border-right: 0;
}
.zs-platz {
  position: relative;
  z-index: 1;
  min-height: 2.75rem;
  padding: 0.35rem 0.15rem;
  font: inherit;
  font-size: 0.85rem;
  line-height: 1.2;
  color: var(--page-text);
  background: var(--page-surface);
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  overflow-wrap: anywhere;
  hyphens: auto;
  cursor: pointer;
}
.zs-platz[aria-checked="true"],
.zs-fest {
  background: var(--page-accent);
  color: var(--page-on-accent);
  border: 3px solid var(--page-text);
}
.zs-fest {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: default;
}
.zs-zu {
  visibility: hidden;
}
.zs-anderer {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--page-muted);
  border-style: dashed;
  cursor: default;
}
.zs-band {
  display: grid;
}
.zs-bandknopf {
  width: 100%;
  border-style: dashed;
}
.zs-bandknopf[aria-checked="true"] {
  border-style: solid;
}
.zs-enden {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: var(--page-muted);
}
.zs-wahl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.zs-wahl button {
  min-height: 2.75rem;
  padding: 0.35rem 0.75rem;
  font: inherit;
  color: var(--page-text);
  background: var(--page-surface);
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  cursor: pointer;
}
.zs-wahl button[aria-checked="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  border: 3px solid var(--page-text);
}
.zs-tippen {
  display: grid;
  gap: 0.35rem;
  max-width: 24rem;
}
.zs-tippen input {
  min-height: 2.75rem;
  padding: 0.35rem 0.5rem;
  font: inherit;
  color: var(--page-text);
  background: var(--page-background);
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
}
.zs-hinweis {
  font-size: 0.85rem;
  color: var(--page-muted);
}
@media (max-width: 30rem) {
  .zs-reihe {
    gap: 0.12rem;
  }
  .zs-platz {
    font-size: 0.72rem;
    padding: 0.3rem 0.05rem;
    overflow-wrap: normal;
    hyphens: manual;
  }
}
</style>
