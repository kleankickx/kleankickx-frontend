// The signed-in customer's store credit (the sign-up credit). Null while loading
// or when signed out, so pages can fall back to the sign-up offer.
import { useContext, useEffect, useState } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';

export default function useCreditBalance() {
  const { isAuthenticated } = useContext(AuthContext);
  const [credit, setCredit] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) { setCredit(null); return undefined; }
    let alive = true;
    api.get('/api/credits/')
      .then(({ data }) => alive && setCredit({
        balance: parseFloat(data.balance) || 0,
        expiresAt: data.next_expiry,
        signup: data.signup_credit,
        pending: Boolean(data.signup_credit_pending),
      }))
      .catch(() => alive && setCredit({ balance: 0, expiresAt: null, signup: null, pending: false }));
    return () => { alive = false; };
  }, [isAuthenticated]);

  return credit;
}

export const daysUntil = (iso) => {
  if (!iso) return null;
  const ms = new Date(iso).getTime() - Date.now();
  return ms > 0 ? Math.ceil(ms / 86400000) : 0;
};
