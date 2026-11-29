import type { AnchorHTMLAttributes, ReactNode } from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import LearnPage from "@/app/learn/page";
import BeginnerPage from "@/app/learn/beginner/page";
import MediumPage from "@/app/learn/medium/page";
import HighLevelPage from "@/app/learn/high-level/page";
import { useWorkspacePreference, WORKSPACE_PREFERENCE_KEY } from "@/learning/workspace-preference";
import { useLearningProgress } from "@/learning/progress";
import { useKafkaStore } from "@/store/kafka-store";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

vi.mock("@/components/KafkaProcessCanvas", () => ({
  KafkaProcessCanvas: ({ variant, panelId }: { variant: string; panelId: string }) => <div id={panelId} data-testid="chart-panel">{variant}</div>,
}));
vi.mock("@/hooks/useReducedMotion", () => ({ useReducedMotion: () => false }));

beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  useWorkspacePreference.setState({ hydrated: false, lastUsed: null, notice: undefined, recoveryNotice: undefined });
  useKafkaStore.getState().actions.reset();
  useLearningProgress.setState({ hydrated: true, progress: { "keyed-ordering": { prediction: 1, completed: true } } });
});

afterEach(() => {
  cleanup();
  useKafkaStore.getState().actions.reset();
  vi.useRealTimers();
});

