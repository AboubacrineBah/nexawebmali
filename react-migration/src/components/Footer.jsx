import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SITE } from '../data/site.js';

export default function Footer({ lang = 'fr' }) {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const prefix = lang === 'fr' ? '' : `/${lang}`;
  const openCookiePreferences = () => {
    window.dispatchEvent(new Event('nexa:open-cookie-preferences'));
  };
  return (
    <footer className="nx-footer pt-5 pb-4">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-6 col-lg-4">
            <span className="nx-word">NexaWeb<small>MALI</small></span>
            <p className="mt-3">{t('app.footer.tagline')}</p>
            <p className="mt-3">{t('app.footer.description')}</p>
          </div>
          <div className="col-6 col-lg-2">
            <h2>{t('app.footer.navigation')}</h2>
            <ul className="list-unstyled">
              <li><Link to={`${prefix}/`}>{t('app.footer.home')}</Link></li>
              <li><Link to={`${prefix}/a-propos`}>{t('app.footer.about')}</Link></li>
              <li><Link to={`${prefix}/services`}>{t('app.footer.services')}</Link></li>
              <li><Link to={`${prefix}/realisations`}>{t('app.footer.realisations')}</Link></li>
              <li><Link to={`${prefix}/contact`}>{t('app.footer.contact')}</Link></li>
            </ul>
          </div>
          <div className="col-6 col-lg-3">
            <h2>{t('app.footer.servicesTitle')}</h2>
            <ul className="list-unstyled">
              <li><Link to={`${prefix}/services#build`}>{t('app.footer.build')}</Link></li>
              <li><Link to={`${prefix}/services#advanced`}>{t('app.footer.advanced')}</Link></li>
              <li><Link to={`${prefix}/services#run`}>{t('app.footer.run')}</Link></li>
            </ul>
          </div>
          <div className="col-lg-3">
            <h2>{t('app.footer.contactTitle')}</h2>
            <address className="mb-0">
              {SITE.address}<br />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />
              <a href={`tel:${SITE.phone}`}>{SITE.phone}</a><br />
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </address>
          </div>
        </div>
        <hr className="my-4" />
        <p className="small mb-0">
          © {year} NexaWeb Mali. <Link to={`${prefix}/mentions-legales`}>{t('app.footer.legal')}</Link> · <Link to={`${prefix}/confidentialite`}>{t('app.footer.privacy')}</Link> · <button type="button" className="nx-cookie-settings-link" onClick={openCookiePreferences}>{t('app.consent.manage')}</button>
        </p>
      </div>
    </footer>
  );
}