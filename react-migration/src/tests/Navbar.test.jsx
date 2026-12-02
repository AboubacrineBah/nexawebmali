import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '../i18n.js';
import Navbar from '../components/Navbar.jsx';

test('Navbar se rend avec les liens', () => {
  render(<MemoryRouter><Navbar lang="fr" /></MemoryRouter>);
  expect(screen.getByText(/Services/i)).toBeInTheDocument();
  expect(screen.getByText(/Réalisations/i)).toBeInTheDocument();
  expect(screen.getByText(/Contact/i)).toBeInTheDocument();
});

test('Navbar ouvre et ferme le menu mobile avec son bouton', () => {
  render(<MemoryRouter><Navbar lang="fr" /></MemoryRouter>);
  const toggle = screen.getByRole('button', { name: /Ouvrir le menu/i });
  const menu = document.getElementById('nav');

  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(menu).not.toHaveClass('show');

  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(menu).toHaveClass('show');

  fireEvent.click(screen.getByRole('link', { name: /Services/i }));
  expect(menu).not.toHaveClass('show');
});