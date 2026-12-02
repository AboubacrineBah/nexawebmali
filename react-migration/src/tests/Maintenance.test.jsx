import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import App from '../App.jsx';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

test('Affiche la maintenance React lorsque maintenance.json est active', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: true,
    json: vi.fn().mockResolvedValue({ enabled: true }),
  }));

  render(<App />);

  expect(await screen.findByRole('heading', { name: /Site en maintenance/i })).toBeInTheDocument();
});

test('Affiche le site normal lorsque maintenance.json est inactive', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: true,
    json: vi.fn().mockResolvedValue({ enabled: false }),
  }));

  render(<App />);

  expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
});
