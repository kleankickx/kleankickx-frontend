// Account dashboard: stat tiles (orders, credit, climate hero, vouchers) and recent orders.
// Each source loads on its own; a tile whose source fails is left out.
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { orderStatus, STATUS_TAG_CSS } from '../utils/orderStatus';
import { daysUntil } from '../hooks/useCreditBalance';
import KickCard, { KICK_CSS } from './KickCard';

const RECENT = 5;

export const OVERVIEW_CSS = `
  .kkov{display:grid;gap:24px;margin-top:26px}
  .kkov-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;border:1px solid var(--line);background:#fff}
  .kkov-tile{position:relative;display:flex;flex-direction:column;gap:6px;padding:20px 20px 18px;color:var(--ink);text-decoration:none;border-right:1px solid var(--line);transition:background .2s}
  .kkov-tile:last-child{border-right:0}
  .kkov-tile::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--green);transform:scaleX(0);transform-origin:left;transition:transform .35s var(--spring)}
  .kkov-tile:hover{background:var(--paper)}
  .kkov-tile:hover::after,.kkov-tile:focus-visible::after{transform:scaleX(1)}
  .kkov-tile:focus-visible{outline:3px solid var(--green);outline-offset:-3px}
  .kkov-k{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
  .kkov-v{display:flex;align-items:center;gap:10px;font-family:var(--display);font-weight:400;font-size:40px;line-height:1;text-transform:uppercase;font-variant-numeric:tabular-nums}
  .kkov-v.sm{font-size:28px;line-height:1.05}
  .kkov-v.g{color:var(--green)}
  .kkov-v img{width:38px;height:auto;flex:none}
  .kkov-s{font-size:13px;color:var(--muted)}
  .kkov-s b{color:var(--ink)}
  .kkov-go{margin-top:auto;padding-top:8px;font-size:13px;font-weight:700;color:var(--ink)}
  .kkov-go span{display:inline-block;transition:transform .3s var(--spring)}
  .kkov-tile:hover .kkov-go span{transform:translateX(5px);color:var(--green)}

  .kkov-orders{background:#fff;border:1px solid var(--line);padding:22px}
  .kkov-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:14px}
  .kkov-head h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px;line-height:1}
  .kkov-head a{font-size:13px;font-weight:700;color:var(--ink);white-space:nowrap}
  .kkov-head a:hover{color:var(--green)}
  .kkov-list{list-style:none;margin:0;padding:0;border-top:2px solid var(--ink)}
  .kkov-row{display:grid;grid-template-columns:150px minmax(0,1fr) auto 20px;gap:16px;align-items:center;padding:14px 4px;border-bottom:1px solid var(--line);color:var(--ink);text-decoration:none;transition:background .2s}
  .kkov-row:hover{background:var(--paper)}
  .kkov-row .ref{font-family:var(--mono);font-size:14px;font-weight:700}
  .kkov-row .what{min-width:0;font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .kkov-row .what small{display:block;font-size:13px;font-weight:500;color:var(--muted)}
  .kkov-row .ar{transition:transform .3s var(--spring)}
  .kkov-row:hover .ar{transform:translateX(4px);color:var(--green)}
  .kkov-empty{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:20px 0 4px;border-top:2px solid var(--ink)}
  .kkov-empty p{margin:0;color:var(--muted)}
  .kkov-sk{height:132px}
  .kkov-sk-o{height:220px}

  @media (max-width:900px){
    .kkov-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
    .kkov-tile:nth-child(2n){border-right:0}
    .kkov-tile:nth-child(-n+2){border-bottom:1px solid var(--line)}
  }
  @media (max-width:560px){
    .kkov-tile{padding:16px 14px}
    .kkov-v{font-size:32px}
    .kkov-v.sm{font-size:22px}
    .kkov-v img{width:28px}
    .kkov-orders{padding:18px}
    .kkov-row{grid-template-columns:minmax(0,1fr) auto;gap:4px 12px}
    .kkov-row .ref{grid-column:1}
    .kkov-row .what{grid-column:1;grid-row:2}
    .kkov-row .kk-st{grid-column:2;grid-row:1 / span 2}
    .kkov-row .ar{display:none}
  }
  @media (prefers-reduced-motion:reduce){.kkov-tile::after,.kkov-go span,.kkov-row .ar{transition:none}}
  .kkov-kicks{background:#fff;border:1px solid var(--line);padding:22px}
  .kkov-kicks .kkk-grid{border-top:2px solid var(--ink);padding-top:16px}
  ${KICK_CSS}
  ${STATUS_TAG_CSS}
`;

const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '');
const pairsIn = (order) => (order.items || []).reduce((n, i) => n + (Number(i.quantity) || 0), 0);
const isOpen = (order) => ['wait', 'live'].includes(orderStatus(order.status, order.is_self_handled).tone);

function Tile({ to, label, value, valueClass = '', icon, sub, cta }) {
  return (
    <Link to={to} className="kkov-tile">
      <span className="kkov-k">{label}</span>
      <span className={`kkov-v ${valueClass}`}>{icon}{value}</span>
      {sub && <span className="kkov-s">{sub}</span>}
      <span className="kkov-go">{cta} <span aria-hidden="true">→</span></span>
    </Link>
  );
}

