// KleanKrew leaderboard: creators ranked by points (10 per pair Kleaned). Usernames only, never earnings.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import Footer from '../components/Footer';
import { ACCOUNT_CSS } from '../components/AccountShell';
import { KREW_CSS } from './Krew';

const CSS = `
  .kklb-tabs{display:flex;gap:0;margin-top:22px;border:2px solid var(--ink);width:max-content;max-width:100%}
  .kklb-tabs button{border:0;background:#fff;padding:10px 18px;font:inherit;font-weight:700;cursor:pointer}
  .kklb-tabs button[aria-pressed="true"]{background:var(--ink);color:#F2F5F0}
  .kklb-podium{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:20px}
  .kklb-pod{background:#fff;border:1px solid var(--line);padding:18px;min-width:0;text-align:center}
  .kklb-pod.r1{border:2px solid var(--green);background:var(--tint)}
  .kklb-pod .place{font-family:var(--display);font-size:54px;line-height:1;color:var(--green)}
  .kklb-pod .who{margin-top:6px;font-weight:700;font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .kklb-pod .pts{margin-top:4px;color:var(--muted);font-size:14px}
  .kklb-list{width:100%;border-collapse:collapse;margin-top:20px;background:#fff;border:1px solid var(--line)}
  .kklb-list th{text-align:left;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);padding:10px 12px;border-bottom:1px solid var(--line)}
  .kklb-list td{padding:12px;border-bottom:1px solid var(--line);font-size:15px}
  .kklb-list td.n,.kklb-list th.n{text-align:right;font-variant-numeric:tabular-nums}
  .kklb-list tr.me td{background:var(--tint);font-weight:700}
  .kklb-user{overflow-wrap:anywhere}
  .kklb-me{margin-top:20px;border:2px solid var(--ink);background:#fff;padding:16px 18px;display:flex;flex-wrap:wrap;gap:8px 24px;align-items:baseline}
  .kklb-me b{font-family:var(--display);font-weight:400;font-size:40px;line-height:1}
  @media (max-width:620px){.kklb-podium{grid-template-columns:1fr}.kklb-list .tier{display:none}}
`;

export default function KrewLeaderboard() {
  const [period, setPeriod] = useState('month');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setData(null); setError('');
    api.get('/api/krew/leaderboard/', { params: { period } }).then(({ data: d }) => setData(d))
      .catch((err) => setError(err.response?.status === 403 ? 'creators' : err.response?.status === 404 ? 'off' : 'load'));
  }, [period]);

  const rows = data?.rows || [];
  const top = rows.slice(0, 3);
  const monthName = data ? new Date(`${data.month}-01T00:00:00`).toLocaleDateString(undefined, { month: 'long', year: 'numeric' }) : '';

  return (
    <div className="kkac">
      <style>{ACCOUNT_CSS + KREW_CSS + CSS}</style>
      <section className="kkk-hero">
        <div className="kkac-wrap">
          <p className="kkac-eyebrow">KleanKrew</p>
          <h1>Creator <span>leaderboard</span></h1>
          <p>{data?.points_per_pair || 10} points for every pair Kleaned on orders you bring in. The monthly board starts fresh on the 1st.</p>
        </div>
      </section>
      <div className="kkac-wrap" style={{ paddingBottom: 56 }}>
        <div className="kklb-tabs" role="group" aria-label="Period">
          <button type="button" aria-pressed={period === 'month'} onClick={() => setPeriod('month')}>This month</button>
          <button type="button" aria-pressed={period === 'all'} onClick={() => setPeriod('all')}>All time</button>
        </div>

        {error === 'creators' ? (
          <div className="kkk-note"><b>The leaderboard is for KleanKrew creators.</b> <Link to="/krew">Find out how to join.</Link></div>
        ) : error === 'off' ? (
          <div className="kkk-note"><b>The KleanKrew opens soon.</b></div>
        ) : error ? (
          <div className="kkk-note">We couldn&apos;t load the leaderboard. Please try again.</div>
        ) : !data ? (
          <div className="kkac-skel" style={{ height: 260, marginTop: 20 }} aria-busy="true" />
        ) : (
          <>
            {data.me ? (
              <div className="kklb-me"><span>You&apos;re</span><b>#{data.me.rank}</b><span>of {data.total_creators} · {data.me.points} points · {data.me.pairs} pairs</span></div>
            ) : data.is_creator && data.my_username ? (
              <div className="kklb-me"><span>@{data.my_username}: no points {period === 'month' ? 'this month' : 'yet'}. Your next delivered order puts you on the board.</span></div>
            ) : data.is_creator ? (
              <div className="kklb-me"><span>Pick a username on your <Link to="/krew/dashboard">dashboard</Link> to appear on the board.</span></div>
            ) : null}

            {rows.length === 0 ? (
              <div className="kkk-note">No points {period === 'month' ? `in ${monthName}` : ''} yet. The first creator to bring in a delivered order takes the top spot.</div>
            ) : (
              <>
                <div className="kklb-podium">
                  {top.map((r) => (
                    <div key={r.username} className={`kklb-pod r${r.rank}`}>
                      <div className="place">#{r.rank}</div>
                      <div className="who">@{r.username}</div>
                      <div className="pts">{r.points} points · {r.tier_name}</div>
                    </div>
                  ))}
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="kklb-list">
                    <caption className="kkac-help" style={{ textAlign: 'left', padding: '10px 12px', captionSide: 'top' }}>{period === 'month' ? monthName : 'All time'} · {data.total_creators} {data.total_creators === 1 ? 'creator' : 'creators'} on the board</caption>
                    <thead><tr><th className="n">#</th><th>Creator</th><th className="tier">Tier</th><th className="n">Pairs</th><th className="n">Points</th></tr></thead>
                    <tbody>{rows.map((r) => (
                      <tr key={r.username} className={r.me ? 'me' : ''}><td className="n">{r.rank}</td><td className="kklb-user">@{r.username}{r.me ? ' (you)' : ''}</td><td className="tier">{r.tier_name}</td><td className="n">{r.pairs}</td><td className="n">{r.points}</td></tr>
                    ))}</tbody>
                  </table>
                </div>
              </>
            )}
            <p className="kkac-help" style={{ marginTop: 14 }}>Points aren&apos;t money and don&apos;t change what you earn. Cancelled or refunded orders lose their points. <Link to="/krew/guide">How the leaderboard works</Link></p>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}
