import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Layout from '../components/Layout.jsx';
import { PROJECTS, localizeProject } from '../data/projects.js';

const BASE = import.meta.env.BASE_URL;

export default function ProjectDetail({ lang }) {
  const params = useParams();
  const { t, i18n } = useTranslation();
  const l = lang || (params.lang && ['fr','en','bm','zh','ru'].includes(params.lang) ? params.lang : 'fr');
  const prefix = l === 'fr' ? '' : `/${l}`;
  const slug = params.slug;
  const project = PROJECTS.find((p) => p.slug === slug);
  const localizedProject = project ? localizeProject(project, i18n) : null;
  const [slide, setSlide] = useState(0);
  if (!project) return <Navigate to={prefix ? `${prefix}/` : '/'} replace />;
  const gallery = localizedProject.gallery || [];
  return (
    <Layout lang={l}>
      <section className="nx-dark nx-hero py-5">
        <div className="container py-lg-5">
          <h1>{localizedProject.title}</h1>
          <p className="lead nx-muted">{localizedProject.desc}</p>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-7">
              {localizedProject.image && (
                <div className="ratio mb-4" style={{ '--bs-aspect-ratio': '62.5%' }}>
                  <img className="w-100 h-100 object-fit-cover rounded" src={`${BASE}${encodeURI(localizedProject.image)}`} alt={localizedProject.title} loading="lazy" decoding="async" />
                </div>
              )}
              <h2>{t('app.projectDetail.caseStudy')}</h2>
              <p>{localizedProject.longDesc}</p>
              {localizedProject.details && localizedProject.details.map((d) => (
                <div key={d.title} className="mt-4">
                  <h3 className="h4">{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              ))}
              {gallery.length > 0 && (
                <div className="mt-4">
                  <h3 className="h4">{t('app.projectDetail.gallery')}</h3>
                  <div id="gal" className="carousel slide" data-bs-interval="false" role="region" aria-label={t('app.projectDetail.gallery')}>
                    <div className="carousel-inner">
                      {gallery.map((img, i) => (
                        <div key={i} className={`carousel-item ${i === slide ? 'active' : ''}`}>
                          <div className="ratio nx-shot rounded-4" style={{ '--bs-aspect-ratio': '62.5%' }}>
                            <img className="w-100 h-100 object-fit-contain" src={`${BASE}${encodeURI(img)}`} alt={`${localizedProject.title} ${i + 1}`} loading="lazy" decoding="async" />
                          </div>
                        </div>
                      ))}
                    </div>
                    {gallery.length > 1 && (
                      <>
                        <button className="carousel-control-prev" type="button" aria-label={t('app.projectDetail.previous')} onClick={() => setSlide((s) => (s - 1 + gallery.length) % gallery.length)}>
                          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                          <span className="visually-hidden">{t('app.projectDetail.previous')}</span>
                        </button>
                        <button className="carousel-control-next" type="button" aria-label={t('app.projectDetail.next')} onClick={() => setSlide((s) => (s + 1) % gallery.length)}>
                          <span className="carousel-control-next-icon" aria-hidden="true"></span>
                          <span className="visually-hidden">{t('app.projectDetail.next')}</span>
                        </button>
                      </>
                    )}
                  </div>
                  <div className="d-flex justify-content-center gap-2 mt-2" role="group" aria-label={t('app.projectDetail.gallery')}>
                    {gallery.map((_, i) => (
                      <button key={i} type="button" className={`btn btn-sm ${i === slide ? 'btn-nx' : 'btn-outline-nx'}`} onClick={() => setSlide(i)} aria-current={i === slide ? 'true' : undefined} aria-label={t('app.projectDetail.slide', { current: i + 1, total: gallery.length })}>{i + 1}</button>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-4">
                <Link to={`${prefix}/realisations`} className="btn btn-nx">{t('app.projectDetail.back')}</Link>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="nx-card p-4">
                <span className={`badge ${localizedProject.badge === 'demo' ? 'text-bg-primary' : 'text-bg-warning'} mb-3`}>
                  {t(localizedProject.badge === 'demo' ? 'app.projectDetail.demoBadge' : 'app.projectDetail.productionBadge')}
                </span>
                <h3 className="h5">{t('app.projectDetail.category')}</h3>
                <p>{t(`app.realisations.filters.${localizedProject.category}`)}</p>
                <h3 className="h5">{t('app.projectDetail.technologies')}</h3>
                <p>{localizedProject.tags.map((tag) => <span key={tag} className="badge text-bg-light border me-1">{tag}</span>)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}