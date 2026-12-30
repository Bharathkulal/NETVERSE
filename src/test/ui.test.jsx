import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { BilingualText } from '../components/ui/BilingualText';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Logo } from '../components/ui/Logo';
import { usePreferencesStore } from '../store/usePreferencesStore';

describe('UI primitives', () => {
  beforeEach(() => {
    usePreferencesStore.setState({ language: 'en' });
  });

  it('renders Button as link when "to" prop is supplied', () => {
    render(
      <MemoryRouter>
        <Button to="/labs">Explore Labs</Button>
      </MemoryRouter>
    );
    const link = screen.getByRole('link', { name: 'Explore Labs' });
    expect(link).toHaveAttribute('href', '/labs');
  });

  it('renders Logo wordmark by default', () => {
    render(<Logo />);
    expect(screen.getByText('NETVERSE')).toBeInTheDocument();
  });

  it('renders Breadcrumbs with aria-current on the active item', () => {
    render(
      <MemoryRouter>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Labs', to: '/labs' },
            { label: 'OSI Model' },
          ]}
        />
      </MemoryRouter>
    );
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByText('OSI Model')).toHaveAttribute('aria-current', 'page');
  });

  it('renders BilingualText across en, kn, and both modes with English fallback', () => {
    const { rerender } = render(
      <BilingualText en="Router" kn="ರೂಟರ್" />
    );
    expect(screen.getByText('Router')).toBeInTheDocument();
    expect(screen.queryByText('ರೂಟರ್')).not.toBeInTheDocument();

    act(() => {
      usePreferencesStore.setState({ language: 'kn' });
    });
    rerender(<BilingualText en="Router" kn="ರೂಟರ್" />);
    expect(screen.getByText('ರೂಟರ್')).toBeInTheDocument();

    act(() => {
      usePreferencesStore.setState({ language: 'both' });
    });
    rerender(<BilingualText en="Router" kn="ರೂಟರ್" />);
    expect(screen.getByText('Router')).toBeInTheDocument();
    expect(screen.getByText('ರೂಟರ್')).toBeInTheDocument();

    act(() => {
      usePreferencesStore.setState({ language: 'kn' });
    });
    rerender(<BilingualText en="Untranslated term" showFallbackNotice />);
    expect(screen.getByText('Untranslated term')).toBeInTheDocument();
    expect(screen.getByText('(Kannada translation pending)')).toBeInTheDocument();
  });
});
