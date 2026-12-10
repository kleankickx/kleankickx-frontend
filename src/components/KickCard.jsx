// One pair in My Kicks: photo, name, how many Kleans, last score and when it's due.
import React from 'react';
import { Link } from 'react-router-dom';
import { dueLabel } from '../hooks/useKicks';

export const KICK_CSS = `
  .kkk-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px}
  .kkk-card{display:flex;flex-direction:column;height:100%;background:#fff;border:1px solid var(--line);color:var(--ink);text-decoration:none;transition:border-color .2s,transform .3s var(--spring)}
  .kkk-card:hover{border-color:var(--ink);transform:translateY(-3px)}
  .kkk-card:focus-visible{outline:3px solid var(--green);outline-offset:3px}
  .kkk-pic{aspect-ratio:4/3;background:var(--paper);overflow:hidden;display:grid;place-items:center}
  .kkk-pic img{width:100%;height:100%;object-fit:cover;display:block}
  .kkk-pic svg{width:56px;opacity:.35}
  .kkk-body{display:flex;flex-direction:column;gap:4px;padding:14px 16px 16px}
  .kkk-name{font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:22px;line-height:1.05}
  .kkk-meta{font-size:13px;color:var(--muted)}
  .kkk-due{align-self:flex-start;margin-top:6px;padding:3px 8px;font-size:12px;font-weight:700;letter-spacing:.04em}
  .kkk-due.due{background:var(--green);color:#fff}
  .kkk-due.soon{background:#FFF6DC;color:var(--amber)}
  .kkk-due.ok{background:var(--paper);color:var(--muted)}
`;

export const ShoeIcon = () => (
  <svg viewBox="0 0 64 40" aria-hidden="true"><path d="M2 34V24c0-4 3-7 7-7h7l5-8c2-3 6-3 8 0l5 7c8 3 18 6 24 9 4 2 5 6 4 9z" fill="currentColor" /></svg>
);

export default function KickCard({ kick }) {
  const due = dueLabel(kick);
  return (
    <Link to={`/account/kicks/${kick.id}`} className="kkk-card">
      <div className="kkk-pic">{kick.photo_url ? <img src={kick.photo_url} alt="" loading="lazy" /> : <ShoeIcon />}</div>
      <div className="kkk-body">
        <span className="kkk-name">{kick.name}</span>
        <span className="kkk-meta">
          {kick.kleans} {kick.kleans === 1 ? 'Klean' : 'Kleans'}
          {kick.last_score != null && ` · condition ${kick.last_score}/100`}
          {kick.size && ` · ${kick.size}`}
        </span>
        {due && <span className={`kkk-due ${due.tone}`}>{due.text}</span>}
      </div>
    </Link>
  );
}
