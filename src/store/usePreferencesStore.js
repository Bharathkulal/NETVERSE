import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const THEME_OPTIONS = ['light', 'dark'];

export const LANGUAGE_OPTIONS = [
  { id: 'en', label: 'EN', fullLabel: 'English' },
  { id: 'kn', label: 'ಕನ್ನಡ', fullLabel: 'Kannada' },
  { id: 'both', label: 'EN + KN', fullLabel: 'English + Kannada' },
];

export function applyThemeToDocument(theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.setAttribute('data-theme', theme);
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export const usePreferencesStore = create(
  persist(
    (set, get) => ({
      theme: getInitialTheme(),
      language: 'en',
      isSearchOpen: false,

      setTheme: (theme) => {
        const nextTheme = theme === 'dark' ? 'dark' : 'light';
        applyThemeToDocument(nextTheme);
        set({ theme: nextTheme });
      },

      toggleTheme: () => {
        const nextTheme = get().theme === 'dark' ? 'light' : 'dark';
        applyThemeToDocument(nextTheme);
        set({ theme: nextTheme });
      },

      setLanguage: (language) => {
        if (['en', 'kn', 'both'].includes(language)) {
          set({ language });
        }
      },

      openSearch: () => set({ isSearchOpen: true }),
      closeSearch: () => set({ isSearchOpen: false }),
      toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
    }),
    {
      name: 'netverse-preferences',
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.theme) {
          applyThemeToDocument(state.theme);
        }
      },
    }
  )
);
