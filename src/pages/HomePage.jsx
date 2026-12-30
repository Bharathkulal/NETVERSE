import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Layers,
  PlayCircle,
  Presentation,
  RotateCcw,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { CodeBlock } from '../components/code/CodeBlock';
import { LabThumbnail } from '../components/diagrams/LabThumbnails';
import { NetworkCanvas } from '../components/diagrams/NetworkCanvas';
import { Badge } from '../components/ui/Badge';
import { BilingualText } from '../components/ui/BilingualText';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Surface } from '../components/ui/Surface';
import { LABORATORIES } from '../data/siteNavigation';
import { MiniSimulator } from '../labs/simulation/MiniSimulator';
import { useAuthStore } from '../store/useAuthStore';
import { useProgressStore } from '../store/useProgressStore';
import { cn } from '../utils/cn';

const JS_SNIPPET = `// Validate an IPv4 address in the browser
function isValidIPv4(address) {
  const parts = address.trim().split('.');
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    if (!/^\\d+$/.test(part)) return false;
    const num = Number(part);
    return num >= 0 && num <= 255 && String(num) === part;
  });
}

isValidIPv4("192.168.1.10"); // true
isValidIPv4("256.10.0.1");   // false`;

const PYTHON_SNIPPET = `# Educational example — run locally with Python 3
# (Standard browsers cannot open raw TCP sockets.)
import socket

client = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
client.connect(("127.0.0.1", 8080))
client.sendall(b"Hello from NETVERSE client")
print("Reply:", client.recv(1024).decode())
client.close()`;

const EXAM_PREVIEWS = [
  {
    id: '2m',
    mark: '2 Marks',
    question: 'What is a Computer Network?',
    answer:
      'A computer network is a collection of interconnected computing devices linked via wired or wireless media to share data, hardware resources, and communication services.',
  },
  {
    id: '5m',
    mark: '5 Marks',
    question: 'Differentiate between TCP and UDP.',
    answer:
      'TCP is connection-oriented, establishes a session with a three-way handshake, guarantees ordered delivery using sequence numbers and acknowledgements, and suits web/email traffic. UDP is connectionless, has lower header overhead, performs no retransmission, and suits DNS lookups, live streaming, and voice.',
  },
  {
    id: '10m',
    mark: '10 Marks',
    question: 'Explain the seven layers of the OSI reference model.',
    answer:
      'The OSI model organizes communication conceptually into seven layers: Application (user services), Presentation (encoding/encryption), Session (dialog control), Transport (end-to-end delivery & ports), Network (logical IP addressing & routing), Data Link (MAC framing & error detection), and Physical (bits & transmission signals).',
  },
];

function validateIPv4(address) {
  const parts = String(address || '').trim().split('.');
  if (parts.length !== 4) return { valid: false, reason: 'IPv4 requires exactly 4 octets.' };
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!/^\d+$/.test(part)) {
      return { valid: false, reason: `Octet ${i + 1} ("${part}") must contain digits only.` };
    }
    const num = Number(part);
    if (num < 0 || num > 255) {
      return { valid: false, reason: `Octet ${i + 1} (${num}) must be between 0 and 255.` };
    }
    if (part.length > 1 && part.startsWith('0')) {
      return { valid: false, reason: `Octet ${i + 1} ("${part}") should not have leading zeros.` };
    }
  }
  const binary = parts.map((p) => Number(p).toString(2).padStart(8, '0')).join('.');
  return { valid: true, binary };
}

