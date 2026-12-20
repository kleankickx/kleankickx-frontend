// KleanKrew creator dashboard: link and code, earnings, last 30 days, leaderboard, free pairs, wallet and payouts.
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import Footer from '../components/Footer';
import { ACCOUNT_CSS } from '../components/AccountShell';

const CSS = `
  .kkkd-link{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:6px}
  .kkkd-code{font-family:var(--display);font-size:44px;line-height:1;letter-spacing:.04em}
  .kkkd-url{flex:1;min-width:0;padding:12px;border:1.5px solid var(--line);background:var(--paper);font-family:var(--mono);font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .kkkd-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
  .kkkd-stat{background:#fff;border:1px solid var(--line);padding:16px;min-width:0}
  .kkkd-stat b{display:block;font-family:var(--display);font-weight:400;font-size:38px;line-height:1;font-variant-numeric:tabular-nums}
  .kkkd-stat b.g{color:var(--green)}
  .kkkd-stat span{display:block;margin-top:6px;font-size:13px;color:var(--muted)}
  .kkkd-table{width:100%;border-collapse:collapse;font-size:14px}
  .kkkd-table th{text-align:left;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);padding:6px 8px 8px 0;border-bottom:1px solid var(--line)}
  .kkkd-table td{padding:10px 8px 10px 0;border-bottom:1px solid var(--line)}
  .kkkd-table td.n,.kkkd-table th.n{text-align:right;font-variant-numeric:tabular-nums}
  .kkkd-wrap{overflow-x:auto}
  .kkkd-bar{height:8px;background:var(--line);margin-top:10px}
  .kkkd-bar i{display:block;height:100%;background:var(--green)}
  .kkkd-pill{display:inline-block;padding:2px 8px;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;border:1px solid currentColor}
  .kkkd-pill.approved,.kkkd-pill.paid{color:var(--green)}
  .kkkd-pill.pending,.kkkd-pill.prepared{color:var(--amber)}
  .kkkd-pill.held,.kkkd-pill.failed{color:var(--red)}
  select.kkkd-sel{flex:1;border:0;outline:0;background:transparent;font:inherit;font-size:16px;padding:0 10px}
  @media (max-width:860px){.kkkd-stats{grid-template-columns:1fr 1fr}}
  @media (max-width:760px){.kkac-two{grid-template-columns:1fr}}
`;

function UsernameForm({ current, onSaved }) {
  const [name, setName] = useState(current || '');
  const [msg, setMsg] = useState({ ok: true, text: '' });
  const save = async (e) => {
    e.preventDefault();
    try { const { data } = await api.patch('/api/krew/me/username/', { username: name }); onSaved(data); setMsg({ ok: true, text: 'Saved.' }); }
    catch (err) { setMsg({ ok: false, text: err.response?.data?.error || 'Could not save that.' }); }
  };
  return (
    <form onSubmit={save} className="kkac-actions" style={{ marginTop: 10 }}>
      <div className="kkac-input" style={{ flex: 1, minWidth: 140 }}><span className="pre">@</span>
        <input aria-label="Leaderboard username" value={name} onChange={(e) => setName(e.target.value)} maxLength={21} autoCapitalize="none" spellCheck={false} /></div>
      <button type="submit" className="kkac-btn" disabled={!name.trim() || name.trim() === current}>{current ? 'Change' : 'Save'}</button>
      {msg.text && <p className={`kkac-help${msg.ok ? '' : ' err'}`} role="status" style={{ width: '100%', margin: 0 }}>{msg.text}</p>}
    </form>
  );
}

function TermsBanner({ onSaved }) {
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState('');
  const accept = async () => {
    try { const { data } = await api.post('/api/krew/me/terms/', { agree }); onSaved(data); }
    catch (e) { setErr(e.response?.data?.error || 'Could not save. Please try again.'); }
  };
  return (
    <section className="kkac-card" style={{ border: '2px solid var(--amber)', marginTop: 18 }} aria-labelledby="kd-terms">
      <div className="kkac-card-head"><h2 id="kd-terms">We&apos;ve updated the Creator Agreement</h2></div>
      <p className="kkac-help" style={{ marginTop: 0 }}>Please read the <Link to="/krew/terms" target="_blank" rel="noopener" className="kkac-inline-link">new version</Link> and tick to accept it. Nothing you&apos;ve earned changes.</p>
      <label className="kkac-help" style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginTop: 10, color: 'inherit' }}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 3, width: 18, height: 18 }} />
        <span>I have read and agree to the <Link to="/krew/terms" target="_blank" rel="noopener" className="kkac-inline-link">KleanKrew Creator Agreement</Link>. Ticking this box is my signature.</span></label>
      <div className="kkac-actions" style={{ marginTop: 10 }}><button type="button" className="kkac-btn go" disabled={!agree} onClick={accept}>Accept</button>{err && <span className="kkac-help err" role="alert">{err}</span>}</div>
    </section>
  );
}

