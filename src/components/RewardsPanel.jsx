// Carbon Points, free Kleans and trade-ins, from GET /api/rewards/.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export const REWARDS_CSS = `
  .kkrw{background:#fff;border:1px solid var(--line);padding:22px}
  .kkrw h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px;line-height:1}
  .kkrw-top{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:18px}
  .kkrw-top div{border:1px solid var(--line);padding:14px;min-width:0}
  .kkrw-top b{display:block;font-family:var(--display);font-weight:400;font-size:36px;line-height:1;font-variant-numeric:tabular-nums}
  .kkrw-top b.g{color:var(--green)}
  .kkrw-top span{display:block;margin-top:6px;font-size:13px;color:var(--muted);line-height:1.35}
  .kkrw-split{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin-top:16px;border-top:2px solid var(--ink)}
  .kkrw-split div{padding:12px 12px 0 0}
  .kkrw-split dt{font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
  .kkrw-split dd{margin:4px 0 0;font-size:14px;color:var(--muted)}
  .kkrw-note{margin:16px 0 0;font-size:14px;color:var(--muted);line-height:1.5}
  .kkrw-list{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px}
  .kkrw-list li{display:flex;justify-content:space-between;gap:10px;font-size:14px;border-bottom:1px solid var(--line);padding-bottom:8px}
  @media (max-width:640px){.kkrw-top{grid-template-columns:1fr 1fr}.kkrw-top div:first-child{grid-column:1/-1}.kkrw-split{grid-template-columns:1fr}}
`;

const STATUS = { requested: 'Asked for', received: 'With us', assessed: 'Done', cancelled: 'Cancelled' };

export function useRewards() {
  const [data, setData] = useState(null);
  useEffect(() => {
    let alive = true;
    api.get('/api/rewards/').then(({ data: d }) => { if (alive) setData(d); }).catch(() => {});
    return () => { alive = false; };
  }, []);
  return data;
}

export default function RewardsPanel({ rewards }) {
  if (!rewards) return null;
  const free = rewards.free_kleans || {};
  const b = rewards.breakdown || {};
  const expires = free.next_expiry ? new Date(free.next_expiry).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : null;
  return (
    <section className="kkrw" aria-labelledby="kkrw-h">
      <h2 id="kkrw-h">Your rewards</h2>
      <div className="kkrw-top">
        <div><b className="g">{Number(rewards.carbon_points).toLocaleString(undefined, { maximumFractionDigits: 1 })}</b>
          <span>Carbon Points: 1 point per kg CO2e saved{rewards.bonus_points ? `, plus ${rewards.bonus_points} bonus` : ''}</span></div>
        <div><b>{free.available || 0}</b><span>free Standard {free.available === 1 ? 'Klean' : 'Kleans'}{expires ? ` · use by ${expires}` : ''}</span></div>
        <div><b>₵{Number(rewards.credit_balance || 0).toFixed(0)}</b><span>credit to use at checkout, free Kleans included</span></div>
      </div>
      <dl className="kkrw-split">
        <div><dt>Revive</dt><dd>{b.revive?.pairs || 0} Kleaned · {b.revive?.co2e_kg || 0} kg</dd></div>
        <div><dt>Second life</dt><dd>{b.second_life?.pairs || 0} traded in · {b.second_life?.co2e_kg || 0} kg</dd></div>
        <div><dt>Rescue</dt><dd>{b.rescue?.pairs || 0} donated · {b.rescue?.co2e_kg || 0} kg</dd></div>
      </dl>
      <p className="kkrw-note">
        Free Kleans and credit come off your Kleans at checkout when you switch on &ldquo;Use credit&rdquo;.
        Trade in pairs you no longer wear for ₵{Number(rewards.trade_in_credit_per_pair || 5).toFixed(0)} credit a pair, or donate them for bonus points.
        Add them to any order&apos;s pickup from the <Link to="/orders">order page</Link>.
      </p>
      {rewards.trade_ins?.length > 0 && (
        <ul className="kkrw-list" aria-label="Your trade-ins and donations">
          {rewards.trade_ins.map((t) => (
            <li key={t.id}>
              <span>{t.kind === 'donation' ? 'Donation' : 'Trade-in'} · {t.status === 'assessed' ? `${t.pairs_reused + t.pairs_feedstock}` : t.pairs_declared} {t.pairs_declared === 1 ? 'pair' : 'pairs'}</span>
              <span>{STATUS[t.status] || t.status}{t.kind !== 'donation' && Number(t.credit_issued) > 0 ? ` · ₵${Number(t.credit_issued).toFixed(0)}` : ''}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
