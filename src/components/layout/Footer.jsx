import { Link } from 'react-router-dom';
import { LABORATORIES } from '../../data/siteNavigation';
import { Container } from '../ui/Container';
import { Logo } from '../ui/Logo';

const LEARNING_LINKS = [
  { label: 'Home Dashboard', to: '/home' },
  { label: 'Explore Topics', to: '/explore' },
  { label: 'All Laboratories', to: '/labs' },
  { label: 'Code Lab', to: '/code-lab' },
  { label: 'Exam Hub', to: '/exam-preparation' },
  { label: 'Knowledge Quiz', to: '/quiz' },
  { label: 'Lecturer Mode', to: '/lecturer-mode' },
];

const PLATFORM_LINKS = [
  { label: 'About NETVERSE', to: '/about' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-surface-subtle">
      <Container size="wide" className="py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/home" aria-label="NETVERSE Home" className="inline-flex">
              <Logo />
            </Link>
            <p className="mt-4 max-w-sm font-display text-xl leading-snug text-fg">
              &ldquo;Don&apos;t just learn networks. Explore how they work.&rdquo;
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg-secondary">
              A browser-based interactive laboratory for Computer Networks — combining visual
              simulations, practical code, and bilingual English and Kannada explanations.
            </p>
            <p className="mt-5 max-w-sm rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-fg-muted">
              100% frontend static application. Preferences and learning progress are stored only
              in your current browser via localStorage.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-muted">
                Laboratories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {LABORATORIES.slice(0, 5).map((lab) => (
                  <li key={lab.id}>
                    <Link
                      to={lab.to}
                      className="text-fg-secondary transition-colors hover:text-fg"
                    >
                      <span className="mr-1.5 font-mono text-xs text-fg-muted">{lab.number}</span>
                      {lab.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-muted">
                More Labs
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {LABORATORIES.slice(5).map((lab) => (
                  <li key={lab.id}>
                    <Link
                      to={lab.to}
                      className="text-fg-secondary transition-colors hover:text-fg"
                    >
                      <span className="mr-1.5 font-mono text-xs text-fg-muted">{lab.number}</span>
                      {lab.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-muted">
                Learning
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {LEARNING_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-fg-secondary transition-colors hover:text-fg"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {PLATFORM_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-fg-secondary transition-colors hover:text-fg"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-fg-muted sm:flex-row sm:items-center">
          <p>© {year} NETVERSE — Interactive Computer Networks Laboratory.</p>
          <p>English &amp; ಕನ್ನಡ · Frontend-only educational platform</p>
        </div>
      </Container>
    </footer>
  );
}
