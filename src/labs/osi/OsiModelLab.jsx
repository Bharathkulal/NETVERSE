import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { BilingualText } from '../../components/ui/BilingualText';
import { Breadcrumbs } from '../../components/ui/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Surface } from '../../components/ui/Surface';
import { useProgressStore } from '../../store/useProgressStore';
import { cn } from '../../utils/cn';

const OSI_LAYERS = [
  {
    number: 7,
    name: 'Application',
    nameKn: 'ಅಪ್ಲಿಕೇಶನ್ ಪದರ',
    pdu: 'Data',
    headerLabel: 'HTTP / App Data',
    protocols: 'HTTP, HTTPS, DNS, FTP, SMTP, IMAP',
    defEn: 'Provides network services directly to end-user applications such as browsers and email clients.',
    defKn: 'ಬ್ರೌಸರ್ ಮತ್ತು ಇಮೇಲ್‌ನಂತಹ ಬಳಕೆದಾರ ಅಪ್ಲಿಕೇಶನ್‌ಗಳಿಗೆ ನೇರವಾಗಿ ನೆಟ್‌ವರ್ಕ್ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತದೆ.',
    examNote: 'Do not confuse the Application Layer with the app itself — it provides communication protocols.',
    example: 'Chrome requesting a webpage over HTTPS.',
    tone: 'blue',
  },
  {
    number: 6,
    name: 'Presentation',
    nameKn: 'ಪ್ರೆಸೆಂಟೇಶನ್ ಪದರ',
    pdu: 'Data',
    headerLabel: 'Encoded / Encrypted',
    protocols: 'UTF-8, JPEG, JSON, TLS (conceptually)',
    defEn: 'Handles data formatting, character encoding, compression, and encryption concepts.',
    defKn: 'ಡೇಟಾ ಸ್ವರೂಪ, ಸಂಕೇತೀಕರಣ (Encoding), ಸಂಕುಚನ ಮತ್ತು ಗೂಢಲಿಪೀಕರಣವನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.',
    examNote: 'Known as the "translator" layer between application data and network format.',
    example: 'Encrypting plaintext before transmission.',
    tone: 'cyan',
  },
  {
    number: 5,
    name: 'Session',
    nameKn: 'ಸೆಶನ್ ಪದರ',
    pdu: 'Data',
    headerLabel: 'Session Control',
    protocols: 'NetBIOS, RPC, SIP',
    defEn: 'Establishes, manages, and terminates communication dialogs (sessions) between applications.',
    defKn: 'ಅಪ್ಲಿಕೇಶನ್‌ಗಳ ನಡುವೆ ಸಂವಹನ ಸೆಶನ್‌ಗಳನ್ನು ಪ್ರಾರಂಭಿಸುತ್ತದೆ, ನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ಮುಕ್ತಾಯಗೊಳಿಸುತ್ತದೆ.',
    examNote: 'Responsible for dialog control (half/full duplex) and synchronization checkpoints.',
    example: 'Keeping an active video call session synchronized.',
    tone: 'accent',
  },
  {
    number: 4,
    name: 'Transport',
    nameKn: 'ಟ್ರಾನ್ಸ್‌ಪೋರ್ಟ್ ಪದರ',
    pdu: 'Segment / Datagram',
    headerLabel: 'TCP/UDP Header',
    protocols: 'TCP, UDP',
    defEn: 'Provides end-to-end delivery, port addressing, segmentation, flow control, and optional reliability.',
    defKn: 'ಪೋರ್ಟ್ ಸಂಖ್ಯೆಗಳು, ವಿಭಜನೆ (Segmentation), ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ/ವೇಗದ End-to-End ವಿತರಣೆಯನ್ನು ನೀಡುತ್ತದೆ.',
    examNote: 'Port numbers belong here (TCP segments, UDP datagrams).',
    example: 'TCP adding source/destination port 443 and sequence numbers.',
    tone: 'green',
  },
  {
    number: 3,
    name: 'Network',
    nameKn: 'ನೆಟ್‌ವರ್ಕ್ ಪದರ',
    pdu: 'Packet',
    headerLabel: 'IP Header',
    protocols: 'IPv4, IPv6, ICMP, OSPF',
    defEn: 'Handles logical addressing (IP) and routing packets across multiple interconnected networks.',
    defKn: 'IP ವಿಳಾಸ ವ್ಯವಸ್ಥೆ ಮತ್ತು ವಿವಿಧ ನೆಟ್‌ವರ್ಕ್‌ಗಳ ನಡುವೆ Packet Routing ಅನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.',
    examNote: 'Routers primarily inspect Layer 3 IP headers to select the next hop.',
    example: 'Adding source 192.168.1.10 and destination 93.184.216.34.',
    tone: 'amber',
  },
  {
    number: 2,
    name: 'Data Link',
    nameKn: 'ಡೇಟಾ ಲಿಂಕ್ ಪದರ',
    pdu: 'Frame',
    headerLabel: 'MAC Header + FCS',
    protocols: 'Ethernet (802.3), Wi-Fi (802.11), ARP (boundary)',
    defEn: 'Provides hop-to-hop delivery across a single link using physical MAC addresses and error detection (CRC/FCS).',
    defKn: 'ಒಂದೇ ಲಿಂಕ್‌ನಲ್ಲಿ MAC ವಿಳಾಸಗಳ ಮೂಲಕ Frame ವಿತರಣೆ ಮತ್ತು ದೋಷ ಪತ್ತೆಯನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.',
    examNote: 'Switches forward frames using Layer 2 MAC address tables.',
    example: 'Wrapping an IP packet inside an Ethernet frame.',
    tone: 'blue',
  },
  {
    number: 1,
    name: 'Physical',
    nameKn: 'ಭೌತಿಕ ಪದರ',
    pdu: 'Bits',
    headerLabel: '01011010…',
    protocols: 'Copper UTP, Optical Fiber, Radio Waves',
    defEn: 'Transmits raw binary bits as electrical pulses, light signals, or radio waves over physical media.',
    defKn: 'ಬೈನರಿ ಬಿಟ್‌ಗಳನ್ನು (0 ಮತ್ತು 1) ವಿದ್ಯುತ್, ಬೆಳಕು ಅಥವಾ ರೇಡಿಯೋ ತರಂಗಗಳ ರೂಪದಲ್ಲಿ ಪ್ರಸರಿಸುತ್ತದೆ.',
    examNote: 'Defines cables, connectors, voltage levels, and bit timing.',
    example: 'Pulses of light traveling through an optical fiber.',
    tone: 'cyan',
  },
];

