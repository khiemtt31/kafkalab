# First implementation slice — learning workspace foundation

Status: **`READY_FOR_MANUAL_TEST` for the local foundation only** — 230 tests, lint, build and typecheck pass; [fresh independent re-review](../.agents/review/LEARNING_WORKSPACE_FOUNDATION_REVIEW.md) has zero P0/P1/actionable P2 findings. Browser/user acceptance is pending; not deployed. This is **not** approval to implement all 24 improvements at once. The UI descriptions in [LEARNING_WORKSPACE_UI.md](LEARNING_WORKSPACE_UI.md) are the broader design; [LEARNING_MODES.md](LEARNING_MODES.md) owns shared behavior.

## Bounded code ownership

- Add static App Router pages `/learn`, `/learn/beginner`, `/learn/medium`, `/learn/high-level` under `kafkalab/src/app/learn/`; preserve `/`, `/guide`, `/practice` and `/customize` 404.
- Extend the shared header with one **Learn** link and active-route semantics. Keep Flow, Guide, Practice, skip link, theme control and footer working at narrow widths.
- Render the four concise, distinct **entry surfaces** in `src/components/` using the same Zustand simulation snapshot. All three workspaces link back to the landing, current Flow, Guide and relevant existing Practice categories. Show real current state and name incomplete lesson features honestly; do not copy a chart, experiment runner, Guide exercise or quiz bank.
- Add one small, independent browser preference for **last-used workspace**: versioned whitelist (`beginner`, `medium`, `high-level`), validated on client hydration, recoverable from corrupt/blocked/quota storage with a non-blocking notice. A direct workspace URL wins; entering by link/direct URL updates last-used; `/learn`, Flow, Guide or Practice does not. Landing may recommend Beginner if no valid preference; show Resume only for an actual last-used value. The preference does not change simulator/quiz/learning/theme state and is independent from their resets.
- Navigation itself is passive, including while playback is running. Reload restores the existing simulation paused. Keep current experiment participation global. No new dependencies, backend, Kafka engine changes or new Practice persistence.
- Preserve the Guide's explicit one-record Read auto-stop, but prevent merely *entering* `/guide` from stopping a running tutorial. Entering `/practice` without choosing a set must not select a category on behalf of the learner. These are narrow existing-route regressions directly related to passive navigation.

## Tests and acceptance

1. Add focused tests for preference parsing/missing-invalid-unavailable/quota recovery, direct URL versus saved choice, and selection persistence. Assert mode navigation leaves the existing record IDs, offsets, group checkpoint, playback, Practice answers and learning participation untouched.
2. Add interaction tests for landing links, three distinct workspace headings/content, header active state, existing Flow/Guide/Practice navigation, Resume only when valid, and Guide exercise remaining the existing one. Assert `medium` is not `/practice/middle`.
3. Preserve current tests. Run relevant tests, `npm run lint`, `npm run build`, `npm run typecheck` sequentially (build before typecheck on a fresh checkout); inspect the diff and obtain a fresh independent review. Manual/mobile/theme/keyboard checks remain separate and pending unless actually exercised.
4. Update docs and [section 18](MANUAL_TEST_CHECKLIST.md#18-three-learning-modes--implementation-slice-browser-acceptance-pending) to distinguish **foundation implemented locally** from **Practice/visual design polish still planned**; the mode journeys were implemented in a subsequent slice. Do not mark all 24 items done or claim `READY_FOR_MANUAL_TEST` if the required gate or review fails.
