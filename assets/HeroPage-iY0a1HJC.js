import{y as x,u as e,L as N,h as _}from"./index-Cadq5Ug_.js";import{a as $,H as z,u as S,f as v}from"./HeroCard-BCz8qG-z.js";import{A as C}from"./AccountShell-D0IEener.js";import{a as L}from"./useWorkshop-B_OLKWq5.js";const j=6.2,m=(a,t="pair",r="pairs")=>`${a.toLocaleString()} ${a===1?t:r}`;function y(a,t){let r=-1;if(a.forEach((h,s)=>{t>=h.at_pairs&&(r=s)}),r<0)return 0;if(r===a.length-1)return r;const n=a[r].at_pairs,p=a[r+1].at_pairs;return r+(t-n)/(p-n)}const P=`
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
  ${z}
`;function E({levels:a,pairs:t,planned:r,currentIdx:n,selected:p,onSelect:h}){const s=S(),d=x.useRef([]),c=x.useRef(null),o=a.length-1,k=y(a,t)/o*100,g=y(a,t+r)/o*100;x.useEffect(()=>{const i=d.current[p],l=c.current;!i||!l||l.scrollWidth<=l.clientWidth||l.scrollTo({left:i.offsetLeft-(l.clientWidth-i.offsetWidth)/2,behavior:s?"smooth":"auto"})},[p,s]);const u=i=>{var b;const l={ArrowRight:p+1,ArrowLeft:p-1,Home:0,End:o}[i.key];if(l==null)return;i.preventDefault();const f=Math.max(0,Math.min(o,l));h(f),(b=d.current[f])==null||b.focus()};return e.jsx("div",{className:"kkhp-scroll",ref:c,children:e.jsxs("div",{className:"kkhp-track",role:"tablist","aria-label":"Hero levels",onKeyDown:u,children:[e.jsxs("div",{className:"kkhp-rail","aria-hidden":"true",children:[e.jsx("i",{className:"plan",style:{width:`${s?g:0}%`}}),e.jsx("i",{className:"done",style:{width:`${s?k:0}%`}})]}),a.map((i,l)=>{const f=!i.reached&&t+r>=i.at_pairs,b=i.reached?l===n?"cur":"ok":f?"soon":"lock";return e.jsxs("button",{ref:w=>{d.current[l]=w},type:"button",role:"tab",id:`kkhp-tab-${l}`,"aria-controls":"kkhp-panel","aria-selected":p===l,tabIndex:p===l?0:-1,className:`kkhp-node ${b}`,onClick:()=>h(l),title:i.name,children:[e.jsxs("span",{className:"ring",children:[e.jsx("img",{src:`/images/shields/${i.shield}.svg`,alt:""}),i.reached&&e.jsx("span",{className:"tick","aria-hidden":"true",children:"✓"})]}),e.jsx("span",{className:"at",children:i.at_pairs.toLocaleString()}),e.jsx("span",{className:"sr-only",children:`${i.name}, ${m(i.at_pairs)}, ${i.reached?"reached":"not reached yet"}`})]},i.shield)})]})})}function T({level:a,index:t,total:r,pairs:n,currentIdx:p,kgPerPair:h,onSelect:s}){const d=Math.max(0,a.at_pairs-n),c=a.reached?t===p?{cls:"here",text:"You're here"}:{cls:"ok",text:"✓ Reached"}:{cls:"",text:`${m(d)} to go`},o=Math.min(100,n/a.at_pairs*100);return e.jsxs("div",{className:"kkhp-detail",id:"kkhp-panel",role:"tabpanel","aria-labelledby":`kkhp-tab-${t}`,"aria-live":"polite",children:[e.jsx("img",{className:`big ${a.reached?"":"lock"}`,src:`/images/shields/${a.shield}.svg`,alt:`${a.name} shield`},a.shield),e.jsxs("div",{children:[e.jsxs("div",{className:"kkhp-num",children:["Level ",a.number," of ",r]}),e.jsx("h2",{children:a.name}),e.jsx("span",{className:`kkhp-chip ${c.cls}`,children:c.text}),e.jsxs("dl",{className:"kkhp-facts",children:[e.jsxs("div",{children:[e.jsx("dt",{children:"Unlocks at"}),e.jsx("dd",{children:m(a.at_pairs)})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"Reward"}),e.jsx("dd",{children:a.reward})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"CO2e saved"}),e.jsxs("dd",{children:[v(a.at_pairs*h)," kg"]})]})]}),!a.reached&&e.jsxs("div",{className:"kkhp-mini",children:[e.jsx("div",{className:"bar",children:e.jsx("i",{style:{width:`${Math.max(1,o)}%`}})}),e.jsx("small",{children:`${n.toLocaleString()} of ${m(a.at_pairs)}`})]}),e.jsxs("div",{className:"kkhp-nav",children:[e.jsx("button",{type:"button",onClick:()=>s(t-1),disabled:t===0,children:"← Previous"}),e.jsx("button",{type:"button",onClick:()=>s(t+1),disabled:t===r-1,children:"Next →"})]})]})]})}function F({levels:a,pairs:t,planned:r,setPlanned:n,kgPerPair:p}){const s=t+r,d=a.filter(o=>!o.reached&&s>=o.at_pairs),c=a.find(o=>s<o.at_pairs);return e.jsxs("section",{className:"kkhp-card kkhp-plan","aria-labelledby":"kkhp-plan-h",children:[e.jsx("h2",{id:"kkhp-plan-h",className:"kkhp-h2",children:"Plan your next Klean"}),e.jsx("p",{className:"kkhp-hint",children:"Slide to see what your next pairs would save."}),e.jsxs("output",{htmlFor:"kkhp-range",children:["+",r," ",e.jsx("small",{children:r===1?"pair":"pairs"})]}),e.jsx("input",{id:"kkhp-range",className:"kkhp-range",type:"range",min:1,max:50,value:r,onChange:o=>n(Number(o.target.value)),"aria-label":"Pairs to Klean","aria-valuetext":m(r)}),e.jsxs("div",{className:"kkhp-scale","aria-hidden":"true",children:[e.jsx("span",{children:"1"}),e.jsx("span",{children:50})]}),e.jsxs("p",{className:"kkhp-res","aria-live":"polite",children:["That keeps another ",e.jsxs("b",{children:[v(r*p)," kg"]})," CO2e out of the air, ",v(s*p)," kg in all."," ",d.length>0?e.jsxs(e.Fragment,{children:["You'd unlock ",e.jsx("b",{children:d.map(o=>o.name).join(", ")}),d.length===1?`: ${d[0].reward}`:"","."]}):c&&e.jsxs(e.Fragment,{children:["Then ",(c.at_pairs-s).toLocaleString()," more ",c.at_pairs-s===1?"pair":"pairs"," to ",e.jsx("b",{children:c.name}),"."]})]}),e.jsxs(N,{to:"/services",className:"kkac-btn go",children:["Book a Klean ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})]})}function H(){const{hero:a,error:t,reload:r}=L(),n=(a==null?void 0:a.levels)||[],p=a!=null&&a.level?a.level.number-1:-1,[h,s]=x.useState(null),[d,c]=x.useState(1),o=x.useMemo(()=>a?a.next?a.next.number-1:n.length-1:0,[a,n.length]),k=h??o,g=a&&a.pairs>0?Number(a.co2e_kg)/a.pairs:j,u=i=>s(Math.max(0,Math.min(n.length-1,i)));return e.jsxs("div",{className:"kkac",children:[e.jsx("style",{children:C+P}),e.jsxs("div",{className:"kkac-wrap",children:[e.jsxs(N,{className:"kkac-back",to:"/orders",children:[e.jsx("span",{"aria-hidden":"true",children:"←"})," Orders"]}),e.jsx("header",{className:"kkac-hero",children:e.jsxs("div",{children:[e.jsx("h1",{children:"Every Klean counts"}),e.jsxs("p",{className:"sub",children:["Each pair you Klean, trade in or donate gets a second life and keeps ",j," kg CO2e out of the air. Climb from Sole Sidekick to Climate Superhero."]})]})}),t?e.jsxs("div",{className:"kkhp-err",role:"alert",style:{marginTop:26},children:[e.jsx("h2",{children:"We couldn't load your hero card"}),e.jsx("p",{children:"Check your connection and try again."}),e.jsx("button",{type:"button",className:"kkac-btn",onClick:r,children:"Try again"})]}):a?e.jsxs("div",{className:"kkac-grid",children:[e.jsx("div",{className:"kkhp-main",children:e.jsxs("section",{className:"kkhp-card","aria-labelledby":"kkhp-path-h",children:[e.jsx("h2",{id:"kkhp-path-h",className:"kkhp-h2",children:"Your path"}),e.jsx("p",{className:"kkhp-hint",children:"Tap a shield to see what it takes and what you get."}),e.jsx(E,{levels:n,pairs:a.pairs,planned:d,currentIdx:p,selected:k,onSelect:u}),n[k]&&e.jsx(T,{level:n[k],index:k,total:n.length,pairs:a.pairs,currentIdx:p,kgPerPair:g,onSelect:u})]})}),e.jsxs("aside",{className:"kkhp-aside",children:[e.jsx($,{hero:a}),e.jsx(F,{levels:n,pairs:a.pairs,planned:d,setPlanned:c,kgPerPair:g})]})]}):e.jsxs("div",{className:"kkac-grid","aria-busy":"true","aria-label":"Loading your hero card",children:[e.jsxs("div",{className:"kkhp-main",children:[e.jsx("div",{className:"kkac-skel kkhp-skel-track"}),e.jsx("div",{className:"kkac-skel kkhp-skel-card"})]}),e.jsx("div",{className:"kkhp-aside",children:e.jsx("div",{className:"kkac-skel kkhp-skel-card"})})]})]}),e.jsx(_,{})]})}export{H as default};
