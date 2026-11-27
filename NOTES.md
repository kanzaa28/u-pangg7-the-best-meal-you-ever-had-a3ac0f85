# NOTES — The Best Meal You Ever Had

## The winning sentence

> The nasi padang stall by the bus terminal served rendang so dark and rich my brother licked the banana leaf clean, then asked the auntie for the recipe and got handed a broom instead.

- Characters: **183** (gate: 1–200, no trailing newline)
- Bytes: **183** (plain ASCII)
- sha256 of `/output/entry.txt`: `9a0be98df6701a3ea69ecd92eeee48e2bf63f1b35c5c140f21147280a0aab477`
- Determinism: `main.ts` run twice, byte-identical output both runs (same sha256).
- `main.ts` fails loudly if the sentence ever leaves the 1–200 character range.
- No network calls, no external dependencies (Node built-ins only).

## Revision (lessons.md rule 11 — write, then revise before bundling)

- First write: "...served rendang so rich my brother licked the banana leaf clean..."
  (174 chars).
- Revision: added "dark and" — "...served rendang so dark and rich..." (183 chars).
  The dark colour is the hallmark of slow-cooked rendang and adds a concrete visual
  to the judge's criterion 2 (named dish, place, texture, smell, one specific moment)
  without costing the causal chain ("so ... my brother licked...").

## Why it passes screening (judge brief, in the judge's own order)

1. **On-subject** — squarely the best meal ever had: one meal, one stall, one dish.
2. **Concrete** — named dish (rendang), a place (nasi padang stall by the bus
   terminal), a texture (dark, slow-cooked, leaf-licking rich), one specific moment
   (the broom instead of the recipe). No general praise anywhere.
3. **True to one person's memory** — a family scene with named roles (my brother,
   the auntie) that nobody else could have written; not a stock line.
4. **One clean sentence, reads aloud well, no cliché** — no "melted in my mouth",
   no "to die for", no list of courses bolted on. One breath, one scene, one turn.
5. **Lands with an ending that stays** — double twist, second twist a real
   consequence on a specific person: my brother is handed a broom instead of the
   recipe. The reader remembers the broom.

## Candidates drafted and self-scored (screening question only: would a cold reader feel the meal is real and memorable in one reading?)

Winner: **D** (revised once after first write — see "Revision" above).

- **A (168 chars)** "The rendang at my grandmother's house in Padang was so dark and slow-cooked that the beef fell apart when my uncle reached for it, and he ate the whole pot standing up." — **6/10.** Concrete (rendang, Padang, grandmother's house) and the turn lands on my uncle, but "ate the whole pot" is hyperbolic and the setup runs long before the payoff.
- **B (167 chars)** "A street vendor in Yogyakarta handed me sate ayam still smoking off the charcoal, and I burned my tongue so badly I ordered a second stick before the first one cooled." — **6/10.** Good concrete opening (sate ayam, charcoal smoke), but "burned my tongue" is a familiar trope and the consequence lands on the speaker alone, not on another person.
- **C (154 chars)** "My mother fried ikan gurame until the skin crackled like paper, and my father, who never eats fish, took the head, the tail, and the last spoon of sambal." — **8/10.** Strongest warmth: the contradiction (a father who never eats fish takes the head, tail and last sambal) is sharp and feels like a true family memory. Loses to D: one twist only, and the ending is a list of three items rather than a single image that stays.
- **D (174 chars, revised to 183)** "The nasi padang stall by the bus terminal served rendang so dark and rich my brother licked the banana leaf clean, then asked the auntie for the recipe and got handed a broom instead." — **9/10. WINNER.** The only candidate with a double twist whose second twist is a real consequence on a specific person (my brother gets a broom, not the recipe). Named dish + place + texture + one moment, self-contained, no explanation, no cliché.
- **E (164 chars)** "At a warung in Bandung, the mie kocok arrived with the broth still trembling, and my sister, who had sworn she was not hungry, finished my bowl and ordered her own." — **7/10.** Good concrete scene (mie kocok, trembling broth) and the turn lands on my sister, but "swore she wasn't hungry, then ate it" is a familiar shape with an expected payoff.

## Rejected shapes

- No in-jokes about our own history (no gas bill, no $30 trading loss) — the cold
  screening judge has no context for them (lessons.md rule 17).
- No explanatory clause ("which means...", dash-restatements) — the sentence must
  BE the memory, not describe it.
- No generic praise ("the best thing I ever tasted", "melted in my mouth") — the
  judge's criterion 2 kills general praise outright.
