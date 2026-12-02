import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';

export default function Services({ lang = 'fr' }) {
  const { t } = useTranslation();
  const prefix = lang === 'fr' ? '' : `/${lang}`;
  const poles = {
    build: t('app.services.poles.build', { returnObjects: true }),
    advanced: t('app.services.poles.advanced', { returnObjects: true }),
    run: t('app.services.poles.run', { returnObjects: true }),
  };

  const renderItems = (items) => items.map((item) => (
    <li className="list-group-item" key={item.heading}><b>{item.heading}:</b> {item.text}</li>
  ));

  return (
    <Layout lang={lang}>
      <section className="nx-dark nx-hero py-5">
        <div className="container py-lg-5">
          <h1>{t('app.services.title')}</h1>
          <p className="lead nx-muted">{t('app.services.subtitle')}</p>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row g-4 mb-5" id="build">
            <div className="col-lg-5">
              <div className="nx-ico mb-3" aria-hidden="true">/</div>
              <h2>{poles.build.title}</h2>
              <p>{poles.build.intro}</p>
            </div>
            <div className="col-lg-7">
              <ul className="list-group">
                {renderItems(poles.build.items)}
              </ul>
              <Link className="btn btn-nx mt-2" to={`${prefix}/contact`}>{t('app.services.quote')}</Link>
            </div>
          </div>
          <hr />
          <div className="row g-4 mb-5" id="advanced">
            <div className="col-lg-7">
              <ul className="list-group">
                {renderItems(poles.advanced.items)}
              </ul>
              <Link className="btn btn-nx mt-2" to={`${prefix}/contact`}>{t('app.services.quote')}</Link>
            </div>
            <div className="col-lg-5">
              <div className="nx-ico mb-3" aria-hidden="true">{'{ }'}</div>
              <h2>{poles.advanced.title}</h2>
              <p>{poles.advanced.intro}</p>
            </div>
          </div>
          <hr />
          <div className="row g-4 mb-5" id="run">
            <div className="col-lg-5">
              <div className="nx-ico mb-3" aria-hidden="true">↻</div>
              <h2>{poles.run.title}</h2>
              <p>{poles.run.intro}</p>
            </div>
            <div className="col-lg-7">
              <ul className="list-group">
                {renderItems(poles.run.items)}
              </ul>
              <Link className="btn btn-nx mt-2" to={`${prefix}/contact`}>{t('app.services.quote')}</Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}