import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import App from '../App.jsx';
import { SITE } from '../data/site.js';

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

test('Affiche l’accueil et conserve la langue sur une route localisée directe', async () => {
  window.history.replaceState({}, '', '/en');
  await renderAppWithoutMaintenance();

  expect(await screen.findByRole('heading', { level: 1, name: /Malian digital, built for the world/i })).toBeInTheDocument();
  expect(document.documentElement).toHaveAttribute('lang', 'en');
  expect(screen.getAllByRole('link', { name: /Services/i }).every((link) => link.getAttribute('href') === '/en/services')).toBe(true);

  fireEvent.change(screen.getByLabelText(/Choose language/i), { target: { value: 'fr' } });
  expect(await screen.findByRole('heading', { level: 1, name: /Le digital malien, pensé pour le monde/i })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/');
});

test('Charge une page localisée directe avec sa langue et ses liens', async () => {
  window.history.replaceState({}, '', '/en/services');
  await renderAppWithoutMaintenance();

  expect(await screen.findByText('Three pillars, one quality standard.')).toBeInTheDocument();
  expect(document.documentElement).toHaveAttribute('lang', 'en');
  expect(screen.getAllByRole('link', { name: /Contact/i }).every((link) => link.getAttribute('href') === '/en/contact')).toBe(true);
  expect(document.head.querySelector('link[hreflang="fr"]')).toHaveAttribute('href', 'https://nexawebmali.com/services');
  expect(document.head.querySelector('link[hreflang="bm"]')).toHaveAttribute('href', 'https://nexawebmali.com/bm/services');
  expect(document.head.querySelector('link[hreflang="zh-Hans"]')).toHaveAttribute('href', 'https://nexawebmali.com/zh/services');
  expect(document.head.querySelector('link[hreflang="x-default"]')).toHaveAttribute('href', 'https://nexawebmali.com/services');
  expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://nexawebmali.com/en/services');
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

test('Utilise un numéro WhatsApp valide dans les liens', () => {
  expect(SITE.whatsapp).toMatch(/^[0-9]{8,15}$/);
});