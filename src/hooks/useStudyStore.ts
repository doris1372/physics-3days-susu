import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_CORE_20_IDS } from '../data/tickets';
import type { MockExamRecord, StudyProgress, TicketStatus } from '../types';

const STORAGE_KEY = 'physics_3day_plan_v1';

const getTodayKey = () => new Date().toISOString().slice(0, 10);

const defaultProgress = (): StudyProgress => ({
  statuses: {},
  core20Ids: [...DEFAULT_CORE_20_IDS],
  notes: {},
  flashcardStats: {},
  dailyMinutes: { 1: 0, 2: 0, 3: 0 },
  activeDay: 1,
  lastTicketId: 1,
  streakDays: 1,
  lastStudyDate: getTodayKey(),
  mockHistory: [],
  quizStats: { answered: 0, correct: 0 },
  theme: 'light',
});

export function useStudyStore() {
  const [progress, setProgress] = useState<StudyProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw) as Partial<StudyProgress>;
      const base = defaultProgress();
      return {
        ...base,
        ...parsed,
        core20Ids:
          Array.isArray(parsed.core20Ids) && parsed.core20Ids.length === 20
            ? parsed.core20Ids
            : base.core20Ids,
        dailyMinutes: {
          1: parsed.dailyMinutes?.[1] ?? 0,
          2: parsed.dailyMinutes?.[2] ?? 0,
          3: parsed.dailyMinutes?.[3] ?? 0,
        },
        quizStats: parsed.quizStats ?? base.quizStats,
        mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
      };
    } catch {
      return defaultProgress();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  const setTicketStatus = useCallback((ticketId: number, status: TicketStatus) => {
    setProgress((prev) => ({
      ...prev,
      statuses: { ...prev.statuses, [ticketId]: status },
      lastTicketId: ticketId,
      lastStudyDate: getTodayKey(),
    }));
  }, []);

  const setLastTicketId = useCallback((ticketId: number) => {
    setProgress((prev) => ({ ...prev, lastTicketId: ticketId }));
  }, []);

  const setTicketNote = useCallback((ticketId: number, note: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: { ...prev.notes, [ticketId]: note },
    }));
  }, []);

  const toggleCore20Ticket = useCallback((ticketId: number) => {
    setProgress((prev) => {
      const exists = prev.core20Ids.includes(ticketId);
      if (exists) {
        return { ...prev, core20Ids: prev.core20Ids.filter((id) => id !== ticketId) };
      }
      if (prev.core20Ids.length >= 20) {
        return prev; // Enforce exact 20 limit; UI guides user to remove one first
      }
      return { ...prev, core20Ids: [...prev.core20Ids, ticketId].sort((a, b) => a - b) };
    });
  }, []);

  const resetCore20Default = useCallback(() => {
    setProgress((prev) => ({ ...prev, core20Ids: [...DEFAULT_CORE_20_IDS] }));
  }, []);

  const recordFlashcard = useCallback((cardId: string, box: number) => {
    setProgress((prev) => {
      const old = prev.flashcardStats[cardId] ?? { box: 0, seen: 0 };
      return {
        ...prev,
        flashcardStats: {
          ...prev.flashcardStats,
          [cardId]: { box, seen: old.seen + 1 },
        },
      };
    });
  }, []);

  const recordQuizAnswer = useCallback((isCorrect: boolean) => {
    setProgress((prev) => ({
      ...prev,
      quizStats: {
        answered: prev.quizStats.answered + 1,
        correct: prev.quizStats.correct + (isCorrect ? 1 : 0),
      },
    }));
  }, []);

  const addStudyMinutes = useCallback((day: 1 | 2 | 3, deltaMin: number) => {
    setProgress((prev) => ({
      ...prev,
      dailyMinutes: {
        ...prev.dailyMinutes,
        [day]: Math.max(0, prev.dailyMinutes[day] + deltaMin),
      },
    }));
  }, []);

  const setActiveDay = useCallback((day: 1 | 2 | 3) => {
    setProgress((prev) => ({ ...prev, activeDay: day }));
  }, []);

  const addMockExam = useCallback((record: Omit<MockExamRecord, 'id' | 'date'>) => {
    const full: MockExamRecord = {
      ...record,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: new Date().toLocaleString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setProgress((prev) => ({
      ...prev,
      mockHistory: [full, ...prev.mockHistory].slice(0, 20),
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(defaultProgress());
  }, []);

  return {
    progress,
    setTicketStatus,
    setLastTicketId,
    setTicketNote,
    toggleCore20Ticket,
    resetCore20Default,
    recordFlashcard,
    recordQuizAnswer,
    addStudyMinutes,
    setActiveDay,
    addMockExam,
    toggleTheme,
    resetAllProgress,
  };
}
