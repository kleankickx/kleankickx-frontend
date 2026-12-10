// One pair in My Kicks: every Klean it has had, rename it, merge a duplicate, or hide it.
import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Footer from '../components/Footer';
import { ACCOUNT_CSS } from '../components/AccountShell';
import { KICK_CSS, ShoeIcon } from '../components/KickCard';
import MaterialMap, { MATERIAL_MAP_CSS } from '../components/MaterialMap';
import { dueLabel, fmtDay, mergeKicks, updateKick, useKick, useKicks } from '../hooks/useKicks';

const CSS = `
  .kkd2-top{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:24px;align-items:start;margin-top:26px}
  .kkd2-visit{background:#fff;border:1px solid var(--line);padding:22px;display:grid;gap:14px}
  .kkd2-visit+.kkd2-visit{margin-top:16px}
  .kkd2-visit h3{margin:0;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
  .kkd2-ba{display:grid;grid-template-columns:1fr 1fr;gap:6px}
  .kkd2-ba figure{margin:0;position:relative;aspect-ratio:4/3;background:var(--paper);overflow:hidden;display:grid;place-items:center}
  .kkd2-ba img{width:100%;height:100%;object-fit:cover}
  .kkd2-ba figure svg{width:48px;opacity:.3}
  .kkd2-ba figcaption{position:absolute;left:0;top:0;padding:4px 8px;font-size:11px;font-weight:600;letter-spacing:.14em;color:#fff;background:var(--ink)}
  .kkd2-ba figure.a figcaption{background:var(--green)}
  .kkd2-score{font-family:var(--display);font-size:40px;line-height:1}
  .kkd2-score b{color:var(--green);font-weight:400}
  .kkd2-facts{font-size:14px;color:var(--muted)}
  .kkd2-note{padding:10px 12px;background:#FFF6DC;color:var(--amber);font-size:14px}
  .kkd2-side{display:grid;gap:16px}
  .kkd2-side .kkac-card p{margin:0 0 12px;font-size:14px;color:var(--muted)}
  .kkd2-side select{width:100%;height:48px;border:1.5px solid var(--line);background:#fff;font:inherit;padding:0 10px;margin-bottom:12px}
  @media (max-width:860px){.kkd2-top{grid-template-columns:1fr}}
`;

