import { BrowserRouter, Routes, Route, useParams, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect, useState } from 'react';
import i18n from './i18n.js';
import Layout from './components/Layout.jsx';
import { PROJECTS, localizeProject } from './data/projects.js';
import { useTranslation } from 'react-i18next';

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
  if (!lang || !LANGS.includes(lang)) return <NotFound lang="fr" />;
  if (!path) return <Home lang={l} />;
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
  const { t, i18n: activeI18n } = useTranslation();

  useEffect(() => {
    const path = location.pathname;
    const frPrefix = path.match(/^\/fr(?=\/|$)/);
    const canonicalPath = frPrefix
      ? (path.replace(/^\/fr(?=\/|$)/, '') || '/')
      : path;
    const localizedPath = path.replace(/^\/(fr|en|bm|zh|ru)(?=\/|$)/, '') || '/';
    const pageKeys = {
      '/': 'home',
      '/services': 'services',
      '/realisations': 'realisations',
      '/a-propos': 'about',
      '/contact': 'contact',
      '/mentions-legales': 'legal',
      '/confidentialite': 'privacy',
    };
    const projectSlug = localizedPath.match(/^\/realisations\/([^/]+)$/)?.[1];
    const project = PROJECTS.find((item) => item.slug === projectSlug);
    const localizedProject = project ? localizeProject(project, activeI18n) : null;
    const pageKey = pageKeys[localizedPath];
    const title = localizedProject
      ? t('app.meta.projectTitle', { title: localizedProject.title })
      : t(pageKey ? `app.meta.pages.${pageKey}.title` : 'app.meta.defaultTitle');
    const description = localizedProject
      ? localizedProject.desc
      : t(pageKey ? `app.meta.pages.${pageKey}.description` : 'app.meta.defaultDescription');

    document.title = title;
    const langMatch = path.match(/^\/(fr|en|bm|zh|ru)(?:\/|$)/);
    document.documentElement.lang = langMatch ? langMatch[1] : 'fr';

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
    setMeta('meta[property="og:url"]', 'property', `https://nexawebmali.com${canonicalPath}`);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `https://nexawebmali.com${canonicalPath}`);

    const hreflangLinks = document.head.querySelectorAll('link[data-nexa-hreflang]');
    hreflangLinks.forEach((link) => link.remove());

    const localeAlternates = [
      { language: 'fr', prefix: '' },
      { language: 'en', prefix: '/en' },
      { language: 'bm', prefix: '/bm' },
      { language: 'zh-Hans', prefix: '/zh' },
      { language: 'ru', prefix: '/ru' },
    ];

    localeAlternates.forEach(({ language, prefix }) => {
      const alternate = document.createElement('link');
      alternate.rel = 'alternate';
      alternate.hreflang = language;
      alternate.dataset.nexaHreflang = 'true';
      alternate.href = `https://nexawebmali.com${prefix}${localizedPath === '/' ? '/' : localizedPath}`;
      document.head.appendChild(alternate);
    });

    const defaultAlternate = document.createElement('link');
    defaultAlternate.rel = 'alternate';
    defaultAlternate.hreflang = 'x-default';
    defaultAlternate.dataset.nexaHreflang = 'true';
    defaultAlternate.href = `https://nexawebmali.com${localizedPath === '/' ? '/' : localizedPath}`;
    document.head.appendChild(defaultAlternate);
  }, [activeI18n, location.pathname, t]);

  return null;
}

function LoadingFallback() {
  const { t } = useTranslation();
  return <div className="container py-5" role="status">{t('app.common.loading')}</div>;
}

function AppContent() {
  const [maintenanceEnabled, setMaintenanceEnabled] = useState(null);
  const location = useLocation();
  const langMatch = location.pathname.match(/^\/(fr|en|bm|zh|ru)(?:\/|$)/);
  const lang = langMatch ? langMatch[1] : 'fr';

  useEffect(() => {
    i18n.changeLanguage(lang);
  }, [lang]);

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
    return <LoadingFallback />;
  }

  if (maintenanceEnabled) {
    return (
      <Suspense fallback={<LoadingFallback />}>
        <Maintenance />
      </Suspense>
    );
  }

  return (
    <>
      <PageMetadata />
      <Suspense fallback={<LoadingFallback />}>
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
          <Route path="/:lang" element={<Page />} />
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