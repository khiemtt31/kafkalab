"use client";

import { create } from "zustand";

export const workspaceModes = ["beginner", "medium", "high-level"] as const;
export type WorkspaceMode = (typeof workspaceModes)[number];
export const WORKSPACE_PREFERENCE_KEY = "kafkalab:last-workspace:v1";

type PreferenceState = {
  hydrated: boolean;
  lastUsed: WorkspaceMode | null;
  notice?: string;
  recoveryNotice?: string;
  hydrate: () => void;
  enter: (mode: WorkspaceMode) => void;
};

export function parseWorkspacePreference(raw: string | null): WorkspaceMode | null {
  if (raw === null) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
    const record = value as Record<string, unknown>;
    return record.version === 1 && workspaceModes.some((mode) => mode === record.lastUsed)
      ? record.lastUsed as WorkspaceMode : null;
  } catch {
    return null;
  }
}

export const useWorkspacePreference = create<PreferenceState>((set, get) => ({
  hydrated: false,
  lastUsed: null,
  hydrate: () => {
    if (get().hydrated) return;
    try {
      const raw = window.localStorage.getItem(WORKSPACE_PREFERENCE_KEY);
      const lastUsed = parseWorkspacePreference(raw);
      const recoveryNotice = raw !== null && lastUsed === null
        ? "Saved workspace choice was invalid or from another version. Your new choice can be saved."
        : undefined;
      set({
        hydrated: true,
        lastUsed,
        notice: recoveryNotice,
        recoveryNotice,
      });
    } catch {
      const recoveryNotice = "Workspace choice could not be read. You can still choose a workspace for this session.";
      set({ hydrated: true, lastUsed: null, notice: recoveryNotice, recoveryNotice });
    }
  },
  enter: (mode) => {
    if (!get().hydrated) return;
    try {
      window.localStorage.setItem(WORKSPACE_PREFERENCE_KEY, JSON.stringify({ version: 1, lastUsed: mode }));
      set({ lastUsed: mode, notice: get().recoveryNotice });
    } catch (error) {
      set({
        lastUsed: mode,
        notice: error instanceof DOMException && error.name === "QuotaExceededError"
          ? "Browser storage is full. Your workspace choice works for this session but may not survive a reload."
          : "Workspace choice could not be saved. You can still use this workspace for this session.",
      });
    }
  },
}));
