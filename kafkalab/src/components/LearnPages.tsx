"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useKafkaLabStoreAdapter, useKafkaStore } from "@/store/kafka-store";
import { useWorkspacePreference, type WorkspaceMode, workspaceModes } from "@/learning/workspace-preference";
import type { ExperimentId } from "@/learning/experiments";
import type { ChartVariantId } from "./chart-views";
import { OneRecordExercise } from "./OneRecordExercise";
import { GuideExperiments } from "./GuideExperiments";
import { KafkaVisualLab } from "./KafkaVisualLab";
import "./learn-pages.css";

const modes = {
  beginner: { name: "Simple", audience: "New to Kafka", outcome: "Follow one order from storage to a saved position.", question: "Where does an order go, and what does Save mean?" },
  medium: { name: "Medium", audience: "Comfortable with offsets", outcome: "Diagnose ownership, lag, replay and skipped work.", question: "Why can finished work replay?" },
  "high-level": { name: "High-level", audience: "Designing reliable systems", outcome: "Separate local evidence from production guarantees.", question: "What does this evidence prove — and what does it not prove?" },
} as const;

function usePreference(mode?: WorkspaceMode) {
  const hydrated = useWorkspacePreference((state) => state.hydrated);
  const hydrate = useWorkspacePreference((state) => state.hydrate);
  const enter = useWorkspacePreference((state) => state.enter);
  useEffect(() => { hydrate(); }, [hydrate]);
  useEffect(() => { if (hydrated && mode) enter(mode); }, [hydrated, mode, enter]);
  return {
    hydrated,
    lastUsed: useWorkspacePreference((state) => state.lastUsed),
    notice: useWorkspacePreference((state) => state.notice),
  };
}

function PreferenceNotice({ notice }: { notice?: string }) {
  return notice ? <p className="kl-learn-notice" role="status">{notice}</p> : null;
}

function CurrentWorkflow() {
  const snapshot = useKafkaStore((state) => state.snapshot);
  return <section className="kl-learn-current" aria-labelledby="current-workflow-title">
    <h2 id="current-workflow-title">Current shared workflow</h2>
    <p>Live state from this browser simulation, not a Kafka broker or a completed lesson.</p>
    <dl>
      <div><dt>Stored records</dt><dd>{snapshot.messageCount}</dd></div>
      <div><dt>Selected group</dt><dd>{snapshot.selectedGroupId || "unavailable"}</dd></div>
      <div><dt>Commit lag (records)</dt><dd>{snapshot.selectedGroupId ? snapshot.totalLag : "unavailable"}</dd></div>
      <div><dt>Playback</dt><dd>{snapshot.running ? "Running" : "Paused"}</dd></div>
    </dl>
    <p>For the selected group, commit lag is the distance from each partition&apos;s saved (committed) next offset to its log end, summed across partitions. It does not prove processing success.</p>
  </section>;
}

function ExistingDestinations() {
  return <nav className="kl-learn-links" aria-label="Existing learning destinations">
    <Link href="/">Open current Flow</Link>
    <Link href="/guide">Open Guide exercise and experiments</Link>
    <Link href="/practice">Browse all Practice sets</Link>
  </nav>;
}

export function LearnLanding() {
  const { hydrated, lastUsed, notice } = usePreference();
  return <main id="main-content" className="kl-learn-page">
    <header className="kl-learn-intro">
      <span className="kl-overline">LEARN / CHOOSE A PATH</span>
      <h1>Learn Kafka by following evidence</h1>
      <p>One shared browser simulation. Choose how deeply you want to investigate; switching paths does not reset your workflow.</p>
    </header>
    <PreferenceNotice notice={notice} />
    {hydrated && lastUsed ? <p className="kl-learn-resume"><Link href={`/learn/${lastUsed}`}>Resume {modes[lastUsed].name} workspace <span aria-hidden="true">→</span></Link></p> : null}
    {hydrated && !lastUsed ? <p className="kl-learn-hint">New here? Simple is a good starting point. You can choose any path.</p> : null}
    <div className="kl-learn-grid" aria-label="Learning workspaces">
      {workspaceModes.map((mode) => <article className="kl-learn-card" key={mode}>
        <span className="kl-overline">{modes[mode].audience}</span>
        <h2>{modes[mode].name}</h2>
        <p>{modes[mode].outcome}</p>
        <Link href={`/learn/${mode}`}>Open {modes[mode].name} workspace <span aria-hidden="true">→</span></Link>
      </article>)}
    </div>
    <CurrentWorkflow />
    <ExistingDestinations />
  </main>;
}

