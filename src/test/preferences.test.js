import { beforeEach, describe, expect, it } from 'vitest';
import { usePreferencesStore } from '../store/usePreferencesStore';

describe('usePreferencesStore', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    usePreferencesStore.setState({
      theme: 'light',
      language: 'en',
      isSearchOpen: false,
    });
  });

  it('toggles theme and updates document root class', () => {
    usePreferencesStore.getState().toggleTheme();
    expect(usePreferencesStore.getState().theme).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    usePreferencesStore.getState().toggleTheme();
    expect(usePreferencesStore.getState().theme).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('accepts valid language preferences and ignores invalid values', () => {
    usePreferencesStore.getState().setLanguage('kn');
    expect(usePreferencesStore.getState().language).toBe('kn');

    usePreferencesStore.getState().setLanguage('both');
    expect(usePreferencesStore.getState().language).toBe('both');

    usePreferencesStore.getState().setLanguage('fr');
    expect(usePreferencesStore.getState().language).toBe('both');
  });

  it('manages search dialog open/close state', () => {
    expect(usePreferencesStore.getState().isSearchOpen).toBe(false);
    usePreferencesStore.getState().openSearch();
    expect(usePreferencesStore.getState().isSearchOpen).toBe(true);
    usePreferencesStore.getState().closeSearch();
    expect(usePreferencesStore.getState().isSearchOpen).toBe(false);
  });
});
