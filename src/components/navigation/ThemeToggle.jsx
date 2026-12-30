import { Moon, Sun } from 'lucide-react';
import { usePreferencesStore } from '../../store/usePreferencesStore';
import { cn } from '../../utils/cn';

export function ThemeToggle({ className }) {
  const theme = usePreferencesStore((state) => state.theme);
  const toggleTheme = usePreferencesStore((state) => state.toggleTheme);
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={cn(
        'inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-fg-secondary',
        'transition-colors duration-150 hover:border-border-strong hover:text-fg hover:bg-surface-subtle cursor-pointer',
        className
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
