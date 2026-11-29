"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useKafkaStore } from "@/store/kafka-store";
import { useWorkspacePreference, type WorkspaceMode, workspaceModes } from "@/learning/workspace-preference";
import { OneRecordExercise } from "./OneRecordExercise";
import { GuideExperiments } from "./GuideExperiments";
import "./learn-pages.css";

const modes = {
  beginner: { name: "Beginner", audience: "New to Kafka", outcome: "Follow one order from storage to a saved position.", question: "Where does an order go, and what does Save mean?" },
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
    {hydrated && !lastUsed ? <p className="kl-learn-hint">New here? Beginner is a good starting point. You can choose any path.</p> : null}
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

function WorkspaceContent({ mode }: { mode: WorkspaceMode }) {
  if (mode === "beginner") return <section className="kl-learn-lesson" aria-labelledby="beginner-path">
    <h2 id="beginner-path">Trace one order</h2>
    <p>A partition is an ordered log. Its offsets are local to that partition; a multi-partition topic has no single global order.</p>
    <OneRecordExercise showPrediction />
    <div className="kl-learn-keyed-lesson">
      <h3 id="keyed-ordering-title">Next: what if the same key is sent again?</h3>
      <p>With the partition count and partitioner unchanged, predict whether three events with one key share a partition and get offsets 0, 1, and 2. Run is the only action here that replaces the shared workflow.</p>
      <GuideExperiments compact fixedExperiment="keyed-ordering" />
    </div>
  </section>;
  if (mode === "medium") return <section className="kl-learn-lesson" aria-labelledby="medium-investigation">
    <h2 id="medium-investigation">Investigate a surprising result</h2>
    <p>Can a processed record replay because the group did not save its next offset? Check who owns its partition and compare read next with committed next in the current Flow.</p>
    <p><Link href="/guide">Open existing ownership, replay and failure experiments</Link>. Running a Guide challenge explicitly replaces the current workflow; this page does not run one.</p>
    <p>For evidence, inspect the Consumers, Offsets &amp; lag, and Delivery perspectives in Flow. A commit is not proof of handler success.</p>
  </section>;
  return <section className="kl-learn-lesson" aria-labelledby="high-level-review">
    <h2 id="high-level-review">Review evidence and limits</h2>
    <dl>
      <div><dt>Local observation</dt><dd>The shared snapshot above reports stored records and group commit lag, not broker durability or external side effects.</dd></div>
      <div><dt>Kafka concept</dt><dd>Partition ownership limits same-key parallelism; broker acknowledgements and consumer progress answer different questions.</dd></div>
      <div><dt>Tradeoff to investigate</dt><dd>Compare replay-before-commit with commit-before-processing using the existing Guide experiments, one run at a time.</dd></div>
      <div><dt>Production proof needed</dt><dd>Use real broker telemetry and integration tests for durability, timing and external business outcomes.</dd></div>
    </dl>
    <p><Link href="/guide">Open Guide experiments and optional reference</Link>. No real Kafka broker is connected to this educational simulation.</p>
  </section>;
}

export function LearnWorkspace({ mode }: { mode: WorkspaceMode }) {
  const { notice } = usePreference(mode);
  return <main id="main-content" className="kl-learn-page">
    <nav className="kl-learn-back" aria-label="Workspace breadcrumb"><Link href="/learn">Learn / All workspaces</Link></nav>
    <header className="kl-learn-intro">
      <span className="kl-overline">LEARN / {modes[mode].name.toUpperCase()}</span>
      <h1>{modes[mode].name} workspace</h1>
      <p>{modes[mode].question}</p>
    </header>
    <PreferenceNotice notice={notice} />
    <div className="kl-learn-workspace-grid"><WorkspaceContent mode={mode} /><CurrentWorkflow /></div>
    <nav className="kl-learn-links" aria-label="Recommended Practice sets">
      {practiceLinks[mode].map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}
    </nav>
    <p className="kl-learn-hint">{mode === "beginner" ? "Steps 1–3 use the same one-record exercise as Guide. This is a focused first slice, not the complete Beginner curriculum." : "These are entry questions, not a completed mode curriculum. Use the existing Flow, Guide and Practice for interactive evidence."}</p>
    <ExistingDestinations />
    <nav className="kl-learn-links" aria-label="Other workspaces">
      {workspaceModes.filter((candidate) => candidate !== mode).map((candidate) => <Link href={`/learn/${candidate}`} key={candidate}>Switch to {modes[candidate].name}</Link>)}
    </nav>
  </main>;
}
