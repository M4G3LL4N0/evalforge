"use client";

import type { EvalResultPayload } from "./eval/types";

const STORAGE_KEY = "evalforge.tasks.v1";

export interface StoredTask extends EvalResultPayload {
  label: string;
}

const EMPTY_TASKS: StoredTask[] = [];

/**
 * useSyncExternalStore compares snapshots by reference, so parsing localStorage
 * on every call would hand React a new array each time and loop forever. The
 * parse result is memoised against the exact raw string that produced it.
 */
let cachedRaw: string | null = null;
let cachedTasks: StoredTask[] = EMPTY_TASKS;

function readTasks(): StoredTask[] {
  if (typeof window === "undefined") return EMPTY_TASKS;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return EMPTY_TASKS;
  }
  if (raw === cachedRaw) return cachedTasks;
  if (!raw) {
    cachedRaw = null;
    cachedTasks = EMPTY_TASKS;
    return cachedTasks;
  }
  try {
    const parsed = JSON.parse(raw);
    cachedTasks = Array.isArray(parsed) ? (parsed as StoredTask[]) : EMPTY_TASKS;
  } catch {
    cachedTasks = EMPTY_TASKS;
  }
  cachedRaw = raw;
  return cachedTasks;
}

export function loadTasks(): StoredTask[] {
  return readTasks();
}

export function saveTasks(tasks: StoredTask[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks.slice(0, 25)));
}

export function addTask(result: EvalResultPayload, label?: string): StoredTask[] {
  const tasks = loadTasks();
  const next: StoredTask = {
    ...result,
    label: label?.trim() || `${result.category} evaluation - ${new Date(result.createdAt).toLocaleString()}`,
  };
  const updated = [next, ...tasks.filter((task) => task.id !== result.id)].slice(0, 25);
  saveTasks(updated);
  return updated;
}

export function clearTasks() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  emit();
}

/**
 * External-store plumbing so React can read the task history without a
 * setState-in-effect. The server always sees an empty history, which is what
 * keeps hydration stable, and a second tab writing to localStorage notifies us.
 */
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

export function subscribeTasks(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", listener);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", listener);
    }
  };
}

export function getTasksSnapshot(): StoredTask[] {
  return loadTasks();
}

export function getTasksServerSnapshot(): StoredTask[] {
  return EMPTY_TASKS;
}

export function appendTask(result: EvalResultPayload, label?: string): StoredTask[] {
  const next = addTask(result, label);
  emit();
  return next;
}
