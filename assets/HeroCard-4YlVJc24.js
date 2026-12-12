import{u as i,y as c}from"./index-BAyhY3JD.js";const p=()=>{var e;return typeof window<"u"&&((e=window.matchMedia)==null?void 0:e.call(window,"(prefers-reduced-motion: reduce)").matches)};function m(e,t=1100){const[n,r]=c.useState(0);return c.useEffect(()=>{if(e==null)return;if(p()||e===0){r(e);return}let a;const s=performance.now(),o=l=>{const d=Math.min(1,(l-s)/t);r(e*(1-(1-d)**3)),d<1&&(a=requestAnimationFrame(o))};return a=requestAnimationFrame(o),()=>cancelAnimationFrame(a)},[e,t]),n}function h(){const[e,t]=c.useState(!1);return c.useEffect(()=>{const n=requestAnimationFrame(()=>t(!0));return()=>cancelAnimationFrame(n)},[]),e}const k=e=>e.toLocaleString(void 0,{minimumFractionDigits:1,maximumFractionDigits:1}),g=`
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
`;function f({hero:e}){const t=m(e?Number(e.co2e_kg):null),n=m(e?e.pairs:null),r=h();if(!e)return null;const a=e.level,s=e.next,o=a?a.shield:"sole-sidekick",l=s?Math.round(s.progress*100):100;return i.jsxs("section",{className:"kkh","aria-label":"Your climate hero card",children:[i.jsxs("div",{className:"kkh-top",children:[i.jsx("img",{src:`/images/shields/${o}.svg`,alt:a?`${a.name} shield`:"First shield",className:a?"":"off"}),i.jsxs("div",{children:[i.jsx("div",{className:"kkh-lvl",children:a?`Level ${a.number} of 8`:"Your first Klean unlocks it"}),i.jsx("div",{className:"kkh-name",children:a?a.name:"Climate hero"})]})]}),i.jsxs("div",{className:"kkh-stats",children:[i.jsxs("div",{children:[i.jsx("b",{className:"g","aria-label":`${e.co2e_kg} kg`,children:k(t)}),i.jsx("span",{children:"kg CO2e kept out of the air"})]}),i.jsxs("div",{children:[i.jsx("b",{"aria-label":String(e.pairs),children:Math.round(n).toLocaleString()}),i.jsxs("span",{children:[e.pairs===1?"pair":"pairs"," given a second life"]})]})]}),s?i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"kkh-prog",children:[i.jsx("div",{className:"kkh-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":l,"aria-label":`Progress to ${s.name}`,children:i.jsx("i",{style:{width:r?`${Math.max(2,l)}%`:0}})}),i.jsx("img",{src:`/images/shields/${s.shield}.svg`,alt:""})]}),i.jsxs("p",{className:"kkh-next",children:[s.pairs_to_go," more ",s.pairs_to_go===1?"pair":"pairs"," to ",i.jsx("b",{children:s.name}),": ",s.reward,"."]})]}):i.jsx("p",{className:"kkh-top-msg",children:"You've reached the top level. Every pair still counts."})]})}export{g as H,f as a,k as f,h as u};
