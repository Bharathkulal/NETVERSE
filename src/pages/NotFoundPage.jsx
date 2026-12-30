import { ArrowLeft, Search } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { usePreferencesStore } from '../store/usePreferencesStore';

export function NotFoundPage() {
  const openSearch = usePreferencesStore((state) => state.openSearch);

  return (
    <Container size="narrow" className="py-24 text-center sm:py-32">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent-strong">
        HTTP 404 · Route Not Found
      </p>
      <h1 className="mt-4 font-display text-4xl leading-tight text-fg sm:text-5xl">
        This packet could not find its destination.
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-fg-secondary">
        The address you requested does not match an active NETVERSE route. Return to the homepage
        or search the local route index.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button to="/home">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return Home
        </Button>
        <Button variant="secondary" onClick={openSearch}>
          <Search className="h-4 w-4" aria-hidden="true" />
          Search Routes
        </Button>
      </div>
    </Container>
  );
}
