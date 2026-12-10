// Where visitors come from, for KleanKrew attribution and channel reporting.
//
//  * ?ref=CODE on any page records a click for that creator (kept 30 days).
//  * The first UTM touch is kept until the customer signs in, then sent once.
//  * After an order is created, the creator code or link and the touch behind the
//    order are sent before the customer leaves for Paystack.
//  * logPrompt() records when a nudge is shown, clicked, dismissed or converted.
import api from '../api';

const KREW_KEY = 'kk_krew_ref';
const FIRST_KEY = 'kk_first_touch';
const FIRST_SENT_KEY = 'kk_first_touch_sent';
const LAST_KEY = 'kk_last_touch';
const VISITOR_KEY = 'kk_visitor';
const LINK_DAYS = 30;

const read = (k, store = localStorage) => { try { return JSON.parse(store.getItem(k) || 'null'); } catch { return null; } };
const write = (k, v, store = localStorage) => { try { store.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } };

export function visitorId() {
  let id = read(VISITOR_KEY);
  if (!id) {
    id = (crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`);
    write(VISITOR_KEY, id);
  }
  return id;
}

function sessionId() {
  let id = read('kk_session', sessionStorage);
  if (!id) { id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; write('kk_session', id, sessionStorage); }
  return id;
}

export function storedCreatorRef() {
  const ref = read(KREW_KEY);
  if (!ref) return null;
  if (Date.now() - ref.at > LINK_DAYS * 864e5) { try { localStorage.removeItem(KREW_KEY); } catch { /* */ } return null; }
  return ref;
}

/** Call on every route change. Cheap: does nothing unless the URL carries ?ref or UTM tags. */
export async function captureVisit(location = window.location) {
  const params = new URLSearchParams(location.search);
  const utm = {
    utm_source: params.get('utm_source') || '', utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
  };
  const touch = { ...utm, referrer: (document.referrer || '').slice(0, 200), landing_path: location.pathname.slice(0, 200),
    seen_at: new Date().toISOString() };
  if (utm.utm_source || (document.referrer && !document.referrer.includes(window.location.host))) {
    if (!read(FIRST_KEY)) write(FIRST_KEY, touch);
    write(LAST_KEY, touch, sessionStorage);
  }
  const code = (params.get('ref') || '').trim();
  if (code && code.length <= 20) {
    const current = storedCreatorRef();
    if (current && current.code === code.toUpperCase() && Date.now() - current.at < 864e5) return;
    try {
      const { data } = await api.post('/api/krew/clicks/', { code, visitor_id: visitorId(), landing_path: touch.landing_path,
        utm_source: utm.utm_source, utm_campaign: utm.utm_campaign });
      write(KREW_KEY, { code: data.code, click_id: data.click_id, name: data.display_name, at: Date.now() });
    } catch { /* unknown code or programme off: ignore */ }
  }
}

/** Once signed in, send the first touch we saw (the server keeps only the first). */
export function sendFirstTouch() {
  const first = read(FIRST_KEY);
  if (!first || read(FIRST_SENT_KEY)) return;
  api.post('/api/insights/touch/', { ...first, first: true })
    .then(() => write(FIRST_SENT_KEY, true)).catch(() => {});
}

const within = (p, ms) => Promise.race([p.catch(() => null), new Promise((r) => setTimeout(r, ms))]);

/** After an order is created and before payment: tie it to a creator and record its touch. */
export async function sendOrderAttribution(orderReference, { creatorCode = '', heardAbout = '' } = {}) {
  if (!orderReference) return;
  const ref = storedCreatorRef();
  const last = read(LAST_KEY, sessionStorage) || read(FIRST_KEY) || {};
  const jobs = [api.post('/api/insights/touch/', { ...last, order_reference: orderReference, heard_about: heardAbout })];
  if (creatorCode || ref) {
    jobs.push(api.post('/api/krew/claim/', { order_reference: orderReference, code: creatorCode || '',
      click_id: ref?.click_id || null }));
  }
  sendFirstTouch();
  await within(Promise.all(jobs), 2500);
}

const seen = new Set();
/** Record a nudge event. 'shown' is sent once per page load per prompt. */
export function logPrompt(prompt, action, detail = {}) {
  const key = `${prompt}:${action}`;
  if (action === 'shown') { if (seen.has(key)) return; seen.add(key); }
  api.post('/api/commerce/prompt-events/', { prompt, action, session: sessionId(), detail }).catch(() => {});
}