const cedi = (s) => `₵${Number(s || 0).toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const day = (iso) => (iso ? new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : '—');
const STATUS = { pending: 'Pending', approved: 'Approved', held: 'In review', paid: 'Paid', prepared: 'Sending', failed: 'Failed' };

function MomoForm({ momo, onSaved }) {
  const [f, setF] = useState({ momo_number: momo.number || '', momo_network: momo.network || 'mtn', momo_name: momo.name || '' });
  const [msg, setMsg] = useState('');
  const save = async (e) => {
    e.preventDefault();
    setMsg('');
    try { const { data } = await api.patch('/api/krew/me/', f); onSaved(data); setMsg('Saved.'); }
    catch (err) { setMsg(Object.values(err.response?.data || {}).flat()[0] || 'Could not save.'); }
  };
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  return (
    <form onSubmit={save}>
      <div className="kkac-field"><label htmlFor="mm-net">Network</label><div className="kkac-input">
        <select id="mm-net" className="kkkd-sel" value={f.momo_network} onChange={set('momo_network')}>
          <option value="mtn">MTN MoMo</option><option value="telecel">Telecel Cash</option><option value="at">AT Money</option>
        </select></div></div>
      <div className="kkac-field"><label htmlFor="mm-num">Number</label><div className="kkac-input"><input id="mm-num" value={f.momo_number} onChange={set('momo_number')} inputMode="tel" /></div></div>
      <div className="kkac-field"><label htmlFor="mm-name">Name on the account</label><div className="kkac-input"><input id="mm-name" value={f.momo_name} onChange={set('momo_name')} /></div></div>
      <div className="kkac-actions"><button type="submit" className="kkac-btn">Save</button>{msg && <span className="kkac-help" role="status">{msg}</span>}</div>
    </form>
  );
}

export default function KrewDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState('');
  const [amount, setAmount] = useState('');
  const [convertMsg, setConvertMsg] = useState({ ok: false, text: '' });

  const load = useCallback(() => {
    setError(false);
    api.get('/api/krew/me/').then(({ data: d }) => setData(d)).catch(() => setError(true));
  }, []);
  useEffect(load, [load]);

  const copy = async (text, what) => {
    try { await navigator.clipboard.writeText(text); setCopied(what); setTimeout(() => setCopied(''), 2000); } catch { /* */ }
  };
  const share = async (link) => {
    const text = 'I get my sneakers Kleaned at KleanKickx. Book with my link:';
    if (navigator.share) { try { await navigator.share({ title: 'KleanKickx', text, url: link }); } catch { /* cancelled */ } }
    else window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${link}`)}`, '_blank', 'noopener');
  };
  const convert = async (e) => {
    e.preventDefault();
    try {
      const { data: d } = await api.post('/api/krew/me/convert/', { amount });
      setData(d); setAmount(''); setConvertMsg({ ok: true, text: `Done. ₵${Number(amount).toFixed(2)} is now Klean credit, ready at checkout.` });
    } catch (err) { setConvertMsg({ ok: false, text: err.response?.data?.error || 'Could not convert that.' }); }
  };

  if (error) {
    return (
      <div className="kkac"><style>{ACCOUNT_CSS + CSS}</style><div className="kkac-wrap">
        <header className="kkac-hero"><div><h1>KleanKrew</h1><p className="sub">We couldn&apos;t load your dashboard.</p></div></header>
        <div className="kkac-actions" style={{ marginTop: 20 }}><button type="button" className="kkac-btn" onClick={load}>Try again</button></div>
      </div></div>
    );
  }
  if (!data) return <div className="kkac"><style>{ACCOUNT_CSS + CSS}</style><div className="kkac-wrap" aria-busy="true"><div className="kkac-skel" style={{ height: 300, marginTop: 40 }} /></div></div>;
  if (!data.creator) {
    return (
      <div className="kkac"><style>{ACCOUNT_CSS + CSS}</style><div className="kkac-wrap">
        <header className="kkac-hero"><div><p className="kkac-eyebrow">KleanKrew</p><h1>Not in the Krew yet</h1>
          <p className="sub">{data.application ? "We're reviewing your application. We'll email you." : 'Apply to get your own link and code.'}</p></div></header>
        <div className="kkac-actions" style={{ marginTop: 20 }}><Link className="kkac-btn go" to="/krew#apply">{data.application ? 'See the programme' : 'Apply'} <span className="ar" aria-hidden="true">→</span></Link></div>
      </div><Footer /></div>
    );
  }

  const c = data.creator;
  const b = data.balances;
  const tp = data.tier_progress;
  const suspended = c.status !== 'active';
  const st = data.standing || {};
  const perf = data.performance || {};
  return (
    <div className="kkac">
      <style>{ACCOUNT_CSS + CSS}</style>
      <div className="kkac-wrap">
        <header className="kkac-hero">
          <div>
            <p className="kkac-eyebrow">KleanKrew · {c.tier_name}</p>
            <h1>Hi, {c.display_name.split(' ')[0]}</h1>
            <p className="sub">{suspended ? 'Your account is paused, so new referrals don\'t count right now. Email us if you think this is a mistake.'
              : `New customers get 20% off their first order with your link or code. You earn ${c.first_rate_bps / 100}% of that first order and ${c.repeat_rate_bps / 100}% of their orders for 90 days.`}</p>
          </div>
        </header>
        {data.terms && !data.terms.up_to_date && <TermsBanner onSaved={setData} />}

        <div className="kkac-grid">
          <div className="kkac-col">
            <section className="kkac-card" aria-labelledby="kd-link">
              <div className="kkac-card-head"><h2 id="kd-link">Your link and code</h2><span>Link counts for 30 days</span></div>
              <div className="kkkd-link">
                <span className="kkkd-code">{c.code}</span>
                <button type="button" className="kkac-btn" onClick={() => copy(c.code, 'code')}>{copied === 'code' ? 'Copied' : 'Copy code'}</button>
              </div>
              <div className="kkkd-link" style={{ marginTop: 12 }}>
                <span className="kkkd-url">{c.link}</span>
                <button type="button" className="kkac-btn" onClick={() => copy(c.link, 'link')}>{copied === 'link' ? 'Copied' : 'Copy link'}</button>
                <button type="button" className="kkac-btn go" onClick={() => share(c.link)}>Share</button>
              </div>
            </section>

            <div className="kkkd-stats">
              <div className="kkkd-stat"><b className="g">{cedi(b.available)}</b><span>Ready to pay out</span></div>
              <div className="kkkd-stat"><b>{cedi(b.pending)}</b><span>Pending (approved 7 days after delivery)</span></div>
              <div className="kkkd-stat"><b>{cedi(b.paid)}</b><span>Paid to you</span></div>
              <div className="kkkd-stat"><b>{data.referral_count}</b><span>{data.referral_count === 1 ? 'Person' : 'People'} you brought</span></div>
            </div>
            <section className="kkac-card" aria-labelledby="kd-30">
              <div className="kkac-card-head"><h2 id="kd-30">Your last {perf.days || 30} days</h2><span>Next review {day(perf.next_review)}</span></div>
              <div className="kkkd-stats">
                <div className="kkkd-stat"><b>{perf.clicks ?? 0}</b><span>Link taps</span></div>
                <div className="kkkd-stat"><b className="g">{perf.new_customers ?? 0}</b><span>New paying customers</span></div>
                <div className="kkkd-stat"><b>{perf.orders ?? 0}</b><span>Orders you earned on</span></div>
                <div className="kkkd-stat"><b>{perf.pairs ?? 0}</b><span>Pairs Kleaned</span></div>
              </div>
              <p className="kkac-help" style={{ marginTop: 10 }}>{perf.meets_bar
                ? 'You’re on track for your 30-day review. Keep creating.'
                : 'Every 30 days we review how it’s going. One new paying customer in 30 days is the usual bar, so share your link and use your free Kleans to create.'} <Link to="/krew/guide">How the review works</Link></p>
            </section>

            {Number(b.held) !== 0 && <p className="kkac-help">{cedi(b.held)} is being checked by our team (for example a possible duplicate account).</p>}

            <section className="kkac-card" aria-labelledby="kd-refs">
              <div className="kkac-card-head"><h2 id="kd-refs">Your referrals</h2><span>Names shortened for privacy</span></div>
              {data.referrals.length === 0 ? <p className="kkac-help">No one yet. Share your link and your first referral shows here once they pay.</p> : (
                <div className="kkkd-wrap"><table className="kkkd-table">
                  <thead><tr><th>Name</th><th>Joined</th><th>Earning until</th><th className="n">Orders</th><th className="n">You earned</th></tr></thead>
                  <tbody>{data.referrals.map((r, i) => (
                    <tr key={i}><td>{r.name}</td><td>{day(r.joined)}</td><td>{day(r.window_ends)}</td><td className="n">{r.orders}</td><td className="n">{cedi(r.earned)}</td></tr>
                  ))}</tbody>
                </table></div>
              )}
            </section>

            <section className="kkac-card" aria-labelledby="kd-act">
              <div className="kkac-card-head"><h2 id="kd-act">Activity</h2><span>Every cedi, in order</span></div>
              {data.entries.length === 0 ? <p className="kkac-help">Nothing yet.</p> : (
                <div className="kkkd-wrap"><table className="kkkd-table">
                  <thead><tr><th>Date</th><th>What</th><th>Status</th><th className="n">Amount</th></tr></thead>
                  <tbody>{data.entries.map((e, i) => (
                    <tr key={i}><td>{day(e.created_at)}</td><td>{e.label}</td>
                      <td><span className={`kkkd-pill ${e.status}`}>{STATUS[e.status] || e.status}</span></td><td className="n">{cedi(e.amount)}</td></tr>
                  ))}</tbody>
                </table></div>
              )}
            </section>
          </div>

          <aside className="kkac-col">
            <section className="kkac-card" aria-labelledby="kd-lb">
              <div className="kkac-card-head"><h2 id="kd-lb">Leaderboard</h2><span>{st.points_per_pair || 10} points a pair</span></div>
              {c.username ? (
                <>
                  <p style={{ margin: 0, fontSize: 16 }}><b style={{ fontSize: 28 }}>{st.rank_month ? `#${st.rank_month}` : '—'}</b> this month{st.rank_month ? ` of ${st.creators_month}` : ''}</p>
                  <p className="kkac-help" style={{ marginTop: 6 }}>{st.points_month || 0} points this month · {st.points_all || 0} all time{st.rank_all ? ` (#${st.rank_all})` : ''}</p>
                </>
              ) : <p className="kkac-help" style={{ marginTop: 0 }}>Pick a username to appear on the leaderboard. Other creators see it, never your real name.</p>}
              <UsernameForm current={c.username} onSaved={setData} />
              <div className="kkac-actions" style={{ marginTop: 12 }}><Link className="kkac-btn" to="/krew/leaderboard">See the leaderboard</Link></div>
            </section>

            <section className="kkac-card" aria-labelledby="kd-perks">
              <div className="kkac-card-head"><h2 id="kd-perks">Free pairs</h2><span>{c.tier_name}</span></div>
              <p style={{ margin: 0, fontSize: 16 }}><b style={{ fontSize: 28 }}>{data.perks.pairs_left}</b> of {data.perks.pairs_per_month} left this month</p>
              <p className="kkac-help" style={{ marginTop: 8 }}>Use them to create content: each is a Standard Klean, ready as credit at checkout. They reset on the 1st and don&apos;t roll over.</p>
              {tp.next && (
                <>
                  <div className="kkkd-bar" role="progressbar" aria-valuemin={0} aria-valuemax={tp.next.at} aria-valuenow={tp.paying_referrals_90d} aria-label={`Progress to ${tp.next.name}`}>
                    <i style={{ width: `${Math.min(100, (tp.paying_referrals_90d / tp.next.at) * 100)}%` }} />
                  </div>
                  <p className="kkac-help" style={{ marginTop: 8 }}>{tp.next.to_go} more paying {tp.next.to_go === 1 ? 'referral' : 'referrals'} in 90 days for {tp.next.name} (4 free pairs a month).</p>
                </>
              )}
              <div className="kkac-actions" style={{ marginTop: 12 }}><Link className="kkac-btn go" to="/services">Book a Klean</Link></div>
            </section>

            <section className="kkac-card" aria-labelledby="kd-credit">
              <div className="kkac-card-head"><h2 id="kd-credit">Spend on Kleans</h2></div>
              <p className="kkac-help" style={{ marginTop: 0 }}>Your earnings are yours: withdraw them below, or turn any amount into Klean credit, cedi for cedi.</p>
              <form onSubmit={convert} className="kkac-actions" style={{ marginTop: 10 }}>
                <div className="kkac-input" style={{ flex: 1, minWidth: 120 }}><span className="pre">₵</span>
                  <input aria-label="Amount to convert" value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" placeholder={Number(b.available).toFixed(2)} /></div>
                <button type="submit" className="kkac-btn" disabled={!amount}>Convert</button>
              </form>
              {convertMsg.text && <p className={`kkac-help${convertMsg.ok ? '' : ' err'}`} role="status" style={{ marginTop: 8 }}>{convertMsg.text}</p>}
            </section>

            <section className="kkac-card" aria-labelledby="kd-momo">
              <div className="kkac-card-head"><h2 id="kd-momo">Withdraw to Mobile Money</h2><span>Monthly, from {cedi(data.min_payout)}</span></div>
              <MomoForm momo={c.momo} onSaved={setData} />
              {data.payouts.length > 0 && (
                <table className="kkkd-table" style={{ marginTop: 14 }}><tbody>
                  {data.payouts.map((p, i) => <tr key={i}><td>{p.period}</td><td><span className={`kkkd-pill ${p.status}`}>{STATUS[p.status]}</span></td><td className="n">{cedi(p.amount)}</td></tr>)}
                </tbody></table>
              )}
            </section>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}
