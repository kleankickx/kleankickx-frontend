// KleanKrew: the creator programme. What creators earn, the rules, and the application.
import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import Footer from '../components/Footer';
import { ACCOUNT_CSS } from '../components/AccountShell';
import { AuthContext } from '../context/AuthContext';
import { AGREEMENT_VERSION } from '../content/krewAgreement';

export const KREW_CSS = `
  .kkk-hero{background:var(--ink);color:#F2F5F0;padding:40px 0 34px}
  .kkk-hero .kkac-wrap{padding-bottom:0}
  .kkk-hero h1{margin:8px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(52px,9vw,120px);line-height:.86}
  .kkk-hero h1 span{color:#4CB84C}
  .kkk-hero p{margin:14px 0 0;max-width:52ch;font-size:18px;line-height:1.5;color:#C9D1C7}
  .kkk-hero .kkac-eyebrow{color:#4CB84C}
  .kkk-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
  .kkk-cta .kkac-btn{border-color:#F2F5F0;color:#F2F5F0}
  .kkk-cta .kkac-btn.go{border-color:#1A7A1A;color:#fff}
  .kkk-h2{margin:40px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(34px,5vw,54px);line-height:.95}
  .kkk-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:18px}
  .kkk-box{background:#fff;border:1px solid var(--line);padding:20px;min-width:0}
  .kkk-box b{display:block;font-family:var(--display);font-weight:400;font-size:48px;line-height:1;color:var(--green)}
  .kkk-box h3{margin:6px 0 0;font-size:17px}
  .kkk-box p{margin:6px 0 0;font-size:14.5px;line-height:1.5;color:var(--muted)}
  .kkk-tiers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin-top:18px;border:2px solid var(--ink)}
  .kkk-tiers div{padding:18px;border-right:1px solid var(--line);background:#fff}
  .kkk-tiers div:last-child{border-right:0;background:var(--ink);color:#F2F5F0}
  .kkk-tiers h3{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px}
  .kkk-tiers p{margin:6px 0 0;font-size:14px}
  .kkk-tiers strong{display:block;margin-top:10px;font-size:22px}
  .kkk-rules{list-style:disc;margin:16px 0 0;padding-left:20px;font-size:15px;line-height:1.7;color:var(--muted);max-width:75ch}
  .kkk-form{max-width:680px;margin-top:18px;background:#fff;border:1px solid var(--line);padding:22px}
  .kkk-check{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;line-height:1.45;margin:6px 0 16px}
  .kkk-check input{margin-top:3px;width:18px;height:18px;accent-color:var(--green)}
  .kkk-note{border:2px solid var(--green);background:var(--tint);padding:18px;max-width:680px;margin-top:18px}
  select.kkk-sel{flex:1;border:0;outline:0;background:transparent;font:inherit;font-size:16px;padding:0 10px}
  .kkk-why{margin-top:0;padding:44px 0 8px}
  .kkk-why blockquote{margin:0;max-width:62ch;font-size:clamp(19px,2.3vw,23px);line-height:1.55;font-weight:500}
  .kkk-why blockquote p{margin:0 0 14px}
  .kkk-why blockquote p:last-child{margin-bottom:0}
  .kkk-why strong{color:var(--green)}
  .kkk-why cite{display:block;margin-top:16px;font-style:normal;font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
  .kkk-four{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:18px}
  .kkk-avail{margin-top:6px;font-size:13px}
  .kkk-avail.ok{color:var(--green)}
  .kkk-avail.no{color:var(--red)}
  @media (max-width:960px){.kkk-four{grid-template-columns:1fr 1fr}}
  @media (max-width:520px){.kkk-four{grid-template-columns:1fr}}
  @media (max-width:760px){.kkk-three,.kkk-tiers{grid-template-columns:1fr}.kkk-tiers div{border-right:0;border-bottom:1px solid var(--line)}.kkac-two{grid-template-columns:1fr}}
`;

