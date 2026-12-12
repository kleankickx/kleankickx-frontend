import{O as v,y as d,j as y,u as e,L as j}from"./index-BAyhY3JD.js";const w=`
  .kkpm{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;--tint:#E9F4E7;--red:#B42318;
    --display:"Anton","Arial Narrow",Impact,sans-serif;--spring:cubic-bezier(.2,1.25,.3,1);--swift:cubic-bezier(.77,0,.18,1);
    min-height:70vh;background:var(--paper);color:var(--ink);font-family:"League Spartan",system-ui,sans-serif;padding:56px 0 96px}
  .kkpm-wrap{max-width:1180px;margin:0 auto;padding:0 24px}
  .kkpm-eyebrow{margin:0;font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--green)}
  .kkpm-h1{margin:10px 0 0;font-family:var(--display);font-weight:400;font-size:clamp(56px,9vw,112px);line-height:.88;text-transform:uppercase;letter-spacing:-.01em}
  .kkpm-lede{max-width:560px;margin:18px 0 0;font-size:18px;line-height:1.5;color:var(--muted)}
  .kkpm-lede b{color:var(--ink)}
  .kkpm-rule{height:2px;margin:36px 0 0;background:var(--ink)}

  .kkpm-sec{margin-top:48px}
  .kkpm-sechead{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:18px}
  .kkpm-sechead h2{margin:0;font-family:var(--display);font-weight:400;font-size:32px;line-height:1;text-transform:uppercase}
  .kkpm-sechead span{font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
  .kkpm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,360px),1fr));gap:24px;align-items:start}

  .kkpm-card{display:flex;flex-direction:column;background:#fff;border:2px solid var(--ink);
    animation:kkpmIn .6s var(--swift) both;animation-delay:calc(var(--i,0) * 80ms)}
  @keyframes kkpmIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
  .kkpm-img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;background:var(--tint);border-bottom:2px solid var(--ink)}

  /* Ticket: green stub with the percentage, perforation, details */
  .kkpm-tix{--stub:112px;position:relative;flex:1;display:grid;grid-template-columns:var(--stub) 1fr;background:var(--tint)}
  .kkpm-tix::before,.kkpm-tix::after{content:"";position:absolute;left:calc(var(--stub) - 10px);width:20px;height:20px;border-radius:50%;
    background:var(--paper);border:2px solid var(--ink);z-index:1}
  .kkpm-tix::before{top:-12px}
  .kkpm-tix::after{bottom:-12px}
  .kkpm-card:has(.kkpm-img) .kkpm-tix::before{display:none}
  .kkpm-stub{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:22px 8px;background:var(--green);color:#fff;text-align:center}
  .kkpm-stub .amt{font-family:var(--display);font-size:52px;line-height:.85}
  .kkpm-stub .amt i{font-style:normal;font-size:.5em;vertical-align:.7em;margin-left:2px}
  .kkpm-stub .off{font-size:12px;font-weight:800;letter-spacing:.3em;margin-right:-.3em}
  .kkpm-body{display:flex;flex-direction:column;min-width:0;padding:20px 20px 20px 24px;border-left:2px dashed rgba(26,122,26,.45)}
  .kkpm-tag{align-self:flex-start;display:inline-flex;align-items:center;gap:7px;padding:4px 8px;background:#fff;border:1.5px solid var(--green);
    font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--green)}
  .kkpm-tag.soon{border-color:var(--ink);color:var(--ink)}
  .kkpm-tag .dot{width:7px;height:7px;border-radius:50%;background:currentColor;animation:kkpmPulse 1.6s ease-in-out infinite}
  @keyframes kkpmPulse{50%{opacity:.25}}
  .kkpm-body h3{margin:12px 0 0;font-family:var(--display);font-weight:400;font-size:28px;line-height:1;text-transform:uppercase;overflow-wrap:anywhere}
  .kkpm-body p{margin:8px 0 0;font-size:15px;line-height:1.5;color:var(--muted)}
  .kkpm-when{margin-top:12px;font-size:13px;font-weight:700;color:var(--ink)}
  .kkpm-when span{font-weight:500;color:var(--muted)}
  .kkpm-go{margin-top:auto;padding-top:18px}
  .kkpm-btn{display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 20px;border:2px solid var(--ink);background:var(--ink);color:#fff;
    font:inherit;font-size:15px;font-weight:700;text-decoration:none;cursor:pointer;transition:background .2s,border-color .2s}
  .kkpm-btn::after{content:"→";transition:transform .3s var(--spring)}
  .kkpm-btn:hover{background:var(--green);border-color:var(--green)}
  .kkpm-btn:hover::after{transform:translateX(4px)}
  .kkpm-btn.ghost{background:transparent;color:var(--ink)}
  .kkpm-btn.ghost:hover{background:var(--ink);color:#fff;border-color:var(--ink)}
  .kkpm-auto{display:block;margin-top:10px;font-size:12px;font-weight:700;letter-spacing:.06em;color:var(--green)}

  /* Partner-code note */
  .kkpm-code{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:18px;margin-top:56px;padding:22px 24px;border:2px solid var(--ink);background:#fff}
  .kkpm-code .ic{width:48px;height:48px;display:grid;place-items:center;background:var(--ink);color:#fff}
  .kkpm-code b{display:block;font-size:17px}
  .kkpm-code p{margin:4px 0 0;font-size:15px;color:var(--muted);line-height:1.45}

  /* Empty / error */
  .kkpm-empty{margin-top:48px;padding:48px 28px;border:2px dashed var(--line);background:#fff;text-align:center}
  .kkpm-empty h2{margin:0;font-family:var(--display);font-weight:400;font-size:40px;line-height:1;text-transform:uppercase}
  .kkpm-empty p{max-width:460px;margin:12px auto 0;font-size:16px;line-height:1.5;color:var(--muted)}
  .kkpm-empty .row{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:22px}
  .kkpm-empty.err{border-color:var(--red)}

  /* Loading */
  .kkpm-skel{height:300px;border:2px solid var(--line);background:linear-gradient(90deg,#fff 0%,#EEF2EC 50%,#fff 100%);background-size:200% 100%;animation:kkpmShim 1.3s linear infinite}
  @keyframes kkpmShim{to{background-position:-200% 0}}

  .kkpm a:focus-visible,.kkpm button:focus-visible{outline:2px solid var(--green);outline-offset:3px}
  @media (max-width:560px){
    .kkpm{padding:36px 0 72px}.kkpm-wrap{padding:0 16px}
    .kkpm-tix{--stub:88px}.kkpm-stub .amt{font-size:40px}.kkpm-body{padding:16px 16px 18px 18px}.kkpm-body h3{font-size:24px}
    .kkpm-code{grid-template-columns:auto 1fr;padding:18px}.kkpm-code .kkpm-btn{grid-column:1/-1;justify-content:center}
  }
  @media (prefers-reduced-motion:reduce){.kkpm-card,.kkpm-tag .dot,.kkpm-skel{animation:none}}
`,f=864e5,g=t=>t.toLocaleDateString("en-GB",{day:"numeric",month:"short"});function N(t,a){const s=new Date(t.start_date),i=new Date(t.end_date);if(s>a)return{live:!1,label:Math.ceil((s-a)/f)<=1?"Starts tomorrow":`Starts ${g(s)}`,range:`${g(s)} – ${g(i)}`};const o=Math.ceil((i-a)/f);return{live:!0,label:i-a<f&&i.getDate()===a.getDate()?"Ends today":o<=1?"Ends tomorrow":o<=14?`Ends in ${o} days`:`Until ${g(i)}`,range:`Until ${i.toLocaleDateString("en-GB",{day:"numeric",month:"long"})}`}}function u({promo:t,now:a,index:s,onBook:i}){const o=Math.round(Number(t.discount_percentage)||0),r=N(t,a);return e.jsxs("article",{className:"kkpm-card",style:{"--i":s},"aria-label":`${t.name}, ${o}% off`,children:[t.image&&e.jsx("img",{className:"kkpm-img",src:t.image,alt:"",loading:"lazy"}),e.jsxs("div",{className:"kkpm-tix",children:[e.jsxs("div",{className:"kkpm-stub","aria-hidden":"true",children:[e.jsxs("span",{className:"amt",children:[o,e.jsx("i",{children:"%"})]}),e.jsx("span",{className:"off",children:"OFF"})]}),e.jsxs("div",{className:"kkpm-body",children:[e.jsxs("span",{className:`kkpm-tag ${r.live?"":"soon"}`,children:[r.live&&e.jsx("span",{className:"dot","aria-hidden":"true"}),r.label]}),e.jsx("h3",{children:t.name}),t.description&&e.jsx("p",{children:t.description}),e.jsxs("div",{className:"kkpm-when",children:[r.live?"On now":"Coming up"," ",e.jsxs("span",{children:["· ",r.range]})]}),e.jsx("div",{className:"kkpm-go",children:r.live?e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"kkpm-btn",onClick:i,children:"Book a Klean"}),e.jsx("span",{className:"kkpm-auto",children:"✓ Applied automatically at checkout"})]}):e.jsx("span",{className:"kkpm-auto",style:{color:"var(--muted)"},children:"Applies automatically once it starts"})})]})]})]})}function D(){const t=v(),[a,s]=d.useState(null),[i,o]=d.useState(!1),r=d.useCallback(async()=>{o(!1),s(null);try{const{data:n}=await y.get("/api/promotions/");s(Array.isArray(n)?n:[])}catch{o(!0),s([])}},[]);d.useEffect(()=>{r()},[r]),d.useEffect(()=>{document.title="Promotions | KleanKickx"},[]);const l=d.useMemo(()=>new Date,[a]),{live:c,soon:m}=d.useMemo(()=>{const n=(a||[]).filter(p=>new Date(p.end_date)>l),k=(p,h)=>new Date(p.end_date)-new Date(h.end_date),b=(p,h)=>new Date(p.start_date)-new Date(h.start_date);return{live:n.filter(p=>new Date(p.start_date)<=l).sort(k),soon:n.filter(p=>new Date(p.start_date)>l).sort(b)}},[a,l]),x=()=>t("/#services");return e.jsxs("main",{className:"kkpm",children:[e.jsx("style",{children:w}),e.jsxs("div",{className:"kkpm-wrap",children:[e.jsx("h1",{className:"kkpm-h1",children:"Promotions"}),e.jsxs("p",{className:"kkpm-lede",children:["What's on right now. ",e.jsx("b",{children:"No code needed:"})," the discount comes off automatically when you check out."]}),e.jsx("div",{className:"kkpm-rule"}),a===null?e.jsx("div",{className:"kkpm-sec",children:e.jsx("div",{className:"kkpm-grid","aria-busy":"true","aria-label":"Loading promotions",children:[0,1,2].map(n=>e.jsx("div",{className:"kkpm-skel"},n))})}):i?e.jsxs("div",{className:"kkpm-empty err",role:"alert",children:[e.jsx("h2",{children:"Couldn't load offers"}),e.jsx("p",{children:"Check your connection and try again."}),e.jsx("div",{className:"row",children:e.jsx("button",{type:"button",className:"kkpm-btn",onClick:r,children:"Try again"})})]}):c.length===0&&m.length===0?e.jsxs("div",{className:"kkpm-empty",children:[e.jsx("h2",{children:"Nothing on right now"}),e.jsx("p",{children:"New offers land here first. Meanwhile, invite a friend and you both earn points toward your next Klean."}),e.jsxs("div",{className:"row",children:[e.jsx("button",{type:"button",className:"kkpm-btn",onClick:x,children:"Book a Klean"}),e.jsx(j,{to:"/referral-dashboard",className:"kkpm-btn ghost",children:"Invite a friend"})]})]}):e.jsxs(e.Fragment,{children:[c.length>0&&e.jsxs("section",{className:"kkpm-sec","aria-labelledby":"kkpm-live",children:[e.jsxs("div",{className:"kkpm-sechead",children:[e.jsx("h2",{id:"kkpm-live",children:"On now"}),e.jsxs("span",{children:[String(c.length).padStart(2,"0")," ",c.length===1?"offer":"offers"]})]}),e.jsx("div",{className:"kkpm-grid",children:c.map((n,k)=>e.jsx(u,{promo:n,now:l,index:k,onBook:x},n.id))})]}),m.length>0&&e.jsxs("section",{className:"kkpm-sec","aria-labelledby":"kkpm-soon",children:[e.jsxs("div",{className:"kkpm-sechead",children:[e.jsx("h2",{id:"kkpm-soon",children:"Coming up"}),e.jsxs("span",{children:[String(m.length).padStart(2,"0")," ",m.length===1?"offer":"offers"]})]}),e.jsx("div",{className:"kkpm-grid",children:m.map((n,k)=>e.jsx(u,{promo:n,now:l,index:k,onBook:x},n.id))})]})]}),a!==null&&!i&&e.jsxs("aside",{className:"kkpm-code",children:[e.jsx("span",{className:"ic","aria-hidden":"true",children:e.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"square",children:[e.jsx("path",{d:"M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4V7z"}),e.jsx("path",{d:"M14 7v10",strokeDasharray:"2 2"})]})}),e.jsxs("div",{children:[e.jsx("b",{children:"Got a code from a partner?"}),e.jsx("p",{children:"Enter it at checkout under “Have a promo code?”. If you opened a link with a code, we've saved it for you."})]}),e.jsx("button",{type:"button",className:"kkpm-btn ghost",onClick:x,children:"Start booking"})]})]})]})}export{D as default};
