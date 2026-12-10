// My Kicks (KleanKickx v1 /api/customers/): every pair the customer has sent in,
// one pair's history, and their preferences and consent.
import { useCallback, useEffect, useState } from 'react';
import api from '../api';

export function useKicks(hidden = false) {
  const [kicks, setKicks] = useState(null);
  const [error, setError] = useState(false);
  const load = useCallback(() => {
    api.get('/api/customers/kicks/', { params: hidden ? { hidden: 1 } : {} })
      .then(({ data }) => { setKicks(data); setError(false); })
      .catch(() => setError(true));
  }, [hidden]);
  useEffect(() => { load(); }, [load]);
  return { kicks, error, reload: load };
}

export function useKick(id) {
  const [kick, setKick] = useState(null);
  const [error, setError] = useState(null);
  const load = useCallback(() => {
    api.get(`/api/customers/kicks/${id}/`)
      .then(({ data }) => { setKick(data); setError(null); })
      .catch((err) => setError(err.response?.status === 404 ? 'not_found' : 'error'));
  }, [id]);
  useEffect(() => { load(); }, [load]);
  return { kick, setKick, error, reload: load };
}

export const updateKick = (id, changes) => api.patch(`/api/customers/kicks/${id}/`, changes).then((r) => r.data);
export const mergeKicks = (keepId, otherId) =>
  api.post(`/api/customers/kicks/${keepId}/merge/`, { other_id: otherId }).then((r) => r.data);

/** "Due now", "Due in 3 weeks", "Kleaned 2 weeks ago" for a pair card. */
export function dueLabel(kick) {
  const due = kick?.due;
  if (!due || due.days_until_due == null) return null;
  if (due.is_due) return { text: 'Due for a Klean', tone: 'due' };
  const d = due.days_until_due;
  if (d <= 7) return { text: `Due in ${d} ${d === 1 ? 'day' : 'days'}`, tone: 'soon' };
  const w = Math.round(d / 7);
  return { text: `Due in ${w} ${w === 1 ? 'week' : 'weeks'}`, tone: 'ok' };
}

export const fmtDay = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
