// KleanKrew: the creator programme. What creators earn, the rules, and the application.
import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import Footer from '../components/Footer';
import { ACCOUNT_CSS } from '../components/AccountShell';
import { AuthContext } from '../context/AuthContext';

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
  @media (max-width:760px){.kkk-three,.kkk-tiers{grid-template-columns:1fr}.kkk-tiers div{border-right:0;border-bottom:1px solid var(--line)}.kkac-two{grid-template-columns:1fr}}
`;

const PLATFORMS = [['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['x', 'X'], ['youtube', 'YouTube'], ['snapchat', 'Snapchat'], ['other', 'Other']];

function ApplyForm({ program, onDone }) {
  const { user } = useContext(AuthContext);
  const [f, setF] = useState({
    full_name: [user?.first_name, user?.last_name].filter(Boolean).join(' '), phone: user?.phone_number || '',
    city: 'Accra', pathway: 'creator', platform: 'instagram', handle: '', followers: '', link: '', why: '', agree: false,
  });
  const [state, setState] = useState({ busy: false, error: '' });
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!f.full_name.trim() || !f.phone.trim() || !f.handle.trim()) { setState({ busy: false, error: 'Add your name, phone and your main handle.' }); return; }
    if (!f.agree) { setState({ busy: false, error: 'Please accept the KleanKrew terms.' }); return; }
    setState({ busy: true, error: '' });
    try {
      await api.post('/api/krew/apply/', {
        full_name: f.full_name, phone: f.phone, city: f.city, pathway: f.pathway, why: f.why,
        handles: [{ platform: f.platform, handle: f.handle, followers: Number(f.followers) || null }],
        sample_links: f.link ? [f.link] : [], agree: true,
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
      <div className="kkac-field"><label htmlFor="kr-why">Why KleanKickx? <i>optional</i></label>
        <textarea id="kr-why" value={f.why} onChange={set('why')} rows={3} style={{ border: '1.5px solid var(--line)', padding: 12, font: 'inherit', fontSize: 16 }} /></div>
      <label className="kkk-check"><input type="checkbox" checked={f.agree} onChange={set('agree')} />
        <span>I agree to the KleanKrew terms: I&apos;ll say clearly that I earn from my link (#ad or &ldquo;KleanKrew partner&rdquo;), I won&apos;t use my own code or fake accounts, and payouts go to the Mobile Money number above.</span></label>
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

  return (
    <div className="kkac">
      <style>{ACCOUNT_CSS + KREW_CSS}</style>
      <section className="kkk-hero">
        <div className="kkac-wrap">
          <p className="kkac-eyebrow">KleanKrew creator programme</p>
          <h1>Share the Klean. <span>Get paid.</span></h1>
          <p>Send people to KleanKickx with your link or code. Earn {p.first_order_rate || 15}% of their first order and {p.repeat_rate || 10}% of every order for {p.window_days || 90} days, paid to Mobile Money every month. Plus free Kleans for your own pairs.</p>
          <div className="kkk-cta">
            <a className="kkac-btn go" href="#apply">Apply now <span className="ar" aria-hidden="true">→</span></a>
            {isAuthenticated && <Link className="kkac-btn" to="/krew/dashboard">My dashboard</Link>}
          </div>
        </div>
      </section>
      <div className="kkac-wrap">
        <h2 className="kkk-h2">How you earn</h2>
        <div className="kkk-three">
          <div className="kkk-box"><b>{p.first_order_rate || 15}%</b><h3>Their first order</h3><p>When someone new pays for their first Klean through your link or code.</p></div>
          <div className="kkk-box"><b>{p.repeat_rate || 10}%</b><h3>Every order for {p.window_days || 90} days</h3><p>Each time they come back in those {p.window_days || 90} days. They stay yours: we never move them to another creator.</p></div>
          <div className="kkk-box"><b>₵{Number(p.min_payout || 50).toFixed(0)}</b><h3>Monthly payouts</h3><p>To your Mobile Money by the 10th once you have ₵{Number(p.min_payout || 50).toFixed(0)} or more. Or turn earnings into Klean credit, cedi for cedi.</p></div>
        </div>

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
          <li>We pay on what they pay for Kleans after discounts and credit. Pickup and delivery aren&apos;t included.</li>
          <li>Commission shows as pending when they pay, and is approved {p.approval_days || 7} days after their pairs are delivered. Refunds reduce it.</li>
          <li>No commission on free orders, your own orders, duplicate accounts or partner orders.</li>
          <li>Say clearly that you earn from your link. Questions about a payment? Raise it within 30 days and we&apos;ll answer within 2 working days.</li>
        </ul>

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
        ) : pending ? (
          <div className="kkk-note" role="status"><b>Thanks, we&apos;ve got your application.</b> We&apos;ll email you within 5 working days.</div>
        ) : me?.application?.status === 'rejected' ? (
          <div className="kkk-note">We couldn&apos;t offer you a place this time. You&apos;re welcome to apply again in 3 months.</div>
        ) : (
          <ApplyForm program={program} onDone={() => setSent(true)} />
        )}
      </div>
      <Footer />
    </div>
  );
}
