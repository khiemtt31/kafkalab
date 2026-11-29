---
name: learning-modes
description: Design or implement the proposed Beginner, Medium and High-level Kafka learning modes without forking the simulator or quiz routes.
---

Use only for work on learning modes or level-specific teaching. First read `docs/LEARNING_MODES.md`; then read only the affected mode's isolated curriculum in `docs/BEGINNER_MODE.md`, `docs/MEDIUM_MODE.md`, or `docs/HIGH_LEVEL_MODE.md`. For shared implementation, consult the relevant sections of `docs/PROJECT_SPEC.md` and `docs/FLOW_GUIDE_LEARNING_REDESIGN.md`.

The bounded `/learn` landing and `/learn/beginner`, `/learn/medium`, `/learn/high-level` **entry routes** exist in local source with a validated last-used preference; the full interactive curricula, 24-topic backlog, browser acceptance and deployment are still pending. Do not call full modes complete from entry screens. Keep `/`, `/guide`, `/practice` and its category URLs working, existing five experiment IDs, seven chart views, the one-record Guide exercise, independent progress and one shared simulation. Landing/workspace navigation is passive; fixture replacement and commits remain explicit. `medium` workspace is not the `middle` quiz slug. For the authorized foundation use `docs/WORKSPACE_FOUNDATION_SLICE.md`; for later topics use `docs/LEARNING_WORKSPACE_BACKLOG.md`.

Check Kafka wording against `docs/KAFKA_KNOWLEDGE_AUDIT.md` and use `docs/CODE_QUALITY_RULES.md` for changed code. Provide actual evidence and distinguish fixture/prediction/captured result/live state. Add relevant tests during implementation; documentation-only edits do not certify runtime behavior.
