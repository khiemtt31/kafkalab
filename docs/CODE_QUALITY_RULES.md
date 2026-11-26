# Maintainability rules for human- and AI-assisted changes

Status: **active review policy for future work**. This document does not assert that every existing file already passes these rules. Apply them to changed code and adjacent design decisions; improve existing code incrementally, without unrelated mass rewrites. “AI code smell” is shorthand for a concrete maintainability or correctness problem, **not** evidence of who wrote a file.

## What reviewers should reject

| Smell | Preferred practice | Review proof |
| --- | --- | --- |
| Duplicate business rules in a page, store and engine | Domain transition in `src/core/kafka/`, store adaptation in `src/store/`, view-only projection in `src/components/` | Point to the one rule owner and the UI adapter |
| Three near-identical mode implementations | Shared simulator and experiments; mode-specific content/configuration only | Show mode switch leaves record IDs, offsets and group assignments unchanged |
| Fake metrics or fabricated “observed” examples | Derive labels from the actual snapshot/events; distinguish fixture, prediction, captured run and live state | Inspect source fields and a focused test |
| Enormous components, stores or branching chains | Extract cohesive functions/components at a real responsibility boundary, not arbitrary line-count thresholds | A maintainer can locate the action, transition and projection without tracing duplicate paths |
| Speculative generic framework or excessive abstraction | Use straightforward functions and existing dependencies; introduce an abstraction only for a second real use or clear invariant | State the specific duplication or invariant it removes |
| Assertions, silent catches and broad fallbacks masking bad state | Validate storage and input at boundaries; handle expected errors visibly; preserve explicit `unknown`/`unavailable` | Test invalid state and recovery without inventing values |
| Comments repeating code, decorators-as-magic, decorative jargon | Explain Kafka invariants, non-obvious tradeoffs and `@Simplification`; keep type names and functions descriptive | Comment explains *why* and the limit, not just *what* |
| Broad snapshots/tests that merely restate implementation | Assert domain invariants, user-visible cause/effect, mode isolation and error paths | A regression fails when the behavior changes incorrectly |
| Noisy UI copy, generic hero prose or tooltip-only teaching | State one question, one action and the visible causal evidence; optional detail remains deliberate | Follow the lesson without hovering every node |
| Stale “current” docs, dead links or copied checklist history | Mark proposed vs implemented vs historical; link the single owning contract | A reader knows what exists today and what remains future work |

## Hard boundaries

- Do not add a backend, real Kafka client, persistence service or new dependency without a separately approved product decision. Respect the existing local-first model.
- Keep the Kafka engine pure TypeScript with no React, Next.js, Zustand or DOM imports. UI must not infer processing success from a commit or topic retention from a read.
- Do not replace the one shared simulation with per-mode fixtures on selection. Never silently reset the workflow, mutate Practice answers, or claim persisted learning participation is mastery.
- Keep record identity and group/partition scope explicit. Do not guess producer provenance, delivery attempts, failure reasons, timing or external effects from unrelated events.
- Preserve keyboard and text alternatives, reduced motion, responsive layouts, bounded visual history and validated recoverable browser storage.
- Do not add suppression comments, casts, linter disables or a new abstraction merely to silence a failed check. Explain a narrow unavoidable exception at its use site.

## Small-change workflow

1. Name the learner-facing problem and the single owning specification; identify affected stories/acceptance criteria and unchanged invariants.
2. Trace an example from pure domain action → store snapshot → chart/Guide/Practice projection. Separate current behavior from desired behavior.
3. Make a bounded change in the owning layer. Prefer reuse of the existing five experiment IDs, seven chart projections and Practice banks over clones.
4. Add meaningful tests for behavior that changed; run relevant tests, typecheck, lint and build for implementation slices. A docs-only slice uses link/status/diff review; do not claim runtime checks that were not run.
5. Review the diff for duplicated logic, stale copy, accidental scope expansion and false Kafka guarantees. Record exact results and manual limits; a fresh independent review is required before implementation is marked ready for manual testing.

## Review questions

- Can I explain why this function or component exists and which invariant it protects?
- Does every displayed result come from an actual snapshot, event or clearly labelled teaching fixture?
- Does a mode change presentation without changing records, offsets, ownership or saved Practice answers?
- Are the error and stale-evidence paths understandable rather than silently swallowed?
- Is the simplification stated where it could otherwise mislead a learner?
- Would removing the new abstraction make the code clearer? If yes, remove it.
