import{y as l,R as F,T as N,u as e,L as S,w as y}from"./index-Cadq5Ug_.js";import{F as B,a as R}from"./EyeIcon-Beyux-h2.js";function G(a={}){const{nonce:n,onScriptLoadSuccess:t,onScriptLoadError:p}=a,[r,o]=l.useState(!1),s=l.useRef(t);s.current=t;const d=l.useRef(p);return d.current=p,l.useEffect(()=>{const i=document.createElement("script");return i.src="https://accounts.google.com/gsi/client",i.async=!0,i.defer=!0,i.nonce=n,i.onload=()=>{var c;o(!0),(c=s.current)===null||c===void 0||c.call(s)},i.onerror=()=>{var c;o(!1),(c=d.current)===null||c===void 0||c.call(d)},document.body.appendChild(i),()=>{document.body.removeChild(i)}},[n]),r}const w=l.createContext(null);function _({clientId:a,nonce:n,onScriptLoadSuccess:t,onScriptLoadError:p,children:r}){const o=G({nonce:n,onScriptLoadSuccess:t,onScriptLoadError:p}),s=l.useMemo(()=>({clientId:a,scriptLoadedSuccessfully:o}),[a,o]);return F.createElement(w.Provider,{value:s},r)}function L(){const a=l.useContext(w);if(!a)throw new Error("Google OAuth components must be used within GoogleOAuthProvider");return a}function D({flow:a="implicit",scope:n="",onSuccess:t,onError:p,onNonOAuthError:r,overrideScope:o,state:s,...d}){const{clientId:i,scriptLoadedSuccessfully:c}=L(),g=l.useRef(),f=l.useRef(t);f.current=t;const m=l.useRef(p);m.current=p;const b=l.useRef(r);b.current=r,l.useEffect(()=>{var k,u;if(!c)return;const z=a==="implicit"?"initTokenClient":"initCodeClient",C=(u=(k=window==null?void 0:window.google)===null||k===void 0?void 0:k.accounts)===null||u===void 0?void 0:u.oauth2[z]({client_id:i,scope:o?n:`openid profile email ${n}`,callback:x=>{var h,v;if(x.error)return(h=m.current)===null||h===void 0?void 0:h.call(m,x);(v=f.current)===null||v===void 0||v.call(f,x)},error_callback:x=>{var h;(h=b.current)===null||h===void 0||h.call(b,x)},state:s,...d});g.current=C},[i,c,a,n,s]);const j=l.useCallback(k=>{var u;return(u=g.current)===null||u===void 0?void 0:u.requestAccessToken(k)},[]),A=l.useCallback(()=>{var k;return(k=g.current)===null||k===void 0?void 0:k.requestCode()},[]);return a==="implicit"?j:A}const E=[.77,0,.18,1],M=()=>e.jsx("style",{children:`
    @import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400&display=swap');
    .kka{--ink:#0A0B0A;--paper:#F7F9F6;--card:#fff;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;--green-hi:#4CB84C;--red:#B42318;
      --display:"Anton","Arial Narrow",Impact,sans-serif;--body:"League Spartan",system-ui,sans-serif;--spring:cubic-bezier(.2,1.25,.3,1);
      min-height:100vh;display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);background:var(--paper);color:var(--ink);font-family:var(--body)}
    .kka-brand{position:relative;overflow:hidden;background:#0B0D0B;color:#F2F5F0;display:flex;flex-direction:column;justify-content:space-between;padding:36px 44px}
    .kka-brand-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:58% 38%;opacity:.6}
    .kka-brand::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,13,11,.5) 0%,rgba(11,13,11,.05) 22%,rgba(11,13,11,.15) 48%,rgba(11,13,11,.94) 74%,rgba(11,13,11,.98) 100%)}
    .kka-brand-copy{margin-top:auto;margin-bottom:22px}
    .kka-brand > :not(.kka-brand-img){position:relative;z-index:1}
    .kka-logo{display:block;line-height:0;align-self:flex-start}
    .kka-logo img{width:150px;height:auto;display:block}
    .kka-brand h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(48px,5.2vw,80px);line-height:.9;max-width:11ch}
    .kka-perks{list-style:none;margin:26px 0 0;padding:0;display:grid;gap:12px}
    .kka-perks li{display:flex;align-items:center;gap:12px;font-size:17px;color:#DDE3DB}
    .kka-perks li span{flex:none;width:22px;height:22px;display:grid;place-items:center;background:var(--green);color:#fff}
    .kka-brand small{font-size:13px;color:#A3AEA1;letter-spacing:.04em}
    .kka-main{display:flex;align-items:center;justify-content:center;padding:48px 24px}
    .kka-form{width:100%;max-width:440px}
    .kka-eyebrow{margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--green)}
    .kka-title{margin:6px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:56px;line-height:.9}
    .kka-sub{margin:12px 0 26px;color:var(--muted);font-size:16px;line-height:1.5}
    .kka-note{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;margin:0 0 18px;font-size:14px;line-height:1.45;border-left:3px solid var(--green);background:#E6F0E4;color:#164D16}
    .kka-note.warn{border-color:#B7791F;background:#FDF5E6;color:#6B4A12}
    .kka-note.err{border-color:var(--red);background:#FDECEA;color:#7A1A12}
    .kka-note a,.kka-note button{color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:3px;background:none;border:0;padding:0;font:inherit;cursor:pointer}
    .kka-grid2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
    .kka-field{display:flex;flex-direction:column;gap:7px;margin-bottom:16px}
    .kka-field label{display:flex;justify-content:space-between;align-items:baseline;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--ink)}
    .kka-field label i{font-style:normal;font-weight:500;letter-spacing:.04em;text-transform:none;color:var(--muted)}
    .kka-input{position:relative}
    .kka-input input{width:100%;height:52px;padding:0 14px;border:1.5px solid var(--line);border-radius:2px;background:var(--card);color:var(--ink);
      font:inherit;font-size:16px;outline:none;transition:border-color .2s,box-shadow .2s}
    .kka-input input::placeholder{color:#9AA39A}
    .kka-input input:focus{border-color:var(--ink);box-shadow:0 3px 0 0 var(--green)}
    .kka-input input:disabled{background:#F0F3EF;color:var(--muted)}
    .kka-input input[aria-invalid="true"]{border-color:var(--red)}
    .kka-input .eye{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:40px;height:40px;display:grid;place-items:center;border:0;background:none;color:var(--muted);cursor:pointer}
    .kka-input .eye:hover{color:var(--ink)}
    .kka-input .eye svg{width:22px;height:22px}
    .kka-field.pw input{padding-right:52px}
    .kka-hint{margin:0;font-size:13px;color:var(--muted);display:flex;align-items:center;gap:8px}
    .kka-hint.ok{color:var(--green)}
    .kka-hint .dot{width:15px;height:15px;border-radius:50%;display:grid;place-items:center;border:1.5px solid currentColor;font-size:9px;line-height:1;transition:background .2s}
    .kka-hint.ok .dot{background:var(--green);border-color:var(--green);color:#fff}
    .kka-link{border:0;background:none;padding:0;font:inherit;font-size:14px;font-weight:600;color:var(--ink);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
    .kka-link:hover{color:var(--green)}
    .kka-btn{width:100%;display:inline-flex;align-items:center;justify-content:center;gap:10px;height:54px;border:2px solid var(--green);border-radius:2px;
      background:var(--green);color:#fff;font:inherit;font-size:16px;font-weight:700;cursor:pointer;transition:background .2s,border-color .2s,transform .25s var(--spring)}
    .kka-btn .ar{transition:transform .3s var(--spring)}
    .kka-btn:hover:not(:disabled){background:var(--ink);border-color:var(--ink)}
    .kka-btn:hover:not(:disabled) .ar{transform:translateX(5px)}
    .kka-btn:active:not(:disabled){transform:scale(.98)}
    .kka-btn:disabled{opacity:.6;cursor:default}
    .kka-btn:focus-visible,.kka-link:focus-visible{outline:2px solid var(--green);outline-offset:3px}
    .kka-spin{width:18px;height:18px;border-radius:50%;border:2.5px solid rgba(255,255,255,.35);border-top-color:#fff;animation:kkaSpin .8s linear infinite}
    @keyframes kkaSpin{to{transform:rotate(360deg)}}
    .kka-or{display:flex;align-items:center;gap:14px;margin:24px 0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
    .kka-or::before,.kka-or::after{content:"";flex:1;height:1px;background:var(--line)}
    .kka-google{display:flex;justify-content:center;min-height:44px;max-width:100%;overflow:hidden}
    .kka-gbtn{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;height:54px;padding:0 18px;border:2px solid var(--ink);border-radius:2px;
      background:#fff;color:var(--ink);font:inherit;font-size:16px;font-weight:700;cursor:pointer;transition:background .2s,box-shadow .25s,transform .25s var(--spring)}
    .kka-gbtn svg{flex:none}
    .kka-gbtn:hover:not(:disabled){background:var(--paper);box-shadow:0 4px 0 0 var(--ink)}
    .kka-gbtn:active:not(:disabled){transform:translateY(2px);box-shadow:0 2px 0 0 var(--ink)}
    .kka-gbtn:disabled{cursor:default;opacity:.7}
    .kka-gbtn:focus-visible{outline:2px solid var(--green);outline-offset:3px}
    .kka-spin.dark{border-color:rgba(10,11,10,.18);border-top-color:var(--ink)}
    .kka-main,.kka-form{min-width:0}
    .kka-switch{margin:24px 0 0;padding-top:20px;border-top:2px solid var(--ink);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;font-size:15px}
    .kka-switch a{font-weight:700;color:var(--ink);text-decoration:none;display:inline-flex;align-items:center;gap:6px}
    .kka-switch a:hover{color:var(--green)}
    .kka-legal{margin:16px 0 0;font-size:12.5px;color:var(--muted);line-height:1.5}
    .kka-legal a{color:inherit;text-decoration:underline;text-underline-offset:2px}
    @media (max-width:900px){
      .kka{grid-template-columns:1fr}
      .kka-brand{min-height:240px;padding:66px 20px 22px;justify-content:flex-end;gap:14px}
      .kka-brand-copy{margin:0}
      .kka-brand-img{object-position:50% 42%}
      .kka-brand .kka-logo{position:absolute;top:20px;left:20px}
      .kka-brand h2{font-size:48px}
      .kka-perks,.kka-brand small{display:none}
      .kka-main{padding:28px 20px 48px;align-items:flex-start}
      .kka-title{font-size:46px}
    }
    /* Care is respect: the photo fills the top of the panel and fades to black; the
       logo, headline and caption are real text, so it fits any screen without cropping words. */
    .kka-brand.kka-poster{position:sticky;top:0;height:100vh;align-self:start;display:block;padding:0;background:#000}
    .kka-poster .kka-brand-img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:84% 100%;opacity:1;
      filter:brightness(1.22) contrast(1.05)}
    /* Light shade behind the logo, and a short fade where the photo meets the black strip */
    .kka-poster::after{content:"";position:absolute;inset:0;pointer-events:none;
      background:linear-gradient(180deg,rgba(0,0,0,.28) 0%,rgba(0,0,0,0) 13%),linear-gradient(0deg,rgba(0,0,0,.5) 0%,rgba(0,0,0,.28) 24%,rgba(0,0,0,0) 46%)}
    .kka-brand.kka-poster > .kka-poster-logo{position:absolute;top:32px;left:40px;z-index:2;line-height:0}
    .kka-poster-logo img{width:140px;height:auto;display:block}
    .kka-brand.kka-poster > .kka-poster-copy{position:absolute;left:40px;right:40px;bottom:clamp(20px,3.4vh,32px);z-index:2}
    .kka-brand .kka-poster-h{margin:0;max-width:none;font-family:"Bodoni Moda","Bodoni 72",Didot,"Times New Roman",serif;font-weight:400;text-transform:uppercase;color:#fff;
      font-size:clamp(30px,min(3.7vw,6vh),58px);line-height:1.06;letter-spacing:.06em}
    .kka-poster-h span{display:block}
    .kka-poster-cap{margin-top:clamp(10px,1.8vh,18px);padding-top:10px;border-top:1px solid rgba(255,255,255,.2);max-width:46ch}
    .kka-poster-cap p{margin:3px 0 0;font-size:12.5px;line-height:1.45;color:#A9B3A7}
    .kka-poster-cap p.n{margin:0;font-family:"Bodoni Moda","Bodoni 72",Didot,"Times New Roman",serif;font-size:15px;letter-spacing:.02em;color:#fff}
    @media (max-width:900px){
      .kka-brand.kka-poster{position:relative;height:300px;min-height:0}
      .kka-poster .kka-brand-img{height:100%;object-position:80% 52%}
      .kka-poster::after{background:linear-gradient(180deg,rgba(0,0,0,.3) 0%,rgba(0,0,0,0) 26%,rgba(0,0,0,0) 62%,rgba(0,0,0,.7) 100%)}
      .kka-brand.kka-poster > .kka-poster-logo{top:18px;left:20px}
      .kka-poster-logo img{width:118px}
      .kka-brand.kka-poster > .kka-poster-copy{left:20px;right:20px;bottom:18px}
      .kka-brand .kka-poster-h{font-size:clamp(22px,6.8vw,32px);letter-spacing:.05em}
      .kka-poster-h span{display:inline}
      .kka-poster-cap{display:none}
    }
    @media (max-width:420px){.kka-grid2{grid-template-columns:1fr;gap:0}}
  `}),P=({id:a,label:n,optional:t,hint:p,type:r="text",invalid:o,children:s,...d})=>{const[i,c]=l.useState(!1),g=r==="password";return e.jsxs("div",{className:`kka-field ${g?"pw":""}`,children:[e.jsxs("label",{htmlFor:a,children:[n,t&&e.jsx("i",{children:"Optional"}),s]}),e.jsxs("div",{className:"kka-input",children:[e.jsx("input",{id:a,type:g&&i?"text":r,"aria-invalid":o?"true":void 0,...d}),g&&e.jsx("button",{type:"button",className:"eye",onClick:()=>c(f=>!f),"aria-label":i?"Hide password":"Show password",children:i?e.jsx(B,{}):e.jsx(R,{})})]}),p]})},K=a=>e.jsx(_,{clientId:"479065842940-02uubaomnspuc0us6gccell0q0hi6jan.apps.googleusercontent.com",children:e.jsx(O,{...a})}),O=({label:a="Continue with Google",onToken:n,onError:t,disabled:p})=>{const[r,o]=l.useState(!1),s=D({flow:"implicit",scope:"openid email profile",onSuccess:async i=>{try{await n({access_token:i.access_token})}finally{o(!1)}},onError:()=>{o(!1),t==null||t("Google sign-in failed. Please try again.")},onNonOAuthError:i=>{o(!1),(i==null?void 0:i.type)==="popup_failed_to_open"&&(t==null||t("Your browser blocked the Google window. Allow pop-ups for this site and try again."))}}),d=r||p;return e.jsxs("button",{type:"button",className:"kka-gbtn",disabled:d,onClick:()=>{o(!0),s(),setTimeout(()=>o(!1),3e4)},children:[d?e.jsx("span",{className:"kka-spin dark","aria-hidden":"true"}):e.jsxs("svg",{viewBox:"0 0 48 48",width:"20",height:"20","aria-hidden":"true",children:[e.jsx("path",{fill:"#EA4335",d:"M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"}),e.jsx("path",{fill:"#4285F4",d:"M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"}),e.jsx("path",{fill:"#FBBC05",d:"M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"}),e.jsx("path",{fill:"#34A853",d:"M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"})]}),e.jsx("span",{children:d?"Connecting to Google…":a})]})},q=({busy:a,busyLabel:n,children:t})=>e.jsx("button",{type:"submit",className:"kka-btn",disabled:a,children:a?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"kka-spin","aria-hidden":"true"})," ",n]}):e.jsxs(e.Fragment,{children:[t," ",e.jsx("span",{className:"ar","aria-hidden":"true",children:"→"})]})});function Y({headline:a,eyebrow:n,title:t,subtitle:p,children:r}){const o=N(),s=d=>o?{}:{initial:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{duration:.6,ease:E,delay:d}};return e.jsxs("div",{className:"kka",children:[e.jsx(M,{}),e.jsxs("aside",{className:"kka-brand kka-poster",children:[e.jsx("img",{className:"kka-brand-img",src:"/images/care-is-respect-photo-full.jpg",width:"951",height:"890",alt:"Jerry Akaminko, Ghanaian football icon, training in the gym with boxing gloves."}),e.jsx(S,{to:"/",className:"kka-poster-logo","aria-label":"KleanKickx home",children:e.jsx("img",{src:"/images/kleankickx-logo-white.png",alt:"KleanKickx",width:"140",height:"47"})}),e.jsxs("div",{className:"kka-poster-copy",children:[e.jsxs(y.h2,{className:"kka-poster-h",...s(.05),children:[e.jsx("span",{children:"Care "}),e.jsx("span",{children:"is "}),e.jsx("span",{children:"respect"})]}),e.jsxs(y.div,{className:"kka-poster-cap",...s(.15),children:[e.jsx("p",{className:"n",children:"Jerry Akaminko"}),e.jsx("p",{children:"A Ghanaian football icon. Our first and biggest supporter. A reminder that resilience, care and the will to keep going can give everything a longer story."})]})]})]}),e.jsx("main",{className:"kka-main",children:e.jsxs(y.div,{className:"kka-form",...s(.1),children:[e.jsx("h1",{className:"kka-title",children:t}),p&&e.jsx("p",{className:"kka-sub",children:p}),r]})})]})}const $=(a,n)=>{var r;const t=(r=a==null?void 0:a.response)==null?void 0:r.data;return a!=null&&a.response?typeof t=="string"?n:(t==null?void 0:t.error)||(t==null?void 0:t.detail)||(t==null?void 0:t.message)||Object.values(t||{}).flat().find(o=>typeof o=="string")||n:"Network error. Check your connection and try again."};export{Y as A,P as F,K as G,q as S,$ as a};
