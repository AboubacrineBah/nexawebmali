import Layout from '../components/Layout.jsx';
import { useTranslation } from 'react-i18next';

export default function Legal({ lang = 'fr', type = 'mentions' }) {
  const { t } = useTranslation();
  const pageKey = type === 'mentions' ? 'mentions' : 'privacy';
  const sections = t(`app.legal.${pageKey}`, { returnObjects: true });

  return (
    <Layout lang={lang}>
      <section className="nx-dark nx-hero py-5">
        <div className="container py-lg-5">
          <h1>{t(`app.legal.titles.${pageKey}`)}</h1>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="nx-card p-4 p-lg-5">
            {sections.map((section, index) => (
              <section key={section.title}>
                <h2 className={`h${index === 0 ? '3' : '4 mt-4'}`}>{section.title}</h2>
                <p>{pageKey === 'mentions' && index === 2
                  ? <a className="link-primary" href="https://www.nexawebmali.com">{section.text}</a>
                  : section.text}</p>
              </section>
            ))}
            </div>
          </div>
          <div className="col-lg-4">
            <div className="nx-card p-4">
              <h3 className="h5">{t('app.legal.stackTitle')}</h3>
              <p>{t('app.legal.stackDescription')}</p>
              <p className="small text-muted mb-0">{t('app.legal.hosting')}</p>
            </div>
          </div>
        </div>
        </div>
      </section>
    </Layout>
  );
}