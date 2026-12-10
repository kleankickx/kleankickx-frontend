// The customer's climate hero: their card, the eight-level track and a planner.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import HeroCard, { HERO_CSS, fmtKg, useMounted } from '../components/HeroCard';
import { ACCOUNT_CSS } from '../components/AccountShell';
import { useHeroStatus } from '../hooks/useWorkshop';
import RewardsPanel, { REWARDS_CSS, useRewards } from '../components/RewardsPanel';

const DEFAULT_KG_PER_PAIR = 4.2; // The Invisible Stream report: 14.0 kg per new pair x 30% displacement
const plural = (n, one = 'pair', many = 'pairs') => `${n.toLocaleString()} ${n === 1 ? one : many}`;

// Where `pairs` sits on the track: 0 at the first shield, levels.length - 1 at the last.
function trackPosition(levels, pairs) {
  let idx = -1;
  levels.forEach((l, i) => { if (pairs >= l.at_pairs) idx = i; });
  if (idx < 0) return 0;
  if (idx === levels.length - 1) return idx;
  const from = levels[idx].at_pairs;
  const to = levels[idx + 1].at_pairs;
  return idx + (pairs - from) / (to - from);
}

const CSS = `
  .kkhp-main{display:flex;flex-direction:column;gap:24px;min-width:0}
  .kkhp-aside{display:flex;flex-direction:column;gap:24px;position:sticky;top:96px}
  .kkhp-card{background:#fff;border:1px solid var(--line);padding:22px}
  .kkhp-h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px;line-height:1}
  .kkhp-hint{margin:6px 0 0;font-size:14px;color:var(--muted)}

  /* Track */
  .kkhp-scroll{overflow-x:auto;margin:18px -22px 0;padding:0 22px 4px;scroll-snap-type:x proximity;scrollbar-width:thin}
  .kkhp-track{position:relative;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));min-width:600px;padding-top:16px}
  .kkhp-rail{position:absolute;left:6.25%;right:6.25%;top:44px;height:6px;background:var(--line)}
  .kkhp-rail i{position:absolute;left:0;top:0;bottom:0;transition:width 1.1s cubic-bezier(.2,.8,.2,1)}
  .kkhp-rail i.plan{background:repeating-linear-gradient(135deg,#9FD19F 0 6px,var(--tint) 6px 12px);transition:width .35s ease}
  .kkhp-rail i.done{background:var(--green)}
  .kkhp-node{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:0 2px 10px;background:none;border:0;cursor:pointer;font:inherit;color:inherit;scroll-snap-align:center;-webkit-tap-highlight-color:transparent}
  .kkhp-node .ring{position:relative;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:var(--paper);transition:transform .35s var(--spring),box-shadow .25s}
  .kkhp-node img{width:46px;height:auto;transition:filter .3s,opacity .3s}
  .kkhp-node.lock img{filter:grayscale(1);opacity:.35}
  .kkhp-node.soon img{filter:grayscale(.2);opacity:.85}
  .kkhp-node.soon .ring{box-shadow:0 0 0 2px #9FD19F}
  .kkhp-node.cur .ring{box-shadow:0 0 0 3px var(--green)}
  .kkhp-node.cur .ring::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:3px solid var(--green);animation:kkhp-pulse 2.2s ease-out infinite}
  .kkhp-node:hover .ring{transform:translateY(-4px) scale(1.06)}
  .kkhp-node[aria-selected="true"] .ring{transform:translateY(-4px) scale(1.12);box-shadow:0 0 0 3px var(--ink)}
  .kkhp-node:focus-visible{outline:none}
  .kkhp-node:focus-visible .ring{outline:3px solid var(--green);outline-offset:3px}
  .kkhp-node .at{font-size:13px;font-weight:700;font-variant-numeric:tabular-nums}
  .kkhp-node .tick{position:absolute;right:-2px;bottom:-2px;width:22px;height:22px;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center;font-size:13px;font-weight:700;border:2px solid #fff}
  .kkhp-node[aria-selected="true"]::after{content:"";position:absolute;bottom:0;left:50%;width:28px;height:3px;margin-left:-14px;background:var(--ink)}
  @keyframes kkhp-pulse{from{transform:scale(1);opacity:.7}to{transform:scale(1.35);opacity:0}}

  /* Level detail */
  .kkhp-detail{display:grid;grid-template-columns:150px minmax(0,1fr);gap:24px;align-items:center;border-top:2px solid var(--ink);margin-top:8px;padding-top:22px}
  .kkhp-detail .big{width:150px;height:auto;animation:kkhp-in .45s var(--spring) both}
  .kkhp-detail .big.lock{filter:grayscale(1);opacity:.4}
  .kkhp-detail h2{margin:4px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(34px,5vw,48px);line-height:.95}
  .kkhp-num{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:600}
  .kkhp-chip{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:5px 10px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;background:var(--paper);border:1px solid var(--line)}
  .kkhp-chip.ok{background:var(--tint);border-color:#B9DDB5;color:var(--green)}
  .kkhp-chip.here{background:var(--green);border-color:var(--green);color:#fff}
  .kkhp-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:16px 0 0;padding:0}
  .kkhp-facts div{border-left:2px solid var(--line);padding-left:10px}
  .kkhp-facts dt{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);font-weight:600}
  .kkhp-facts dd{margin:4px 0 0;font-size:15px;font-weight:600}
  .kkhp-mini{margin-top:16px}
  .kkhp-mini .bar{height:6px;background:var(--line)}
  .kkhp-mini .bar i{display:block;height:100%;background:var(--green);transition:width .6s cubic-bezier(.2,.8,.2,1)}
  .kkhp-mini small{display:block;margin-top:6px;font-size:13px;color:var(--muted)}
  .kkhp-nav{display:flex;gap:8px;margin-top:16px}
  .kkhp-nav button{height:40px;padding:0 14px;border:1.5px solid var(--line);background:#fff;font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:border-color .2s,background .2s}
  .kkhp-nav button:hover:not(:disabled){border-color:var(--ink)}
  .kkhp-nav button:disabled{opacity:.4;cursor:default}
  @keyframes kkhp-in{from{transform:scale(.7) rotate(-6deg);opacity:0}to{transform:none;opacity:1}}

  /* Planner */
  .kkhp-plan output{display:block;margin-top:14px;font-family:var(--display);font-size:44px;line-height:1;font-variant-numeric:tabular-nums}
  .kkhp-plan output small{font-family:inherit;font-size:20px;color:var(--muted)}
  .kkhp-range{width:100%;margin:14px 0 4px;accent-color:var(--green);height:28px;cursor:pointer}
  .kkhp-scale{display:flex;justify-content:space-between;font-size:12px;color:var(--muted)}
  .kkhp-res{margin:14px 0 0;padding:12px 14px;background:var(--tint);font-size:14px;line-height:1.45}
  .kkhp-res b{color:var(--green)}
  .kkhp-plan .kkac-btn{width:100%;margin-top:16px;text-decoration:none}

  /* Loading and error */
  .kkhp-skel-card{height:300px}
  .kkhp-skel-track{height:150px}
  .kkhp-err{border:1px solid var(--line);background:#fff;padding:28px;display:grid;gap:12px;justify-items:start}
  .kkhp-err h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px}
  .kkhp-err p{margin:0;color:var(--muted)}

  @media (max-width:900px){
    .kkhp-aside{display:contents}
    .kkhp-aside .kkh{order:-1}
    .kkhp-plan{order:1}
  }
  @media (max-width:560px){
    .kkhp-card{padding:18px}
    .kkhp-scroll{margin:16px -18px 0;padding:0 18px 4px}
    .kkhp-detail{grid-template-columns:96px minmax(0,1fr);gap:16px}
    .kkhp-detail .big{width:96px}
    .kkhp-facts{grid-template-columns:1fr 1fr}
  }
  @media (prefers-reduced-motion:reduce){
    .kkhp-node.cur .ring::after,.kkhp-detail .big{animation:none}
    .kkhp-rail i,.kkhp-node .ring,.kkhp-mini .bar i{transition:none}
  }
  ${HERO_CSS}
`;

