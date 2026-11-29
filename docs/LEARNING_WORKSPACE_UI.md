# Workspace UI design — wireframes and interaction contract

Status: **design for all four `/learn` screens; foundation and active Simple, Medium and High-level journeys are implemented locally, and the learner authorized the remaining rebuild as sequential bounded slices**. Automated verification passes; fresh review/manual acceptance and deployment are pending. Remaining work is Practice/accessibility/chart polish in [LEARNING_WORKSPACE_BACKLOG.md](LEARNING_WORKSPACE_BACKLOG.md). The visible name is Simple; `/learn/beginner` and preference ID `beginner` stay stable for compatibility. [LEARNING_MODES.md](LEARNING_MODES.md) owns route, storage and shared-state semantics; the three mode curricula own Kafka lesson sequences.

## Shared frame

```text
[Skip to content] [KafkaLab]  Flow | Learn | Guide | Practice            [Theme]
[Home / Learn / current workspace]                               (when relevant)
[Page title + one useful question]     [Current workflow: stored / group / commit lag]
[One explicit next action]             [Current evidence or honest preview]
[Other workspaces] [Current Flow] [Guide] [Practice]
[Footer]
```

The header stays reachable at 320px/390px without pushing the theme control out of view. Links navigate; buttons run actions. Visiting routes never runs a scenario. The workflow summary may show only actual snapshot fields: stored records, selected group and its commit lag; it must not infer handler success from commits or claim a real broker is connected. If data is missing, say `unknown` or `unavailable`. Mark fixture/captured evidence separately from live state.

### First implementation slice versus full design

The **foundation slice** created accessible landing/workspace routes, header navigation, a validated last-used preference and concise distinct workspace entry surfaces with actual shared snapshot context. The **three-mode slice** embeds the Guide's shared one-record Send/Read/Save component in Simple, four diagnostic experiment cases in Medium, and five tradeoff/limits cases in High-level; all reuse the engine, store, experiment runner, chart renderer and quiz bank. Wrong-answer analysis, missed-question review, and further Practice/accessibility/visual polish remain separate slices. Persistent per-workspace mastery is not authorized. Show the existing Flow/Guide/Practice as working actions rather than fake Run buttons.

The **later UI slices** may add distinct prediction/evidence journeys in other workspaces and upgrade Practice; they must reuse one engine/store, the five experiment IDs, and the seven chart views. Simple already embeds the same seven-view shared chart.

## `/learn` — choice before action

```text
Learn Kafka by following evidence
One browser simulation. Choose how deeply you want to investigate.
[Simple: trace one order] [Medium: diagnose ownership] [High-level: weigh tradeoffs]
[Resume last-used workspace]   (only for validated persisted or current-session choice)
Already exploring? [Open current Flow] [Guide: Send/Read/Save] [Practice]
```

Cards name the audience, one outcome and a clear link; no quiz score, gates, auto-redirect, or workflow replacement. With no valid last-used preference, optionally highlight Simple as a *recommendation*, not `Resume Simple`. Storage recovery notice should be readable and non-blocking. No client-only value is rendered as if server knew the saved choice.

## `/learn/beginner` — Simple: one order

```text
Learn / Simple                           [Other workspaces]
Where does an order go, and what does Save mean?
[Current shared workflow: actual stored/group/commit lag]
1 Predict: Where will a sent record be stored? [Open existing Guide exercise]
2 Observe: Explicit Send → actual record ID/key/partition-local offset and prediction feedback.
3 Read one → assigned owner, application outcome, read next. Save → committed next; record stays stored.
[Step 4: same key → one partition, offsets 0/1/2] [Run with replacement notice] [Captured evidence]
[Open current Flow] [Easy Practice] [Most common Practice]
```

Simple embeds the same shared Send example / Read record / Save progress component as `/guide`; it does not duplicate simulation actions. Entry and prediction remain passive. Prediction feedback appears only after the explicit Send action, and uses the actual resulting partition. Evidence names the real record ID/key, partition-local offset, assigned owner and application outcome; Read advances the read position without committing, and Save advances the group's committed next offset without removing the record. The keyed-ordering lesson reuses only the stable `keyed-ordering` runner with captured evidence and explicit Run. The same shared Flow chart is embedded below the lessons with all seven accessible perspectives and a visible path to the current workflow; switching perspectives is passive. Keep concise definitions of partition, read position and committed next offset; advanced detail stays reachable deliberately.

## `/learn/medium` — diagnose a surprising outcome

