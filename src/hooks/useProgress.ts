import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  DailyActivityEntry,
  FlashcardItem,
  ManualPatchItem,
  PrepCheckpoint,
  ProgressState,
  QuestionStatus,
} from '../types/prep';

const STORAGE_KEY = 'de-prep-hub:v1';

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return getLocalDateKey(dt);
}

export function isDayActive(entry: DailyActivityEntry | undefined, minMinutes: number): boolean {
  if (!entry) return false;
  return (
    entry.minutes >= minMinutes ||
    entry.completedIds.length > 0 ||
    entry.slotsDone.length > 0 ||
    entry.journal.trim().length > 0
  );
}

function createDefaultState(): ProgressState {
  return {
    version: 1,
    completedItems: {},
    questionStatus: {},
    itemNotes: {},
    checkpointScores: {},
    dailyActivity: {},
    flashcards: [],
    manualPatchItems: [],
    streakConfig: {
      dailyGoalMinutes: 150,
      minMinutesForStreak: 15,
      mode: 'weekday',
      targetStartDate: getLocalDateKey(),
    },
    lastExportedAt: null,
    bookmarks: [],
  };
}

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const defaults = createDefaultState();
    return {
      ...defaults,
      ...parsed,
      streakConfig: {
        ...defaults.streakConfig,
        ...(parsed.streakConfig ?? {}),
      },
    };
  } catch {
    return createDefaultState();
  }
}

export interface StreakStats {
  currentStreak: number;
  longestStreak: number;
  totalActiveDays: number;
  totalMinutes: number;
  totalHours: number;
  todayMinutes: number;
  todayCompletedCount: number;
  isTodayActive: boolean;
  daysSinceExport: number | null;
}

export function computeStreakStats(state: ProgressState): StreakStats {
  const minMin = state.streakConfig.minMinutesForStreak;
  const activeDates = new Set<string>();
  let totalMinutes = 0;

  for (const [dateKey, entry] of Object.entries(state.dailyActivity)) {
    totalMinutes += entry.minutes || 0;
    if (isDayActive(entry, minMin)) {
      activeDates.add(dateKey);
    }
  }

  const todayKey = getLocalDateKey();
  const yesterdayKey = addDays(todayKey, -1);
  const isTodayActive = activeDates.has(todayKey);

  // Current streak counts backwards from today if active today, else yesterday (grace until end of today)
  let currentStreak = 0;
  let cursor = isTodayActive ? todayKey : activeDates.has(yesterdayKey) ? yesterdayKey : null;
  while (cursor && activeDates.has(cursor)) {
    currentStreak++;
    cursor = addDays(cursor, -1);
  }

  // Longest streak across all active dates
  const sortedDates = Array.from(activeDates).sort();
  let longestStreak = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of sortedDates) {
    if (prev && addDays(prev, 1) === d) {
      run++;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prev = d;
  }

  const todayEntry = state.dailyActivity[todayKey];
  const daysSinceExport = state.lastExportedAt
    ? Math.floor((Date.now() - new Date(state.lastExportedAt).getTime()) / (1000 * 60 * 60 * 24))
    : null;

  return {
    currentStreak,
    longestStreak,
    totalActiveDays: activeDates.size,
    totalMinutes,
    totalHours: Math.round((totalMinutes / 60) * 10) / 10,
    todayMinutes: todayEntry?.minutes ?? 0,
    todayCompletedCount: todayEntry?.completedIds.length ?? 0,
    isTodayActive,
    daysSinceExport,
  };
}

