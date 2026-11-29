# Beginner mode — future teaching contract

Status: **entry route ready for manual testing locally; complete interactive teaching path proposed, browser/user acceptance pending**. Shared state, navigation and persistence rules: [LEARNING_MODES.md](LEARNING_MODES.md).

Local entry route: `/learn/beginner`. Entry from `/learn` or a direct bookmark shows a short path and the **current** shared workflow; it does not start the exercise. Links go to `/learn`, `/` (current Flow), the existing `/guide` exercise and `/practice`. Unlike the medium diagnostic entry or high-level design review, this workspace prioritizes one concrete order and plain-language evidence. The detailed lesson/evidence sequence below remains future work.

## Learner and outcome

No Kafka prerequisite. By the end, the learner can explain a producer, topic, partition, stored record, consumer and group checkpoint using one concrete order. They can distinguish **stored**, **read**, **processed** and **saved** without claiming a read deletes data or a commit proves business success.

Entry: anyone may select this mode without an assessment. Suggested exit check: predict the effect of Read versus Save on the same record, then point to the actual read and committed positions. This is a suggested next step, not an unlock requirement.

## Learning path

| Step | Question | Explicit action | Evidence the learner must see |
| --- | --- | --- | --- |
| 1 | Where did the order go? | Choose a prediction, open the existing `/guide` exercise, then explicitly press **Send example** | Only after Send: actual key, partition and partition-local offset 0; no invented topic-wide offset |
| 2 | Did a worker finish it? | Read record | Owner, next read position and application outcome; committed next offset remains unchanged |
| 3 | What did Save progress do? | Save progress | Same record remains stored; the group's committed next offset advances |
| 4 | What if the same key is sent again? | Run existing `keyed-ordering` experiment | Same partition and increasing local offsets, qualified by fixed partition count and partitioner |

The workspace shows a single real path from the shared chart projection, a compact prediction/step list, the current positions and a short next action. After visiting `/guide`, returning here reads the same workflow; it must not present a predicted step as completed merely because the route was opened. On the existing `/` Flow, keep the selected partition path; provide short terms with a nearby definition for C, P and LEO where shown. Avoid a long setup wall or auto-running the lesson. Keep failure and advanced metadata available deliberately rather than hiding them from keyboard users; all seven views remain available from the shared chart, not copied implementations.

## Practice and feedback

Recommend Easy and Most common questions as optional follow-ups, but keep every existing Practice category available. Ask the learner to say what changed before presenting the explanation; a wrong prediction still allows Run. Completion means the exercise was attempted, not that Kafka has been mastered.

An optional **See current Flow** link must show live state, not the last experiment result. If a different workspace changed the records, state that this lesson's one-record example is not currently loaded and offer an explicit Send example action via `/guide`; never reset on entry.

## Boundaries

The visual producer → topic → partition path is a teaching diagram, not a literal central topic router. The browser stores simulated records; no Kafka broker was contacted. Starting the one-record exercise **replaces** the current shared workflow only after an explicit Send example action.
