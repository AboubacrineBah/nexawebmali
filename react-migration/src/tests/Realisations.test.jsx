import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '../i18n.js';
import Realisations from '../pages/Realisations.jsx';

test('Realisations se rend et filtre', () => {
  render(<MemoryRouter><Realisations lang="fr" /></MemoryRouter>);
  expect(screen.getByText(/Nos réalisations/i)).toBeInTheDocument();
  const btn = screen.getByRole('button', { name: /e-commerce/i });
  fireEvent.click(btn);
  expect(screen.getByText(/Boutique d’artisanat/i)).toBeInTheDocument();
});

test('Aperçu accessible : place le focus, le piège et le restaure à la fermeture', () => {
  render(<MemoryRouter><Realisations lang="fr" /></MemoryRouter>);
  const previewButton = screen.getAllByRole('button', { name: /Aperçu/i })[0];
  previewButton.focus();
  fireEvent.click(previewButton);

  const dialog = screen.getByRole('dialog', { name: /NexaWeb MALI \(WordPress\)/i });
  expect(dialog).toHaveAttribute('aria-modal', 'true');
  expect(document.activeElement).toHaveAttribute('aria-label', 'Fermer');

  fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
  expect(document.activeElement).toHaveTextContent('Fermer');

  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('dialog', { name: /NexaWeb MALI \(WordPress\)/i })).not.toBeInTheDocument();
  expect(document.activeElement).toBe(previewButton);
});