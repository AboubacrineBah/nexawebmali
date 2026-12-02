import { BrowserRouter, Routes, Route, useParams, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect, useState } from 'react';
import Layout from './components/Layout.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const Realisations = lazy(() => import('./pages/Realisations.jsx'));
const APropos = lazy(() => import('./pages/APropos.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
const Legal = lazy(() => import('./pages/Legal.jsx'));
const Maintenance = lazy(() => import('./pages/Maintenance.jsx'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail.jsx'));

const LANGS = ['fr', 'en', 'bm', 'zh', 'ru'];

function Page() {
  const { lang, '*': splat } = useParams();
  const l = lang && LANGS.includes(lang) ? lang : 'fr';
  const path = splat || '';
  if (path === 'services') return <Services lang={l} />;
  if (path.startsWith('realisations/')) return <ProjectDetail lang={l} />;
  if (path === 'realisations') return <Realisations lang={l} />;
  if (path === 'contact') return <Contact lang={l} />;
  if (path === 'a-propos') return <APropos lang={l} />;
  if (path === 'mentions-legales') return <Legal lang={l} type="mentions" />;
  if (path === 'confidentialite') return <Legal lang={l} type="confidentialite" />;
  if (path === 'maintenance') return <Maintenance />;
  return <NotFound lang={l} />;
}

function PageMetadata() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    const metadata = {
      '/': ['NexaWeb Mali — Développeur web à Bamako | WordPress, React, PHP', 'NexaWeb Mali conçoit des sites WordPress, boutiques e-commerce et applications web sur mesure à Bamako.'],
      '/services': ['Services web WordPress, React et PHP | NexaWeb Mali', 'Découvrez nos offres de sites vitrines, applications web sur mesure et maintenance web à Bamako.'],
      '/realisations': ['Réalisations web | NexaWeb Mali', 'Découvrez les projets web, applications et solutions digitales réalisés ou démontrés par NexaWeb Mali.'],
      '/a-propos': ['À propos de NexaWeb Mali | Studio web à Bamako', 'Découvrez NexaWeb Mali, son fondateur, sa vision et ses engagements pour le développement web au Mali.'],
      '/contact': ['Demander un devis web | NexaWeb Mali', 'Présentez votre projet à NexaWeb Mali et obtenez un devis pour votre site ou application.'],
      '/mentions-legales': ['Mentions légales | NexaWeb Mali', 'Informations légales concernant NexaWeb Mali.'],
      '/confidentialite': ['Politique de confidentialité | NexaWeb Mali', 'Informations sur les données collectées et utilisées par NexaWeb Mali.'],
    };
    const [title, description] = metadata[path] || [
      'Page | NexaWeb Mali',
      'NexaWeb Mali conçoit des solutions web modernes à Bamako.',
    ];

    document.title = title;
    document.documentElement.lang = 'fr';

    const setMeta = (selector, attribute, value) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute === 'name' ? 'name' : 'property', attribute);
        document.head.appendChild(element);
      }
      element.setAttribute('content', value);
    };

    setMeta('meta[name="description"]', 'name', description);
    setMeta('meta[property="og:title"]', 'property', title);
    setMeta('meta[property="og:description"]', 'property', description);
    setMeta('meta[property="og:url"]', 'property', `https://nexawebmali.com${path}`);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `https://nexawebmali.com${path}`);
  }, [location.pathname]);

  return null;
}

function AppContent() {
  const [maintenanceEnabled, setMaintenanceEnabled] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const loadMaintenanceConfig = async () => {
      try {
        if (!globalThis.fetch) {
          if (!cancelled) setMaintenanceEnabled(false);
          return;
        }
        const response = await fetch(`${import.meta.env.BASE_URL}maintenance.json`, { cache: 'no-store' });
        if (!response.ok) {
          if (!cancelled) setMaintenanceEnabled(false);
          return;
        }
        const config = await response.json();
        if (!cancelled) setMaintenanceEnabled(config?.enabled === true);
      } catch {
        if (!cancelled) setMaintenanceEnabled(false);
      }
    };

    loadMaintenanceConfig();
    return () => {
      cancelled = true;
    };
  }, []);

  if (maintenanceEnabled === null) {
    return <div className="container py-5" role="status">Chargement…</div>;
  }

  if (maintenanceEnabled) {
    return (
      <Suspense fallback={<div className="container py-5" role="status">Chargement…</div>}>
        <Maintenance />
      </Suspense>
    );
  }

  return (
    <>
      <PageMetadata />
      <Suspense fallback={<div className="container py-5">Chargement…</div>}>
        <Routes>
          <Route path="/" element={<Home lang="fr" />} />
          <Route path="/a-propos" element={<APropos lang="fr" />} />
          <Route path="/mentions-legales" element={<Legal lang="fr" type="mentions" />} />
          <Route path="/confidentialite" element={<Legal lang="fr" type="confidentialite" />} />
          <Route path="/services" element={<Services lang="fr" />} />
          <Route path="/realisations" element={<Realisations lang="fr" />} />
          <Route path="/contact" element={<Contact lang="fr" />} />
          <Route path="/realisations/:slug" element={<ProjectDetail lang="fr" />} />
          <Route path="/:lang/realisations/:slug" element={<ProjectDetail />} />
          <Route path="/:lang/*" element={<Page />} />
          <Route path="*" element={<NotFound lang="fr" />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}