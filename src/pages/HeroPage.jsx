// The customer's climate hero: their card and all eight shields.
import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import HeroCard, { HERO_CSS } from '../components/HeroCard';
import { ACCOUNT_CSS } from '../components/AccountShell';
import { useHero } from '../hooks/useWorkshop';

const CSS = `
  .kkhl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:2px solid var(--ink)}
  .kkhl li{padding:16px 10px;text-align:center;border-bottom:1px solid var(--line);border-right:1px solid var(--line)}
  .kkhl li:nth-child(4n){border-right:0}
  .kkhl img{width:min(110px,100%);height:auto}
  .kkhl li.no img{opacity:.3;filter:grayscale(1)}
  .kkhl b{display:block;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:20px;line-height:1.05;margin-top:6px}
  .kkhl span{display:block;font-size:13px;color:var(--muted);margin-top:4px}
  @media (max-width:700px){.kkhl{grid-template-columns:repeat(2,minmax(0,1fr))}.kkhl li:nth-child(4n){border-right:1px solid var(--line)}.kkhl li:nth-child(2n){border-right:0}}
  ${HERO_CSS}
`;

export default function HeroPage() {
  const hero = useHero();
  return (
    <div className="kkac">
      <style>{ACCOUNT_CSS + CSS}</style>
      <div className="kkac-wrap">
        <Link className="kkac-back" to="/orders"><span aria-hidden="true">←</span> Orders</Link>
        <header className="kkac-hero">
          <div>
            <p className="kkac-eyebrow">Climate hero</p>
            <h1>Every Klean counts</h1>
            <p className="sub">Each pair you Klean, trade in or donate gets a second life and keeps 6.2 kg CO2e out of the air. Climb from Sole Sidekick to Climate Superhero.</p>
          </div>
        </header>
        <div className="kkac-grid">
          <div className="kkac-col">
            <ul className="kkhl" aria-label="Hero levels">
              {(hero?.levels || []).map((l) => (
                <li key={l.shield} className={l.reached ? '' : 'no'}>
                  <img src={`/images/shields/${l.shield}.svg`} alt={`${l.name} shield${l.reached ? '' : ' (not reached yet)'}`} />
                  <b>{l.name}</b>
                  <span>{l.at_pairs.toLocaleString()} {l.at_pairs === 1 ? 'pair' : 'pairs'} · {l.reward}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside><HeroCard hero={hero} /></aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}
