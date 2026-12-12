import{y as s,a as N,Q as A,u as r,w as z,L as u,h as _,j as E}from"./index-BAyhY3JD.js";const S=[.77,0,.18,1],b=(a="")=>/priority|express|rush/i.test(a),n=a=>{var p;return(p=a==null?void 0:a.service_type)==null?void 0:p.startsWith("PACKAGE_")},C=[["Book","Add your Klean to the cart and pick pickup or drop-off at checkout. Pay by Mobile Money or card."],["Pickup","Our courier calls on the day and collects your pair from your door."],["Klean","Cleaned by hand: the right brush, product and drying for each material."],["Back to you","Delivered clean, usually within 72 hours. Priority comes back the next day."]],F=["Canvas","Leather","Suede & nubuck","Mesh & knit","High-tops","Limited editions"],K=()=>{const[a,p]=s.useState([]),[d,c]=s.useState(!0),[k,m]=s.useState(null),{user:o,isAuthenticated:y}=s.useContext(N),{quickAdd:v,addingId:x}=A(),h=async()=>{c(!0),m(null);try{const{data:e}=await E.get("/api/services/public/"),t=(Array.isArray(e)?e:[]).filter(i=>!i.is_free_signup_service).sort((i,l)=>i.is_free_signup_service!==l.is_free_signup_service?i.is_free_signup_service?-1:1:n(i)!==n(l)?n(i)?1:-1:Number(i.price)-Number(l.price));p(t)}catch(e){console.error("Error fetching services:",e),m("We couldn't load prices.")}finally{c(!1)}};s.useEffect(()=>{h()},[]);const j=y&&(o==null?void 0:o.free_signup_service_used),w=a.filter(e=>!n(e)),g=a.filter(n),f=({s:e})=>{const t=e.is_free_signup_service&&!j,i=Number(e.included_quantity)||1;return r.jsxs("li",{className:"kkpr-row",children:[r.jsxs("div",{className:"kkpr-name",children:[r.jsx("b",{children:e.name}),e.description&&r.jsx("span",{children:e.description})]}),r.jsx("span",{className:`kkpr-time ${b(e.name)?"fast":""}`,children:b(e.name)?"Next day":"72 hours"}),r.jsx("div",{className:"kkpr-price",children:t?r.jsxs(r.Fragment,{children:[r.jsx("strong",{children:"Free"}),r.jsx("small",{children:"first Klean"})]}):r.jsxs(r.Fragment,{children:[r.jsxs("strong",{children:["₵",Number(e.price).toLocaleString("en-GH")]}),r.jsx("small",{children:n(e)?`${i} pairs · ₵${(Number(e.price)/i).toFixed(0)} each`:"per pair"})]})}),r.jsx("button",{type:"button",className:"kkpr-add",onClick:()=>v(e),disabled:x===e.id,"aria-label":`Add ${e.name} to cart`,children:x===e.id?"Adding…":r.jsxs(r.Fragment,{children:["Add ",r.jsx("span",{className:"ar","aria-hidden":"true",children:"+"})]})})]})};return r.jsxs("div",{className:"kkpr",children:[r.jsx("style",{children:`
        .kkpr{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;--tint:#E9F4E7;
          --display:"Anton","Arial Narrow",Impact,sans-serif;--spring:cubic-bezier(.2,1.25,.3,1);
          background:var(--paper);color:var(--ink);font-family:"League Spartan",system-ui,sans-serif;min-height:100vh}
        .kkpr-wrap{max-width:1200px;margin:0 auto;padding:0 20px 72px}
        .kkpr-eyebrow{margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--green)}
        .kkpr-hero{padding:48px 0 26px;border-bottom:2px solid var(--ink)}
        .kkpr-hero h1{margin:8px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(56px,9vw,120px);line-height:.88}
        .kkpr-hero p.sub{margin:14px 0 0;max-width:50ch;color:var(--muted);font-size:18px;line-height:1.5}
        .kkpr-sec{margin-top:40px}
        .kkpr-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding-bottom:12px;border-bottom:2px solid var(--ink)}
        .kkpr-head h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(30px,4vw,44px);line-height:1}
        .kkpr-head span{font-size:13px;color:var(--muted)}
        .kkpr-list{list-style:none;margin:0;padding:0}
        .kkpr-row{display:grid;grid-template-columns:minmax(0,1fr) 110px 190px 96px;align-items:center;gap:18px;padding:18px 0;border-bottom:1px solid var(--line)}
        .kkpr-name b{display:block;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:26px;line-height:1}
        .kkpr-name span{display:block;margin-top:6px;color:var(--muted);font-size:14.5px;line-height:1.45;max-width:60ch;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
        .kkpr-time{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
        .kkpr-time::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--green)}
        .kkpr-time.fast::before{background:#E08A00}
        .kkpr-price{text-align:right}
        .kkpr-price strong{display:block;font-family:var(--display);font-weight:400;font-size:38px;line-height:1;font-variant-numeric:tabular-nums}
        .kkpr-price small{display:block;margin-top:4px;font-size:12.5px;color:var(--muted)}
        .kkpr-add{height:44px;border:2px solid var(--ink);border-radius:2px;background:transparent;color:var(--ink);font:inherit;font-size:14px;font-weight:700;cursor:pointer;
          transition:background .2s,color .2s,border-color .2s}
        .kkpr-add .ar{display:inline-block;margin-left:4px;transition:transform .3s var(--spring)}
        .kkpr-add:hover:not(:disabled){background:var(--green);border-color:var(--green);color:#fff}
        .kkpr-add:hover:not(:disabled) .ar{transform:rotate(90deg)}
        .kkpr-add:disabled{opacity:.5;cursor:default}
        .kkpr :focus-visible{outline:2px solid var(--green);outline-offset:3px}
        .kkpr-skel{height:86px;border-bottom:1px solid var(--line);background:linear-gradient(90deg,transparent 0%,rgba(217,223,215,.6) 50%,transparent 100%);background-size:200% 100%;animation:kkprShim 1.3s linear infinite}
        @keyframes kkprShim{to{background-position:-200% 0}}
        .kkpr-err{margin-top:20px;padding:12px 14px;border-left:3px solid #B42318;background:#FDECEA;color:#7A1A12}
        .kkpr-err button{margin-left:8px;border:0;background:none;font:inherit;font-weight:700;text-decoration:underline;cursor:pointer;color:inherit}
        .kkpr-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr)}
        .kkpr-steps li{padding:20px 20px 0 0}
        .kkpr-steps li + li{padding-left:20px;border-left:1px solid var(--line)}
        .kkpr-steps .n{font-family:var(--display);font-size:48px;line-height:1;color:var(--green)}
        .kkpr-steps h3{margin:8px 0 6px;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:26px}
        .kkpr-steps p{margin:0;color:var(--muted);line-height:1.5;font-size:15px}
        .kkpr-mat{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px;align-items:center;margin-top:20px;padding:28px;background:var(--ink);color:#fff}
        .kkpr-mat h2{margin:6px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(34px,4.6vw,56px);line-height:.92}
        .kkpr-mat p{margin:12px 0 0;color:#C4CCC2;line-height:1.55}
        .kkpr-mat .kkpr-eyebrow{color:#6FD46F}
        .kkpr-mat ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}
        .kkpr-mat li{padding:14px;border:1px solid rgba(255,255,255,.18);font-weight:700;font-size:15px}
        .kkpr-cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
        .kkpr-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 22px;border:2px solid var(--ink);border-radius:2px;background:transparent;color:var(--ink);
          font:inherit;font-size:15px;font-weight:700;text-decoration:none;transition:background .2s,color .2s,border-color .2s}
        .kkpr-btn .ar{transition:transform .3s var(--spring)}
        .kkpr-btn:hover{background:var(--ink);color:#fff}
        .kkpr-btn:hover .ar{transform:translateX(5px)}
        .kkpr-btn.go{background:var(--green);border-color:var(--green);color:#fff}
        .kkpr-btn.go:hover{background:var(--ink);border-color:var(--ink)}
        @media (max-width:900px){
          .kkpr-row{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"n p" "t a";row-gap:10px}
          .kkpr-name{grid-area:n}.kkpr-price{grid-area:p}.kkpr-time{grid-area:t}.kkpr-add{grid-area:a;padding:0 18px}
          .kkpr-steps{grid-template-columns:1fr 1fr;row-gap:24px}
          .kkpr-steps li:nth-child(3){padding-left:0;border-left:0}
          .kkpr-mat{grid-template-columns:1fr}
        }
        @media (max-width:560px){
          .kkpr-wrap{padding:0 16px 56px}
          .kkpr-hero{padding:32px 0 20px}
          .kkpr-hero p.sub{font-size:16px}
          .kkpr-name b{font-size:22px}
          .kkpr-price strong{font-size:30px}
          .kkpr-steps{grid-template-columns:1fr}
          .kkpr-steps li,.kkpr-steps li + li{padding:16px 0 0;border-left:0;border-top:1px solid var(--line)}
          .kkpr-mat{padding:20px}
          .kkpr-cta .kkpr-btn{flex:1 1 100%}
        }
        @media (prefers-reduced-motion:reduce){.kkpr-skel{animation:none}}
      `}),r.jsxs("div",{className:"kkpr-wrap",children:[r.jsxs("header",{className:"kkpr-hero",children:[r.jsx("h1",{children:"Price list"}),r.jsx("p",{className:"sub",children:"Every Klean is priced per pair, in cedis. Pickup and delivery are quoted at checkout from your address, or free if you drop off at the studio."})]}),k&&r.jsxs("p",{className:"kkpr-err",role:"alert",children:[k,r.jsx("button",{type:"button",onClick:h,children:"Try again"})]}),r.jsxs("section",{className:"kkpr-sec","aria-labelledby":"kkpr-single",children:[r.jsxs("div",{className:"kkpr-head",children:[r.jsx("h2",{id:"kkpr-single",children:"Single Kleans"}),r.jsx("span",{children:"Per pair"})]}),r.jsx("ul",{className:"kkpr-list",children:d?[0,1,2,3].map(e=>r.jsx("li",{className:"kkpr-skel","aria-hidden":"true"},e)):w.map(e=>r.jsx(f,{s:e},e.id))})]}),!d&&g.length>0&&r.jsxs("section",{className:"kkpr-sec","aria-labelledby":"kkpr-bundles",children:[r.jsxs("div",{className:"kkpr-head",children:[r.jsx("h2",{id:"kkpr-bundles",children:"Bundles"}),r.jsx("span",{children:"More pairs, lower price each"})]}),r.jsx("ul",{className:"kkpr-list",children:g.map(e=>r.jsx(f,{s:e},e.id))})]}),r.jsxs("section",{className:"kkpr-sec","aria-labelledby":"kkpr-how",children:[r.jsx("div",{className:"kkpr-head",children:r.jsx("h2",{id:"kkpr-how",children:"How a booking works"})}),r.jsx(z.ol,{className:"kkpr-steps",initial:{opacity:0,y:14},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.5,ease:S},children:C.map(([e,t],i)=>r.jsxs("li",{children:[r.jsx("span",{className:"n",children:String(i+1).padStart(2,"0")}),r.jsx("h3",{children:e}),r.jsx("p",{children:t})]},e))})]}),r.jsxs("section",{className:"kkpr-mat","aria-labelledby":"kkpr-mat-h",children:[r.jsxs("div",{children:[r.jsx("p",{className:"kkpr-eyebrow",children:"What we clean"}),r.jsx("h2",{id:"kkpr-mat-h",children:"Every type of sneaker"}),r.jsx("p",{children:"Everyday pairs and limited editions alike. Every pair is cleaned by hand and checked before it goes back to you."})]}),r.jsx("ul",{children:F.map(e=>r.jsx("li",{children:e},e))})]}),r.jsxs("div",{className:"kkpr-cta",children:[r.jsxs(u,{to:"/services",className:"kkpr-btn go",children:["Book a Klean ",r.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]}),r.jsx(u,{to:"/vouchers",className:"kkpr-btn",children:"Gift a Klean"}),r.jsx("a",{className:"kkpr-btn",href:"https://wa.me/233536278834",target:"_blank",rel:"noreferrer",children:"Ask on WhatsApp"})]})]}),r.jsx(_,{})]})};export{K as default};
