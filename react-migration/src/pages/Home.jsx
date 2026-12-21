import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { SERVICES } from '../data/services.js';
import { PROJECTS, localizeProject } from '../data/projects.js';
import { SITE } from '../data/site.js';

const BASE = import.meta.env.BASE_URL;

export default function Home({ lang = 'fr' }) {
  const { t, i18n } = useTranslation();
  const prefix = lang === 'fr' ? '' : `/${lang}`;
  return (
    <Layout lang={lang}>
      <section className="nx-dark nx-hero py-5">
        <div className="container py-lg-5">
          <div className="col-lg-7">
            <h3>{t('app.home.eyebrow')}</h3>
            <h1>{t('app.home.hero')}</h1>
            <p className="lead nx-muted my-4">{t('app.home.intro')}</p>
            <div className="d-grid d-sm-flex gap-2">
              <Link
                className="btn btn-nx btn-lg"
                to={`${prefix}/contact`}
              >
                {t('app.home.quote')}
              </Link>

              <a
                className="btn btn-outline-light btn-lg"
                href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                  'Bonjour NexaWeb MALI, je souhaite discuter de mon projet.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-whatsapp me-2" aria-hidden="true"></i>
                {t('app.home.whatsapp')}
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-white border-bottom py-3">
        <div className="container d-flex flex-wrap gap-2 justify-content-center">
          {['WordPress', 'React', 'PHP', 'HTML5', 'CSS3', 'Bootstrap', 'Laravel'].map((t) => (
            <span key={t} className="badge text-bg-light border me-1">{t}</span>
          ))}
        </div>
      </div>
      <section className="py-5 nx-alt">
        <div className="container">
          <h2 className="mb-4">Pourquoi NexaWeb MALI ?</h2>

          <div className="row g-4">
            {t('app.home.valueCards', { returnObjects: true }).map((card) => (
              <div className="col-12 col-md-4" key={card.title}>
                <article
                  className="nx-card h-100 p-4"
                  style={{ borderTop: '3px solid #C99A2E' }}
                >
                  <h3 className="h5" style={{ color: '#16213C' }}>
                    {card.title}
                  </h3>
                  <p className="nx-muted mb-0">{card.text}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <h2>{t('app.home.polesTitle')}</h2>
          <p className="nx-muted mb-4">{t('app.home.polesSubtitle')}</p>
          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="nx-card h-100 p-4">
                <div className="nx-ico mb-3" aria-hidden="true">/</div>
                <h3>{t('app.home.buildTitle')}</h3>
                <p>{t('app.home.buildText')}</p>
                <Link to={`${prefix}/services`}>{t('app.home.seePole')}</Link>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="nx-card h-100 p-4">
                <div className="nx-ico mb-3" aria-hidden="true">{'{ }'}</div>
                <h3>{t('app.home.advancedTitle')}</h3>
                <p>{t('app.home.advancedText')}</p>
                <Link to={`${prefix}/services`}>{t('app.home.seePole')}</Link>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="nx-card h-100 p-4">
                <div className="nx-ico mb-3" aria-hidden="true">↻</div>
                <h3>{t('app.home.runTitle')}</h3>
                <p>{t('app.home.runText')}</p>
                <Link to={`${prefix}/services`}>{t('app.home.seePole')}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5 nx-alt">
        <div className="container">
          <h2>{t('app.home.projectsTitle')}</h2>
          <p className="nx-muted mb-4">{t('app.home.projectsSubtitle')}</p>
          <div className="row g-4">
            {PROJECTS.slice(0, 3).map((sourceProject) => {
              const p = localizeProject(sourceProject, i18n);
              const imgMap = {
                'nexaweb-mali-wordpress': 'assets/images/nexaweb-mali-wordpress/NexaWeb Mali.webp',
                'nexaweb-mali-bootstrap': "assets/images/nexaweb-mali-bootstrap/Page d'acceuil section hero.webp",
                'afrique-artisanat': 'assets/images/afrique-artisanat/public/accueil.webp',
              };
              const img = imgMap[p.slug] || p.image;
              return (
                <div className="col-md-6 col-lg-4" key={p.slug}>
                  <article className="nx-card h-100 overflow-hidden">
                    {img && (
                      <div className="ratio" style={{ '--bs-aspect-ratio': '62.5%' }}>
                        <img className="w-100 h-100 object-fit-cover" src={`${BASE}${encodeURI(img)}`} alt={p.title} loading="lazy" decoding="async" />
                      </div>
                    )}
                    <div className="p-4">
                      <span className="badge text-bg-primary mb-2">{t('app.home.demoBadge')}</span>
                      <h3 className="h5">{p.title}</h3>
                      <p>{p.desc}</p>
                      <p>{p.tags.map((t) => <span key={t} className="badge text-bg-light border me-1">{t}</span>)}</p>
                      <Link to={`${prefix}/realisations/${p.slug}`} className="btn btn-sm btn-outline-nx">{t('app.home.caseStudy')}</Link>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
          <div className="mt-4">
            <Link className="btn btn-nx" to={`${prefix}/realisations`}>{t('app.home.allProjects')}</Link>
          </div>
        </div>
      </section>
      <section className="py-5 nx-alt">
        <div className="container">
          <div className="nx-card p-4 p-lg-5">
            <div className="row g-4 align-items-center">
              <div className="col-lg-7">
                <h2>{t('app.home.contactTitle')}</h2>
                <p className="nx-muted">{t('app.home.contactText')}</p>
                <div className="d-flex flex-wrap gap-3 mt-3">
                  <Link className="btn btn-nx btn-lg" to={`${prefix}/contact`}>{t('app.home.quote')}</Link>
                  <a className="btn btn-outline-nx btn-lg" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    <i className="bi bi-whatsapp me-2"></i>{t('app.home.whatsapp')}
                  </a>
                </div>
              </div>
              <div className="col-lg-5">
                <ul className="list-unstyled mb-0">
                  <li className="mb-2"><i className="bi bi-envelope me-2"></i><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                  <li className="mb-2"><i className="bi bi-telephone me-2"></i><a href={`tel:${SITE.phone}`}>{SITE.phone}</a></li>
                  <li className="mb-2"><i className="bi bi-geo-alt me-2"></i>{SITE.address}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}