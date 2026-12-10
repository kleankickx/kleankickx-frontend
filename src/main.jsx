import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://2066f3f6e65aea22898f562c9c5b6099@o4510912763723776.ingest.us.sentry.io/4510934836183040",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: false,
  // Session Replay is added after the page has loaded (below), so its ~150 KB doesn't
  // slow the first view. The replay sample rates below still apply once it's added.
  integrations: [
    Sentry.browserTracingIntegration(),
  ],
  // Tracing
  tracesSampleRate: 0.2, // 20% of page loads and API calls
  // Set 'tracePropagationTargets' to control for which URLs distributed tracing should be enabled
  // The API allows the sentry-trace and baggage headers (CORS_ALLOW_HEADERS in the backend)
  tracePropagationTargets: ["localhost", /^https:\/\/api\.kleankickx\.com\//],
  // Session Replay
  replaysSessionSampleRate: 0.1, // This sets the sample rate at 10%. You may want to change it to 100% while in development and then sample at a lower rate in production.
  replaysOnErrorSampleRate: 1.0, // If you're not already sampling the entire session, change the sample rate to 100% when sampling sessions where errors occur.,
  // Enable logs to be sent to Sentry
  enableLogs: true
});

// Added on the visitor's first scroll/tap/key press (or after 15 s): see the script in index.html.
const addReplay = () => {
  Sentry.lazyLoadIntegration('replayIntegration')
    .then((replayIntegration) => Sentry.addIntegration(replayIntegration()))
    .catch(() => {}); // blocked by an ad blocker or offline: the site works without it
};
if (window.kkEngaged?.()) addReplay();
else window.addEventListener('kk:engaged', addReplay, { once: true });


// Pages load on demand, and a release replaces their files. A tab opened before the release
// then can't load its next page, so reload to pick up the new build. At most once every 30 s,
// so a page that really is broken can't reload forever.
window.addEventListener('vite:preloadError', (event) => {
  try {
    const last = Number(sessionStorage.getItem('kk-chunk-reload')) || 0;
    if (Date.now() - last < 30000) return;
    sessionStorage.setItem('kk-chunk-reload', String(Date.now()));
  } catch {
    return; // no storage: can't guard against a reload loop
  }
  event.preventDefault();
  window.location.reload();
});

// --- GOOGLE ANALYTICS DYNAMIC INITIALIZATION ---
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;
// Only the live site reports to GA4. Staging (kleankickx.netlify.app), deploy previews and
// localhost would otherwise add the team's own visits to the numbers, and clicks from staging
// to the live site show up as a "kleankickx.netlify.app" referral.
const LIVE_HOSTS = ['kleankickx.com', 'www.kleankickx.com'];

if (GA_ID && LIVE_HOSTS.includes(window.location.hostname)) {
  // 1. Inject the script tag into the head
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  // 2. Initialize dataLayer and gtag function
  window.dataLayer = window.dataLayer || [];
  window.gtag = function() {
    window.dataLayer.push(arguments);
  };
  
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// The app has drawn its first frame: fade out the loading screen from index.html.
// (If the app is still checking the login it shows the same loader, so nothing jumps.)
requestAnimationFrame(() => requestAnimationFrame(() => {
  const splash = document.getElementById('kk-splash');
  if (!splash) return;
  splash.classList.add('kkl-out');
  setTimeout(() => splash.remove(), 350);
}));
