import { usePreferencesStore } from '../../store/usePreferencesStore';
import { cn } from '../../utils/cn';

/**
 * Renders text according to the user's selected language mode ('en' | 'kn' | 'both').
 * Gracefully falls back to English when a Kannada translation is unavailable.
 */
export function BilingualText({
  en,
  kn,
  as: Component = 'span',
  className,
  knClassName,
  showFallbackNotice = false,
}) {
  const language = usePreferencesStore((state) => state.language);

  if (language === 'en') {
    return <Component className={className}>{en}</Component>;
  }

  if (language === 'kn') {
    if (kn) {
      return (
        <Component lang="kn" className={cn('font-kannada', className, knClassName)}>
          {kn}
        </Component>
      );
    }
    return (
      <Component className={className}>
        {en}
        {showFallbackNotice && (
          <span className="ml-2 text-xs text-fg-muted">(Kannada translation pending)</span>
        )}
      </Component>
    );
  }

  // language === 'both'
  return (
    <Component className={cn('flex flex-col gap-1', className)}>
      <span>{en}</span>
      {kn ? (
        <span lang="kn" className={cn('font-kannada text-fg-secondary', knClassName)}>
          {kn}
        </span>
      ) : (
        showFallbackNotice && (
          <span className="text-xs text-fg-muted">Kannada translation pending</span>
        )
      )}
    </Component>
  );
}
