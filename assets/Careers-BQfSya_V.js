import{y as s,j as h,u as e,L as t,h as x}from"./index-BAyhY3JD.js";import{C as m,P as d,J as g}from"./CareersShell-BLbPq9ur.js";const u={hero_title:"Build Your Future With KleanKickx.",hero_text:`We're building more than a sneaker care brand. We're building a team of people who care about quality, creativity, customer experience, and doing great work.

Think you've got what it takes? Come build with us.`},f=`
  .kkcp-hero{background:var(--ink);color:#fff;padding:clamp(64px,10vw,128px) 0 clamp(56px,8vw,96px)}
  .kkcp-hero h1{font-size:clamp(54px,10.5vw,148px);line-height:.9;max-width:9.5em}
  .kkcp-hero .row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:32px;align-items:end;margin-top:36px;padding-top:28px;border-top:2px solid rgba(255,255,255,.25)}
  .kkcp-hero p{margin:0 0 14px;max-width:56ch;font-size:19px;line-height:1.5;color:rgba(255,255,255,.86)}
  .kkcp-hero p:last-child{margin:0;color:#fff;font-weight:600}
  .kkcp-hero .kkcr-btn.go:hover{background:#fff;border-color:#fff;color:var(--ink)}
  .kkcp-life{display:grid;grid-template-columns:1fr 1.2fr;gap:28px 56px}
  .kkcp-life p{margin:0 0 16px;font-size:20px;line-height:1.5;max-width:56ch}
  .kkcp-why{background:var(--tint)}
  .kkcp-why dl{margin:36px 0 0;border-top:2px solid var(--ink)}
  .kkcp-why dl div{display:grid;grid-template-columns:1fr 1.6fr;gap:6px 40px;padding:20px 0;border-bottom:1px solid rgba(10,11,10,.18)}
  .kkcp-why dt{font-family:var(--display);text-transform:uppercase;font-size:30px;line-height:1}
  .kkcp-why dd{margin:0;font-size:18px;line-height:1.5;max-width:56ch}
  .kkcp-why .kkcr-btn{margin-top:32px}
  .kkcp-values ul{list-style:none;margin:36px 0 0;padding:0;display:grid;grid-template-columns:repeat(6,1fr);gap:14px}
  .kkcp-values li{grid-column:span 2;display:flex;flex-direction:column;justify-content:space-between;gap:36px;min-height:220px;padding:22px;background:#fff;border:1px solid var(--line)}
  /* Five cards: three on top, two wide ones below */
  .kkcp-values li:nth-child(4):nth-last-child(2),.kkcp-values li:nth-child(5):last-child{grid-column:span 3}
  .kkcp-values li:first-child{background:var(--green);border-color:var(--green);color:#fff}
  .kkcp-values li:nth-child(4){background:var(--ink);border-color:var(--ink);color:#fff}
  .kkcp-values h3{font-family:var(--display);text-transform:uppercase;font-size:30px;line-height:1.05;text-wrap:balance}
  .kkcp-values p{margin:0;font-size:17px;line-height:1.45}
  .kkcp-roles{background:#fff;border-top:2px solid var(--ink)}
  .kkcp-list{list-style:none;margin:36px 0 0;padding:0;border-top:2px solid var(--ink)}
  .kkcp-list a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 32px;align-items:center;padding:26px 0;border-bottom:1px solid var(--line);color:inherit;text-decoration:none}
  .kkcp-list h3{font-size:28px;font-weight:700;line-height:1.1;transition:color .2s}
  .kkcp-list a:hover h3{color:var(--green)}
  .kkcp-list p{margin:8px 0 12px;font-size:17px;line-height:1.45;color:var(--muted);max-width:64ch}
  .kkcp-list a:hover .kkcr-btn{background:var(--ink);color:#fff}
  .kkcp-list a:hover .ar{transform:translateX(5px)}
  .kkcp-roles .kkcr-note{margin-top:36px;background:var(--paper)}
  .kkcp-wait{margin-top:36px;height:120px;background:var(--paper)}
  @media (max-width:860px){
    .kkcp-values ul{grid-template-columns:1fr 1fr}
    .kkcp-values li,.kkcp-values li:nth-child(4):nth-last-child(2){grid-column:span 1;min-height:190px}
    .kkcp-values li:nth-child(5):last-child{grid-column:1 / -1;min-height:0}
  }
  @media (max-width:700px){
    .kkcr-sec{padding:52px 0}
    .kkcp-hero .row,.kkcp-life,.kkcp-why dl div,.kkcp-list a{grid-template-columns:1fr}
    .kkcp-hero .kkcr-btn,.kkcp-list .kkcr-btn{width:100%}
    .kkcp-life p{font-size:18px}
  }
  @media (max-width:520px){
    .kkcp-values ul{grid-template-columns:1fr}
    .kkcp-values li{min-height:0;gap:18px}
  }
`;function b(){var o,p;const[a,k]=s.useState(null),[c,n]=s.useState(!1),l=s.useCallback(()=>{n(!1),h.get("/api/careers/").then(i=>k(i.data)).catch(()=>n(!0))},[]);s.useEffect(l,[l]);const r=(a==null?void 0:a.content)||u;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"kkcr",children:[e.jsx("style",{children:m+f}),e.jsx("section",{className:"kkcp-hero",children:e.jsxs("div",{className:"kkcr-wrap",children:[e.jsx("h1",{children:r.hero_title}),e.jsxs("div",{className:"row",children:[e.jsx("div",{children:e.jsx(d,{text:r.hero_text})}),e.jsxs(t,{to:"/careers#roles",className:"kkcr-btn go",children:["Explore Open Roles ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})]})]})}),r.life_text&&e.jsx("section",{className:"kkcr-sec",children:e.jsxs("div",{className:"kkcr-wrap kkcp-life",children:[e.jsx("h2",{children:r.life_title}),e.jsx("div",{children:e.jsx(d,{text:r.life_text})})]})}),((o=r.why)==null?void 0:o.length)>0&&e.jsx("section",{className:"kkcr-sec kkcp-why",children:e.jsxs("div",{className:"kkcr-wrap",children:[e.jsx("h2",{children:r.why_title}),e.jsx("dl",{children:r.why.map(i=>e.jsxs("div",{children:[e.jsx("dt",{children:i.title}),e.jsx("dd",{children:i.text})]},i.title))}),e.jsxs(t,{to:"/careers#roles",className:"kkcr-btn",children:["See available roles ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})]})}),((p=r.values)==null?void 0:p.length)>0&&e.jsx("section",{className:"kkcr-sec kkcp-values",children:e.jsxs("div",{className:"kkcr-wrap",children:[e.jsx("h2",{children:r.values_title}),e.jsx("ul",{children:r.values.map(i=>e.jsxs("li",{children:[e.jsx("h3",{children:i.title}),e.jsx("p",{children:i.text})]},i.title))})]})}),e.jsx("section",{className:"kkcr-sec kkcp-roles",id:"roles",children:e.jsxs("div",{className:"kkcr-wrap",children:[e.jsx("h2",{children:"Open Opportunities"}),c&&e.jsxs("div",{className:"kkcr-note",role:"alert",children:[e.jsx("h3",{children:"We couldn't load the roles"}),e.jsx("p",{children:"Check your connection and try again."}),e.jsx("button",{type:"button",className:"kkcr-btn",onClick:l,children:"Try again"})]}),!c&&!a&&e.jsx("div",{className:"kkcp-wait",role:"status","aria-label":"Loading roles"}),a&&a.jobs.length===0&&e.jsxs("div",{className:"kkcr-note",children:[e.jsx("h3",{children:"No Open Roles at the Moment."}),e.jsx("p",{children:"We're always building something exciting. Check back for future opportunities to join the KleanKickx team."})]}),a&&a.jobs.length>0&&e.jsx("ul",{className:"kkcp-list",children:a.jobs.map(i=>e.jsx("li",{children:e.jsxs(t,{to:`/careers/${i.slug}`,children:[e.jsxs("div",{children:[e.jsx("h3",{children:i.title}),e.jsx("p",{children:i.short_description}),e.jsx(g,{job:i})]}),e.jsxs("span",{className:"kkcr-btn",children:["View Role ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})]})},i.slug))})]})})]}),e.jsx(x,{})]})}export{b as default};
