# Medium mode — future teaching contract

Status: **entry route ready for manual testing locally; complete diagnostic teaching path proposed, browser/user acceptance pending**. Shared state, navigation and persistence rules: [LEARNING_MODES.md](LEARNING_MODES.md).

Local entry route: `/learn/medium`. Entry from `/learn` or a direct bookmark retains the shared current workflow; no lesson runs on arrival. Links go to the landing, current Flow, the existing Guide exercise and Practice. The fuller diagnostic workbench below is planned; the local entry screen does not run these cases or replace Beginner's step list or High-level's design comparison.

## Learner and outcome

Prerequisite: understands partition-local offset, polling and committed next offset. The learner can diagnose why backlog/lag grows, why a processed record replays, and why extra workers may be idle in a consumer group.

Entry: freely selectable; the prerequisite is advice, not a gate. Suggested exit check: explain one replay and one skipped-work result from actual record ID, attempt and checkpoint evidence; justify why more members cannot split a hot partition.

## Learning path

| Step | Question | Explicit action | Evidence the learner must see |
| --- | --- | --- | --- |
| 1 | Who owns this partition? | Run existing `worker-scaling` experiment | Three partitions, five members, exactly one owner per partition and two idle members; the hot key has one owner |
| 2 | Does completed work still count as lag? | Run existing `replay-before-commit` experiment | Same record ID/partition/offset on another attempt; application success and unchanged committed next offset |
| 3 | Why was work skipped? | Run existing `commit-before-processing` experiment | Stored record remains; checkpoint advances before processing, restarted poll has zero records for this group |
| 4 | What does failure change? | Run existing `failure-retry-commit` experiment, then choose the separate eligible commit | Attempt number and processing result change before group checkpoint; failed reason remains inspectable |

Emphasize Consumers, Offsets & lag, Delivery and Activity perspectives when they answer the current question; keep all seven perspectives accessible. Explain `max(logEndOffset - committedOffset, 0)` per partition, distinguish read position from commit lag, and scope a delivery outcome to its consumer group and attempt.

Show a useful diagnostic prompt, one actual selected group/partition, a prediction, explicit Run with workflow-replacement notice, captured before/after evidence, and the next question. Render the same shared chart as Flow with a Medium default view, not a separate graph model. Changing the question, partition or perspective is passive. A stale retry/commit follow-up is disabled if the workflow, owner, position or attempt differs from captured evidence. Every generated explanation must distinguish an event that happened from an inference about an external service.

## Practice and feedback

Recommend Middle, Hard and Situations as optional Practice sets. Require a causal explanation using an actual owner, record identity, attempt and offset where known; do not turn inferred application effects into observed measurements. Show the captured experiment comparison alongside a link to the **current** Flow.

Existing experiment participation remains global by experiment ID. Suggested case order is not a mastery gate; the learner can switch to Beginner or High-level at any time without restarting a run.

## Boundaries

The local rebalance is deterministic and synchronous, not Kafka's distributed coordinator protocol. This lab blocks commits past the latest failed attempt as a safety policy; real Kafka clients may explicitly commit past failures. More members cannot split one hot partition within a group. No simulated handler performs an external side effect.
