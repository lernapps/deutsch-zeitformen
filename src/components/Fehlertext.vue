<script setup lang="ts">
// Fehlertext. Zuerst gebaut in lernapps/deutsch-zeitformen (src/components/Fehlertext.vue), E03 Zeitformen. Kopien
// nennen diese Herkunft. Ein Text als Reihe von Wortknöpfen; das Kind tippt Wörter an, die nicht passen, und
// schreibt zu jedem die richtige Form. Was falsch ist, legt die Aufgabe fest (Fehlertext.ts, Prop `quelle`).
// „Prüfen“, Rückmeldung und „Lösung zeigen“ zeichnet die Runtime.
import { computed, ref, useId, watch } from "vue";
import { generate, type Answer } from "./Fehlertext.ts";

const props = defineProps<{
  /** Woher der Text kommt: zeitform. @verbatim */
  quelle: string;
  /** Quelle zeitform: Zeitform des Textes. @verbatim */
  richtig?: string;
  /** Quelle zeitform: Zeitform der falschen Stellen. @verbatim */
  falsch?: string;
  /** Wie viele Sätze (3 bis 5). */
  saetze?: number;
  /** Höchstens so viele falsche Stellen. */
  fehler?: number;
  /** Ein Satz im Plusquamperfekt mit „vorher“, der richtig ist. */
  plusquam?: boolean;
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
const t = (key: string, werte: Record<string, string> = {}) =>
  (props.texte.find((x) => x.id === key)?.text ?? key).replace(/\{(\w+)\}/g, (_, k: string) => werte[k] ?? `{${k}}`);
/** Die angetippten Wörter in Textreihenfolge, mit der geschriebenen Form. */
const gewaehlt = ref<{ wort: number; text: string }[]>([]);

// Nur eine neue Aufgabennummer setzt die Eingabe zurück, nicht jede Neuberechnung von task (Regel K-README).
watch(
  () => props.seed,
  () => {
    gewaehlt.value = [];
  },
);

function melde(): void {
  emit("answer", gewaehlt.value.length > 0 ? gewaehlt.value.map((g) => ({ ...g })) : undefined);
}
function tippe(i: number): void {
  if (gewaehlt.value.some((g) => g.wort === i)) gewaehlt.value = gewaehlt.value.filter((g) => g.wort !== i);
  else gewaehlt.value = [...gewaehlt.value, { wort: i, text: "" }].sort((a, b) => a.wort - b.wort);
  melde();
}
const istGewaehlt = (i: number) => gewaehlt.value.some((g) => g.wort === i);
</script>

<template>
  <div class="fehlertext">
    <p class="ft-auftrag">{{ task.auftrag }}</p>
    <p class="ft-text" :aria-label="t('fehlertext.text')">
      <template v-for="(w, i) in task.woerter" :key="i"
        ><button v-if="w.antippbar" type="button" class="ft-wort" :aria-pressed="istGewaehlt(i)" @click="tippe(i)">
          <span v-if="istGewaehlt(i)" aria-hidden="true">➜ </span>{{ w.text }}</button
        ><span v-else>{{ w.text }}</span
        >{{ w.zeichen }}{{ " " }}</template
      >
    </p>
    <div v-if="gewaehlt.length > 0" class="ft-felder">
      <div v-for="g in gewaehlt" :key="g.wort" class="ft-feld">
        <label :for="`${id}-${g.wort}`">{{
          t("fehlertext.feld", {
            wort: task.woerter[g.wort]?.text ?? "",
            satz: String(task.woerter[g.wort]?.satz ?? ""),
          })
        }}</label>
        <input
          :id="`${id}-${g.wort}`"
          v-model="g.text"
          type="text"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          @input="melde"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.fehlertext {
  display: grid;
  gap: 0.75rem;
}
.ft-auftrag {
  margin: 0;
}
.ft-text {
  margin: 0;
  font-size: 1.1rem;
  line-height: 2.6;
}
.ft-wort {
  min-height: 2.75rem;
  padding: 0.2rem 0.35rem;
  font: inherit;
  color: var(--page-text);
  background: var(--page-surface);
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  cursor: pointer;
}
.ft-wort[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  border: 3px solid var(--page-text);
}
.ft-felder {
  display: grid;
  gap: 0.75rem;
}
.ft-feld {
  display: grid;
  gap: 0.35rem;
  max-width: 24rem;
}
.ft-feld input {
  min-height: 2.75rem;
  padding: 0.35rem 0.5rem;
  font: inherit;
  color: var(--page-text);
  background: var(--page-background);
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
}
</style>
