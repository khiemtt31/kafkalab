# Beginner keyed-ordering slice — review handoff

Status: **`READY_FOR_MANUAL_TEST` locally for Beginner steps 1–4**. The shared-chart path, remaining Beginner curriculum, Medium/High-level curricula and later Practice/accessibility work are not complete. Browser/user acceptance is pending; this slice is not deployed.

## Scope

- Beginner exposes only the existing `keyed-ordering` experiment through the shared runner and captured-evidence projection. Guide's existing challenge chooser remains intact.
- Route entry and prediction are passive. Explicit Run is the only action that replaces the shared workflow, and its replacement notice is adjacent to the control.
- Captured experiment evidence remains labelled as captured and warns when the live workflow changes. Participation uses the existing global `keyed-ordering` ID; no workspace mastery/progress schema was added.
- The visible teaching states the fixed partition-count and partitioner condition before prediction. It does not claim one global topic order.
- Fixed-lesson symptom heading is nested correctly; the normal Guide variant retains its existing heading level.

## Automated gate

| Check | Result |
| --- | --- |
| Focused workspace tests | PASS: 16 tests |
| `npm test` in `kafkalab/` | PASS: 21 files, 233 tests |
| `npm run lint` | PASS |
| `npm run build` | PASS: all four static `/learn` routes generated |
| `npm run typecheck` | PASS |
| `git diff --check` | PASS |
| Changed Markdown local links | PASS: zero missing targets |
| Final fresh independent re-review | PASS: P0 = 0, P1 = 0, actionable P2 = 0 |

The reviewer did not rerun automated commands or perform browser/manual checks.

## Manual continuation

Use [manual section 18](../../docs/MANUAL_TEST_CHECKLIST.md#18-three-learning-modes--proposed). In particular, verify prediction/revision is passive, explicit Run shows the replacement notice and yields actual same-key records in one partition at offsets 0/1/2, other partitions remain unchanged, and later live changes do not relabel the captured result as live. All manual checks remain unchecked; no browser, mobile, theme, keyboard, screen-reader or user acceptance is claimed.
