# `/learn` foundation — engineering review handoff

Status: **`READY_FOR_MANUAL_TEST` for the local foundation only**. The 24-topic backlog and complete Beginner/Medium/High-level teaching paths remain planned; this work has not been deployed or manually accepted.

## Scope

- `/learn` landing plus three static workspace entry routes, Learn header navigation, truthful current shared-snapshot summary, existing Guide/Flow/Practice links and responsive styling.
- Independent versioned, validated last-used preference with recoverable storage notices and passive direct-route behavior; one existing simulator and existing learning/quiz/theme state remain independent.
- Narrow passive-navigation repairs: Guide entry cannot pause playback; explicit Guide Read stops after one record even if Guide unmounts before the tick; entering Practice hub does not select a category. No Kafka engine or new dependency was added.
- [Wireframes and future design](../../docs/LEARNING_WORKSPACE_UI.md) distinguish the entry screens from complete curricula and later Practice upgrades.

## Fresh gate on the final source

| Check | Result |
| --- | --- |
| `npm test` in `kafkalab/` | PASS: 21 files, 230 tests |
| `npm run lint` | PASS |
| `npm run build` | PASS: static `/learn`, `/learn/beginner`, `/learn/medium`, `/learn/high-level` generated; existing `/`, `/guide`, `/practice` routes remain |
| `npm run typecheck` | PASS (after build) |
| `git diff --check` | PASS |
| Changed Markdown relative links | PASS: 24 changed Markdown files, zero missing local targets; local anchors checked |
| Fresh independent read-only review and re-review | PASS: initial P1 Guide unmount race repaired; two P2 clarity issues repaired; final **P0 = 0, P1 = 0, actionable P2 = 0**. Reviewer did not independently rerun the test/build gate or browser checks. |

## Manual continuation

Perform **only the first five foundation bullets** in [manual section 18](../../docs/MANUAL_TEST_CHECKLIST.md#18-three-learning-modes--proposed): route/direct-link/keyboard and Flow view navigation; state isolation during live switching; Guide one-record and Practice entry behavior; preference reload/error recovery; desktop/320px/390px in both themes with reduced motion. Record pass/fail evidence. All five remain **unchecked**; no visual, browser, mobile, screen-reader, or user acceptance is claimed here. Full lesson/chart/Practice criteria below those five are later slices, not foundation failures.
