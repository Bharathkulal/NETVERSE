import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  ShieldCheck,
  User,
} from 'lucide-react';
import { NetworkCanvas } from '../components/diagrams/NetworkCanvas';
import { ThemeToggle } from '../components/navigation/ThemeToggle';
import { Logo } from '../components/ui/Logo';
import { DEMO_CREDENTIALS, useAuthStore } from '../store/useAuthStore';
import { usePreferencesStore } from '../store/usePreferencesStore';

const FLOATING_CHIPS = [
  { label: 'TCP · 3-Way Handshake', sub: 'SYN → SYN-ACK → ACK', className: 'top-6 right-6' },
  { label: 'OSI Reference Model', sub: '7 Layers · Encapsulation', className: 'bottom-28 right-8' },
  { label: 'IPv4 CIDR', sub: '192.168.10.0 / 24', className: 'bottom-10 left-8' },
];

export function LoginPage() {
  const login = useAuthStore((state) => state.login);
  const theme = usePreferencesStore((state) => state.theme);
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success'
  const [shakeKey, setShakeKey] = useState(0);

  const destination =
    location.state?.from && location.state.from !== '/login' ? location.state.from : '/home';

  function handleFillDemo() {
    setUsername(DEMO_CREDENTIALS.username);
    setPassword(DEMO_CREDENTIALS.password);
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (status !== 'idle') return;

    const cleanUser = username.trim();
    if (!cleanUser && !password) {
      setError('Please enter your username and password.');
      setShakeKey((k) => k + 1);
      return;
    }
    if (!cleanUser) {
      setError('Please enter your username.');
      setShakeKey((k) => k + 1);
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      setShakeKey((k) => k + 1);
      return;
    }

    setError('');
    setStatus('loading');

    // Brief smooth transition for polished client-side feedback
    setTimeout(() => {
      const result = login(cleanUser, password);
      if (!result.ok) {
        setStatus('idle');
        setError(result.error);
        setShakeKey((k) => k + 1);
        return;
      }

      setStatus('success');
      setTimeout(() => {
        navigate(destination, { replace: true });
      }, 600);
    }, 550);
  }

  return (
    <div className="min-h-screen w-full bg-bg text-fg lg:grid lg:grid-cols-12">
      {/* Left Cinematic Visualization Panel */}
      <section className="relative flex flex-col justify-between overflow-hidden bg-[#0D0E10] px-6 py-10 text-[#F5F4F0] sm:px-10 lg:col-span-7 lg:px-14 lg:py-12">
        <div className="absolute inset-0">
          <NetworkCanvas variant="dark" nodeCount={30} maxDistance={180} />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(212,185,130,0.12),transparent_55%),linear-gradient(180deg,rgba(13,14,16,0.52)_0%,rgba(13,14,16,0.72)_100%)]"
        />

        {/* Brand mark */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="inline-flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#191B1D]">
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M9 22L16 9L23 22H9Z" stroke="#D4B982" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="16" cy="9" r="3" fill="#F5F4F0" />
                <circle cx="9" cy="22" r="2.8" fill="#D4B982" />
                <circle cx="23" cy="22" r="2.8" fill="#D4B982" />
              </svg>
            </span>
            <span className="font-sans text-[15px] font-semibold tracking-[0.22em] text-[#F5F4F0] uppercase">
              NETVERSE
            </span>
          </div>
          <span className="hidden rounded-full border border-white/12 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4B982] sm:inline-flex">
            Interactive Lab · Static Edition
          </span>
        </div>

        {/* Floating educational glass chips on large screens */}
        <div className="pointer-events-none relative z-10 hidden xl:block h-20">
          {FLOATING_CHIPS.map((chip, idx) => (
            <motion.div
              key={chip.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.25 + idx * 0.15 },
                y: { duration: 5 + idx * 0.9, repeat: Infinity, ease: 'easeInOut' },
              }}
              className={`absolute ${chip.className} rounded-xl border border-white/12 bg-[#16181B]/75 px-3.5 py-2 backdrop-blur-md`}
            >
              <p className="text-[11px] font-medium text-[#F5F4F0]">{chip.label}</p>
              <p className="font-mono text-[10px] text-[#D4B982]">{chip.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 my-10 max-w-xl lg:my-0"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4B982]">
            The Interactive Computer Networks Laboratory
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.06] tracking-[-0.02em] text-[#F5F4F0] sm:text-5xl xl:text-[3.75rem]">
            Understand the Invisible World of Networks.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]">
            Explore topologies, packet encapsulation, protocols, and networking code through
            interactive browser-based simulations designed in English and Kannada.
          </p>
        </motion.div>

        <div className="relative z-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs text-[#A1A1AA]">
          <span>Visual Simulations</span>
          <span>·</span>
          <span>Bilingual English &amp; ಕನ್ನಡ</span>
          <span>·</span>
          <span>Code &amp; Exam Preparation</span>
        </div>
      </section>

      {/* Right Authentication Card Panel */}
      <section className="relative flex flex-col justify-between px-5 py-8 sm:px-10 lg:col-span-5 lg:px-12 lg:py-10">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <Logo compact />
          </div>
          <div className="hidden lg:block text-xs font-mono text-fg-muted">
            {theme === 'dark' ? 'DARK LAB' : 'EDITORIAL LIGHT'}
          </div>
          <ThemeToggle />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mx-auto my-10 w-full max-w-md"
        >
          <div className="rounded-2xl border border-border bg-surface p-7 sm:p-9 nv-shadow-md">
            <div className="mb-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
                Student Access
              </p>
              <h2 className="mt-2 font-display text-3xl text-fg sm:text-[2.15rem]">
                Welcome back
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                Sign in to enter your animated Computer Networks learning workspace.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="login-username"
                  className="mb-1.5 block text-xs font-medium text-fg"
                >
                  Username
                </label>
                <div className="relative">
                  <User
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-fg-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="login-username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter username"
                    disabled={status !== 'idle'}
                    className="h-11 w-full rounded-xl border border-border bg-bg pl-10 pr-4 text-sm text-fg placeholder:text-fg-muted transition-colors hover:border-border-strong focus:border-accent focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="mb-1.5 block text-xs font-medium text-fg"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-fg-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter password"
                    disabled={status !== 'idle'}
                    className="h-11 w-full rounded-xl border border-border bg-bg pl-10 pr-11 text-sm text-fg placeholder:text-fg-muted transition-colors hover:border-border-strong focus:border-accent focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-surface-subtle hover:text-fg cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {error && (
                  <motion.div
                    key={shakeKey}
                    role="alert"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.35 }}
                    className="flex items-start gap-2.5 rounded-xl border border-sci-red/30 bg-sci-red-soft px-3.5 py-2.5 text-xs text-sci-red"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </motion.div>
                )}

                {status === 'success' && (
                  <motion.div
                    key="success"
                    role="status"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-2.5 rounded-xl border border-sci-green/30 bg-sci-green-soft px-3.5 py-2.5 text-xs font-medium text-sci-green"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Signed in as Bharath. Opening learning dashboard…</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={status !== 'idle'}
                className="group mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-accent text-sm font-semibold text-[#171717] transition-all hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong disabled:opacity-75 cursor-pointer nv-shadow-xs"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Signing in…
                  </>
                ) : status === 'success' ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Welcome, Bharath
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Transparent demo credentials & frontend-only note */}
            <div className="mt-6 rounded-xl border border-border bg-surface-subtle p-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
                    Demo Credentials
                  </p>
                  <p className="mt-1 font-mono text-xs text-fg">
                    bharath <span className="text-fg-muted">/</span> bharath
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className="rounded-lg border border-border-strong bg-surface px-2.5 py-1.5 text-[11px] font-medium text-fg transition-colors hover:border-accent hover:text-accent-strong cursor-pointer shrink-0"
                >
                  Auto-fill
                </button>
              </div>
              <p className="mt-2.5 flex items-start gap-1.5 text-[11px] leading-relaxed text-fg-muted">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
                <span>
                  Demonstration-only frontend session stored in{' '}
                  <code className="text-fg-secondary">sessionStorage</code>. No backend or
                  external authentication is used.
                </span>
              </p>
            </div>
          </div>
        </motion.div>

        <p className="text-center text-xs text-fg-muted">
          NETVERSE · Don&apos;t just learn networks. Explore how they work.
        </p>
      </section>
    </div>
  );
}
