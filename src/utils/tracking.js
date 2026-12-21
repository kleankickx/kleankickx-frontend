// KleanKrew creator links.
//
//  * ?ref=CODE on any page records a click for that creator (kept 30 days).
//  * After an order is created, the creator code or link behind it is sent before
//    the customer leaves for Paystack.
import api from '../api';

const KREW_KEY = 'kk_krew_ref';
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

export function storedCreatorRef() {
  const ref = read(KREW_KEY);
  if (!ref) return null;
  if (Date.now() - ref.at > LINK_DAYS * 864e5) { try { localStorage.removeItem(KREW_KEY); } catch { /* */ } return null; }
  return ref;
}

/** Call on every route change. Cheap: does nothing unless the URL carries ?ref. */
export async function captureVisit(location = window.location) {
  const params = new URLSearchParams(location.search);
  const code = (params.get('ref') || '').trim();
  if (!code || code.length > 20) return;
  const current = storedCreatorRef();
  if (current && current.code === code.toUpperCase() && Date.now() - current.at < 864e5) return;
  try {
    const { data } = await api.post('/api/krew/clicks/', {
      code, visitor_id: visitorId(), landing_path: location.pathname.slice(0, 200),
      utm_source: params.get('utm_source') || '', utm_campaign: params.get('utm_campaign') || '',
    });
    write(KREW_KEY, { code: data.code, click_id: data.click_id, name: data.display_name, at: Date.now() });
  } catch { /* unknown code or programme off: ignore */ }
}

const within = (p, ms) => Promise.race([p.catch(() => null), new Promise((r) => setTimeout(r, ms))]);

/** After an order is created and before payment: tie it to a creator. */
export async function sendOrderAttribution(orderReference, { creatorCode = '' } = {}) {
  if (!orderReference) return;
  const ref = storedCreatorRef();
  if (!creatorCode && !ref) return;
  await within(api.post('/api/krew/claim/', {
    order_reference: orderReference, code: creatorCode || '', click_id: ref?.click_id || null,
  }), 2500);
}
