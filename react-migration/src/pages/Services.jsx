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
      <section className="py-5 nx-alt">
        <div className="container">
          <h2 className="mb-4">
            {t('app.services.comparison.title')}
          </h2>

          <div className="table-responsive">
            <table className="table table-bordered align-middle bg-white">
              <thead style={{ backgroundColor: '#16213C', color: '#FFFFFF' }}>
                <tr>
                  <th scope="col" style={{ backgroundColor: '#16213C', color: '#FFFFFF' }}>
                    {t('app.services.comparison.pole')}
                  </th>
                  <th scope="col" style={{ backgroundColor: '#16213C', color: '#FFFFFF' }}>
                    {t('app.services.comparison.offer')}
                  </th>
                  <th scope="col" style={{ backgroundColor: '#16213C', color: '#FFFFFF' }}>
                    {t('app.services.comparison.price')}
                  </th>
                </tr>
              </thead>

              <tbody>
                {t('app.services.comparison.rows', { returnObjects: true })
                  .map((row) => (
                    <tr key={row.id}>
                      <th scope="row">
                        <a href={`#${row.id}`} style={{ color: '#16213C' }}>
                          {row.name}
                        </a>
                      </th>
                      <td>{row.offer}</td>
                      <td className="fw-semibold">{row.price}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          <Link
            className="btn text-white mt-3"
            style={{ backgroundColor: '#3E8E63' }}
            to={`${prefix}/contact`}
          >
            {t('app.services.quote')}
          </Link>
        </div>
      </section>
    </Layout>
  );
}