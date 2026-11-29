# Beginner Send/Read/Save slice — review handoff

Status: **`READY_FOR_MANUAL_TEST` locally for Beginner steps 1–3 only**. The rest of the Beginner curriculum, Medium/High-level paths, embedded charts and Practice/accessibility backlog are still in progress. Browser/user acceptance is pending; this slice is not deployed.

## Scope

- `/learn/beginner` reuses `OneRecordExercise` and the same store actions as `/guide`; the exercise is not cloned.
- Selecting a prediction is passive. Feedback compares it with the actual partition only after the learner explicitly sends the example.
- The exercise displays actual record ID, key, partition-local offset, assigned owner, application outcome, read-next and committed-next. One-record Read stops after one processed record; Save advances the committed next offset and leaves the stored record in the log.
- Tests cover passive entry/prediction, correct and incorrect prediction outcomes, explicit Send/Read/Save, record retention, and Guide route behavior.

## Fresh gate on the final source

| Check | Result |
| --- | --- |
| Focused `route-workspaces` tests | PASS: 9 tests |
| `npm test` in `kafkalab/` | PASS: 21 files, 232 tests |
| `npm run lint` | PASS |
| `npm run build` | PASS: all four static `/learn` routes generated |
| `npm run typecheck` | PASS (after build) |
| `git diff --check` | PASS |
| Changed Markdown local links | PASS: zero missing targets |
| Fresh independent re-review | PASS: P0 = 0, P1 = 0, actionable P2 = 0 |

Reviewer did not rerun automated commands or perform browser/manual checks.

## Manual continuation

Use the first five foundation checks in [manual section 18](../../docs/MANUAL_TEST_CHECKLIST.md#18-three-learning-modes--proposed), especially the explicit Beginner prediction → Send feedback → Read → Save path and record retention. All manual checks remain unchecked; no mobile, theme, keyboard, screen-reader or user acceptance is claimed.
