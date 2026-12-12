import{y as r,a as se,j as ne,V as ie,u as e,L as Y,h as le,w as ce}from"./index-BAyhY3JD.js";import{S as pe,o as de}from"./orderStatus-CdryTr4G.js";const C=s=>{const x=parseFloat(s);return Number.isFinite(x)?x:0},ke=s=>{const x=(s==null?void 0:s.items)||[],h=C(s==null?void 0:s.total),y=x.some(c=>c.is_voucher_redeem),f=x.some(c=>c.is_free_service),P=x.filter(c=>c.is_voucher_redeem||c.is_free_service).reduce((c,p)=>c+C(p.full_value),0),u=C(s==null?void 0:s.credit_applied),j=h<=0?y?"Paid with voucher":u>0&&!f?"Paid with credit":"Free":null;let k=0;return y||f?k=h+P+u:s!=null&&s.is_discounted?k=C(s.total_before_discount):u>0&&(k=h+u),k<=h&&(k=0),{total:h,label:j,voucher:y,free:f,credit:u,was:k}},z=10,xe=()=>{const{isAuthenticated:s,user:x}=r.useContext(se),h=r.useRef(null),y=r.useRef(null),[f,P]=r.useState([]),[u,j]=r.useState(!0),[k,c]=r.useState(null),[p,q]=r.useState(0),[M,K]=r.useState(1),[N,D]=r.useState(""),[T,U]=r.useState(""),[w,V]=r.useState("all"),[F,G]=r.useState("newest"),[i,S]=r.useState(1),[W,X]=r.useState(0),_=r.useRef(0),g=r.useMemo(()=>Math.ceil(p/z),[p]);r.useEffect(()=>{const t=setTimeout(()=>U(N.trim()),350);return()=>clearTimeout(t)},[N]),r.useEffect(()=>{const t=++_.current;j(!0),c(null);const n=new URLSearchParams({page:i,page_size:z,sort_by:F});w!=="all"&&n.set("status_filter",w),T&&n.set("search",T),ne.get(`/api/orders/?${n.toString()}`).then(d=>{t===_.current&&(P(d.data.results||[]),q(d.data.count||0),K(i))}).catch(d=>{var m,a;if(t!==_.current)return;console.error("Error fetching orders:",d);const l=((a=(m=d.response)==null?void 0:m.data)==null?void 0:a.detail)||"Failed to load orders. Please try again.";c(l),ie.error(l,{autoClose:3e3})}).finally(()=>{t===_.current&&j(!1)})},[s,x,i,w,F,T,W]);const H=()=>X(t=>t+1),L=t=>{S(1),V(t)},I=t=>{S(1),G(t)},Z=t=>{S(1),D(t.target.value)},A=t=>{if(!(t<1||t>g||t===i)&&(S(t),h.current)){const n=h.current.getBoundingClientRect().top+window.pageYOffset-100;window.pageYOffset>n&&window.scrollTo({top:n,behavior:"smooth"})}},O=u&&f.length>0,E=f,J=t=>t?new Date(t).toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric"}):"",Q=t=>t?new Date(t).toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"}):"",R=!!(N||w!=="all"),ee=()=>{const t=(()=>{const a=[],o=Math.max(1,Math.min(i-2,g-4)),v=Math.min(g,o+4);o>1&&a.push(1),o>2&&a.push("gap-start");for(let b=o;b<=v;b++)a.push(b);return v<g-1&&a.push("gap-end"),v<g&&a.push(g),a})(),n=(M-1)*z+1,d=Math.min(M*z,p),l=i>1,m=i<g;return e.jsxs("nav",{"aria-label":"Orders pages",className:"kko-pages",children:[e.jsxs("p",{"aria-live":"polite",children:["Showing ",e.jsxs("b",{children:[n,"–",d]})," of ",e.jsx("b",{children:p})]}),e.jsxs("div",{children:[e.jsx("button",{type:"button",className:"kko-pg",onClick:()=>A(i-1),disabled:!l,"aria-label":"Previous page",children:"←"}),t.map(a=>typeof a!="number"?e.jsx("span",{className:"kko-pg-gap","aria-hidden":"true",children:"…"},a):e.jsx("button",{type:"button",onClick:()=>A(a),"aria-current":a===i?"page":void 0,"aria-label":`Page ${a}`,className:`kko-pg num ${a===i?"on":""}`,children:a===i&&u?e.jsx("span",{className:"kko-spin","aria-hidden":"true"}):a},a)),e.jsx("button",{type:"button",className:"kko-pg",onClick:()=>A(i+1),disabled:!m,"aria-label":"Next page",children:"→"})]})]})},te=({order:t,index:n})=>{var b,$;const d=t.items||[],l=d[0],m=d.reduce((B,re)=>B+(Number(re.quantity)||1),0),a=d.length-1,o=ke(t),v=de(t.status,t.is_self_handled);return e.jsx(ce.li,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},transition:{duration:.4,delay:Math.min(n,8)*.04,ease:[.77,0,.18,1]},children:e.jsxs(Y,{to:`/orders/${t.reference_code}`,className:"kko-card",children:[e.jsxs("span",{className:"kko-card-top",children:[e.jsx("span",{className:`kk-st ${v.tone}`,children:v.label}),e.jsxs("span",{className:"kko-date",children:[J(t.created_at)," · ",Q(t.created_at)]})]}),e.jsxs("span",{className:"kko-ref",children:["#",t.reference_code]}),e.jsxs("span",{className:"kko-what",children:[e.jsx("span",{className:"kko-thumb","aria-hidden":"true",children:(b=l==null?void 0:l.service)!=null&&b.image?e.jsx("img",{src:l.service.image,alt:"",loading:"lazy",onError:B=>{B.currentTarget.style.display="none"}}):e.jsx("svg",{viewBox:"0 0 24 24",width:"22",height:"22",children:e.jsx("path",{d:"M3 15c0-3 2-5 5-5h2l3 3h6c1.7 0 2 1.4 2 2v2H3z",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"})})}),e.jsxs("span",{className:"kko-what-text",children:[e.jsxs("span",{className:"kko-svc",children:[(($=l==null?void 0:l.service)==null?void 0:$.name)||"Sneaker Klean",a>0&&e.jsxs("i",{children:[" +",a," more"]})]}),e.jsxs("span",{className:"kko-pairs",children:[m," ",m===1?"pair":"pairs"]})]})]}),e.jsxs("span",{className:"kko-foot",children:[e.jsxs("span",{className:"kko-total",children:[o.was>0&&e.jsxs("s",{children:["₵",o.was.toFixed(2)]}),o.label?e.jsx("span",{className:`kko-amt small ${o.voucher?"g":"a"}`,children:o.label}):e.jsxs("span",{className:"kko-amt",children:["₵",o.total.toFixed(2)]}),!o.label&&o.voucher&&e.jsx("span",{className:"kko-note g",children:"Voucher applied"}),!o.label&&!o.voucher&&o.free&&e.jsx("span",{className:"kko-note a",children:"Free signup service"}),!o.voucher&&!o.free&&o.credit>0&&e.jsxs("span",{className:"kko-note g",children:["Sign-up credit −₵",o.credit.toFixed(2)]})]}),e.jsxs("span",{className:"kko-view",children:["View ",e.jsx("span",{className:"kko-ar","aria-hidden":"true",children:"→"})]})]})]})})},ae=[{value:"all",label:"All statuses"},{value:"pending",label:"Pending"},{value:"processing",label:"Processing"},{value:"pickup",label:"Pickup"},{value:"cleaning_ongoing",label:"Cleaning"},{value:"cleaning_completed",label:"Clean"},{value:"scheduled_for_delivery",label:"Delivery booked"},{value:"delivered",label:"Delivered"},{value:"cancelled",label:"Cancelled"}],oe=[{value:"newest",label:"Newest first"},{value:"oldest",label:"Oldest first"},{value:"total_high",label:"Total: high to low"},{value:"total_low",label:"Total: low to high"}];return e.jsxs("div",{className:"kko",children:[e.jsx("style",{children:`
        .kko{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;
          --display:"Anton","Arial Narrow",Impact,sans-serif;--spring:cubic-bezier(.2,1.25,.3,1);--swift:cubic-bezier(.77,0,.18,1);
          background:var(--paper);color:var(--ink);font-family:"League Spartan",system-ui,sans-serif;min-height:100vh}
        ${pe}
        .kko-wrap{max-width:1200px;margin:0 auto;padding:0 20px 72px}
        .kko-eyebrow{margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--green)}
        .kko-hero{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;padding:48px 0 28px;border-bottom:2px solid var(--ink)}
        .kko-hero h1{margin:8px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(56px,8vw,104px);line-height:.88}
        .kko-count{margin:0;display:flex;flex-direction:column;align-items:flex-end;text-align:right;flex:none}
        .kko-count b{font-family:var(--display);font-weight:400;font-size:clamp(56px,8vw,104px);line-height:.88;color:var(--green);font-variant-numeric:tabular-nums}
        .kko-count span{margin-top:8px;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
        .kko-hero p.sub{margin:12px 0 0;color:var(--muted);font-size:17px}
        .kko-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 22px;border:2px solid var(--green);border-radius:2px;
          background:var(--green);color:#fff;font:inherit;font-size:15px;font-weight:700;text-decoration:none;cursor:pointer;transition:background .2s,border-color .2s,color .2s}
        .kko-btn .ar{transition:transform .3s var(--spring)}
        .kko-btn:hover{background:var(--ink);border-color:var(--ink);color:#fff}
        .kko-btn:hover .ar{transform:translateX(5px)}
        .kko-btn.ghost{background:transparent;color:var(--ink);border-color:var(--ink)}
        .kko-btn.ghost:hover{background:var(--ink);color:#fff}
        .kko-tools{display:flex;flex-wrap:wrap;gap:10px;padding:20px 0}
        .kko-search{flex:1 1 260px;position:relative}
        .kko-search svg{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--muted);pointer-events:none}
        .kko-search input,.kko-sel select{width:100%;height:48px;border:1.5px solid var(--line);border-radius:2px;background:#fff;font:inherit;font-size:15px;color:var(--ink);
          outline:none;transition:border-color .2s,box-shadow .2s}
        .kko-search input{padding:0 14px 0 42px}
        .kko-search input:focus,.kko-sel select:focus{border-color:var(--ink);box-shadow:0 3px 0 0 var(--green)}
        .kko-sel{position:relative;flex:0 1 210px}
        .kko-sel select{appearance:none;-webkit-appearance:none;padding:0 38px 0 14px;cursor:pointer}
        .kko-sel::after{content:"";position:absolute;right:16px;top:50%;width:8px;height:8px;border-right:2px solid var(--ink);border-bottom:2px solid var(--ink);transform:translateY(-70%) rotate(45deg);pointer-events:none}
        .kko-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px;position:relative;transition:opacity .2s}
        .kko-list > li{min-width:0}
        .kko-list.paging{opacity:.5;pointer-events:none}
        .kko-progress{position:absolute;left:0;right:0;top:-12px;height:2px;overflow:hidden}
        .kko-progress::after{content:"";position:absolute;top:0;bottom:0;width:30%;background:var(--green);animation:kkoSlide 1s var(--swift) infinite}
        @keyframes kkoSlide{from{left:-30%}to{left:100%}}
        .kko-card{height:100%;display:flex;flex-direction:column;gap:14px;padding:20px;background:#fff;border:1px solid var(--line);color:var(--ink);text-decoration:none;
          transition:transform .4s var(--spring),border-color .2s,box-shadow .3s}
        .kko-card:hover{transform:translateY(-4px);border-color:var(--ink);box-shadow:0 18px 40px -28px rgba(10,11,10,.45)}
        .kko-card:focus-visible{outline:2px solid var(--green);outline-offset:3px}
        .kko-card-top{display:flex;justify-content:space-between;align-items:center;gap:10px}
        .kko-date{font-size:13px;color:var(--muted);text-align:right}
        .kko-ref{font-family:var(--display);font-size:34px;line-height:.95;letter-spacing:.01em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .kko-what{display:flex;align-items:center;gap:12px;padding:10px;background:var(--paper);border:1px solid var(--line)}
        .kko-thumb{flex:none;width:52px;height:52px;display:grid;place-items:center;background:#fff;border:1px solid var(--line);overflow:hidden;color:var(--muted)}
        .kko-thumb img{width:100%;height:100%;object-fit:cover}
        .kko-what-text{display:flex;flex-direction:column;gap:2px;min-width:0}
        .kko-svc{font-size:16px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .kko-svc i{font-style:normal;font-weight:500;color:var(--green)}
        .kko-pairs{font-size:13px;color:var(--muted)}
        .kko-foot{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-top:auto;padding-top:14px;border-top:2px solid var(--ink)}
        .kko-total{display:flex;flex-direction:column;gap:2px;min-width:0}
        .kko-total s{font-size:13px;color:var(--muted)}
        .kko-amt{font-family:var(--display);font-size:34px;line-height:1;font-variant-numeric:tabular-nums}
        .kko-amt.small{font-family:inherit;font-size:15px;font-weight:700}
        .kko-amt.g,.kko-note.g{color:var(--green)}
        .kko-amt.a,.kko-note.a{color:#9A5B00}
        .kko-note{font-size:12px;font-weight:600}
        .kko-view{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;transition:color .2s}
        .kko-ar{font-size:18px;transition:transform .3s var(--spring)}
        .kko-card:hover .kko-view{color:var(--green)}
        .kko-card:hover .kko-ar{transform:translateX(5px)}
        .kko-skel{height:250px;border:1px solid var(--line);background:linear-gradient(90deg,#fff 0%,rgba(217,223,215,.6) 50%,#fff 100%);background-size:200% 100%;animation:kkoShim 1.3s linear infinite}
        @keyframes kkoShim{to{background-position:-200% 0}}
        .kko-empty{padding:64px 24px;border:2px dashed var(--line);text-align:center;margin-top:20px}
        .kko-empty h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:44px;line-height:.95}
        .kko-empty p{margin:12px auto 22px;max-width:42ch;color:var(--muted)}
        .kko-empty.err h2{color:#B42318}
        .kko-pages{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;margin-top:24px}
        .kko-pages p{margin:0;font-size:14px;color:var(--muted)}
        .kko-pages p b{color:var(--ink)}
        .kko-pages div{display:flex;align-items:center;gap:6px}
        .kko-pg{min-width:42px;height:42px;padding:0 10px;display:inline-grid;place-items:center;border:1.5px solid var(--line);border-radius:2px;background:#fff;
          font:inherit;font-size:15px;font-weight:700;color:var(--ink);cursor:pointer;transition:border-color .2s,background .2s,color .2s}
        .kko-pg:hover:not(:disabled){border-color:var(--ink)}
        .kko-pg.on{background:var(--ink);border-color:var(--ink);color:#fff}
        .kko-pg:disabled{opacity:.35;cursor:default}
        .kko-pg-gap{width:20px;text-align:center;color:var(--muted)}
        .kko-spin{width:14px;height:14px;border-radius:50%;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;animation:kkoSpin .8s linear infinite}
        @keyframes kkoSpin{to{transform:rotate(360deg)}}
        @media (max-width:640px){
          .kko-hero{padding:34px 0 22px}
          .kko-sel{flex:1 1 calc(50% - 5px)}
          .kko-list{grid-template-columns:1fr;gap:14px}
          .kko-card{padding:18px 16px}
          .kko-ref{font-size:30px}
          .kko-pages{flex-direction:column-reverse}
          .kko-pages div{gap:4px}
          .kko-pg{min-width:34px;height:40px;padding:0 6px;font-size:14px}
          .kko-pg-gap{width:14px}
        }
        @media (prefers-reduced-motion:reduce){.kko-progress::after,.kko-skel{animation:none}}
      `}),e.jsxs("div",{className:"kko-wrap",children:[e.jsxs("header",{className:"kko-hero",children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Orders"}),e.jsx("p",{className:"sub",children:p>0?"Track every pair, from pickup to fresh.":"Your order history will appear here."})]}),p>0&&e.jsxs("p",{className:"kko-count","aria-label":`${p} orders in total`,children:[e.jsx("b",{children:String(p).padStart(2,"0")}),e.jsxs("span",{children:[p===1?"Order":"Orders"," total"]})]})]}),e.jsxs("div",{className:"kko-tools",children:[e.jsxs("label",{className:"kko-search",children:[e.jsx("span",{className:"sr-only",children:"Search orders"}),e.jsxs("svg",{viewBox:"0 0 24 24",width:"17",height:"17","aria-hidden":"true",children:[e.jsx("circle",{cx:"10.5",cy:"10.5",r:"6.5",fill:"none",stroke:"currentColor",strokeWidth:"2"}),e.jsx("path",{d:"M15.5 15.5L21 21",stroke:"currentColor",strokeWidth:"2"})]}),e.jsx("input",{type:"search",placeholder:"Search by order number or service",value:N,onChange:Z})]}),e.jsxs("label",{className:"kko-sel",children:[e.jsx("span",{className:"sr-only",children:"Status"}),e.jsx("select",{value:w,onChange:t=>L(t.target.value),children:ae.map(t=>e.jsx("option",{value:t.value,children:t.label},t.value))})]}),e.jsxs("label",{className:"kko-sel",children:[e.jsx("span",{className:"sr-only",children:"Sort"}),e.jsx("select",{value:F,onChange:t=>I(t.target.value),children:oe.map(t=>e.jsx("option",{value:t.value,children:t.label},t.value))})]})]}),e.jsx("div",{ref:h,children:u&&f.length===0&&!k?e.jsx("ul",{className:"kko-list","aria-busy":"true","aria-label":"Loading your orders",children:Array.from({length:6},(t,n)=>e.jsx("li",{className:"kko-skel"},n))}):k?e.jsxs("div",{className:"kko-empty err",role:"alert",children:[e.jsx("h2",{children:"Couldn't load orders"}),e.jsx("p",{children:k}),e.jsx("button",{type:"button",className:"kko-btn ghost",onClick:H,children:"Try again"})]}):E.length===0?e.jsxs("div",{className:"kko-empty",children:[e.jsx("h2",{children:R?"No matches":"No orders yet"}),e.jsx("p",{children:R?"Nothing matches that search or filter. Try another, or clear them.":"Book your first Klean and you can follow every step of it here."}),R?e.jsx("button",{type:"button",className:"kko-btn ghost",onClick:()=>{D(""),L("all")},children:"Clear filters"}):e.jsxs(Y,{to:"/services",className:"kko-btn",children:["Book your first Klean ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("ol",{ref:y,className:`kko-list ${O?"paging":""}`,"aria-busy":O,children:[O&&e.jsx("li",{className:"kko-progress","aria-hidden":"true"}),E.map((t,n)=>e.jsx(te,{order:t,index:n},t.reference_code))]}),g>1&&e.jsx(ee,{})]})})]}),e.jsx(le,{})]})};export{xe as default};
