import{u as e,y as u,L as $,j as P,V as b,U as re,O as te,P as se,H as ie,w as j,h as ne,A as V,m as de}from"./index-BAyhY3JD.js";import{P as oe}from"./PairPhotos-Dkv9ILHp.js";import{b as le,S as ce}from"./useWorkshop-BDmPUdE2.js";import{o as pe,S as ke}from"./orderStatus-CdryTr4G.js";const F=[{status:"PENDING",label:"Received",hint:"Order received, awaiting confirmation"},{status:"PROCESSING",label:"Processing",hint:"We are preparing your order"},{status:"PICKUP",label:"Pickup",hint:"Your sneakers are being picked up",selfLabel:"Drop-off",selfHint:"Bring your sneakers to the studio"},{status:"CLEANING_ONGOING",label:"Cleaning",hint:"Your sneakers are being cleaned"},{status:"CLEANING_COMPLETED",label:"Clean",hint:"Cleaning is done",selfHint:"Ready for you to collect"},{status:"SCHEDULED_FOR_DELIVERY",label:"Delivery booked",hint:"Delivery is booked"},{status:"DELIVERED",label:"Delivered",hint:"Your sneakers are back with you",selfLabel:"Collected",selfHint:"You collected your sneakers"}],K=a=>a?new Date(a).toLocaleString("en-US",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):null;function he({status:a,createdAt:s,updatedAt:d,selfHandled:o=!1}){const i=a==null?void 0:a.toUpperCase(),c=Math.max(0,F.findIndex(l=>l.status===i)),n=i==="DELIVERED",x=l=>o&&l.selfLabel||l.label,w=l=>o&&l.selfHint||l.hint,y=l=>l<c||n&&l===c?"done":l===c?"now":"next",g=l=>l===0?K(s):l===c&&l>0?K(d):null,N=F[c];return e.jsxs("section",{"aria-label":"Order progress",className:"kks",children:[e.jsx("style",{children:`
        .kks{--ink:#0A0B0A;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;font-family:"League Spartan",system-ui,sans-serif;color:var(--ink);
          background:#fff;border:1px solid var(--line);padding:22px 22px 20px}
        .kks-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
        .kks-eyebrow{margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--green)}
        .kks-count{font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums}
        .kks-now{margin:8px 0 0;font-family:"Anton","Arial Narrow",Impact,sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(34px,4vw,48px);line-height:.95}
        .kks-hint{margin:6px 0 0;color:var(--muted);font-size:15px}
        .kks ol{list-style:none;margin:22px 0 0;padding:0;display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
        .kks li{min-width:0}
        .kks-bar{display:block;height:6px;background:var(--line);position:relative;overflow:hidden}
        .kks li.done .kks-bar{background:var(--ink)}
        .kks li.now .kks-bar{background:var(--line)}
        .kks li.now .kks-bar::after{content:"";position:absolute;inset:0;width:55%;background:var(--green);animation:kksPulse 1.8s cubic-bezier(.77,0,.18,1) infinite alternate}
        @keyframes kksPulse{from{width:25%}to{width:100%}}
        .kks-n{display:block;margin-top:9px;font-size:11px;font-weight:600;letter-spacing:.12em;color:var(--muted)}
        .kks-l{display:block;margin-top:2px;font-size:13px;font-weight:600;line-height:1.2;color:var(--muted)}
        .kks li.done .kks-l{color:var(--ink)}
        .kks li.now .kks-l,.kks li.now .kks-n{color:var(--green)}
        .kks-d{display:block;margin-top:3px;font-size:11.5px;color:var(--muted)}
        @media (max-width:760px){
          .kks{padding:18px 16px}
          .kks ol{grid-template-columns:1fr;gap:0}
          .kks li{display:grid;grid-template-columns:6px 34px 1fr;column-gap:12px;align-items:baseline;padding:0}
          .kks-bar{grid-row:1 / span 2;height:auto;min-height:38px;align-self:stretch}
          .kks-n{margin:10px 0 0}
          .kks-l{margin:10px 0 0;font-size:15px}
          .kks-d{grid-column:3;margin:0 0 8px}
          .kks li.now .kks-bar::after{width:100%;height:55%;animation:none}
        }
        @media (prefers-reduced-motion:reduce){.kks li.now .kks-bar::after{animation:none;width:100%}}
      `}),e.jsxs("div",{className:"kks-head",children:[e.jsx("p",{className:"kks-eyebrow",children:n?"Complete":"Where it is now"}),e.jsxs("span",{className:"kks-count",children:["Step ",String(c+1).padStart(2,"0")," / ",String(F.length).padStart(2,"0")]})]}),e.jsx("p",{className:"kks-now",children:x(N)}),e.jsx("p",{className:"kks-hint",children:w(N)}),e.jsx("ol",{children:F.map((l,_)=>{const f=y(_),z=g(_);return e.jsxs("li",{className:f,"aria-current":f==="now"?"step":void 0,children:[e.jsx("span",{className:"kks-bar","aria-hidden":"true"}),e.jsx("span",{className:"kks-n",children:String(_+1).padStart(2,"0")}),e.jsxs("span",{className:"kks-l",children:[x(l),e.jsx("span",{className:"sr-only",children:f==="done"?" (done)":f==="now"?" (current)":""})]}),z?e.jsx("span",{className:"kks-d",children:z}):e.jsx("span",{className:"kks-d","aria-hidden":"true"})]},l.status)})})]})}function me({reference:a}){const{data:s,reload:d}=le(a),[o,i]=u.useState(null);if(!s||!s.pairs.length&&!s.damage.length&&!s.report)return null;const c=async(n,x)=>{var w,y;i(n);try{await P.post(`/api/workshop/damage/${n}/`,{decision:x}),b.success(x==="approved"?"Thanks. We'll go ahead with the Klean.":"Got it. We won't Klean that pair."),d()}catch(g){b.error(((y=(w=g.response)==null?void 0:w.data)==null?void 0:y.error)||"That didn't go through. Try again.")}finally{i(null)}};return e.jsxs("section",{className:"kkd-card","aria-labelledby":"kkd-work-h",children:[e.jsx("div",{className:"kkd-card-head",children:e.jsx("h2",{id:"kkd-work-h",children:"In the workshop"})}),s.damage.filter(n=>n.decision==="pending").map(n=>e.jsxs("div",{className:"kkd-damage",role:"alert",children:[e.jsxs("p",{children:[e.jsx("b",{children:"Before we Klean, please check:"})," ",n.description]}),e.jsx("p",{className:"kkd-damage-note",children:"Kleaning can make this more visible, and it won't repair it."}),e.jsxs("div",{className:"kkd-damage-act",children:[e.jsx("button",{type:"button",className:"kkd-btn go",disabled:o===n.id,onClick:()=>c(n.id,"approved"),children:"Go ahead"}),e.jsx("button",{type:"button",className:"kkd-btn",disabled:o===n.id,onClick:()=>c(n.id,"declined"),children:"Don't Klean it"})]})]},n.id)),s.pairs.length>0&&e.jsx("ul",{className:"kkd-stages",children:s.pairs.map((n,x)=>e.jsxs("li",{children:[e.jsxs("span",{children:["Pair ",x+1]}),e.jsx("b",{children:ce[n.stage]||n.stage})]},n.tag))}),s.report&&e.jsxs($,{className:"kkd-btn go",to:`/orders/${a}/report`,children:["See your before and after ",e.jsx("span",{"aria-hidden":"true",children:"→"})]})]})}const S=[.77,0,.18,1],m=a=>`₵${(parseFloat(a)||0).toFixed(2)}`,H=()=>e.jsx("svg",{viewBox:"0 0 16 16",width:"13",height:"13","aria-hidden":"true",children:e.jsx("path",{d:"M2 2l12 12M14 2L2 14",stroke:"currentColor",strokeWidth:"2.2"})}),xe=({isOpen:a,onClose:s,onConfirm:d,orderRef:o,isDeleting:i})=>e.jsx(V,{children:a&&e.jsx(j.div,{className:"kkd-scrim",onClick:s,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:e.jsxs(j.div,{className:"kkd-dialog",role:"alertdialog","aria-modal":"true","aria-labelledby":"kkd-cancel-h",onClick:c=>c.stopPropagation(),initial:{y:30,opacity:0},animate:{y:0,opacity:1},exit:{y:30,opacity:0},transition:{duration:.4,ease:S},children:[e.jsxs("div",{className:"kkd-dialog-head",children:[e.jsxs("div",{children:[e.jsxs("p",{className:"kkd-eyebrow red",children:["Order #",o]}),e.jsx("h2",{id:"kkd-cancel-h",children:i?"Cancelling…":"Cancel this order?"})]}),e.jsx("button",{type:"button",className:"kkd-x",onClick:s,disabled:i,"aria-label":"Close",children:e.jsx(H,{})})]}),e.jsx("p",{className:"kkd-dialog-p",children:i?"One moment while we cancel it.":"It hasn't been paid for yet, so nothing will be charged. This can't be undone."}),e.jsxs("div",{className:"kkd-dialog-row",children:[e.jsx("button",{type:"button",className:"kkd-btn ghost",onClick:s,disabled:i,children:"Keep order"}),e.jsx("button",{type:"button",className:"kkd-btn danger",onClick:d,disabled:i,children:i?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"kkd-spin","aria-hidden":"true"})," Cancelling"]}):"Yes, cancel it"})]})]})})}),ge=({order:a,onRetryPayment:s})=>{var i;const d=(i=a.payment_status)==null?void 0:i.toUpperCase();if(a.status==="CANCELLED"||d!=="PENDING"&&d!=="FAILED")return null;const o=d==="FAILED";return e.jsxs(j.div,{className:`kkd-alert ${o?"bad":"wait"}`,role:"status",initial:{opacity:0,y:-12},animate:{opacity:1,y:0},transition:{duration:.5,ease:S},children:[e.jsxs("div",{children:[e.jsx("p",{className:"kkd-eyebrow",children:o?"Payment failed":"Payment needed"}),e.jsx("h2",{children:o?"That payment didn't go through":"Finish paying to start your Klean"}),e.jsx("p",{children:o?a.payment_failure_reason||"Nothing was charged. Try again, or contact us if it keeps happening.":"We'll start on your sneakers as soon as payment is confirmed."})]}),e.jsxs("button",{type:"button",className:"kkd-btn go",onClick:s,children:[o?"Try payment again":`Pay ${m(a.total_amount||a.total)}`," ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})]})},ue=({isOpen:a,onClose:s,imageUrl:d,imageAlt:o})=>(u.useEffect(()=>{if(!a)return;const i=c=>c.key==="Escape"&&s();return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[a,s]),e.jsx(V,{children:a&&e.jsxs(j.div,{className:"kkd-scrim dark",onClick:s,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:[e.jsx("button",{type:"button",className:"kkd-x light",onClick:s,"aria-label":"Close photo",children:e.jsx(H,{})}),e.jsx(j.img,{src:d,alt:o||"Order item photo",className:"kkd-full",onClick:i=>i.stopPropagation(),initial:{scale:.96,opacity:0},animate:{scale:1,opacity:1},transition:{duration:.35,ease:S}})]})})),fe=({item:a,onImageClick:s})=>{var c,n;const d=a.image_url||a.photo,o=!!a.covered_label,i=Number(a.quantity)||1;return e.jsxs("li",{className:"kkd-item",children:[e.jsx("span",{className:"kkd-item-pic","aria-hidden":"true",children:(c=a.service)!=null&&c.image?e.jsx("img",{src:de(a.service.image,240),alt:"",loading:"lazy"}):null}),e.jsxs("div",{className:"kkd-item-main",children:[e.jsx("p",{className:"kkd-item-name",children:(n=a.service)==null?void 0:n.name}),e.jsxs("p",{className:"kkd-item-meta",children:[i," ",i===1?"pair":"pairs",!o&&i>1&&e.jsxs(e.Fragment,{children:[" · ",m(a.unit_price||a.price)," each"]})]}),o&&e.jsx("span",{className:`kkd-tag ${a.is_voucher_redeem?"g":"a"}`,children:a.covered_label}),d&&e.jsxs("button",{type:"button",className:"kkd-item-photo",onClick:()=>{var x;return s(d,(x=a.service)==null?void 0:x.name)},children:[e.jsx("img",{src:d,alt:""})," View your photo"]})]}),e.jsx("div",{className:"kkd-item-price",children:o?e.jsxs(e.Fragment,{children:[parseFloat(a.full_value)>0&&e.jsx("s",{children:m(a.full_value)}),e.jsx("b",{className:a.is_voucher_redeem?"g":"a",children:a.is_voucher_redeem?"Voucher":"Free"})]}):e.jsx("b",{children:m(a.total_price||a.unit_price*a.quantity)})})]})},Y=({label:a,address:s,cost:d})=>e.jsxs("div",{className:"kkd-addr",children:[e.jsx("p",{className:"kkd-eyebrow",children:a}),e.jsx("p",{className:"kkd-addr-name",children:s.location_name}),s.street_address&&e.jsx("p",{children:s.street_address}),s.region&&e.jsx("p",{children:s.region}),e.jsxs("p",{className:"kkd-addr-fee",children:["Fee ",e.jsx("b",{children:d?m(d):"—"})]})]}),v=({k:a,v:s,tone:d})=>e.jsxs("div",{className:`kkd-sum-row ${d||""}`,children:[e.jsx("span",{children:a}),e.jsx("span",{children:s})]}),we=()=>{var W,G,M;const[a,s]=u.useState(null),[d,o]=u.useState(!0),[i,c]=u.useState(null),[n,x]=u.useState(!1),[w,y]=u.useState(!1),[g,N]=u.useState(null),[l]=re(),_=te(),{orderReferenceCode:f}=se(),z=()=>{a!=null&&a.total&&a.reference_code?(b.info(`Redirecting to payment for GHS ${parseFloat(a.total).toFixed(2)}...`,{autoClose:2e3}),_(`/checkout/retry/${a.reference_code}`)):b.error("Cannot process payment. Order reference code or total amount is missing.",{autoClose:3e3})},q=async()=>{var t,h,p,k;if(!(!a||n)){x(!0);try{await P.delete(`/api/orders/${a.reference_code}/`),b.success("Order cancelled.",{autoClose:3e3}),y(!1),s(E=>({...E,status:"CANCELLED",cancelled_at:new Date().toISOString()}))}catch(E){console.error("Error deleting order:",E);const ae=((h=(t=E.response)==null?void 0:t.data)==null?void 0:h.error)||((k=(p=E.response)==null?void 0:p.data)==null?void 0:k.detail)||"Failed to cancel order. Please try again or contact support.";b.error(ae,{autoClose:5e3}),y(!1)}finally{x(!1)}}},X=()=>{var p,k;const t=(p=a==null?void 0:a.payment_status)==null?void 0:p.toUpperCase(),h=(k=a==null?void 0:a.status)==null?void 0:k.toUpperCase();return(t==="PENDING"||t==="FAILED")&&h!=="CANCELLED"};u.useEffect(()=>{ie(a,"order_page")},[a]),u.useEffect(()=>{const t=l.get("payment_status")||l.get("payment");t==="success"?(b.success("Order placed and paid. We'll be in touch about pickup.",{toastId:"payment-return",autoClose:6e3}),sessionStorage.removeItem("pending_order_ref"),sessionStorage.removeItem("paystack_ref")):t==="pending"?b.info("Your order is placed. We're still confirming the payment, which can take a minute for Mobile Money.",{toastId:"payment-return",autoClose:8e3}):t==="failed"&&b.error("The payment didn't go through. Your order is saved, so you can try again from here.",{toastId:"payment-return",autoClose:8e3}),t&&window.history.replaceState({},"",window.location.pathname)},[l]),u.useEffect(()=>{const t=async()=>{var h;o(!0),c(null);try{const p=await P.get(`/api/orders/${f}/`);s(p.data)}catch(p){console.error("Error fetching order:",p);const k=((h=p.response)==null?void 0:h.status)===404?"Order not found or access denied.":"Failed to load order details. Please try again.";c(k),b.error(k,{autoClose:3e3})}finally{o(!1)}};if(!f){c("Invalid order URL");return}t()},[f,_,P]);const L=t=>t?new Date(t).toLocaleString("en-US",{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"N/A",r=a==null?void 0:a.coverage,O=!!(r!=null&&r.has_voucher||r!=null&&r.has_free_item),A=parseFloat((r==null?void 0:r.credit_total)||(a==null?void 0:a.credit_applied)||0),D=(a==null?void 0:a.status)==="CANCELLED",T=pe(a==null?void 0:a.status,a==null?void 0:a.is_self_handled),J=t=>({SUCCESS:["Paid","live"],PENDING:["Awaiting payment","wait"],FAILED:["Failed","bad"],REFUNDED:["Refunded","done"],PARTIAL_REFUND:["Partly refunded","done"],COVERED:[r!=null&&r.has_voucher?"Paid with voucher":A>0&&!(r!=null&&r.has_free_item)?"Paid with credit":"Free","live"]})[t==null?void 0:t.toUpperCase()]||["N/A","done"],C=(a==null?void 0:a.items)||[],R=C.reduce((t,h)=>t+(Number(h.quantity)||1),0),I=C.filter(t=>t.image_url||t.photo),Q=a&&!a.is_self_handled?parseFloat(a.delivery_cost||0)+parseFloat(a.pickup_cost||0):0,B=a?parseFloat(O?r.items_value:a.subtotal)+Q:0,U=a?parseFloat(a.total_amount||a.total):0,[Z,ee]=J(a==null?void 0:a.payment_status);return e.jsxs("div",{className:"kkd",children:[e.jsx("style",{children:`
                .kkd{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;--amber:#9A5B00;--red:#B42318;
                  --display:"Anton","Arial Narrow",Impact,sans-serif;--spring:cubic-bezier(.2,1.25,.3,1);--swift:cubic-bezier(.77,0,.18,1);
                  background:var(--paper);color:var(--ink);font-family:"League Spartan",system-ui,sans-serif;min-height:100vh}
                ${ke}
                .kkd-wrap{max-width:1200px;margin:0 auto;padding:0 20px 72px}
                .kkd-eyebrow{margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--green)}
                .kkd-eyebrow.red{color:var(--red)}
                .kkd-back{display:inline-flex;align-items:center;gap:8px;margin-top:28px;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);text-decoration:none}
                .kkd-back span{transition:transform .3s var(--spring)}
                .kkd-back:hover{color:var(--ink)}
                .kkd-back:hover span{transform:translateX(-4px)}
                .kkd-top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:18px;padding:18px 0 24px;border-bottom:2px solid var(--ink)}
                .kkd-top h1{margin:8px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(44px,7vw,92px);line-height:.88;word-break:break-all}
                .kkd-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:14px 0 0;font-size:15px;color:var(--muted)}
                .kkd-tag{display:inline-flex;align-items:center;height:24px;padding:0 8px;border-radius:2px;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;background:#fff;border:1px solid var(--line);color:var(--ink)}
                .kkd-tag.g{background:#E9F4E7;border-color:transparent;color:var(--green)}
                .kkd-tag.a{background:#FFF6E5;border-color:transparent;color:var(--amber)}
                .kkd-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:50px;padding:0 20px;border:2px solid var(--ink);border-radius:2px;background:transparent;
                  color:var(--ink);font:inherit;font-size:15px;font-weight:700;text-decoration:none;cursor:pointer;white-space:nowrap;transition:background .2s,color .2s,border-color .2s,transform .25s var(--spring)}
                .kkd-btn .ar{transition:transform .3s var(--spring)}
                .kkd-btn:hover:not(:disabled){background:var(--ink);color:#fff}
                .kkd-btn:hover:not(:disabled) .ar{transform:translateX(5px)}
                .kkd-btn:active:not(:disabled){transform:scale(.98)}
                .kkd-btn:disabled{opacity:.5;cursor:default}
                .kkd-btn.go{background:var(--green);border-color:var(--green);color:#fff}
                .kkd-btn.go:hover:not(:disabled){background:var(--ink);border-color:var(--ink)}
                .kkd-btn.danger{background:var(--red);border-color:var(--red);color:#fff}
                .kkd-btn.danger:hover:not(:disabled){background:#8E1B12;border-color:#8E1B12}
                .kkd-btn.ghost-red{border-color:var(--red);color:var(--red);height:44px;font-size:14px}
                .kkd-btn.ghost-red:hover:not(:disabled){background:var(--red);color:#fff}
                .kkd-btn:focus-visible,.kkd-back:focus-visible,.kkd :focus-visible{outline:2px solid var(--green);outline-offset:3px}

                .kkd-alert{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 24px;margin-top:24px;padding:20px 22px;background:#fff;border:1px solid var(--line);border-left:6px solid var(--amber)}
                .kkd-alert.bad{border-left-color:var(--red)}
                .kkd-alert.wait .kkd-eyebrow{color:var(--amber)}
                .kkd-alert.bad .kkd-eyebrow{color:var(--red)}
                .kkd-alert > div{flex:1 1 320px}
                .kkd-alert h2{margin:6px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px;line-height:.95}
                .kkd-alert p:not(.kkd-eyebrow){margin:8px 0 0;color:var(--muted);line-height:1.5}

                .kkd-grid{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:24px;align-items:start;margin-top:24px}
                .kkd-main,.kkd-side{display:flex;flex-direction:column;gap:24px;min-width:0}
                .kkd-side{position:sticky;top:96px}
                .kkd-card{background:#fff;border:1px solid var(--line);padding:22px}
                .kkd-card-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding-bottom:14px;border-bottom:2px solid var(--ink)}
                .kkd-card-head h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px;line-height:1}
                .kkd-card-head span{font-size:13px;color:var(--muted)}
                .kkd-damage{margin-top:16px;padding:14px;background:#FFF6DC;color:#6B4E00}
                .kkd-damage p{margin:0}
                .kkd-damage-note{margin-top:6px!important;font-size:13.5px}
                .kkd-damage-act{display:flex;gap:10px;margin-top:12px}
                .kkd-stages{list-style:none;margin:16px 0;padding:0}
                .kkd-stages li{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line);font-size:15px}
                .kkd-stages b{color:var(--green)}

                .kkd-items{list-style:none;margin:0;padding:0}
                .kkd-item{display:grid;grid-template-columns:64px 1fr auto;gap:16px;align-items:start;padding:16px 0;border-bottom:1px solid var(--line)}
                .kkd-item:last-child{border-bottom:0;padding-bottom:0}
                .kkd-item-pic{width:64px;height:64px;background:var(--paper);border:1px solid var(--line);overflow:hidden}
                .kkd-item-pic img{width:100%;height:100%;object-fit:cover;display:block}
                .kkd-item-main{min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:4px}
                .kkd-item-name{margin:0;font-size:17px;font-weight:700}
                .kkd-item-meta{margin:0;font-size:14px;color:var(--muted)}
                .kkd-item-photo{display:inline-flex;align-items:center;gap:8px;margin-top:4px;padding:0;border:0;background:none;font:inherit;font-size:13px;font-weight:600;color:var(--ink);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
                .kkd-item-photo img{width:30px;height:30px;object-fit:cover;border:1px solid var(--line)}
                .kkd-item-photo:hover{color:var(--green)}
                .kkd-item-price{text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:2px}
                .kkd-item-price s{font-size:13px;color:var(--muted)}
                .kkd-item-price b{font-family:var(--display);font-weight:400;font-size:24px;line-height:1;font-variant-numeric:tabular-nums}
                .kkd-item-price b.g{color:var(--green);font-family:inherit;font-weight:700;font-size:14px;text-transform:uppercase;letter-spacing:.08em}
                .kkd-item-price b.a{color:var(--amber);font-family:inherit;font-weight:700;font-size:14px;text-transform:uppercase;letter-spacing:.08em}

                .kkd-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;margin-top:16px}
                .kkd-gallery button{position:relative;aspect-ratio:1;padding:0;border:1px solid var(--line);background:var(--paper);overflow:hidden;cursor:zoom-in}
                .kkd-gallery img{width:100%;height:100%;object-fit:cover;transition:transform .6s var(--swift)}
                .kkd-gallery button:hover img{transform:scale(1.06)}

                .kkd-addrs{display:grid;grid-template-columns:1fr 1fr;gap:0;margin-top:4px}
                .kkd-addr{padding:16px 18px 4px 0}
                .kkd-addr + .kkd-addr{padding-left:18px;border-left:1px solid var(--line)}
                .kkd-addr p{margin:3px 0 0;color:var(--muted);font-size:15px}
                .kkd-addr .kkd-eyebrow{margin:0 0 8px}
                .kkd-addr .kkd-addr-name{color:var(--ink);font-weight:700;font-size:17px}
                .kkd-addr .kkd-addr-fee{margin-top:10px;font-size:13px}
                .kkd-addr-fee b{color:var(--ink)}
                .kkd-self{margin-top:16px;display:grid;gap:12px}
                .kkd-self p{margin:0;color:var(--muted);line-height:1.55}
                .kkd-self b{color:var(--ink)}

                .kkd-sum{background:var(--ink);color:#fff;border:0}
                .kkd-sum .kkd-card-head{border-bottom-color:rgba(255,255,255,.9)}
                .kkd-sum .kkd-card-head span{color:#A9B3A7}
                .kkd-sum-row{display:flex;justify-content:space-between;gap:14px;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.12);font-size:15px}
                .kkd-sum-row span:first-child{color:#C4CCC2}
                .kkd-sum-row.g span{color:#6FD46F !important}
                .kkd-sum-row.a span{color:#F2B544 !important}
                .kkd-total{display:flex;justify-content:space-between;align-items:flex-end;gap:14px;padding-top:16px}
                .kkd-total > span{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#C4CCC2}
                .kkd-total div{text-align:right}
                .kkd-total s{display:block;font-size:14px;color:#A9B3A7}
                .kkd-total strong{display:block;font-family:var(--display);font-weight:400;font-size:52px;line-height:1;font-variant-numeric:tabular-nums}
                .kkd-sum-note{margin:16px 0 0;padding-top:14px;border-top:1px solid rgba(255,255,255,.12);font-size:13px;line-height:1.5;color:#C4CCC2}

                .kkd-dl{margin:0}
                .kkd-dl div{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:11px 0;border-bottom:1px solid var(--line);font-size:15px}
                .kkd-dl div:last-child{border-bottom:0;padding-bottom:0}
                .kkd-dl dt{color:var(--muted)}
                .kkd-dl dd{margin:0;text-align:right;font-weight:600;min-width:0;overflow-wrap:anywhere}
                .kkd-who{padding:14px 0 6px}
                .kkd-who p{margin:0}
                .kkd-who .n{font-family:var(--display);font-size:26px;text-transform:uppercase;line-height:1}
                .kkd-who .m{margin-top:4px;font-size:14px;color:var(--muted);overflow-wrap:anywhere}

                .kkd-help{display:grid;gap:8px;margin-top:14px}
                .kkd-help a{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 16px;border:1.5px solid var(--line);color:var(--ink);text-decoration:none;font-weight:600;transition:border-color .2s}
                .kkd-help a small{display:block;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
                .kkd-help a .ar{transition:transform .3s var(--spring)}
                .kkd-help a:hover{border-color:var(--ink)}
                .kkd-help a:hover .ar{transform:translateX(4px);color:var(--green)}

                .kkd-skel{background:linear-gradient(90deg,var(--line) 0%,#EEF2EC 50%,var(--line) 100%);background-size:200% 100%;animation:kkdShim 1.3s linear infinite}
                @keyframes kkdShim{to{background-position:-200% 0}}
                .kkd-error{margin-top:28px;padding:56px 24px;border:2px dashed var(--line);text-align:center}
                .kkd-error h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:44px;line-height:.95}
                .kkd-error p{margin:12px auto 22px;max-width:42ch;color:var(--muted)}
                .kkd-error div{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}

                .kkd-scrim{position:fixed;inset:0;z-index:70;background:rgba(10,11,10,.5);display:flex;align-items:center;justify-content:center;padding:16px}
                .kkd-scrim.dark{background:rgba(10,11,10,.92);cursor:zoom-out}
                .kkd-dialog{width:100%;max-width:440px;background:var(--paper);border:2px solid var(--ink);font-family:"League Spartan",system-ui,sans-serif;color:var(--ink)}
                .kkd-dialog-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:20px 20px 14px;border-bottom:2px solid var(--ink)}
                .kkd-dialog-head h2{margin:6px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:32px;line-height:.95}
                .kkd-dialog-p{margin:0;padding:18px 20px 0;color:var(--muted);line-height:1.5}
                .kkd-dialog-row{display:flex;gap:10px;padding:20px}
                .kkd-dialog-row .kkd-btn{flex:1}
                .kkd-x{flex:none;width:42px;height:42px;display:grid;place-items:center;border:2px solid var(--ink);background:none;color:var(--ink);cursor:pointer;transition:background .2s,color .2s,transform .3s var(--spring)}
                .kkd-x:hover:not(:disabled){background:var(--ink);color:#fff;transform:rotate(90deg)}
                .kkd-x.light{position:absolute;top:16px;right:16px;border-color:#fff;color:#fff}
                .kkd-x.light:hover{background:#fff;color:var(--ink)}
                .kkd-full{max-width:min(1000px,100%);max-height:86vh;object-fit:contain;cursor:default}
                .kkd-spin{width:16px;height:16px;border-radius:50%;border:2.5px solid rgba(255,255,255,.35);border-top-color:#fff;animation:kkdSpin .8s linear infinite}
                @keyframes kkdSpin{to{transform:rotate(360deg)}}

                .kkd .kk-pp{border-radius:0;box-shadow:none;border:1px solid var(--line);padding:22px;margin:0}
                .kkd .kk-pp h2{font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px;line-height:1}
                .kkd .kk-pp-head{padding-bottom:14px;border-bottom:2px solid var(--ink);margin-bottom:14px}
                .kkd .kk-pp-bar{height:6px;border-radius:0}
                .kkd .kk-pp-bar span{border-radius:0}
                .kkd .kk-pp-thumb{border-radius:0}

                @media (max-width:980px){
                  .kkd-grid{grid-template-columns:1fr}
                  .kkd-side{position:static}
                }
                @media (max-width:640px){
                  .kkd-top{padding-bottom:20px}
                  .kkd-top .kkd-btn{width:100%}
                  .kkd-card,.kkd .kk-pp{padding:18px 16px}
                  .kkd-card-head h2,.kkd .kk-pp h2{font-size:26px}
                  .kkd-item{grid-template-columns:52px 1fr auto;gap:12px}
                  .kkd-item-pic{width:52px;height:52px}
                  .kkd-addrs{grid-template-columns:1fr}
                  .kkd-addr{padding-right:0}
                  .kkd-addr + .kkd-addr{padding-left:0;border-left:0;border-top:1px solid var(--line);margin-top:12px}
                  .kkd-alert .kkd-btn{width:100%}
                  .kkd-total strong{font-size:44px}
                }
                @media (prefers-reduced-motion:reduce){.kkd-skel{animation:none}}
            `}),e.jsx(xe,{isOpen:w,onClose:()=>!n&&y(!1),onConfirm:q,orderRef:f,isDeleting:n}),e.jsx(ue,{isOpen:!!g,onClose:()=>N(null),imageUrl:g==null?void 0:g.url,imageAlt:g==null?void 0:g.alt}),e.jsxs("div",{className:"kkd-wrap",children:[e.jsxs($,{to:"/orders",className:"kkd-back",children:[e.jsx("span",{"aria-hidden":"true",children:"←"})," All orders"]}),e.jsxs("header",{className:"kkd-top",children:[e.jsxs("div",{children:[e.jsxs("h1",{children:["#",f]}),a&&e.jsxs("div",{className:"kkd-meta",children:[e.jsx("span",{className:`kk-st ${T.tone}`,children:T.label}),e.jsxs("span",{children:["Placed ",L(a.created_at)]}),a.is_self_handled&&e.jsx("span",{className:"kkd-tag",children:"Drop-off & collect"}),(r==null?void 0:r.has_voucher)&&e.jsx("span",{className:"kkd-tag g",children:"Voucher"}),(r==null?void 0:r.has_free_item)&&e.jsx("span",{className:"kkd-tag a",children:"Free signup service"}),A>0&&e.jsx("span",{className:"kkd-tag g",children:"Sign-up credit"})]})]}),a&&X()&&e.jsx("button",{type:"button",className:"kkd-btn ghost-red",onClick:()=>y(!0),disabled:n,children:n?"Cancelling…":"Cancel order"})]}),a&&!D&&e.jsx(ge,{order:a,onRetryPayment:z}),D&&e.jsxs(j.div,{className:"kkd-alert bad",initial:{opacity:0,y:-12},animate:{opacity:1,y:0},transition:{duration:.5,ease:S},children:[e.jsxs("div",{children:[e.jsxs("p",{className:"kkd-eyebrow",children:["Cancelled",a.cancelled_at?` · ${L(a.cancelled_at)}`:""]}),e.jsx("h2",{children:"This order was cancelled"}),e.jsx("p",{children:"If that's a mistake, get in touch and we'll sort it out."})]}),e.jsxs("a",{className:"kkd-btn",href:"https://wa.me/233536278834",target:"_blank",rel:"noreferrer",children:["Contact us ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})]}),d&&e.jsxs("div",{className:"kkd-grid","aria-busy":"true","aria-label":"Loading order",children:[e.jsxs("div",{className:"kkd-main",children:[e.jsx("div",{className:"kkd-skel",style:{height:190}}),e.jsx("div",{className:"kkd-skel",style:{height:260}})]}),e.jsx("div",{className:"kkd-side",children:e.jsx("div",{className:"kkd-skel",style:{height:320}})})]}),i&&!d&&e.jsxs("div",{className:"kkd-error",role:"alert",children:[e.jsx("h2",{children:i.startsWith("Order not found")?"Order not found":"Couldn't load this order"}),e.jsx("p",{children:i.startsWith("Order not found")?"We couldn't find that order on your account. Check the number, or see all your orders.":i}),e.jsxs("div",{children:[e.jsx("button",{type:"button",className:"kkd-btn",onClick:()=>window.location.reload(),children:"Try again"}),e.jsxs($,{to:"/orders",className:"kkd-btn go",children:["All orders ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})]})]}),a&&!d&&e.jsxs(j.div,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:.5,ease:S},children:[!D&&e.jsx("div",{style:{marginTop:24},children:e.jsx(he,{status:a.status,createdAt:a.created_at,updatedAt:a.updated_at,selfHandled:a.is_self_handled})}),e.jsxs("div",{className:"kkd-grid",children:[e.jsxs("div",{className:"kkd-main",children:[C.length>0&&e.jsxs("section",{className:"kkd-card","aria-labelledby":"kkd-items-h",children:[e.jsxs("div",{className:"kkd-card-head",children:[e.jsx("h2",{id:"kkd-items-h",children:"Your Kleans"}),e.jsxs("span",{children:[R," ",R===1?"pair":"pairs"]})]}),e.jsx("ul",{className:"kkd-items",children:C.map((t,h)=>e.jsx(fe,{item:t,onImageClick:(p,k)=>N({url:p,alt:k})},h))})]}),e.jsx(me,{reference:a.reference_code}),e.jsx(oe,{order:a}),I.length>1&&e.jsxs("section",{className:"kkd-card","aria-labelledby":"kkd-photos-h",children:[e.jsxs("div",{className:"kkd-card-head",children:[e.jsx("h2",{id:"kkd-photos-h",children:"Your photos"}),e.jsx("span",{children:I.length})]}),e.jsx("div",{className:"kkd-gallery",children:I.map((t,h)=>{var p;return e.jsx("button",{type:"button","aria-label":`Open photo for ${(p=t.service)==null?void 0:p.name}`,onClick:()=>{var k;return N({url:t.image_url||t.photo,alt:(k=t.service)==null?void 0:k.name})},children:e.jsx("img",{src:t.image_url||t.photo,alt:"",loading:"lazy"})},h)})})]}),a.is_self_handled?e.jsxs("section",{className:"kkd-card","aria-labelledby":"kkd-where-h",children:[e.jsx("div",{className:"kkd-card-head",children:e.jsx("h2",{id:"kkd-where-h",children:"Drop-off & collect"})}),e.jsxs("div",{className:"kkd-self",children:[e.jsxs("p",{children:[e.jsx("b",{children:"You bring your sneakers to the studio and collect them when they're ready."})," No pickup or delivery fees."]}),!D&&e.jsx("p",{children:"Once payment is confirmed, drop them off any time we're open. We'll message you when they're ready to collect."}),e.jsxs("p",{children:["Studio: 29 Golf Hills St, Accra · ",e.jsx("a",{href:"tel:+233536278834",style:{color:"inherit"},children:"+233 53 627 8834"})]})]})]}):(a.delivery_address||a.pickup_address)&&e.jsxs("section",{className:"kkd-card","aria-labelledby":"kkd-where-h",children:[e.jsx("div",{className:"kkd-card-head",children:e.jsx("h2",{id:"kkd-where-h",children:"Pickup & delivery"})}),e.jsxs("div",{className:"kkd-addrs",children:[a.pickup_address&&e.jsx(Y,{label:"We collect from",address:a.pickup_address,cost:a.pickup_cost}),a.delivery_address&&e.jsx(Y,{label:"We deliver to",address:a.delivery_address,cost:a.delivery_cost})]})]})]}),e.jsxs("aside",{className:"kkd-side",children:[e.jsxs("section",{className:"kkd-card kkd-sum","aria-labelledby":"kkd-sum-h",children:[e.jsxs("div",{className:"kkd-card-head",children:[e.jsx("h2",{id:"kkd-sum-h",children:"Summary"}),e.jsxs("span",{children:[C.length," ",C.length===1?"item":"items"]})]}),e.jsx(v,{k:"Subtotal",v:m(O?r.items_value:a.subtotal||a.total)}),(r==null?void 0:r.has_voucher)&&e.jsx(v,{tone:"g",k:`Voucher${(W=r.voucher_codes)!=null&&W.length?` (${r.voucher_codes.join(", ")})`:""}`,v:`−${m(r.voucher_total)}`}),A>0&&e.jsx(v,{tone:"g",k:"Sign-up credit",v:`−${m(A)}`}),(r==null?void 0:r.has_free_item)&&e.jsx(v,{tone:"a",k:"Free signup service",v:parseFloat(r.free_total)>0?`−${m(r.free_total)}`:"Free"}),(G=a.discounts_applied)==null?void 0:G.map((t,h)=>{const p=t.discount_type==="redeemed_points"?a.redeemed_discount_percentage||0:t.percentage||0,k=t.discount_type.replace("_"," ");return e.jsx(v,{tone:"g",k:`${k.charAt(0).toUpperCase()}${k.slice(1)} discount (${p}%)`,v:`−${m(a.subtotal*p/100)}`},h)}),a.is_self_handled?e.jsx(v,{k:"Pickup & delivery",v:"None (drop-off)"}):e.jsxs(e.Fragment,{children:[e.jsx(v,{k:"Pickup",v:a.pickup_cost?m(a.pickup_cost):"—"}),e.jsx(v,{k:"Delivery",v:a.delivery_cost?m(a.delivery_cost):"—"})]}),e.jsxs("div",{className:"kkd-total",children:[e.jsx("span",{children:"Total"}),e.jsxs("div",{children:[(((M=a.discounts_applied)==null?void 0:M.length)>0||O)&&B>U&&e.jsx("s",{children:m(B)}),e.jsx("strong",{children:m(U)})]})]}),(r==null?void 0:r.payment_note)&&e.jsx("p",{className:"kkd-sum-note",children:r.payment_note})]}),e.jsxs("section",{className:"kkd-card","aria-labelledby":"kkd-det-h",children:[e.jsx("div",{className:"kkd-card-head",children:e.jsx("h2",{id:"kkd-det-h",children:"Details"})}),e.jsxs("div",{className:"kkd-who",children:[e.jsx("p",{className:"n",children:[a.first_name,a.last_name].filter(Boolean).join(" ")||"Customer"}),a.email&&e.jsx("p",{className:"m",children:a.email}),a.phone_number&&e.jsx("p",{className:"m",children:a.phone_number})]}),e.jsxs("dl",{className:"kkd-dl",children:[e.jsxs("div",{children:[e.jsx("dt",{children:"Payment"}),e.jsx("dd",{children:e.jsx("span",{className:`kk-st ${ee}`,children:Z})})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"Method"}),e.jsx("dd",{style:{textTransform:"capitalize"},children:(a.payment_method||"N/A").replace(/_/g," ")})]}),e.jsxs("div",{children:[e.jsx("dt",{children:"Placed"}),e.jsx("dd",{children:L(a.created_at)})]})]})]}),e.jsxs("section",{className:"kkd-card","aria-labelledby":"kkd-help-h",children:[e.jsx("div",{className:"kkd-card-head",children:e.jsx("h2",{id:"kkd-help-h",children:"Need help?"})}),e.jsxs("div",{className:"kkd-help",children:[e.jsxs("a",{href:"https://wa.me/233536278834",target:"_blank",rel:"noreferrer",children:[e.jsxs("span",{children:[e.jsx("small",{children:"WhatsApp"}),"+233 53 627 8834"]}),e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]}),e.jsxs("a",{href:"mailto:support@kleankickx.com",children:[e.jsxs("span",{children:[e.jsx("small",{children:"Email"}),"support@kleankickx.com"]}),e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})]})]})]})]})]})]}),e.jsx(ne,{})]})};export{we as default};
