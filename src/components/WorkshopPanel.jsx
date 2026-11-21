// On the order page: where each pair is in the workshop, damage to approve,
// and the before/after report once the Klean is done.
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api';
import { STAGE_LABEL, useOrderWorkshop } from '../hooks/useWorkshop';

export default function WorkshopPanel({ reference }) {
  const { data, reload } = useOrderWorkshop(reference);
  const [busy, setBusy] = useState(null);
  if (!data || (!data.pairs.length && !data.damage.length && !data.report)) return null;

  const answer = async (id, decision) => {
    setBusy(id);
    try {
      await api.post(`/api/workshop/damage/${id}/`, { decision });
      toast.success(decision === 'approved' ? "Thanks. We'll go ahead with the Klean." : "Got it. We won't Klean that pair.");
      reload();
    } catch (err) {
      toast.error(err.response?.data?.error || "That didn't go through. Try again.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <section className="kkd-card" aria-labelledby="kkd-work-h">
      <div className="kkd-card-head"><h2 id="kkd-work-h">In the workshop</h2></div>
      {data.damage.filter((d) => d.decision === 'pending').map((d) => (
        <div key={d.id} className="kkd-damage" role="alert">
          <p><b>Before we Klean, please check:</b> {d.description}</p>
          <p className="kkd-damage-note">Kleaning can make this more visible, and it won't repair it.</p>
          <div className="kkd-damage-act">
            <button type="button" className="kkd-btn go" disabled={busy === d.id} onClick={() => answer(d.id, 'approved')}>Go ahead</button>
            <button type="button" className="kkd-btn" disabled={busy === d.id} onClick={() => answer(d.id, 'declined')}>Don't Klean it</button>
          </div>
        </div>
      ))}
      {data.pairs.length > 0 && (
        <ul className="kkd-stages">
          {data.pairs.map((p, i) => (
            <li key={p.tag}><span>Pair {i + 1}</span><b>{STAGE_LABEL[p.stage] || p.stage}</b></li>
          ))}
        </ul>
      )}
      {data.report && (
        <Link className="kkd-btn go" to={`/orders/${reference}/report`}>See your before and after <span aria-hidden="true">→</span></Link>
      )}
    </section>
  );
}
