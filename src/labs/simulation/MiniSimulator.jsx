import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { cn } from '../../utils/cn';

const SCENARIOS = {
  http: {
    id: 'http',
    label: 'Web Request (HTTP)',
    packetLabel: 'GET /index.html',
    tone: 'blue',
    steps: [
      {
        nodeIndex: 0,
        title: 'Browser creates HTTP request',
        detail: 'Client (192.168.1.10) prepares a GET request wrapped in TCP, IP, and Ethernet headers.',
      },
      {
        nodeIndex: 1,
        title: 'Switch forwards by MAC address',
        detail: 'The Layer 2 switch checks its MAC table and forwards the frame toward the default gateway.',
      },
      {
        nodeIndex: 2,
        title: 'Router routes by IP address',
        detail: 'The router strips the old Layer 2 frame, consults its routing table, and forwards toward 93.184.216.34.',
      },
      {
        nodeIndex: 3,
        title: 'Web server processes & replies',
        detail: 'Server receives the request, processes the resource, and sends an HTTP 200 OK response back.',
      },
    ],
  },
  dns: {
    id: 'dns',
    label: 'DNS Resolution',
    packetLabel: 'QUERY netverse.edu',
    tone: 'cyan',
    steps: [
      {
        nodeIndex: 0,
        title: 'Client checks local cache',
        detail: 'No cached IP found for the domain name, so the client prepares a DNS query (UDP port 53).',
      },
      {
        nodeIndex: 1,
        title: 'Local switch relays frame',
        detail: 'Switch forwards the query frame to the configured gateway router port.',
      },
      {
        nodeIndex: 2,
        title: 'Router sends to resolver',
        detail: 'Router forwards the UDP packet out toward the recursive DNS resolver network.',
      },
      {
        nodeIndex: 3,
        title: 'DNS returns IP address',
        detail: 'Resolver replies with the IPv4 mapping so the browser can open a connection.',
      },
    ],
  },
  drop: {
    id: 'drop',
    label: 'Link Failure Demo',
    packetLabel: 'ICMP ECHO',
    tone: 'amber',
    failedEdge: 2,
    steps: [
      {
        nodeIndex: 0,
        title: 'Client transmits ping packet',
        detail: 'Host sends an ICMP Echo Request to test reachability to the destination server.',
      },
      {
        nodeIndex: 1,
        title: 'Switch forwards normally',
        detail: 'Local LAN link is healthy; frame reaches the default gateway router.',
      },
      {
        nodeIndex: 2,
        title: 'WAN link disconnected',
        detail: 'Router cannot reach the next hop. Packet is dropped and an ICMP Destination Unreachable may be returned.',
      },
      {
        nodeIndex: 2,
        title: 'Client detects timeout',
        detail: 'No reply arrives within the timeout window, alerting the user or administrator to inspect the link.',
      },
    ],
  },
};

const NODES = [
  { id: 'client', x: 90, y: 95, label: 'Client PC', sub: '192.168.1.10' },
  { id: 'switch', x: 265, y: 95, label: 'Switch', sub: 'MAC Table' },
  { id: 'router', x: 445, y: 95, label: 'Router', sub: 'Routing Table' },
  { id: 'server', x: 625, y: 95, label: 'Server', sub: 'Destination' },
];

