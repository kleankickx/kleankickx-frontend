// src/hooks/useKrewNav.js
// Whether to show KleanKrew links, and which ones. The programme switch is asked once
// per page load and shared by the navbar and footer; signed-in users are also asked
// whether they are already a creator, so they get the dashboard instead of "Join".
import { useEffect, useState } from 'react';
import api from '../api';

let programReq = null;
const programEnabled = () => {
  if (!programReq) {
    programReq = api.get('/api/krew/program/')
      .then(({ data }) => !!data?.enabled)
      .catch(() => { programReq = null; return false; });
  }
  return programReq;
};

export default function useKrewNav(isAuthenticated = false) {
  const [state, setState] = useState({ enabled: false, isCreator: false });

  useEffect(() => {
    let live = true;
    programEnabled().then(async (enabled) => {
      let isCreator = false;
      if (enabled && isAuthenticated) {
        try { isCreator = !!(await api.get('/api/krew/me/')).data?.creator; } catch { /* not a creator */ }
      }
      if (live) setState({ enabled, isCreator });
    });
    return () => { live = false; };
  }, [isAuthenticated]);

  return state;
}
