<script setup lang="ts">
// Verbtabelle. Eigene Komponente von E03 Zeitformen (lernapps/deutsch-zeitformen, src/components/Verbtabelle.vue),
// kein gemeinsames Konzept. Eine Tabelle mit den Stammformen eines Verbs oder seinen Formen in allen Personen; in
// den Lücken schreibt das Kind, im Modus sortieren wählt es stark oder schwach. Die Logik ist in Verbtabelle.ts;
// „Prüfen“, Rückmeldung und „Lösung zeigen“ zeichnet die Runtime.
import { computed, nextTick, ref, useId, watch } from "vue";
import { generate, type Answer } from "./Verbtabelle.ts";

const props = defineProps<{
  /** luecke, sortieren oder konjugieren. @verbatim */
  modus: string;
  /** Die Spalten der Stammformen: inf, praet, partizip2, hilfsverb. @verbatim */
  spalten?: string[];
  /** Welche Spalten eine Lücke haben dürfen. @verbatim */
  luecken?: string[];
  /** Welche Verben vorkommen: stark, schwach, gemischt. @verbatim */
  klassen?: string[];
  /** Nur diese Verben (ids). @verbatim */
  auswahl?: string[];
  /** Diese Verben (ids) nie fragen. @verbatim */
  ohne?: string[];
  /** Modus konjugieren: die Zeitformen als Spalten; die letzte hat die Lücken. @verbatim */
  zeitformen?: string[];
  /** Die Verben der Wortliste (src/data/verben.yaml). */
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
const eingaben = ref<string[]>([]);
const wahl = ref("");
const knoepfe = ref<HTMLButtonElement[]>([]);

// Nur eine neue Aufgabennummer setzt die Eingabe zurück, nicht jede Neuberechnung von task (Regel K-README).
watch(
  () => props.seed,
  () => {
    eingaben.value = task.value.richtig.map(() => "");
    wahl.value = "";
  },
  { immediate: true },
);

/** Die Nummer der Lücke in einer Zelle (Reihenfolge der Tabelle). */
const lueckenNummer = computed(() => {
  const m = new Map<string, number>();
  let n = 0;
  task.value.zeilen.forEach((z, zi) =>
    z.zellen.forEach((c, ci) => {
      if (c.luecke) m.set(`${zi}.${ci}`, n++);
    }),
  );
  return m;
});
const feldName = (zi: number, ci: number) => {
  const z = task.value.zeilen[zi];
  const spalte = task.value.modus === "konjugieren" ? task.value.kopf[ci + 1] : task.value.kopf[ci];
  return z?.name ? `${spalte ?? ""}, ${z.name}` : (spalte ?? "");
};
function melde(): void {
  if (task.value.modus === "sortieren") emit("answer", wahl.value ? [wahl.value] : undefined);
  else emit("answer", eingaben.value.some((e) => e.trim()) ? [...eingaben.value] : undefined);
}
async function taste(e: KeyboardEvent, x: string): Promise<void> {
  const d = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key];
  if (!d) return;
  e.preventDefault();
  const liste = task.value.optionen.map((o) => o.id);
  const n = liste[(liste.indexOf(x) + d + liste.length) % liste.length] ?? x;
  wahl.value = n;
  melde();
  await nextTick();
  knoepfe.value.find((b) => b.dataset["wert"] === n)?.focus();
}
</script>

<template>
  <div class="verbtabelle">
    <p class="vt-auftrag">{{ task.auftrag }}</p>
    <div class="vt-rahmen">
      <table class="vt-tabelle">
        <thead>
          <tr>
            <th v-for="(k, i) in task.kopf" :key="i" scope="col">{{ k }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(z, zi) in task.zeilen" :key="zi">
            <th v-if="z.name" scope="row">{{ z.name }}</th>
            <td v-for="(c, ci) in z.zellen" :key="ci" :class="{ 'vt-luecke': c.luecke }">
              <template v-if="c.luecke">
                <label class="vt-sr" :for="`${id}-${zi}-${ci}`">{{ feldName(zi, ci) }}</label>
                <input
                  :id="`${id}-${zi}-${ci}`"
                  v-model="eingaben[lueckenNummer.get(`${zi}.${ci}`) ?? 0]"
                  type="text"
                  autocomplete="off"
                  autocapitalize="off"
                  spellcheck="false"
                  @input="melde"
                />
              </template>
              <template v-else>{{ c.text }}</template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="task.optionen.length > 0" class="vt-wahl" role="radiogroup" :aria-label="task.auftrag">
      <button
        v-for="(o, i) in task.optionen"
        :key="o.id"
        ref="knoepfe"
        type="button"
        role="radio"
        :data-wert="o.id"
        :aria-checked="wahl === o.id"
        :tabindex="wahl ? (wahl === o.id ? 0 : -1) : i === 0 ? 0 : -1"
        @click="
          wahl = o.id;
          melde();
        "
        @keydown="taste($event, o.id)"
      >
        <span v-if="wahl === o.id" aria-hidden="true">➜ </span>{{ o.text }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.verbtabelle {
  display: grid;
  gap: 0.75rem;
}
.vt-auftrag {
  margin: 0;
}
.vt-rahmen {
  max-width: 100%;
}
.vt-tabelle {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}
.vt-tabelle th,
.vt-tabelle td {
  border: 1px solid var(--page-border);
  padding: 0.4rem;
  text-align: left;
  overflow-wrap: anywhere;
  vertical-align: middle;
}
.vt-tabelle th {
  font-size: 0.85rem;
  color: var(--page-muted);
}
.vt-luecke {
  background: var(--page-surface);
}
.vt-luecke input {
  width: 100%;
  box-sizing: border-box;
  min-height: 2.75rem;
  padding: 0.3rem 0.4rem;
  font: inherit;
  color: var(--page-text);
  background: var(--page-background);
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
}
.vt-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.vt-wahl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.vt-wahl button {
  min-height: 2.75rem;
  padding: 0.35rem 1rem;
  font: inherit;
  color: var(--page-text);
  background: var(--page-surface);
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  cursor: pointer;
}
.vt-wahl button[aria-checked="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  border: 3px solid var(--page-text);
}
</style>
