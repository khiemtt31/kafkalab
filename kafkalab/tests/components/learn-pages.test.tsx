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
    for (const mode of ["Beginner", "Medium", "High-level"]) {
      expect(screen.getByRole("link", { name: `Open ${mode} workspace` })).toHaveAttribute("href", `/learn/${mode.toLowerCase()}`);
    }
    expect(screen.queryByRole("link", { name: /Resume/ })).not.toBeInTheDocument();
    expect(screen.getByText(/Beginner is a good starting point/)).toBeVisible();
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
      { page: <BeginnerPage />, heading: "Beginner workspace", question: /Where does an order go/, practice: "/practice/easy", lesson: "Trace one order" },
      { page: <MediumPage />, heading: "Medium workspace", question: /Why can finished work replay/, practice: "/practice/middle", lesson: "Investigate a surprising result" },
      { page: <HighLevelPage />, heading: "High-level workspace", question: /What does this evidence prove/, practice: "/practice/extreme-hard", lesson: "Review evidence and limits" },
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
      if (surface.heading === "Beginner workspace") {
        expect(screen.getByRole("button", { name: "Send example" })).toBeEnabled();
        expect(screen.getByRole("button", { name: "Read record" })).toBeDisabled();
        expect(screen.getByRole("button", { name: "Save progress" })).toBeDisabled();
      } else {
        expect(screen.queryByRole("button", { name: /Run challenge|Send example/ })).not.toBeInTheDocument();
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
    expect(screen.getByRole("heading", { name: "Beginner workspace" })).toBeVisible();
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
});
