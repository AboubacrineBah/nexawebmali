import { useTranslation } from 'react-i18next';
import Layout from '../components/Layout.jsx';
const BASE = import.meta.env.BASE_URL;

export default function APropos({ lang = 'fr' }) {
  const { t } = useTranslation();
  const values = t('app.about.values', { returnObjects: true });
  return (
    <Layout lang={lang}>
      <section className="nx-dark py-5">
        <div className="container py-lg-4">
          <div className="col-lg-8">
            <h1>{t('app.about.title')}</h1>
            <p className="lead nx-muted mt-3 mb-0">{t('app.about.intro')}</p>
          </div>
        </div>
      </section>
      <section className="py-5 nx-alt">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <h2>{t('app.about.storyTitle')}</h2>
              <p>{t('app.about.story')}</p>
            </div>
            <div className="col-lg-6">
              <h2>{t('app.about.nameTitle')}</h2>
              <p><b>Nexa |</b> {t('app.about.nameNexa')}</p>
              <hr />
              <p><b>Web |</b> {t('app.about.nameWeb')}</p>
              <hr />
              <p><b>Mali |</b> {t('app.about.nameMali')}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <h2>{t('app.about.missionTitle')}</h2>
          <p>{t('app.about.mission')}</p>
        </div>
      </section>
      <section className="py-5 nx-alt">
        <div className="container">
          <h2>{t('app.about.valuesTitle')}</h2>
          <div className="row g-4">
            {values.map((value) => (
              <div className="col-md-6 col-lg-3" key={value.title}>
                <div className="nx-card h-100 p-4">
                  <h3 className="h5">{value.title}</h3>
                  <p className="mb-0">{value.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-md-4 text-center">
              <img className="img-fluid rounded shadow" src={`${BASE}assets/images/AboubacrineBah1-1.webp`} alt={t('app.about.founderImageAlt')} loading="lazy" decoding="async" width="560" height="560" />
              <div className="d-grid d-sm-flex gap-2 justify-content-center mt-3">
                <a className="btn btn-outline-nx nx-portfolio-btn" href="https://portfolio.nexawebmali.com" target="_blank" rel="noopener noreferrer">
                  {t('app.about.portfolio')} <span className="ms-2" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <div className="col-md-8">
              <h2>{t('app.about.founderTitle')}</h2>
              <p>{t('app.about.founder')}</p>
              <p>
                {['WordPress','React','PHP','HTML5','CSS3','Bootstrap','Laravel'].map((t) => (
                  <span key={t} className="badge text-bg-light border me-1">{t}</span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}