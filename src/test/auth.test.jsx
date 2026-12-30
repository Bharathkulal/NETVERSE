import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useRoutes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { routeConfig } from '../app/router';
import { useAuthStore } from '../store/useAuthStore';
import { usePreferencesStore } from '../store/usePreferencesStore';

function TestRoutes() {
  return useRoutes(routeConfig);
}

function renderAt(initialPath = '/') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <TestRoutes />
    </MemoryRouter>
  );
}

describe('Authentication and route guards', () => {
  beforeEach(() => {
    sessionStorage.clear();
    localStorage.clear();
    useAuthStore.setState({ user: null, isAuthenticated: false });
    usePreferencesStore.setState({ theme: 'light', language: 'en', isSearchOpen: false });
  });

  it('validates empty and invalid credentials in useAuthStore', () => {
    expect(useAuthStore.getState().login('', '').ok).toBe(false);
    expect(useAuthStore.getState().login('bharath', '').ok).toBe(false);
    expect(useAuthStore.getState().login('wrong', 'wrong').ok).toBe(false);
    expect(useAuthStore.getState().isAuthenticated).toBe(false);

    const ok = useAuthStore.getState().login('bharath', 'bharath');
    expect(ok.ok).toBe(true);
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
    expect(useAuthStore.getState().user.displayName).toBe('Bharath');

    useAuthStore.getState().logout();
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(useAuthStore.getState().user).toBeNull();
  });

  it('redirects unauthenticated visitors from /home and /labs/* to /login', () => {
    const { unmount } = renderAt('/home');
    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument();
    unmount();

    renderAt('/labs/osi-model');
    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument();
  });

  it('redirects authenticated users from /login to /home', () => {
    act(() => {
      useAuthStore.getState().login('bharath', 'bharath');
    });
    renderAt('/login');
    expect(screen.getByText('Welcome, Bharath')).toBeInTheDocument();
  });

  it('shows validation errors and toggles password visibility on LoginPage', async () => {
    const user = userEvent.setup();
    renderAt('/login');

    await user.click(screen.getByRole('button', { name: 'Sign In' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/enter your username and password/i);

    const passInput = screen.getByLabelText('Password');
    expect(passInput).toHaveAttribute('type', 'password');
    await user.click(screen.getByRole('button', { name: 'Show password' }));
    expect(passInput).toHaveAttribute('type', 'text');
  });

  it('signs in with demo credentials and redirects to /home', async () => {
    const user = userEvent.setup();
    renderAt('/login');

    await user.click(screen.getByRole('button', { name: 'Auto-fill' }));
    await user.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(
      await screen.findByText(/Welcome, Bharath/i, {}, { timeout: 2500 })
    ).toBeInTheDocument();
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
  });
});
