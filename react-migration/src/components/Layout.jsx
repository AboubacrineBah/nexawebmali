import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import CookieConsent from './CookieConsent.jsx';
import { useTranslation } from 'react-i18next';

export default function Layout({ lang = 'fr', children }) {
  const { t } = useTranslation();
  return (
    <>
      <a className="visually-hidden-focusable" href="#main">{t('app.a11y.skipToContent')}</a>
      <Navbar lang={lang} />
      <main id="main" tabIndex="-1">{children}</main>
      <Footer lang={lang} />
      <CookieConsent lang={lang} />
    </>
  );
}