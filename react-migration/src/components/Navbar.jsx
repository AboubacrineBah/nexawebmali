import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

const LANGS = ['fr', 'en', 'bm', 'zh', 'ru'];

export default function Navbar({ lang = 'fr' }) {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const langPrefix = lang === 'fr' ? '' : `/${lang}`;
  return (
    <nav className="navbar navbar-expand-lg fixed-top nx-navbar" data-bs-theme="dark" aria-label={t('app.nav.label')}>
      <div className="container">
        <Link className="nx-brand" to={lang === 'fr' ? '/' : `/${lang}/`} aria-label={t('app.nav.home')} onClick={closeMenu}>
          <svg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 40 40' aria-hidden='true'>
            <rect x='.5' y='.5' width='39' height='39' rx='9' fill='#16213C' stroke='#fff' stroke-opacity='.3' />
            <path d='M11 30V10l18 20V10' fill='none' stroke='#fff' stroke-width='3.5' stroke-linejoin='round' stroke-linecap='round' />
            <circle cx='11' cy='10' r='3' fill='#C99A2E' />
            <circle cx='29' cy='10' r='3' fill='#C99A2E' />
            <circle cx='11' cy='30' r='3' fill='#3E8E63' />
            <circle cx='29' cy='30' r='3' fill='#3E8E63' />
            <circle cx='20' cy='20' r='3' fill='#3E8E63' />
          </svg>
          <span className="nx-word">NexaWeb<small>MALI</small></span>
        </Link>
        <button className="navbar-toggler" type="button" aria-controls="nav" aria-expanded={menuOpen} aria-label={t(menuOpen ? 'app.nav.close' : 'app.nav.open')} onClick={() => setMenuOpen((open) => !open)}>
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`} id="nav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to={`${langPrefix}/a-propos`} onClick={closeMenu}>{t('app.nav.about')}</Link></li>
            <li className="nav-item"><Link className="nav-link" to={`${langPrefix}/services`} onClick={closeMenu}>{t('app.nav.services')}</Link></li>
            <li className="nav-item"><Link className="nav-link" to={`${langPrefix}/realisations`} onClick={closeMenu}>{t('app.nav.realisations')}</Link></li>
            <li className="nav-item"><Link className="nav-link" to={`${langPrefix}/contact`} onClick={closeMenu}>{t('app.nav.contact')}</Link></li>
          </ul>
          <select id="language-switcher" name="language" className="form-select form-select-sm ms-3" style={{ width: 'auto' }} value={lang} aria-label={t('app.nav.language')} onChange={(e) => {
            const target = e.target.value;
            const path = location.pathname.replace(/^\/(fr|en|bm|zh|ru)(?=\/|$)/, '') || '/';
            navigate(target === 'fr' ? path : `/${target}${path === '/' ? '' : path}`);
            closeMenu();
          }}>
            {LANGS.map((l) => <option key={l} value={l}>{l.toUpperCase()}</option>)}
          </select>
        </div>
      </div>
    </nav>
  );
}