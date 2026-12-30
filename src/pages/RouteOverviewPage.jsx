import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { BilingualText } from '../components/ui/BilingualText';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Surface } from '../components/ui/Surface';

/**
 * Shared route shell for pages scheduled for upcoming development phases.
 * Displays real route metadata and clear navigation without fake functionality.
 */
export function RouteOverviewPage({
  eyebrow,
  title,
  titleKn,
  description,
  plannedPhase,
  breadcrumbs = [],
  highlights = [],
}) {
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Breadcrumbs items={breadcrumbs} className="mb-8" />

      <div className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2.5">
          {eyebrow && (
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
              {eyebrow}
            </span>
          )}
          {plannedPhase && <Badge tone="accent">Scheduled for {plannedPhase}</Badge>}
        </div>

        <h1 className="mt-4 font-display text-4xl leading-[1.1] tracking-[-0.02em] text-fg sm:text-5xl">
          <BilingualText en={title} kn={titleKn} />
        </h1>

        <p className="mt-5 text-base leading-relaxed text-fg-secondary sm:text-lg">
          {description}
        </p>
      </div>

      {highlights.length > 0 && (
        <Surface subtle className="mt-10 p-6 sm:p-8 max-w-3xl">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-fg-muted">
            Planned Module Scope
          </h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-fg-secondary">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Surface>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Button to="/home" variant="secondary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Button>
        <Button to="/labs">
          All Laboratories
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </Container>
  );
}
