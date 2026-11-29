# Build Checklist

## Current rebuild progress

status: `IN_PROGRESS` — foundation committed `d764ee1`; Beginner steps 1–4 ready for manual testing locally after passing automated checks and fresh review; browser acceptance pending; later curricula are underway.

- [x] Requirements QA bounded the request: document all four screen wireframes, distinct curricula, mobile/accessibility and future Practice integration; implement only four routes, header/navigation, last-used preference and honest shared-state entry surfaces. See [foundation contract](docs/WORKSPACE_FOUNDATION_SLICE.md), [UI design](docs/LEARNING_WORKSPACE_UI.md) and [24-topic backlog](docs/LEARNING_WORKSPACE_BACKLOG.md).
- [x] Implement shell/routes, validated independent preference, direct-URL behavior, passive navigation, Guide and Practice entry regressions, and responsive theme-aware entry surfaces without forking simulator/quiz/experiments.
- [x] Final root rerun after Guide race and commit-lag wording fixes: `npm test` **21 files / 230 tests passed**, `npm run lint` passed, `npm run build` passed (all four static `/learn` routes), `npm run typecheck` passed; `git diff --check` passed. Fresh independent [review and re-review](.agents/review/LEARNING_WORKSPACE_FOUNDATION_REVIEW.md) report zero P0/P1 and zero remaining actionable P2.
- [ ] Complete applicable [section 18 foundation manual checks](docs/MANUAL_TEST_CHECKLIST.md#18-three-learning-modes--proposed). Full lesson/chart/Practice redesign checks remain pending until separately implemented.

### First active curriculum slice — Beginner steps 1–3

- [x] Share one Send/Read/Save exercise component between Guide and Beginner; keep prediction passive and replacement explicit.
- [x] Display live record ID, key, partition-local offset, read-next and committed-next; saving retains the stored record.
- [x] Final root gate after prediction-feedback coverage: 21 test files / 232 tests, lint, build, typecheck and diff check pass.
- [x] Fresh independent [review](.agents/review/BEGINNER_ONE_RECORD_REVIEW.md): zero P0/P1/actionable P2.
- [ ] Targeted browser/manual evidence; user acceptance remains pending.
- [ ] Beginner shared-chart path; then Medium, High-level, Practice, accessibility and remaining backlog slices as listed in the roadmap. All require bounded scope and fresh verification.

### Beginner keyed-ordering continuation

- [x] Add a Beginner-only view of the shared `keyed-ordering` challenge and evidence; leave Guide's all-experiments chooser unchanged.
- [x] Verify passive route/prediction, explicit Run, actual same-partition offsets 0/1/2, unchanged other partitions, global stable-ID progress, and captured/stale labels.
- [x] Root gate: 21 files / 233 tests, lint, build, typecheck and diff check pass.
- [x] Fresh independent review: zero P0/P1/actionable P2.
- [ ] Targeted browser/manual evidence; user acceptance remains pending.

The earlier documentation-only proposal and historical build/release evidence below do not certify this implementation slice. Do not call the full three-workspace learning experience complete from foundation routes.

## Historical planning — three learning workspaces (documentation-only phase)

status: `PROPOSED` for modes; current release and existing Flow/Guide manual acceptance below remain separate.

- [x] Specify one shared [workspace contract](docs/LEARNING_MODES.md), isolated [Beginner](docs/BEGINNER_MODE.md), [Medium](docs/MEDIUM_MODE.md) and [High-level](docs/HIGH_LEVEL_MODE.md) curricula, and [concrete code-quality rules](docs/CODE_QUALITY_RULES.md).
- [x] Cross-link proposed stories, acceptance criteria, roadmap, specification, agent routing and skills without changing current routes, simulator or quiz banks.
- [x] Docs-only static review: `git diff --check` passed; a local Markdown-link check found 0 missing relative targets among 29 changed Markdown files. This is not a runtime or external-URL check.
- [x] Fresh read-only documentation review identified one contradictory action rule and two stale handoff/status notes; all three were corrected in `docs/LEARNING_MODES.md`, this checklist and `docs/KAFKA_KNOWLEDGE_AUDIT.md`. No runtime review was claimed.
- [x] New QA architecture/path slice: proposed `/learn` landing and three workspace routes, existing `/` and `/guide` retained, one shared workflow, and [all 24 selected topics staged](docs/LEARNING_WORKSPACE_BACKLOG.md). Docs-only `git diff --check` passed; 18 changed Markdown files had 0 missing relative link targets. Read-only review found two P2 ambiguities (last-used preference update and Beginner's explicit Send); both were clarified in the shared/curriculum contracts and proposed criteria. No app routes or runtime behavior changed.
- [x] Bounded landing/routes/preference foundation was separately requested and implemented; full teaching adaptations still require later authorization and verification.
- [ ] Run [manual section 18](docs/MANUAL_TEST_CHECKLIST.md#18-three-learning-modes--proposed) and obtain user acceptance of the implemented modes. No current documentation review constitutes runtime or manual proof.

Application tests, typecheck, lint, build, browser/manual checks and deployment were **NOT RUN** during this earlier documentation-only planning phase. See the newer foundation handoff above for current automated results; manual checks and deployment remain pending.

Check items in order. Do not start a later milestone while an earlier milestone has failing automated checks.

## Vercel release — 2026-10-10

status: `RELEASED`; learning acceptance remains `READY_FOR_MANUAL_TEST`.

- [x] Refresh both READMEs with the current learning experience, live page links, and all seven Practice categories.
- [x] Fresh [release readiness review](.agents/review/VERCEL_RELEASE_REVIEW.md) approves the documentation, project settings, and current upload manifest; P0/P1/actionable P2 = 0.
- [x] Deploy the reviewed local application to [production](https://kafkalab-six.vercel.app). Vercel deployment `dpl_Fp36AJWHTspFwE9o5uSe5y1JCTSR` is `READY`, targets production, and owns that domain. Vercel's clean install, production build, and TypeScript compilation pass.
- [x] Public HTTP checks pass: Flow, Guide, Practice hub, and all seven categories return 200; `/customize` returns 404. Local evidence: [route smoke](.agents/review/artifacts/flow-guide/vercel-route-smoke.json) and [deployment inspection](.agents/review/artifacts/flow-guide/vercel-deployment.json).
- [ ] Complete current manual section 17 and record user acceptance.

The CLI release uploaded the local source, including the Flow/Guide changes. No commit or push was performed during deployment, so the release does not establish GitHub CI coverage of these changes. [Deployment details](docs/DEPLOYMENT.md#current-release--2026-10-10) record the immutable URL and source fingerprint. HTTP checks prove public route availability; browser interaction and visual acceptance remain open.

## Current handoff — 2026-10-09: interactive Flow and Guide learning

status: `READY_FOR_MANUAL_TEST`

Follow [FLOW_GUIDE_LEARNING_REDESIGN.md](docs/FLOW_GUIDE_LEARNING_REDESIGN.md). Flow now combines a question, a focused real partition path, live diagnosis, and a shared prediction/run/evidence challenge. Guide leads with one active experiment and keeps its first-record exercise and optional production reference. This request supersedes older canvas-only and collapsed-only constraints; Practice and removed routes/dialogs stay intact.

- [x] Align requirements, teaching invariants, and manual section 17 through `improvement-qa.bot`.
- [x] Integrate focused graphs, application outcome branches, deliberate optional details, live diagnosis, and shared learning workbench.
- [x] Final root `npm run typecheck`, `npm run lint`, `npm test` (19 files / 206 tests), and `npm run build` pass. The final CSS hardening was rebuilt successfully after these JavaScript checks. Build and typecheck ran sequentially.
- [x] Inspect the final diff; `git diff --check` passes. Fresh independent [source review](.agents/review/FLOW_GUIDE_LEARNING_REVIEW.md) approves the final tree with P0/P1/actionable P2 = 0; reviewer independently passes 27 relevant tests and re-reviews the final CSS specificity.
- [x] Final [production route smoke](.agents/review/artifacts/flow-guide/route-smoke.json) passes: Flow, Guide, Practice hub, and seven Practice routes return 200; removed `/customize` returns 404. This proves HTTP responses, not rendered browser interaction.
- [ ] Complete [manual checklist section 17](docs/MANUAL_TEST_CHECKLIST.md) and record user acceptance before `COMPLETE`.

Browser setup returned `No browser is available`; discovery returned an empty list. No browser visual, touch, mobile, dark-theme appearance, or animation acceptance is claimed for this slice. Captured experiment evidence and the live canvas remain separately labelled. The subsequent Vercel release is recorded above; no commit or push was included in that deployment.

Local production preview is running at `http://localhost:3000` from `kafkalab/` for user review. Restart with `cd kafkalab && npm run start` after a build, or use `npm run dev` for development. Section 17 covers: focused/whole-system paths and actual failure identity; prediction/run/evidence in all five cases; separate retry/manual commit and stale-read rejection; first-record exercise; Practice/progress/reset/reload independence; optional Details with keyboard dismissal; whole-system saved layouts versus temporary focus layouts; 320px/390px, both themes and reduced motion; retained navigation/footer and removed route/dialog. Only user/browser acceptance can finish these checks.

Agents used: root orchestrator/integration, `improvement-qa.bot`, visualization, Guide developer, and fresh reviewer. No Kafka engine or Practice dataset was changed. The experiment adapter now rejects captured commits if any lane the owner would commit has changed assignment, read position, or saved position. Tests retain the actual additional-read and rebalance reproductions.

## Historical handoff — 2026-10-07: live chart connections and related UI fixes

status: `READY_FOR_MANUAL_TEST`

Follow [CHART_LIVE_UI_FIXES.md](docs/CHART_LIVE_UI_FIXES.md) for finite causal activity across all seven charts, actual event/state identity, drag-updated connections, lifecycle cleanup, and accessible responsive tooltips. Root completed implementation and verification; exact results and remaining limits are in [CHART_LIVE_UI_REVIEW.md](.agents/review/CHART_LIVE_UI_REVIEW.md).

- [x] Document the bounded implementation brief and acceptance/verification requirements.
- [x] Implement chart activity, checkpoint routing, truthful Delivery counts/transitions, offset-card spacing, mobile tabs, and responsive pointer/keyboard tooltip repairs.
- [x] Final typecheck, lint, 18 test files / 193 tests, production build, and independent source re-review pass; remaining P0/P1/P2 = 0 within this repair scope.
- [x] Isolated development-browser checks pass across all seven live charts, dragged connections, pause/reset cleanup, both themes, 320px/390px tabs/tooltips, reduced motion, Guide/Practice smoke, and no browser errors. See [browser evidence](.agents/review/artifacts/chart-live/evidence.json). Physical touch devices and production-server browser behavior are not claimed.
- [ ] Complete applicable manual section 16 and record user acceptance before `COMPLETE`.

The current user requested fixes and checks; normal regression verification is appropriate. Earlier no-test/`NOT RUN` statements and the historical continuation instructions below apply to the theme/dialog slice only. They do not prohibit this repair's checks or certify it; follow the new contract first and preserve historical evidence.

## Current handoff — 2026-10-05

status: `READY_FOR_MANUAL_TEST`

The whole StepInspector/INSPECT STEP dialog is removed and the far-right shared-header theme toggle is implemented. Final typecheck, lint, build, and fresh source review pass; manual section 15 and user acceptance remain open. Follow [THEME_AND_DIALOG_REMOVAL.md](docs/THEME_AND_DIALOG_REMOVAL.md) and [current review evidence](.agents/review/THEME_DIALOG_REVIEW.md). No tests are added/run; one obsolete existing route-workspaces test case was adapted in place and remains unrun. Full automatic test gate is **NOT RUN**. The prior 167-test/browser result below does not certify this slice.

- [x] Update docs/stories/criteria and agent/skill route instructions before implementation; supersede required-overlay/light-only rules.
- [x] Root reports removal of the entire StepInspector component/Flow/Customize callers and styles; normal Activity details remain available, including explicit explanation actions and embedded `InspectorPanel`.
- [x] Root reports the far-right native moon/sun toggle, light default, app/canvas theme tokens, independent validated version-1 theme storage, synchronous pre-paint bootstrap, and caught storage errors. Manual coverage and data/reset independence remain unchecked.
- [x] Final root typecheck/lint/build pass (exit 0) and fresh source re-review reports 0 P0/P1/actionable P2; full test gate NOT RUN and no browser UI proof claimed.
- [ ] Complete manual section 15 and user acceptance before `COMPLETE`.

### Historical packet/learning evidence

All engineering gates pass for the five guided experiments and finite packet lifecycle: final typecheck, lint, 167 tests / 14 files, production build, fresh source re-review, main/broader/supplemental browser suites, and root image inspection. Remaining P0/P1/actionable P2 findings = 0. Actual packets move along their matching edges, paint the endpoint, and disappear finitely. Final records: [fresh review](.agents/review/PACKET_LEARNING_REVIEW.md), [done-gate.log](.agents/review/artifacts/packet-learning/done-gate.log), [main browser](.agents/review/artifacts/packet-learning/after-fix.json), and [supplemental mobile/storage browser](.agents/review/artifacts/packet-learning/supplemental-browser.json). User acceptance remains open; continue with section 14 of [docs/MANUAL_TEST_CHECKLIST.md](docs/MANUAL_TEST_CHECKLIST.md). Archives and deployment are outside scope.

- [x] Document the packet mount-relative start/expiry requirement and five bounded causal lessons before implementation.
- [x] Implement packet event clocks, finite deadlines, stable generations, stale-transit cleanup, and exact endpoint painting; actual same-packet displacement passes production-browser QA.
- [x] Implement five collapsed guided experiments with predictions, actual before/after evidence, workflow replacement notices, guarded manual retry commit, and independent `kafkalab:learning:v1` progress.
- [x] Preserve the Guide one-record exercise, compact canvas, Practice progress, and educational boundaries in implementation/tests; correct awaiting-commit copy.
- [x] Historical packet/learning typecheck and full lint/tests/build gate pass: [done-gate.log](.agents/review/artifacts/packet-learning/done-gate.log), 14 files / 167 tests PASS.
- [x] Obtain fresh independent re-review: four actionable P2 findings repaired, remaining P0/P1/actionable P2 = 0.
- [x] Final refreshed full gate and source re-review pass after frame-painted rendering and exact endpoint cleanup.
- [x] Main production-browser QA passes: packet motion/lifecycle, 24 cap/reduced motion, original Guide, five lessons, separate retry commit, independent learning progress, 320/390px Guide, 11 routes, and no browser errors. Background trial uses an isolated visibility-state override; hook tests cover native handler behavior.
- [x] Broader [compact-flow regression](.agents/review/artifacts/packet-learning/compact-regression/browser-evidence.json) passes source routing, inspectors/keyboard/retry focus, persisted producer selection, five-route mobile/reduced-motion behavior, and error checks.
- [x] Final refreshed gate/source review, mobile/storage browser, and viewport-image inspection pass after readable comparison columns/local scrolling: [supplemental-browser.json](.agents/review/artifacts/packet-learning/supplemental-browser.json). Native ArrowRight moves the local table; all three reset domains preserve the other stores, invalid/quota-blocked learning storage remains usable, and errors are empty.
- [ ] Have the user complete manual section 14 and record acceptance before `COMPLETE`.

- [x] Seven independently routed quiz banks contain exactly 50 questions each, with four options and balanced answer positions.
- [x] Guide interview disclosures, Order lifecycle example, opening-copy cleanup, versioned persistence and independent resets are implemented.
- [x] Historical compact-flow root gate passed `npm run typecheck`, lint, 11 test files / 146 tests, and the Next production build on 2026-10-05; the later historical 167-test gate is recorded above.
- [x] Final [route/server smoke](.agents/review/artifacts/packet-learning/route-server-smoke.json): all 11 routes HTTP 200, one Next listener on port 3000, none on ports 3001–3017.
- [x] Implement compact partition cards, real producer identity/routing, four-consumer reference workload, and inspector-only details: three producers, four partitions, eight orders, 24 records.
- [x] Production-browser checks and root image inspection pass: inspection, retry, source routing, saved state, unique order keys, Guide exercise, keyboard focus, mobile, reduced motion, and footer.
- [x] Historical packet/learning source re-review and main browser suite pass; the earlier reviewer quota blocker is resolved. That evidence remains separate from the current theme/dialog slice, now `READY_FOR_MANUAL_TEST` with permitted static/source checks only.
- [ ] Complete the user manual checklist and record acceptance before `COMPLETE`.

Exact evidence, screenshots, remaining limitations, and repair files: [UI_REDESIGN_HANDOFF.md](.agents/review/UI_REDESIGN_HANDOFF.md). The numbered build sections below retain the full requirements for future changes; they are not a claim that already implemented features are missing.

## Continue from the current contract

1. For existing app acceptance, read [docs/FLOW_GUIDE_LEARNING_REDESIGN.md](docs/FLOW_GUIDE_LEARNING_REDESIGN.md) and perform [manual section 17](docs/MANUAL_TEST_CHECKLIST.md#17-flow-and-guide-learning-redesign--current-slice); record user pass/fail evidence. The historical theme/dialog handoff above and section 15 do not govern current verification.
2. For a later **full teaching** slice, first read [docs/LEARNING_MODES.md](docs/LEARNING_MODES.md), only the affected curriculum, its stories/criteria and [docs/CODE_QUALITY_RULES.md](docs/CODE_QUALITY_RULES.md). The local route/navigation foundation already exists; mode selection must not change the shared simulation or Practice answers.
3. Keep Kafka semantics in `kafkalab/src/core/kafka`, state adaptation in `kafkalab/src/store`, and display behavior in `kafkalab/src/components`. For an implementation slice, run current relevant tests, lint, build and typecheck (build first on a fresh checkout), inspect the diff, obtain fresh review, then run [manual section 18](docs/MANUAL_TEST_CHECKLIST.md#18-three-learning-modes--proposed). Do not reuse older test/browser evidence.
4. Do not assume a server is still running merely because a historical handoff said so. If a local preview is needed, follow [kafkalab/README.md](kafkalab/README.md) and avoid concurrent dev/production listeners on port 3000.
5. `COMPLETE` for the current foundation requires the current automated gate **and** user manual acceptance. The foundation is `READY_FOR_MANUAL_TEST` locally; browser/user acceptance remains pending. The learner has authorized continuing the full rebuild through sequential bounded slices; each slice needs current verification, fresh review and applicable manual evidence before it is considered done.

## 0. Foundation

- [ ] Create a Next.js + React + strict TypeScript app.
- [ ] Configure Tailwind CSS, Zustand, Recharts, Vitest, and React Testing Library.
- [ ] Create `src/core/kafka`, `src/store`, `src/components`, `src/scenarios`, and `tests`.
- [ ] Keep `src/core/kafka` free of React, Next.js, Zustand, chart, and DOM imports.
- [ ] Add a minimal page that builds.
- [ ] Run `npm run lint`, `npm run test`, and `npm run build`.

## 1. Topic, partitions, and producer

- [ ] Implement messages, topics, partitions, producers, partition selection, offsets, and log-end-offset.
- [ ] Start offsets at zero and keep offsets independent per partition.
- [ ] Route the same key deterministically while documenting the simplified hash.
- [ ] Use deterministic round-robin behavior for unkeyed messages.
- [ ] Show the selected partition and allocated offset in the UI.
- [ ] Add unit tests for offsets and partitioning.

## 2. Consumer

- [ ] Implement polling only from assigned partitions.
- [ ] Track current processing position separately from committed offset.
- [ ] Add consume, pause, resume, commit, and crash controls.
- [ ] Show assignments, current position, committed position, and bounded visible log windows.
- [ ] Test consume and commit behavior.

## 3. Consumer groups

- [ ] Assign each partition to at most one active consumer in a group.
- [ ] Support consumers owning multiple partitions.
- [ ] Show idle consumers when consumers outnumber partitions.
- [ ] Keep offsets independent between groups.
- [ ] Test assignment completeness and group independence.

## 4. Lag, metrics, and timeline

- [ ] Calculate `lag = logEndOffset - committedOffset`.
- [ ] Show per-partition, per-group, and total lag.
- [ ] Show produced and consumed throughput from real simulation state.
- [ ] Emit bounded structured timeline events.
- [ ] Add lag and throughput charts with bounded history.

## 5. Rebalance

- [ ] Add and remove consumers.
- [ ] Trigger deterministic reassignment.
- [ ] Show join, revoke, assignment, and completion events.
- [ ] Pause consumption during the simplified rebalance transition.
- [ ] Test deterministic reassignment.

## 6. Delivery semantics

- [ ] Implement crash-before-commit duplicate processing.
- [ ] Implement commit-before-processing message loss demonstration.
- [ ] Explain that commit strategy affects delivery semantics.
- [ ] Add scenario tests and visible duplicate/loss outcomes.

## 7. Scenarios and guided learning

- [ ] Add producer-to-partition, keyed partitioning, slow consumer, scaling, rebalance, duplicate, and multiple-group scenarios.
- [ ] Add **Commit too soon**: poll without processing, commit the next offset, crash/restart, and show skipped work while the record stays stored.
- [ ] Each scenario has a goal, action, observation, and explanation.
- [ ] Expose those instructions in **Examples → How to try it**; show actual result counts for the loss example.
- [ ] Add reset/load scenario controls.
- [ ] Add inspector details for important objects.

## 8. Complete concept tracks

- [ ] Explore broker leaders, replicas, ISR, broker failure, and leader election.
- [ ] Explore required acknowledgements, retry/idempotence behavior, retention, compaction, and dead-letter flow.
- [ ] Explore transaction boundaries, exactly-once concepts, heartbeats, session timeout, and max poll interval.
- [ ] Explore cooperative rebalance, batching, compression, schema evolution, and Kafka Streams flow.
- [ ] Keep each advanced simplification visible in the inspector or explanation copy.

## 9. Historical packet/learning quality gate

- [x] Run the done gate script: historical packet/learning gate passes.
- [x] Run a fresh review: historical packet/learning re-review passes.
- [x] Resolve all P0 and P1 findings; historical packet/learning actionable P2 findings are also repaired.
- [x] Run `npm run lint`.
- [x] Run `npm run test`: 14 files / 167 tests pass.
- [x] Run `npm run build`.
- [x] Run `npm run start` against the passing production build and load `http://localhost:3000`; final route/server smoke passes.
- [x] Confirm no backend is required; the client-side local simulator works in the verified production app.
- [x] The historical packet/learning slice reached `READY_FOR_MANUAL_TEST` after its final automated gate, fresh source re-review, and main production-browser suite. User acceptance remains open; this does not certify the current theme/dialog change.
- [ ] Have the user complete `docs/MANUAL_TEST_CHECKLIST.md` and record acceptance before marking `COMPLETE`.

## 10. Process-flow canvas

- [ ] Install and document `@xyflow/react`.
- [ ] Render a bounded producers → topic → partition → group → consumer flow with actual producer identities.
- [ ] Use stable node and edge IDs with custom handles and labels.
- [ ] Open the inspector from nodes and edges.
- [ ] Support pan, zoom, fit view, minimap, node movement, reset, keyboard focus, and reduced motion.
- [ ] Keep the canvas concise and use red/black/white/gray styling.
- [ ] Add flow projection and interaction tests.
- [ ] Add bounded record tokens keyed by actual message ID and source event ID; route them through the matching producer/topic/partition/consumer/commit edges.
- [ ] Keep at most 24 visible tokens, with no per-record React Flow nodes and no mutation of Kafka state from visual animation.
- [ ] Expose message identity on poll events and committed record identity/ranges on commit events so selectors cannot animate an unrelated record.
- [ ] Test duplicate delivery as a new attempt for the same record, exact partition/consumer routing, stable node/edge selection during transit, reduced motion, and no token replay after reload.

## 11. Route experience and visual accessibility

- [ ] Keep `/` almost entirely the polished live process-flow visualization.
- [ ] Keep forms, adding/configuration actions, scenarios, metrics, and timeline on `/customize`.
- [ ] Put the beginner walkthrough, send/read/save exercise, and plain-language teaching on `/guide`.
- [ ] Keep only compact playback/sample/reset controls and a selected dismissible inspector on `/`.
- [ ] Preserve the same client-side simulation state while navigating between routes.
- [ ] Use warm light surfaces, black text, gray structure, and red state accents.
- [ ] Use text labels alongside color for moving, waiting, idle, paused, and failed states.
- [ ] Confirm the opening route has no long introduction, dense cards, forms, or metrics dashboard.
- [x] Keep visible records/events/charts/animation bounded; latest group/message outcomes remain available, superseded attempts use the 200-attempt history budget, and the six-row partition window pins the oldest unresolved failure while allowing visible rows to scroll.
- [ ] Seed a paused deterministic reference workload on fresh boot: `orders`, four partitions, three real producers, three educational brokers, RF3, min ISR2, `acks=all`, `analytics-group`, four consumers, eight nonsequential order keys, and 24 records with queued, read-pending, processed, committed, and failed states. Keep reset and Guide exercise state empty and explicit.

## 12. Interview Guide and Practice

- [ ] Preserve the existing Guide send/read/save exercise exactly, then add collapsed Kafka concepts, interview Q&A, common traps, and situation diagnosis.
- [ ] Add `Practice` to main navigation and build `/practice` plus seven category routes: `easy`, `middle`, `hard`, `extreme-hard`, `most-common`, `trick`, and `situation`.
- [ ] Ensure every category has exactly 50 four-option multiple-choice questions with stable IDs, concept tags, explanations, selected-answer feedback, and progress out of 50.
- [ ] Persist selected category, selected question, and all answers; keep quiz reset independent from simulator reset.

## 13. Opening copy and local persistence

- [ ] Remove the opening Flow `MESSAGE FLOW` strip, `Ready to run`, `Browser simulation`, and separate numbered/stage-label overlay while retaining graph and accessible state semantics.
- [ ] Persist serializable simulator, chart/timeline, and flow UI state in versioned `localStorage`; hydrate client-only with playback paused.
- [ ] Validate stored data and recover from unavailable, invalid, or quota-exceeded storage without blocking the app.
- [ ] Add automated and manual coverage for quiz data, answer/progress reload, simulator/chart reload, independent resets, opening copy, keyboard access, mobile, and reduced motion.

## 14. Individual record transit

- [ ] Produce a record and show one bounded token through Producer → Topic → its allocated Partition.
- [ ] Poll that record and show it on the actual Partition → Consumer edge for the selected group.
- [ ] Commit that record and show it on the actual Consumer → Commit edge only when its offset is included in the commit event.
- [ ] Keep tokens transient, capped at 24, keyed by message/event identity, excluded from React Flow nodes and localStorage, and safe under reduced motion.
- [ ] Verify duplicate attempts, commit ranges, stale metadata, node/edge selection, reload, and accessibility with the updated test plan.

## 15. Technical opening chart and reference workload

- [x] Replace the default row/event-heavy chart with compact partition cards showing order count, record count, unread/backlog, success/failure, and C/P/LEO; expose full rows/payload/timestamps/errors/replicas only in inspectors and detailed Activity.
- [x] Model the exact three-producer/four-partition/four-consumer/eight-order/24-record paused reference workload in `docs/PROJECT_SPEC.md`; preserve failure, retry, commit, and record-retention semantics.
- [x] Route newly produced events and transit tokens from optional local teaching producer IDs; persist producer identity and per-producer counters; keep automatic ticks round-robin across existing producers; preserve unknown provenance on older records and generate fresh unique toolbar order keys while Guide keeps `order-7F3K9`.
- [x] Confirm compact cards and inspector-only details with production-browser checks and root image inspection.
- [x] Fresh independent review is complete for the historical packet/learning integrated slice.
- [ ] Obtain user manual acceptance for this slice.

## 16. Processing outcome and acknowledgement semantics

- [x] Add group-scoped delivery application status and an explicit processing-failure event/action with retry identity and failure reason.
- [x] Preserve topic records across read, success, failure, and commit. The failure action leaves the commit unchanged; both commit modes stop before the latest failed attempt and emit `offset-commit-blocked`. Current-position commit can skip only pending unprocessed work in this lab. Keep commit as a group checkpoint, not a deletion or business-success signal; real Kafka permits explicit commits past failed work.
- [x] Keep visual activity pulses transient with the `1800ms` cleanup TTL and label the opening execution strip `stored`, `checkpoint Σ`, and `commit lag` separately.
- [x] Add `minInSyncReplicas` to the cluster model and make `acks=all` depend on current ISR and min ISR rather than full replication factor.
- [x] Add tests for all delivery states, retry, retention, commit boundaries, and ISR/min-ISR behavior.

## 17. Knowledge audit and footer

- [x] Complete `docs/KAFKA_KNOWLEDGE_AUDIT.md` against Guide, Advanced, inspectors, scenarios, and all Practice banks; record direct Kafka 4.3 source links and changed claims.
- [x] Add the shared black/warm-white/gray/red footer with copyright and the `Creator details pending` placeholder while `src/config/site-profile.ts` remains an empty public profile.
- [x] Historical technical-chart automated gate and fresh review passed with zero P0/P1 findings; current packet/learning review status is at the top of this checklist.
- [x] Historical technical-chart browser rerun and image review passed; that prior milestone reached `READY_FOR_MANUAL_TEST`.
- [ ] Complete the user manual sections before marking `COMPLETE`; collect creator profile details before publishing footer identity.
