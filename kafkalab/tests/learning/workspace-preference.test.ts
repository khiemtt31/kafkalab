import { beforeEach, describe, expect, it, vi } from "vitest";
import { parseWorkspacePreference, useWorkspacePreference, WORKSPACE_PREFERENCE_KEY } from "@/learning/workspace-preference";

beforeEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
  useWorkspacePreference.setState({ hydrated: false, lastUsed: null, notice: undefined, recoveryNotice: undefined });
});

describe("independent last-used workspace preference", () => {
  it("accepts only a versioned, whitelisted mode", () => {
    expect(parseWorkspacePreference(null)).toBeNull();
    for (const mode of ["beginner", "medium", "high-level"]) {
      expect(parseWorkspacePreference(JSON.stringify({ version: 1, lastUsed: mode }))).toBe(mode);
    }
    for (const raw of ["{", "null", "[]", `"medium"`, JSON.stringify({ version: 2, lastUsed: "medium" }), JSON.stringify({ version: 1, lastUsed: "middle" })]) {
      expect(parseWorkspacePreference(raw)).toBeNull();
    }
  });

  it("does not write until hydrated, preserves a valid saved choice, and reports corrupt data", () => {
    const state = useWorkspacePreference.getState();
    state.enter("medium");
    expect(localStorage.getItem(WORKSPACE_PREFERENCE_KEY)).toBeNull();
    localStorage.setItem(WORKSPACE_PREFERENCE_KEY, JSON.stringify({ version: 1, lastUsed: "beginner" }));
    state.hydrate();
    expect(useWorkspacePreference.getState().lastUsed).toBe("beginner");
    state.enter("medium");
    expect(JSON.parse(localStorage.getItem(WORKSPACE_PREFERENCE_KEY)!)).toEqual({ version: 1, lastUsed: "medium" });
    useWorkspacePreference.setState({ hydrated: false });
    localStorage.setItem(WORKSPACE_PREFERENCE_KEY, "invalid json");
    state.hydrate();
    expect(useWorkspacePreference.getState().lastUsed).toBeNull();
    expect(useWorkspacePreference.getState().notice).toMatch(/invalid/);
  });

  it("handles blocked reads and quota/blocked writes without losing the in-session choice", () => {
    const get = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new DOMException("blocked", "SecurityError"); });
    useWorkspacePreference.getState().hydrate();
    expect(useWorkspacePreference.getState().notice).toMatch(/could not be read/);
    get.mockRestore();
    const set = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new DOMException("full", "QuotaExceededError"); });
    useWorkspacePreference.getState().enter("high-level");
    expect(useWorkspacePreference.getState().lastUsed).toBe("high-level");
    expect(useWorkspacePreference.getState().notice).toMatch(/full/);
    set.mockImplementation(() => { throw new DOMException("blocked", "SecurityError"); });
    useWorkspacePreference.getState().enter("medium");
    expect(useWorkspacePreference.getState().lastUsed).toBe("medium");
    expect(useWorkspacePreference.getState().notice).toMatch(/could not be saved/);
    set.mockRestore();
    useWorkspacePreference.getState().enter("beginner");
    expect(useWorkspacePreference.getState().notice).toMatch(/could not be read/);
    expect(localStorage.getItem(WORKSPACE_PREFERENCE_KEY)).toContain("beginner");
  });

  it("recovers when accessing the localStorage property itself is blocked", () => {
    const storage = vi.spyOn(window, "localStorage", "get").mockImplementation(() => { throw new DOMException("blocked", "SecurityError"); });
    useWorkspacePreference.getState().hydrate();
    expect(useWorkspacePreference.getState().hydrated).toBe(true);
    expect(useWorkspacePreference.getState().lastUsed).toBeNull();
    expect(useWorkspacePreference.getState().notice).toMatch(/could not be read/);
    useWorkspacePreference.getState().enter("medium");
    expect(useWorkspacePreference.getState().lastUsed).toBe("medium");
    expect(useWorkspacePreference.getState().notice).toMatch(/could not be saved/);
    storage.mockRestore();
  });

  it("clears a transient quota warning when a later write succeeds", () => {
    useWorkspacePreference.getState().hydrate();
    const set = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new DOMException("full", "QuotaExceededError"); });
    useWorkspacePreference.getState().enter("beginner");
    expect(useWorkspacePreference.getState().notice).toMatch(/full/);
    set.mockRestore();
    useWorkspacePreference.getState().enter("medium");
    expect(useWorkspacePreference.getState().notice).toBeUndefined();
    expect(useWorkspacePreference.getState().lastUsed).toBe("medium");
  });
});
