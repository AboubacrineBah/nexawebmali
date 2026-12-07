import '@testing-library/jest-dom';
import { beforeEach } from 'vitest';
import i18n from '../i18n.js';

beforeEach(() => {
  window.localStorage?.clear();
  i18n.changeLanguage('fr');
});