function LevelTrack({ levels, pairs, planned, currentIdx, selected, onSelect }) {
  const mounted = useMounted();
  const tabs = useRef([]);
  const scroller = useRef(null);
  const last = levels.length - 1;
  const donePct = (trackPosition(levels, pairs) / last) * 100;
  const planPct = (trackPosition(levels, pairs + planned) / last) * 100;

  // Keep the chosen shield in view on narrow screens.
  useEffect(() => {
    const el = tabs.current[selected];
    const box = scroller.current;
    if (!el || !box || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: mounted ? 'smooth' : 'auto' });
  }, [selected, mounted]);

  const onKey = (e) => {
    const to = { ArrowRight: selected + 1, ArrowLeft: selected - 1, Home: 0, End: last }[e.key];
    if (to == null) return;
    e.preventDefault();
    const i = Math.max(0, Math.min(last, to));
    onSelect(i);
    tabs.current[i]?.focus();
  };

  return (
    <div className="kkhp-scroll" ref={scroller}>
      <div className="kkhp-track" role="tablist" aria-label="Hero levels" onKeyDown={onKey}>
        <div className="kkhp-rail" aria-hidden="true">
          <i className="plan" style={{ width: `${mounted ? planPct : 0}%` }} />
          <i className="done" style={{ width: `${mounted ? donePct : 0}%` }} />
        </div>
        {levels.map((l, i) => {
          const soon = !l.reached && pairs + planned >= l.at_pairs;
          const state = l.reached ? (i === currentIdx ? 'cur' : 'ok') : soon ? 'soon' : 'lock';
          return (
            <button
              key={l.shield}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`kkhp-tab-${i}`}
              aria-controls="kkhp-panel"
              aria-selected={selected === i}
              tabIndex={selected === i ? 0 : -1}
              className={`kkhp-node ${state}`}
              onClick={() => onSelect(i)}
              title={l.name}
            >
              <span className="ring">
                <img src={`/images/shields/${l.shield}.svg`} alt="" />
                {l.reached && <span className="tick" aria-hidden="true">✓</span>}
              </span>
              <span className="at">{l.at_pairs.toLocaleString()}</span>
              <span className="sr-only">{`${l.name}, ${plural(l.at_pairs)}, ${l.reached ? 'reached' : 'not reached yet'}`}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function LevelDetail({ level, index, total, pairs, currentIdx, kgPerPair, onSelect }) {
  const togo = Math.max(0, level.at_pairs - pairs);
  const status = level.reached
    ? (index === currentIdx ? { cls: 'here', text: "You're here" } : { cls: 'ok', text: '✓ Reached' })
    : { cls: '', text: `${plural(togo)} to go` };
  const pct = Math.min(100, (pairs / level.at_pairs) * 100);
  return (
    <div className="kkhp-detail" id="kkhp-panel" role="tabpanel" aria-labelledby={`kkhp-tab-${index}`} aria-live="polite">
      <img key={level.shield} className={`big ${level.reached ? '' : 'lock'}`} src={`/images/shields/${level.shield}.svg`} alt={`${level.name} shield`} />
      <div>
        <div className="kkhp-num">Level {level.number} of {total}</div>
        <h2>{level.name}</h2>
        <span className={`kkhp-chip ${status.cls}`}>{status.text}</span>
        <dl className="kkhp-facts">
          <div><dt>Unlocks at</dt><dd>{plural(level.at_pairs)}</dd></div>
          <div><dt>Reward</dt><dd>{level.reward}</dd></div>
          <div><dt>CO2e saved</dt><dd>{fmtKg(level.at_pairs * kgPerPair)} kg</dd></div>
        </dl>
        {!level.reached && (
          <div className="kkhp-mini">
            <div className="bar"><i style={{ width: `${Math.max(1, pct)}%` }} /></div>
            <small>{`${pairs.toLocaleString()} of ${plural(level.at_pairs)}`}</small>
          </div>
        )}
        <div className="kkhp-nav">
          <button type="button" onClick={() => onSelect(index - 1)} disabled={index === 0}>← Previous</button>
          <button type="button" onClick={() => onSelect(index + 1)} disabled={index === total - 1}>Next →</button>
        </div>
      </div>
    </div>
  );
}

function Planner({ levels, pairs, planned, setPlanned, kgPerPair }) {
  const max = 50;
  const total = pairs + planned;
  const unlocked = levels.filter((l) => !l.reached && total >= l.at_pairs);
  const after = levels.find((l) => total < l.at_pairs);
  return (
    <section className="kkhp-card kkhp-plan" aria-labelledby="kkhp-plan-h">
      <h2 id="kkhp-plan-h" className="kkhp-h2">Plan your next Klean</h2>
      <p className="kkhp-hint">Slide to see what your next pairs would save.</p>
      <output htmlFor="kkhp-range">+{planned} <small>{planned === 1 ? 'pair' : 'pairs'}</small></output>
      <input
        id="kkhp-range"
        className="kkhp-range"
        type="range"
        min={1}
        max={max}
        value={planned}
        onChange={(e) => setPlanned(Number(e.target.value))}
        aria-label="Pairs to Klean"
        aria-valuetext={plural(planned)}
      />
      <div className="kkhp-scale" aria-hidden="true"><span>1</span><span>{max}</span></div>
      <p className="kkhp-res" aria-live="polite">
        That keeps another <b>{fmtKg(planned * kgPerPair)} kg</b> CO2e out of the air, {fmtKg(total * kgPerPair)} kg in all.{' '}
        {unlocked.length > 0
          ? <>You&apos;d unlock <b>{unlocked.map((l) => l.name).join(', ')}</b>{unlocked.length === 1 ? `: ${unlocked[0].reward}` : ''}.</>
          : after && <>Then {(after.at_pairs - total).toLocaleString()} more {after.at_pairs - total === 1 ? 'pair' : 'pairs'} to <b>{after.name}</b>.</>}
      </p>
      <Link to="/services" className="kkac-btn go">Book a Klean <span className="ar" aria-hidden="true">→</span></Link>
    </section>
  );
}

export default function HeroPage() {
  const { hero, error, reload } = useHeroStatus();
  const rewards = useRewards();
  const levels = hero?.levels || [];
  const currentIdx = hero?.level ? hero.level.number - 1 : -1;
  const [selected, setSelected] = useState(null);
  const [planned, setPlanned] = useState(1);

  // Open on the next level to reach, or the top one when all are done.
  const defaultIdx = useMemo(() => {
    if (!hero) return 0;
    return hero.next ? hero.next.number - 1 : levels.length - 1;
  }, [hero, levels.length]);
  const sel = selected ?? defaultIdx;

  const kgPerPair = hero && hero.pairs > 0 ? Number(hero.co2e_kg) / hero.pairs : DEFAULT_KG_PER_PAIR;
  const select = (i) => setSelected(Math.max(0, Math.min(levels.length - 1, i)));

  return (
    <div className="kkac">
      <style>{ACCOUNT_CSS + CSS + REWARDS_CSS}</style>
      <div className="kkac-wrap">
        <Link className="kkac-back" to="/orders"><span aria-hidden="true">←</span> Orders</Link>
        <header className="kkac-hero">
          <div>
            <h1>Every Klean counts</h1>
            <p className="sub">Each pair you Klean, trade in or donate gets a second life and keeps {DEFAULT_KG_PER_PAIR} kg CO2e out of the air. Climb from Sole Sidekick to Climate Superhero.</p>
          </div>
        </header>

        {error ? (
          <div className="kkhp-err" role="alert" style={{ marginTop: 26 }}>
            <h2>We couldn&apos;t load your hero card</h2>
            <p>Check your connection and try again.</p>
            <button type="button" className="kkac-btn" onClick={reload}>Try again</button>
          </div>
        ) : !hero ? (
          <div className="kkac-grid" aria-busy="true" aria-label="Loading your hero card">
            <div className="kkhp-main"><div className="kkac-skel kkhp-skel-track" /><div className="kkac-skel kkhp-skel-card" /></div>
            <div className="kkhp-aside"><div className="kkac-skel kkhp-skel-card" /></div>
          </div>
        ) : (
          <div className="kkac-grid">
            <div className="kkhp-main">
              <section className="kkhp-card" aria-labelledby="kkhp-path-h">
                <h2 id="kkhp-path-h" className="kkhp-h2">Your path</h2>
                <p className="kkhp-hint">Tap a shield to see what it takes and what you get.</p>
                <LevelTrack levels={levels} pairs={hero.pairs} planned={planned} currentIdx={currentIdx} selected={sel} onSelect={select} />
                {levels[sel] && (
                  <LevelDetail level={levels[sel]} index={sel} total={levels.length} pairs={hero.pairs}
                    currentIdx={currentIdx} kgPerPair={kgPerPair} onSelect={select} />
                )}
              </section>
              <RewardsPanel rewards={rewards} />
            </div>
            <aside className="kkhp-aside">
              <HeroCard hero={hero} />
              <Planner levels={levels} pairs={hero.pairs} planned={planned} setPlanned={setPlanned} kgPerPair={kgPerPair} />
            </aside>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
