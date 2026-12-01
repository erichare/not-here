# Fourteen-player story swarm — November 30, 2026

## Scope and evidence

Fourteen AI players used distinct personas and fresh, cwd-local saves in the real revised-edition CLI at `b8a0dd4c4ee44d9a9102b8136bc6f858b3e42b79`. Audio was disabled. Fifteen ending runs were completed: Player 14 reached Stranger on an initial route before completing Unwitnessed. Player 11 chose to spare the register and supplied a third Two Wrens report rather than a second Ash report. Every ending has at least one observed run.

Full reports and raw transcripts are under `/Users/erichare/Downloads/not-here-swarm-2026-11-30/`. These are AI story evaluations, not human reading-time, usability, accessibility, or audio-quality evidence.

| Ending | Rated reports | Emotional | Mystery | Voice | Pacing | Agency | Ending |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Two Wrens | 3 | 7.7 | 7.0 | 7.7 | 5.7 | 7.0 | 8.0 |
| Long Winter | 2 | 8.0 | 6.5 | 8.0 | 6.0 | 7.0 | 8.0 |
| Stranger | 2 | 8.0 | 7.0 | 8.0 | 6.0 | 7.0 | 8.0 |
| Sixth Bar | 2 | 8.5 | 8.0 | 8.0 | 6.0 | 7.5 | 8.0 |
| Wren, Again | 2 | 9.0 | 8.0 | 8.0 | 6.0 | 8.0 | 7.5 |
| Ash | 1 | 8.0 | 8.0 | 8.0 | 6.0 | 6.0 | 4.0 |
| Unwitnessed | 2 | 7.5 | 7.5 | 8.0 | 5.0 | 6.5 | 8.0 |
| **All final reports** | **14** | **8.07** | **7.36** | **7.93** | **5.79** | **7.07** | **7.64** |

## What to preserve

- Physical evidence and domestic behavior carry the mystery better than explanation: dry hair, undisturbed gravel, incompatible photographs, Sam's missing recorded voice, Moose, Tam's log, Wade's coat, and the memorial chairs.
- Ordinary records make outcomes concrete: a new register line, a mileage log, a co-credit, an unfinished sentence, or the wrong name entered as fact.
- Consequences remain specific. Stolen memories damage relationships rather than acting as collectible currency; the town's warmth can become coercion without becoming secretly evil.
- Wren's boundaries, Sam's honesty, Barb's practical care, Priya's precision, and the restrained early-bus and Unwitnessed endings.
- Ritual, food, work, music, and the register. Repetition needs editing, but removing these systems would remove the story's emotional machinery.
- The supernatural's partial ambiguity and the viability of honest routes without the letters. Do not restore stolen memories, redeem Wren Again, make Ash clean, or add a rescue to Unwitnessed.

## Ordered change plan

### 1. Repair the documentary and route spine

- Make the revised November 19 letter sequence canonical. The legacy November 17 effect still routes around the ordinary destination rewrite in `revised.ts`, producing incompatible second letters on November 22 and bypassing the Wren-message gate.
- Preserve a non-destructive refusal route. Closing the first drawer must not later force either reading or burning private correspondence.
- Restore the intended November 23 message route for players who know the truth, and make the sent reply persist.
- Correct terminal dates: November 28 for Stranger and Sixth Bar, November 25 morning after Ash, and no repeated November 19 morning after the letter insertion.
- Add regressions for read/declined letters, both mail outcomes, message delivery, and every terminal day/slot.

### 2. Correct route continuity before polishing prose

- Replace static fallback locations with narrowly scoped state-aware presentation for November 20, 22, 26, and 27, plus the post-potluck exile route. Resolve “Nothing ticks tonight” followed by a ticking-heater caption.
- Render the chosen name in Sam's November 21 travel-name scene; condition Barb's Frank callback on the actual question; stop recording a refused meal as eaten.
- Correct Sam's “seven years older than eighteen” contradiction and the conflicting account of who can finish Wren's song.
- Remove the duplicate boathouse arrival and consecutive “Sit down with Barb” gates. Align choice labels with outcomes, including the Wade light-first option and the opening water choice.
- Add table-driven presentation and route-memory tests. Existing checks prove that locations exist, not that they match the action.

### 3. Reallocate space from recaps to decisions and consequences

- Cut roughly 25–30% of low-information daily scaffolding, especially repeated supper/music/night summaries and one-option transitions. Retain repetition only when it adds evidence, a choice, a cost, or a changed relationship.
- Break Act Three's repeated document → confession → hum → returned-voice queue. Let evidence the player presents unlock or interrupt testimony; preserve the revelations while varying their form.
- Play currently summarized preparations where doing so adds agency: the repair choice, the public statement, and the isolated plan. Clarify that preparation consumes the remaining visits.
- Either support actions the prose explicitly advertises—telling Dianne, ending her winter, helping with milk—or remove the invitation. Do not add inert flags.
- Reallocate existing space rather than extending the whole game.

