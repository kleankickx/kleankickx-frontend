// Optional KleanKrew creator code at checkout. Prefilled from a creator's link (?ref=CODE).
// Only shown while the programme is on. A typed code beats an older link.
// New customers get the creator discount (20% off the Kleans) on their first order;
// the server checks it again when the order is placed.
import { useEffect, useState } from 'react';
import api from '../api';
import { storedCreatorRef } from '../utils/tracking';

export default function CreatorCodeField({ value, onChange, onOffer = () => {}, note = '' }) {
  const [enabled, setEnabled] = useState(false);
  const [pct, setPct] = useState(20);
  const [state, setState] = useState({ checking: false, name: '', error: '', offer: null, reason: '' });

  const checkOffer = async (code) => {
    const ref = storedCreatorRef();
    setState({ checking: true, name: '', error: '', offer: null, reason: '' });
    try {
      const { data } = await api.get('/api/krew/offer/', { params: { code, click_id: ref?.click_id || undefined } });
      if (!data.code) {
        onOffer(null);
        setState({ checking: false, name: '', error: data.reason || "We couldn't find that code. Check the spelling, or leave it blank.", offer: null, reason: '' });
        return;
      }
      onChange(data.code);
      const offer = data.eligible ? { ...data, click_id: ref?.click_id || null } : null;
      onOffer(offer);
      setState({ checking: false, name: data.display_name, error: '', offer, reason: data.eligible ? '' : data.reason });
    } catch {
      onOffer(null);
      setState({ checking: false, name: '', error: "We couldn't check that code. Try again, or leave it blank.", offer: null, reason: '' });
    }
  };

  useEffect(() => {
    let alive = true;
    api.get('/api/krew/program/').then(({ data }) => {
      if (!alive || !data.enabled) return;
      setEnabled(true);
      if (data.customer_discount) setPct(Number(data.customer_discount));
      const ref = storedCreatorRef();
      if (ref && !value) { onChange(ref.code); checkOffer(ref.code); }
    }).catch(() => {});
    return () => { alive = false; };
  }, []);  // eslint-disable-line react-hooks/exhaustive-deps

  const check = () => {
    const code = value.trim();
    if (!code) { onOffer(null); setState({ checking: false, name: '', error: '', offer: null, reason: '' }); return; }
    if (state.name && !state.error) return; // already checked
    checkOffer(code);
  };

  if (!enabled) return null;
  const { offer } = state;
  return (
    <div className="kkco-body" style={{ borderTop: '1px solid var(--line)' }}>
      <label htmlFor="creator-code" className="kkco-label">Creator code</label>
      <input id="creator-code" className="kkco-select" value={value} maxLength={20} autoComplete="off"
        placeholder="e.g. KKAMA24 (optional)" aria-describedby="creator-code-help"
        onChange={(e) => { onChange(e.target.value.toUpperCase()); onOffer(null); setState({ checking: false, name: '', error: '', offer: null, reason: '' }); }}
        onBlur={check} />
      <p id="creator-code-help" className={`kkco-help${state.error ? ' err' : ''}`} aria-live="polite">
        {state.checking ? 'Checking…'
          : state.error ? state.error
            : offer ? `${Number(offer.percentage)}% off your first order, thanks to ${offer.display_name}.${note ? ` ${note}` : ''}`
              : state.name ? `Thanks for supporting ${state.name}.${state.reason ? ` ${state.reason}` : ''}`
                : `Optional. Got a code from a KleanKrew creator? Add it for ${pct}% off your first order.`}
      </p>
    </div>
  );
}
