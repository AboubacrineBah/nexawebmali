import { useTranslation } from 'react-i18next';

export default function Maintenance() {
  const { t } = useTranslation();
  return (
    <main className="container py-5 text-center">
      <h1>{t('app.maintenance.title')}</h1>
      <p>{t('app.maintenance.message')}</p>
    </main>
  );
}