### 4. Make ending-specific, not uniform, additions

- **Two Wrens:** add at most one difficult exchange before the handclasp. Preserve the new register line and practical coexistence; do not turn it into a town apology.
- **Long Winter:** consider one ordinary encounter with the living Wren before the seasonal coda. Keep the modest domestic epilogue.
- **Stranger:** preserve the concise early-bus ending. For the post-arrival variant, separate disclosure from departure and allow one response from Wren.
- **Sixth Bar:** clarify the textual distinction between the open phrase and the rest. A composition minigame is an experiment supported by one player, not a swarm mandate.
- **Wren, Again:** give the living Wren one active beat before she leaves and dramatize the copy's final psychological step. Keep Dianne's supper continuation.
- **Ash:** add one human reckoning and a brief Wren-specific November 28 consequence. This is a single-run recommendation and needs another review.
- **Unwitnessed:** leave it concise and unexplained.

### 5. Humanize revised-edition pages after semantic decisions

- A **page** is one revised `Scene.id`, including its conditional prose variants. It is not a calendar day or source file.
- Preserve the original edition. Shared `scenes/day*.ts` and dialogue rules feed both editions, so revised-only text overlays are required rather than editing shared prose in place.
- Use Phrasly (`phrasly.ai`, reached from the requested `phrasely.ai` address) as a suggestion engine, one page at a time. Editors accept, reject, or revise its output; no unchecked batch replacement.
- Protect scene IDs, graph destinations, conditions, effects, stakes, cues, choice meaning, `@doc:`/`@line:` syntax, placeholders, dates, clue/consent/warning language, generated book text, and ambient captions.
- Preserve speaker voices: Barb's dryness, Sam's directness, Priya's precision, Dianne's controlling hospitality, Tam's road language, Wade's terseness, and Wren's boundaries.
- Cut second explanations after successful images; reduce repeated aphorisms, personification, tooth/held-breath imagery, and “not X, but Y” constructions. Do not delete every aphorism or behavioral tic: several are character-defining and independently praised.
- Restructure repetitive pages rather than synonym-spinning them. Humanize documents and climactic warnings only with manual contextual review.
- Verify that only approved text changed, then exercise all seven endings, read/declined letters, memories taken/refused, horn on/stopped, and defended/exiled routes in CLI and browser. Run type checking, the full test suite, story metrics, and the production build; confirm the original edition is unchanged.

## Verification baseline

- `pnpm story:metrics`: five route profiles completed; compassionate route 130 pages/16,326 prose words, detailed route 159 pages/21,738 prose words.
- `NODE_OPTIONS=--no-experimental-webstorage pnpm exec vitest run packages/story/src/revised.test.ts`: 22 tests passed.
- The repository was clean before this planning and dialogue pass.

## Humanization outcome

- Reviewed all **241 revised scene pages** and **70 reactive dialogue rules**. After two editorial passes, **194 pages have changes**: 484 paragraph replacements and 22 dialogue-rule replacements. Forty-seven pages remain intentionally unchanged.
- Reported Phrasly activity: **123 submission attempts and 103 reviewed outputs**. Rate limits, hCaptcha checks, stalled requests, and short-input failures interrupted batches. No Phrasly output was accepted verbatim; every accepted edit was manually reconciled with the source. Raw inputs, outputs, dispositions, and second-pass notes are under `/Users/erichare/Downloads/not-here-humanized-2026-11-30/`.
- Seven independent second-pass editors reviewed all 512 first-pass replacements and made 43 focused corrections. Six unnecessary overrides were removed, restoring the source text.
- The original scene and dialogue source files are unchanged. Revised-only overlays live in `packages/story/src/revised-prose/`; `content.ts` accepts optional rule text overrides and `revised.ts` applies the revised overlays.
- Page and meaningful-decision counts are unchanged. The compassionate route fell from 16,326 to 15,112 prose words (7.4%); the detailed route fell from 21,738 to 19,848 (8.7%). The larger structural reductions and route/ending changes in phases 1–4 above remain recommendations, not completed work.

## Final verification

- `pnpm typecheck`: passed across all eight typed workspace projects.
- `NODE_OPTIONS=--no-experimental-webstorage pnpm exec vitest run`: **67 files, 1,194 tests passed**.
- `pnpm build`: passed, including audio reproduction and the production web build.
- `pnpm story:metrics`: all five profiles completed with unchanged route page/decision counts.
- Real CLI tests cover all seven endings on the final text, plus the Unwitnessed rewind and original-save isolation.
- Production browser smoke test: opened the built game, skipped the intro, entered the beach and shore-road pages, and observed the revised overlay text in the web reader.
- `git diff --check`: passed. Build-generated audio matched the existing tracked files; no build artifacts entered the change set.
