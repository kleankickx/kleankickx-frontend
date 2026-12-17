// Cart nudges: progress to the next hero level, a bundle that saves money, and add-ons.
// Each nudge logs shown / clicked events so we can see which ones help.
import { useContext, useEffect, useMemo, useState } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import useQuickAdd from '../hooks/useQuickAdd';
import { logPrompt } from '../utils/tracking';

export const NUDGE_CSS = `
  .kkcn{display:grid;gap:10px;padding:0 24px 16px}
  .kkcn-box{border:1px solid var(--line);padding:12px 14px;font-size:14px;line-height:1.45;background:var(--card, #fff)}
  .kkcn-box b{font-weight:700}
  .kkcn-box.kkcn-hero{border-color:var(--green);background:var(--tint, #E9F4E7)}
  .kkcn-row{display:flex;align-items:center;justify-content:space-between;gap:10px}
  .kkcn-add{flex:none;border:2px solid var(--ink);background:transparent;padding:6px 12px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;border-radius:2px}
  .kkcn-add:hover:not(:disabled){background:var(--ink);color:#fff}
  .kkcn-add:disabled{opacity:.5}
  .kkcn-eyebrow{margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
  .kkcn a{color:inherit;font-weight:700}
`;

const pairsOf = (item) => (Number(item.service_details?.included_quantity ?? item.included_quantity) || 1) * (Number(item.quantity) || 1);
const cedi = (n) => `₵${Number(n) % 1 ? Number(n).toFixed(2) : Number(n).toLocaleString('en-GH')}`;

export default function CartNudges({ items, onNavigate }) {
  const { isAuthenticated } = useContext(AuthContext);
  const { quickAdd, addingId } = useQuickAdd();
  const [hero, setHero] = useState(null);
  const [services, setServices] = useState([]);
  const [addons, setAddons] = useState([]);

  useEffect(() => {
    let alive = true;
    if (isAuthenticated) api.get('/api/workshop/hero/').then(({ data }) => alive && setHero(data)).catch(() => {});
    api.get('/api/services/public/').then(({ data }) => alive && setServices(Array.isArray(data) ? data : data?.results || [])).catch(() => {});
    api.get('/api/commerce/addons/').then(({ data }) => alive && setAddons(Array.isArray(data) ? data : [])).catch(() => {});
    return () => { alive = false; };
  }, [isAuthenticated]);

  const pairs = items.reduce((n, i) => n + pairsOf(i), 0);
  const inCart = new Set(items.map((i) => String(i.service)));

  // Single-pair Kleans in the cart, and the cheapest bundle that covers them for less.
  const bundle = useMemo(() => {
    const singles = items.filter((i) => (Number(i.service_details?.included_quantity ?? i.included_quantity) || 1) === 1);
    const singlePairs = singles.reduce((n, i) => n + (Number(i.quantity) || 1), 0);
    if (singlePairs < 2) return null;
    const singleCost = singles.reduce((n, i) => n + Number(i.unit_price ?? i.service_details?.price ?? 0) * (Number(i.quantity) || 1), 0);
    const avg = singleCost / singlePairs;
    const packs = services.filter((s) => s.service_type?.startsWith('PACKAGE_') && Number(s.included_quantity) >= singlePairs
      && !s.is_wholesale)
      .map((s) => ({ ...s, per: Number(s.price) / Number(s.included_quantity) }))
      .filter((s) => s.per < avg && Number(s.included_quantity) - singlePairs <= 2)
      .sort((a, b) => Number(a.included_quantity) - Number(b.included_quantity));
    const pack = packs[0];
    if (!pack) return null;
    const extra = Number(pack.included_quantity) - singlePairs;
    return { pack, singlePairs, extra, saving: avg * Number(pack.included_quantity) - Number(pack.price) };
  }, [items, services]);

  const offers = addons.filter((a) => !inCart.has(String(a.service_id))).slice(0, 2);
  const next = hero?.next;

  useEffect(() => { if (next) logPrompt('cart_level', 'shown', { to: next.name }); }, [next]);
  useEffect(() => { if (bundle) logPrompt('cart_bundle', 'shown', { pack: bundle.pack.name }); }, [bundle]);
  useEffect(() => { if (offers.length) logPrompt('cart_addons', 'shown'); }, [offers.length]);

  if (!next && !bundle && !offers.length) return null;
  return (
    <div className="kkcn">
      {next && (
        <div className="kkcn-box kkcn-hero" role="status">
          {pairs >= next.pairs_to_go
            ? <>This order takes you to <b>{next.name}</b>: {next.reward}.</>
            : <>{next.pairs_to_go - pairs} more {next.pairs_to_go - pairs === 1 ? 'pair' : 'pairs'} after this order to <b>{next.name}</b>: {next.reward}.</>}
        </div>
      )}
      {bundle && (
        <div className="kkcn-box kkcn-row">
          <span>
            {bundle.extra === 0
              ? <>Your {bundle.singlePairs} pairs cost less as the <b>{bundle.pack.name}</b>: save {cedi(Math.round(bundle.saving))}.</>
              : <>Add {bundle.extra} more {bundle.extra === 1 ? 'pair' : 'pairs'} with the <b>{bundle.pack.name}</b> ({cedi(bundle.pack.price)} for {bundle.pack.included_quantity}).</>}
            {' '}<a href="/#bundles" onClick={() => { logPrompt('cart_bundle', 'clicked'); onNavigate?.(); }}>See bundles</a>
          </span>
        </div>
      )}
      {offers.length > 0 && (
        <div className="kkcn-box">
          <p className="kkcn-eyebrow">Goes well with this</p>
          {offers.map((a) => (
            <div key={a.service_id} className="kkcn-row" style={{ marginTop: 6 }}>
              <span><b>{a.label}</b> {cedi(a.price)}{a.reason ? ` · ${a.reason}` : ''}</span>
              <button type="button" className="kkcn-add" disabled={addingId === a.service_id}
                onClick={() => { logPrompt('cart_addons', 'clicked', { service: a.service_id }); quickAdd({ id: a.service_id, name: a.name, price: a.price }); }}>
                Add +
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
