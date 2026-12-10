// After payment, before pickup: "Got pairs you no longer wear? Add them to this pickup."
// Trade-ins earn credit for each pair we accept; donations earn bonus Carbon Points.
import { useEffect, useState } from 'react';
import api from '../api';
import { logPrompt } from '../utils/tracking';

const OPEN = ['PENDING', 'PICKUP', 'PROCESSING'];

export const TRADEIN_CSS = `
  .kkti{border:2px solid var(--green, #1A7A1A);background:#fff;padding:20px}
  .kkti h2{margin:0;font-family:"Anton","Arial Narrow",Impact,sans-serif;font-weight:400;text-transform:uppercase;font-size:28px;line-height:1}
  .kkti p{margin:8px 0 0;font-size:15px;line-height:1.5;color:#4D564C}
  .kkti-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:14px}
  .kkti-seg{display:inline-flex;border:1.5px solid #D9DFD7}
  .kkti-seg button{border:0;background:#fff;padding:10px 14px;font:inherit;font-size:14px;font-weight:600;cursor:pointer}
  .kkti-seg button[aria-pressed="true"]{background:#0A0B0A;color:#fff}
  .kkti-n{display:inline-flex;align-items:center;border:1.5px solid #D9DFD7}
  .kkti-n button{width:40px;height:40px;border:0;background:#fff;font-size:18px;cursor:pointer}
  .kkti-n span{min-width:36px;text-align:center;font-weight:700;font-variant-numeric:tabular-nums}
  .kkti-go{height:44px;padding:0 18px;border:2px solid #1A7A1A;background:#1A7A1A;color:#fff;font:inherit;font-weight:700;cursor:pointer;border-radius:2px}
  .kkti-go:disabled{opacity:.5}
  .kkti-skip{border:0;background:none;font:inherit;font-size:13px;color:#4D564C;text-decoration:underline;cursor:pointer}
  .kkti-ok{font-weight:700;color:#1A7A1A}
`;

export default function TradeInOffer({ order }) {
  const key = `kk_tradein_${order.reference_code}`;
  const [hidden, setHidden] = useState(() => { try { return !!localStorage.getItem(key); } catch { return false; } });
  const [kind, setKind] = useState('trade_in');
  const [pairs, setPairs] = useState(1);
  const [state, setState] = useState({ busy: false, done: false, error: '' });

  const paid = (order.payment_status || '').toUpperCase() === 'SUCCESS';
  const visible = paid && OPEN.includes(order.status) && !hidden;
  useEffect(() => { if (visible) logPrompt('tradein_offer', 'shown'); }, [visible]);
  if (!visible && !state.done) return null;

  const close = () => { try { localStorage.setItem(key, '1'); } catch { /* */ } setHidden(true); logPrompt('tradein_offer', 'dismissed'); };
  const send = async () => {
    setState({ busy: true, done: false, error: '' });
    try {
      await api.post('/api/rewards/trade-ins/', { kind, pairs, order_reference: order.reference_code });
      logPrompt('tradein_offer', 'converted', { kind, pairs });
      try { localStorage.setItem(key, '1'); } catch { /* */ }
      setState({ busy: false, done: true, error: '' });
    } catch (e) {
      setState({ busy: false, done: false, error: e.response?.data?.error || 'Could not save that. Please try again.' });
    }
  };

  const handover = order.is_self_handled ? 'Bring them with you when you drop off' : 'Hand them to our rider at pickup';
  return (
    <section className="kkti" aria-labelledby="kkti-h">
      <h2 id="kkti-h">Old pairs? Give them a second life</h2>
      {state.done ? (
        <p className="kkti-ok" role="status">
          Done. {handover}, in a bag marked with your name. {kind === 'trade_in'
            ? "We'll add credit for every pair we accept."
            : "We'll add bonus Carbon Points for every pair that goes back into use."}
        </p>
      ) : (
        <>
          <p>{handover}. Trade in and get ₵5 credit for each pair we accept, or donate and earn bonus Carbon Points. Every pair that goes back into use counts towards your hero level.</p>
          <div className="kkti-row">
            <div className="kkti-seg" role="group" aria-label="Trade in or donate">
              <button type="button" aria-pressed={kind === 'trade_in'} onClick={() => setKind('trade_in')}>Trade in</button>
              <button type="button" aria-pressed={kind === 'donation'} onClick={() => setKind('donation')}>Donate</button>
            </div>
            <div className="kkti-n" aria-label="Number of pairs">
              <button type="button" onClick={() => setPairs((n) => Math.max(1, n - 1))} aria-label="One fewer pair">−</button>
              <span aria-live="polite">{pairs}</span>
              <button type="button" onClick={() => setPairs((n) => Math.min(20, n + 1))} aria-label="One more pair">+</button>
            </div>
            <button type="button" className="kkti-go" onClick={send} disabled={state.busy}>
              {state.busy ? 'Saving…' : `Add ${pairs} ${pairs === 1 ? 'pair' : 'pairs'}`}
            </button>
            <button type="button" className="kkti-skip" onClick={close}>Not now</button>
          </div>
          {state.error && <p role="alert" style={{ color: '#B42318' }}>{state.error}</p>}
        </>
      )}
    </section>
  );
}
