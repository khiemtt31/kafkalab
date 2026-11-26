---
name: code-quality
description: Review proposed or changed KafkaLab code and documentation for concrete maintainability, duplication, false evidence and AI-code-smell risks.
---

Read `docs/CODE_QUALITY_RULES.md` and only the affected implementation/spec files. This is a review aid, not a ban on AI-assisted work or required educational comments. Report a specific file, observable risk, smallest correction and relevant test or review evidence; do not demand speculative frameworks, arbitrary file-length caps or unrelated refactors.

Prioritize one Kafka rule owner in `src/core/kafka/`, narrow adaptation in `src/store/`, projection in `src/components/`, truthful snapshot/event evidence, explicit local-simulation limits, accessible teaching and current-vs-proposed documentation. For learning modes, also load `learning-modes`. A docs-only request does not authorize code edits or imply tests/build passed.
