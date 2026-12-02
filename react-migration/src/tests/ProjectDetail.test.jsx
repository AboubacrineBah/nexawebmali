import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import '../i18n.js';
import ProjectDetail from '../pages/ProjectDetail.jsx';

test('Affiche une étude de cas pour un projet valide', async () => {
  render(
    <MemoryRouter initialEntries={['/realisations/nexaweb-mali-wordpress']}>
      <Routes>
        <Route path="/realisations/:slug" element={<ProjectDetail />} />
      </Routes>
    </MemoryRouter>
  );

  expect(await screen.findByRole('heading', { level: 1, name: /NexaWeb MALI \(WordPress\)/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Étude de cas/i })).toBeInTheDocument();
});
