// Preferences and consent on the account page: size, brands, how often they wear their
// kicks (sets reminder timing), area, and what we may contact them about.
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api';

export const PREFS_CSS = `
  .kkpf-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;margin-top:24px}
  .kkpf-sel{flex:1;min-width:0;border:0;outline:0;background:transparent;font:inherit;font-size:16px;padding:0 10px;color:var(--ink)}
  .kkpf-toggle{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:12px 0;border-bottom:1px solid var(--line);cursor:pointer}
  .kkpf-toggle span{font-size:15px}
  .kkpf-toggle small{display:block;font-size:13px;color:var(--muted)}
  .kkpf-toggle input{width:22px;height:22px;accent-color:var(--green);flex:none}
  .kkpf-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
  @media (max-width:860px){.kkpf-grid{grid-template-columns:1fr}}
`;

const WEAR = [[7, 'Every day'], [5, '5–6 days a week'], [3, '3–4 days a week'], [1, '1–2 days a week']];
const CONSENT = [
  ['reminders', 'Klean reminders', 'When one of your pairs is due, by email or SMS'],
  ['email_marketing', 'Offers by email', 'New services, promotions and drops'],
  ['sms_marketing', 'Offers by SMS', 'Short messages, a few a month at most'],
  ['whatsapp_marketing', 'Offers on WhatsApp', 'From our KleanKickx WhatsApp number'],
];

export default function PreferencesCard() {
  const [prefs, setPrefs] = useState(null);
  const [brands, setBrands] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/api/customers/preferences/').then(({ data }) => {
      setPrefs(data);
      setBrands((data.favourite_brands || []).join(', '));
    }).catch(() => setPrefs(false));
  }, []);

  if (prefs === false) return null; // the account page works without it
  if (!prefs) return <div className="kkac-skel" style={{ height: 360, marginTop: 24 }} aria-busy="true" />;

  const set = (k) => (e) => setPrefs({ ...prefs, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put('/api/customers/preferences/', {
        ...prefs,
        wear_frequency: Number(prefs.wear_frequency),
        favourite_brands: brands.split(',').map((b) => b.trim()).filter(Boolean),
      });
      setPrefs(data);
      setBrands((data.favourite_brands || []).join(', '));
      toast.success('Preferences saved.');
    } catch {
      toast.error("Couldn't save your preferences. Try again.");
    } finally {
      setSaving(false);
    }
  };

  const download = async () => {
    try {
      const { data } = await api.get('/api/customers/export/');
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
      const a = Object.assign(document.createElement('a'), { href: url, download: 'kleankickx-my-data.json' });
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      toast.error("Couldn't prepare your data. Try again.");
    }
  };

  return (
    <form className="kkpf-grid" onSubmit={save} noValidate>
      <section className="kkac-card" aria-labelledby="kkpf-h">
        <div className="kkac-card-head"><h2 id="kkpf-h">Your kicks</h2><span>Helps us time reminders</span></div>
        <div className="kkac-two">
          <div className="kkac-field">
            <label htmlFor="pf-size">Shoe size</label>
            <div className="kkac-input">
              <input id="pf-size" value={prefs.shoe_size} onChange={set('shoe_size')} maxLength={10} placeholder="e.g. 9" />
              <select className="kkpf-sel" aria-label="Size system" value={prefs.size_system} onChange={set('size_system')} style={{ flex: '0 0 72px' }}>
                {['UK', 'US', 'EU'].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="kkac-field">
            <label htmlFor="pf-wear">How often you wear your main pair</label>
            <div className="kkac-input">
              <select id="pf-wear" className="kkpf-sel" value={prefs.wear_frequency} onChange={set('wear_frequency')}>
                {WEAR.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                {!WEAR.some(([v]) => v === Number(prefs.wear_frequency)) && <option value={prefs.wear_frequency}>{prefs.wear_frequency} days a week</option>}
              </select>
            </div>
          </div>
        </div>
        <div className="kkac-field">
          <label htmlFor="pf-brands">Favourite brands<i>Separate with commas</i></label>
          <div className="kkac-input"><input id="pf-brands" value={brands} onChange={(e) => setBrands(e.target.value)} placeholder="Nike, Adidas, New Balance" /></div>
        </div>
        <div className="kkac-field">
          <label htmlFor="pf-area">Area<i>For pickup times near you</i></label>
          <div className="kkac-input"><input id="pf-area" value={prefs.area} onChange={set('area')} maxLength={80} placeholder="e.g. East Legon" /></div>
        </div>
      </section>

      <section className="kkac-card" aria-labelledby="kkpf-c-h">
        <div className="kkac-card-head"><h2 id="kkpf-c-h">Messages</h2><span>Change any time</span></div>
        {CONSENT.map(([k, label, hint]) => (
          <label key={k} className="kkpf-toggle" htmlFor={`pf-${k}`}>
            <span>{label}<small>{hint}</small></span>
            <input id={`pf-${k}`} type="checkbox" checked={!!prefs[k]} onChange={set(k)} />
          </label>
        ))}
        <p className="kkac-help" style={{ marginTop: 12 }}>Order updates and receipts always come through. We never share your details.</p>
        <div className="kkpf-row">
          <button type="submit" className="kkac-btn go" disabled={saving}>{saving ? 'Saving…' : 'Save preferences'}</button>
          <button type="button" className="kkac-btn" onClick={download}>Download my data</button>
        </div>
      </section>
    </form>
  );
}