describe("learning route entry surfaces", () => {
  it("offers three distinct paths and no invented Resume for a new visitor", () => {
    render(<LearnPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Learn Kafka by following evidence" })).toBeVisible();
    for (const [mode, href] of [["Simple", "/learn/beginner"], ["Medium", "/learn/medium"], ["High-level", "/learn/high-level"]]) {
      expect(screen.getByRole("link", { name: `Open ${mode} workspace` })).toHaveAttribute("href", href);
    }
    expect(screen.queryByRole("link", { name: /Resume/ })).not.toBeInTheDocument();
    expect(screen.getByText(/Simple is a good starting point/)).toBeVisible();
    expect(screen.getByRole("link", { name: "Open current Flow" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Open Guide exercise and experiments" })).toHaveAttribute("href", "/guide");
    expect(screen.getByRole("link", { name: "Browse all Practice sets" })).toHaveAttribute("href", "/practice");
    const workflow = screen.getByRole("region", { name: "Current shared workflow" });
    expect(within(workflow).getByText("Commit lag (records)").parentElement).toHaveTextContent("Commit lag (records)0");
    expect(within(workflow).getByText(/distance from each partition's saved \(committed\) next offset to its log end/)).toHaveTextContent("It does not prove processing success.");
    expect(localStorage.getItem(WORKSPACE_PREFERENCE_KEY)).toBeNull();
  });

  it("renders real shared evidence and distinct actions without running a lesson on entry", () => {
    const actions = useKafkaStore.getState().actions;
    actions.produce({ key: "order-7F3K9", value: "unrelated-live-order" });
    const original = useKafkaStore.getState();
    const baseline = {
      simulation: original.simulation,
      snapshot: original.snapshot,
      practiceProgress: original.practiceProgress,
      progress: useLearningProgress.getState().progress,
    };
    const surfaces = [
      { page: <BeginnerPage />, heading: "Simple workspace", question: /Where does an order go/, practice: "/practice/easy", lesson: "Simple: trace one order" },
      { page: <MediumPage />, heading: "Medium workspace", question: /Why can finished work replay/, practice: "/practice/middle", lesson: "Follow ownership, positions and delivery evidence" },
      { page: <HighLevelPage />, heading: "High-level workspace", question: /What does this evidence prove/, practice: "/practice/extreme-hard", lesson: "Separate local observation from production proof" },
    ];
    for (const surface of surfaces) {
      const view = render(surface.page);
      expect(screen.getByRole("heading", { level: 1, name: surface.heading })).toBeVisible();
      expect(screen.getByText(surface.question)).toBeVisible();
      expect(screen.getByRole("heading", { name: surface.lesson })).toBeVisible();
      const workflow = screen.getByRole("region", { name: "Current shared workflow" });
      expect(within(workflow).getByText("Stored records").parentElement).toHaveTextContent(`Stored records${baseline.snapshot.messageCount}`);
      expect(within(workflow).getByText("Commit lag (records)").parentElement).toHaveTextContent(`Commit lag (records)${baseline.snapshot.totalLag}`);
      expect(within(workflow).getByText(/distance from each partition's saved \(committed\) next offset to its log end/)).toHaveTextContent("It does not prove processing success.");
      expect(screen.getByRole("link", { name: "Learn / All workspaces" })).toHaveAttribute("href", "/learn");
      expect(within(screen.getByRole("navigation", { name: "Recommended Practice sets" })).getAllByRole("link").map((link) => link.getAttribute("href"))).toContain(surface.practice);
      if (surface.heading === "Simple workspace") {
        expect(screen.getByText("SIMPLE / ONE ORDER")).toBeVisible();
        expect(screen.getByRole("button", { name: "Send example" })).toBeEnabled();
        expect(screen.getByRole("button", { name: "Read record" })).toBeDisabled();
        expect(screen.getByRole("button", { name: "Save progress" })).toBeDisabled();
        const chart = screen.getByRole("region", { name: "Shared Kafka chart" });
        expect(within(chart).getAllByRole("tab")).toHaveLength(7);
        expect(within(chart).getByRole("tab", { name: "Flow" })).toHaveAttribute("aria-selected", "true");
        expect(within(chart).getByTestId("chart-panel")).toHaveTextContent("flow");
        expect(screen.getAllByRole("main")).toHaveLength(1);
        fireEvent.click(within(chart).getByRole("tab", { name: "Consumers" }));
        expect(within(chart).getByTestId("chart-panel")).toHaveTextContent("consumers");
      } else if (surface.heading === "Medium workspace") {
        expect(screen.getByRole("button", { name: "Ownership" })).toHaveAttribute("aria-pressed", "true");
        expect(screen.getByRole("button", { name: "Run challenge" })).toBeDisabled();
        expect(screen.getByRole("region", { name: "Shared Kafka chart" })).toBeVisible();
        expect(within(screen.getByRole("region", { name: "Shared Kafka chart" })).getByRole("tab", { name: "Consumers" })).toHaveAttribute("aria-selected", "true");
      } else {
        expect(screen.getByRole("button", { name: "Replay vs skip" })).toHaveAttribute("aria-pressed", "true");
        expect(screen.getAllByRole("button", { name: "Run challenge" })).toHaveLength(2);
        expect(screen.getAllByRole("region", { name: "Shared Kafka chart" })).toHaveLength(1);
        expect(within(screen.getByRole("region", { name: "Shared Kafka chart" })).getByRole("tab", { name: "Delivery" })).toHaveAttribute("aria-selected", "true");
      }
      expect(useKafkaStore.getState().simulation).toBe(baseline.simulation);
      expect(useKafkaStore.getState().snapshot).toBe(baseline.snapshot);
      expect(useKafkaStore.getState().practiceProgress).toBe(baseline.practiceProgress);
      expect(useLearningProgress.getState().progress).toEqual(baseline.progress);
      view.unmount();
    }
    expect(useWorkspacePreference.getState().lastUsed).toBe("high-level");
    expect(JSON.parse(localStorage.getItem(WORKSPACE_PREFERENCE_KEY)!)).toEqual({ version: 1, lastUsed: "high-level" });
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
    render(<LearnPage />);
    expect(screen.getByRole("link", { name: "Resume High-level workspace" })).toHaveAttribute("href", "/learn/high-level");
  });

  it("a direct Medium bookmark wins over a saved Beginner preference, and resets stay independent", () => {
    localStorage.setItem(WORKSPACE_PREFERENCE_KEY, JSON.stringify({ version: 1, lastUsed: "beginner" }));
    useKafkaStore.getState().actions.answerPracticeQuestion?.("easy", "easy-1", "a");
    const answers = useKafkaStore.getState().practiceProgress.answers;
    render(<MediumPage />);
    expect(screen.getByRole("heading", { name: "Medium workspace" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Middle Practice" })).toHaveAttribute("href", "/practice/middle");
    expect(useWorkspacePreference.getState().lastUsed).toBe("medium");
    expect(useKafkaStore.getState().practiceProgress.answers).toEqual(answers);
    useKafkaStore.getState().actions.reset();
    useLearningProgress.getState().reset();
    expect(useWorkspacePreference.getState().lastUsed).toBe("medium");
  });

  it("ignores an invalid saved Resume and shows recovery without blocking workspace entry", () => {
    localStorage.setItem(WORKSPACE_PREFERENCE_KEY, JSON.stringify({ version: 1, lastUsed: "middle" }));
    const landing = render(<LearnPage />);
    expect(screen.queryByRole("link", { name: /Resume/ })).not.toBeInTheDocument();
    expect(screen.getAllByRole("status").find((status) => status.textContent?.includes("Saved workspace choice was invalid"))).toBeInTheDocument();
    landing.unmount();
    render(<BeginnerPage />);
    expect(screen.getByRole("heading", { name: "Simple workspace" })).toBeVisible();
    expect(screen.getAllByRole("status").find((status) => status.textContent?.includes("Saved workspace choice was invalid"))).toBeInTheDocument();
    expect(useWorkspacePreference.getState().lastUsed).toBe("beginner");
  });

  it("offers Resume for a validated saved choice without changing it on landing", () => {
    localStorage.setItem(WORKSPACE_PREFERENCE_KEY, JSON.stringify({ version: 1, lastUsed: "medium" }));
    render(<LearnPage />);
    expect(screen.getByRole("link", { name: "Resume Medium workspace" })).toHaveAttribute("href", "/learn/medium");
    expect(localStorage.getItem(WORKSPACE_PREFERENCE_KEY)).toBe(JSON.stringify({ version: 1, lastUsed: "medium" }));
    expect(useWorkspacePreference.getState().lastUsed).toBe("medium");
  });

  it("switching workspaces does not pause active playback", () => {
    const actions = useKafkaStore.getState().actions;
    actions.startReading?.();
    const before = useKafkaStore.getState().snapshot;
    const page = render(<BeginnerPage />);
    page.rerender(<HighLevelPage />);
    expect(useKafkaStore.getState().snapshot).toBe(before);
    expect(useKafkaStore.getState().snapshot.running).toBe(true);
    expect(useWorkspacePreference.getState().lastUsed).toBe("high-level");
    act(() => { vi.advanceTimersByTime(100); });
    expect(useKafkaStore.getState().snapshot.running).toBe(true);
  });

  it("keeps the keyed-ordering continuation passive until Run and exposes only its global experiment", () => {
    useLearningProgress.setState({ progress: {}, hydrated: true, notice: undefined });
    const actions = useKafkaStore.getState().actions;
    actions.configureTopology?.({ topicName: "orders", partitionCount: 3 });
    const before = useKafkaStore.getState().simulation;
    const page = render(<BeginnerPage />);

    expect(screen.getByRole("heading", { name: "Same key, ordered lane" })).toBeVisible();
    expect(screen.getByText(/With the partition count and partitioner unchanged/)).toBeVisible();
    expect(screen.getByRole("heading", { name: /Created → paid → shipped/, level: 4 })).toBeVisible();
    const keyedLesson = screen.getByRole("region", { name: "Same key, ordered lane" });
    expect(within(keyedLesson).getAllByRole("radio")).toHaveLength(3);
    expect(screen.queryByRole("button", { name: /Find the duplicate|Spot the missing work|Diagnose idle workers|Rescue a failed order|Next challenge/ })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Run challenge" })).toBeDisabled();
    expect(screen.getByRole("note")).toHaveTextContent("Run replaces the current workflow");
    expect(useKafkaStore.getState().simulation).toBe(before);

    fireEvent.click(screen.getByLabelText("One partition, offsets 0, 1, 2"));
    expect(useKafkaStore.getState().simulation).toBe(before);
    fireEvent.click(screen.getByLabelText("One new partition per event"));
    expect(screen.getByRole("button", { name: "Run challenge" })).toBeEnabled();
    expect(useKafkaStore.getState().simulation).toBe(before);
    expect(useLearningProgress.getState().progress["keyed-ordering"]?.prediction).toBe(1);

    fireEvent.click(screen.getByRole("button", { name: "Run challenge" }));
    const after = useKafkaStore.getState().snapshot;
    const populated = after.partitions.filter((partition) => partition.messages.length > 0);
    expect(populated).toHaveLength(1);
    expect(populated[0].messages.map(({ key, offset }) => ({ key, offset }))).toEqual([
      { key: "order-LEARN", offset: 0 },
      { key: "order-LEARN", offset: 1 },
      { key: "order-LEARN", offset: 2 },
    ]);
    expect(after.partitions.filter((partition) => partition.id !== populated[0].id).every((partition) => partition.logEndOffset === 0)).toBe(true);
    expect(useLearningProgress.getState().progress).toEqual({ "keyed-ordering": { prediction: 1, completed: true } });
    expect(screen.getByText("Captured from this run")).toBeVisible();
    fireEvent.click(screen.getByText("Trace before and after", { selector: "summary" }));
    expect(screen.getByRole("region", { name: "After state path" })).toBeVisible();

    act(() => useKafkaStore.getState().actions.produce({ key: "another-order", value: "new-live-record" }));
    expect(screen.getByText(/These are captured results from your earlier run/)).toBeVisible();
    expect(screen.getByText("Captured from this run")).toBeVisible();
    page.unmount();
  });

  it("runs Medium's selected diagnostic case and keeps case navigation passive", () => {
    render(<MediumPage />);
    const before = useKafkaStore.getState().snapshot;
    fireEvent.click(screen.getByLabelText("No: two members are idle, and the hot partition has one owner"));
    expect(useKafkaStore.getState().snapshot).toBe(before);
    fireEvent.click(screen.getByRole("button", { name: "Run challenge" }));

    const after = useKafkaStore.getState().snapshot;
    expect(after.consumers).toHaveLength(5);
    expect(after.partitions).toHaveLength(3);
    expect(after.consumers.filter((consumer) => consumer.assignedPartitions.length > 0)).toHaveLength(3);
    expect(after.consumers.filter((consumer) => consumer.assignedPartitions.length === 0)).toHaveLength(2);
    expect(screen.getByText("Captured from this run")).toBeVisible();

    const afterRun = useKafkaStore.getState().snapshot;
    fireEvent.click(screen.getByRole("button", { name: "Replay and lag" }));
    expect(useKafkaStore.getState().snapshot).toBe(afterRun);
    expect(screen.getByRole("heading", { name: "Does completed work still count as lag?" })).toBeVisible();
    expect(within(screen.getByRole("region", { name: "Shared Kafka chart" })).getByRole("tab", { name: "Offsets & lag" })).toHaveAttribute("aria-selected", "true");
  });

  it("keeps High-level comparison runs explicit and labels the shared chart as live evidence", () => {
    render(<HighLevelPage />);
    const before = useKafkaStore.getState().snapshot;
    expect(screen.getByText(/captured comparisons, not simultaneous live workflows/)).toBeVisible();
    expect(screen.getAllByRole("button", { name: "Run challenge" })).toHaveLength(2);
    expect(screen.getAllByRole("button", { name: "Run challenge" }).every((button) => button.hasAttribute("disabled"))).toBe(true);

    fireEvent.click(screen.getByLabelText("The same record can be delivered again"));
    expect(useKafkaStore.getState().snapshot).toBe(before);
    fireEvent.click(screen.getAllByRole("button", { name: "Run challenge" })[0]);
    expect(screen.getByText("Captured from this run")).toBeVisible();
    const afterRun = useKafkaStore.getState().snapshot;

    fireEvent.click(screen.getByRole("button", { name: "Broker evidence" }));
    expect(useKafkaStore.getState().snapshot).toBe(afterRun);
    expect(screen.getByRole("heading", { name: "What can acknowledgements and replicas prove?" })).toBeVisible();
    const chart = screen.getByRole("region", { name: "Shared Kafka chart" });
    expect(within(chart).getAllByRole("tab")).toHaveLength(7);
    expect(within(chart).getByRole("tab", { name: "Replication" })).toHaveAttribute("aria-selected", "true");
    const prepareReplication = screen.queryByRole("button", { name: "Prepare replication evidence (acks=all)" });
    if (prepareReplication) fireEvent.click(prepareReplication);
    expect(useKafkaStore.getState().snapshot.cluster?.requiredAcks).toBe("all");
  });
});