const practiceLinks: Record<WorkspaceMode, Array<{ href: string; label: string }>> = {
  beginner: [{ href: "/practice/easy", label: "Easy Practice" }, { href: "/practice/most-common", label: "Most common Practice" }],
  medium: [{ href: "/practice/middle", label: "Middle Practice" }, { href: "/practice/hard", label: "Hard Practice" }, { href: "/practice/situation", label: "Situations Practice" }],
  "high-level": [{ href: "/practice/hard", label: "Hard Practice" }, { href: "/practice/extreme-hard", label: "Extreme hard Practice" }, { href: "/practice/trick", label: "Trick questions" }, { href: "/practice/situation", label: "Situations Practice" }],
};

type WorkspaceCase = {
  id: string;
  label: string;
  question: string;
  prompt: string;
  variant: ChartVariantId;
  experiment?: ExperimentId;
  lookFor: string;
  boundary: string;
};

const mediumCases: WorkspaceCase[] = [
  {
    id: "ownership",
    label: "Ownership",
    question: "Who owns the hot partition?",
    prompt: "Predict whether five members can all process three partitions carrying one hot key, then run the local scaling case.",
    variant: "consumers",
    experiment: "worker-scaling",
    lookFor: "Exactly one owner per partition, three assigned members and two idle members. The hot key remains in one partition.",
    boundary: "This is a deterministic local assignment, not Kafka's distributed coordinator or a production throughput measurement.",
  },
  {
    id: "replay",
    label: "Replay and lag",
    question: "Does completed work still count as lag?",
    prompt: "Predict what restart does after a handler succeeds but the group has not saved its next offset.",
    variant: "offsets",
    experiment: "replay-before-commit",
    lookFor: "The same record identity is delivered on a later attempt; application success and the unchanged committed next offset are separate evidence.",
    boundary: "A browser crash fixture demonstrates the replay window; it does not execute an external side effect.",
  },
  {
    id: "skip",
    label: "Skipped work",
    question: "Why can a checkpoint hide unfinished work?",
    prompt: "Predict the result of saving position 1 before processing record 0, then inspect the stored record and restarted poll.",
    variant: "delivery",
    experiment: "commit-before-processing",
    lookFor: "The record remains stored while the group resumes after it. A committed position is not proof that the handler completed.",
    boundary: "The early-commit case is an explicit teaching fixture. Real clients can choose different commit policies.",
  },
  {
    id: "failure",
    label: "Failure and retry",
    question: "What changes before a failed record is committed?",
    prompt: "Predict which evidence changes when the same record is retried, then commit only after the successful retry remains eligible.",
    variant: "delivery",
    experiment: "failure-retry-commit",
    lookFor: "The record identity and partition stay stable while attempt and outcome change; the separate commit advances the group checkpoint.",
    boundary: "The lab guards failed-work commit gaps, but no handler, retry topic or external database is executed.",
  },
];

