// Sneaker care kits: waitlist. Tells us which kit and how often, before we stock them.
import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import Footer from '../components/Footer';
import { ACCOUNT_CSS } from '../components/AccountShell';
import { AuthContext } from '../context/AuthContext';
import { logPrompt } from '../utils/tracking';

const KITS = [
  { value: 'essentials', name: 'Essentials', has: ['Sneaker cleaner', 'Soft brush', 'Microfibre cloth'] },
  { value: 'care', name: 'Care', has: ['Everything in Essentials', 'Protect spray', 'Deodoriser'] },
  { value: 'pro', name: 'Pro', has: ['Everything in Care', 'Sole whitener', 'Spare laces', 'Travel case'] },
];
const FREQ = [['monthly', 'Every month'], ['bimonthly', 'Every 2 months'], ['quarterly', 'Every 3 months']];
const TYPES = ['Leather', 'Suede', 'Knit or mesh', 'Canvas', 'White soles'];

const CSS = `
  .kkkit-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:22px}
  .kkkit{position:relative;display:flex;flex-direction:column;gap:10px;text-align:left;background:#fff;border:1.5px solid var(--line);padding:18px;cursor:pointer;font:inherit;color:inherit;transition:border-color .2s,box-shadow .2s}
  .kkkit[aria-pressed="true"]{border-color:var(--ink);box-shadow:0 4px 0 0 var(--green)}
  .kkkit h3{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px;line-height:1}
  .kkkit ul{list-style:disc;margin:0;padding-left:18px;font-size:14.5px;color:var(--muted);line-height:1.6}
  .kkkit-form{max-width:640px;margin-top:28px}
  .kkkit-chips{display:flex;flex-wrap:wrap;gap:8px}
  .kkkit-chips button{border:1.5px solid var(--line);background:#fff;padding:9px 13px;font:inherit;font-size:14px;cursor:pointer;border-radius:2px}
  .kkkit-chips button[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:#fff}
  .kkkit-done{margin-top:28px;max-width:640px;border:2px solid var(--green);background:var(--tint);padding:22px}
  .kkkit-done h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:32px}
  @media (max-width:760px){.kkkit-grid{grid-template-columns:1fr}.kkac-two{grid-template-columns:1fr}}
`;

export default function Kits() {
  const { user } = useContext(AuthContext);
  const [kit, setKit] = useState('care');
  const [frequency, setFrequency] = useState('bimonthly');
  const [types, setTypes] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [state, setState] = useState({ busy: false, done: null, error: '' });

  useEffect(() => {
    if (user) setForm((f) => ({ name: f.name || [user.first_name, user.last_name].filter(Boolean).join(' '), email: f.email || user.email || '', phone: f.phone || user.phone_number || '' }));
  }, [user]);
  useEffect(() => { logPrompt('kit_waitlist', 'shown'); }, []);

  const toggle = (t) => setTypes((list) => (list.includes(t) ? list.filter((x) => x !== t) : [...list, t]));
  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) { setState({ busy: false, done: null, error: 'Add your name and email.' }); return; }
    setState({ busy: true, done: null, error: '' });
    const p = new URLSearchParams(window.location.search);
    try {
      const { data } = await api.post('/api/commerce/kit-waitlist/', {
        ...form, kit, frequency, sneaker_types: types, channel: p.get('ref') ? 'kleankrew' : '',
        utm_source: p.get('utm_source') || '', utm_campaign: p.get('utm_campaign') || '',
      });
      logPrompt('kit_waitlist', 'converted', { kit, frequency });
      setState({ busy: false, done: data, error: '' });
    } catch (err) {
      const d = err.response?.data;
      setState({ busy: false, done: null, error: d?.email?.[0] || d?.detail || 'Could not save that. Please try again.' });
    }
  };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="kkac">
      <style>{ACCOUNT_CSS + CSS}</style>
      <div className="kkac-wrap">
        <header className="kkac-hero">
          <div>
            <p className="kkac-eyebrow">Coming soon</p>
            <h1>Care kits</h1>
            <p className="sub">Keep them fresh between Kleans. Pick the kit you&apos;d want and how often, and we&apos;ll tell you first when they&apos;re ready.</p>
          </div>
        </header>

        {state.done ? (
          <div className="kkkit-done" role="status">
            <h2>{state.done.already_on_list ? "You're already on the list" : "You're on the list"}</h2>
            <p>We&apos;ve saved your choice. We&apos;ll email {form.email} when kits are ready, before anyone else.</p>
            <Link className="kkac-btn" to="/services">Book a Klean meanwhile <span className="ar" aria-hidden="true">→</span></Link>
          </div>
        ) : (
          <>
            <div className="kkkit-grid" role="group" aria-label="Choose a kit">
              {KITS.map((k) => (
                <button key={k.value} type="button" className="kkkit" aria-pressed={kit === k.value} onClick={() => setKit(k.value)}>
                  <h3>{k.name}</h3>
                  <ul>{k.has.map((h) => <li key={h}>{h}</li>)}</ul>
                </button>
              ))}
            </div>
            <form className="kkkit-form" onSubmit={submit} noValidate>
              <div className="kkac-field">
                <label>How often?</label>
                <div className="kkkit-chips" role="group" aria-label="How often">
                  {FREQ.map(([v, l]) => <button key={v} type="button" aria-pressed={frequency === v} onClick={() => setFrequency(v)}>{l}</button>)}
                </div>
              </div>
              <div className="kkac-field">
                <label>Your sneakers <i>optional, pick any</i></label>
                <div className="kkkit-chips" role="group" aria-label="Your sneakers">
                  {TYPES.map((t) => <button key={t} type="button" aria-pressed={types.includes(t)} onClick={() => toggle(t)}>{t}</button>)}
                </div>
              </div>
              <div className="kkac-two">
                <div className="kkac-field"><label htmlFor="kit-name">Name</label><div className="kkac-input"><input id="kit-name" value={form.name} onChange={set('name')} autoComplete="name" /></div></div>
                <div className="kkac-field"><label htmlFor="kit-phone">Phone <i>optional</i></label><div className="kkac-input"><input id="kit-phone" value={form.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" /></div></div>
              </div>
              <div className="kkac-field"><label htmlFor="kit-email">Email</label><div className="kkac-input"><input id="kit-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" /></div></div>
              {state.error && <p className="kkac-help err" role="alert">{state.error}</p>}
              <div className="kkac-actions">
                <button type="submit" className="kkac-btn go" disabled={state.busy}>{state.busy ? 'Saving…' : 'Join the waitlist'} <span className="ar" aria-hidden="true">→</span></button>
              </div>
              <p className="kkac-help" style={{ marginTop: 12 }}>We only use this to tell you about kits. No payment now.</p>
            </form>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}
