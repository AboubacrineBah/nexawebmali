import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, vi } from 'vitest';
import '../i18n.js';
import Contact from '../pages/Contact.jsx';

const wrap = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>);

const fillValidContactForm = () => {
  fireEvent.change(screen.getByLabelText(/Type de projet/i), { target: { value: 'site' } });
  fireEvent.click(screen.getByText(/Suivant/i));
  fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: 'Mon projet' } });
  fireEvent.click(screen.getByText(/Suivant/i));
  fireEvent.change(screen.getByLabelText(/^Nom$/i), { target: { value: 'Jean' } });
  fireEvent.change(screen.getByLabelText(/E-mail/i), { target: { value: 'jean@test.com' } });
  fireEvent.click(screen.getByText(/Envoyer la demande/i));
};

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200 }));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test('Contact: rend le formulaire', () => {
  wrap(<Contact />);
  expect(screen.getByText(/Étape 1 sur 3/i)).toBeInTheDocument();
});

test('Contact: envoie les champs à Netlify Forms et confirme la demande', async () => {
  wrap(<Contact />);
  fillValidContactForm();

  expect(await screen.findByText(/Votre demande a bien été transmise/i)).toBeInTheDocument();
  expect(fetch).toHaveBeenCalledTimes(1);
  const [url, options] = fetch.mock.calls[0];
  const submission = new URLSearchParams(options.body);
  expect(url).toBe('/');
  expect(options.method).toBe('POST');
  expect(options.headers['Content-Type']).toBe('application/x-www-form-urlencoded');
  expect(submission.get('form-name')).toBe('contact');
  expect(submission.get('nom')).toBe('Jean');
  expect(submission.get('email')).toBe('jean@test.com');
  expect(submission.get('message')).toBe('Mon projet');

  const link = screen.getByText(/Écrire sur WhatsApp/i).closest('a');
  expect(link.getAttribute('href')).toContain('wa.me');
  expect(link.getAttribute('href')).toContain(encodeURIComponent('Jean'));
  expect(link.getAttribute('rel')).toBe('noopener noreferrer');
});

test('Contact: honeypot bloque la soumission', () => {
  wrap(<Contact />);
  fireEvent.change(screen.getByLabelText(/Type de projet/i), { target: { value: 'site' } });
  fireEvent.click(screen.getByText(/Suivant/i));
  fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: 'x' } });
  fireEvent.click(screen.getByText(/Suivant/i));
  fireEvent.change(screen.getByLabelText(/^Nom$/i), { target: { value: 'Bot' } });
  fireEvent.change(screen.getByLabelText(/E-mail/i), { target: { value: 'b@b.com' } });
  const hp = document.querySelector('input[name="website"]');
  fireEvent.change(hp, { target: { value: 'spam' } });
  fireEvent.click(screen.getByText(/Envoyer la demande/i));
  expect(screen.queryByText(/Écrire sur WhatsApp/i)).not.toBeInTheDocument();
  expect(fetch).not.toHaveBeenCalled();
});

test('Contact: refuse une adresse e-mail invalide', () => {
  wrap(<Contact />);
  fireEvent.change(screen.getByLabelText(/Type de projet/i), { target: { value: 'site' } });
  fireEvent.click(screen.getByText(/Suivant/i));
  fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: 'Mon projet' } });
  fireEvent.click(screen.getByText(/Suivant/i));
  fireEvent.change(screen.getByLabelText(/^Nom$/i), { target: { value: 'Jean' } });
  fireEvent.change(screen.getByLabelText(/E-mail/i), { target: { value: 'jean@invalide' } });
  fireEvent.click(screen.getByText(/Envoyer la demande/i));

  expect(screen.getByText(/Adresse e-mail invalide/i)).toBeInTheDocument();
  expect(screen.queryByText(/Écrire sur WhatsApp/i)).not.toBeInTheDocument();
  expect(fetch).not.toHaveBeenCalled();
});

test('Contact: affiche une erreur et permet de réessayer si Netlify échoue', async () => {
  fetch.mockResolvedValueOnce({ ok: false, status: 500 });
  wrap(<Contact />);
  fillValidContactForm();

  expect(await screen.findByRole('alert')).toHaveTextContent(/L’envoi a échoué/i);
  expect(screen.getByText(/Envoyer la demande/i)).toBeEnabled();
  expect(screen.queryByText(/Votre demande a bien été transmise/i)).not.toBeInTheDocument();
});