export default function KickDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { kick, setKick, error } = useKick(id);
  const { kicks } = useKicks();
  const [name, setName] = useState(null);
  const [mergeWith, setMergeWith] = useState('');
  const [busy, setBusy] = useState(false);

  if (error === 'not_found') {
    return <div className="kkac"><style>{ACCOUNT_CSS}</style><div className="kkac-wrap"><p style={{ paddingTop: 60 }}>We couldn't find that pair. <Link to="/account/kicks">Back to My Kicks</Link></p></div></div>;
  }

  const run = async (fn, ok) => {
    setBusy(true);
    try {
      const data = await fn();
      if (data) setKick(data);
      if (ok) toast.success(ok);
    } catch (err) {
      toast.error(err.response?.data?.error || "That didn't go through. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const due = kick ? dueLabel(kick) : null;
  const others = (kicks || []).filter((k) => String(k.id) !== String(id));

  return (
    <div className="kkac">
      <style>{ACCOUNT_CSS + KICK_CSS + MATERIAL_MAP_CSS + CSS}</style>
      <div className="kkac-wrap">
        <Link className="kkac-back" to="/account/kicks"><span aria-hidden="true">←</span> My Kicks</Link>
        <header className="kkac-hero">
          <div>
            <h1>{kick ? kick.name : ' '}</h1>
            {kick && (
              <p className="sub">
                {kick.kleans} {kick.kleans === 1 ? 'Klean' : 'Kleans'}
                {kick.last_kleaned_at && ` · last on ${fmtDay(kick.last_kleaned_at)}`}
                {due && ` · ${due.text}`}
              </p>
            )}
          </div>
          {kick?.due?.is_due && <Link to="/services" className="kkac-btn go">Schedule a Klean <span className="ar" aria-hidden="true">→</span></Link>}
        </header>

        {!kick ? (
          <div className="kkac-skel" style={{ height: 420, marginTop: 26 }} aria-busy="true" />
        ) : (
          <div className="kkd2-top">
            <div>
              {kick.visits.map((v) => (
                <article key={v.order_reference + v.kleaned_at} className="kkd2-visit">
                  <h3>{fmtDay(v.kleaned_at)} · {v.service} · <Link to={`/orders/${v.order_reference}/report`}>Order #{v.order_reference}</Link></h3>
                  <div className="kkd2-ba">
                    <figure>{v.before_photo ? <img src={v.before_photo} alt="Before the Klean" loading="lazy" /> : <ShoeIcon />}<figcaption>BEFORE</figcaption></figure>
                    <figure className="a">{v.after_photo ? <img src={v.after_photo} alt="After the Klean" loading="lazy" /> : <ShoeIcon />}<figcaption>AFTER</figcaption></figure>
                  </div>
                  {v.before_score != null && v.after_score != null && (
                    <div className="kkd2-score" aria-label={`Condition ${v.before_score} before, ${v.after_score} after`}>{v.before_score} → <b>{v.after_score}</b></div>
                  )}
                  <div className="kkd2-facts">
                    {v.wear_left && `${v.wear_left.low}–${v.wear_left.high} months of wear left · `}
                    {Number(v.co2e_kg)} kg CO2e kept out of the air
                  </div>
                  {[].concat(v.damage || []).length > 0 && <p className="kkd2-note">We noticed: {[].concat(v.damage).join('; ')}.</p>}
                  {v.material_map?.length > 0 && (
                    <div>
                      <h3 style={{ marginBottom: 12 }}>What they're made of and how to care for them</h3>
                      <MaterialMap map={v.material_map} passportUrl={v.passport_url} />
                    </div>
                  )}
                </article>
              ))}
            </div>

            <aside className="kkd2-side">
              <form className="kkac-card" onSubmit={(e) => { e.preventDefault(); run(() => updateKick(id, { nickname: (name ?? kick.nickname).trim() }), 'Saved.'); }}>
                <div className="kkac-card-head"><h2>Name it</h2></div>
                <div className="kkac-field">
                  <label htmlFor="kick-name">Nickname<i>Shown in My Kicks and reminders</i></label>
                  <div className="kkac-input">
                    <input id="kick-name" maxLength={60} placeholder={[kick.brand, kick.model].filter(Boolean).join(' ') || 'e.g. Wedding pair'}
                      value={name ?? kick.nickname} onChange={(e) => setName(e.target.value)} />
                  </div>
                </div>
                <button type="submit" className="kkac-btn go" disabled={busy}>Save</button>
              </form>

              {others.length > 0 && (
                <div className="kkac-card">
                  <div className="kkac-card-head"><h2>Same pair?</h2></div>
                  <p>If one of these is actually this pair, join them so its history stays in one place.</p>
                  <label htmlFor="kick-merge" className="sr-only">Pair to join</label>
                  <select id="kick-merge" value={mergeWith} onChange={(e) => setMergeWith(e.target.value)}>
                    <option value="">Choose a pair…</option>
                    {others.map((k) => <option key={k.id} value={k.id}>{k.name} ({k.kleans} {k.kleans === 1 ? 'Klean' : 'Kleans'})</option>)}
                  </select>
                  <button type="button" className="kkac-btn" disabled={!mergeWith || busy}
                    onClick={() => run(() => mergeKicks(id, mergeWith), 'Joined. Their history is now on this pair.').then(() => setMergeWith(''))}>
                    Join them
                  </button>
                </div>
              )}

              <div className="kkac-card">
                <div className="kkac-card-head"><h2>{kick.hidden ? 'Hidden' : "Don't have them?"}</h2></div>
                <p>{kick.hidden ? 'This pair is hidden from My Kicks and reminders.' : "Sold, gifted or worn out? Hide them from My Kicks and we'll stop reminders. You can trade old pairs in for credit."}</p>
                <button type="button" className="kkac-btn" disabled={busy}
                  onClick={() => run(() => updateKick(id, { hidden: !kick.hidden }), kick.hidden ? 'Back in My Kicks.' : 'Hidden.').then(() => !kick.hidden && navigate('/account/kicks'))}>
                  {kick.hidden ? 'Show in My Kicks' : 'Hide this pair'}
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