export function useProgress(checkpoints: PrepCheckpoint[] = []) {
  const [state, setState] = useState<ProgressState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const ensureDay = (
    dailyActivity: Record<string, DailyActivityEntry>,
    dateKey: string
  ): DailyActivityEntry => {
    return (
      dailyActivity[dateKey] ?? {
        date: dateKey,
        minutes: 0,
        completedIds: [],
        slotsDone: [],
        journal: '',
      }
    );
  };

  const toggleCompleted = useCallback((id: string) => {
    const todayKey = getLocalDateKey();
    setState((prev) => {
      const nextCompleted = { ...prev.completedItems };
      const today = { ...ensureDay(prev.dailyActivity, todayKey) };
      if (nextCompleted[id]) {
        delete nextCompleted[id];
        today.completedIds = today.completedIds.filter((x) => x !== id);
      } else {
        nextCompleted[id] = new Date().toISOString();
        if (!today.completedIds.includes(id)) {
          today.completedIds = [...today.completedIds, id];
        }
      }
      return {
        ...prev,
        completedItems: nextCompleted,
        dailyActivity: { ...prev.dailyActivity, [todayKey]: today },
      };
    });
  }, []);

  const setQuestionStatus = useCallback((id: string, status: QuestionStatus) => {
    const todayKey = getLocalDateKey();
    setState((prev) => {
      const nextStatus = { ...prev.questionStatus, [id]: status };
      const nextCompleted = { ...prev.completedItems };
      const today = { ...ensureDay(prev.dailyActivity, todayKey) };

      if (status === 'mastered') {
        nextCompleted[id] = new Date().toISOString();
        if (!today.completedIds.includes(id)) {
          today.completedIds = [...today.completedIds, id];
        }
      } else if (status === 'practicing' || status === 'review') {
        delete nextCompleted[id];
        if (!today.completedIds.includes(id)) {
          today.completedIds = [...today.completedIds, id];
        }
      } else {
        delete nextCompleted[id];
        today.completedIds = today.completedIds.filter((x) => x !== id);
      }

      return {
        ...prev,
        questionStatus: nextStatus,
        completedItems: nextCompleted,
        dailyActivity: { ...prev.dailyActivity, [todayKey]: today },
      };
    });
  }, []);

  const setItemNote = useCallback((id: string, note: string) => {
    setState((prev) => ({
      ...prev,
      itemNotes: { ...prev.itemNotes, [id]: note },
    }));
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(id);
      return {
        ...prev,
        bookmarks: exists ? prev.bookmarks.filter((b) => b !== id) : [...prev.bookmarks, id],
      };
    });
  }, []);

  const setCheckpointScore = useCallback((checkpointId: string, score: number) => {
    const todayKey = getLocalDateKey();
    setState((prev) => {
      const today = { ...ensureDay(prev.dailyActivity, todayKey) };
      if (!today.completedIds.includes(checkpointId)) {
        today.completedIds = [...today.completedIds, checkpointId];
      }
      return {
        ...prev,
        checkpointScores: { ...prev.checkpointScores, [checkpointId]: score },
        completedItems: { ...prev.completedItems, [checkpointId]: new Date().toISOString() },
        dailyActivity: { ...prev.dailyActivity, [todayKey]: today },
      };
    });
  }, []);

  const logStudyMinutes = useCallback((minutesToAdd: number, dateKey = getLocalDateKey()) => {
    setState((prev) => {
      const entry = { ...ensureDay(prev.dailyActivity, dateKey) };
      entry.minutes = Math.max(0, Math.round((entry.minutes + minutesToAdd) * 10) / 10);
      return {
        ...prev,
        dailyActivity: { ...prev.dailyActivity, [dateKey]: entry },
      };
    });
  }, []);

  const toggleSlotDone = useCallback((slotId: string, dateKey = getLocalDateKey()) => {
    setState((prev) => {
      const entry = { ...ensureDay(prev.dailyActivity, dateKey) };
      entry.slotsDone = entry.slotsDone.includes(slotId)
        ? entry.slotsDone.filter((s) => s !== slotId)
        : [...entry.slotsDone, slotId];
      return {
        ...prev,
        dailyActivity: { ...prev.dailyActivity, [dateKey]: entry },
      };
    });
  }, []);

  const saveJournal = useCallback(
    (journal: string, mood?: 'great' | 'solid' | 'tough', dateKey = getLocalDateKey()) => {
      setState((prev) => {
        const entry = { ...ensureDay(prev.dailyActivity, dateKey), journal, mood };
        return {
          ...prev,
          dailyActivity: { ...prev.dailyActivity, [dateKey]: entry },
        };
      });
    },
    []
  );

  const updateStreakConfig = useCallback((patch: Partial<ProgressState['streakConfig']>) => {
    setState((prev) => ({
      ...prev,
      streakConfig: { ...prev.streakConfig, ...patch },
    }));
  }, []);

  const addFlashcard = useCallback((front: string, back: string, department: string) => {
    const todayKey = getLocalDateKey();
    const card: FlashcardItem = {
      id: `fc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      front: front.trim(),
      back: back.trim(),
      department,
      createdAt: todayKey,
      nextReviewDate: todayKey,
      intervalDays: 1,
      repetitions: 0,
      ease: 2.5,
    };
    setState((prev) => ({
      ...prev,
      flashcards: [card, ...prev.flashcards],
    }));
  }, []);

  const reviewFlashcard = useCallback((cardId: string, quality: 'again' | 'good' | 'easy') => {
    const todayKey = getLocalDateKey();
    setState((prev) => {
      const flashcards = prev.flashcards.map((c) => {
        if (c.id !== cardId) return c;
        let interval = c.intervalDays;
        let reps = c.repetitions;
        let ease = c.ease;
        if (quality === 'again') {
          reps = 0;
          interval = 1;
          ease = Math.max(1.3, ease - 0.2);
        } else if (quality === 'good') {
          reps += 1;
          interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(interval * ease);
        } else {
          reps += 1;
          ease += 0.15;
          interval = reps === 1 ? 3 : Math.round(interval * ease * 1.3);
        }
        return {
          ...c,
          intervalDays: interval,
          repetitions: reps,
          ease: Math.round(ease * 100) / 100,
          nextReviewDate: addDays(todayKey, interval),
        };
      });
      const today = { ...ensureDay(prev.dailyActivity, todayKey) };
      if (!today.completedIds.includes(cardId)) {
        today.completedIds = [...today.completedIds, cardId];
      }
      return {
        ...prev,
        flashcards,
        dailyActivity: { ...prev.dailyActivity, [todayKey]: today },
      };
    });
  }, []);

  const deleteFlashcard = useCallback((cardId: string) => {
    setState((prev) => ({
      ...prev,
      flashcards: prev.flashcards.filter((c) => c.id !== cardId),
    }));
  }, []);

  const addManualPatchItem = useCallback((title: string, department: string, reason: string) => {
    const item: ManualPatchItem = {
      id: `patch-${Date.now()}`,
      title: title.trim(),
      department,
      reason: reason.trim(),
      resolved: false,
      createdAt: getLocalDateKey(),
    };
    setState((prev) => ({
      ...prev,
      manualPatchItems: [item, ...prev.manualPatchItems],
    }));
  }, []);

  const toggleManualPatchResolved = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      manualPatchItems: prev.manualPatchItems.map((p) =>
        p.id === id ? { ...p, resolved: !p.resolved } : p
      ),
    }));
  }, []);

  const deleteManualPatchItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      manualPatchItems: prev.manualPatchItems.filter((p) => p.id !== id),
    }));
  }, []);

  const exportProgress = useCallback(() => {
    const exportedAt = new Date().toISOString();
    const payload = { ...state, lastExportedAt: exportedAt };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `de-prep-progress-${getLocalDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setState((prev) => ({ ...prev, lastExportedAt: exportedAt }));
  }, [state]);

  const importProgress = useCallback(async (file: File): Promise<{ ok: boolean; message: string }> => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<ProgressState>;
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
        return { ok: false, message: 'Invalid backup file format (expected version 1 JSON).' };
      }
      const defaults = createDefaultState();
      setState({
        ...defaults,
        ...parsed,
        streakConfig: { ...defaults.streakConfig, ...(parsed.streakConfig ?? {}) },
      });
      return { ok: true, message: 'Progress backup restored successfully!' };
    } catch (err) {
      return {
        ok: false,
        message: err instanceof Error ? err.message : 'Failed to parse JSON file.',
      };
    }
  }, []);

  const resetProgress = useCallback(() => {
    setState(createDefaultState());
  }, []);

  const streakStats = useMemo(() => computeStreakStats(state), [state]);

  const autoPatchCheckpoints = useMemo(() => {
    return checkpoints.filter((cp) => {
      const s = state.checkpointScores[cp.id];
      return typeof s === 'number' && s < 3;
    });
  }, [checkpoints, state.checkpointScores]);

  const dueFlashcards = useMemo(() => {
    const todayKey = getLocalDateKey();
    return state.flashcards.filter((c) => c.nextReviewDate <= todayKey);
  }, [state.flashcards]);

  return {
    state,
    streakStats,
    autoPatchCheckpoints,
    dueFlashcards,
    toggleCompleted,
    setQuestionStatus,
    setItemNote,
    toggleBookmark,
    setCheckpointScore,
    logStudyMinutes,
    toggleSlotDone,
    saveJournal,
    updateStreakConfig,
    addFlashcard,
    reviewFlashcard,
    deleteFlashcard,
    addManualPatchItem,
    toggleManualPatchResolved,
    deleteManualPatchItem,
    exportProgress,
    importProgress,
    resetProgress,
  };
}
