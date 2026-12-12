import{P as g,u as e,L as f,h as u}from"./index-BAyhY3JD.js";import{H as v,a as j}from"./HeroCard-4YlVJc24.js";import{b,u as y}from"./useWorkshop-BDmPUdE2.js";const w=[["upper","Upper"],["midsole","Midsole"],["outsole","Outsole"],["structure","Structure"]],N=`
  .kkr{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;--tint:#E9F4E7;--amber:#9A5B00;
    --display:"Anton","Arial Narrow",Impact,sans-serif;background:var(--paper);color:var(--ink);font-family:"League Spartan",system-ui,sans-serif;min-height:100vh}
  .kkr-wrap{max-width:1100px;margin:0 auto;padding:0 20px 72px}
  .kkr-back{display:inline-block;margin-top:28px;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);text-decoration:none}
  .kkr-top{padding:16px 0 22px;border-bottom:2px solid var(--ink)}
  .kkr-eyebrow{margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--green)}
  .kkr-top h1{margin:8px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(44px,7vw,88px);line-height:.9}
  .kkr-top p{margin:12px 0 0;color:var(--muted);font-size:17px;max-width:56ch}
  .kkr-grid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:24px;align-items:start;margin-top:26px}
  .kkr-pair{background:#fff;border:1px solid var(--line);padding:22px;display:grid;gap:16px}
  .kkr-pair+.kkr-pair{margin-top:24px}
  .kkr-pair h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px;line-height:1}
  .kkr-pair .meta{font-size:13px;color:var(--muted);letter-spacing:.06em;text-transform:uppercase}
  .kkr-ba{display:grid;grid-template-columns:1fr 1fr;gap:6px}
  .kkr-ba figure{margin:0;position:relative;background:var(--tint);aspect-ratio:4/3;overflow:hidden}
  .kkr-ba img{width:100%;height:100%;object-fit:cover;display:block}
  .kkr-ba figcaption{position:absolute;left:0;top:0;padding:4px 8px;font-size:11px;font-weight:600;letter-spacing:.14em;color:#fff;background:var(--ink)}
  .kkr-ba figure.a figcaption{background:var(--green)}
  .kkr-score{display:flex;align-items:center;gap:14px}
  .kkr-score b{font-family:var(--display);font-weight:400;font-size:56px;line-height:1;font-variant-numeric:tabular-nums}
  .kkr-score b.g{color:var(--green)}
  .kkr-score span{flex:1;height:8px;background:var(--line);position:relative}
  .kkr-score span i{position:absolute;top:0;bottom:0;background:var(--green)}
  .kkr-parts{display:grid;gap:6px;font-size:14px}
  .kkr-parts div{display:grid;grid-template-columns:96px 1fr 70px;gap:10px;align-items:center}
  .kkr-parts i{display:block;height:6px;background:var(--line);position:relative}
  .kkr-parts i b{position:absolute;inset:0 auto 0 0;background:var(--green)}
  .kkr-parts span:last-child{text-align:right;color:var(--muted);font-variant-numeric:tabular-nums}
  .kkr-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0;border-top:2px solid var(--ink)}
  .kkr-facts div{padding:12px 12px 12px 0}
  .kkr-facts b{display:block;font-family:var(--display);font-weight:400;font-size:28px;line-height:1.1}
  .kkr-facts span{font-size:13px;color:var(--muted)}
  .kkr-note{padding:12px 14px;background:#FFF6DC;color:#6B4E00;font-size:15px}
  .kkr-tips{margin:0;padding-left:18px;color:var(--muted);font-size:15px;line-height:1.5}
  .kkr-empty{margin-top:26px;background:#fff;border:1px solid var(--line);padding:40px 22px;text-align:center;color:var(--muted)}
  @media (max-width:860px){.kkr-grid{grid-template-columns:1fr}}
  ${v}
`;function z({pair:r,index:n}){var o,p,d,c,k,x,h;const s=(o=r.scores)==null?void 0:o.before,a=(p=r.scores)==null?void 0:p.after,i=Math.min((s==null?void 0:s.overall)??0,(a==null?void 0:a.overall)??0),l=Math.max((s==null?void 0:s.overall)??0,(a==null?void 0:a.overall)??0);return e.jsxs("article",{className:"kkr-pair",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"meta",children:["Pair ",n+1," · ",r.service,r.size?` · ${r.size}`:""]}),e.jsx("h2",{children:[r.brand,r.model].filter(Boolean).join(" ")||"Your pair"})]}),e.jsxs("div",{className:"kkr-ba",children:[e.jsxs("figure",{children:[((d=r.photos)==null?void 0:d.before)&&e.jsx("img",{src:r.photos.before,alt:"Your pair when it arrived"}),e.jsx("figcaption",{children:"BEFORE"})]}),e.jsxs("figure",{className:"a",children:[((c=r.photos)==null?void 0:c.after)&&e.jsx("img",{src:r.photos.after,alt:"Your pair after the Klean"}),e.jsx("figcaption",{children:"AFTER"})]})]}),s&&a&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"kkr-score","aria-label":`Condition score ${s.overall} before, ${a.overall} after, out of 100`,children:[e.jsx("b",{children:s.overall}),e.jsx("span",{"aria-hidden":"true",children:e.jsx("i",{style:{left:`${i}%`,width:`${l-i}%`}})}),e.jsx("b",{className:"g",children:a.overall})]}),e.jsx("div",{className:"kkr-parts",children:w.map(([t,m])=>a[t]!=null?e.jsxs("div",{children:[e.jsx("span",{children:m}),e.jsx("i",{children:e.jsx("b",{style:{width:`${a[t]}%`}})}),e.jsxs("span",{children:[s[t]??"—"," → ",a[t]]})]},t):null)})]}),e.jsxs("div",{className:"kkr-facts",children:[r.wear_left_months&&e.jsxs("div",{children:[e.jsxs("b",{children:[r.wear_left_months.low,"–",r.wear_left_months.high," months"]}),e.jsx("span",{children:"estimated wear left"})]}),e.jsxs("div",{children:[e.jsxs("b",{children:[r.co2e_kg," kg"]}),e.jsx("span",{children:"CO2e kept out of the air"})]}),((k=r.materials)==null?void 0:k.length)>0&&e.jsxs("div",{children:[e.jsx("b",{children:r.materials.length}),e.jsx("span",{children:"materials Kleaned their own way"})]})]}),((x=r.damage)==null?void 0:x.length)>0&&e.jsxs("p",{className:"kkr-note",children:["We noticed: ",r.damage.join("; "),". Kleaning can't fix this, but a repair can."]}),((h=r.care_tips)==null?void 0:h.length)>0&&e.jsxs("div",{children:[e.jsx("p",{className:"kkr-eyebrow",children:"Keep them fresh"}),e.jsx("ul",{className:"kkr-tips",children:r.care_tips.map(t=>e.jsx("li",{children:t},t))})]})]})}function C(){const{orderReferenceCode:r}=g(),{data:n,error:s}=b(r),a=y(),i=n==null?void 0:n.report;return e.jsxs("div",{className:"kkr",children:[e.jsx("style",{children:N}),e.jsxs("div",{className:"kkr-wrap",children:[e.jsxs(f,{className:"kkr-back",to:`/orders/${r}`,children:["← Order ",r]}),e.jsxs("header",{className:"kkr-top",children:[e.jsx("h1",{children:"Before and after"}),i&&e.jsxs("p",{children:[i.co2e_kg," kg CO2e kept out of the air because ",i.pairs.length===1?"this pair stays":"these pairs stay"," in use. Scores are estimates from photos."]})]}),s==="not_found"&&e.jsx("p",{className:"kkr-empty",children:"We couldn't find this order on your account."}),n&&!i&&e.jsx("p",{className:"kkr-empty",children:"Your report appears here when your Klean is done. We'll email and text you."}),i&&e.jsxs("div",{className:"kkr-grid",children:[e.jsx("div",{children:i.pairs.map((l,o)=>e.jsx(z,{pair:l,index:o},l.pair_id||o))}),e.jsx("aside",{children:e.jsx(j,{hero:a})})]})]}),e.jsx(u,{})]})}export{C as default};