const highLevelCases: Array<WorkspaceCase & { comparison?: [ExperimentId, ExperimentId]; concept: string; tradeoff: string; production: string }> = [
  {
    id: "side-effect",
    label: "Replay vs skip",
    question: "Which failure is safer around a side effect?",
    prompt: "Run the two cases one at a time. They are captured comparisons, not simultaneous live workflows.",
    variant: "delivery",
    comparison: ["replay-before-commit", "commit-before-processing"],
    lookFor: "Replay preserves the stored record for another attempt; early commit can skip application work while the record remains stored.",
    boundary: "The simulator cannot observe a payment or database. Production code needs an idempotency key or inbox in the side-effect transaction.",
    concept: "Consumer progress is a checkpoint, not a transaction covering an external side effect.",
    tradeoff: "Committing after the side effect leaves a duplicate window; committing before it risks skipped work.",
    production: "Use idempotency records, transactional boundaries and integration tests around the actual dependency.",
  },
  {
    id: "hot-key",
    label: "Hot-key scaling",
    question: "Why did adding workers not split the hot key?",
    prompt: "Predict the ownership result, then inspect the partition owners and per-partition positions.",
    variant: "consumers",
    experiment: "worker-scaling",
    lookFor: "One group member owns each partition, so extra members are idle and one owner still handles the hot partition.",
    boundary: "Changing keys or partitions can change ordering boundaries; this experiment does not measure production throughput.",
    concept: "Partition ownership is the parallelism boundary inside a consumer group.",
    tradeoff: "More members help only when there are available partitions; repartitioning can trade ordering for throughput.",
    production: "Measure key distribution, per-partition lag, handler latency and downstream capacity before changing topology.",
  },
  {
    id: "broker-evidence",
    label: "Broker evidence",
    question: "What can acknowledgements and replicas prove?",
    prompt: "Inspect the replication perspective and read the leader, replica, ISR and acknowledgement evidence without treating it as consumer progress.",
    variant: "replication",
    lookFor: "Leader, replicas, in-sync replicas and the simulated acknowledgement policy describe broker-side evidence, not handler completion.",
    boundary: "This browser state is an educational cluster model; it is not a broker durability, network or failover proof.",
    concept: "Producer acknowledgement and consumer checkpoint answer different questions.",
    tradeoff: "Stronger acknowledgement policies can trade latency or availability for replication evidence.",
    production: "Verify broker metrics, ISR transitions, acknowledgement configuration and failure recovery with integration tests.",
  },
  {
    id: "retry",
    label: "Retry boundary",
    question: "What does a retry actually resolve?",
    prompt: "Run the failed-record case, then commit separately only while the captured owner, attempt and position still match.",
    variant: "delivery",
    experiment: "failure-retry-commit",
    lookFor: "A later successful attempt is still the same stored record; only the explicit commit moves the group checkpoint.",
    boundary: "The local failed-work guard is a teaching safety policy, not a universal Kafka client rule.",
    concept: "Delivery outcome, record identity and committed position are distinct evidence.",
    tradeoff: "Blocking preserves order but can reduce availability; quarantine or retry topics change the operational tradeoff.",
    production: "Define bounded retries, dead-letter handling, alerting and idempotent side effects for the actual service.",
  },
  {
    id: "limits",
    label: "Model limits",
    question: "Which claims still need production proof?",
    prompt: "Inspect activity and replication evidence, then separate what this local snapshot shows from what it cannot establish.",
    variant: "activity",
    lookFor: "Events, positions and delivery outcomes are local observations. They do not establish broker durability, coordinator timing or external business success.",
    boundary: "No real broker, schema registry, external service or wire-protocol operation is connected to this lab.",
    concept: "A deterministic teaching model can expose causal relationships without reproducing every distributed-system failure mode.",
    tradeoff: "A simpler local model makes cause and effect visible, but it cannot substitute for distributed failure testing or operational telemetry.",
    production: "Use broker telemetry, client metrics, tracing, chaos tests and end-to-end integration tests for production claims.",
  },
];

function CaseNavigation({ label, cases, activeIndex, onChange }: { label: string; cases: WorkspaceCase[]; activeIndex: number; onChange: (index: number) => void }) {
  return <nav className="kl-learn-case-nav" aria-label={label}>
    {cases.map((item, index) => <button key={item.id} type="button" aria-pressed={activeIndex === index} onClick={() => onChange(index)}>
      <span aria-hidden="true">{index + 1}</span>{item.label}
    </button>)}
  </nav>;
}

