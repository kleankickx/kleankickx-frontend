// src/components/CreditBox.jsx
// "Use your GHS 50 credit" at checkout. Shown when the customer has store credit
// (the sign-up credit). The switch only says whether to use it: the server decides
// how much, using the same rule as the summary (Kleans only, after discounts).
import { money } from './checkoutUi';

const daysLeft = (iso) => {
  if (!iso) return null;
  const ms = new Date(iso).getTime() - Date.now();
  return ms > 0 ? Math.ceil(ms / 86400000) : 0;
};

export default function CreditBox({ balance, expiresAt, applied, on, onChange }) {
  if (!(balance > 0)) return null;
  const days = daysLeft(expiresAt);
  const expiry = days == null ? '' : days <= 1 ? 'Expires today' : `Expires in ${days} days`;

  return (
    <div className={`kkco-credit ${on ? 'on' : ''}`}>
      <label htmlFor="kkco-credit-switch" className="kkco-credit-main">
        <span className="kkco-credit-txt">
          <span className="kkco-credit-k">Your credit</span>
          <strong>{money(balance)}</strong>
          <small>
            {on && applied > 0
              ? `${money(applied)} off your Kleans${applied < balance ? `, ${money(balance - applied)} left for next time` : ''}`
              : 'For Kleans, not pickup or delivery'}
            {expiry && <> · <b>{expiry}</b></>}
          </small>
        </span>
        {/* Same square toggle as "Deliver to the same address" */}
        <input id="kkco-credit-switch" type="checkbox" role="switch" className="sr-only" checked={on}
          onChange={(e) => onChange(e.target.checked)} aria-label={`Use ${money(balance)} credit`} />
        <span className="kkco-toggle" aria-hidden="true" />
      </label>
    </div>
  );
}
