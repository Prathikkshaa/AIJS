"use client";

import { useEffect, useState } from "react";
import { DEFAULT_PROFILE, Job, Profile, TrackerEntry } from "./types";

const KEYS = {
  jobs: "aijs.jobs.v1",
  tracker: "aijs.tracker.v1",
  profile: "aijs.profile.v1",
} as const;

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

/** Generic localStorage-backed state. Nothing here ever leaves the browser. */
function usePersistentState<T>(key: string, fallback: T) {
  const [state, setState] = useState<T>(fallback);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(read<T>(key, fallback));
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (hydrated) write(key, state);
  }, [key, state, hydrated]);

  return [state, setState, hydrated] as const;
}

export function useJobs() {
  return usePersistentState<Job[]>(KEYS.jobs, []);
}

export function useTracker() {
  return usePersistentState<TrackerEntry[]>(KEYS.tracker, []);
}

export function useProfile() {
  return usePersistentState<Profile>(KEYS.profile, DEFAULT_PROFILE);
}

export function exportAllData() {
  if (typeof window === "undefined") return "";
  const data = {
    jobs: read(KEYS.jobs, []),
    tracker: read(KEYS.tracker, []),
    profile: read(KEYS.profile, DEFAULT_PROFILE),
    exportedAt: new Date().toISOString(),
  };
  return JSON.stringify(data, null, 2);
}

export function importAllData(json: string) {
  const parsed = JSON.parse(json);
  if (parsed.jobs) write(KEYS.jobs, parsed.jobs);
  if (parsed.tracker) write(KEYS.tracker, parsed.tracker);
  if (parsed.profile) write(KEYS.profile, parsed.profile);
}

export function clearAllData() {
  if (typeof window === "undefined") return;
  Object.values(KEYS).forEach((k) => window.localStorage.removeItem(k));
}
