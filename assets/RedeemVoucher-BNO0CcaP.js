import{y as d,O as B,M as P,a as U,C as $,I as q,j as F,V as c,u as e,w as m,A as D,L as S,h as G}from"./index-BAyhY3JD.js";const Y=()=>{const[u,f]=d.useState(""),[j,w]=d.useState(!1),[C,N]=d.useState(!1),[t,g]=d.useState(null),[p,k]=d.useState(""),V=B(),_=P(),{isAuthenticated:z}=d.useContext(U),{addToCart:X,cart:T}=d.useContext($),{openCart:A}=q();d.useEffect(()=>{const a=new URLSearchParams(_.search),o=a.get("apply_voucher"),n=a.get("token");o&&(f(o),o.trim().length>=8&&v(o,null)),n&&v(null,n)},[_]);const v=async(a=null,o=null)=>{var n,x,l,i;if(!a&&!o){k("Please enter a voucher code");return}N(!0),k(""),g(null);try{const s={};a&&(s.voucher_code=a.trim().toUpperCase()),o&&(s.token=o);const r=await F.post("/api/vouchers/redeem/",s);if(r.data.error){let h=r.data.error,y=r.data.details||"";r.data.error==="This voucher has already been redeemed"?(h="Already redeemed",(n=r.data.voucher)!=null&&n.redeemed_by&&(y=`Used by: ${r.data.voucher.redeemed_by}`)):r.data.error==="This voucher has expired"?h="Expired":r.data.error==="This voucher has been cancelled"&&(h="Cancelled"),k(y?`${h}. ${y}`:h),c.error(h,{autoClose:5e3});return}g({...r.data.voucher,service_id:r.data.service_id,service_name:r.data.service_name,value:r.data.value,is_own_voucher:r.data.is_own_voucher||!1}),c.success("Voucher checked. It is ready to use.",{autoClose:3e3})}catch(s){console.error("Voucher verification error:",s);let r="Unable to verify voucher";((x=s.response)==null?void 0:x.status)===404?r="Invalid voucher code":(i=(l=s.response)==null?void 0:l.data)!=null&&i.error&&(r=s.response.data.error),k(r),c.error(r,{autoClose:5e3})}finally{N(!1)}},E=async()=>{var a,o,n,x;if(t){w(!0);try{if(!z){c.info("Please sign in to redeem your voucher"),V("/auth/login",{state:{from:"/redeem",voucherCode:u}});return}if(T.some(r=>r.is_voucher_redeem&&r.voucher_code===t.code)){c.info("This voucher is already in your cart"),A();return}let i=null;try{i=(await F.get(`/api/services/${t.service_id}/`)).data}catch(r){console.warn("Could not load service details:",r)}const s={name:(i==null?void 0:i.name)||t.service_name,price:0,service_type:i==null?void 0:i.service_type,included_quantity:(i==null?void 0:i.included_quantity)||1,is_voucher_redeem:!0,voucher_code:t.code,voucher_id:t.id,voucher_value:t.value,original_price:(i==null?void 0:i.price)??t.value};await X(t.service_id,1,s),A()}catch(l){console.error("Redeem error:",l);const i=((o=(a=l.response)==null?void 0:a.data)==null?void 0:o.error)||((x=(n=l.response)==null?void 0:n.data)==null?void 0:x.detail)||l.message||"Failed to add voucher to cart";c.error(i)}finally{w(!1)}}},L=async()=>{try{const a=(await navigator.clipboard.readText()).trim().toUpperCase();f(a),setTimeout(()=>v(a),200)}catch{c.error("Couldn't read the clipboard. Type the code instead.")}},M=a=>{a.preventDefault(),t?E():v(u)},R=a=>a?new Date(a).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric"}):"—",I=()=>{f(""),k(""),g(null)},b=C||j;return e.jsxs("div",{className:"kkr",children:[e.jsx("style",{children:`
        .kkr{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;--red:#B42318;
          --display:"Anton","Arial Narrow",Impact,sans-serif;--spring:cubic-bezier(.2,1.25,.3,1);--swift:cubic-bezier(.77,0,.18,1);
          background:var(--paper);color:var(--ink);font-family:"League Spartan",system-ui,sans-serif;min-height:100vh}
        .kkr-wrap{max-width:1200px;margin:0 auto;padding:0 20px 72px}
        .kkr-eyebrow{margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--green)}
        .kkr-hero{padding:48px 0 28px;border-bottom:2px solid var(--ink)}
        .kkr-hero h1{margin:8px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(52px,8vw,104px);line-height:.88;max-width:12ch}
        .kkr-hero p.sub{margin:14px 0 0;max-width:46ch;color:var(--muted);font-size:18px;line-height:1.5}
        .kkr-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:28px;margin-top:28px;align-items:start}
        .kkr-card{background:#fff;border:1px solid var(--line);padding:24px}
        .kkr-label{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 10px;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
        .kkr-label button{border:0;background:none;padding:0;font:inherit;color:var(--muted);cursor:pointer;text-decoration:underline;text-underline-offset:3px}
        .kkr-label button:hover{color:var(--ink)}
        .kkr-row{display:flex;gap:8px}
        .kkr-input{flex:1;min-width:0;height:64px;padding:0 16px;border:2px solid var(--ink);border-radius:2px;background:var(--paper);
          font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:22px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--ink);outline:none;
          transition:box-shadow .2s,background .2s}
        .kkr-input::placeholder{color:#A9B3A7;letter-spacing:.14em}
        .kkr-input:focus{background:#fff;box-shadow:0 4px 0 0 var(--green)}
        .kkr-input.err{border-color:var(--red)}
        .kkr-input.ok{border-color:var(--green)}
        .kkr-paste{flex:none;height:64px;padding:0 18px;border:2px solid var(--ink);border-radius:2px;background:transparent;font:inherit;font-size:14px;font-weight:700;cursor:pointer;
          transition:background .2s,color .2s}
        .kkr-paste:hover:not(:disabled){background:var(--ink);color:#fff}
        .kkr-error{margin:12px 0 0;padding:10px 12px;border-left:3px solid var(--red);background:#FDECEA;color:#7A1A12;font-size:14px;line-height:1.45}
        .kkr-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:56px;padding:0 22px;border:2px solid var(--ink);border-radius:2px;background:transparent;
          color:var(--ink);font:inherit;font-size:16px;font-weight:700;text-decoration:none;cursor:pointer;transition:background .2s,color .2s,border-color .2s,transform .25s var(--spring)}
        .kkr-btn .ar{transition:transform .3s var(--spring)}
        .kkr-btn:hover:not(:disabled){background:var(--ink);color:#fff}
        .kkr-btn:hover:not(:disabled) .ar{transform:translateX(5px)}
        .kkr-btn:active:not(:disabled){transform:scale(.98)}
        .kkr-btn:disabled{opacity:.45;cursor:default}
        .kkr-btn.go{background:var(--green);border-color:var(--green);color:#fff}
        .kkr-btn.go:hover:not(:disabled){background:var(--ink);border-color:var(--ink)}
        .kkr-btn.wide{width:100%;margin-top:16px}
        .kkr :focus-visible{outline:2px solid var(--green);outline-offset:3px}
        .kkr-spin{width:16px;height:16px;border-radius:50%;border:2.5px solid rgba(255,255,255,.35);border-top-color:#fff;animation:kkrSpin .8s linear infinite}
        @keyframes kkrSpin{to{transform:rotate(360deg)}}
        .kkr-tips{list-style:none;margin:20px 0 0;padding:16px 0 0;border-top:1px solid var(--line);display:grid;gap:8px;font-size:14px;color:var(--muted)}
        .kkr-tips li{display:flex;gap:10px}
        .kkr-tips li::before{content:"";flex:none;width:6px;height:6px;margin-top:7px;background:var(--green)}
        .kkr-links{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
        .kkr-link{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:16px;border:1.5px solid var(--line);background:#fff;color:var(--ink);text-decoration:none;font-weight:700;transition:border-color .2s}
        .kkr-link small{display:block;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:2px}
        .kkr-link .ar{transition:transform .3s var(--spring)}
        .kkr-link:hover{border-color:var(--ink)}
        .kkr-link:hover .ar{transform:translateX(5px);color:var(--green)}

        .kkr-steps{list-style:none;margin:0;padding:0;border-top:2px solid var(--ink)}
        .kkr-steps li{display:grid;grid-template-columns:64px 1fr;gap:14px;padding:18px 0;border-bottom:1px solid var(--line)}
        .kkr-steps .n{font-family:var(--display);font-size:44px;line-height:1;color:var(--green)}
        .kkr-steps h3{margin:2px 0 4px;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:24px;line-height:1}
        .kkr-steps p{margin:0;color:var(--muted);line-height:1.5}

        .kkr-ticket{position:relative;background:var(--ink);color:#fff;padding:26px 24px 22px}
        .kkr-ticket::before,.kkr-ticket::after{content:"";position:absolute;top:118px;width:22px;height:22px;border-radius:50%;background:var(--paper)}
        .kkr-ticket::before{left:-11px}.kkr-ticket::after{right:-11px}
        .kkr-ticket .kkr-eyebrow{color:#6FD46F}
        .kkr-ticket h2{margin:8px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(36px,4.4vw,52px);line-height:.92}
        .kkr-perf{margin:22px -24px 18px;border-top:2px dashed rgba(255,255,255,.28)}
        .kkr-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
        .kkr-facts dt{font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#A9B3A7}
        .kkr-facts dd{margin:4px 0 0;font-size:16px;font-weight:700;overflow-wrap:anywhere}
        .kkr-facts dd.big{font-family:var(--display);font-weight:400;font-size:30px;line-height:1}
        .kkr-ticket-note{margin:18px 0 0;font-size:14px;color:#C4CCC2;line-height:1.5}

        .kkr-help{margin-top:16px;font-size:14px;color:var(--muted);line-height:1.6}
        .kkr-help a{color:var(--ink);font-weight:600;text-decoration:underline;text-underline-offset:3px}
        @media (max-width:900px){.kkr-grid{grid-template-columns:1fr}}
        @media (max-width:560px){
          .kkr-hero{padding:34px 0 22px}.kkr-hero p.sub{font-size:16px}
          .kkr-card{padding:18px 16px}
          .kkr-input{font-size:18px;height:58px;padding:0 12px;letter-spacing:.1em}
          .kkr-paste{height:58px;padding:0 14px}
          .kkr-links{grid-template-columns:1fr}
          .kkr-facts{grid-template-columns:1fr 1fr}
        }
      `}),e.jsxs("div",{className:"kkr-wrap",children:[e.jsxs("header",{className:"kkr-hero",children:[e.jsx("h1",{children:"Redeem a voucher"}),e.jsx("p",{className:"sub",children:"Got a code from a friend, or bought one for yourself? Enter it here and we'll add the Klean to your cart, already paid for."})]}),e.jsxs("div",{className:"kkr-grid",children:[e.jsxs(m.div,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},transition:{duration:.5,ease:[.77,0,.18,1]},children:[e.jsxs("form",{className:"kkr-card",onSubmit:M,noValidate:!0,children:[e.jsxs("p",{className:"kkr-label",children:[e.jsx("label",{htmlFor:"kkr-code",children:"Voucher code"}),u&&e.jsx("button",{type:"button",onClick:I,disabled:b,children:"Clear"})]}),e.jsxs("div",{className:"kkr-row",children:[e.jsx("input",{id:"kkr-code",className:`kkr-input ${p?"err":t?"ok":""}`,type:"text",inputMode:"text",autoComplete:"off",autoCapitalize:"characters",spellCheck:!1,value:u,onChange:a=>{f(a.target.value.toUpperCase()),p&&k(""),t&&g(null)},placeholder:"XXXX-XXXX-XXXX",disabled:b,"aria-invalid":!!p,"aria-describedby":p?"kkr-err":void 0,autoFocus:!0}),e.jsx("button",{type:"button",className:"kkr-paste",onClick:L,disabled:b,children:"Paste"})]}),e.jsx(D,{children:p&&e.jsx(m.p,{id:"kkr-err",className:"kkr-error",role:"alert",initial:{opacity:0,y:-4},animate:{opacity:1,y:0},exit:{opacity:0},children:p})}),e.jsx("button",{type:"submit",className:"kkr-btn go wide",disabled:b||!u.trim(),children:C?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"kkr-spin","aria-hidden":"true"})," Checking code"]}):j?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"kkr-spin","aria-hidden":"true"})," Adding to cart"]}):t?e.jsxs(e.Fragment,{children:["Add to cart ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]}):e.jsxs(e.Fragment,{children:["Check code ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})}),e.jsxs("ul",{className:"kkr-tips",children:[e.jsx("li",{children:"Capital or small letters both work."}),e.jsx("li",{children:"Watch for look-alikes: 0 and O, 1 and I."}),e.jsx("li",{children:"Vouchers are valid for 6 months from purchase."})]})]}),e.jsxs("div",{className:"kkr-links",children:[e.jsxs(S,{to:"/vouchers",className:"kkr-link",children:[e.jsxs("span",{children:[e.jsx("small",{children:"Give one"}),"Buy a gift voucher"]}),e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]}),e.jsxs(S,{to:"/account/vouchers",className:"kkr-link",children:[e.jsxs("span",{children:[e.jsx("small",{children:"Your account"}),"My vouchers"]}),e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})]})]}),e.jsxs(m.div,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},transition:{duration:.5,delay:.08,ease:[.77,0,.18,1]},children:[e.jsx(D,{mode:"wait",children:t?e.jsxs(m.section,{className:"kkr-ticket","aria-live":"polite",initial:{opacity:0,y:16,rotate:-1},animate:{opacity:1,y:0,rotate:0},exit:{opacity:0,y:10},transition:{duration:.5,ease:[.2,1.25,.3,1]},children:[e.jsx("p",{className:"kkr-eyebrow",children:"Verified · ready to use"}),e.jsx("h2",{children:t.service_name}),e.jsx("div",{className:"kkr-perf","aria-hidden":"true"}),e.jsxs("dl",{className:"kkr-facts",children:[e.jsxs("div",{children:[e.jsx("dt",{children:"Value"}),e.jsxs("dd",{className:"big",children:["₵",Number(t.value||0).toLocaleString("en-GH")]})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"Valid until"}),e.jsx("dd",{children:R(t.valid_until)})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"Code"}),e.jsx("dd",{style:{fontFamily:"ui-monospace,Menlo,Consolas,monospace"},children:t.code})]})]}),e.jsx("p",{className:"kkr-ticket-note",children:z?"Add it to your cart, then choose pickup and delivery at checkout. Nothing to pay for the service.":"Log in first and it'll be waiting. You'll choose pickup and delivery at checkout."})]},"ticket"):e.jsxs(m.section,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:[e.jsx("p",{className:"kkr-eyebrow",style:{marginBottom:12},children:"How it works"}),e.jsx("ol",{className:"kkr-steps",children:[["Enter the code","Type or paste the code from your voucher email."],["We check it","You will see the service it covers and when it expires."],["Book your Klean","It goes in your cart at no cost. Pick pickup and delivery at checkout."]].map(([a,o],n)=>e.jsxs("li",{children:[e.jsx("span",{className:"n",children:String(n+1).padStart(2,"0")}),e.jsxs("div",{children:[e.jsx("h3",{children:a}),e.jsx("p",{children:o})]})]},a))})]},"how")}),e.jsxs("p",{className:"kkr-help",children:["Code not working? Message us on ",e.jsx("a",{href:"https://wa.me/233536278834",target:"_blank",rel:"noreferrer",children:"WhatsApp"})," or email ",e.jsx("a",{href:"mailto:support@kleankickx.com",children:"support@kleankickx.com"})," with the code and we'll sort it out."]})]})]})]}),e.jsx(G,{})]})};export{Y as default};