const OSI_QUIZ = [
  {
    q: 'Which OSI layer handles logical IP addressing and routing?',
    options: ['Data Link (L2)', 'Network (L3)', 'Transport (L4)', 'Session (L5)'],
    answer: 1,
  },
  {
    q: 'What is the Protocol Data Unit (PDU) of the Data Link layer?',
    options: ['Packet', 'Segment', 'Frame', 'Bits'],
    answer: 2,
  },
  {
    q: 'At the receiver, moving data UP from Layer 1 to Layer 7 is called:',
    options: ['Encapsulation', 'Decapsulation', 'Fragmentation', 'Modulation'],
    answer: 1,
  },
];

// 14 steps: 0..6 Sender encapsulation (L7->L1), 7..13 Receiver decapsulation (L1->L7)
export function OsiModelLab() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1100);
  const [selectedLayerNum, setSelectedLayerNum] = useState(7);
  const [quizAnswers, setQuizAnswers] = useState({});

  const recordLabVisit = useProgressStore((state) => state.recordLabVisit);
  const recordLabExploration = useProgressStore((state) => state.recordLabExploration);
  const saveQuizResult = useProgressStore((state) => state.saveQuizResult);

  const isSender = step < 7;
  const activeLayerNum = isSender ? 7 - step : step - 6;
  const selectedLayer =
    OSI_LAYERS.find((l) => l.number === selectedLayerNum) || OSI_LAYERS[0];

  useEffect(() => {
    recordLabVisit('osi-model', 'Exploring OSI 7-Layer Model');
  }, [recordLabVisit]);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev >= 13) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);
    return () => clearInterval(timer);
  }, [playing, speedMs]);

  useEffect(() => {
    setSelectedLayerNum(activeLayerNum);
  }, [activeLayerNum]);

  function handleSelectLayer(layer) {
    setPlaying(false);
    setSelectedLayerNum(layer.number);
    recordLabExploration('osi-model', `layer:${layer.number}`, 7, `Inspected L${layer.number}: ${layer.name}`);
  }

  function handleAnswerQuiz(idx, optionIdx) {
    const next = { ...quizAnswers, [idx]: optionIdx };
    setQuizAnswers(next);
    if (Object.keys(next).length === OSI_QUIZ.length) {
      const score = OSI_QUIZ.reduce((sum, item, qIdx) => sum + (next[qIdx] === item.answer ? 1 : 0), 0);
      saveQuizResult('osi-inline', score, OSI_QUIZ.length);
    }
  }

  const visibleHeaders = [];
  if (activeLayerNum <= 4) visibleHeaders.push('TCP');
  if (activeLayerNum <= 3) visibleHeaders.push('IP');
  if (activeLayerNum <= 2) visibleHeaders.push('MAC');

  return (
    <Container size="wide" className="py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/home' },
          { label: 'Laboratories', to: '/labs' },
          { label: 'OSI Model' },
        ]}
        className="mb-7"
      />

      <SectionHeader
        eyebrow="Laboratory 03 · Reference Model"
        title={<BilingualText en="OSI Seven-Layer Model" kn="OSI ಏಳು-ಪದರಗಳ ಮಾದರಿ" />}
        description="The OSI model is a conceptual reference framework that helps us understand how data is encapsulated by a sender (Layers 7 → 1) and decapsulated by a receiver (Layers 1 → 7)."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Interactive Encapsulation / Decapsulation Stage */}
        <Surface className="p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge tone={isSender ? 'blue' : 'green'}>
              {isSender ? 'Sender · Encapsulation (7 → 1)' : 'Receiver · Decapsulation (1 → 7)'}
            </Badge>
            <span className="font-mono text-xs text-fg-muted">Step {step + 1} / 14</span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:gap-6">
            {/* Sender Stack */}
            <div>
              <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                Sender Host
              </p>
              <div className="space-y-1.5">
                {OSI_LAYERS.map((layer) => {
                  const active = isSender && activeLayerNum === layer.number;
                  return (
                    <button
                      key={`s-${layer.number}`}
                      type="button"
                      onClick={() => {
                        setStep(7 - layer.number);
                        handleSelectLayer(layer);
                      }}
                      className={cn(
                        'flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-all cursor-pointer',
                        active
                          ? 'border-accent bg-accent-soft text-fg nv-shadow-xs scale-[1.01]'
                          : 'border-border bg-surface-subtle text-fg-secondary hover:border-border-strong'
                      )}
                    >
                      <span className="font-medium">
                        <span className="mr-1.5 font-mono text-[11px] text-accent-strong">
                          L{layer.number}
                        </span>
                        {layer.name}
                      </span>
                      <span className="hidden font-mono text-[10px] text-fg-muted sm:inline">
                        {layer.pdu}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Receiver Stack */}
            <div>
              <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                Receiver Host
              </p>
              <div className="space-y-1.5">
                {OSI_LAYERS.map((layer) => {
                  const active = !isSender && activeLayerNum === layer.number;
                  return (
                    <button
                      key={`r-${layer.number}`}
                      type="button"
                      onClick={() => {
                        setStep(6 + layer.number);
                        handleSelectLayer(layer);
                      }}
                      className={cn(
                        'flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-all cursor-pointer',
                        active
                          ? 'border-sci-green bg-sci-green-soft text-fg nv-shadow-xs scale-[1.01]'
                          : 'border-border bg-surface-subtle text-fg-secondary hover:border-border-strong'
                      )}
                    >
                      <span className="font-medium">
                        <span className="mr-1.5 font-mono text-[11px] text-sci-green">
                          L{layer.number}
                        </span>
                        {layer.name}
                      </span>
                      <span className="hidden font-mono text-[10px] text-fg-muted sm:inline">
                        {layer.pdu}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live PDU Header Bar */}
          <div className="mt-5 rounded-xl border border-border bg-bg p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
              Current Unit on Layer {activeLayerNum} ({selectedLayer.pdu})
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {activeLayerNum === 1 ? (
                <motion.span
                  key="bits"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-lg border border-sci-cyan/40 bg-sci-cyan-soft px-3 py-1.5 font-mono text-xs text-sci-cyan"
                >
                  01001000 01100101 01101100 01101100 01101111
                </motion.span>
              ) : (
                <>
                  {visibleHeaders.map((hdr) => (
                    <motion.span
                      key={hdr}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-lg border border-accent/45 bg-accent-soft px-2.5 py-1.5 font-mono text-[11px] font-semibold text-accent-strong"
                    >
                      {hdr} HDR
                    </motion.span>
                  ))}
                  <span className="rounded-lg border border-sci-blue/35 bg-sci-blue-soft px-3 py-1.5 font-mono text-[11px] font-medium text-sci-blue">
                    Application Data
                  </span>
                  {activeLayerNum === 2 && (
                    <span className="rounded-lg border border-accent/45 bg-accent-soft px-2.5 py-1.5 font-mono text-[11px] font-semibold text-accent-strong">
                      FCS
                    </span>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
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
                  if (step >= 13) setStep(0);
                  setPlaying((p) => !p);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-fg px-4 text-xs font-medium text-bg hover:opacity-90 cursor-pointer"
              >
                {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
                {playing ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep((s) => Math.min(13, s + 1));
                }}
                disabled={step === 13}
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
                aria-label="Reset animation"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-fg-secondary hover:text-fg hover:border-border-strong cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-fg-muted">
              <span>Speed</span>
              {[
                { label: 'Slow', ms: 1600 },
                { label: 'Normal', ms: 1100 },
                { label: 'Fast', ms: 650 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setSpeedMs(opt.ms)}
                  className={cn(
                    'rounded-lg border px-2.5 py-1 text-[11px] cursor-pointer',
                    speedMs === opt.ms
                      ? 'border-accent bg-accent-soft text-fg'
                      : 'border-border bg-bg text-fg-muted hover:text-fg'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </Surface>

        {/* Layer Detail Panel */}
        <Surface className="space-y-5 p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <Badge tone={selectedLayer.tone}>Layer {selectedLayer.number}</Badge>
              <span className="font-mono text-xs text-fg-muted">PDU: {selectedLayer.pdu}</span>
            </div>
            <h3 className="mt-3 font-display text-3xl text-fg">
              <BilingualText en={selectedLayer.name} kn={selectedLayer.nameKn} />
            </h3>
            <div className="mt-3 text-sm leading-relaxed text-fg-secondary">
              <BilingualText en={selectedLayer.defEn} kn={selectedLayer.defKn} />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface-subtle p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
              Representative Protocols &amp; Technologies
            </p>
            <p className="mt-1.5 font-mono text-xs text-fg">{selectedLayer.protocols}</p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
              Real-World Example
            </p>
            <p className="mt-1 text-xs leading-relaxed text-fg-secondary">
              {selectedLayer.example}
            </p>
          </div>

          <div className="rounded-xl border border-accent/30 bg-accent-soft p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-strong">
              Exam Note
            </p>
            <p className="mt-1 text-xs leading-relaxed text-fg">{selectedLayer.examNote}</p>
          </div>
        </Surface>
      </div>

      {/* Quick Inline OSI Quiz */}
      <Surface className="mt-8 p-6 sm:p-7">
        <h2 className="font-display text-2xl text-fg">Quick OSI Knowledge Check</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {OSI_QUIZ.map((item, qIdx) => {
            const chosen = quizAnswers[qIdx];
            return (
              <div key={qIdx} className="rounded-xl border border-border bg-surface-subtle p-4">
                <p className="text-xs font-semibold text-fg">
                  {qIdx + 1}. {item.q}
                </p>
                <div className="mt-3 space-y-1.5">
                  {item.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isCorrect = optIdx === item.answer;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswerQuiz(qIdx, optIdx)}
                        className={cn(
                          'flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer',
                          chosen === undefined
                            ? 'border-border bg-surface text-fg-secondary hover:border-border-strong hover:text-fg'
                            : isCorrect
                              ? 'border-sci-green bg-sci-green-soft text-sci-green font-medium'
                              : isPicked
                                ? 'border-sci-red bg-sci-red-soft text-sci-red'
                                : 'border-border bg-surface text-fg-muted'
                        )}
                      >
                        <span>{opt}</span>
                        {chosen !== undefined && isCorrect && (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </Surface>
    </Container>
  );
}
