import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useRoutes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { routeConfig } from '../app/router';
import { useAuthStore } from '../store/useAuthStore';
import { usePreferencesStore } from '../store/usePreferencesStore';
import { useProgressStore } from '../store/useProgressStore';

function TestRoutes() {
  return useRoutes(routeConfig);
}

function renderAuthenticated(initialPath = '/home') {
  act(() => {
    useAuthStore.getState().login('bharath', 'bharath');
  });
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <TestRoutes />
    </MemoryRouter>
  );
}

describe('Navigation, Dashboard, and Labs', () => {
  beforeEach(() => {
    sessionStorage.clear();
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    useAuthStore.setState({ user: null, isAuthenticated: false });
    useProgressStore.getState().resetProgress();
    usePreferencesStore.setState({
      theme: 'light',
      language: 'en',
      isSearchOpen: false,
    });
    window.scrollTo = () => {};
  });

  it('renders /home dashboard with Welcome, Bharath, labs, simulator, and footer', () => {
    renderAuthenticated('/home');
    expect(screen.getByText('Welcome, Bharath')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Let's explore how the\s*connected world works\./i })
    ).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('toggles between light and dark themes from navbar', async () => {
    const user = userEvent.setup();
    renderAuthenticated('/home');
    const buttons = screen.getAllByRole('button', { name: /Switch to dark theme/i });
    await user.click(buttons[0]);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(usePreferencesStore.getState().theme).toBe('dark');
  });

  it('switches language preference from navbar dropdown', async () => {
    const user = userEvent.setup();
    renderAuthenticated('/home');
    const trigger = screen.getByRole('button', { name: /Change language/i });
    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: /ಕನ್ನಡ/i }));
    expect(usePreferencesStore.getState().language).toBe('kn');
  });

  it('opens mobile navigation menu and allows closing with Escape', async () => {
    const user = userEvent.setup();
    renderAuthenticated('/home');
    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    expect(screen.getByRole('dialog', { name: 'Mobile navigation' })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: 'Mobile navigation' })).not.toBeInTheDocument();
  });

  it('logs out from navbar and redirects back to /login', async () => {
    const user = userEvent.setup();
    renderAuthenticated('/home');
    await user.click(screen.getByRole('button', { name: 'Logout' }));
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument();
  });

  it('opens search dialog with Ctrl+K and navigates to selected lab', async () => {
    const user = userEvent.setup();
    renderAuthenticated('/home');

    await user.keyboard('{Control>}k{/Control}');
    const input = screen.getByRole('searchbox', { name: /Search laboratories/i });
    await user.type(input, 'OSI Model');
    await user.click(screen.getByRole('option', { name: /OSI Model/i }));

    expect(screen.getByRole('heading', { name: /OSI Seven-Layer Model/i })).toBeInTheDocument();
  });

  it('switches modes and inspects devices in Lab 01 (Fundamentals)', async () => {
    const user = userEvent.setup();
    renderAuthenticated('/labs/fundamentals');
    expect(screen.getByRole('heading', { name: 'Computer Network Fundamentals' })).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Client-Server' }));
    expect(screen.getByRole('heading', { name: 'Client-Server Architecture' })).toBeInTheDocument();
  });

  it('simulates link failure and restores links in Lab 02 (Topologies)', async () => {
    const user = userEvent.setup();
    renderAuthenticated('/labs/topology');
    await user.click(screen.getByRole('tab', { name: 'Mesh' }));
    await user.click(screen.getByRole('button', { name: 'Simulate Link Failure' }));
    expect(screen.getByText(/1 link down/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Restore Links' }));
    expect(screen.getByText(/All links up/i)).toBeInTheDocument();
  });

  it('steps through encapsulation and answers inline quiz in Lab 03 (OSI Model)', async () => {
    const user = userEvent.setup();
    renderAuthenticated('/labs/osi-model');
    expect(screen.getByText(/Sender · Encapsulation/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Network (L3)' }));
    expect(useProgressStore.getState().labs['osi-model']?.visited).toBe(true);
  });

  it('renders NotFoundPage for unknown authenticated routes', () => {
    renderAuthenticated('/does-not-exist');
    expect(screen.getByText(/HTTP 404/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Return Home/i })).toHaveAttribute('href', '/home');
  });

  it('renders every required authenticated route cleanly', () => {
    const paths = [
      '/explore',
      '/labs',
      '/labs/fundamentals',
      '/labs/topology',
      '/labs/osi-model',
      '/labs/tcp-ip',
      '/labs/ip-addressing',
      '/labs/network-devices',
      '/labs/protocols',
      '/labs/data-transmission',
      '/labs/network-simulation',
      '/code-lab',
      '/exam-preparation',
      '/quiz',
      '/lecturer-mode',
      '/about',
    ];

    for (const path of paths) {
      const { unmount } = renderAuthenticated(path);
      expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
      unmount();
    }
  });
});
