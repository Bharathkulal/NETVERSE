import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CornerDownLeft, Search, X } from 'lucide-react';
import { SEARCHABLE_INDEX } from '../../data/siteNavigation';
import { usePreferencesStore } from '../../store/usePreferencesStore';
import { cn } from '../../utils/cn';

export function SearchDialog() {
  const isSearchOpen = usePreferencesStore((state) => state.isSearchOpen);
  const closeSearch = usePreferencesStore((state) => state.closeSearch);
  const openSearch = usePreferencesStore((state) => state.openSearch);
  const language = usePreferencesStore((state) => state.language);

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Global keyboard shortcut: Ctrl+K / Cmd+K
  useEffect(() => {
    function handleGlobalKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (isSearchOpen) {
          closeSearch();
        } else {
          openSearch();
        }
      } else if (event.key === 'Escape' && isSearchOpen) {
        event.preventDefault();
        closeSearch();
      }
    }
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isSearchOpen, openSearch, closeSearch]);

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return SEARCHABLE_INDEX;
    return SEARCHABLE_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.titleKn?.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed)
    );
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function handleSelect(item) {
    closeSearch();
    navigate(item.to);
  }

  function handleInputKeyDown(event) {
    if (!results.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = results[activeIndex];
      if (target) handleSelect(target);
    }
  }

  if (!isSearchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search NETVERSE"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:px-6"
    >
      <div
        className="fixed inset-0 bg-[#101112]/55 backdrop-blur-xs"
        onClick={closeSearch}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface nv-shadow-lg">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search className="h-4.5 w-4.5 text-fg-muted shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Search laboratories, pages, or networking routes..."
            aria-label="Search laboratories and routes"
            className="w-full bg-transparent text-sm text-fg placeholder:text-fg-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-surface-subtle hover:text-fg cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2" role="listbox" aria-label="Search results">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-fg">No matching routes found</p>
              <p className="mt-1 text-xs text-fg-muted">
                Try searching for &ldquo;OSI&rdquo;, &ldquo;IP&rdquo;, &ldquo;topology&rdquo;, or &ldquo;code&rdquo;.
              </p>
            </div>
          ) : (
            results.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item)}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer',
                    isActive ? 'bg-surface-subtle text-fg' : 'text-fg-secondary hover:bg-surface-subtle'
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium text-fg">
                        {language === 'kn' && item.titleKn ? (
                          <span lang="kn" className="font-kannada">
                            {item.titleKn}
                          </span>
                        ) : (
                          item.title
                        )}
                      </span>
                      <span className="rounded-full border border-border bg-bg px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-fg-muted shrink-0">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-fg-muted">{item.description}</p>
                  </div>
                  <ArrowRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform',
                      isActive ? 'text-accent-strong translate-x-0.5' : 'text-fg-muted/50'
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-surface-subtle px-4 py-2 text-[11px] text-fg-muted">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px]">
                ↑↓
              </kbd>
              Navigate
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="inline-flex items-center rounded border border-border bg-surface px-1 py-0.5">
                <CornerDownLeft className="h-2.5 w-2.5" aria-hidden="true" />
              </kbd>
              Open
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px]">
                Esc
              </kbd>
              Close
            </span>
          </div>
          <span>Local index</span>
        </div>
      </div>
    </div>
  );
}
