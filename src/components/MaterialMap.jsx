// What each part of a pair is made of and how to look after it, from the workshop's material map.
import React from 'react';

// Where each numbered part sits on the side-view drawing (viewBox 0 0 320 150).
const SPOTS = {
  laces: [150, 40],
  upper: [110, 72],
  overlays: [196, 70],
  collar_lining: [242, 40],
  heel: [282, 78],
  midsole: [170, 112],
  outsole: [120, 134],
};

export const MATERIAL_MAP_CSS = `
  .kkmm{display:grid;grid-template-columns:minmax(0,260px) minmax(0,1fr);gap:18px;align-items:start}
  .kkmm svg{width:100%;height:auto;display:block}
  .kkmm-shoe{fill:var(--paper,#F4F1EA);stroke:var(--ink,#111);stroke-width:2}
  .kkmm-sole{fill:#fff;stroke:var(--ink,#111);stroke-width:2}
  .kkmm-dot circle{fill:var(--ink,#111)}
  .kkmm-dot text{fill:#fff;font:600 11px system-ui,sans-serif;text-anchor:middle;dominant-baseline:central}
  .kkmm ol{list-style:none;margin:0;padding:0;display:grid;gap:10px}
  .kkmm li{display:grid;grid-template-columns:24px minmax(0,1fr);gap:10px;font-size:14px}
  .kkmm li>span{width:24px;height:24px;border-radius:50%;background:var(--ink,#111);color:#fff;font-size:11px;font-weight:600;display:grid;place-items:center}
  .kkmm li b{font-weight:600}
  .kkmm li i{display:block;font-style:normal;color:var(--muted,#555)}
  .kkmm-pass{display:inline-block;margin-top:12px;font-size:14px;font-weight:600}
  @media (max-width:600px){.kkmm{grid-template-columns:1fr}.kkmm svg{max-width:280px}}
`;

const pretty = (code) => (code || '').replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());

export default function MaterialMap({ map, passportUrl }) {
  const rows = (map || []).filter((r) => r && r.region);
  if (!rows.length) return null;
  return (
    <div>
      <div className="kkmm">
        <svg viewBox="0 0 320 150" role="img" aria-label="Side view of the shoe with each part numbered">
          <path className="kkmm-shoe" d="M20 112 C22 84 40 70 70 62 L128 34 C140 28 160 28 170 36 L214 30 C236 24 258 22 272 30 C292 42 302 70 300 104 L300 112 Z" />
          <path className="kkmm-sole" d="M14 112 H304 C306 124 300 130 290 132 H34 C20 132 12 124 14 112 Z" />
          {rows.map((r) => {
            const [x, y] = SPOTS[r.region] || [160, 80];
            return (
              <g key={r.region} className="kkmm-dot">
                <circle cx={x} cy={y} r="10" />
                <text x={x} y={y}>{r.n}</text>
              </g>
            );
          })}
        </svg>
        <ol>
          {rows.map((r) => (
            <li key={r.region}>
              <span aria-hidden="true">{r.n}</span>
              <div>
                <b>{r.label || pretty(r.region)}</b>: {pretty(r.material)}
                {r.care && <i>{r.care}</i>}
              </div>
            </li>
          ))}
        </ol>
      </div>
      {passportUrl && (
        <a className="kkmm-pass" href={passportUrl} target="_blank" rel="noopener noreferrer">See this pair's passport →</a>
      )}
    </div>
  );
}
