import{u as e,R as p}from"./index-Cadq5Ug_.js";const d=`
  .kkcr{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;--green-hi:#4CB84C;--tint:#E9F4E7;--red:#B42318;
    --display:"Anton","Arial Narrow",Impact,sans-serif;--spring:cubic-bezier(.2,1.25,.3,1);
    background:var(--paper);color:var(--ink);font-family:"League Spartan",system-ui,sans-serif;min-height:100vh}
  .kkcr-wrap{max-width:1160px;margin:0 auto;padding:0 20px}
  .kkcr h1,.kkcr h2,.kkcr h3{margin:0;font-weight:400}
  .kkcr h1,.kkcr h2{font-family:var(--display);text-transform:uppercase;text-wrap:balance}
  .kkcr h2{font-size:clamp(38px,5vw,64px);line-height:.95}
  .kkcr-sec{padding:72px 0;scroll-margin-top:72px}
  .kkcr-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:8px 24px;border:2px solid var(--ink);border-radius:2px;background:transparent;
    color:var(--ink);font:inherit;font-size:16px;font-weight:700;text-decoration:none;cursor:pointer;transition:background .2s,color .2s,border-color .2s}
  .kkcr-btn .ar{transition:transform .3s var(--spring)}
  .kkcr-btn:hover:not(:disabled){background:var(--ink);color:#fff}
  .kkcr-btn:hover:not(:disabled) .ar{transform:translateX(5px)}
  .kkcr-btn.go{background:var(--green);border-color:var(--green);color:#fff}
  .kkcr-btn.go:hover:not(:disabled){background:var(--ink);border-color:var(--ink)}
  .kkcr-btn:disabled{opacity:.55;cursor:default}
  .kkcr :focus-visible{outline:2px solid var(--green);outline-offset:3px}
  .kkcr-tags{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0;padding:0;list-style:none;font-size:15px;color:var(--muted)}
  .kkcr-tags b{color:var(--ink);font-weight:700}
  .kkcr-note{padding:40px 28px;background:#fff;border:1px solid var(--line);text-align:center}
  .kkcr-note h3{font-family:var(--display);text-transform:uppercase;font-size:34px;line-height:1.05}
  .kkcr-note p{margin:12px auto 0;max-width:46ch;color:var(--muted);font-size:17px;line-height:1.5}
  .kkcr-note .kkcr-btn{margin-top:20px}
`,l=n=>new Date(n).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),k=({text:n,className:i})=>(n||"").split(/\r?\n\s*\r?\n/).filter(r=>r.trim()).map((r,t)=>e.jsx("p",{className:i,children:r.trim()},t)),o=n=>n.split(/\*\*(.+?)\*\*/g).map((i,r)=>r%2?e.jsx("strong",{children:i},r):i),x=({text:n})=>{const i=[];return(n||"").split(/\r?\n/).forEach(r=>{const t=r.trim(),a=i[i.length-1];if(!t)i.push({type:"gap"});else if(/^#{1,3}\s/.test(t))i.push({type:"h",text:t.replace(/^#+\s*/,"")});else if(/^[-*•]\s+/.test(t)){const s=t.replace(/^[-*•]\s+/,"");(a==null?void 0:a.type)==="ul"?a.items.push(s):i.push({type:"ul",items:[s]})}else(a==null?void 0:a.type)==="p"?a.lines.push(t):i.push({type:"p",lines:[t]})}),i.map((r,t)=>r.type==="h"?e.jsx("h3",{children:o(r.text)},t):r.type==="ul"?e.jsx("ul",{children:r.items.map((a,s)=>e.jsx("li",{children:o(a)},s))},t):r.type==="p"?e.jsx("p",{children:r.lines.map((a,s)=>e.jsxs(p.Fragment,{children:[s>0&&e.jsx("br",{}),o(a)]},s))},t):null)},h=({job:n})=>e.jsxs("ul",{className:"kkcr-tags",children:[e.jsx("li",{children:e.jsx("b",{children:n.location})}),e.jsx("li",{children:n.employment_type_label}),n.department&&e.jsx("li",{children:n.department}),n.deadline&&e.jsxs("li",{children:["Apply by ",e.jsx("b",{children:l(n.deadline)})]})]});export{d as C,x as F,h as J,k as P};
