// Workshop data from KleanKickx v1 (/api/workshop/): an order's progress,
// damage notices and before/after report, and the customer's hero level.
import { useCallback, useEffect, useState } from 'react';
import api from '../api';

export function useOrderWorkshop(reference) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    if (!reference) return;
    api.get(`/api/workshop/orders/${reference}/`)
      .then(({ data }) => { setData(data); setError(null); })
      .catch((err) => setError(err.response?.status === 404 ? 'not_found' : 'error'));
  }, [reference]);

  useEffect(() => { load(); }, [load]);
  return { data, error, reload: load };
}

export function useHero() {
  const [hero, setHero] = useState(null);
  useEffect(() => {
    let alive = true;
    api.get('/api/workshop/hero/').then(({ data }) => alive && setHero(data)).catch(() => alive && setHero(null));
    return () => { alive = false; };
  }, []);
  return hero;
}

export const STAGE_LABEL = {
  awaiting_intake: 'Arrived, being photographed',
  queued: 'In the queue',
  kleaning: 'Being Kleaned',
  drying: 'Drying',
  qc: 'Quality check',
  photo_booth: 'Final photos',
  ready: 'Ready',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};
