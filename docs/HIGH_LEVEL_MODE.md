# High-level mode — future teaching contract

Status: **proposed, not implemented**. Shared state, navigation and persistence rules: [LEARNING_MODES.md](LEARNING_MODES.md).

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

The High-level presentation may reveal more technical metadata and source links by default, but it must not duplicate a configuration dashboard on Flow or obscure the selected question. If an advanced concept is only represented as educational state in the current implementation, label it as such; do not promise runnable controls that the route does not expose.

## Practice and feedback

Recommend Hard, Extreme hard, Trick questions and Situations without restricting the other categories. Invite a falsifiable hypothesis, the exact observed local evidence, and an explicit statement of what production telemetry or integration testing would still be needed.

## Boundaries

No browser-only experiment can prove broker durability, network timing, cross-service exactly-once effects, coordinator behavior or real operational throughput. Reference [KAFKA_KNOWLEDGE_AUDIT.md](KAFKA_KNOWLEDGE_AUDIT.md) for Kafka claims and [PROJECT_SPEC.md](PROJECT_SPEC.md) for the current simulated capabilities.
