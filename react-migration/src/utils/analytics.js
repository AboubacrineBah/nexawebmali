const CONSENT_STORAGE_KEY = 'nexawebmali_analytics_consent';
const GA_MEASUREMENT_ID = 'G-WE2M39637C';

export function getAnalyticsConsent() {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === 'accepted' ? 'accepted' : value === 'refused' ? 'refused' : null;
  } catch {
    return null;
  }
}

export function setAnalyticsConsent(consent) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, consent);
  } catch {
    // The in-memory consent state still controls the current page.
  }

  if (consent === 'accepted') {
    enableAnalytics();
  } else {
    disableAnalytics();
  }
}

function setConsentDefaults() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
  });
}

function enableAnalytics() {
  setConsentDefaults();
  window.gtag('consent', 'update', {
    analytics_storage: 'granted',
  });
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    anonymize_ip: true,
  });

  if (!document.querySelector(`script[data-nexa-analytics="${GA_MEASUREMENT_ID}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.dataset.nexaAnalytics = GA_MEASUREMENT_ID;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }
}

function disableAnalytics() {
  setConsentDefaults();
  window.gtag('consent', 'update', {
    analytics_storage: 'denied',
  });

  document.cookie.split(';').forEach((part) => {
    const name = part.trim().split('=')[0];
    if (/^(_ga|_gid|_gat)/.test(name)) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${window.location.hostname}`;
    }
  });
}
