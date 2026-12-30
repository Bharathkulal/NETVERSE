import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Languages } from 'lucide-react';
import { LANGUAGE_OPTIONS, usePreferencesStore } from '../../store/usePreferencesStore';
import { cn } from '../../utils/cn';

export function LanguageToggle({ className, variant = 'dropdown' }) {
  const language = usePreferencesStore((state) => state.language);
  const setLanguage = usePreferencesStore((state) => state.setLanguage);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    function handleOutsideClick(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  if (variant === 'segmented') {
    return (
      <div
        role="group"
        aria-label="Language preference"
        className={cn(
          'inline-flex rounded-xl border border-border bg-surface-subtle p-1',
          className
        )}
      >
        {LANGUAGE_OPTIONS.map((option) => {
          const active = language === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setLanguage(option.id)}
              aria-pressed={active}
              className={cn(
                'flex-1 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all cursor-pointer',
                option.id === 'kn' && 'font-kannada',
                active
                  ? 'bg-surface text-fg nv-shadow-xs'
                  : 'text-fg-secondary hover:text-fg'
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    );
  }

  const current = LANGUAGE_OPTIONS.find((opt) => opt.id === language) || LANGUAGE_OPTIONS[0];

  return (
    <div ref={wrapperRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.fullLabel}. Change language`}
        className={cn(
          'inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 text-xs font-medium text-fg',
          'transition-colors hover:border-border-strong hover:bg-surface-subtle cursor-pointer'
        )}
      >
        <Languages className="h-3.5 w-3.5 text-fg-secondary shrink-0" aria-hidden="true" />
        <span className={cn(current.id === 'kn' && 'font-kannada')}>{current.label}</span>
        <ChevronDown
          className={cn(
            'h-3 w-3 text-fg-muted transition-transform duration-150',
            open && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Select learning language"
          className={cn(
            'absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-border bg-surface p-1.5 nv-shadow-md z-50'
          )}
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const active = language === option.id;
            return (
              <li key={option.id} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    setLanguage(option.id);
                    setOpen(false);
                  }}
                  className={cn(
                    'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer',
                    active
                      ? 'bg-accent-soft text-fg font-medium'
                      : 'text-fg-secondary hover:bg-surface-subtle hover:text-fg'
                  )}
                >
                  <span className="flex flex-col">
                    <span className={cn(option.id === 'kn' && 'font-kannada')}>
                      {option.label}
                    </span>
                    <span className="text-[11px] font-normal text-fg-muted">
                      {option.fullLabel}
                    </span>
                  </span>
                  {active && <Check className="h-4 w-4 text-accent-strong" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
