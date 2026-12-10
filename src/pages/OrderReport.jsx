// The before/after report for an order: photos, condition scores, wear left,
// care tips, CO2e and the customer's hero level.
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import HeroCard, { HERO_CSS } from '../components/HeroCard';
import MaterialMap, { MATERIAL_MAP_CSS } from '../components/MaterialMap';
import { useHero, useOrderWorkshop } from '../hooks/useWorkshop';

const PARTS = [['upper', 'Upper'], ['midsole', 'Midsole'], ['outsole', 'Outsole'], ['structure', 'Structure']];

const CSS = `
  .kkr{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;--tint:#E9F4E7;--amber:#9A5B00;
    --display:"Anton","Arial Narrow",Impact,sans-serif;background:var(--paper);color:var(--ink);font-family:"League Spartan",system-ui,sans-serif;min-height:100vh}
  .kkr-wrap{max-width:1100px;margin:0 auto;padding:0 20px 72px}
  .kkr-back{display:inline-block;margin-top:28px;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);text-decoration:none}
  .kkr-top{padding:16px 0 22px;border-bottom:2px solid var(--ink)}
  .kkr-eyebrow{margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--green)}
  .kkr-top h1{margin:8px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(44px,7vw,88px);line-height:.9}
  .kkr-top p{margin:12px 0 0;color:var(--muted);font-size:17px;max-width:56ch}
  .kkr-grid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:24px;align-items:start;margin-top:26px}
  .kkr-pair{background:#fff;border:1px solid var(--line);padding:22px;display:grid;gap:16px}
  .kkr-pair+.kkr-pair{margin-top:24px}
  .kkr-pair h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px;line-height:1}
  .kkr-pair .meta{font-size:13px;color:var(--muted);letter-spacing:.06em;text-transform:uppercase}
  .kkr-ba{display:grid;grid-template-columns:1fr 1fr;gap:6px}
  .kkr-ba figure{margin:0;position:relative;background:var(--tint);aspect-ratio:4/3;overflow:hidden}
  .kkr-ba img{width:100%;height:100%;object-fit:cover;display:block}
  .kkr-ba figcaption{position:absolute;left:0;top:0;padding:4px 8px;font-size:11px;font-weight:600;letter-spacing:.14em;color:#fff;background:var(--ink)}
  .kkr-ba figure.a figcaption{background:var(--green)}
  .kkr-score{display:flex;align-items:center;gap:14px}
  .kkr-score b{font-family:var(--display);font-weight:400;font-size:56px;line-height:1;font-variant-numeric:tabular-nums}
  .kkr-score b.g{color:var(--green)}
  .kkr-score span{flex:1;height:8px;background:var(--line);position:relative}
  .kkr-score span i{position:absolute;top:0;bottom:0;background:var(--green)}
  .kkr-parts{display:grid;gap:6px;font-size:14px}
  .kkr-parts div{display:grid;grid-template-columns:96px 1fr 70px;gap:10px;align-items:center}
  .kkr-parts i{display:block;height:6px;background:var(--line);position:relative}
  .kkr-parts i b{position:absolute;inset:0 auto 0 0;background:var(--green)}
  .kkr-parts span:last-child{text-align:right;color:var(--muted);font-variant-numeric:tabular-nums}
  .kkr-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0;border-top:2px solid var(--ink)}
  .kkr-facts div{padding:12px 12px 12px 0}
  .kkr-facts b{display:block;font-family:var(--display);font-weight:400;font-size:28px;line-height:1.1}
  .kkr-facts span{font-size:13px;color:var(--muted)}
  .kkr-note{padding:12px 14px;background:#FFF6DC;color:#6B4E00;font-size:15px}
  .kkr-tips{margin:0;padding-left:18px;color:var(--muted);font-size:15px;line-height:1.5}
  .kkr-empty{margin-top:26px;background:#fff;border:1px solid var(--line);padding:40px 22px;text-align:center;color:var(--muted)}
  @media (max-width:860px){.kkr-grid{grid-template-columns:1fr}}
  ${HERO_CSS}
  ${MATERIAL_MAP_CSS}
`;

