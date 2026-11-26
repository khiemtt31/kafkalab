# Learning modes — proposed contract (documentation only)

Status: **proposed; not implemented**. This contract describes a future change. The current app still has Flow, Guide, Practice and seven Practice categories; it has no mode selector. Do not present the modes as available in the deployed app until implementation, tests and manual acceptance are recorded.

## Purpose and vocabulary

One local-first Kafka simulator supports three **learning modes**: **Beginner**, **Medium**, and **High-level**. A mode changes the question, explanation depth, available exercises and progressive disclosure; it never changes what a Kafka record, offset, delivery attempt or commit means. A mode is not a quiz difficulty, access role, server environment or separate simulator.

| Mode | Start here if | Primary outcome | Detailed curriculum |
| --- | --- | --- | --- |
| Beginner | New to Kafka | Trace one record through append, read and save | [BEGINNER_MODE.md](BEGINNER_MODE.md) |
| Medium | Comfortable with partitions and offsets | Diagnose group ownership, lag, replay and failure | [MEDIUM_MODE.md](MEDIUM_MODE.md) |
| High-level | Designing or reviewing Kafka systems | Reason about guarantees, operational tradeoffs and model boundaries | [HIGH_LEVEL_MODE.md](HIGH_LEVEL_MODE.md) |

The three files are independent teaching contracts: each includes its own prerequisites, exercises, evidence, vocabulary and boundaries. The shared behavior below is specified only here to prevent three contradictory implementations.

Progression is suggested (Beginner → Medium → High-level), not enforced. All three can be selected at any time; suggested exit checks are instructional prompts, not certification.

## Cross-mode behavior

1. Add one plainly labelled mode chooser reachable from Flow and Guide, with all three choices keyboard accessible. The current route stays `/` or `/guide`; `/practice` remains its own hub and seven existing category URLs remain valid. Do not introduce three copied routes or three simulation stores just to express a mode.
2. The selected mode controls instructional copy, challenge ordering, default perspective and which *optional* detail is expanded. It does not suppress correctness-critical evidence: actual partition, owner, application outcome, committed next offset, failure reason and local-simulation disclaimer remain accessible in all modes. Retain the seven existing chart perspectives, five stable experiment IDs, the Guide's one-record exercise and all 350 existing questions.
3. Choosing a mode must be passive: no record creation, reset, scenario run, offset commit, consumer rebalance, quiz answer change or captured-evidence replay occurs **because of selection**. Existing explicit actions such as Run, Send example, Read record, Save progress, Commit and Reset may still mutate the shared workflow according to their current contracts. Actions that replace a workflow must still warn before replacement.
4. Keep one shared simulation snapshot across routes and modes. When learners switch modes, carry forward the currently selected workflow and pause state; show a clear note when a lesson's fixture is not the current workflow. Do not reinterpret old captured experiment results as current evidence.
5. A missing or invalid mode preference defaults to Beginner **when the selector is implemented**. Save only the validated mode ID (`beginner`, `medium`, `high-level`) in independent versioned browser storage; storage failure leaves the selector usable in memory. Persisted workflow, quiz answers, learning progress, theme and independent resets are unchanged. Existing browser storage and bookmarked routes must migrate without losing progress. Selection is a preference, not a proficiency score, completion claim or permission boundary.
6. The current paused 24-record reference workload remains the initial *simulator data* until a separately approved behavior change. Beginner should focus the view on one record/path instead of silently replacing that data; the one-record Guide exercise still resets only when the learner presses Send example.
7. Beginners can open advanced detail deliberately; advanced learners can return to basic explanations without losing progress. Do not hide an explanation behind a score, gate, animation, tooltip alone or inaccessible canvas gesture. Quiz categories may be *recommended* per mode but cannot be renamed, filtered out or auto-reset by a mode switch.

## Evidence and accuracy

Every mode uses the same `src/core/kafka/` transitions through the shared store. Label predictions, fixture setup, captured before/after evidence and live chart state separately. Group lag is measured against committed next offset, not handler success. One partition has one active owner per group; reads, application outcomes and commits are distinct. Label simplified hash, synchronous rebalance, lab failed-commit safety policy, educational broker acknowledgements and absence of external side effects where relevant. Cross-check learner-facing guarantees against [KAFKA_KNOWLEDGE_AUDIT.md](KAFKA_KNOWLEDGE_AUDIT.md); the simulator does not implement Kafka wire/distributed protocols.

## Delivery slices (future implementation, not authorized by this document)

1. **Contract and content:** approve these curricula, vocabulary, scenarios and acceptance criteria; capture unknown design decisions before coding.
2. **Preference and shell:** implement the single selector and validated independent preference with backward-compatible hydration; add mode-switch/reset/navigation tests.
3. **Mode teaching surfaces:** adapt Flow/Guide without duplicating engine, store, charts, experiments or quiz data; add focused interaction and semantic tests.
4. **Review and acceptance:** run current relevant tests, typecheck, lint and build; inspect diff; obtain fresh independent review; run [mode manual checks](MANUAL_TEST_CHECKLIST.md#18-three-learning-modes--proposed) before claiming delivery.

No code was changed to implement these slices by the documentation request. [CODE_QUALITY_RULES.md](CODE_QUALITY_RULES.md) applies to each future slice.
