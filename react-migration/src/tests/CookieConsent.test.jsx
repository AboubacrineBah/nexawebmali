import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, vi } from 'vitest';
import '../i18n.js';
import CookieConsent from '../components/CookieConsent.jsx';

beforeEach(() => {
  window.localStorage.clear();
  document.querySelectorAll('script[data-nexa-analytics]').forEach((script) => script.remove());
  delete window.gtag;
  delete window.dataLayer;
});

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
});

test('affiche le consentement et charge Analytics après acceptation', () => {
  render(
    <MemoryRouter>
      <CookieConsent lang="fr" />
    </MemoryRouter>
  );

  expect(screen.getByRole('dialog', { name: /Vos choix concernant les cookies/i })).toBeInTheDocument();
  expect(document.querySelector('script[data-nexa-analytics]')).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Tout accepter/i }));

  expect(window.localStorage.getItem('nexawebmali_analytics_consent')).toBe('accepted');
  expect(document.querySelector('script[data-nexa-analytics="G-WE2M39637C"]')).toBeInTheDocument();
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('refuse Analytics et mémorise le choix', () => {
  render(
    <MemoryRouter>
      <CookieConsent lang="fr" />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole('button', { name: /Tout refuser/i }));

  expect(window.localStorage.getItem('nexawebmali_analytics_consent')).toBe('refused');
  expect(document.querySelector('script[data-nexa-analytics]')).not.toBeInTheDocument();
});

test('peut rouvrir les préférences depuis un événement partagé', () => {
  window.localStorage.setItem('nexawebmali_analytics_consent', 'refused');

  render(
    <MemoryRouter>
      <CookieConsent lang="fr" />
    </MemoryRouter>
  );

  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  act(() => {
    window.dispatchEvent(new Event('nexa:open-cookie-preferences'));
  });
  expect(screen.getByRole('dialog', { name: /Vos choix concernant les cookies/i })).toBeInTheDocument();
});