export function HomePage() {
  const user = useAuthStore((state) => state.user);
  const labsProgress = useProgressStore((state) => state.labs);
  const lastLabId = useProgressStore((state) => state.lastLabId);
  const quizResults = useProgressStore((state) => state.quizResults);
  const resetProgress = useProgressStore((state) => state.resetProgress);

  const [ipInput, setIpInput] = useState('192.168.10.25');
  const [openExamId, setOpenExamId] = useState('2m');
  const [codeTab, setCodeTab] = useState('js');

  const displayName = user?.displayName || 'Bharath';

  const continueLab = useMemo(() => {
    if (lastLabId) {
      const found = LABORATORIES.find((l) => l.id === lastLabId);
      if (found) return found;
    }
    return LABORATORIES[0];
  }, [lastLabId]);

  const continueProgress = labsProgress[continueLab.id];

  const stats = useMemo(() => {
    const totalLabs = LABORATORIES.length;
    const exploredCount = Object.values(labsProgress).filter((l) => l?.visited).length;
    const avgPercent = Math.round(
      LABORATORIES.reduce((sum, lab) => sum + (labsProgress[lab.id]?.percent || 0), 0) /
        totalLabs
    );
    const quizCount = Object.keys(quizResults).length;
    return { totalLabs, exploredCount, avgPercent, quizCount };
  }, [labsProgress, quizResults]);

  const ipCheck = useMemo(() => validateIPv4(ipInput), [ipInput]);

  return (
    <div className="pb-12">
      {/* 2 & 3. Personalized Welcome + Animated Network Hero */}
      <section className="relative overflow-hidden border-b border-border bg-bg">
        <div className="absolute inset-0 opacity-75">
          <NetworkCanvas variant="light" nodeCount={24} maxDistance={155} />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg via-bg/88 to-bg/55 dark:from-bg dark:via-bg/85 dark:to-bg/45"
        />

        <Container size="wide" className="relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent-soft px-3 py-1 text-xs font-medium text-accent-strong">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Welcome, {displayName}</span>
              </div>

              <h1 className="mt-5 font-display text-4xl leading-[1.06] tracking-[-0.02em] text-fg sm:text-5xl lg:text-[4.1rem]">
                Let&apos;s explore how the
                <br />
                connected world works.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg-secondary sm:text-lg">
                <BilingualText
                  en="Master Computer Networks through interactive laboratories, step-by-step packet animations, practical code examples, and bilingual English and Kannada explanations."
                  kn="ಸಂವಾದಾತ್ಮಕ ಪ್ರಯೋಗಾಲಯಗಳು, ಹಂತ-ಹಂತದ Packet ಅನಿಮೇಷನ್‌ಗಳು, ಪ್ರಾಯೋಗಿಕ ಕೋಡ್ ಮತ್ತು ದ್ವಿಭಾಷಾ ವಿವರಣೆಗಳ ಮೂಲಕ ಕಂಪ್ಯೂಟರ್ ನೆಟ್‌ವರ್ಕ್‌ಗಳನ್ನು ಆಳವಾಗಿ ಕಲಿಯಿರಿ."
                />
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button to="/labs/fundamentals" size="lg">
                  <PlayCircle className="h-4.5 w-4.5" aria-hidden="true" />
                  Start Lab 01
                </Button>
                <Button to="/labs/network-simulation" variant="secondary" size="lg">
                  Open Simulator
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/code-lab" variant="ghost" size="lg">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  Code Lab
                </Button>
              </div>
            </motion.div>

            {/* 4. Continue Learning Card inside Hero Right Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <Surface elevation="md" className="p-6 sm:p-7 backdrop-blur-xs bg-surface/95">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-strong">
                    {lastLabId ? 'Continue Learning' : 'Recommended Start'}
                  </span>
                  <Badge tone="accent">LAB {continueLab.number}</Badge>
                </div>

                <h2 className="mt-3 font-display text-2xl text-fg">
                  <BilingualText en={continueLab.title} kn={continueLab.titleKn} />
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                  {continueLab.description}
                </p>

                <LabThumbnail labId={continueLab.id} className="mt-5 h-32" />

                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-fg-muted">
                      {continueProgress?.lastStepLabel || 'Ready to explore'}
                    </span>
                    <span className="font-mono font-medium text-fg">
                      {continueProgress?.percent || 0}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                    <div
                      className="h-full rounded-full bg-accent transition-all duration-300"
                      style={{ width: `${continueProgress?.percent || 0}%` }}
                    />
                  </div>
                </div>

                <Button to={continueLab.to} className="mt-5 w-full">
                  {lastLabId ? 'Resume Laboratory' : 'Explore Lab 01'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Surface>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 5. All Study Laboratories (Animated Module Cards) */}
      <section className="py-16 sm:py-20" id="laboratories">
        <Container size="wide">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Interactive Laboratories"
              title="All Computer Networks study animations."
              description="Explore visual, hands-on laboratories with real progress tracked locally in your browser. Labs 01, 02, 03, and 09 are live with full interactive animations."
            />
            <Button to="/labs" variant="secondary" size="sm" className="shrink-0">
              View All Labs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LABORATORIES.map((lab, idx) => {
              const progress = labsProgress[lab.id]?.percent || 0;
              const isLive = lab.status === 'Interactive';

              return (
                <motion.article
                  key={lab.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong nv-shadow-xs hover:nv-shadow-md"
                >
                  <div>
                    <LabThumbnail labId={lab.id} className="mb-4" />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-accent-strong">
                        LAB {lab.number}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Badge tone={isLive ? 'green' : 'neutral'}>
                          {isLive ? 'Interactive' : lab.plannedPhase}
                        </Badge>
                        <Badge tone="neutral">{lab.difficulty}</Badge>
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-[1.4rem] leading-snug text-fg group-hover:text-accent-strong transition-colors">
                      <BilingualText en={lab.title} kn={lab.titleKn} />
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                      {lab.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border">
                    <div className="flex items-center justify-between text-[11px] text-fg-muted">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {lab.duration}
                      </span>
                      <span className="font-mono font-medium text-fg">
                        {progress}% explored
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <Button
                      to={lab.to}
                      variant={isLive ? 'primary' : 'secondary'}
                      size="sm"
                      className="mt-4 w-full justify-between"
                    >
                      <span>{isLive ? 'Explore Lab' : 'View Lab Scope'}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 6. Interactive Network Simulator */}
      <section className="border-y border-border bg-surface-subtle/60 py-16 sm:py-20">
        <Container size="wide">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Live Browser Simulation"
              title="Watch a packet travel hop by hop."
              description="Step through a Web Request, DNS Lookup, or Link Failure between Client, Switch, Router, and Server directly inside the dashboard."
            />
            <Button to="/labs/network-simulation" variant="secondary" size="sm" className="shrink-0">
              Full Simulator Lab
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          <div className="mt-8">
            <MiniSimulator compact />
          </div>
        </Container>
      </section>

      {/* 7. Learn Through Code */}
      <section className="py-16 sm:py-20">
        <Container size="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Learn Through Code"
                title="See how networking concepts look in real code."
                description="Read clean JavaScript logic that runs directly in the browser, alongside Python socket programming examples clearly labeled for local execution."
              />

              {/* Live Browser IPv4 Validator */}
              <Surface className="mt-7 p-5">
                <label
                  htmlFor="home-ip-test"
                  className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-fg-muted"
                >
                  <Terminal className="h-3.5 w-3.5 text-accent-strong" aria-hidden="true" />
                  Try IPv4 Validation Live
                </label>
                <input
                  id="home-ip-test"
                  type="text"
                  value={ipInput}
                  onChange={(e) => setIpInput(e.target.value)}
                  placeholder="e.g. 192.168.1.10"
                  className="mt-3 h-10 w-full rounded-xl border border-border bg-bg px-3.5 font-mono text-sm text-fg focus:border-accent focus:outline-none"
                />
                {ipCheck.valid ? (
                  <div className="mt-3 rounded-xl border border-sci-green/30 bg-sci-green-soft px-3.5 py-2.5 text-xs">
                    <p className="flex items-center gap-1.5 font-medium text-sci-green">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Valid IPv4 address
                    </p>
                    <p className="mt-1 break-all font-mono text-[11px] text-fg">
                      {ipCheck.binary}
                    </p>
                  </div>
                ) : (
                  <p className="mt-3 rounded-xl border border-sci-red/30 bg-sci-red-soft px-3.5 py-2.5 text-xs text-sci-red">
                    {ipCheck.reason}
                  </p>
                )}
              </Surface>

              <Button to="/code-lab" variant="secondary" className="mt-6">
                Open Code Lab
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="lg:col-span-7">
              <div className="mb-3 inline-flex rounded-xl border border-border bg-surface-subtle p-1">
                <button
                  type="button"
                  onClick={() => setCodeTab('js')}
                  className={cn(
                    'rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    codeTab === 'js' ? 'bg-surface text-fg nv-shadow-xs' : 'text-fg-secondary hover:text-fg'
                  )}
                >
                  JavaScript (Browser)
                </button>
                <button
                  type="button"
                  onClick={() => setCodeTab('python')}
                  className={cn(
                    'rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                    codeTab === 'python' ? 'bg-surface text-fg nv-shadow-xs' : 'text-fg-secondary hover:text-fg'
                  )}
                >
                  Python Socket (Local Run)
                </button>
              </div>

              {codeTab === 'js' ? (
                <CodeBlock
                  code={JS_SNIPPET}
                  language="javascript"
                  title="ipv4-validator.js"
                  badge="Browser Supported"
                />
              ) : (
                <CodeBlock
                  code={PYTHON_SNIPPET}
                  language="python"
                  title="tcp_client.py"
                  badge="Run Locally"
                />
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* 8. Exam Preparation & 9. Quiz / Progress */}
      <section className="border-t border-border bg-surface-subtle/50 py-16 sm:py-20">
        <Container size="wide">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Exam Hub Preview */}
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Exam Preparation"
                title="Structured 2-, 5-, and 10-mark answers."
                description="BCA-friendly revision notes written with clear definitions, structured main points, and real-world examples."
              />

              <div className="mt-7 space-y-3">
                {EXAM_PREVIEWS.map((item) => {
                  const isOpen = openExamId === item.id;
                  return (
                    <Surface key={item.id} className="overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenExamId(isOpen ? '' : item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-surface-subtle/60"
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Badge tone="accent">{item.mark}</Badge>
                          <span className="text-sm font-medium text-fg">{item.question}</span>
                        </div>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 text-fg-muted transition-transform shrink-0',
                            isOpen && 'rotate-180'
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-fg-secondary">
                          {item.answer}
                        </div>
                      )}
                    </Surface>
                  );
                })}
              </div>

              <Button to="/exam-preparation" variant="secondary" className="mt-6">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Open Exam Hub
              </Button>
            </div>

            {/* Quiz & Real Browser Progress */}
            <div className="lg:col-span-5">
              <Surface elevation="sm" className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-strong">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Quiz &amp; Local Progress
                  </span>
                  {stats.exploredCount > 0 && (
                    <button
                      type="button"
                      onClick={resetProgress}
                      className="inline-flex items-center gap-1 text-[11px] text-fg-muted hover:text-fg cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                </div>

                <h3 className="mt-3 font-display text-2xl text-fg">
                  Your real exploration snapshot
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-fg-muted">
                  Stored locally in your current browser via localStorage — never synced online.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-border bg-surface-subtle p-3.5">
                    <p className="font-display text-2xl text-fg">{stats.exploredCount}</p>
                    <p className="mt-0.5 text-[11px] text-fg-muted">of {stats.totalLabs} labs</p>
                  </div>
                  <div className="rounded-xl border border-border bg-surface-subtle p-3.5">
                    <p className="font-display text-2xl text-fg">{stats.avgPercent}%</p>
                    <p className="mt-0.5 text-[11px] text-fg-muted">avg progress</p>
                  </div>
                  <div className="rounded-xl border border-border bg-surface-subtle p-3.5">
                    <p className="font-display text-2xl text-fg">{stats.quizCount}</p>
                    <p className="mt-0.5 text-[11px] text-fg-muted">quizzes taken</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <Button to="/quiz" className="w-full">
                    Open Knowledge Quiz
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button to="/labs/osi-model" variant="secondary" className="w-full">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    Try OSI Inline Quiz
                  </Button>
                </div>
              </Surface>
            </div>
          </div>
        </Container>
      </section>

      {/* 10. Lecturer Presentation Mode */}
      <section className="pt-16 pb-8 sm:pt-20">
        <Container size="wide">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-[#121417] px-7 py-12 text-[#F5F4F0] sm:px-12 sm:py-16 nv-shadow-md">
            <div className="pointer-events-none absolute inset-0 opacity-45">
              <NetworkCanvas variant="dark" nodeCount={18} maxDistance={160} />
            </div>
            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4B982]">
                  <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
                  Classroom Presentation Experience
                </p>
                <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
                  Built to be taught live on a classroom projector.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  High-contrast layouts, large readable diagrams, keyboard stepping, and instant
                  English &amp; Kannada switching so lecturers can walk students through every
                  packet flow clearly.
                </p>
              </div>
              <Button to="/lecturer-mode" variant="accent" size="lg" className="shrink-0">
                Preview Lecturer Mode
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
