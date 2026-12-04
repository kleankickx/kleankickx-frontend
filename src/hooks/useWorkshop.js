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

// { hero, error, reload }: error is true when the hero couldn't be loaded.
export function useHeroStatus() {
  const [hero, setHero] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let alive = true;
    setError(false);
    api.get('/api/workshop/hero/')
      .then(({ data }) => { if (alive) setHero(data); })
      .catch(() => { if (alive) { setHero(null); setError(true); } });
    return () => { alive = false; };
  }, [attempt]);
  const reload = useCallback(() => setAttempt((n) => n + 1), []);
  return { hero, error, reload };
}

export function useHero() {
  return useHeroStatus().hero;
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