const PLATFORMS = [['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['x', 'X'], ['youtube', 'YouTube'], ['snapchat', 'Snapchat'], ['other', 'Other']];

function ApplyForm({ program, onDone }) {
  const { user } = useContext(AuthContext);
  const [f, setF] = useState({
    full_name: [user?.first_name, user?.last_name].filter(Boolean).join(' '), phone: user?.phone_number || '',
    city: 'Accra', pathway: 'creator', platform: 'instagram', handle: '', followers: '', link: '', why: '', username: '', agree: false,
  });
  const [avail, setAvail] = useState({ checked: '', ok: null, text: '' });
  useEffect(() => {
    const name = f.username.trim().replace(/^@/, '');
    if (name.length < 3) { setAvail({ checked: '', ok: null, text: '' }); return undefined; }
    const t = setTimeout(() => {
      api.get('/api/krew/me/username/', { params: { username: name } })
        .then(({ data }) => setAvail({ checked: name, ok: data.available, text: data.available ? `@${data.username} is free.` : data.error }))
        .catch(() => setAvail({ checked: '', ok: null, text: '' }));
    }, 400);
    return () => clearTimeout(t);
  }, [f.username]);
  const [state, setState] = useState({ busy: false, error: '' });
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!f.full_name.trim() || !f.phone.trim() || !f.handle.trim()) { setState({ busy: false, error: 'Add your name, phone and your main handle.' }); return; }
    if (f.username.trim().replace(/^@/, '').length < 3) { setState({ busy: false, error: 'Pick a username for the leaderboard.' }); return; }
    if (avail.ok === false) { setState({ busy: false, error: avail.text }); return; }
    if (!f.agree) { setState({ busy: false, error: 'Please tick the box to accept the KleanKrew Creator Agreement.' }); return; }
    setState({ busy: true, error: '' });
    try {
      await api.post('/api/krew/apply/', {
        full_name: f.full_name, phone: f.phone, city: f.city, pathway: f.pathway, why: f.why,
        handles: [{ platform: f.platform, handle: f.handle, followers: Number(f.followers) || null }],
        sample_links: f.link ? [f.link] : [], username: f.username.trim(), agree: true,
      });
      onDone();
    } catch (err) {
      const d = err.response?.data || {};
      setState({ busy: false, error: d.error || Object.values(d).flat()[0] || 'Could not send that. Please try again.' });
    }
  };

  return (
    <form className="kkk-form" onSubmit={submit} noValidate>
      <div className="kkac-two">
        <div className="kkac-field"><label htmlFor="kr-name">Full name</label><div className="kkac-input"><input id="kr-name" value={f.full_name} onChange={set('full_name')} autoComplete="name" /></div></div>
        <div className="kkac-field"><label htmlFor="kr-phone">Mobile Money number</label><div className="kkac-input"><input id="kr-phone" value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" /></div></div>
      </div>
      <div className="kkac-two">
        <div className="kkac-field"><label htmlFor="kr-path">I want to join as</label><div className="kkac-input">
          <select id="kr-path" className="kkk-sel" value={f.pathway} onChange={set('pathway')}>
            {(program?.pathways || []).filter((p) => p.value !== 'elite').map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select></div></div>
        <div className="kkac-field"><label htmlFor="kr-city">City</label><div className="kkac-input"><input id="kr-city" value={f.city} onChange={set('city')} /></div></div>
      </div>
      <div className="kkac-two">
        <div className="kkac-field"><label htmlFor="kr-plat">Main platform</label><div className="kkac-input">
          <select id="kr-plat" className="kkk-sel" value={f.platform} onChange={set('platform')}>
            {PLATFORMS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select></div></div>
        <div className="kkac-field"><label htmlFor="kr-handle">Handle</label><div className="kkac-input"><input id="kr-handle" value={f.handle} onChange={set('handle')} placeholder="@yourname" /></div></div>
      </div>
      <div className="kkac-two">
        <div className="kkac-field"><label htmlFor="kr-fol">Followers <i>roughly</i></label><div className="kkac-input"><input id="kr-fol" value={f.followers} onChange={set('followers')} inputMode="numeric" /></div></div>
        <div className="kkac-field"><label htmlFor="kr-link">A post you&apos;re proud of <i>link</i></label><div className="kkac-input"><input id="kr-link" value={f.link} onChange={set('link')} inputMode="url" /></div></div>
      </div>
      <div className="kkac-field"><label htmlFor="kr-user">Leaderboard username</label><div className="kkac-input"><span className="pre">@</span><input id="kr-user" value={f.username} onChange={set('username')} autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={21} aria-describedby="kr-user-help" /></div>
        <p id="kr-user-help" className={`kkk-avail${avail.ok === true ? ' ok' : avail.ok === false ? ' no' : ''}`} role="status">{avail.text || '3 to 20 letters, numbers or underscores. Other creators see this, never your real name.'}</p></div>
      <div className="kkac-field"><label htmlFor="kr-why">Why KleanKickx? <i>optional</i></label>
        <textarea id="kr-why" value={f.why} onChange={set('why')} rows={3} style={{ border: '1.5px solid var(--line)', padding: 12, font: 'inherit', fontSize: 16 }} /></div>
      <label className="kkk-check"><input type="checkbox" checked={f.agree} onChange={set('agree')} />
        <span>I have read and agree to the <Link to="/krew/terms" target="_blank" rel="noopener">KleanKrew Creator Agreement</Link> (version {program?.terms_version || AGREEMENT_VERSION}), including how content I make with KleanKickx is shared and used. Ticking this box is my signature.</span></label>
      {state.error && <p className="kkac-help err" role="alert">{state.error}</p>}
      <button type="submit" className="kkac-btn go" disabled={state.busy}>{state.busy ? 'Sending…' : 'Send application'} <span className="ar" aria-hidden="true">→</span></button>
      <p className="kkac-help" style={{ marginTop: 10 }}>We read every application and reply within 5 working days.</p>
    </form>
  );
}

export default function Krew() {
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const [program, setProgram] = useState(null);
  const [me, setMe] = useState(null);
  const [sent, setSent] = useState(false);

  useEffect(() => { api.get('/api/krew/program/').then(({ data }) => setProgram(data)).catch(() => setProgram({ enabled: false })); }, []);
  useEffect(() => {
    if (!isAuthenticated || !program?.enabled) return;
    api.get('/api/krew/me/').then(({ data }) => {
      if (data.creator) navigate('/krew/dashboard', { replace: true });
      else setMe(data);
    }).catch(() => {});
  }, [isAuthenticated, program?.enabled, navigate]);

  const p = program || {};
  const tiers = p.tiers || [
    { name: 'Krew', referrals: '0–9', free_pairs: 2 }, { name: 'Krew Pro', referrals: '10–24', free_pairs: 4 },
    { name: 'Elite', referrals: 'Invite only', free_pairs: 6 }];
  const pending = ['submitted', 'waitlisted'].includes(me?.application?.status) || sent;
  const waitlisted = me?.application?.status === 'waitlisted' && !sent;
  // After a rejection there is a wait (90 days by default); the server says until when.
  const againISO = me?.application?.status === 'rejected' ? me.application.reapply_from : null;
  const againDate = againISO ? new Date(`${againISO}T00:00:00`) : null;
  const mustWait = againDate && againDate > new Date();

  return (
    <div className="kkac">
      <style>{ACCOUNT_CSS + KREW_CSS}</style>
      <section className="kkk-hero">
        <div className="kkac-wrap">
          <p className="kkac-eyebrow">KleanKrew creator programme</p>
          <h1>Create the change. <span>Share in it.</span></h1>
          <p>Put your link in your bio and create your way. Earn {p.first_order_rate || 15}% of a new customer&apos;s first order and {p.repeat_rate || 10}% of every order for {p.window_days || 90} days. Your followers get {p.customer_discount || 20}% off their first order. Withdraw to Mobile Money or spend it on Kleans. Plus free Kleans every month to create with.</p>
          <div className="kkk-cta">
            <a className="kkac-btn go" href="#apply">Apply now <span className="ar" aria-hidden="true">→</span></a>
            <Link className="kkac-btn" to="/krew/guide">Creator guide</Link>
            {isAuthenticated && <Link className="kkac-btn" to="/krew/dashboard">My dashboard</Link>}
          </div>
        </div>
      </section>
      <div className="kkac-wrap">
        <section className="kkk-why" aria-labelledby="kkk-why-h">
          <h2 className="kkk-h2" id="kkk-why-h" style={{ marginTop: 0 }}>Why creators</h2>
          <blockquote style={{ marginTop: 18 }}>
            <p>We believe creators shape ideas and drive real, systemic change. We&apos;re on a journey to change how fashion waste is handled in Africa, and creators are a big part of that journey.</p>
            <p>We also believe creators deserve more. You deserve a share of everything you bring back, <strong>from impact to profit</strong>.</p>
            <p>If you&apos;ve found your way here as a creator, know that what you do goes far beyond the incentives. The real reward is the impact you bring to Ghana, to Africa and to the world, one pair kept in use at a time.</p>
            <cite>The KleanKickx team</cite>
          </blockquote>
        </section>

        <h2 className="kkk-h2">How it works</h2>
        <div className="kkk-four">
          <div className="kkk-box"><b>1</b><h3>Link in bio</h3><p>Get your personal link and code. Put the link in your bio. Anyone new who uses it gets {p.customer_discount || 20}% off their first order.</p></div>
          <div className="kkk-box"><b>2</b><h3>Create with free Kleans</h3><p>Use your free Kleans every month to make content. No scripts, no campaigns: your style.</p></div>
          <div className="kkk-box"><b>3</b><h3>Post your way</h3><p>Share when and how you like. Just label it #ad or &ldquo;KleanKrew partner&rdquo;.</p></div>
          <div className="kkk-box"><b>4</b><h3>Earn and climb</h3><p>Earn on every Klean you bring in and climb the creator leaderboard.</p></div>
        </div>

        <h2 className="kkk-h2">How you earn</h2>
        <div className="kkk-three">
          <div className="kkk-box"><b>{p.first_order_rate || 15}%</b><h3>Their first order</h3><p>When someone new pays for their first Klean through your link or code.</p></div>
          <div className="kkk-box"><b>{p.repeat_rate || 10}%</b><h3>Every order for {p.window_days || 90} days</h3><p>Each time they come back in those {p.window_days || 90} days. They stay yours: we never move them to another creator.</p></div>
          <div className="kkk-box"><b>₵{Number(p.min_payout || 50).toFixed(0)}</b><h3>Your wallet, your choice</h3><p>Withdraw to Mobile Money by the 10th of each month once you have ₵{Number(p.min_payout || 50).toFixed(0)} or more. Or spend it on Kleans, cedi for cedi.</p></div>
        </div>

        <h2 className="kkk-h2">The leaderboard</h2>
        <p className="kkac-help" style={{ fontSize: 16, maxWidth: '70ch', marginTop: 14 }}>Pick a username and earn <b>{p.points_per_pair || 10} points for every pair Kleaned</b> on orders you bring in. See who&apos;s leading this month and all time. The board shows usernames and points only, never names or earnings, and starts fresh on the 1st of every month.</p>

        <h2 className="kkk-h2">Free Kleans every month</h2>
        <div className="kkk-tiers">
          {tiers.map((t) => (
            <div key={t.name}><h3>{t.name}</h3><p>{t.referrals === 'Invite only' ? 'Invite only' : `${t.referrals} paying referrals in the last 90 days`}</p>
              <strong>{t.free_pairs} free pairs a month</strong></div>
          ))}
        </div>
        <p className="kkac-help" style={{ marginTop: 10 }}>Each free pair is a Standard Klean (upgrades pay the difference). Pickup and delivery are charged as usual. Unused pairs don&apos;t roll over. Your tier is checked every night.</p>

        <h2 className="kkk-h2">The rules, plainly</h2>
        <ul className="kkk-rules">
          <li>Your link counts for {p.link_days || 30} days after someone taps it. If they type a creator&apos;s code at checkout, the code wins.</li>
          <li>Only new customers count: people who haven&apos;t had a paid, completed Klean before.</li>
          <li>New customers who use your link or code get {p.customer_discount || 20}% off the Kleans on their first order. It doesn&apos;t add to other first-order offers: they get whichever saves more.</li>
          <li>We pay on what they pay for Kleans after discounts and credit. Pickup and delivery aren&apos;t included.</li>
          <li>Commission shows as pending when they pay, and is approved {p.approval_days || 7} days after their pairs are delivered. Refunds reduce it.</li>
          <li>No commission on free orders, your own orders, duplicate accounts or partner orders.</li>
          <li>Every {p.review_days || 30} days we look at your results together and decide whether to keep going. What you&apos;ve earned is always yours.</li>
          <li>KleanKrew is separate from Refer a Friend. Customers earn points with Refer a Friend; creators earn cash with KleanKrew.</li>
          <li>Say clearly that you earn from your link. Questions about a payment? Raise it within 30 days and we&apos;ll answer within 2 working days.</li>
        </ul>
        <p className="kkac-help" style={{ marginTop: 12 }}>Full details: <Link to="/krew/guide">creator guide</Link> · <Link to="/krew/terms">Creator Agreement</Link></p>

        <h2 className="kkk-h2" id="apply">Apply</h2>
        {program && !program.enabled ? (
          <div className="kkk-note"><b>Applications open soon.</b> Follow @kleankickx to hear first.</div>
        ) : !isAuthenticated ? (
          <div className="kkk-note">
            <p style={{ margin: 0 }}><b>Sign in or create an account to apply.</b> It&apos;s the account your earnings and free Kleans go to.</p>
            <div className="kkac-actions" style={{ marginTop: 12 }}>
              <Link className="kkac-btn go" to="/auth/login?continue=/krew%23apply">Sign in</Link>
              <Link className="kkac-btn" to="/auth/register?continue=/krew%23apply">Create account</Link>
            </div>
          </div>
        ) : waitlisted ? (
          <div className="kkk-note" role="status"><b>You&apos;re on the waitlist.</b> We&apos;ll email you as soon as a place opens. There&apos;s nothing more you need to do.</div>
        ) : pending ? (
          <div className="kkk-note" role="status"><b>Thanks, we&apos;ve got your application.</b> We&apos;ll email you within 5 working days.</div>
        ) : mustWait ? (
          <div className="kkk-note">We couldn&apos;t offer you a place this time. You&apos;re welcome to apply again from <b>{againDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</b>.</div>
        ) : (
          <ApplyForm program={program} onDone={() => setSent(true)} />
        )}
      </div>
      <Footer />
    </div>
  );
}