function Pair({ pair, index }) {
  const before = pair.scores?.before;
  const after = pair.scores?.after;
  const lo = Math.min(before?.overall ?? 0, after?.overall ?? 0);
  const hi = Math.max(before?.overall ?? 0, after?.overall ?? 0);
  return (
    <article className="kkr-pair">
      <div>
        <div className="meta">Pair {index + 1} · {pair.service}{pair.size ? ` · ${pair.size}` : ''}</div>
        <h2>{[pair.brand, pair.model].filter(Boolean).join(' ') || 'Your pair'}</h2>
      </div>
      <div className="kkr-ba">
        <figure>{pair.photos?.before && <img src={pair.photos.before} alt="Your pair when it arrived" />}<figcaption>BEFORE</figcaption></figure>
        <figure className="a">{pair.photos?.after && <img src={pair.photos.after} alt="Your pair after the Klean" />}<figcaption>AFTER</figcaption></figure>
      </div>
      {before && after && (
        <>
          <div className="kkr-score" aria-label={`Condition score ${before.overall} before, ${after.overall} after, out of 100`}>
            <b>{before.overall}</b>
            <span aria-hidden="true"><i style={{ left: `${lo}%`, width: `${hi - lo}%` }} /></span>
            <b className="g">{after.overall}</b>
          </div>
          <div className="kkr-parts">
            {PARTS.map(([k, label]) => (after[k] != null ? (
              <div key={k}>
                <span>{label}</span>
                <i><b style={{ width: `${after[k]}%` }} /></i>
                <span>{before[k] ?? '—'} → {after[k]}</span>
              </div>
            ) : null))}
          </div>
        </>
      )}
      <div className="kkr-facts">
        {pair.wear_left_months && <div><b>{pair.wear_left_months.low}–{pair.wear_left_months.high} months</b><span>estimated wear left</span></div>}
        <div><b>{pair.co2e_kg} kg</b><span>CO2e kept out of the air</span></div>
        {pair.materials?.length > 0 && <div><b>{pair.materials.length}</b><span>materials Kleaned their own way</span></div>}
      </div>
      {pair.damage?.length > 0 && (
        <p className="kkr-note">We noticed: {pair.damage.join('; ')}. Kleaning can't fix this, but a repair can.</p>
      )}
      {pair.care_tips?.length > 0 && (
        <div>
          <p className="kkr-eyebrow">Keep them fresh</p>
          <ul className="kkr-tips">{pair.care_tips.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      )}
      {pair.material_map?.length > 0 && (
        <div>
          <p className="kkr-eyebrow">What they're made of</p>
          <MaterialMap map={pair.material_map} passportUrl={pair.passport_url} />
        </div>
      )}
    </article>
  );
}

export default function OrderReport() {
  const { orderReferenceCode } = useParams();
  const { data, error } = useOrderWorkshop(orderReferenceCode);
  const hero = useHero();
  const report = data?.report;

  return (
    <div className="kkr">
      <style>{CSS}</style>
      <div className="kkr-wrap">
        <Link className="kkr-back" to={`/orders/${orderReferenceCode}`}>← Order {orderReferenceCode}</Link>
        <header className="kkr-top">
          <h1>Before and after</h1>
          {report && <p>{report.co2e_kg} kg CO2e kept out of the air because {report.pairs.length === 1 ? 'this pair stays' : 'these pairs stay'} in use. Scores are estimates from photos.</p>}
        </header>
        {error === 'not_found' && <p className="kkr-empty">We couldn't find this order on your account.</p>}
        {data && !report && <p className="kkr-empty">Your report appears here when your Klean is done. We'll email and text you.</p>}
        {report && (
          <div className="kkr-grid">
            <div>{report.pairs.map((p, i) => <Pair key={p.pair_id || i} pair={p} index={i} />)}</div>
            <aside><HeroCard hero={hero} /></aside>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
