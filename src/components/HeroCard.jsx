// The customer's climate hero card: shield, level, pairs, kg CO2e and the next level.
import React from 'react';

export const HERO_CSS = `
  .kkh{background:#0A0B0A;color:#F2F5F0;padding:22px;display:grid;gap:14px}
  .kkh-top{display:flex;gap:14px;align-items:center}
  .kkh-top img{width:64px;height:auto;flex:none}
  .kkh-lvl{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#4CB84C;font-weight:600}
  .kkh-name{font-family:"Anton","Arial Narrow",Impact,sans-serif;font-size:34px;line-height:1;text-transform:uppercase}
  .kkh-stats{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .kkh-stats b{display:block;font-family:"Anton","Arial Narrow",Impact,sans-serif;font-weight:400;font-size:38px;line-height:1}
  .kkh-stats b.g{color:#4CB84C}
  .kkh-stats span{font-size:13px;color:#A3AEA1}
  .kkh-bar{height:8px;background:#2A302A}
  .kkh-bar i{display:block;height:100%;background:#4CB84C}
  .kkh-next{font-size:14px;color:#A3AEA1}
  .kkh-next b{color:#F2F5F0}
`;

export default function HeroCard({ hero }) {
  if (!hero) return null;
  const level = hero.level;
  const next = hero.next;
  const shield = level ? level.shield : 'sole-sidekick';
  return (
    <section className="kkh" aria-label="Your climate hero card">
      <div className="kkh-top">
        <img src={`/images/shields/${shield}.svg`} alt={level ? `${level.name} shield` : 'First shield'} style={level ? undefined : { opacity: 0.35 }} />
        <div>
          <div className="kkh-lvl">{level ? `Level ${level.number} of 8` : 'Your first Klean unlocks it'}</div>
          <div className="kkh-name">{level ? level.name : 'Climate hero'}</div>
        </div>
      </div>
      <div className="kkh-stats">
        <div><b className="g">{hero.co2e_kg}</b><span>kg CO2e kept out of the air</span></div>
        <div><b>{hero.pairs}</b><span>{hero.pairs === 1 ? 'pair' : 'pairs'} given a second life</span></div>
      </div>
      {next && (
        <>
          <div className="kkh-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100}
            aria-valuenow={Math.round(next.progress * 100)} aria-label={`Progress to ${next.name}`}>
            <i style={{ width: `${Math.max(2, Math.round(next.progress * 100))}%` }} />
          </div>
          <p className="kkh-next">{next.pairs_to_go} more {next.pairs_to_go === 1 ? 'pair' : 'pairs'} to <b>{next.name}</b>: {next.reward}.</p>
        </>
      )}
    </section>
  );
}