```text
Learn / Medium                           [Other workspaces]
Why can finished work replay?
[Current shared workflow: group / partition / read next / committed next / lag]
[Investigate: ownership] [Replay] [Save too early] [Failure + retry]
[Predict] → [Run with workflow-replacement notice] → [Captured evidence]
[Open current Flow: Consumers / Offsets & lag / Delivery] [Middle/Hard/Situations]
```

First slice links to the *existing* Flow and Guide experiments; it does not manufacture observed results or add new Run controls. Later case cards reuse the stable runner and explain an actual message ID, partition-local offset, owner, attempt, reason and group checkpoint. Stale follow-up commit remains disabled. A selected question or perspective is passive.

## `/learn/high-level` — compare design boundaries

```text
Learn / High-level                       [Other workspaces]
What does this evidence prove — and what does it not prove?
[Local observation]  |  [Kafka concept]  |  [Tradeoff]  |  [Production proof needed]
[Replay vs skip] [Hot partition] [ISR/acks] [Retry vs commit] [Advanced boundaries]
[Current Flow: Replication / Delivery] [Guide reference] [Hard/Extreme/Trick/Situations]
```

First slice shows a truthful local snapshot and links to existing views/reference and Practice, never a fictional broker dashboard. Later cases can compare separately captured experiments, **not** claim two scenarios are live at once. Advanced terms with no runnable UI stay qualified as concepts. `acks=all` is a current-ISR/min-ISR broker-write example, not proof of consumer or business success.

## Practice integration — planned later, no data duplication

- Recommendations link to existing categories: Simple → Easy / Most common; Medium → Middle / Hard / Situations; High-level → Hard / Extreme hard / Trick / Situations. `medium` workspace and `middle` quiz slug remain distinct.
- Later lesson-to-question links should target stable existing question IDs only after the question is reviewed; do not auto-answer or reset on route change. If a stable deep link does not exist, link the category rather than promise a question-specific destination.
- Later wrong-answer work should explain the mistaken assumption using the exact selected and correct options; do not replace correct-answer explanations with generic encouragement. A later missed-question review reads saved answers, permits revisiting/changing one, and never alters the simulator.

**Later interaction contract (separate Practice slice):** a recommendation first links to an existing category and shows its current `answered / 50`, not a new mode-specific quiz. A stable question deep link may be added only with a documented URL/query contract and validation of the question ID; otherwise use the category URL. For an incorrect response, display the selected option, correct option and a Kafka-specific explanation, while preserving the current ability to change the answer. The missed-question review is a derived filter of answered questions whose saved option differs from the correct one; an unanswered question is not “missed.” Changing an answer updates that category's saved answers and filter on the next render, without resetting other categories, learning participation or simulator state. There is no new mastery score or second quiz bank.

## Accessibility and responsive QA

At desktop, use a readable main column and optional adjacent current-state summary, not competing dashboards. At 320px/390px, stack cards and summary, wrap or allow **local** navigation scrolling without page overflow, keep theme toggle reachable, and do not require pinch/hover to discover lessons. Every page has one `h1`, a main landmark, descriptive link names, logical focus order and visible focus; route navigation should place the learner at a meaningful heading/landmark without trapping focus. Use text alongside color; status changes use appropriate announcements, while rapidly changing playback metrics must not flood a live region. Reduced motion keeps paths and evidence legible without packet animation.

| Interaction | Keyboard/screen reader expectation | Narrow-screen/reduced-motion expectation |
| --- | --- | --- |
| Select a workspace | Native named link; focus moves to the new page's heading/landmark without a popup | Choice cards stack; no hover-only route |
| Resume a choice | Name includes the actual last-used workspace; absent when no valid history | Link stays in reading order; no automatic redirect |
| Inspect current snapshot | Text values include selected group and unit/meaning of commit lag | Summary wraps without clipped numbers or animated-only state |
| Return to Flow/Guide/Practice | Link says destination and does not perform a simulator action | Existing header, theme and skip link remain reachable |
| Later captured experiment | Announce newly captured result once; distinguish captured versus live | Tables scroll locally with labelled keyboard focus; motion never carries the only explanation |

Check both light/dark styling, direct entry, backward navigation, corrupted/blocked preference storage, switching while playback is running, reload paused, `/guide`/`/practice` bookmarks, and `/customize` 404. Use [manual section 18](MANUAL_TEST_CHECKLIST.md#18-three-learning-modes--implementation-slice-browser-acceptance-pending) after code exists; documentation alone is not a visual pass.
