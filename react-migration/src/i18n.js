import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import fr from './locales/fr.json';
import en from './locales/en.json';
import bm from './locales/bm.json';
import zh from './locales/zh.json';
import ru from './locales/ru.json';
import appFr from './locales/app-fr.json';
import appEn from './locales/app-en.json';
import appBm from './locales/app-bm.json';
import appZh from './locales/app-zh.json';
import appRu from './locales/app-ru.json';

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: { ...fr, app: appFr } },
    en: { translation: { ...en, app: appEn } },
    bm: { translation: { ...bm, app: appBm } },
    zh: { translation: { ...zh, app: appZh } },
    ru: { translation: { ...ru, app: appRu } },
  },
  lng: 'fr',
  fallbackLng: 'fr',
  interpolation: { escapeValue: false },
});

export default i18n;