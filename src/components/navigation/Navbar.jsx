import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Award,
  ChevronDown,
  LogOut,
  Menu,
  Presentation,
  Search,
  User,
} from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '../../data/siteNavigation';
import { useAuthStore } from '../../store/useAuthStore';
import { usePreferencesStore } from '../../store/usePreferencesStore';
import { cn } from '../../utils/cn';
import { Container } from '../ui/Container';
import { Logo } from '../ui/Logo';
import { LanguageToggle } from './LanguageToggle';
import { MobileNav } from './MobileNav';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  const openSearch = usePreferencesStore((state) => state.openSearch);
  const language = usePreferencesStore((state) => state.language);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const displayName = user?.displayName || 'Bharath';
  const initial = displayName.charAt(0).toUpperCase();

  useEffect(() => {
    if (!profileOpen) return;
    function handleOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    function handleKey(event) {
      if (event.key === 'Escape') setProfileOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [profileOpen]);

  function handleLogout() {
    setProfileOpen(false);
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border nv-header-glass">
        <Container size="wide">
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-7 min-w-0">
              <Link
                to="/home"
                aria-label="NETVERSE Home"
                className="inline-flex items-center shrink-0 rounded-lg focus-visible:outline-offset-4"
              >
                <Logo compact />
              </Link>

              <nav
                aria-label="Primary navigation"
                className="hidden lg:flex items-center gap-1"
              >
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors',
                        language === 'kn' && 'font-kannada',
                        isActive
                          ? 'bg-accent-soft text-fg'
                          : 'text-fg-secondary hover:bg-surface-subtle hover:text-fg'
                      )
                    }
                  >
                    {language === 'kn' && item.labelKn ? item.labelKn : item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search NETVERSE (Ctrl+K)"
                className={cn(
                  'inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-2.5 text-xs text-fg-muted',
                  'transition-colors hover:border-border-strong hover:text-fg hover:bg-surface-subtle cursor-pointer'
                )}
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <kbd className="rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">
                  Ctrl K
                </kbd>
              </button>

              <LanguageToggle />
              <ThemeToggle />

              {/* User Profile Menu */}
              <div ref={profileRef} className="relative ml-1">
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  aria-haspopup="menu"
                  aria-expanded={profileOpen}
                  aria-label="User profile menu"
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-2 pr-2.5 text-xs font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface-subtle cursor-pointer"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-accent-soft font-mono text-xs font-semibold text-accent-strong">
                    {initial}
                  </span>
                  <span className="hidden xl:inline">{displayName}</span>
                  <ChevronDown
                    className={cn(
                      'h-3 w-3 text-fg-muted transition-transform duration-150',
                      profileOpen && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                {profileOpen && (
                  <div
                    role="menu"
                    aria-label="Account options"
                    className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-surface p-1.5 nv-shadow-md z-50"
                  >
                    <div className="border-b border-border px-3 py-2.5">
                      <p className="flex items-center gap-1.5 text-sm font-semibold text-fg">
                        <User className="h-3.5 w-3.5 text-accent-strong" aria-hidden="true" />
                        {displayName}
                      </p>
                      <p className="mt-0.5 text-[11px] text-fg-muted">
                        Demo Student Session · sessionStorage
                      </p>
                    </div>
                    <div className="py-1">
                      <Link
                        to="/quiz"
                        role="menuitem"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-fg-secondary hover:bg-surface-subtle hover:text-fg"
                      >
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        Quiz &amp; Progress
                      </Link>
                      <Link
                        to="/lecturer-mode"
                        role="menuitem"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-fg-secondary hover:bg-surface-subtle hover:text-fg"
                      >
                        <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
                        Lecturer Mode
                      </Link>
                    </div>
                    <div className="border-t border-border pt-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-sci-red hover:bg-sci-red-soft cursor-pointer"
                      >
                        <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleLogout}
                aria-label="Logout"
                title="Logout"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-fg-secondary transition-colors hover:border-sci-red/40 hover:bg-sci-red-soft hover:text-sci-red cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden xl:inline">Logout</span>
              </button>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Open search"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-fg-secondary hover:text-fg cursor-pointer"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-fg-secondary hover:text-fg cursor-pointer"
              >
                <Menu className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
