import { cn } from '../../utils/cn';

export function Divider({ className, label }) {
  if (label) {
    return (
      <div className={cn('flex items-center gap-4', className)} role="separator">
        <span className="h-px flex-1 bg-border" />
        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-fg-muted">
          {label}
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>
    );
  }
  return <hr className={cn('border-0 border-t border-border', className)} />;
}
