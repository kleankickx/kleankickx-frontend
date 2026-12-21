// src/hooks/useCreatorOffer.js
// State for the KleanKrew creator code at checkout, kept in one place so the phone and
// desktop copies of the box always agree. Prefilled from a creator's link (?ref=CODE);
// a typed code beats an older link. The server checks the offer again when the order is placed.
import { useCallback, useEffect, useState } from 'react';
import api from '../api';
import { storedCreatorRef } from '../utils/tracking';

const IDLE = { checking: false, name: '', error: '', reason: '', fromLink: false };

export default function useCreatorOffer({ code, setCode, setOffer }) {
  const [enabled, setEnabled] = useState(false);
  const [pct, setPct] = useState(20);
  const [state, setState] = useState(IDLE);

  const check = useCallback(async (raw, { fromLink = false } = {}) => {
    const c = String(raw || '').trim().toUpperCase();
    if (!c) { setOffer(null); setState({ ...IDLE, error: 'Enter a creator code.' }); return false; }
    const ref = storedCreatorRef();
    setState({ ...IDLE, checking: true, fromLink });
    try {
      const { data } = await api.get('/api/krew/offer/', { params: { code: c, click_id: ref?.click_id || undefined } });
      if (!data.code) {
        setOffer(null);
        setState({ ...IDLE, error: data.reason || "We couldn't find that code. Check the spelling." });
        return false;
      }
      setCode(data.code);
      setOffer(data.eligible ? { ...data, click_id: ref?.click_id || null } : null);
      setState({ ...IDLE, name: data.display_name, reason: data.eligible ? '' : (data.reason || ''), fromLink });
      return true;
    } catch (err) {
      setOffer(null);
      setState({ ...IDLE, error: err.response?.status === 429
        ? 'Too many tries. Wait a little and try again.'
        : "We couldn't check that code. Try again." });
      return false;
    }
  }, [setCode, setOffer]);

  const remove = useCallback(() => {
    setCode('');
    setOffer(null);
    setState(IDLE);
  }, [setCode, setOffer]);

  useEffect(() => {
    let alive = true;
    api.get('/api/krew/program/').then(({ data }) => {
      if (!alive || !data.enabled) return;
      setEnabled(true);
      if (data.customer_discount) setPct(Number(data.customer_discount));
      const ref = storedCreatorRef();
      if (ref?.code && !code) check(ref.code, { fromLink: true });
    }).catch(() => {});
    return () => { alive = false; };
  }, []);  // eslint-disable-line react-hooks/exhaustive-deps

  return { enabled, pct, code, ...state, check, remove };
}
