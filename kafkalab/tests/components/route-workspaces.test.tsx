import type { AnchorHTMLAttributes, ReactNode } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GuidePage } from "@/components/GuidePage";
import { PracticeHub } from "@/components/PracticeHub";
import { useKafkaStore } from "@/store/kafka-store";
import { useLearningProgress } from "@/learning/progress";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe("route workspace interactions with the real simulation store", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    useLearningProgress.setState({ progress: {}, hydrated: false, notice: undefined });
    useKafkaStore.getState().actions.reset();
  });

  afterEach(() => {
    cleanup();
    useKafkaStore.getState().actions.reset();
    vi.useRealTimers();
  });

  it("guides one record through separate send, read, and manual save steps", () => {
    useKafkaStore.getState().actions.produce({ key: null, value: "previous-work" });
    render(<GuidePage />);
    expect(screen.getByRole("button", { name: "Read record" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Save progress" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Send example" }));
    let snapshot = useKafkaStore.getState().snapshot;
    expect(snapshot.messageCount).toBe(1);
    expect(snapshot.partitions.flatMap((partition) => partition.messages).map((message) => message.key)).toEqual(["order-7F3K9"]);
    expect(snapshot.partitions.flatMap((partition) => partition.messages).map((message) => message.value)).toEqual(["order-created"]);
    expect(snapshot.consumers[0].autoCommit).toBe(false);
    expect(snapshot.totalLag).toBe(1);
    expect(screen.getByRole("button", { name: "Read record" })).toBeEnabled();

    fireEvent.click(screen.getByRole("button", { name: "Read record" }));
    act(() => { vi.advanceTimersByTime(1000); });
    snapshot = useKafkaStore.getState().snapshot;
    expect(snapshot.messageCount).toBe(1);
    expect(snapshot.producerRunning).toBe(false);
    expect(snapshot.running).toBe(false);
    expect(snapshot.partitions.reduce((sum, partition) => sum + (partition.currentOffset ?? 0), 0)).toBe(1);
    expect(snapshot.partitions.reduce((sum, partition) => sum + (partition.committedOffset ?? 0), 0)).toBe(0);
    expect(snapshot.totalLag).toBe(1);
    expect(screen.getByRole("button", { name: "Record read" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Save progress" })).toBeEnabled();

    fireEvent.click(screen.getByRole("button", { name: "Save progress" }));
    snapshot = useKafkaStore.getState().snapshot;
    expect(snapshot.messageCount).toBe(1);
    expect(snapshot.totalLag).toBe(0);
    expect(snapshot.partitions.reduce((sum, partition) => sum + (partition.committedOffset ?? 0), 0)).toBe(1);
    expect(screen.getByRole("button", { name: "Progress saved" })).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent("You sent, read, and committed your first record");
    expect(screen.getByRole("link", { name: "See it on the canvas" })).toHaveAttribute("href", "/");

    fireEvent.click(screen.getByRole("button", { name: "Start fresh" }));
    expect(useKafkaStore.getState().snapshot.messageCount).toBe(1);
    expect(useKafkaStore.getState().snapshot.totalLag).toBe(1);
    expect(screen.getByRole("button", { name: "Read record" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Save progress" })).toBeDisabled();
  });

  it("does not mistake the reference workload for a completed beginner exercise", () => {
    useKafkaStore.getState().actions.loadReferenceFlow?.();
    render(<GuidePage />);
    expect(screen.getByRole("button", { name: "Send example" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Read record" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Save progress" })).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent("Send the example to begin");
    fireEvent.click(screen.getByRole("button", { name: "Send example" }));
    expect(useKafkaStore.getState().snapshot.messageCount).toBe(1);
    expect(screen.getByRole("button", { name: "Read record" })).toBeEnabled();
  });

  it("does not stop an already running one-record exercise merely by entering Guide", () => {
    const actions = useKafkaStore.getState().actions;
    actions.reset();
    const worker = useKafkaStore.getState().snapshot.consumers[0];
    actions.setConsumerAutoCommit?.(worker.id, false);
    actions.produce({ key: "order-7F3K9", value: "order-created" });
    actions.startReading?.();
    act(() => { vi.advanceTimersByTime(200); });
    expect(useKafkaStore.getState().snapshot.partitions.some((partition) => (partition.currentOffset ?? 0) > 0)).toBe(true);
    expect(useKafkaStore.getState().snapshot.running).toBe(true);
    render(<GuidePage />);
    expect(useKafkaStore.getState().snapshot.running).toBe(true);
  });

  it("finishes the explicit one-record Read after Guide unmounts, then stops playback", () => {
    const view = render(<GuidePage />);
    fireEvent.click(screen.getByRole("button", { name: "Send example" }));
    const before = useKafkaStore.getState().snapshot;
    fireEvent.click(screen.getByRole("button", { name: "Read record" }));
    expect(useKafkaStore.getState().snapshot.running).toBe(true);
    view.unmount();

    act(() => { vi.advanceTimersByTime(1000); });
    const after = useKafkaStore.getState().snapshot;
    expect(after.running).toBe(false);
    expect(after.producerRunning).toBe(false);
    expect(after.messageCount).toBe(1);
    expect(after.partitions.reduce((sum, partition) => sum + (partition.currentOffset ?? 0), 0)).toBe(1);
    expect(after.partitions.reduce((sum, partition) => sum + (partition.committedOffset ?? 0), 0)).toBe(0);
    expect(after.totalLag).toBe(1);
    expect(after.partitions.flatMap((partition) => partition.messages).map((message) => message.id))
      .toEqual(before.partitions.flatMap((partition) => partition.messages).map((message) => message.id));
    act(() => { vi.advanceTimersByTime(1000); });
    expect(useKafkaStore.getState().snapshot).toBe(after);
  });

  it("opens Practice hub without choosing a category or changing saved answers", () => {
    useKafkaStore.setState({ practiceProgress: { selectedCategory: null, currentQuestion: {}, answers: { easy: { "easy-1": "a" } } } });
    const before = useKafkaStore.getState().practiceProgress;
    render(<PracticeHub />);
    expect(screen.getByRole("link", { name: /Easy/ })).toHaveAttribute("href", "/practice/easy");
    expect(useKafkaStore.getState().practiceProgress).toBe(before);
    expect(useKafkaStore.getState().practiceProgress.selectedCategory).toBeNull();
  });

  it("keeps production learning sections collapsed until opened", () => {
    render(<GuidePage />);
    const beforeRevision = useKafkaStore.getState().snapshot.resetRevision;

    for (const title of ["Kafka concepts", "Interview Q&A", "Common traps", "Real project situations"]) {
      const summary = screen.getByText(title, { selector: "summary" });
      expect(summary.closest("details")).not.toHaveAttribute("open");
    }

    fireEvent.click(screen.getByText("Kafka concepts", { selector: "summary" }));
    expect(screen.getByText("Why is ordering scoped to a partition?")).toBeVisible();
    expect(useKafkaStore.getState().snapshot.resetRevision).toBe(beforeRevision);
  });

  it("opens with one actionable challenge and keeps explanatory reading secondary", () => {
    render(<GuidePage />);
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "Make the failure make sense." })).toBeVisible();
    expect(screen.getByRole("group", { name: /Three events share an order key/ })).toBeVisible();
    expect(screen.getByRole("button", { name: "Run challenge" })).toBeDisabled();
    expect(screen.getByRole("link", { name: "Open Practice" })).toHaveAttribute("href", "/practice");
    expect(screen.queryByText("A few things to look for")).not.toBeInTheDocument();
  });

});
