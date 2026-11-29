# Three learning workspaces — foundation and proposed curricula

Status: **the local route/navigation foundation and Beginner Send/Read/Save steps 1–3 are `READY_FOR_MANUAL_TEST`** after 232 passing tests, typecheck/lint/build, and fresh review with zero P0/P1/actionable P2. Browser/user acceptance and deployment remain pending. Medium/High-level active curricula, Beginner keyed ordering, and later UI/Practice improvements remain staged. Existing Flow `/`, Guide `/guide` and Practice `/practice` remain in place; the bounded [foundation slice](WORKSPACE_FOUNDATION_SLICE.md) does not replace the [Flow/Guide contract](FLOW_GUIDE_LEARNING_REDESIGN.md).

## Decisions from learner QA

- Build **three distinct teaching workspaces**, not a single page with swapped copy: Beginner, Medium, High-level. They may share underlying UI primitives, the chart renderer and experiments; their questions, ordered learning paths, default focus and depth must be recognizably different.
- Add a **mode landing page at `/learn`**, with direct routes `/learn/beginner`, `/learn/medium`, `/learn/high-level`. Keep `/` as Flow and `/guide` working with its one-record exercise. Preserve `/practice` and all seven existing quiz category URLs. `/customize` continues to return 404.
- Keep **one shared Kafka simulation**, not one copy per workspace. Entering `/learn` or switching workspaces changes teaching/navigation only. Current records, group/partition positions, playback state, quiz answers and theme survive navigation. A reload still restores playback paused.
- The learner selected **all 24 improvement topics**. [LEARNING_WORKSPACE_BACKLOG.md](LEARNING_WORKSPACE_BACKLOG.md) records them and their phased ownership; this first documentation phase defines architecture and learning paths, not 24 simultaneous UI implementations.
- The next six choices were all selected: text wireframes, three workspace UI specifications, mobile/accessibility design, Practice integration design, and an initial bounded route/navigation slice. The learner has since authorized continuing the complete rebuild in sequential bounded slices. [LEARNING_WORKSPACE_UI.md](LEARNING_WORKSPACE_UI.md) distinguishes delivered foundation and Beginner steps 1–3 from remaining design/implementation work.

## Route contract and migration

| URL | Local foundation | Later planned teaching |
| --- | --- | --- |
| `/` | Question-led Flow | Still the same shared Flow workspace and URL; new Learn navigation points to `/learn` |
| `/guide` | Active lesson plus Send/Read/Save | Still works, including bookmarked URLs and the original exercise; Beginner links to the same exercise/action, not a second Kafka model |
| `/learn` | Landing with three choices, honest shared state, optional validated Resume and links to existing surfaces | Expand only in a separately scoped slice |
| `/learn/beginner` | Shared interactive Send/Read/Save exercise with passive prediction; actual record identity, assigned owner, application outcome and separate positions | Continue with keyed-ordering and a focused shared-chart path; [Beginner contract](BEGINNER_MODE.md) |
| `/learn/medium` | Diagnostic entry question and links to Flow/Guide and existing Practice sets | Ownership, lag and delivery cases; [Medium contract](MEDIUM_MODE.md) |
| `/learn/high-level` | Evidence/limits entry question and links to existing cases | Deeper design tradeoffs and replication boundaries; [High-level contract](HIGH_LEVEL_MODE.md) |
| `/practice` and `/practice/{category}` | Hub and seven fixed categories | Unchanged destinations, questions, answers, IDs and URLs; workspaces recommend existing categories rather than cloning them |
| `/customize` | 404 | Remains 404; no mode redirects into a removed route |

`/practice/{category}` means the seven existing slugs (`easy`, `middle`, `hard`, `extreme-hard`, `most-common`, `trick`, `situation`), not a new catch-all route. `medium` is a learning workspace; `middle` is an existing quiz category. No `/` or `/guide` redirects are part of this design. On any workspace, a labelled link returns to `/learn`, and a visible link to `/` opens the *same current* Flow, not a new fixture. Header navigation must make the new Learn destination discoverable without hiding existing Flow, Guide or Practice.

## Distinct presentation, common truth

| Surface | Teaching shape | Default focus | Progression |
| --- | --- | --- | --- |
| Beginner | Short, explicit send → read → save steps with definitions and a real path | One actual partition/record, optional technical detail | Suggested, not gated |
| Medium | Investigate an owner, checkpoint or failure, predict, run and diagnose | Relevant Consumers, Offsets & lag or Delivery evidence | Suggested cases, revisitable |
| High-level | Compare tradeoffs and model limits with source-backed claims | Relevant Replication/Delivery evidence plus limitations | Open-ended design reasoning |

