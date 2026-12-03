// The customer's climate hero card: shield, level, pairs, kg CO2e and the next level.
import React, { useEffect, useState } from 'react';

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Counts from 0 up to `target` once it arrives.
export function useCountUp(target, duration = 1100) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (target == null) return undefined;
    if (reducedMotion() || target === 0) { setValue(target); return undefined; }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(target * (1 - (1 - t) ** 3));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

// True one frame after mount, so widths can transition from 0.
export function useMounted() {
  const [on, setOn] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(r); }, []);
  return on;
}

export const fmtKg = (n) => n.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const HERO_CSS = `
  .kkh{background:#0A0B0A;color:#F2F5F0;padding:22px;display:grid;gap:16px}
  .kkh-top{display:flex;gap:14px;align-items:center}
  .kkh-top img{width:68px;height:auto;flex:none;filter:drop-shadow(0 0 18px rgba(76,184,76,.35));animation:kkh-pop .7s cubic-bezier(.2,1.25,.3,1) both}
  .kkh-top img.off{opacity:.35;filter:grayscale(1);animation:none}
  .kkh-lvl{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#4CB84C;font-weight:600}
  .kkh-name{font-family:"Anton","Arial Narrow",Impact,sans-serif;font-size:34px;line-height:1;text-transform:uppercase}
  .kkh-stats{display:grid;grid-template-columns:1fr 1fr;gap:12px;border-top:1px solid #2A302A;padding-top:14px}
  .kkh-stats b{display:block;font-family:"Anton","Arial Narrow",Impact,sans-serif;font-weight:400;font-size:38px;line-height:1;font-variant-numeric:tabular-nums}
  .kkh-stats b.g{color:#4CB84C}
  .kkh-stats span{font-size:13px;color:#A3AEA1}
  .kkh-prog{display:grid;grid-template-columns:minmax(0,1fr) 36px;gap:12px;align-items:center}
  .kkh-bar{height:8px;background:#2A302A;overflow:hidden}
  .kkh-bar i{display:block;height:100%;width:0;background:#4CB84C;transition:width 1.1s cubic-bezier(.2,.8,.2,1) .15s}
  .kkh-prog img{width:36px;height:auto;opacity:.45;filter:grayscale(1)}
  .kkh-next{margin:0;font-size:14px;color:#A3AEA1}
  .kkh-next b{color:#F2F5F0}
  .kkh-top-msg{margin:0;font-size:14px;color:#A3AEA1}
  @keyframes kkh-pop{from{transform:scale(.6) rotate(-8deg);opacity:0}to{transform:none;opacity:1}}
  @media (prefers-reduced-motion:reduce){.kkh-top img{animation:none}.kkh-bar i{transition:none}}
`;

export default function HeroCard({ hero }) {
  const kg = useCountUp(hero ? Number(hero.co2e_kg) : null);
  const pairs = useCountUp(hero ? hero.pairs : null);
  const mounted = useMounted();
  if (!hero) return null;
  const level = hero.level;
  const next = hero.next;
  const shield = level ? level.shield : 'sole-sidekick';
  const pct = next ? Math.round(next.progress * 100) : 100;
  return (
    <section className="kkh" aria-label="Your climate hero card">
      <div className="kkh-top">
        <img src={`/images/shields/${shield}.svg`} alt={level ? `${level.name} shield` : 'First shield'} className={level ? '' : 'off'} />
        <div>
          <div className="kkh-lvl">{level ? `Level ${level.number} of 8` : 'Your first Klean unlocks it'}</div>
          <div className="kkh-name">{level ? level.name : 'Climate hero'}</div>
        </div>
      </div>
      <div className="kkh-stats">
        <div><b className="g" aria-label={`${hero.co2e_kg} kg`}>{fmtKg(kg)}</b><span>kg CO2e kept out of the air</span></div>
        <div><b aria-label={String(hero.pairs)}>{Math.round(pairs).toLocaleString()}</b><span>{hero.pairs === 1 ? 'pair' : 'pairs'} given a second life</span></div>
      </div>
      {next ? (
        <>
          <div className="kkh-prog">
            <div className="kkh-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100}
              aria-valuenow={pct} aria-label={`Progress to ${next.name}`}>
              <i style={{ width: mounted ? `${Math.max(2, pct)}%` : 0 }} />
            </div>
            <img src={`/images/shields/${next.shield}.svg`} alt="" />
          </div>
          <p className="kkh-next">{next.pairs_to_go} more {next.pairs_to_go === 1 ? 'pair' : 'pairs'} to <b>{next.name}</b>: {next.reward}.</p>
        </>
      ) : (
        <p className="kkh-top-msg">You&apos;ve reached the top level. Every pair still counts.</p>
      )}
    </section>
  );
}
