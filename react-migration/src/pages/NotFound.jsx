import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { useTranslation } from 'react-i18next';
export default function NotFound({ lang = 'fr' }) {
  const { t } = useTranslation();
  const prefix = lang === 'fr' ? '' : `/${lang}`;
  return (
    <Layout lang={lang}>
      <div className="container py-5 text-center">
        <h1>404</h1>
        <p>{t('app.notFound.message')}</p>
        <Link to={`${prefix}/`} className="btn btn-primary">{t('app.notFound.home')}</Link>
      </div>
    </Layout>
  );
}