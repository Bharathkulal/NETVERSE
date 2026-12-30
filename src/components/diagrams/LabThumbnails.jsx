import { cn } from '../../utils/cn';

/**
 * Distinct, lightweight animated SVG thumbnails for each of the 9 laboratories.
 */
export function LabThumbnail({ labId, className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-surface-subtle nv-dot-pattern',
        className
      )}
    >
      <svg
        viewBox="0 0 280 120"
        className="h-full w-full max-w-[300px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {labId === 'fundamentals' && (
          <>
            <line x1="60" y1="60" x2="140" y2="60" className="stroke-accent nv-animate-dash" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="140" y1="60" x2="220" y2="34" className="stroke-sci-blue nv-animate-dash" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="140" y1="60" x2="220" y2="86" className="stroke-sci-cyan nv-animate-dash" strokeWidth="1.5" strokeDasharray="4 4" />
            <rect x="34" y="42" width="44" height="36" rx="7" className="fill-surface stroke-border-strong" strokeWidth="1.5" />
            <circle cx="56" cy="60" r="4.5" className="fill-accent nv-animate-pulse" />
            <circle cx="140" cy="60" r="14" className="fill-fg stroke-accent" strokeWidth="1.5" />
            <circle cx="140" cy="60" r="4" className="fill-bg" />
            <rect x="204" y="18" width="42" height="30" rx="6" className="fill-surface stroke-sci-blue" strokeWidth="1.5" />
            <rect x="204" y="72" width="42" height="30" rx="6" className="fill-surface stroke-sci-cyan" strokeWidth="1.5" />
          </>
        )}

        {labId === 'topology' && (
          <>
            <line x1="140" y1="60" x2="72" y2="28" className="stroke-border-strong" strokeWidth="1.4" />
            <line x1="140" y1="60" x2="208" y2="28" className="stroke-border-strong" strokeWidth="1.4" />
            <line x1="140" y1="60" x2="72" y2="92" className="stroke-border-strong" strokeWidth="1.4" />
            <line x1="140" y1="60" x2="208" y2="92" className="stroke-border-strong" strokeWidth="1.4" />
            <line x1="72" y1="28" x2="208" y2="28" className="stroke-accent/70 nv-animate-dash" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="140" cy="60" r="11" className="fill-accent-soft stroke-accent" strokeWidth="1.8" />
            <circle cx="140" cy="60" r="3.5" className="fill-accent nv-animate-pulse" />
            {[
              [72, 28],
              [208, 28],
              [72, 92],
              [208, 92],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="7.5" className="fill-surface stroke-fg/70" strokeWidth="1.5" />
            ))}
          </>
        )}

        {labId === 'osi-model' && (
          <>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const y = 14 + i * 14;
              const isHighlighted = i === 3;
              return (
                <g key={i}>
                  <rect
                    x="72"
                    y={y}
                    width="136"
                    height="10"
                    rx="3"
                    className={
                      isHighlighted
                        ? 'fill-accent-soft stroke-accent'
                        : 'fill-surface stroke-border-strong'
                    }
                    strokeWidth="1"
                  />
                  <text
                    x="82"
                    y={y + 7.5}
                    className="fill-fg-muted"
                    style={{ fontSize: '6.5px', fontFamily: 'var(--font-mono)' }}
                  >
                    L{7 - i}
                  </text>
                </g>
              );
            })}
            <circle cx="54" cy="60" r="4" className="fill-sci-blue nv-animate-pulse" />
            <line x1="54" y1="18" x2="54" y2="102" className="stroke-sci-blue nv-animate-dash" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="226" y1="102" x2="226" y2="18" className="stroke-sci-green nv-animate-dash" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="226" cy="60" r="4" className="fill-sci-green nv-animate-pulse" />
          </>
        )}

        {labId === 'tcp-ip' && (
          <>
            <line x1="78" y1="22" x2="78" y2="100" className="stroke-border-strong" strokeWidth="1.5" />
            <line x1="202" y1="22" x2="202" y2="100" className="stroke-border-strong" strokeWidth="1.5" />
            <line x1="78" y1="32" x2="202" y2="48" className="stroke-sci-blue nv-animate-dash" strokeWidth="1.6" strokeDasharray="4 4" />
            <line x1="202" y1="54" x2="78" y2="70" className="stroke-accent nv-animate-dash" strokeWidth="1.6" strokeDasharray="4 4" />
            <line x1="78" y1="76" x2="202" y2="92" className="stroke-sci-green nv-animate-dash" strokeWidth="1.6" strokeDasharray="4 4" />
            <text x="122" y="34" className="fill-sci-blue" style={{ fontSize: '8px', fontFamily: 'var(--font-mono)' }}>SYN</text>
            <text x="116" y="57" className="fill-accent-strong" style={{ fontSize: '8px', fontFamily: 'var(--font-mono)' }}>SYN-ACK</text>
            <text x="128" y="80" className="fill-sci-green" style={{ fontSize: '8px', fontFamily: 'var(--font-mono)' }}>ACK</text>
          </>
        )}

        {labId === 'ip-addressing' && (
          <>
            <rect x="44" y="28" width="192" height="32" rx="8" className="fill-surface stroke-border-strong" strokeWidth="1.3" />
            <text
              x="140"
              y="48"
              textAnchor="middle"
              className="fill-fg"
              style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', fontWeight: 500 }}
            >
              192.168.10.0 / 24
            </text>
            <rect x="44" y="72" width="132" height="16" rx="4" className="fill-sci-blue-soft stroke-sci-blue" strokeWidth="1" />
            <rect x="180" y="72" width="56" height="16" rx="4" className="fill-accent-soft stroke-accent" strokeWidth="1" />
            <text x="110" y="83" textAnchor="middle" className="fill-sci-blue" style={{ fontSize: '7.5px', fontFamily: 'var(--font-mono)' }}>NETWORK</text>
            <text x="208" y="83" textAnchor="middle" className="fill-accent-strong" style={{ fontSize: '7.5px', fontFamily: 'var(--font-mono)' }}>HOST</text>
          </>
        )}

        {labId === 'network-devices' && (
          <>
            <rect x="34" y="42" width="54" height="36" rx="7" className="fill-surface stroke-border-strong" strokeWidth="1.4" />
            <rect x="113" y="42" width="54" height="36" rx="7" className="fill-surface stroke-sci-cyan" strokeWidth="1.5" />
            <rect x="192" y="42" width="54" height="36" rx="7" className="fill-surface stroke-accent" strokeWidth="1.5" />
            <line x1="88" y1="60" x2="113" y2="60" className="stroke-accent nv-animate-dash" strokeWidth="1.6" strokeDasharray="3 3" />
            <line x1="167" y1="60" x2="192" y2="60" className="stroke-sci-cyan nv-animate-dash" strokeWidth="1.6" strokeDasharray="3 3" />
            <text x="61" y="63" textAnchor="middle" className="fill-fg-secondary" style={{ fontSize: '7.5px', fontFamily: 'var(--font-mono)' }}>HUB</text>
            <text x="140" y="63" textAnchor="middle" className="fill-sci-cyan" style={{ fontSize: '7.5px', fontFamily: 'var(--font-mono)' }}>SWITCH</text>
            <text x="219" y="63" textAnchor="middle" className="fill-accent-strong" style={{ fontSize: '7.5px', fontFamily: 'var(--font-mono)' }}>ROUTER</text>
          </>
        )}

        {labId === 'protocols' && (
          <>
            {[
              { label: 'HTTP', x: 54, tone: 'stroke-sci-blue fill-sci-blue-soft' },
              { label: 'DNS', x: 112, tone: 'stroke-sci-cyan fill-sci-cyan-soft' },
              { label: 'DHCP', x: 170, tone: 'stroke-accent fill-accent-soft' },
              { label: 'ICMP', x: 226, tone: 'stroke-sci-green fill-sci-green-soft' },
            ].map((p, idx) => (
              <g key={p.label}>
                <rect x={p.x - 23} y={idx % 2 === 0 ? 32 : 58} width="46" height="26" rx="7" className={p.tone} strokeWidth="1.3" />
                <text x={p.x} y={idx % 2 === 0 ? 48 : 74} textAnchor="middle" className="fill-fg" style={{ fontSize: '8.5px', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>
                  {p.label}
                </text>
              </g>
            ))}
          </>
        )}

        {labId === 'data-transmission' && (
          <>
            <path
              d="M28 60 Q 56 26, 84 60 T 140 60 T 196 60 T 252 60"
              className="stroke-sci-cyan nv-animate-dash"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <path
              d="M28 92 H64 V72 H100 V92 H136 V72 H172 V92 H208 V72 H244 V92"
              className="stroke-accent"
              strokeWidth="1.5"
            />
          </>
        )}

        {labId === 'network-simulation' && (
          <>
            <line x1="56" y1="60" x2="224" y2="60" className="stroke-border-strong" strokeWidth="1.5" />
            <circle cx="56" cy="60" r="10" className="fill-surface stroke-sci-blue" strokeWidth="1.6" />
            <circle cx="140" cy="60" r="12" className="fill-surface stroke-accent" strokeWidth="1.8" />
            <circle cx="224" cy="60" r="10" className="fill-surface stroke-sci-green" strokeWidth="1.6" />
            <circle cx="98" cy="60" r="4" className="fill-accent nv-animate-pulse" />
            <circle cx="182" cy="60" r="4" className="fill-sci-cyan nv-animate-pulse" />
            <text x="56" y="88" textAnchor="middle" className="fill-fg-muted" style={{ fontSize: '7.5px', fontFamily: 'var(--font-mono)' }}>SRC</text>
            <text x="140" y="88" textAnchor="middle" className="fill-fg-muted" style={{ fontSize: '7.5px', fontFamily: 'var(--font-mono)' }}>ROUTER</text>
            <text x="224" y="88" textAnchor="middle" className="fill-fg-muted" style={{ fontSize: '7.5px', fontFamily: 'var(--font-mono)' }}>DST</text>
          </>
        )}
      </svg>
    </div>
  );
}
