# Three-workspace QA backlog — 24 selected improvements

Status: **24-topic backlog remains staged; its bounded route/navigation/preference foundation is ready for manual testing locally after fresh review**. Browser/user acceptance and deployment remain pending. The learner selected every option in the collaborative QA menu. This inventory preserves those choices without treating “all” as a single implementation ticket. Ownership below identifies the first documentation/workspace surface to design, not a new Kafka state owner. Shared simulation, Practice data, accessibility and persistence remain cross-cutting.

| ID | Selected improvement | Design owner | Phase | Observable acceptance to specify or check |
| --- | --- | --- | --- | --- |
| 01 | Distinct goals and exercises | Three isolated curricula | 1 | Each workspace has a different question/action/evidence sequence |
| 02 | Mode selector and switching rules | `/learn` + shared navigation | 1 → 2 | Direct entry and switching preserve one workflow |
| 03 | Progress and persistence rules | Shared learning/storage contract | 1 → 2 | Existing progress remains; preference validates and recovers independently |
| 04 | Clearer record path | Flow + Beginner | 3 | Record, partition, owner and checkpoint are traceable without tooltips |
| 05 | Stronger failure diagnosis | Flow + Medium | 3 | Actual reason/attempt and retry/commit separation are visible |
| 06 | Less visual clutter | Shared chart presentation | 3 | Relevant question/path leads; optional detail stays reachable |
| 07 | Shorter beginner path | Beginner + existing Guide | 1 → 3 | Send/Read/Save fits a short explicit learning sequence |
| 08 | More hands-on Medium lessons | Medium | 1 → 3 | Ownership/lag/replay cases use real experiment evidence |
| 09 | High-level design tradeoffs | High-level | 1 → 3 | Claims distinguish local evidence from production proof |
| 10 | Questions linked to lessons | Practice + workspace links | 3 | A lesson recommends existing category/questions without cloning data |
| 11 | Better wrong-answer explanations | Practice content | 3 | Incorrect options receive explanatory, Kafka-accurate feedback |
| 12 | Review missed questions | Practice interaction | 3 | Learner can revisit missed answers without losing saved progress |
| 13 | Typography and spacing | Shared UI | 3 | Questions, actions and evidence have readable hierarchy |
| 14 | Mobile layout | All workspaces | 3 | 320px/390px controls reachable without page overflow |
| 15 | Clearer colors and state labels | Shared UI | 3 | Processing, failure and commit remain distinct without color alone |
| 16 | Keyboard navigation | All workspaces | 2 → 3 | Links, tabs, controls, focus return and optional detail work by keyboard |
| 17 | Screen-reader explanations | All workspaces | 3 | State changes and evidence have meaningful names/announcements |
| 18 | Reduced-motion experience | Shared chart + workspaces | 3 | Same causal information remains when animation is disabled |
| 19 | Audit documentation contradictions | Requirements and agent docs | 1 | Current vs proposed routes and statuses agree across docs |
| 20 | Detailed UI requirements | Workspace contracts | 1 → 3 | Each screen names goal, action, evidence, next step and boundaries |
| 21 | Measurable acceptance criteria | Criteria + manual checks | 1 → 3 | Each implemented slice has testable behavior and manual evidence |
| 22 | Identify duplication | Architecture/quality review | 1 → 3 | One domain rule owner; no copied simulator or quiz banks |
| 23 | Simplify large components/store responsibilities | Targeted implementation review | 3 | Extract only a real boundary, preserving current behavior |
| 24 | Focused review checklist | QA/quality skill | 1 → 3 | Diff review names concrete risks, test evidence and limitations |

Phase 1 = architecture and curriculum documentation; phase 2 = the [completed route/navigation/preference foundation](WORKSPACE_FOUNDATION_SLICE.md); phase 3 = implement the rest of the selected workspace, teaching, Practice, accessibility and maintainability work as **sequential bounded slices**. The learner has now authorized continuing this rebuild until the agreed full-workspace criteria pass; authorization does not remove slice-level tests, fresh review, manual acceptance, or release boundaries. Items 10–12 and 23 remain planned until their own implementation lands. `middle` remains a quiz slug; `medium` is a workspace slug. See [LEARNING_MODES.md](LEARNING_MODES.md) for decisions and [CODE_QUALITY_RULES.md](CODE_QUALITY_RULES.md) for actionable review standards.