function SharedCaseChart({ store, mode, item }: { store: ReturnType<typeof useKafkaLabStoreAdapter>; mode: string; item: WorkspaceCase }) {
  const liveCluster = useKafkaStore((state) => state.snapshot.cluster);
  return <section className="kl-learn-case-chart" aria-labelledby={`${mode}-${item.id}-chart-title`}>
    <div className="kl-learn-case-chart-heading">
      <div><span className="kl-overline">LIVE SHARED EVIDENCE</span><h4 id={`${mode}-${item.id}-chart-title`}>Inspect the current workflow</h4></div>
      <p>Perspective changes are passive. A case Run may replace this one shared workflow, and captured evidence is labelled separately.</p>
    </div>
    {item.variant === "replication" ? <div className="kl-learn-cluster-action">
      <p>{liveCluster?.requiredAcks === "all" ? "The educational broker state is ready. Preparing it again is explicit and remains local; this does not contact a broker." : "Replication evidence is unavailable until you explicitly prepare the educational broker state. This does not contact a broker."}</p>
      <button type="button" className="kl-button kl-button--dark" onClick={() => { store.actions.createCluster?.(); store.actions.setAcks?.("all"); }}>Prepare replication evidence (acks=all)</button>
    </div> : null}
    <KafkaVisualLab key={`${mode}-${item.id}`} store={store} embedded initialVariant={item.variant} showChallenge={false} />
  </section>;
}

function MediumPath({ store }: { store: ReturnType<typeof useKafkaLabStoreAdapter> }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const item = mediumCases[activeIndex];
  return <section className="kl-learn-mode-path" aria-labelledby="medium-path-title">
    <header>
      <span className="kl-overline">MEDIUM / DIAGNOSE A CAUSE</span>
      <h2 id="medium-path-title">Follow ownership, positions and delivery evidence</h2>
      <p>Choose one case, make a prediction, Run it explicitly, then use the live chart to explain the captured result. The cases share one simulation.</p>
    </header>
    <CaseNavigation label="Medium diagnostic cases" cases={mediumCases} activeIndex={activeIndex} onChange={setActiveIndex} />
    <article className="kl-learn-case-frame">
      <span className="kl-overline">CASE {activeIndex + 1} / {mediumCases.length}</span>
      <h3>{item.question}</h3>
      <p>{item.prompt}</p>
      {item.experiment ? <GuideExperiments compact fixedExperiment={item.experiment} /> : null}
      <dl className="kl-learn-case-facts">
        <div><dt>Look for</dt><dd>{item.lookFor}</dd></div>
        <div><dt>Boundary</dt><dd>{item.boundary}</dd></div>
      </dl>
      <SharedCaseChart store={store} mode="medium" item={item} />
    </article>
  </section>;
}

function HighLevelPath({ store }: { store: ReturnType<typeof useKafkaLabStoreAdapter> }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const item = highLevelCases[activeIndex];
  const experimentItems = item.comparison ?? (item.experiment ? [item.experiment] : []);
  return <section className="kl-learn-mode-path" aria-labelledby="high-level-path-title">
    <header>
      <span className="kl-overline">HIGH-LEVEL / WEIGH THE TRADEOFF</span>
      <h2 id="high-level-path-title">Separate local observation from production proof</h2>
      <p>Use the evidence to make a falsifiable design argument. A captured run can inform a tradeoff, but it is never a live broker or business-outcome guarantee.</p>
    </header>
    <CaseNavigation label="High-level design cases" cases={highLevelCases} activeIndex={activeIndex} onChange={setActiveIndex} />
    <article className="kl-learn-case-frame">
      <span className="kl-overline">CASE {activeIndex + 1} / {highLevelCases.length}</span>
      <h3>{item.question}</h3>
      <p>{item.prompt}</p>
      {experimentItems.length > 0 ? <div className={`kl-learn-experiment-comparison${experimentItems.length > 1 ? " is-comparison" : ""}`}>
        {experimentItems.map((experiment) => <GuideExperiments key={experiment} compact fixedExperiment={experiment} />)}
      </div> : null}
      <dl className="kl-learn-case-facts">
        <div><dt>Local observation</dt><dd>{item.lookFor}</dd></div>
        <div><dt>Kafka concept</dt><dd>{item.concept}</dd></div>
        <div><dt>Tradeoff</dt><dd>{item.tradeoff}</dd></div>
        <div><dt>Production evidence still needed</dt><dd>{item.production}</dd></div>
        <div><dt>Model boundary</dt><dd>{item.boundary}</dd></div>
      </dl>
      <p className="kl-learn-case-next"><strong>Next step</strong> {activeIndex < highLevelCases.length - 1 ? `Choose ${highLevelCases[activeIndex + 1].label} when you are ready to test a different claim.` : "Open the Guide reference and experiments for the shared cases and their model limits."} <Link href="/guide">Open Guide reference</Link></p>
      <SharedCaseChart store={store} mode="high-level" item={item} />
    </article>
  </section>;
}

