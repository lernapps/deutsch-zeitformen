# Skizzen: Zeitstrahl, Verbtabelle, Fehlertext

Farben, Schrift und Knöpfe kommen von der Runtime (`--page-*`). „Prüfen“, Rückmeldung und „Lösung zeigen“ zeichnet
die Runtime. Vorlage für den Zeitstrahl: Mockup K-12 (`docs/konzepte/mockups/K-12-zeitstrahl.html`, Branch
`konzepte/deutsch` von lernapps/app-templates).

## Zeitstrahl, Modus `platz` (Kap. 2, Seite „Der Zeitstrahl“)

1. **Start.** Auftrag „Wo liegt das Geschehen? Wähl den Platz auf dem Strahl.“ Darunter der Satz, Zeitangabe und
   Verbform noch nicht hervorgehoben: „Gestern sang der Toaster in der Badewanne.“

   ```
                          jetzt
                            ▼
   ──[ vor dem Jetzt ]──[  jetzt  ]──[ nach dem Jetzt ]──▶
   früher                                          später
   ```
   Offen sind nur die Plätze aus `plaetze`; geschlossene sind unsichtbar (Platz bleibt frei, damit der Strahl gleich
   aussieht). Mit `immer` liegt unter dem Strahl ein Band über die ganze Breite: [ immer ].
2. **Platz wählen.** Klick, Leertaste oder Pfeiltasten (Radiogruppe): Der Platz bekommt Rahmen, Häkchen „✓“ und eine
   Marke auf dem Strahl.
3. **„Prüfen“.** Falsch: „‚gestern‘ und ‚sang‘ zeigen: Das liegt vor dem Jetzt.“ Erst jetzt dürfte die Runtime die
   Lösung zeigen; die Komponente verrät nichts.

Mit `bezug`: Ein zweiter Pfeil „dann“ steht über `vergangen` (Kap. 3) oder über `zukunft` (Kap. 4). Plätze dann
fünf: noch früher · vor dem Jetzt · jetzt · vor dem Dann · nach dem Jetzt (Reihenfolge: vorvergangen, vergangen,
jetzt, vorzukunft, zukunft). 360 px: Strahl bleibt waagrecht, Namen brechen in zwei Zeilen.

## Zeitstrahl, Modus `zeitform`

1. Ein Platz ist fest markiert (gefüllt, nicht wählbar), z. B. „vor dem Jetzt“. Darunter ein Satzrahmen mit Lücke und
   dem Verb im Infinitiv: „Gestern ______ die Ente nach Paris. (fliegen)“.
2. Je nach Seite: Angebote der Zeitformen (Radiogruppe: Präsens, Präteritum, Perfekt …) oder ein Tippfeld mit Label
   „Verbform“. Mehrteilige Formen in einem Feld („ist geflogen“); im Satz ist die Lücke dann zweigeteilt angedeutet.
3. „Prüfen“: Präteritum und Perfekt gelten beide für „vor dem Jetzt“, außer die Aufgabe nennt eine Textsorte
   („Schreib es wie in einer Geschichte“ → nur Präteritum). Falsch: „‚ist geflogt‘: ‚fliegen‘ ist stark, das Partizip
   II heißt ‚geflogen‘.“ oder „‚hat geflogen‘: Die Ente bewegt sich von einem Ort zum anderen: ‚sein‘.“

## Zeitstrahl, Modus `reihenfolge` (Kap. 5)

1. Satzgefüge: „Die Tomaten applaudierten, nachdem der Kühlschrank gesungen hatte.“ Beide Geschehen als Karten:
   [A die Tomaten applaudierten] [B der Kühlschrank hatte gesungen].
2. Frage: „B geschah … A.“ Angebote: vorher · gleichzeitig · nachher (Radiogruppe).
3. „Prüfen“. Falsch: Rückmeldung legt beide auf den Strahl (als Text und Marke): „‚hatte gesungen‘ ist
   Plusquamperfekt. Was vorher geschah, steht eine Stufe weiter links.“

## Verbtabelle

```
| Infinitiv | Präteritum | Partizip II | Hilfsverb |
| schwimmen | [______]   | geschwommen | ist       |
```
- `luecke`: genau eine Zelle ist ein Tippfeld (Label „Präteritum von schwimmen“). Falsch „schwimmte“: „‚schwimmen‘
  ändert den Vokal: schwamm, geschwommen. Es ist ein starkes Verb.“
- `sortieren`: Zeile mit Infinitiv und Präteritum (er sang). Zwei Knöpfe „stark“ / „schwach“ (Radiogruppe).
- `konjugieren`: Tabelle Person × Form (ich, du, er/sie/es, wir, ihr, sie), Zeitform als Überschrift der Spalte,
  2–3 Zellen als Tippfelder. Falsch „du sangest“: „Im Präteritum: du sang-st, ohne e.“

## Fehlertext (Kap. 5)

1. Text aus 3–5 Sätzen als Wortknöpfe (fließend umbrechend). Auftrag: „Die Geschichte steht im Präteritum. Zwei
   Verben rutschen ins Präsens. Tipp sie an und schreib die richtige Form.“
2. Angetipptes Wort: Rahmen, Häkchen, darunter ein Tippfeld mit Label „Richtige Form für ‚rennt‘“. Noch einmal tippen
   hebt die Wahl auf.
3. „Prüfen“: alle Stellen gefunden, keine richtige angetippt, jede Form richtig. Falsch: „Satz 3: ‚rennt‘ steht im
   Präsens. Der Text steht im Präteritum.“ Bei nicht gefundener Stelle nur grob: „Eine Stelle fehlt noch.“

Tastatur: alles mit Tab, Enter, Leertaste; Wortknöpfe sind `aria-pressed`. Screenreader: Strahl als Gruppe
„Zeitstrahl“, jeder Platz sagt Namen und ob „jetzt“ oder „dann“ dort steht.
