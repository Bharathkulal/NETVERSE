import { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ArrowRight, LogOut, Search, X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '../../data/siteNavigation';
import { useAuthStore } from '../../store/useAuthStore';
import { usePreferencesStore } from '../../store/usePreferencesStore';
import { cn } from '../../utils/cn';
import { Logo } from '../ui/Logo';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';

export function MobileNav({ isOpen, onClose }) {
  const language = usePreferencesStore((state) => state.language);
  const openSearch = usePreferencesStore((state) => state.openSearch);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const displayName = user?.displayName || 'Bharath';

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleLogout() {
    onClose();
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="fixed inset-0 bg-[#101112]/45 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-border bg-bg nv-shadow-lg">
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <Logo compact />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-fg-secondary hover:text-fg cursor-pointer"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6">
          <div className="space-y-6">
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-3.5 py-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft font-mono text-sm font-semibold text-accent-strong">
                {displayName.charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-fg">{displayName}</p>
                <p className="text-[11px] text-fg-muted">Demo Student Session</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                openSearch();
              }}
              className="flex w-full items-center gap-2.5 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-fg-muted hover:border-border-strong cursor-pointer"
            >
              <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Search laboratories...</span>
            </button>

            <nav aria-label="Mobile primary navigation" className="flex flex-col gap-1">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-medium transition-colors',
                      isActive
                        ? 'bg-accent-soft text-fg'
                        : 'text-fg-secondary hover:bg-surface-subtle hover:text-fg'
                    )
                  }
                >
                  <span className={cn(language === 'kn' && 'font-kannada')}>
                    {language === 'kn' && item.labelKn ? item.labelKn : item.label}
                  </span>
                  <ArrowRight className="h-4 w-4 text-fg-muted" aria-hidden="true" />
                </NavLink>
              ))}
            </nav>

            <div className="space-y-2 border-t border-border pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-muted">
                Preferences
              </p>
              <LanguageToggle variant="segmented" className="w-full" />
              <div className="flex items-center justify-between rounded-xl border border-border bg-surface px-3.5 py-2">
                <span className="text-sm text-fg-secondary">Appearance</span>
                <ThemeToggle />
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              type="button"
              onClick={handleLogout}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-sci-red/35 bg-sci-red-soft text-sm font-medium text-sci-red transition-colors hover:opacity-90 cursor-pointer"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
