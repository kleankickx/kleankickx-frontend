import{y as i,M as T,O as H,V as h,j as b,u as e,L as p,w as M,h as G}from"./index-BAyhY3JD.js";const K=[.77,0,.18,1],O="https://kleankickx.com",k=r=>r?new Date(r).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"}):"—",X=r=>Math.max(0,Math.ceil((new Date(r)-new Date)/864e5)),f=r=>{const n=X(r.valid_until);return r.status==="REDEEMED"?{key:"redeemed",label:"Used",tone:"done"}:r.status==="CANCELLED"?{key:"cancelled",label:"Cancelled",tone:"bad"}:r.status==="EXPIRED"||n<=0?{key:"expired",label:"Expired",tone:"off"}:n<=14?{key:"expiring",label:`${n} day${n===1?"":"s"} left`,tone:"wait"}:{key:"active",label:"Ready to use",tone:"live"}},v=r=>["active","expiring"].includes(f(r).key),B=r=>{const n=`I got you a ${r.service_name||"sneaker Klean"} from KleanKickx! Your code is ${r.code}. Redeem it here: ${O}/redeem?apply_voucher=${r.code}`;return`https://wa.me/?text=${encodeURIComponent(n)}`},q=()=>{const[r,n]=i.useState([]),[y,w]=i.useState(!0),[U,j]=i.useState(!1),[P,N]=i.useState(null),[z,_]=i.useState(!1),[o,C]=i.useState({results:[],next:null,previous:null,n:1}),[l,A]=i.useState(!1),g=i.useRef(null),S=T(),E=H();i.useEffect(()=>{const a=new URLSearchParams(S.search);a.get("payment_status")==="success"&&a.get("order")&&(h.success("Payment successful. Your vouchers are ready."),window.history.replaceState({},document.title,"/account/vouchers")),$()},[S]);const $=async()=>{var a;j(!1);try{const[t,s]=await Promise.all([b.get("/api/vouchers/user-vouchers/",{params:{scope:"current"}}),b.get("/api/vouchers/user-vouchers/",{params:{scope:"history"}})]);Array.isArray(s.data)?(_(!0),n(Array.isArray(t.data)?t.data:[])):(_(!1),n(Array.isArray(t.data)?t.data:[]),C({results:s.data.results||[],next:s.data.next,previous:s.data.previous,n:1}))}catch(t){((a=t.response)==null?void 0:a.status)===401?(h.error("Please sign in to view your vouchers"),E("/auth/login?continue=/account/vouchers")):j(!0)}finally{w(!1)}},V=async a=>{try{await navigator.clipboard.writeText(a),N(a),setTimeout(()=>N(null),1800)}catch{h.error("Could not copy the code")}},F=async(a,t)=>{var d;const s=a?new URL(a,window.location.origin).searchParams.get("cursor"):null;if(!(!s||l)){A(!0);try{const{data:u}=await b.get("/api/vouchers/user-vouchers/",{params:{scope:"history",cursor:s}});C(I=>({results:u.results||[],next:u.next,previous:u.previous,n:I.n+t}));const D=(d=g.current)==null?void 0:d.getBoundingClientRect().top;D!==void 0&&D<0&&g.current.scrollIntoView({behavior:"smooth",block:"start"})}catch{h.error("Couldn't load more history. Try again.")}finally{A(!1)}}},c=r.filter(a=>!a.is_gift&&a.bought_by_me!==!1&&v(a)),m=r.filter(a=>a.is_gift),x=z?r.filter(a=>!a.is_gift&&!v(a)):o.results,R=!z&&(o.next||o.previous),L=({v:a,dark:t=!1})=>e.jsxs("button",{type:"button",className:`kkav-code ${t?"dark":""}`,onClick:()=>V(a.code),"aria-label":`Copy voucher code ${a.code}`,children:[e.jsx("code",{children:a.code}),e.jsx("span",{"aria-live":"polite",children:P===a.code?"Copied":"Copy"})]});return e.jsxs("div",{className:"kkav",children:[e.jsx("style",{children:`
        .kkav{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;--amber:#9A5B00;--red:#B42318;
          --display:"Anton","Arial Narrow",Impact,sans-serif;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
          --spring:cubic-bezier(.2,1.25,.3,1);--swift:cubic-bezier(.77,0,.18,1);
          background:var(--paper);color:var(--ink);font-family:"League Spartan",system-ui,sans-serif;min-height:100vh}
        .kkav-wrap{max-width:1200px;margin:0 auto;padding:0 20px 72px}
        .kkav-eyebrow{margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--green)}
        .kkav-hero{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;padding:48px 0 24px;border-bottom:2px solid var(--ink)}
        .kkav-hero h1{margin:8px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(56px,8vw,104px);line-height:.88}
        .kkav-hero p.sub{margin:12px 0 0;color:var(--muted);font-size:17px}
        .kkav-count{margin:0;display:flex;flex-direction:column;align-items:flex-end;text-align:right;flex:none}
        .kkav-count b{font-family:var(--display);font-weight:400;font-size:clamp(56px,8vw,104px);line-height:.88;color:var(--green)}
        .kkav-count span{margin-top:8px;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
        .kkav-actions{display:flex;flex-wrap:wrap;gap:10px;padding:20px 0 4px}
        .kkav-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:48px;padding:0 20px;border:2px solid var(--ink);border-radius:2px;background:transparent;
          color:var(--ink);font:inherit;font-size:15px;font-weight:700;text-decoration:none;cursor:pointer;white-space:nowrap;transition:background .2s,color .2s,border-color .2s,transform .25s var(--spring)}
        .kkav-btn .ar{transition:transform .3s var(--spring)}
        .kkav-btn:hover{background:var(--ink);color:#fff}
        .kkav-btn:hover .ar{transform:translateX(5px)}
        .kkav-btn:active{transform:scale(.98)}
        .kkav-btn.go{background:var(--green);border-color:var(--green);color:#fff}
        .kkav-btn.go:hover{background:var(--ink);border-color:var(--ink)}
        .kkav-btn.sm{height:44px;padding:0 14px;font-size:14px}
        .kkav :focus-visible{outline:2px solid var(--green);outline-offset:3px}

        .kkav-sec{margin-top:40px}
        .kkav-sec-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding-bottom:12px;border-bottom:2px solid var(--ink);margin-bottom:20px}
        .kkav-sec-head h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:34px;line-height:1}
        .kkav-sec-head span{font-size:13px;color:var(--muted)}
        .kkav-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:20px}

        .kkav-tag{display:inline-flex;align-items:center;gap:7px;height:26px;padding:0 9px;border:1px solid currentColor;border-radius:2px;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}
        .kkav-tag::before{content:"";width:7px;height:7px;background:currentColor}
        .kkav-tag.live{color:var(--green);background:#E9F4E7}
        .kkav-tag.wait{color:var(--amber);background:#FFF6E5}
        .kkav-tag.done{color:var(--ink);background:#fff}
        .kkav-tag.off{color:var(--muted);background:#fff}
        .kkav-tag.bad{color:var(--red);background:#FDECEA}

        .kkav-ticket{position:relative;display:flex;flex-direction:column;background:var(--ink);color:#fff;transition:transform .4s var(--spring)}
        .kkav-ticket:hover{transform:translateY(-4px)}
        .kkav-ticket-top{padding:20px 20px 18px}
        .kkav-ticket-row{display:flex;justify-content:space-between;align-items:center;gap:10px}
        .kkav-ticket .kkav-type{font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#A9B3A7;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .kkav-ticket .kkav-tag.live{background:transparent;color:#6FD46F}
        .kkav-ticket .kkav-tag.wait{background:transparent;color:#F2B544}
        .kkav-ticket h3{margin:12px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:38px;line-height:.92}
        .kkav-ticket .pairs{margin:6px 0 0;color:#C4CCC2;font-size:14px}
        .kkav-perf{position:relative;height:0;border-top:2px dashed rgba(255,255,255,.28);margin:0 20px}
        .kkav-perf::before,.kkav-perf::after{content:"";position:absolute;top:-12px;width:22px;height:22px;border-radius:50%;background:var(--paper)}
        .kkav-perf::before{left:-31px}.kkav-perf::after{right:-31px}
        .kkav-ticket-bottom{padding:18px 20px 20px;display:flex;flex-direction:column;gap:14px;flex:1}
        .kkav-meta{display:flex;justify-content:space-between;gap:12px;font-size:13px;color:#A9B3A7}
        .kkav-meta b{display:block;margin-top:2px;font-size:15px;color:#fff}
        .kkav-meta .val b{font-family:var(--display);font-weight:400;font-size:28px;line-height:1}
        .kkav-ticket-actions{display:grid;grid-template-columns:1fr auto;gap:8px;margin-top:auto}
        .kkav-ticket .kkav-btn{border-color:#fff;color:#fff}
        .kkav-ticket .kkav-btn:hover{background:#fff;color:var(--ink)}
        .kkav-ticket .kkav-btn.go{border-color:var(--green);background:var(--green)}
        .kkav-ticket .kkav-btn.go:hover{background:#fff;border-color:#fff;color:var(--ink)}

        .kkav-code{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:12px 14px;border:1.5px dashed var(--line);border-radius:2px;
          background:#fff;color:var(--ink);font:inherit;cursor:pointer;text-align:left;transition:border-color .2s}
        .kkav-code code{font-family:var(--mono);font-size:17px;font-weight:700;letter-spacing:.12em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .kkav-code span{flex:none;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--green)}
        .kkav-code:hover{border-color:var(--ink)}
        .kkav-code.dark{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.35);color:#fff}
        .kkav-code.dark span{color:#6FD46F}
        .kkav-code.dark:hover{border-color:#fff}

        .kkav-gift{display:flex;flex-direction:column;gap:14px;padding:20px;background:#fff;border:1px solid var(--line)}
        .kkav-gift-to{margin:0;font-size:13px;color:var(--muted)}
        .kkav-gift-to b{display:block;margin-top:2px;font-size:17px;color:var(--ink);overflow-wrap:anywhere}
        .kkav-gift h3{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:28px;line-height:.95}
        .kkav-quote{margin:0;padding-left:12px;border-left:3px solid var(--green);font-size:15px;line-height:1.5;color:var(--ink);font-style:italic}
        .kkav-gift-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:12px;border-top:1px solid var(--line);font-size:13px;color:var(--muted)}

        .kkav-hist{list-style:none;margin:0;padding:0;transition:opacity .2s}
        .kkav-hist.busy{opacity:.45;pointer-events:none}
        .kkav-pager{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px}
        .kkav-pager > span{font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
        .kkav-btn:disabled{opacity:.35;cursor:default}
        .kkav-btn:disabled:hover{background:transparent;color:var(--ink)}
        .kkav-btn:hover:not(:disabled) .ar.back{transform:translateX(-5px)}
        .kkav-btn:hover .ar.back{transform:translateX(-5px)}
        .kkav-hist li{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 150px minmax(0,1fr);align-items:center;gap:16px;padding:14px 4px;border-bottom:1px solid var(--line)}
        .kkav-hist .name{font-weight:700}
        .kkav-hist .name small{display:block;margin-top:2px;font-weight:500;font-size:13px;color:var(--muted)}
        .kkav-hist code{font-family:var(--mono);font-size:14px;letter-spacing:.08em;color:var(--muted)}
        .kkav-hist .when{font-size:14px;color:var(--muted);text-align:right}
        .kkav-hist .when a{color:var(--ink);font-weight:700;text-decoration:underline;text-underline-offset:3px}
        .kkav-hist .when a:hover{color:var(--green)}

        .kkav-empty{margin-top:28px;padding:64px 24px;border:2px dashed var(--line);text-align:center}
        .kkav-empty h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:44px;line-height:.95}
        .kkav-empty p{margin:12px auto 22px;max-width:44ch;color:var(--muted)}
        .kkav-empty div{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
        .kkav-skel{height:300px;background:linear-gradient(90deg,var(--line) 0%,#EEF2EC 50%,var(--line) 100%);background-size:200% 100%;animation:kkavShim 1.3s linear infinite}
        @keyframes kkavShim{to{background-position:-200% 0}}

        /* Let cards and their codes shrink instead of pushing past the screen edge */
        .kkav-grid > *,.kkav-ticket-top,.kkav-ticket-bottom,.kkav-gift{min-width:0}
        .kkav-code code{min-width:0}
        .kkav-ticket h3,.kkav-gift h3{overflow-wrap:anywhere}
        .kkav-gift-head{display:flex;justify-content:space-between;align-items:flex-start;gap:8px 10px;flex-wrap:wrap}
        .kkav-gift-head .kkav-gift-to{min-width:0;flex:1 1 180px}
        .kkav-gift-foot{flex-wrap:wrap}
        .kkav-hist .when a{white-space:nowrap}

        @media (max-width:900px){
          .kkav-hist li{grid-template-columns:minmax(0,1fr) auto;row-gap:4px;padding:14px 0}
          .kkav-hist code{grid-column:1}
          .kkav-hist .when{grid-column:1 / -1;text-align:left}
        }
        @media (max-width:560px){
          .kkav-wrap{padding:0 16px 56px}
          .kkav-hero{padding:30px 0 18px;gap:12px}
          .kkav-hero h1{font-size:clamp(44px,14vw,56px)}
          .kkav-hero p.sub{font-size:15px}
          .kkav-count b{font-size:clamp(40px,12vw,52px)}
          .kkav-count span{font-size:10px;letter-spacing:.12em}
          .kkav-actions .kkav-btn{flex:1 1 140px}
          .kkav-grid{grid-template-columns:minmax(0,1fr);gap:14px}
          .kkav-sec{margin-top:32px}
          .kkav-sec-head h2{font-size:28px}
          .kkav-ticket-top{padding:18px 16px 16px}
          .kkav-ticket-bottom{padding:16px 16px 18px}
          .kkav-perf{margin:0 16px}
          .kkav-perf::before{left:-27px}.kkav-perf::after{right:-27px}
          .kkav-ticket h3{font-size:32px}
          .kkav-code{padding:11px 12px}
          .kkav-code code{font-size:15px;letter-spacing:.08em}
          .kkav-gift{padding:18px 16px}
          .kkav-gift-foot .kkav-btn{flex:1 1 100%}
          .kkav-pager .kkav-btn{padding:0 12px}
        }
        @media (max-width:360px){
          .kkav-ticket-row{flex-wrap:wrap}
          .kkav-ticket-actions{grid-template-columns:1fr}
          .kkav-meta{flex-direction:column;gap:8px}
          .kkav-meta span[style]{text-align:left !important}
        }
        @media (prefers-reduced-motion:reduce){.kkav-skel{animation:none}}
      `}),e.jsxs("div",{className:"kkav-wrap",children:[e.jsxs("header",{className:"kkav-hero",children:[e.jsxs("div",{children:[e.jsx("h1",{children:"Vouchers"}),e.jsx("p",{className:"sub",children:"Your codes, the gifts you've sent, and what's been used."})]}),!y&&c.length>0&&e.jsxs("p",{className:"kkav-count","aria-label":`${c.length} ready to use`,children:[e.jsx("b",{children:String(c.length).padStart(2,"0")}),e.jsx("span",{children:"Ready to use"})]})]}),e.jsxs("div",{className:"kkav-actions",children:[e.jsxs(p,{to:"/vouchers",className:"kkav-btn go",children:["Buy a voucher ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]}),e.jsx(p,{to:"/redeem",className:"kkav-btn",children:"Redeem a code"})]}),y?e.jsx("div",{className:"kkav-sec",children:e.jsx("div",{className:"kkav-grid","aria-busy":"true","aria-label":"Loading your vouchers",children:[0,1,2].map(a=>e.jsx("div",{className:"kkav-skel"},a))})}):U?e.jsxs("div",{className:"kkav-empty",role:"alert",children:[e.jsx("h2",{children:"Couldn't load vouchers"}),e.jsx("p",{children:"Something went wrong on our side. Try again in a moment."}),e.jsx("div",{children:e.jsx("button",{type:"button",className:"kkav-btn",onClick:()=>{w(!0),$()},children:"Try again"})})]}):r.length===0&&x.length===0?e.jsxs("div",{className:"kkav-empty",children:[e.jsx("h2",{children:"No vouchers yet"}),e.jsx("p",{children:"Give someone a Klean, or treat yourself to a bundle for later. Got a code from a friend? Redeem it and it shows up here."}),e.jsxs("div",{children:[e.jsxs(p,{to:"/vouchers",className:"kkav-btn go",children:["Browse vouchers ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]}),e.jsx(p,{to:"/redeem",className:"kkav-btn",children:"Redeem a code"})]})]}):e.jsxs(e.Fragment,{children:[c.length>0&&e.jsxs("section",{className:"kkav-sec","aria-labelledby":"kkav-ready",children:[e.jsxs("div",{className:"kkav-sec-head",children:[e.jsx("h2",{id:"kkav-ready",children:"Ready to use"}),e.jsx("span",{children:c.length})]}),e.jsx("div",{className:"kkav-grid",children:c.map((a,t)=>{const s=f(a),d=Number(a.pairs)||0;return e.jsxs(M.article,{className:"kkav-ticket",initial:{opacity:0,y:14},animate:{opacity:1,y:0},transition:{duration:.45,delay:t*.05,ease:K},children:[e.jsxs("div",{className:"kkav-ticket-top",children:[e.jsxs("div",{className:"kkav-ticket-row",children:[e.jsx("span",{className:"kkav-type",children:a.voucher_type}),e.jsx("span",{className:`kkav-tag ${s.tone}`,children:s.label})]}),e.jsx("h3",{children:a.service_name||"Sneaker Klean"}),d>0&&e.jsxs("p",{className:"pairs",children:[d," ",d===1?"pair":"pairs"]})]}),e.jsx("div",{className:"kkav-perf","aria-hidden":"true"}),e.jsxs("div",{className:"kkav-ticket-bottom",children:[e.jsx(L,{v:a,dark:!0}),e.jsxs("div",{className:"kkav-meta",children:[e.jsxs("span",{className:"val",children:["Value",e.jsxs("b",{children:["₵",Number(a.purchase_price||0).toLocaleString("en-GH")]})]}),e.jsxs("span",{style:{textAlign:"right"},children:["Valid until",e.jsx("b",{children:k(a.valid_until)})]})]}),e.jsxs("div",{className:"kkav-ticket-actions",children:[e.jsxs("button",{type:"button",className:"kkav-btn go sm",onClick:()=>E(`/redeem?apply_voucher=${encodeURIComponent(a.code)}`),children:["Use it now ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]}),e.jsx("a",{className:"kkav-btn sm",href:B(a),target:"_blank",rel:"noopener noreferrer","aria-label":`Share voucher ${a.code} on WhatsApp`,children:"Share"})]})]})]},a.id)})})]}),m.length>0&&e.jsxs("section",{className:"kkav-sec","aria-labelledby":"kkav-gifts",children:[e.jsxs("div",{className:"kkav-sec-head",children:[e.jsx("h2",{id:"kkav-gifts",children:"Gifts you sent"}),e.jsx("span",{children:m.length})]}),e.jsx("div",{className:"kkav-grid",children:m.map(a=>{const t=f(a),s=t.key==="redeemed";return e.jsxs("article",{className:"kkav-gift",children:[e.jsxs("div",{className:"kkav-gift-head",children:[e.jsxs("p",{className:"kkav-gift-to",children:["Sent to",e.jsx("b",{children:a.sent_to})]}),e.jsx("span",{className:`kkav-tag ${s?"live":t.tone}`,children:s?"Used by them":t.key==="active"||t.key==="expiring"?"Not used yet":t.label})]}),e.jsx("h3",{children:a.service_name||a.voucher_type}),a.gift_message&&e.jsxs("p",{className:"kkav-quote",children:["“",a.gift_message,"”"]}),v(a)&&e.jsx(L,{v:a}),e.jsxs("div",{className:"kkav-gift-foot",children:[e.jsx("span",{children:s?`Used ${k(a.redeemed_at)}`:`Valid until ${k(a.valid_until)}`}),v(a)&&e.jsx("a",{className:"kkav-btn sm",href:B(a),target:"_blank",rel:"noopener noreferrer",style:{height:38},children:"Resend on WhatsApp"})]})]},a.id)})})]}),x.length>0&&e.jsxs("section",{className:"kkav-sec","aria-labelledby":"kkav-hist",ref:g,children:[e.jsxs("div",{className:"kkav-sec-head",children:[e.jsx("h2",{id:"kkav-hist",children:"History"}),!R&&e.jsx("span",{children:x.length})]}),e.jsx("ul",{className:`kkav-hist ${l?"busy":""}`,"aria-busy":l,children:x.map(a=>{const t=f(a);return e.jsxs("li",{children:[e.jsxs("span",{className:"name",children:[a.service_name||a.voucher_type,e.jsx("small",{children:a.bought_by_me===!1?`Gift from ${a.from_name||"a friend"}`:a.voucher_type})]}),e.jsx("code",{children:a.code}),e.jsx("span",{children:e.jsx("span",{className:`kkav-tag ${t.tone}`,children:t.label})}),e.jsx("span",{className:"when",children:t.key==="redeemed"?e.jsxs(e.Fragment,{children:["Used ",k(a.redeemed_at),a.order_reference&&e.jsxs(e.Fragment,{children:[" · ",e.jsxs(p,{to:`/orders/${a.order_reference}`,children:["Order #",a.order_reference]})]})]}):`Ended ${k(a.valid_until)}`})]},a.id)})}),R&&e.jsxs("nav",{className:"kkav-pager","aria-label":"History pages",children:[e.jsxs("button",{type:"button",className:"kkav-btn sm",onClick:()=>F(o.previous,-1),disabled:!o.previous||l,children:[e.jsx("span",{className:"ar back","aria-hidden":"true",children:"←"})," Newer"]}),e.jsx("span",{"aria-live":"polite",children:l?"Loading…":`Page ${o.n}`}),e.jsxs("button",{type:"button",className:"kkav-btn sm",onClick:()=>F(o.next,1),disabled:!o.next||l,children:["Older ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})]})]})]})]}),e.jsx(G,{})]})};export{q as default};
