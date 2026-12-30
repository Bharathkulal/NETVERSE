import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const DEMO_CREDENTIALS = {
  username: 'bharath',
  password: 'bharath',
};

const STORAGE_KEY = 'netverse-demo-session';

const safeSessionStorage = {
  getItem: (name) => {
    try {
      return window.sessionStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      window.sessionStorage.setItem(name, value);
    } catch {
      /* Ignore storage quota or restriction errors */
    }
  },
  removeItem: (name) => {
    try {
      window.sessionStorage.removeItem(name);
    } catch {
      /* Ignore storage errors */
    }
  },
};

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      /**
       * Demonstration-only frontend authentication.
       * Do NOT treat as production-grade security.
       */
      login: (username, password) => {
        const cleanUser = String(username ?? '').trim();
        const cleanPass = String(password ?? '');

        if (!cleanUser && !cleanPass) {
          return { ok: false, error: 'Please enter your username and password.' };
        }
        if (!cleanUser) {
          return { ok: false, error: 'Please enter your username.' };
        }
        if (!cleanPass) {
          return { ok: false, error: 'Please enter your password.' };
        }

        if (
          cleanUser === DEMO_CREDENTIALS.username &&
          cleanPass === DEMO_CREDENTIALS.password
        ) {
          const sessionUser = {
            username: cleanUser,
            displayName: 'Bharath',
            role: 'Student',
            signedInAt: new Date().toISOString(),
          };
          set({ user: sessionUser, isAuthenticated: true });
          return { ok: true, user: sessionUser };
        }

        return {
          ok: false,
          error: 'Invalid username or password. Please verify your demo credentials.',
        };
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
        safeSessionStorage.removeItem(STORAGE_KEY);
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => safeSessionStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
