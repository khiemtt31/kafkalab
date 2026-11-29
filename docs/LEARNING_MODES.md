# Three learning workspaces — foundation and staged curricula

Status: **the foundation and all three active workspace curricula are implemented locally; automated verification passes, while fresh review, browser acceptance and deployment remain pending for this rebuild.** The remaining staged work is cross-cutting Practice/accessibility polish, not a second simulator or mode curriculum. Existing Flow `/`, Guide `/guide` and Practice `/practice` remain in place; the bounded [foundation slice](WORKSPACE_FOUNDATION_SLICE.md) does not replace the [Flow/Guide contract](FLOW_GUIDE_LEARNING_REDESIGN.md).

## Decisions from learner QA

- Build **three distinct teaching workspaces**, not a single page with swapped copy: Beginner, Medium, High-level. They may share underlying UI primitives, the chart renderer and experiments; their questions, ordered learning paths, default focus and depth must be recognizably different.
- Present the first workspace to learners as **Simple**. Preserve the established `/learn/beginner` URL and saved `beginner` preference ID for compatibility; this is a visible-name change, not a route or storage migration.
- Add a **mode landing page at `/learn`**, with direct routes `/learn/beginner`, `/learn/medium`, `/learn/high-level`. Keep `/` as Flow and `/guide` working with its one-record exercise. Preserve `/practice` and all seven existing quiz category URLs. `/customize` continues to return 404.
- Keep **one shared Kafka simulation**, not one copy per workspace. Entering `/learn` or switching workspaces changes teaching/navigation only. Current records, group/partition positions, playback state, quiz answers and theme survive navigation. A reload still restores playback paused.
- The learner selected **all 24 improvement topics**. [LEARNING_WORKSPACE_BACKLOG.md](LEARNING_WORKSPACE_BACKLOG.md) records them and their phased ownership; the three mode curricula now use sequential active journeys rather than placeholder entry screens.
- The learner has authorized continuing the complete rebuild in sequential bounded slices. [LEARNING_WORKSPACE_UI.md](LEARNING_WORKSPACE_UI.md) distinguishes the implemented three-mode journeys from remaining Practice/accessibility polish.

## Route contract and migration

| URL | Current local implementation | Remaining work |
| --- | --- | --- |
| `/` | Question-led Flow | Browser acceptance remains pending; no mode-specific implementation remains |
| `/guide` | Active lesson plus Send/Read/Save | Browser acceptance remains pending; shared exercise remains the single action owner |
| `/learn` | Landing with three choices, honest shared state, optional validated Resume and links to existing surfaces | Browser acceptance remains pending; cross-cutting navigation/accessibility polish remains |
| `/learn/beginner` | **Simple** workspace: shared Send/Read/Save exercise, focused keyed-ordering lesson, and embedded shared chart | Browser acceptance and cross-cutting Practice/accessibility polish; existing URL and `beginner` preference ID remain stable; [Simple contract](BEGINNER_MODE.md) |
| `/learn/medium` | Four selectable diagnostic cases with shared experiment evidence and relevant live chart defaults | Browser acceptance and cross-cutting Practice/accessibility polish; [Medium contract](MEDIUM_MODE.md) |
| `/learn/high-level` | Five selectable tradeoff/limits cases, including explicit replay comparison and replication inspection | Browser acceptance and cross-cutting Practice/accessibility polish; [High-level contract](HIGH_LEVEL_MODE.md) |
| `/practice` and `/practice/{category}` | Hub and seven fixed categories | Browser acceptance and separate Practice improvements remain; destinations and question banks stay unchanged |
| `/customize` | 404 | Remains 404; no mode redirects into a removed route |

`/practice/{category}` means the seven existing slugs (`easy`, `middle`, `hard`, `extreme-hard`, `most-common`, `trick`, `situation`), not a new catch-all route. `medium` is a learning workspace; `middle` is an existing quiz category. No `/` or `/guide` redirects are part of this design. On any workspace, a labelled link returns to `/learn`, and a visible link to `/` opens the *same current* Flow, not a new fixture. Header navigation must make the new Learn destination discoverable without hiding existing Flow, Guide or Practice.

## Distinct presentation, common truth

| Surface | Teaching shape | Default focus | Progression |
| --- | --- | --- | --- |
| Simple (Beginner contract) | Short, explicit send → read → save steps with definitions and a real path | One actual partition/record, optional technical detail | Suggested, not gated |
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
3. **Phase 3: active rebuild authorized:** implement distinct workspace journeys and the selected Flow, Guide, Practice, mobile, accessibility and maintainability improvements in sequential bounded slices from the backlog, not one broad rewrite. The three mode journeys are now implemented; remaining slices still need their own checks, fresh review, manual acceptance and release boundaries.
4. **Each implementation slice:** relevant tests, typecheck, lint, build, diff inspection, fresh review and applicable [manual mode checks](MANUAL_TEST_CHECKLIST.md#18-three-learning-modes--implementation-slice-browser-acceptance-pending). Manual acceptance and `READY_FOR_MANUAL_TEST` are not established by this document.