export default function AccountOverview() {
  const [data, setData] = useState(null);

  useEffect(() => {
    let alive = true;
    const ok = (r) => (r.status === 'fulfilled' ? r.value.data : undefined);
    Promise.allSettled([
      api.get(`/api/orders/?page=1&page_size=${RECENT}&sort_by=newest`),
      api.get('/api/credits/'),
      api.get('/api/workshop/hero/'),
      api.get('/api/vouchers/user-vouchers/', { params: { scope: 'current' } }),
      api.get('/api/customers/kicks/'),
    ]).then(([orders, credit, hero, vouchers, kicks]) => {
      if (!alive) return;
      const v = ok(vouchers);
      setData({
        orders: ok(orders),
        credit: ok(credit),
        hero: ok(hero),
        kicks: ok(kicks),
        vouchers: v === undefined ? undefined : (Array.isArray(v) ? v : v.results || []),
      });
    });
    return () => { alive = false; };
  }, []);

  if (!data) {
    return (
      <div className="kkov" aria-busy="true" aria-label="Loading your overview">
        <div className="kkac-skel kkov-sk" />
        <div className="kkac-skel kkov-sk-o" />
      </div>
    );
  }

  const { orders, credit, hero, vouchers, kicks } = data;
  const dueKicks = (kicks || []).filter((k) => k.due?.is_due);
  const shownKicks = [...dueKicks, ...(kicks || []).filter((k) => !k.due?.is_due)].slice(0, 4);
  const recent = orders?.results || [];
  const open = recent.filter(isOpen);
  const shown = (open.length ? open : recent).slice(0, 3);
  const balance = credit ? parseFloat(credit.balance) || 0 : 0;
  const days = credit ? daysUntil(credit.next_expiry) : null;

  const tiles = [];
  if (orders) {
    tiles.push(
      <Tile key="o" to="/orders" label="Orders" value={(orders.count || 0).toLocaleString()} cta="All orders"
        sub={open.length ? <><b>{open.length}</b> in progress</> : 'None in progress'} />,
    );
  }
  if (credit) {
    tiles.push(
      <Tile key="c" to="/services" label="Credit" value={`₵${balance.toFixed(2)}`} valueClass={balance > 0 ? 'g' : ''} cta={balance > 0 ? 'Use it' : 'Book a Klean'}
        sub={balance > 0 && days != null ? `Use within ${days} ${days === 1 ? 'day' : 'days'}` : 'Taken off your next order'} />,
    );
  }
  if (hero) {
    tiles.push(
      <Tile key="h" to="/account/hero" label="Climate hero" valueClass="sm" cta="Your path"
        icon={<img src={`/images/shields/${hero.level ? hero.level.shield : 'sole-sidekick'}.svg`} alt="" style={hero.level ? undefined : { opacity: 0.35, filter: 'grayscale(1)' }} />}
        value={hero.level ? hero.level.name : 'Not yet'}
        sub={<><b>{hero.co2e_kg} kg</b> CO2e saved · {hero.pairs} {hero.pairs === 1 ? 'pair' : 'pairs'}</>} />,
    );
  }
  if (vouchers) {
    tiles.push(
      <Tile key="v" to="/account/vouchers" label="Vouchers" value={vouchers.length} cta={vouchers.length ? 'View vouchers' : 'Get one'}
        sub={vouchers.length ? 'Ready to use' : 'None right now'} />,
    );
  }

  return (
    <div className="kkov">
      {tiles.length > 0 && (
        <nav className="kkov-tiles" aria-label="Account overview" style={{ gridTemplateColumns: tiles.length < 4 ? `repeat(${tiles.length},minmax(0,1fr))` : undefined }}>
          {tiles}
        </nav>
      )}

      {kicks && kicks.length > 0 && (
        <section className="kkov-kicks" aria-labelledby="kkov-kicks-h">
          <div className="kkov-head">
            <h2 id="kkov-kicks-h">{dueKicks.length ? `My Kicks · ${dueKicks.length} due` : 'My Kicks'}</h2>
            <Link to="/account/kicks">All {kicks.length} {kicks.length === 1 ? 'pair' : 'pairs'} <span aria-hidden="true">→</span></Link>
          </div>
          <ul className="kkk-grid">{shownKicks.map((k) => <li key={k.id}><KickCard kick={k} /></li>)}</ul>
        </section>
      )}

      {orders && (
        <section className="kkov-orders" aria-labelledby="kkov-orders-h">
          <div className="kkov-head">
            <h2 id="kkov-orders-h">{open.length ? 'In progress' : 'Recent orders'}</h2>
            {recent.length > 0 && <Link to="/orders">See all <span aria-hidden="true">→</span></Link>}
          </div>
          {shown.length ? (
            <ul className="kkov-list">
              {shown.map((o) => {
                const st = orderStatus(o.status, o.is_self_handled);
                const items = o.items || [];
                const name = items[0]?.service?.name || 'Sneaker Klean';
                const pairs = pairsIn(o);
                return (
                  <li key={o.reference_code}>
                    <Link to={`/orders/${o.reference_code}`} className="kkov-row">
                      <span className="ref">#{o.reference_code}</span>
                      <span className="what">
                        {name}{items.length > 1 ? ` +${items.length - 1} more` : ''}
                        <small>{pairs} {pairs === 1 ? 'pair' : 'pairs'} · {fmtDate(o.created_at)}</small>
                      </span>
                      <span className={`kk-st ${st.tone}`}>{st.label}</span>
                      <span className="ar" aria-hidden="true">→</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="kkov-empty">
              <p>No orders yet. Your first Klean shows up here.</p>
              <Link to="/services" className="kkac-btn go">Book a Klean <span className="ar" aria-hidden="true">→</span></Link>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
