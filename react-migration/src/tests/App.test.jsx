import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import App from '../App.jsx';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  window.history.replaceState({}, '', '/');
});

const renderAppWithoutMaintenance = async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: true,
    json: vi.fn().mockResolvedValue({ enabled: false }),
  }));
  render(<App />);
};

test('App se rend sans erreur', async () => {
  await renderAppWithoutMaintenance();
  expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
});

test('Affiche la page services sur sa route normale', async () => {
  window.history.replaceState({}, '', '/services');
  await renderAppWithoutMaintenance();
  expect(await screen.findByRole('heading', { level: 1, name: /Services/i })).toBeInTheDocument();
});

test('Affiche la page 404 sur une route inconnue', async () => {
  window.history.replaceState({}, '', '/route-inconnue');
  await renderAppWithoutMaintenance();
  expect(await screen.findByRole('heading', { level: 1, name: '404' })).toBeInTheDocument();
});

test('Affiche les mentions légales sur leur route', async () => {
  window.history.replaceState({}, '', '/mentions-legales');
  await renderAppWithoutMaintenance();
  expect(await screen.findByRole('heading', { level: 1, name: /Mentions légales/i })).toBeInTheDocument();
  expect(await screen.findByText(/Hébergement : Netlify/i)).toBeInTheDocument();
});