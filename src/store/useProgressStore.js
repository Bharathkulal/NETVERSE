import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const STORAGE_KEY = 'netverse-learning-progress';

export const useProgressStore = create(
  persist(
    (set, get) => ({
      labs: {},
      lastLabId: null,
      bookmarks: [],
      quizResults: {},

      recordLabVisit: (labId, stepLabel) => {
        if (!labId) return;
        const current = get().labs[labId] || {
          visited: true,
          percent: 10,
          exploredItems: [],
          lastStepLabel: stepLabel || 'Started laboratory',
          lastVisitedAt: null,
        };
        set((state) => ({
          lastLabId: labId,
          labs: {
            ...state.labs,
            [labId]: {
              ...current,
              visited: true,
              percent: Math.max(current.percent || 0, 10),
              lastStepLabel: stepLabel || current.lastStepLabel,
              lastVisitedAt: new Date().toISOString(),
            },
          },
        }));
      },

      recordLabExploration: (labId, itemKey, totalItems, stepLabel) => {
        if (!labId || !itemKey) return;
        const safeTotal = Math.max(1, totalItems || 1);
        const current = get().labs[labId] || {
          visited: true,
          percent: 0,
          exploredItems: [],
          lastStepLabel: '',
          lastVisitedAt: null,
        };
        const itemsSet = new Set(current.exploredItems || []);
        itemsSet.add(itemKey);
        const nextItems = Array.from(itemsSet);
        const computedPercent = Math.min(100, Math.round((nextItems.length / safeTotal) * 100));

        set((state) => ({
          lastLabId: labId,
          labs: {
            ...state.labs,
            [labId]: {
              ...current,
              visited: true,
              exploredItems: nextItems,
              percent: Math.max(current.percent || 0, computedPercent),
              lastStepLabel: stepLabel || current.lastStepLabel,
              lastVisitedAt: new Date().toISOString(),
            },
          },
        }));
      },

      toggleBookmark: (id) => {
        set((state) => {
          const exists = state.bookmarks.includes(id);
          return {
            bookmarks: exists
              ? state.bookmarks.filter((item) => item !== id)
              : [...state.bookmarks, id],
          };
        });
      },

      saveQuizResult: (quizId, score, total) => {
        set((state) => ({
          quizResults: {
            ...state.quizResults,
            [quizId]: {
              score,
              total,
              percentage: total > 0 ? Math.round((score / total) * 100) : 0,
              completedAt: new Date().toISOString(),
            },
          },
        }));
      },

      resetProgress: () => {
        set({ labs: {}, lastLabId: null, bookmarks: [], quizResults: {} });
      },
    }),
    {
      name: STORAGE_KEY,
    }
  )
);