Use the **same snapshot and chart renderer** for all three; let each workspace set a default view/focus without removing the seven accessible perspectives or hiding correctness-critical evidence. Reuse the five existing experiment IDs: `keyed-ordering`, `replay-before-commit`, `commit-before-processing`, `worker-scaling`, `failure-retry-commit`. The beginner Guide exercise remains a single source of behavior; do not copy its reset/read/commit logic into a workspace. A workspace may link to the Guide exercise or present a shared component, but it must not create an independent exercise state. All Practice categories remain reachable irrespective of mode.

## Navigation, state and evidence

1. Navigating between landing/workspaces/Flow/Guide/Practice is **passive**: it does not produce, poll, process, commit, rebalance, reset, load a fixture, start or stop playback, change quiz answers or replay captured evidence. Explicit Run/Send example/Read/Save/Commit/Reset controls retain their current effects and replacement notices. Beginner entry must not replace a saved workflow or the paused 24-record reference seed.
2. A direct workspace URL is authoritative for that view; landing never auto-runs or redirects based on storage. A missing/invalid preference can highlight Beginner on the landing (without auto-navigation); a valid preference can offer **Resume [mode]**. **Entering any workspace, whether by direct bookmark, Resume or an in-app workspace link, updates the last-used ID** (`beginner`, `medium`, `high-level`) after client hydration in separate versioned browser storage. Visiting `/learn`, `/`, `/guide` or `/practice` does not change it. Storage failure leaves the last-used choice usable in memory without harming other stores. A direct URL must open its named workspace even when the previously saved preference disagrees.
3. Preserve the existing versioned/recoverable workflow/chart, learning participation, Practice, and theme storage. Existing five experiment completions stay **global by stable experiment ID**; no new mode-specific mastery or path-progress persistence is authorized in this phase. Simulator reset, learning reset, Practice category reset and theme changes remain independent of the new preference. A future per-workspace progress feature needs its own design and migration.
4. Keep one snapshot across in-app navigation. A live run remains live if the learner navigates (no hidden pause); a browser reload always restores it paused. Captured before/after results are labelled as past-run evidence, never treated as the current workflow. If an experiment replaces the shared simulation, state that clearly beside Run on every workspace that offers it; stale follow-up commits remain guarded.
5. Essential record identity, partition, owner, application outcome, failure reason, read position, committed next offset and lag stay available in text when relevant to the question. Predictions, setup fixture, captured result and live chart are separately labelled. Mode choice is not a proficiency score, access control or change to Kafka semantics.

## Accessibility and content constraints

Use native links for routes and native buttons for actions, clear focus order/visible focus, labels beyond color, screen-reader-friendly evidence, reduced-motion equivalents, and no page-level horizontal overflow at 320px/390px. Each workspace needs a short heading, concrete question, explicit action, visible evidence and a useful next step; optional detail must work by keyboard, not tooltip-only. Do not add three copies of chart logic, generic filler copy, dependencies or a backend. Follow [CODE_QUALITY_RULES.md](CODE_QUALITY_RULES.md) and [KAFKA_KNOWLEDGE_AUDIT.md](KAFKA_KNOWLEDGE_AUDIT.md); browser fixtures are educational, not Kafka wire/distributed-protocol or external side-effect proof.

## Delivery plan and gate

1. **Phase 1: architecture and paths (docs):** align this contract, the three isolated curricula, stories/criteria, route migration and the 24-topic backlog. This phase alone has no runtime acceptance claim.
2. **Phase 2: authorized workspace foundation:** add routes, landing, validated preference and shared-state/direct-entry checks under [WORKSPACE_FOUNDATION_SLICE.md](WORKSPACE_FOUNDATION_SLICE.md). Keep old URLs working; do not call the full learning paths implemented from this shell.
3. **Phase 3: active rebuild authorized:** implement distinct workspace journeys and the selected Flow, Guide, Practice, mobile, accessibility and maintainability improvements in sequential bounded slices from the backlog, not one broad rewrite. The learner authorized continuing through the full agreed workspace criteria; each slice still needs its own checks and review.
4. **Each implementation slice:** relevant tests, typecheck, lint, build, diff inspection, fresh review and applicable [manual mode checks](MANUAL_TEST_CHECKLIST.md#18-three-learning-modes--proposed). Manual acceptance and `READY_FOR_MANUAL_TEST` are not established by this document.
