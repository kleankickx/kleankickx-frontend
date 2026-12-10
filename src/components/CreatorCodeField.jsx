// Optional KleanKrew creator code at checkout. Prefilled from a creator's link (?ref=CODE).
// Only shown while the programme is on. A typed code beats an older link.
import { useEffect, useState } from 'react';
import api from '../api';
import { storedCreatorRef } from '../utils/tracking';

export default function CreatorCodeField({ value, onChange }) {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState({ checking: false, name: '', error: '' });

  useEffect(() => {
    let alive = true;
    api.get('/api/krew/program/').then(({ data }) => {
      if (!alive || !data.enabled) return;
      setEnabled(true);
      const ref = storedCreatorRef();
      if (ref && !value) { onChange(ref.code); setState({ checking: false, name: ref.name || '', error: '' }); }
    }).catch(() => {});
    return () => { alive = false; };
  }, []);  // eslint-disable-line react-hooks/exhaustive-deps

  const check = async () => {
    const code = value.trim();
    if (!code) { setState({ checking: false, name: '', error: '' }); return; }
    setState({ checking: true, name: '', error: '' });
    try {
      const { data } = await api.get(`/api/krew/codes/${encodeURIComponent(code)}/`);
      onChange(data.code);
      setState({ checking: false, name: data.display_name, error: '' });
    } catch {
      setState({ checking: false, name: '', error: "We couldn't find that code. Check the spelling, or leave it blank." });
    }
  };

  if (!enabled) return null;
  return (
    <div className="kkco-body" style={{ borderTop: '1px solid var(--line)' }}>
      <label htmlFor="creator-code" className="kkco-label">Creator code</label>
      <input id="creator-code" className="kkco-select" value={value} maxLength={20} autoComplete="off"
        placeholder="e.g. KKAMA24 (optional)" aria-describedby="creator-code-help"
        onChange={(e) => { onChange(e.target.value.toUpperCase()); setState({ checking: false, name: '', error: '' }); }}
        onBlur={check} />
      <p id="creator-code-help" className={`kkco-help${state.error ? ' err' : ''}`} aria-live="polite">
        {state.checking ? 'Checking…'
          : state.error ? state.error
            : state.name ? `Thanks for supporting ${state.name}.`
              : 'Optional. Did a KleanKrew creator send you? Add their code.'}
      </p>
    </div>
  );
}
