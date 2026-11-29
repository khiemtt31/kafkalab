# High-level mode — active tradeoff contract

Status: **the five-case tradeoff path is implemented locally; automated verification passes, while fresh review, browser/user acceptance and deployment remain pending**. Shared state, navigation and persistence rules: [LEARNING_MODES.md](LEARNING_MODES.md).

Local route: `/learn/high-level`. Entry from `/learn` or a direct bookmark presents a design question about the **current** shared workflow without loading a scenario. The workspace offers five selectable cases with explicit experiment/inspection actions, local observation, Kafka concept, tradeoff, production evidence and model-boundary text. Links return to landing, current Flow, Guide and shared Practice; this is not a cloned operations dashboard.

## Learner and outcome

Prerequisite: can reason about partitions, consumer groups, committed offsets and replay. The learner can compare reliability and throughput tradeoffs, identify which claims this educational browser model supports, and propose production checks without mistaking local evidence for Kafka guarantees.

Entry: freely selectable with no score gate. Suggested exit check: explain a reliability tradeoff using observed local evidence, identify the simulator's limits and name the production instrumentation or integration proof still needed.

## Learning path

| Step | Design question | Explicit experiment or inspection | Required evidence and caveat |
| --- | --- | --- | --- |
| 1 | How do we handle a replay around a side effect? | Compare `replay-before-commit` with `commit-before-processing` | Same stored identity/attempt versus skipped group work; propose idempotency or an inbox within the side-effect transaction, not a claim of observed external success |
| 2 | Why didn't scaling fix the hot key? | Run `worker-scaling`; inspect owners and per-partition positions | Partition ownership limits same-key parallelism; discuss key redistribution and ordering migration |
| 3 | What do broker acknowledgements protect? | Inspect the existing Replication view and educational cluster state | Leader, replicas, current ISR, min ISR and `acks=all` write policy; no inference about consumer or business completion |
| 4 | What does a retry actually resolve? | Run `failure-retry-commit`; commit separately if still eligible | Same record, later successful attempt, then distinct checkpoint; note the lab's failed-work guard and stale-evidence protection |
| 5 | Which advanced features are simulated versus described? | Consult optional advanced reference and the knowledge audit | Qualify transactions, exactly-once scope, liveness, retention, schema evolution and Streams; never claim this UI runs real brokers, a schema registry or external systems |

The implemented presentation reveals more technical metadata and boundary text by default, but it does not duplicate a configuration dashboard on Flow or obscure the selected question. If an advanced concept is only represented as educational state in the current implementation, it labels it as such; it does not promise runnable controls that the route does not expose.

For each design case, separate **local observation**, **Kafka concept**, **tradeoff**, and **production evidence still needed**. Show the relevant shared chart perspective with all seven still available; make source/boundary detail keyboard reachable. Do not compare two captured experiments as if they are simultaneous live workflows. Running a case can replace the *one* shared simulation only after an explicit warned action, and returning to another workspace never reruns it.

## Practice and feedback

Recommend Hard, Extreme hard, Trick questions and Situations without restricting the other categories. Invite a falsifiable hypothesis, the exact observed local evidence, and an explicit statement of what production telemetry or integration testing would still be needed.

Recommended quiz links go to the existing Practice pages; mode switching does not edit answers, question positions or previous learning participation. A learner may reopen Beginner definitions at any time without losing the shared workflow; restoring a workspace's exact scroll/question position is not specified by this phase.

## Boundaries

No browser-only experiment can prove broker durability, network timing, cross-service exactly-once effects, coordinator behavior or real operational throughput. Reference [KAFKA_KNOWLEDGE_AUDIT.md](KAFKA_KNOWLEDGE_AUDIT.md) for Kafka claims and [PROJECT_SPEC.md](PROJECT_SPEC.md) for the current simulated capabilities.
