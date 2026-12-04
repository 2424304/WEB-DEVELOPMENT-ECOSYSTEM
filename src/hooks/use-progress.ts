"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@/hooks/use-auth";

const KEY = "wdle-progress-v1";

export interface WDLEProgress {
  lessons: Record<string, true>;
  exercises: Record<string, true>;
  quizScores: Record<string, { score: number; total: number; at: string }>;
  weekly: Record<string, true>;
  savedProjects: string[];
}

const EMPTY: WDLEProgress = { lessons: {}, exercises: {}, quizScores: {}, weekly: {}, savedProjects: [] };

/** Union-merge local and server progress; for quiz scores the newest attempt wins. */
function mergeProgress(local: WDLEProgress, server: WDLEProgress | null): WDLEProgress {
  if (!server) return local;
  const quizScores: WDLEProgress["quizScores"] = { ...local.quizScores };
  for (const [k, v] of Object.entries(server.quizScores ?? {})) {
    const cur = quizScores[k];
    if (!cur || new Date(v.at).getTime() > new Date(cur.at).getTime()) quizScores[k] = v;
  }
  return {
    lessons: { ...local.lessons, ...server.lessons },
    exercises: { ...local.exercises, ...server.exercises },
    weekly: { ...local.weekly, ...server.weekly },
    quizScores,
    savedProjects: Array.from(new Set([...local.savedProjects, ...server.savedProjects])),
  };
}

export function useProgress() {
  const { user, loading: authLoading } = useAuth();
  const [progress, setProgress] = useState<WDLEProgress>(EMPTY);
  const [loaded, setLoaded] = useState(false);

  const progressRef = useRef(progress);
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  // Latest signed-in user id, readable inside callbacks without re-creating them.
  const userId = user?.id ?? null;
  const userIdRef = useRef<string | null>(null);
  useEffect(() => {
    userIdRef.current = userId;
  }, [userId]);
  // Marks which account we have already merged server data for (null = none/guest).
  const syncedUserRef = useRef<string | null>(null);
  // When true, the next progress change came from a merge and must not re-push.
  const skipPushRef = useRef(false);

  useEffect(() => {
    // Read localStorage asynchronously so the first client render matches SSR
    const t = setTimeout(() => {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) setProgress({ ...EMPTY, ...JSON.parse(raw) });
      } catch {
        // corrupted storage — start fresh
      }
      setLoaded(true);
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const persist = useCallback((next: WDLEProgress) => {
    setProgress(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // storage full/unavailable — keep in-memory only
    }
  }, []);

  // Silent learning-activity log for faculty analytics — fire-and-forget, no UI.
  const logActivity = useCallback(
    (type: string, detail?: string) => {
      if (!userIdRef.current) return;
      fetch("/api/track/activity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, detail }),
      }).catch(() => undefined);
    },
    []
  );

  // On sign-in: pull the account's progress, merge with local, store on both sides.
  useEffect(() => {
    if (!loaded || authLoading) return;
    if (userId === syncedUserRef.current) return;
    syncedUserRef.current = userId;
    if (!userId) return; // signed out — local progress stays as-is

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/progress");
        if (!res.ok) return;
        const data = await res.json().catch(() => null);
        if (cancelled) return;
        const server = data?.progress ?? null;
        const merged = mergeProgress(progressRef.current, server);
        skipPushRef.current = true;
        persist(merged);
        // Write the merged snapshot back so account and browser agree.
        await fetch("/api/progress", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ progress: merged }),
        });
      } catch {
        // offline / server hiccup — keep working locally, retry on next change
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [userId, loaded, authLoading, persist]);

  // While signed in, push every progress change to the account (debounced).
  useEffect(() => {
    if (!loaded || !userId) return;
    if (skipPushRef.current) {
      skipPushRef.current = false;
      return;
    }
    const t = setTimeout(() => {
      fetch("/api/progress", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ progress }),
      }).catch(() => undefined);
    }, 900);
    return () => clearTimeout(t);
  }, [progress, userId, loaded]);

  const toggleLesson = useCallback(
    (id: string) => {
      logActivity(progress.lessons[id] ? "lesson_unmarked" : "lesson_completed", id);
      persist(
        progress.lessons[id]
          ? { ...progress, lessons: Object.fromEntries(Object.entries(progress.lessons).filter(([k]) => k !== id)) }
          : { ...progress, lessons: { ...progress.lessons, [id]: true } }
      );
    },
    [progress, persist, logActivity]
  );

  const toggleExercise = useCallback(
    (id: string) => {
      logActivity(progress.exercises[id] ? "exercise_unmarked" : "exercise_completed", id);
      persist(
        progress.exercises[id]
          ? { ...progress, exercises: Object.fromEntries(Object.entries(progress.exercises).filter(([k]) => k !== id)) }
          : { ...progress, exercises: { ...progress.exercises, [id]: true } }
      );
    },
    [progress, persist, logActivity]
  );

  const toggleWeekly = useCallback(
    (id: string) => {
      logActivity(progress.weekly[id] ? "weekly_unmarked" : "weekly_completed", id);
      persist(
        progress.weekly[id]
          ? { ...progress, weekly: Object.fromEntries(Object.entries(progress.weekly).filter(([k]) => k !== id)) }
          : { ...progress, weekly: { ...progress.weekly, [id]: true } }
      );
    },
    [progress, persist, logActivity]
  );

  const saveQuizScore = useCallback(
    (id: string, score: number, total: number) => {
      logActivity("quiz_attempted", `${id} ${score}/${total}`);
      persist({ ...progress, quizScores: { ...progress.quizScores, [id]: { score, total, at: new Date().toISOString() } } });
    },
    [progress, persist, logActivity]
  );

  const toggleSavedProject = useCallback(
    (id: string) => {
      const has = progress.savedProjects.includes(id);
      logActivity(has ? "project_removed" : "project_saved", id);
      persist({
        ...progress,
        savedProjects: has
          ? progress.savedProjects.filter((p) => p !== id)
          : [...progress.savedProjects, id],
      });
    },
    [progress, persist, logActivity]
  );

  const reset = useCallback(() => persist(EMPTY), [persist]);

  return { progress, loaded, toggleLesson, toggleExercise, toggleWeekly, saveQuizScore, toggleSavedProject, reset };
}

export type ProgressApi = ReturnType<typeof useProgress>;
