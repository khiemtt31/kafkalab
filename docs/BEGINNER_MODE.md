# Simple mode — existing Beginner route and remaining teaching contract

Status: **the existing Beginner route is now presented as Simple; steps 1–4 and the shared Flow chart are implemented locally. Automated verification passes; fresh review, browser/user acceptance and deployment remain pending for the three-mode rebuild.** The URL `/learn/beginner` and saved preference ID `beginner` are intentionally preserved for compatibility. Shared state, navigation and persistence rules: [LEARNING_MODES.md](LEARNING_MODES.md).

Local route: `/learn/beginner` (learner-facing name: **Simple**). Entry from `/learn` or a direct bookmark shows the shared one-record Send/Read/Save exercise, prediction, and **current** workflow; entry and prediction do not start or replace the exercise. The component and store actions are shared with `/guide`. The keyed-ordering lesson and embedded seven-view chart also use the shared experiment runner, store and chart renderer. Links go to `/learn`, `/` (current Flow), Guide, and `/practice`. Unlike the medium diagnostic entry or high-level design review, this workspace prioritizes one concrete order and plain-language evidence.

## Learner and outcome

No Kafka prerequisite. By the end, the learner can explain a producer, topic, partition, stored record, consumer and group checkpoint using one concrete order. They can distinguish **stored**, **read**, **processed** and **saved** without claiming a read deletes data or a commit proves business success.

Entry: anyone may select this mode without an assessment. Suggested exit check: predict the effect of Read versus Save on the same record, then point to the actual read and committed positions. This is a suggested next step, not an unlock requirement.

## Learning path

| Step | Question | Explicit action | Evidence the learner must see |
| --- | --- | --- | --- |
| 1 | Where did the order go? | Choose a passive prediction, then explicitly press **Send example** in the shared exercise | After Send: actual key, partition and partition-local offset 0; prediction feedback; no invented topic-wide offset |
| 2 | Did a worker finish it? | Read record once | Assigned owner, next read position and application outcome; committed next offset remains unchanged |
| 3 | What did Save progress do? | Save progress | Same record remains stored; the group's committed next offset advances |
| 4 | What if the same key is sent again? | Choose a prediction, then explicitly Run the focused `keyed-ordering` lesson | Captured record IDs share a key and partition with increasing partition-local offsets; other partitions remain unchanged; ordering is scoped to a fixed partition count and partitioner |

Steps 1–3 use the same shared exercise component and store actions as `/guide`. Prediction is passive; actual result feedback appears only after Send. The exercise displays record ID/key/partition-local offset, assigned owner, application outcome, and separate read-next/committed-next values; Save leaves the record stored. Step 4 reuses only the global `keyed-ordering` experiment and its captured evidence; prediction/entry remain passive, and explicit Run is the only workflow replacement. The same live chart is embedded after the lessons, with all seven accessible perspectives; its chart navigation is passive and it reads the shared workflow. After visiting `/guide`, returning here reads the same workflow; it must not present a predicted step as completed merely because the route was opened. The remaining mode work does not change this shared four-step path.

## Practice and feedback

Recommend Easy and Most common questions as optional follow-ups, but keep every existing Practice category available. Ask the learner to say what changed before presenting the explanation; a wrong prediction still allows Run. Completion means the exercise was attempted, not that Kafka has been mastered.

An optional **See current Flow** link must show live state, not the last experiment result. If a different workspace changed the records, state that this lesson's one-record example is not currently loaded and offer an explicit Send example action via `/guide`; never reset on entry.

## Boundaries

The visual producer → topic → partition path is a teaching diagram, not a literal central topic router. The browser stores simulated records; no Kafka broker was contacted. Starting the one-record exercise **replaces** the current shared workflow only after an explicit Send example action.
