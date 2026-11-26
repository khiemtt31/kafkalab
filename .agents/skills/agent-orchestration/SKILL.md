---
name: agent-orchestration
description: Route Kafka Visual Learning Lab requests to the smallest relevant context and enforce completion handoffs.
---

Classify the request before loading documents or specialists. Simple questions stay with the root agent. Requirements, feature, and behavior changes go through `improvement-qa.bot`, then `developer`. Add domain, UI, state, chart, test, or review specialists only for affected areas.

For documentation-only mode planning, route through requirements QA and `learning-modes`; keep the resulting contract explicitly **proposed**. Use `code-quality` when reviewability or code smells are requested. Docs-only changes have documentation/diff checks, not a runtime implementation gate. Future mode code must be requested separately and freshly verified.

After every implementation handoff, inspect the diff, run the relevant checks, and request a fresh review. Any failed required check or P0/P1 finding returns to the developer loop. Use `docs/DEFINITION_OF_DONE.md` and `.agents/review/DONE_GATE.md` as the completion contract.

The current shipped route contract is `docs/FLOW_GUIDE_LEARNING_REDESIGN.md`: Flow `/`, Guide `/guide`, Practice `/practice`; `/customize` and INSPECT STEP remain removed. The theme/dialog-removal no-test restriction applied only to that historical slice. For future implementation follow current verification scope, including relevant tests, typecheck, lint, build and fresh review; do not infer a current PASS from historical evidence. For documentation-only planning, report checks actually run and leave manual/runtime mode verification pending.