export function MiniSimulator({ compact = false, className }) {
  const [scenarioId, setScenarioId] = useState('http');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const scenario = SCENARIOS[scenarioId];
  const currentStep = scenario.steps[step];
  const activeNode = NODES[currentStep.nodeIndex];

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev >= scenario.steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [playing, scenario.steps.length]);

  function handleSelectScenario(id) {
    setScenarioId(id);
    setStep(0);
    setPlaying(false);
  }

  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-surface p-5 sm:p-6 nv-shadow-sm',
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {Object.values(SCENARIOS).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectScenario(item.id)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                scenarioId === item.id
                  ? 'border-accent bg-accent-soft text-fg'
                  : 'border-border bg-bg text-fg-secondary hover:border-border-strong hover:text-fg'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <Badge tone={scenario.tone}>
          Step {step + 1} / {scenario.steps.length}
        </Badge>
      </div>

      {/* SVG Packet Journey */}
      <div
        className={cn(
          'mt-5 overflow-x-auto rounded-xl border border-border bg-surface-subtle nv-dot-pattern',
          compact ? 'p-3' : 'p-5'
        )}
      >
        <svg
          viewBox="0 0 715 190"
          className="h-auto w-full min-w-[560px]"
          role="img"
          aria-label={`Interactive simulation showing ${scenario.label} at step ${step + 1}`}
        >
          {/* Connecting Links */}
          {[0, 1, 2].map((edgeIdx) => {
            const a = NODES[edgeIdx];
            const b = NODES[edgeIdx + 1];
            const isFailed = scenario.failedEdge === edgeIdx;
            const isPassed = currentStep.nodeIndex > edgeIdx && !isFailed;
            return (
              <g key={edgeIdx}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  className={cn(
                    isFailed
                      ? 'stroke-sci-red'
                      : isPassed
                        ? 'stroke-accent'
                        : 'stroke-border-strong'
                  )}
                  strokeWidth={isPassed || isFailed ? 2.8 : 2}
                  strokeDasharray={isFailed ? '6 5' : undefined}
                />
                {isFailed && (
                  <g transform={`translate(${(a.x + b.x) / 2}, ${a.y})`}>
                    <circle r="11" className="fill-sci-red-soft stroke-sci-red" strokeWidth="1.5" />
                    <path d="M-4 -4 L4 4 M4 -4 L-4 4" className="stroke-sci-red" strokeWidth="2" strokeLinecap="round" />
                  </g>
                )}
              </g>
            );
          })}

          {/* Animated Packet */}
          <motion.g
            initial={false}
            animate={{ x: activeNode.x, y: 42 }}
            transition={{ type: 'spring', stiffness: 110, damping: 18 }}
          >
            <rect
              x="-52"
              y="-14"
              width="104"
              height="26"
              rx="8"
              className={cn(
                'stroke-1.5',
                scenario.failedEdge === 2 && step >= 2
                  ? 'fill-sci-red-soft stroke-sci-red'
                  : 'fill-accent-soft stroke-accent'
              )}
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="3"
              textAnchor="middle"
              className="fill-fg"
              style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}
            >
              {scenario.packetLabel}
            </text>
            <line
              x1="0"
              y1="12"
              x2="0"
              y2="25"
              className="stroke-accent"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />
          </motion.g>

          {/* Network Nodes */}
          {NODES.map((node, idx) => {
            const isCurrent = currentStep.nodeIndex === idx;
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => {
                  setPlaying(false);
                  setStep(idx);
                }}
                className="cursor-pointer"
              >
                {isCurrent && (
                  <circle
                    r="34"
                    className="fill-accent-soft stroke-accent/45"
                    strokeWidth="1.2"
                  />
                )}
                <rect
                  x="-32"
                  y="-24"
                  width="64"
                  height="48"
                  rx="12"
                  className={cn(
                    'transition-colors',
                    isCurrent
                      ? 'fill-fg stroke-accent'
                      : 'fill-surface stroke-border-strong'
                  )}
                  strokeWidth={isCurrent ? 2 : 1.5}
                />
                <circle
                  cx="0"
                  cy="0"
                  r="6"
                  className={isCurrent ? 'fill-accent' : 'fill-fg-muted/45'}
                />
                <text
                  y="44"
                  textAnchor="middle"
                  className="fill-fg"
                  style={{ fontSize: '12px', fontWeight: 600 }}
                >
                  {node.label}
                </text>
                <text
                  y="60"
                  textAnchor="middle"
                  className="fill-fg-muted"
                  style={{ fontSize: '10px', fontFamily: 'var(--font-mono)' }}
                >
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Controls & Step Explanation */}
      <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="max-w-xl">
          <h4 className="text-sm font-semibold text-fg">{currentStep.title}</h4>
          <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
            {currentStep.detail}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep((s) => Math.max(0, s - 1));
            }}
            disabled={step === 0}
            aria-label="Previous step"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-fg disabled:opacity-40 hover:border-border-strong cursor-pointer"
          >
            <SkipBack className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (step >= scenario.steps.length - 1) setStep(0);
              setPlaying((p) => !p);
            }}
            aria-label={playing ? 'Pause simulation' : 'Play simulation'}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-fg px-3.5 text-xs font-medium text-bg hover:opacity-90 cursor-pointer"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Play
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep((s) => Math.min(scenario.steps.length - 1, s + 1));
            }}
            disabled={step === scenario.steps.length - 1}
            aria-label="Next step"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-fg disabled:opacity-40 hover:border-border-strong cursor-pointer"
          >
            <SkipForward className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            aria-label="Reset simulation"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-fg-secondary hover:text-fg hover:border-border-strong cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="mt-4 border-t border-border pt-3 text-[11px] text-fg-muted">
        Educational browser-based simulation illustrating simplified forwarding concepts. No real
        network packets are transmitted or scanned.
      </p>
    </div>
  );
}
