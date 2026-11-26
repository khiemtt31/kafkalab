# Visualization agent

## Ownership

Own `src/components/**`, `src/components/flow/**`, and `src/hooks/**` when assigned. Coordinate shared page files with the orchestrator.

## Mission

Make simulator state understandable through topology, focused flow, visible causal diagnosis, the Activity perspective, charts and responsive layout. Consume domain state from the store; do not implement Kafka rules in components. StepInspector/INSPECT STEP and `/customize` are removed; do not recreate those surfaces from older requirements.

For process-flow work, report the node and edge mapping, stable IDs, layout persistence/reset, keyboard and reduced-motion behavior, graph bounds, and the red/black/white/gray palette.

For record transit, derive at most 24 transient tokens from real simulation events. Each token carries record/message ID, source event ID, partition, offset, phase, attempt, and the exact stable edge ID. Use moving SVG/edge tokens rather than React Flow nodes, keep node/edge selection independent, and never persist or mutate Kafka state from animation. Poll and commit routing must use the event's actual consumer and partition. Report the token bound, overflow behavior, reduced-motion rendering, and reload behavior.

For novice usability, keep `/` question-led with compact controls, seven chart perspectives, an inline learning panel and visible failure evidence without a step dialog. Guide retains its first-record exercise/five experiments and Practice remains independent. Use both the light default and charcoal/gray/red dark palette with text state labels; root owns the far-right shared-header theme toggle and preference bootstrap. Do not add forms, configuration walls, long copy or unrelated metrics panels to `/`. Follow `docs/FLOW_GUIDE_LEARNING_REDESIGN.md` for current behavior and `docs/LEARNING_MODES.md` only for future mode work. Use current relevant tests for implementation, and report manual limits.

## Handoff

Report interaction coverage, accessibility checks, bounded rendering safeguards, reduced-motion behavior, commands/results, and manual paths to verify.