function WorkspaceContent({ mode, store }: { mode: WorkspaceMode; store: ReturnType<typeof useKafkaLabStoreAdapter> }) {
  if (mode === "beginner") return <section className="kl-learn-lesson" aria-labelledby="beginner-path">
    <h2 id="beginner-path">Simple: trace one order</h2>
    <p>A partition is an ordered log. Its offsets are local to that partition; a multi-partition topic has no single global order.</p>
    <OneRecordExercise showPrediction />
    <div className="kl-learn-keyed-lesson">
      <h3 id="keyed-ordering-title">Next: what if the same key is sent again?</h3>
      <p>With the partition count and partitioner unchanged, predict whether three events with one key share a partition and get offsets 0, 1, and 2. Run is the only action here that replaces the shared workflow.</p>
      <GuideExperiments compact fixedExperiment="keyed-ordering" />
    </div>
    <section className="kl-learn-chart-lesson" aria-labelledby="simple-chart-title">
      <h3 id="simple-chart-title">Now follow the same workflow in the shared chart</h3>
      <p>This chart reads the current simulation. Changing its perspective does not run an experiment or replace your records.</p>
      <KafkaVisualLab store={store} embedded initialVariant="flow" showChallenge={false} />
    </section>
  </section>;
  if (mode === "medium") return <MediumPath store={store} />;
  return <HighLevelPath store={store} />;
}

export function LearnWorkspace({ mode }: { mode: WorkspaceMode }) {
  const { notice } = usePreference(mode);
  const store = useKafkaLabStoreAdapter();
  return <main id="main-content" className="kl-learn-page">
    <nav className="kl-learn-back" aria-label="Workspace breadcrumb"><Link href="/learn">Learn / All workspaces</Link></nav>
    <header className="kl-learn-intro">
      <span className="kl-overline">LEARN / {modes[mode].name.toUpperCase()}</span>
      <h1>{modes[mode].name} workspace</h1>
      <p>{modes[mode].question}</p>
    </header>
    <PreferenceNotice notice={notice} />
    <div className="kl-learn-workspace-grid"><WorkspaceContent mode={mode} store={store} /><CurrentWorkflow /></div>
    <nav className="kl-learn-links" aria-label="Recommended Practice sets">
      {practiceLinks[mode].map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}
    </nav>
    <p className="kl-learn-hint">{mode === "beginner" ? "Simple reuses the same one-record exercise as Guide, the shared keyed-ordering experiment, and the same live chart." : mode === "medium" ? "Medium is a four-case diagnostic path. Each case uses real shared experiment evidence and a relevant chart perspective." : "High-level is a five-case design path. It compares delivery choices, inspects broker evidence and names the production proof still needed."}</p>
    <ExistingDestinations />
    <nav className="kl-learn-links" aria-label="Other workspaces">
      {workspaceModes.filter((candidate) => candidate !== mode).map((candidate) => <Link href={`/learn/${candidate}`} key={candidate}>Switch to {modes[candidate].name}</Link>)}
    </nav>
  </main>;
}
