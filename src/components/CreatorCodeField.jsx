// src/components/CreatorCodeField.jsx
// The KleanKrew creator code at checkout, next to the promo code and credit, on every step.
// Three looks:
//   - no code: "Have a creator code?" that opens a code box with an Apply button
//   - discount in use: the green ticket (20% OFF, who it's from, what it saves)
//   - code known but no discount: a short note saying why, with Remove
// State lives in useCreatorOffer, so the phone and desktop copies always match.
import { useState } from 'react';
import PromoTicket from './PromoTicket';
import { money } from './checkoutUi';

export default function CreatorCodeField({ creator, offer, applied = false, saving = 0, note = '' }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [localError, setLocalError] = useState('');

  if (!creator?.enabled) return null;
  const { pct, code, name, reason, error, checking, fromLink, check, remove } = creator;
  const shownError = localError || error;

  const submit = async (e) => {
    e.preventDefault();
    if (!draft.trim()) { setLocalError('Enter a creator code.'); return; }
    setLocalError('');
    const ok = await check(draft);
    if (ok) { setDraft(''); setOpen(false); }
  };
  const clear = () => { remove(); setDraft(''); setLocalError(''); setOpen(false); };
  const source = fromLink ? `From ${name}'s link` : 'Creator code';

  // The creator discount is in this order's total.
  if (offer && applied) {
    const n = Number(offer.percentage);
    return (
      <PromoTicket
        role="status"
        aria-label={`Creator discount from ${offer.display_name}, ${n}% off your first order`}
        label={`${source} · ${code}`}
        pct={n}
        title={`Thanks to ${offer.display_name}`}
        description={`${n}% off the Kleans on your first order. Pickup and delivery aren't included.`}
        note={note}
        meta={saving > 0 ? `You save ${money(saving)}` : `${n}% off your Kleans`}
        onRemove={clear}
      />
    );
  }

  // A known code that isn't giving a discount on this order.
  if (name && !checking) {
    const why = offer
      ? (note || "Your other discount saves more on this order, so we're using that instead.")
      : (reason || 'This order doesn\'t get the creator discount.');
    return (
      <section className="kkco-promo-box kkco-cc" role="status" aria-live="polite">
        <div className="kkco-cc-head">
          <small>{source} · <b className="kkco-cc-code">{code}</b></small>
          <button type="button" className="kkco-cc-x" onClick={clear}>Remove</button>
        </div>
        <p className="kkco-cc-name">Thanks for supporting {name}</p>
        <p className="kkco-cc-why">{why}</p>
      </section>
    );
  }

  return (
    <div className="kkco-promo-box">
      {!open && !checking ? (
        <button type="button" className="kkco-promo-toggle" onClick={() => setOpen(true)} aria-expanded="false">
          <span className="kkco-cc-ask">
            Have a creator code?
            <small>{pct}% off your first order</small>
          </span>
          <span aria-hidden="true">+</span>
        </button>
      ) : (
        <form onSubmit={submit} noValidate>
          <label htmlFor="kkco-creator-input" className="kkco-label">Creator code</label>
          <div className={`kkco-promo-row ${shownError ? 'err' : ''}`}>
            <input id="kkco-creator-input" value={draft} autoFocus autoComplete="off" autoCapitalize="characters" spellCheck={false}
              placeholder="e.g. KKAMA24" maxLength={20}
              onChange={(e) => { setDraft(e.target.value.toUpperCase()); if (localError) setLocalError(''); }}
              aria-invalid={!!shownError} aria-describedby="kkco-creator-help" />
            <button type="submit" disabled={checking}>{checking ? <span className="kkco-spin" aria-hidden="true" /> : 'Apply'}</button>
          </div>
          <p id="kkco-creator-help" className={`kkco-help${shownError ? ' err' : ''}`} role={shownError ? 'alert' : undefined}>
            {shownError || `From a KleanKrew creator? Their code gives ${pct}% off the Kleans on your first order.`}
          </p>
        </form>
      )}
    </div>
  );
}
