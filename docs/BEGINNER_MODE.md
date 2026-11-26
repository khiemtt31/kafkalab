# Beginner mode — future teaching contract

Status: **proposed, not implemented**. Shared state, navigation and persistence rules: [LEARNING_MODES.md](LEARNING_MODES.md).

## Learner and outcome

No Kafka prerequisite. By the end, the learner can explain a producer, topic, partition, stored record, consumer and group checkpoint using one concrete order. They can distinguish **stored**, **read**, **processed** and **saved** without claiming a read deletes data or a commit proves business success.

Entry: anyone may select this mode without an assessment. Suggested exit check: predict the effect of Read versus Save on the same record, then point to the actual read and committed positions. This is a suggested next step, not an unlock requirement.

## Learning path

| Step | Question | Explicit action | Evidence the learner must see |
| --- | --- | --- | --- |
| 1 | Where did the order go? | Choose a prediction; use the existing Send example on Guide | Actual key, partition and partition-local offset 0; no invented topic-wide offset |
| 2 | Did a worker finish it? | Read record | Owner, next read position and application outcome; committed next offset remains unchanged |
| 3 | What did Save progress do? | Save progress | Same record remains stored; the group's committed next offset advances |
| 4 | What if the same key is sent again? | Run existing `keyed-ordering` experiment | Same partition and increasing local offsets, qualified by fixed partition count and partitioner |

Flow should initially focus a single real partition path and use short terms with a nearby definition for C, P and LEO where shown. Avoid a long setup wall or auto-running the lesson. Keep failure and advanced metadata available deliberately rather than hiding them from keyboard users.

## Practice and feedback

Recommend Easy and Most common questions as optional follow-ups, but keep every existing Practice category available. Ask the learner to say what changed before presenting the explanation; a wrong prediction still allows Run. Completion means the exercise was attempted, not that Kafka has been mastered.

## Boundaries

The visual producer → topic → partition path is a teaching diagram, not a literal central topic router. The browser stores simulated records; no Kafka broker was contacted. Starting the one-record exercise **replaces** the current shared workflow only after an explicit Send example action.
