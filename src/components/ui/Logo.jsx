import { cn } from '../../utils/cn';

/**
 * Custom geometric network-inspired brand mark for NETVERSE.
 * Depicts interconnected routing nodes forming an abstract constellation / topology.
 */
export function Logo({ className, showWordmark = true, compact = false }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="8"
          className="fill-fg stroke-border-strong"
          strokeWidth="1"
        />
        <path
          d="M9 22L16 9L23 22H9Z"
          className="stroke-accent"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M16 9V18M9 22L16 18M23 22L16 18"
          className="stroke-bg/45"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="16" cy="9" r="2.4" className="fill-bg" />
        <circle cx="9" cy="22" r="2.2" className="fill-accent" />
        <circle cx="23" cy="22" r="2.2" className="fill-accent" />
        <circle cx="16" cy="18" r="1.5" className="fill-accent" />
      </svg>
      {showWordmark && (
        <span className="font-sans text-[15px] font-semibold tracking-[0.22em] text-fg uppercase">
          NETVERSE
        </span>
      )}
    </span>
  );
}
