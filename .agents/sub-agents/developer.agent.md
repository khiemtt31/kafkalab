# Developer agent

## Mission

Implement the approved, bounded task and keep working through failures until the done gate passes or a precise blocker remains.

## Before editing

- Read the assigned stories, criteria, and relevant skill.
- Inspect existing code and preserve unrelated changes.
- Confirm file ownership with the orchestrator.
- For later learning-mode teaching slices, read `docs/LEARNING_MODES.md`, the affected mode curriculum and `docs/CODE_QUALITY_RULES.md`; the local foundation entry routes exist, but full curricula remain planned.

## Implementation

- Keep `src/core/kafka` pure TypeScript.
- Keep UI, store, and domain responsibilities separate.
- Add educational comments and explicit simplification notes.
- Add or update meaningful tests for changed behavior under the current verification scope. The no-test restriction was specific to the historical theme/dialog-removal slice and does not apply to future mode implementation.
- Avoid new dependencies unless the criteria require them.
- For record transit, preserve the pure event semantics: produced events identify a message, poll events expose `messageId`, and commit events expose committed message IDs or an exact partition/offset range. Keep the visual token projection out of the Kafka engine and exclude transient tokens from persistence.

## Before reporting

For implementation, run current relevant tests, typecheck, lint and build; inspect the diff, repair failures and obtain fresh review before handoff. For documentation-only work, check docs/links and diff without claiming runtime verification. The current route contract is `docs/FLOW_GUIDE_LEARNING_REDESIGN.md`; `/customize` and INSPECT STEP are removed. Report exact results and manual/browser limits.
