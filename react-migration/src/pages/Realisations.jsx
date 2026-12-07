import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { PROJECTS, localizeProject } from '../data/projects.js';
import { SITE } from '../data/site.js';

const BASE = import.meta.env.BASE_URL;
const CATS = ['all', 'wordpress', 'vitrine', 'ecommerce', 'react', 'gestion'];
const PER_PAGE = 6;

const IMG_MAP = {
  'nexaweb-mali-wordpress': 'assets/images/nexaweb-mali-wordpress/NexaWeb Mali.webp',
  'nexaweb-mali-bootstrap': "assets/images/nexaweb-mali-bootstrap/Page d'acceuil section hero.webp",
  'afrique-artisanat': 'assets/images/afrique-artisanat/public/accueil.webp',
  'association-jigi': 'assets/images/jigi-dons/desktop/1 · Tableau de bord (desktop)@1x.webp',
  'nexastock': 'assets/images/nexastock/dashboard.webp',
  'nexagestion': 'assets/images/nexagestion/tableau-de-bord.webp',
};

export default function Realisations({ lang = 'fr' }) {
  const { t, i18n } = useTranslation();
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [preview, setPreview] = useState(null);
  const dialogRef = useRef(null);
  const closePreviewButtonRef = useRef(null);
  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const list = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);
  const prefix = lang === 'fr' ? '' : `/${lang}`;

  useEffect(() => {
    if (!preview) return undefined;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const dialog = dialogRef.current;
    const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    document.body.style.overflow = 'hidden';
    closePreviewButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setPreview(null);
        return;
      }

      if (event.key !== 'Tab' || !dialog) return;
      const focusable = [...dialog.querySelectorAll(focusableSelector)];
      if (!focusable.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [preview]);

  return (
    <Layout lang={lang}>
      <section className="nx-dark nx-hero py-5">
        <div className="container py-lg-5">
          <h1>{t('app.realisations.title')}</h1>
          <p className="lead nx-muted">{t('app.realisations.subtitle')}</p>
        </div>
      </section>
      <section className="py-5 nx-alt">
        <div className="container">
          <ul className="list-group nx-muted mb-4">
            <li className="list-group-item"><span className="badge text-bg-primary mb-2">{t('app.realisations.demoBadge')}</span> {t('app.realisations.demoExplanation')}</li>
            <li className="list-group-item"><span className="badge text-bg-warning mb-2">{t('app.realisations.productionBadge')}</span> {t('app.realisations.productionExplanation')}</li>
          </ul>
          <div className="mb-3">
            {CATS.map((c) => (
              <button key={c} type="button" className={`btn btn-sm me-2 mb-2 ${filter === c ? 'btn-nx' : 'btn-outline-nx'}`} onClick={() => { setFilter(c); setPage(1); }} aria-pressed={filter === c}>
                {t(`app.realisations.filters.${c}`)}
              </button>
            ))}
          </div>
          <div className="row g-4">
            {list.map((sourceProject) => {
              const p = localizeProject(sourceProject, i18n);
              const img = p.image || IMG_MAP[p.slug];
              return (
                <div className="col-md-6 col-lg-4" key={p.slug} data-cat={p.category}>
                  <article className="nx-card h-100 overflow-hidden">
                    {img && (
                      <div className="ratio" style={{ '--bs-aspect-ratio': '62.5%' }}>
                        <img className="w-100 h-100 object-fit-cover" src={`${BASE}${encodeURI(img)}`} alt={p.title} loading="lazy" decoding="async" />
                      </div>
                    )}
                    <div className="p-4">
                      <span className={`badge ${p.badge === 'demo' ? 'text-bg-primary' : 'text-bg-warning'} mb-2`}>
                        {t(p.badge === 'demo' ? 'app.realisations.demoBadge' : 'app.realisations.productionBadge')}
                      </span>
                      <h3 className="h5">{p.title}</h3>
                      <p>{p.desc}</p>
                      <p>{p.tags.map((t) => <span key={t} className="badge text-bg-light border me-1">{t}</span>)}</p>
                      <Link to={`${prefix}/realisations/${p.slug}`} className="btn btn-sm btn-outline-nx">{t('app.realisations.caseStudy')}</Link>
                      <button type="button" className="btn btn-sm btn-outline-nx ms-2" onClick={() => setPreview(p)}>{t('app.realisations.preview')}</button>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
          {totalPages > 1 && (
            <nav className="mt-4" aria-label={t('app.realisations.pagination')}>
              <ul className="pagination">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button type="button" className="page-link btn-outline-nx" disabled={currentPage === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>{t('app.realisations.previous')}</button>
                </li>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <li key={n} className={`page-item ${n === currentPage ? 'active' : ''}`}>
                    <button type="button" className={`page-link ${n === currentPage ? 'btn-nx' : 'btn-outline-nx'}`} onClick={() => setPage(n)} aria-current={n === currentPage ? 'page' : undefined}>{n}</button>
                  </li>
                ))}
                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                  <button type="button" className="page-link btn-outline-nx" disabled={currentPage === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>{t('app.realisations.next')}</button>
                </li>
              </ul>
            </nav>
          )}
          {preview && (
            <div className="modal d-block" role="presentation" onClick={() => setPreview(null)}>
              <div
                ref={dialogRef}
                className="modal-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-preview-title"
                aria-describedby="project-preview-description"
                tabIndex="-1"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title" id="project-preview-title">{preview.title}</h5>
                    <button ref={closePreviewButtonRef} type="button" className="btn-close" onClick={() => setPreview(null)} aria-label={t('app.realisations.closePreview')}></button>
                  </div>
                  <div className="modal-body">
                    {IMG_MAP[preview.slug] && (
                      <div className="ratio mb-3" style={{ '--bs-aspect-ratio': '62.5%' }}>
                        <img className="w-100 h-100 object-fit-cover rounded" src={`${BASE}${IMG_MAP[preview.slug]}`} alt={preview.title} loading="lazy" decoding="async" />
                      </div>
                    )}
                    <p id="project-preview-description">{preview.desc}</p>
                    <div>
                      <strong>{t('app.realisations.technologies')}</strong>{' '}
                      {preview.tags.map((t) => (
                        <span key={t} className="badge text-bg-light border me-1">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-nx" onClick={() => setPreview(null)}>{t('app.realisations.closePreview')}</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      <section className="py-5 nx-alt">
        <div className="container">
          <div className="nx-card p-4 p-lg-5">
            <div className="row g-4 align-items-center">
              <div className="col-lg-7">
                <h2>{t('app.realisations.contactTitle')}</h2>
                <p className="nx-muted">{t('app.realisations.contactText')}</p>
                <div className="d-flex flex-wrap gap-3 mt-3">
                  <Link to={`${prefix}/contact`} className="btn btn-nx btn-lg">{t('app.realisations.quote')}</Link>
                  <a className="btn btn-outline-nx btn-lg" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    <i className="bi bi-whatsapp me-2"></i>{t('app.realisations.whatsapp')}
                  </a>
                </div>
              </div>
              <div className="col-lg-5">
                <ul className="list-unstyled mb-0">
                  <li className="mb-2"><i className="bi bi-envelope me-2"></i><a href="mailto:aboubacrinebah@nexawebmali.com">aboubacrinebah@nexawebmali.com</a></li>
                  <li className="mb-2"><i className="bi bi-telephone me-2"></i><a href="tel:+22382890992">+223 82 89 09 92</a></li>
                  <li className="mb-2"><i className="bi bi-geo-alt me-2"></i>Bamako, Mali</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}