// My Kicks: every pair the customer has sent in, with "due for a Klean" on top.
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { ACCOUNT_CSS } from '../components/AccountShell';
import KickCard, { KICK_CSS } from '../components/KickCard';
import { useKicks } from '../hooks/useKicks';

export default function MyKicks() {
  const [showHidden, setShowHidden] = useState(false);
  const { kicks, error, reload } = useKicks(showHidden);
  const due = (kicks || []).filter((k) => k.due?.is_due);

  return (
    <div className="kkac">
      <style>{ACCOUNT_CSS + KICK_CSS + `
        .kkmk-due{margin-top:26px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:16px 18px;background:var(--tint);border:1px solid var(--green)}
        .kkmk-due p{margin:0;font-size:16px}
        .kkmk-bar{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:30px 0 14px;padding-bottom:12px;border-bottom:2px solid var(--ink)}
        .kkmk-bar h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px;line-height:1}
        .kkmk-bar button{border:0;background:none;font:inherit;font-size:13px;font-weight:700;color:var(--ink);cursor:pointer;text-decoration:underline}
        .kkmk-empty{background:#fff;border:1px solid var(--line);padding:40px 22px;text-align:center;color:var(--muted)}
      `}</style>
      <div className="kkac-wrap">
        <Link className="kkac-back" to="/account"><span aria-hidden="true">←</span> Account</Link>
        <header className="kkac-hero">
          <div>
            <h1>My Kicks</h1>
            <p className="sub">Every pair you've sent us, with its before and after from each Klean. We'll remind you when one is due.</p>
          </div>
        </header>

        {due.length > 0 && !showHidden && (
          <div className="kkmk-due" role="status">
            <p><b>{due.length === 1 ? `Your ${due[0].name} is` : `${due.length} pairs are`} due for a Klean.</b> Book now and they're back in 72 hours.</p>
            <Link to="/services" className="kkac-btn go">Schedule a Klean <span className="ar" aria-hidden="true">→</span></Link>
          </div>
        )}

        <div className="kkmk-bar">
          <h2>{showHidden ? 'Pairs you no longer have' : `${kicks ? kicks.length : ''} ${kicks?.length === 1 ? 'pair' : 'pairs'}`}</h2>
          <button type="button" onClick={() => setShowHidden((v) => !v)}>{showHidden ? 'Back to My Kicks' : 'Pairs you no longer have'}</button>
        </div>

        {error ? (
          <div className="kkmk-empty" role="alert">
            <p>We couldn't load your pairs.</p>
            <button type="button" className="kkac-btn" onClick={reload}>Try again</button>
          </div>
        ) : !kicks ? (
          <ul className="kkk-grid" aria-busy="true" aria-label="Loading your pairs">
            {[0, 1, 2].map((i) => <li key={i}><div className="kkac-skel" style={{ height: 260 }} /></li>)}
          </ul>
        ) : kicks.length === 0 ? (
          <div className="kkmk-empty">
            <p>{showHidden ? 'Nothing here.' : 'Your pairs show up here after their first Klean, with before and after photos.'}</p>
            {!showHidden && <Link to="/services" className="kkac-btn go">Book a Klean <span className="ar" aria-hidden="true">→</span></Link>}
          </div>
        ) : (
          <ul className="kkk-grid">{kicks.map((k) => <li key={k.id}><KickCard kick={k} /></li>)}</ul>
        )}
      </div>
      <Footer />
    </div>
  );
}
