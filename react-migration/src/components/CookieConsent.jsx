import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getAnalyticsConsent, setAnalyticsConsent } from '../utils/analytics.js';

export default function CookieConsent({ lang = 'fr' }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(() => getAnalyticsConsent() === null);
  const prefix = lang === 'fr' ? '' : `/${lang}`;

  useEffect(() => {
    const consent = getAnalyticsConsent();
    if (consent === 'accepted') setAnalyticsConsent('accepted');

    const openPreferences = () => setOpen(true);
    window.addEventListener('nexa:open-cookie-preferences', openPreferences);
    return () => window.removeEventListener('nexa:open-cookie-preferences', openPreferences);
  }, []);

  const choose = (consent) => {
    setAnalyticsConsent(consent);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <aside
      className="nx-cookie-consent"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
    >
      <div className="container py-3">
        <div className="row g-3 align-items-center">
          <div className="col-lg-8">
            <h2 id="cookie-consent-title" className="h5 mb-1">{t('app.consent.title')}</h2>
            <p id="cookie-consent-description" className="mb-0 small">
              {t('app.consent.description')}{' '}
              <Link to={`${prefix}/confidentialite`}>{t('app.consent.privacy')}</Link>
            </p>
          </div>
          <div className="col-lg-4 d-flex flex-wrap justify-content-lg-end gap-2">
            <button type="button" className="btn btn-outline-light" onClick={() => choose('refused')}>
              {t('app.consent.refuse')}
            </button>
            <button type="button" className="btn btn-nx" onClick={() => choose('accepted')}>
              {t('app.consent.accept')}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
