import{z as he,y as n,R as P,u as a,w as G,a as be,j as X,X as J,A as ve}from"./index-BmzF7Kp6.js";var ye=he();function F(){return F=Object.assign?Object.assign.bind():function(o){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(o[r]=t[r])}return o},F.apply(null,arguments)}function V(o,e){if(o==null)return{};var t={};for(var r in o)if({}.hasOwnProperty.call(o,r)){if(e.indexOf(r)!==-1)continue;t[r]=o[r]}return t}function we(o,e){if(typeof o!="object"||!o)return o;var t=o[Symbol.toPrimitive];if(t!==void 0){var r=t.call(o,e);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(o)}function Ae(o){var e=we(o,"string");return typeof e=="symbol"?e:e+""}const N={NOT_LOADED:"NOT_LOADED",LOADING:"LOADING",LOADED:"LOADED",FAILED:"FAILED",AUTH_FAILURE:"AUTH_FAILURE"},ze="https://maps.googleapis.com/maps/api/js";class ${static async load(e,t){var r;const p=e.libraries?e.libraries.split(","):[],c=this.serializeParams(e);this.listeners.push(t),(r=window.google)!=null&&(r=r.maps)!=null&&r.importLibrary?(this.serializedApiParams||(this.loadingStatus=N.LOADED),this.notifyLoadingStatusListeners()):(this.serializedApiParams=c,this.initImportLibrary(e)),this.serializedApiParams&&this.serializedApiParams!==c&&console.warn("[google-maps-api-loader] The maps API has already been loaded with different parameters and will not be loaded again. Refresh the page for new values to have effect.");const s=["maps",...p];await Promise.all(s.map(i=>google.maps.importLibrary(i)))}static serializeParams(e){return[e.v,e.key,e.language,e.region,e.authReferrerPolicy,e.solutionChannel].join("/")}static initImportLibrary(e){if(window.google||(window.google={}),window.google.maps||(window.google.maps={}),window.google.maps.importLibrary){console.error("[google-maps-api-loader-internal]: initImportLibrary must only be called once");return}let t=null;const r=()=>t||(t=new Promise((p,c)=>{var s;const i=document.createElement("script"),f=new URLSearchParams;for(const[x,g]of Object.entries(e)){const m=x.replace(/[A-Z]/g,A=>"_"+A[0].toLowerCase());f.set(m,String(g))}f.set("loading","async"),f.set("callback","__googleMapsCallback__"),i.async=!0,i.src=ze+"?"+f.toString(),i.nonce=((s=document.querySelector("script[nonce]"))==null?void 0:s.nonce)||"",i.onerror=()=>{this.loadingStatus=N.FAILED,this.notifyLoadingStatusListeners(),c(new Error("The Google Maps JavaScript API could not load."))},window.__googleMapsCallback__=()=>{this.loadingStatus=N.LOADED,this.notifyLoadingStatusListeners(),p()},window.gm_authFailure=()=>{this.loadingStatus=N.AUTH_FAILURE,this.notifyLoadingStatusListeners()},this.loadingStatus=N.LOADING,this.notifyLoadingStatusListeners(),document.head.append(i)}),t);google.maps.importLibrary=p=>r().then(()=>google.maps.importLibrary(p))}static notifyLoadingStatusListeners(){for(const e of this.listeners)e(this.loadingStatus)}}$.loadingStatus=N.NOT_LOADED;$.serializedApiParams=void 0;$.listeners=[];const Ee=["onLoad","onError","apiKey","version","libraries"],Le=["children"],Se="GMP_visgl_rgmlibrary_v1_default",Q=P.createContext(null);function Ce(){const[o,e]=n.useState({});return{mapInstances:o,addMapInstance:(c,s="default")=>{e(i=>F({},i,{[s]:c}))},removeMapInstance:(c="default")=>{e(s=>V(s,[c].map(Ae)))},clearMapInstances:()=>{e({})}}}function Pe(o){const{onLoad:e,onError:t,apiKey:r,version:p,libraries:c=[]}=o,s=V(o,Ee),[i,f]=n.useState($.loadingStatus),[x,g]=n.useReducer((l,v)=>l[v.name]?l:F({},l,{[v.name]:v.value}),{}),m=n.useMemo(()=>c==null?void 0:c.join(","),[c]),A=n.useMemo(()=>JSON.stringify(F({apiKey:r,version:p},s)),[r,p,s]),u=n.useCallback(async l=>{var v;if(x[l])return x[l];if(!((v=google)!=null&&(v=v.maps)!=null&&v.importLibrary))throw new Error("[api-provider-internal] importLibrary was called before google.maps.importLibrary was defined.");const D=await window.google.maps.importLibrary(l);return g({name:l,value:D}),D},[x]);return n.useEffect(()=>{(async()=>{try{const l=F({key:r},s);p&&(l.v=p),(m==null?void 0:m.length)>0&&(l.libraries=m),(l.channel===void 0||l.channel<0||l.channel>999)&&delete l.channel,l.solutionChannel===void 0?l.solutionChannel=Se:l.solutionChannel===""&&delete l.solutionChannel,await $.load(l,v=>f(v));for(const v of["core","maps",...c])await u(v);e&&e()}catch(l){t?t(l):console.error("<ApiProvider> failed to load the Google Maps JavaScript API",l)}})()},[r,m,A]),{status:i,loadedLibraries:x,importLibrary:u}}const De=o=>{const{children:e}=o,t=V(o,Le),{mapInstances:r,addMapInstance:p,removeMapInstance:c,clearMapInstances:s}=Ce(),{status:i,loadedLibraries:f,importLibrary:x}=Pe(t),g=n.useMemo(()=>({mapInstances:r,addMapInstance:p,removeMapInstance:c,clearMapInstances:s,status:i,loadedLibraries:f,importLibrary:x}),[r,p,c,s,i,f,x]);return P.createElement(Q.Provider,{value:g},e)};function Me(){var o;return((o=n.useContext(Q))==null?void 0:o.status)||N.NOT_LOADED}function Ie(){return Me()===N.LOADED}const je=P.createContext(null),pe=new Set;function _e(...o){const e=JSON.stringify(o);pe.has(e)||(pe.add(e),console.error(...o))}const ue=(o=null)=>{const e=n.useContext(Q),{map:t}=n.useContext(je)||{};if(e===null)return _e("useMap(): failed to retrieve APIProviderContext. Make sure that the <APIProvider> component exists and that the component you are calling `useMap()` from is a sibling of the <APIProvider>."),null;const{mapInstances:r}=e;return o!==null?r[o]||null:t||r.default||null};function Ne(o){const e=Ie(),t=n.useContext(Q);return n.useEffect(()=>{!e||!t||t.importLibrary(o)},[e,t,o]),(t==null?void 0:t.loadedLibraries[o])||null}function Z(o,e,t){n.useEffect(()=>{if(!o||!e||!t)return;const r=google.maps.event.addListener(o,e,t);return()=>r.remove()},[o,e,t])}function Y(o,e,t){n.useEffect(()=>{o&&(o[e]=t)},[o,e,t])}function ke(o,e,t){n.useEffect(()=>{if(!(!o||!e||!t))return o.addEventListener(e,t),()=>o.removeEventListener(e,t)},[o,e,t])}function fe(o){return o.nodeType===Node.ELEMENT_NODE}const Oe=P.createContext(null),Fe={BOTTOM:["50%","100%"]},Te=({children:o,styles:e,className:t,anchorPoint:r})=>{const[p,c]=r??Fe.BOTTOM;let s=`-${p}`,i=`-${c}`;p.trimStart().startsWith("-")&&(s=p.substring(1)),c.trimStart().startsWith("-")&&(i=c.substring(1));const f=`translate(50%, 100%) translate(${s}, ${i})`;return P.createElement("div",{style:{transform:f}},P.createElement("div",{className:t,style:e},o))};function Be(o){const[e,t]=n.useState(null),[r,p]=n.useState(null),c=ue(),s=Ne("marker"),{children:i,onClick:f,className:x,onMouseEnter:g,onMouseLeave:m,onDrag:A,onDragStart:u,onDragEnd:l,collisionBehavior:v,clickable:D,draggable:L,position:T,title:U,zIndex:W}=o,_=n.Children.count(i);return n.useEffect(()=>{if(!c||!s)return;const M=new s.AdvancedMarkerElement;M.map=c,t(M);let O=null;return _>0&&(O=document.createElement("div"),O.isCustomMarker=!0,M.content=O,p(O)),()=>{var H;M.map=null,(H=O)==null||H.remove(),t(null),p(null)}},[c,s,_]),n.useEffect(()=>{!(e!=null&&e.content)||!fe(e.content)||_>0||(e.content.className=x??"")},[e,x,_]),Y(e,"position",T),Y(e,"title",U??""),Y(e,"zIndex",W),Y(e,"collisionBehavior",v),n.useEffect(()=>{e&&(L!==void 0?e.gmpDraggable=L:A||u||l?e.gmpDraggable=!0:e.gmpDraggable=!1)},[e,L,A,l,u]),n.useEffect(()=>{if(!e)return;const M=D!==void 0||!!f||!!g||!!m;e.gmpClickable=M,M&&e!=null&&e.content&&fe(e.content)&&(e.content.style.pointerEvents="none",e.content.firstElementChild&&(e.content.firstElementChild.style.pointerEvents="all"))},[e,D,f,g,m]),Z(e,"click",f),Z(e,"drag",A),Z(e,"dragstart",u),Z(e,"dragend",l),ke(e==null?void 0:e.element,"mouseenter",g),ke(e==null?void 0:e.element,"mouseleave",m),[e,r]}const Je=n.forwardRef((o,e)=>{const{children:t,style:r,className:p,anchorPoint:c}=o,[s,i]=Be(o),f=n.useMemo(()=>s?{marker:s}:null,[s]);return n.useImperativeHandle(e,()=>s,[s]),i?P.createElement(Oe.Provider,{value:f},ye.createPortal(P.createElement(Te,{anchorPoint:c,styles:r,className:p},t),i)):null}),Re=["onClick","onDrag","onDragStart","onDragEnd","onMouseOver","onMouseOut"];function Ge(o){const[e,t]=n.useState(null),r=ue(),{onClick:p,onDrag:c,onDragStart:s,onDragEnd:i,onMouseOver:f,onMouseOut:x}=o,g=V(o,Re),{position:m,draggable:A}=g;return n.useEffect(()=>{if(!r){r===void 0&&console.error("<Marker> has to be inside a Map component.");return}const u=new google.maps.Marker(g);return u.setMap(r),t(u),()=>{u.setMap(null),t(null)}},[r]),n.useEffect(()=>{if(!e)return;const u=e,l=google.maps.event;return p&&l.addListener(u,"click",p),c&&l.addListener(u,"drag",c),s&&l.addListener(u,"dragstart",s),i&&l.addListener(u,"dragend",i),f&&l.addListener(u,"mouseover",f),x&&l.addListener(u,"mouseout",x),e.setDraggable(!!A),()=>{l.clearInstanceListeners(u)}},[e,A,p,c,s,i,f,x]),n.useEffect(()=>{e&&g&&e.setOptions(g)},[e,g]),n.useEffect(()=>{A||!m||!e||e.setPosition(m)},[A,m,e]),e}n.forwardRef((o,e)=>{const t=Ge(o);return n.useImperativeHandle(e,()=>t,[t]),P.createElement(P.Fragment,null)});const Ze="kkco-card",Ye="kkco-body",ae="inline-flex items-center justify-center gap-2 select-none",Xe=`${ae} kkco-btn go`,Ve=`${ae} kkco-btn`,Qe=`${ae} kkco-btn icon`,$e=o=>`₵${(parseFloat(o)||0).toLocaleString("en-GH",{minimumFractionDigits:2,maximumFractionDigits:2})}`,eo=`
  .kkco,.kkco-vars{--ink:#0A0B0A;--paper:#F7F9F6;--line:#D9DFD7;--muted:#4D564C;--green:#1A7A1A;--green-hi:#4CB84C;--tint:#E9F4E7;--amber:#9A5B00;--red:#B42318;
    --display:"Anton","Arial Narrow",Impact,sans-serif;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
    --spring:cubic-bezier(.2,1.25,.3,1);--swift:cubic-bezier(.77,0,.18,1)}
  .kkco{background:var(--paper);color:var(--ink);font-family:"League Spartan",system-ui,sans-serif;min-height:100vh}
  .kkco-vars{font-family:"League Spartan",system-ui,sans-serif;color:var(--ink)}
  .kkco-wrap{max-width:1200px;margin:0 auto;padding:0 20px 64px}
  .kkco-eyebrow{margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--green)}
  .kkco-top{padding:40px 0 22px;border-bottom:2px solid var(--ink)}
  .kkco-top h1{margin:8px 0 0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(48px,7vw,88px);line-height:.88}
  .kkco-top p.sub{margin:10px 0 0;color:var(--muted);font-size:17px}

  /* Cards */
  .kkco-card{background:#fff;border:1px solid var(--line)}
  .kkco-body{padding:22px}
  .kkco-head{padding-bottom:14px;margin-bottom:18px;border-bottom:2px solid var(--ink)}
  .kkco-h{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:30px;line-height:1}
  .kkco-sub{margin:6px 0 0;color:var(--muted);font-size:15px;line-height:1.5}
  .kkco-label{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--ink)}
  .kkco-label .req{color:var(--red)}

  /* Buttons */
  .kkco-btn{height:52px;padding:0 22px;border:2px solid var(--ink);border-radius:2px;background:transparent;color:var(--ink);font:inherit;font-size:15px;font-weight:700;
    text-decoration:none;cursor:pointer;white-space:nowrap;transition:background .2s,color .2s,border-color .2s,transform .25s var(--spring)}
  .kkco-btn svg{transition:transform .3s var(--spring)}
  .kkco-btn:hover:not(:disabled){background:var(--ink);color:#fff}
  .kkco-btn:active:not(:disabled){transform:scale(.98)}
  .kkco-btn.go{background:var(--green);border-color:var(--green);color:#fff}
  .kkco-btn.go:hover:not(:disabled){background:var(--ink);border-color:var(--ink)}
  .kkco-btn.go:hover:not(:disabled) .fwd{transform:translateX(4px)}
  .kkco-btn.icon{width:52px;padding:0;flex:none}
  .kkco-btn:disabled{opacity:.5;cursor:default}
  .kkco :focus-visible{outline:2px solid var(--green);outline-offset:3px}

  /* Inputs */
  .kkco-phone{display:flex;align-items:stretch;height:54px;border:1.5px solid var(--line);border-radius:2px;background:#fff;transition:border-color .2s,box-shadow .2s}
  .kkco-phone:focus-within{border-color:var(--ink);box-shadow:0 3px 0 0 var(--green)}
  .kkco-phone.err{border-color:var(--red)}
  .kkco-phone.err:focus-within{box-shadow:0 3px 0 0 var(--red)}
  .kkco-phone .pre{display:flex;align-items:center;padding:0 14px;border-right:1.5px solid var(--line);font-weight:700;font-size:15px;background:var(--paper)}
  .kkco-phone input{flex:1;min-width:0;padding:0 14px;border:0;outline:0;background:transparent;font:inherit;font-size:17px;letter-spacing:.04em;color:var(--ink)}
  .kkco-phone .ok{display:flex;align-items:center;padding-right:14px}
  .kkco-help{margin:8px 0 0;font-size:14px;color:var(--muted)}
  .kkco-help.err{color:var(--red)}
  .kkco-select{width:100%;height:54px;padding:0 14px;border:1.5px solid var(--line);border-radius:2px;background:#fff;font:inherit;font-size:16px;color:var(--ink);outline:0;transition:border-color .2s,box-shadow .2s}
  .kkco-select:focus{border-color:var(--ink);box-shadow:0 3px 0 0 var(--green)}

  /* Account row */
  .kkco-who{display:flex;align-items:center;gap:14px;padding:14px;border:1px solid var(--line);background:var(--paper)}
  .kkco-who .ini{flex:none;width:48px;height:48px;display:grid;place-items:center;background:var(--ink);color:#fff;font-family:var(--display);font-size:20px;letter-spacing:.04em}
  .kkco-who p{margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .kkco-who .n{font-weight:700;font-size:17px}
  .kkco-who .m{font-size:14px;color:var(--muted)}

  /* Choice cards (pickup method) */
  .kkco-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .kkco-opt{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:4px;width:100%;padding:16px 44px 16px 16px;border:2px solid var(--line);border-radius:2px;
    background:#fff;text-align:left;font:inherit;color:var(--ink);cursor:pointer;transition:border-color .2s,background .2s}
  .kkco-opt:hover{border-color:var(--ink)}
  .kkco-opt.on{border-color:var(--green);background:var(--tint)}
  .kkco-opt b{font-size:16px}
  .kkco-opt small{font-size:14px;color:var(--muted);line-height:1.45}
  .kkco-opt .tag{margin-top:6px;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--green)}
  .kkco-opt .dot{position:absolute;top:16px;right:16px;width:20px;height:20px;border:2px solid var(--ink);display:grid;place-items:center}
  .kkco-opt.on .dot{border-color:var(--green);background:var(--green)}
  .kkco-opt.on .dot::after{content:"";width:8px;height:8px;background:#fff}

  /* Same-address switch */
  .kkco-switch{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px;border:1px solid var(--line);background:#fff;cursor:pointer;transition:border-color .2s}
  .kkco-switch:hover{border-color:var(--ink)}
  .kkco-switch b{display:block;font-size:15px}
  .kkco-switch small{display:block;margin-top:2px;font-size:14px;color:var(--muted)}
  .kkco-toggle{position:relative;flex:none;width:48px;height:26px;border:2px solid var(--ink);background:#fff;transition:background .2s,border-color .2s}
  .kkco-toggle::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;background:var(--ink);transition:transform .3s var(--spring),background .2s}
  input:checked + .kkco-toggle{background:var(--green);border-color:var(--green)}
  input:checked + .kkco-toggle::after{transform:translateX(22px);background:#fff}
  input:focus-visible + .kkco-toggle{outline:2px solid var(--green);outline-offset:3px}

  /* Notes and states */
  .kkco-note{padding:14px 16px;border-left:3px solid var(--green);background:var(--tint);font-size:14px;line-height:1.5}
  .kkco-note.warn{border-left-color:#B7791F;background:#FDF5E6;color:#5B3D0A}
  .kkco-note ul{list-style:none;margin:10px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:6px 14px}
  .kkco-note li{display:flex;gap:8px}
  .kkco-note li::before{content:"";flex:none;width:6px;height:6px;margin-top:7px;background:var(--green)}
  .kkco-error{display:flex;align-items:flex-start;gap:10px;padding:12px 14px;border-left:3px solid var(--red);background:#FDECEA;color:#7A1A12;font-size:14px;font-weight:600}
  .kkco-placeholder{margin-top:10px;padding:14px;border:1.5px dashed var(--line);text-align:center;font-size:14px;color:var(--muted)}
  .kkco-skel{height:50px;background:linear-gradient(90deg,var(--line) 0%,#EEF2EC 50%,var(--line) 100%);background-size:200% 100%;animation:kkcoShim 1.3s linear infinite}
  @keyframes kkcoShim{to{background-position:-200% 0}}
  .kkco-spin{display:inline-block;width:16px;height:16px;border-radius:50%;border:2.5px solid rgba(26,122,26,.2);border-top-color:var(--green);animation:kkcoSpin .8s linear infinite}
  .kkco-btn .kkco-spin{border-color:rgba(255,255,255,.35);border-top-color:#fff}
  @keyframes kkcoSpin{to{transform:rotate(360deg)}}

  /* Chosen address */
  .kkco-loc{margin-top:10px;border:1px solid var(--line);border-left:4px solid var(--green);background:#fff}
  .kkco-loc-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:14px 14px 12px 16px}
  .kkco-loc-top b{display:block;font-size:16px}
  .kkco-loc-top p{margin:3px 0 0;font-size:14px;color:var(--muted);line-height:1.45}
  .kkco-loc-top .reg{display:inline-block;margin-top:8px;padding:2px 8px;border:1px solid var(--line);font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
  .kkco-loc-x{flex:none;width:32px;height:32px;display:grid;place-items:center;border:1.5px solid var(--line);background:none;color:var(--ink);cursor:pointer;transition:border-color .2s,background .2s,color .2s}
  .kkco-loc-x:hover{border-color:var(--ink);background:var(--ink);color:#fff}
  .kkco-loc-fee{display:flex;justify-content:space-between;align-items:baseline;padding:10px 14px 12px 16px;border-top:1px solid var(--line);font-size:14px;color:var(--muted)}
  .kkco-loc-fee b{font-family:var(--display);font-weight:400;font-size:22px;color:var(--ink)}
  .kkco-when{margin-top:8px;padding:12px 14px;border-left:3px solid var(--green);background:var(--tint);font-size:14px;line-height:1.5}
  .kkco-when b{font-weight:700}
  .kkco-when small{display:block;margin-top:2px;color:var(--muted)}
  .place-autocomplete-input-container gmp-place-autocomplete,.place-autocomplete-input-container gmp-placeautocomplete{color-scheme:light}

  /* Review */
  .kkco-review > div{display:grid;grid-template-columns:1fr auto;gap:12px;padding:18px 22px;border-bottom:1px solid var(--line)}
  .kkco-review > div:last-child{border-bottom:0}
  .kkco-review h3{margin:0 0 6px;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--green)}
  .kkco-review p{margin:0;font-size:15px;color:var(--muted);overflow-wrap:anywhere}
  .kkco-review p.main{color:var(--ink);font-weight:700;font-size:16px}
  .kkco-review dl{margin:0;display:grid;gap:8px}
  .kkco-review dt{font-size:13px;color:var(--muted)}
  .kkco-review dd{margin:0;font-weight:700;overflow-wrap:anywhere}
  .kkco-edit{align-self:start;border:0;background:none;padding:2px 0;font:inherit;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--ink);
    text-decoration:underline;text-underline-offset:4px;cursor:pointer}
  .kkco-edit:hover{color:var(--green)}

  /* Payment methods */
  .kkco-pay{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
  .kkco-pay li{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 6px;border:1px solid var(--line);background:var(--paper);text-align:center;font-size:12.5px;font-weight:600;line-height:1.2}
  .kkco-pay img{width:40px;height:40px;object-fit:cover}
  .kkco-secure{display:flex;align-items:center;justify-content:center;gap:8px;margin:16px 0 0;font-size:13px;color:var(--muted)}

  /* Summary (dark receipt) */
  .kkco-sum{background:var(--ink);color:#fff;border:0}
  .kkco-sum .kkco-head{border-bottom-color:rgba(255,255,255,.9);display:flex;justify-content:space-between;align-items:baseline;gap:12px}
  .kkco-sum .kkco-head span{font-size:13px;color:#A9B3A7}
  .kkco-items{list-style:none;margin:0;padding:0}
  .kkco-items li{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.12)}
  .kkco-items .q{flex:none;min-width:30px;height:24px;padding:0 6px;display:grid;place-items:center;border:1.5px solid rgba(255,255,255,.4);font-size:12px;font-weight:700}
  .kkco-items .nm{flex:1;min-width:0;font-size:15px;font-weight:600}
  .kkco-items .pr{font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}
  .kkco-rows{margin-top:6px}
  .kkco-row{padding:9px 0;border-bottom:1px solid rgba(255,255,255,.12)}
  .kkco-row > div{display:flex;justify-content:space-between;gap:12px;font-size:15px}
  .kkco-row > div > span:first-child{color:#C4CCC2;display:flex;align-items:center;gap:8px;min-width:0}
  .kkco-row > div > span:last-child{font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}
  .kkco-row small{display:block;margin-top:2px;font-size:12px;color:#A9B3A7}
  .kkco-row.g > div > span{color:#6FD46F !important}
  .kkco-row.a > div > span{color:#F2B544 !important}
  .kkco-row .muted{color:#7E887C !important;font-weight:500 !important}
  .kkco-total{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;padding-top:16px}
  .kkco-total > span{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#C4CCC2}
  .kkco-total div{text-align:right}
  .kkco-total s{display:block;font-size:14px;color:#A9B3A7}
  .kkco-total strong{display:block;font-family:var(--display);font-weight:400;font-size:46px;line-height:1;font-variant-numeric:tabular-nums}
  .kkco-sum-bare .kkco-items li,.kkco-sum-bare .kkco-row{border-bottom-color:var(--line)}
  .kkco-sum-bare .kkco-items .q{border-color:var(--ink)}
  .kkco-sum-bare .kkco-row > div > span:first-child{color:var(--muted)}
  .kkco-sum-bare .kkco-row small{color:var(--muted)}
  .kkco-sum-bare .kkco-row.g > div > span{color:var(--green) !important}
  .kkco-sum-bare .kkco-row.a > div > span{color:var(--amber) !important}
  .kkco-sum-bare .kkco-row .muted{color:var(--muted) !important}
  .kkco-sum-bare .kkco-total > span{color:var(--muted)}
  .kkco-sum-bare .kkco-total s{color:var(--muted)}
  .kkco-sum-bare .kkco-total strong{font-size:38px}

  /* Promotion ticket (auto promotion and typed-in code share it) */
  .kkco-tix{--stub:92px;position:relative;display:grid;grid-template-columns:var(--stub) 1fr;background:var(--tint);color:var(--ink);
    -webkit-mask:radial-gradient(circle 9px at var(--stub) 0,#0000 97%,#000) top/100% 51% no-repeat,radial-gradient(circle 9px at var(--stub) 100%,#0000 97%,#000) bottom/100% 51% no-repeat;
    mask:radial-gradient(circle 9px at var(--stub) 0,#0000 97%,#000) top/100% 51% no-repeat,radial-gradient(circle 9px at var(--stub) 100%,#0000 97%,#000) bottom/100% 51% no-repeat;
    animation:kkco-tix-in .5s cubic-bezier(.2,1.25,.3,1) both}
  .kkco-tix-stub{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:16px 6px;background:var(--green);color:#fff;text-align:center}
  .kkco-tix-stub .amt{font-family:var(--display);font-size:38px;line-height:.9;letter-spacing:-.01em}
  .kkco-tix-stub .amt i{font-style:normal;font-size:.55em;vertical-align:.55em;margin-left:1px}
  .kkco-tix-stub .off{font-size:11px;font-weight:800;letter-spacing:.28em;margin-right:-.28em}
  .kkco-tix-body{position:relative;min-width:0;padding:14px 16px 14px 18px;border-left:2px dashed rgba(26,122,26,.45)}
  .kkco-tix-body small{display:block;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--green)}
  .kkco-tix-body b{display:block;margin-top:3px;font-family:var(--display);font-weight:400;font-size:22px;line-height:1.05;letter-spacing:.01em;text-transform:uppercase;overflow-wrap:anywhere}
  .kkco-tix-body p{margin:4px 0 0;font-size:14px;color:var(--muted);line-height:1.45}
  .kkco-tix-body em{display:block;margin-top:6px;font-style:normal;font-size:13px;color:var(--muted);line-height:1.4}
  .kkco-tix-meta{display:flex;align-items:center;gap:6px;margin-top:8px;font-size:12px;font-weight:700;color:var(--green)}
  .kkco-tix-meta svg{flex:none}
  .kkco-tix-x{position:absolute;top:10px;right:10px;padding:4px 2px;border:0;background:none;font:inherit;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
  .kkco-tix-x:hover{color:var(--red)}
  .kkco-tix-x:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
  .kkco-tix.has-x .kkco-tix-body{padding-right:78px}
  /* Compact ticket (creator discount): shorter, so it doesn't crowd the side column */
  .kkco-tix.compact{--stub:68px}
  .kkco-tix.compact .kkco-tix-stub{padding:10px 4px}
  .kkco-tix.compact .kkco-tix-stub .amt{font-size:28px}
  .kkco-tix.compact .kkco-tix-stub .off{font-size:10px}
  .kkco-tix.compact .kkco-tix-body{padding:10px 14px 11px 14px}
  .kkco-tix.compact .kkco-tix-body small{font-size:10px;letter-spacing:.12em}
  .kkco-tix.compact .kkco-tix-body b{font-size:18px;margin-top:2px}
  .kkco-tix.compact .kkco-tix-body em{margin-top:4px;font-size:12px}
  .kkco-tix.compact .kkco-tix-meta{margin-top:5px}
  .kkco-tix.compact .kkco-tix-x{top:8px;right:10px;font-size:11px}
  .kkco-tix.compact.has-x .kkco-tix-body{padding-right:70px}
  @keyframes kkco-tix-in{from{opacity:0;transform:translateY(6px) scale(.97)}to{opacity:1;transform:none}}
  @media (max-width:420px){.kkco-tix{--stub:80px}.kkco-tix-stub .amt{font-size:32px}.kkco-tix-body b{font-size:19px}}
  @media (prefers-reduced-motion:reduce){.kkco-tix{animation:none}}

  /* Promo code */
  .kkco-promo-box{background:#fff;border:1px solid var(--line)}
  .kkco-credit{background:#fff;border:1px solid var(--line);transition:border-color .2s,background .2s}
  .kkco-credit.on{background:var(--tint);border-color:var(--green)}
  .kkco-credit-main{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 18px;cursor:pointer}
  .kkco-credit-txt{display:grid;gap:2px;min-width:0}
  .kkco-credit-k{font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--green)}
  .kkco-credit-txt strong{font-family:var(--display);font-weight:400;font-size:30px;line-height:1}
  .kkco-credit-txt small{font-size:13px;color:var(--muted);line-height:1.4}
  .kkco-credit-txt small b{color:var(--amber);font-weight:600}
  .kkco-promo-toggle{display:flex;justify-content:space-between;align-items:center;width:100%;padding:14px 16px;border:0;background:none;font:inherit;font-size:14px;font-weight:700;color:var(--ink);cursor:pointer}
  .kkco-promo-toggle span{font-size:20px;line-height:1;transition:transform .3s var(--spring)}
  .kkco-promo-toggle:hover span{transform:rotate(90deg);color:var(--green)}
  .kkco-promo-box form{padding:14px 16px 16px}
  .kkco-promo-row{display:flex;height:50px;border:1.5px solid var(--line);transition:border-color .2s,box-shadow .2s}
  .kkco-promo-row:focus-within{border-color:var(--ink);box-shadow:0 3px 0 0 var(--green)}
  .kkco-promo-row.err{border-color:var(--red)}
  .kkco-promo-row.err:focus-within{box-shadow:0 3px 0 0 var(--red)}
  .kkco-promo-row input{flex:1;min-width:0;padding:0 14px;border:0;outline:0;background:transparent;font-family:var(--mono);font-size:16px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--ink)}
  .kkco-promo-row input::placeholder{font-family:"League Spartan",system-ui,sans-serif;font-weight:500;letter-spacing:0;text-transform:none;color:#9AA399}
  .kkco-promo-row button{flex:none;min-width:84px;border:0;background:var(--ink);color:#fff;font:inherit;font-size:14px;font-weight:700;cursor:pointer;display:grid;place-items:center;transition:background .2s}
  .kkco-promo-row button:hover:not(:disabled){background:var(--green)}
  .kkco-promo-row button .kkco-spin{border-color:rgba(255,255,255,.35);border-top-color:#fff}

  /* Creator code: the closed prompt, and the note when a known code gives no discount */
  .kkco-cc-ask{display:grid;gap:2px;text-align:left}
  .kkco-cc-ask small{font-size:12px;font-weight:600;color:var(--green)}
  .kkco-promo-toggle .kkco-cc-ask{font-size:14px;line-height:1.3;transition:none}
  .kkco-promo-toggle:hover .kkco-cc-ask{transform:none;color:inherit}
  .kkco-cc{padding:14px 16px 16px}
  .kkco-cc-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
  .kkco-cc-head small{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
  .kkco-cc-code{font-family:var(--mono);font-weight:700;letter-spacing:.08em;color:var(--ink)}
  .kkco-cc-x{flex:none;padding:0;border:0;background:none;font:inherit;font-size:13px;font-weight:700;color:var(--ink);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
  .kkco-cc-x:hover{color:var(--red)}
  .kkco-cc-name{margin:6px 0 0;font-family:var(--display);font-weight:400;font-size:20px;line-height:1.05;text-transform:uppercase}
  .kkco-cc-why{margin:6px 0 0;padding-left:10px;border-left:3px solid var(--amber);font-size:14px;line-height:1.45;color:var(--muted)}

  /* Mobile summary toggle and step bar */
  .kkco-fold{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:14px 16px;border:0;background:none;font:inherit;color:var(--ink);cursor:pointer}
  .kkco-fold span:first-child{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
  .kkco-fold svg{transition:transform .3s var(--spring)}
  .kkco-fold[aria-expanded="true"] svg{transform:rotate(180deg)}
  .kkco-fold strong{font-family:var(--display);font-weight:400;font-size:24px}
  .kkco-bar{position:fixed;left:0;right:0;bottom:0;z-index:40;background:#fff;border-top:2px solid var(--ink);padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px))}
  .kkco-bar .tot small{display:block;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
  .kkco-bar .tot b{font-family:var(--display);font-weight:400;font-size:24px;line-height:1}
  @media (min-width:1024px){.kkco-bar{position:static;z-index:auto;border-top:0;background:transparent;padding:6px 0 0}}
  /* Phones: keep alerts above the fixed Continue / Pay bar */
  @media (max-width:1023px){body:has(.kkco-bar) .kk-toasts{bottom:calc(92px + env(safe-area-inset-bottom,0px)) !important}}

  /* Empty cart */
  .kkco-empty{margin-top:28px;padding:64px 24px;border:2px dashed var(--line);text-align:center}
  .kkco-empty h2{margin:0;font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:48px;line-height:.95}
  .kkco-empty p{margin:12px auto 24px;max-width:42ch;color:var(--muted);line-height:1.5}
  .kkco-empty div{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}

  @media (max-width:640px){
    .kkco-wrap{padding:0 16px 48px}
    .kkco-top{padding:28px 0 18px}
    .kkco-top p.sub{font-size:15px}
    .kkco-body{padding:18px 16px}
    .kkco-h{font-size:26px}
    .kkco-opts{grid-template-columns:1fr}
    .kkco-note ul{grid-template-columns:1fr}
    .kkco-pay{grid-template-columns:1fr 1fr}
    .kkco-review > div{padding:16px}
    .kkco-total strong{font-size:40px}
  }
  @media (prefers-reduced-motion:reduce){.kkco-skel,.kkco-spin{animation-duration:2s}}
`,Ue=({location:o,type:e,onClear:t})=>a.jsxs(G.div,{className:"kkco-loc",initial:{opacity:0,y:6},animate:{opacity:1,y:0},transition:{duration:.3,ease:[.77,0,.18,1]},children:[a.jsxs("div",{className:"kkco-loc-top",children:[a.jsxs("div",{style:{minWidth:0},children:[a.jsx("b",{children:o.name}),o.address&&o.address!==o.name&&a.jsx("p",{children:o.address}),o.region&&a.jsx("span",{className:"reg",children:o.region})]}),a.jsx("button",{type:"button",className:"kkco-loc-x",onClick:t,"aria-label":`Clear ${e} address`,children:a.jsx("svg",{viewBox:"0 0 16 16",width:"11",height:"11","aria-hidden":"true",children:a.jsx("path",{d:"M2 2l12 12M14 2L2 14",stroke:"currentColor",strokeWidth:"2.2"})})})]}),a.jsxs("div",{className:"kkco-loc-fee",children:[a.jsx("span",{children:e==="delivery"?"Delivery fee":"Pickup fee"}),a.jsx("b",{children:$e(o.cost)})]})]});function We({place:o,onDismiss:e}){const{user:t}=n.useContext(be),[r,p]=n.useState((t==null?void 0:t.email)||""),[c,s]=n.useState(!1),[i,f]=n.useState(""),[x,g]=n.useState(""),m=(o==null?void 0:o.city)||"",A=async u=>{var l,v,D;if(u.preventDefault(),!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.trim())){g("Enter a valid email address.");return}s(!0),g("");try{const{data:L}=await X.post("/api/delivery/interest/",{email:r.trim(),city:m,address:(o==null?void 0:o.address)||"",lat:(o==null?void 0:o.lat)!=null?Number(o.lat).toFixed(6):null,lng:(o==null?void 0:o.lng)!=null?Number(o.lng).toFixed(6):null});f((L==null?void 0:L.message)||"Thanks! We'll let you know.")}catch(L){g(((l=L.response)==null?void 0:l.status)===429?"Too many tries. Please try again later.":((D=(v=L.response)==null?void 0:v.data)==null?void 0:D.error)||"Couldn't save that. Please try again.")}finally{s(!1)}};return a.jsxs(G.div,{className:"kkco-note warn",role:"alert",style:{marginTop:10},initial:{opacity:0,y:6},animate:{opacity:1,y:0},children:[a.jsxs("p",{style:{margin:0},children:[a.jsxs("strong",{children:["We don't pick up",m?` in ${m}`:" there"," yet."]})," ",(o==null?void 0:o.message)||"We currently pick up and deliver in Accra & Kasoa only."," ","You can still drop your pairs off at our studio in Accra."]}),i?a.jsx("p",{style:{margin:"10px 0 0",fontWeight:700},role:"status",children:i}):a.jsxs("form",{onSubmit:A,noValidate:!0,style:{marginTop:10},children:[a.jsxs("label",{htmlFor:"kk-notify-email",className:"kkco-label",style:{display:"block",marginBottom:6},children:["Want us to tell you when we launch",m?` in ${m}`:" near you","?"]}),a.jsxs("div",{className:`kkco-promo-row ${x?"err":""}`,style:{background:"#fff"},children:[a.jsx("input",{id:"kk-notify-email",type:"email",inputMode:"email",autoComplete:"email",placeholder:"you@example.com",value:r,onChange:u=>{p(u.target.value),x&&g("")},"aria-invalid":!!x,"aria-describedby":x?"kk-notify-err":void 0,style:{textTransform:"none",letterSpacing:0,fontFamily:"inherit",fontWeight:500}}),a.jsx("button",{type:"submit",disabled:c,children:c?a.jsx("span",{className:"kkco-spin","aria-hidden":"true"}):"Notify me"})]}),x&&a.jsx("p",{id:"kk-notify-err",className:"kkco-help err",children:x})]}),e&&a.jsx("button",{type:"button",onClick:e,style:{marginTop:10,border:0,background:"none",padding:0,font:"inherit",fontSize:13,fontWeight:700,textDecoration:"underline",cursor:"pointer"},children:"Try another address"})]})}const He={lat:5.632553,lng:-.224377};let te=!1,re=!1;const oo=({onPlaceSelect:o,placeholder:e,type:t,region:r,onFocus:p,currentInputValue:c,initialLocation:s,pickupTime:i,setPickupTime:f,useSame:x})=>{const g=n.useRef(null),m=n.useRef(null),[A,u]=n.useState(s||null),[l,v]=n.useState(!1),[D,L]=n.useState(!1),[T,U]=n.useState(!1),[W,_]=n.useState(null);n.useEffect(()=>{const d=setInterval(()=>{var y,h,b;(b=(h=(y=window.google)==null?void 0:y.maps)==null?void 0:h.places)!=null&&b.PlaceAutocompleteElement&&(U(!0),clearInterval(d))},100);return()=>clearInterval(d)},[]),n.useEffect(()=>()=>{te=!1,re=!1},[]);const M=async(d,y)=>{try{const{data:h}=await X.get("/api/delivery/service-area/",{params:{lat:d,lng:y},timeout:1e4});return h}catch(h){return console.error("Service area check failed:",h),{served:!0}}},O=async()=>{var d;try{const h=(d=(await X.get("/api/orders/zippy/pickup-time/",{timeout:15e3})).data)==null?void 0:d.pickup_time;if(!h)throw new Error("No time slots available");return{value:h.value,label:h.label||h.value,isFallback:!1}}catch(y){return console.error("Zippy API Error - Using fallback:",y),null}},H=async(d,y,h)=>{var b;try{const k=await X.get("/api/orders/zippy/quote/",{params:{lat:d,lng:y,pickup_time:h||void 0},timeout:15e3}),w=Number((b=k.data)==null?void 0:b.price);if(w>0)return w;throw new Error("No pricing data available")}catch(k){return console.error("Zippy Pricing API Error - Using fallback price:",k),50}},ie=n.useCallback(async(d,y)=>new Promise((h,b)=>{var z,S;if(!((S=(z=window.google)==null?void 0:z.maps)!=null&&S.Geocoder)){b(new Error("Geocoder not available"));return}const k=new window.google.maps.Geocoder,w={lat:d,lng:y};k.geocode({location:w},(E,I)=>{I==="OK"&&E&&E.length>0?h(E):b(new Error(`Geocoding failed: ${I}`))})}),[]),ee=n.useCallback(async d=>{var h,b;const y=d.placePrediction||((h=d.detail)==null?void 0:h.placePrediction);if(!y){J.error("Location selection failed: Incomplete event data."),u(null),f(null),o(null,t);return}try{v(!0),f(null),_(null);const k=await y.toPlace();if(await k.fetchFields({fields:["displayName","formattedAddress","location"]}),!(k!=null&&k.formattedAddress)||!(k!=null&&k.location)){J.error("Selected location details are incomplete."),u(null),o(null,t),v(!1);return}let w=r,z="";const S=k.location.lat(),E=k.location.lng();try{const K=await ie(S,E);for(const j of K){const B=j.address_components.find(q=>q.types.includes("locality"));!z&&B&&(z=B.long_name)}for(const j of K){const B=j.address_components.find(R=>R.types.includes("administrative_area_level_1")),q=j.address_components.find(R=>R.types.includes("locality")),de=j.address_components.find(R=>R.types.includes("administrative_area_level_2"));if(B){w=B.long_name;break}else if(q){w=q.long_name;break}else if(de){w=de.long_name;break}}if(!w&&k.formattedAddress){const j=k.formattedAddress.split(",");j.length>1&&(w=(b=j[j.length-2])==null?void 0:b.trim())}}catch(K){console.error("Geocoding error:",K)}const I=await M(S,E);if(I&&I.served===!1){u(null),f(null),o(null,t),_({city:z||w||"",address:k.formattedAddress,lat:S,lng:E,message:I.message}),v(!1);return}const C=await O(),oe=C===null;oe?(L(!0),te||(te=!0)):L(!1);const le=await H(S,E,C==null?void 0:C.value);le===50&&oe&&!re&&(re=!0);const ce={address:k.formattedAddress,name:k.displayName||k.formattedAddress,region:w,cost:le,pickupTime:(C==null?void 0:C.value)||null,lat:S,lng:E,place_id:k.place_id,usingFallback:oe};u(ce),o(ce,t),f(C)}catch(k){console.error("Error processing location:",k),J.error("Failed to process location. Please try again."),u(null),f(null),o(null,t)}finally{v(!1)}},[o,t,r,f,ie]);n.useEffect(()=>{var y,h,b,k;if(!T||!g.current)return;if(!((b=(h=(y=window.google)==null?void 0:y.maps)==null?void 0:h.places)!=null&&b.PlaceAutocompleteElement)){J.error("Location services unavailable. Please check API key.");return}m.current&&((k=g.current)!=null&&k.contains(m.current))&&g.current.removeChild(m.current);const d=new window.google.maps.places.PlaceAutocompleteElement({types:["address"],includedRegionCodes:["gh"],locationBias:{center:He,radius:4e4}});return m.current=d,g.current.innerHTML="",d.placeholder=e||"Search for a place",d.style.width="100%",d.style.minHeight="54px",d.style.border="1.5px solid #D9DFD7",d.style.borderRadius="2px",d.style.background="#fff",d.style.colorScheme="light",d.style.fontFamily='"League Spartan", system-ui, sans-serif',g.current.appendChild(d),d.addEventListener("gmp-select",ee),c&&s&&(d.value=c,u(s)),()=>{var w;d&&d.removeEventListener("gmp-select",ee),(w=g.current)!=null&&w.contains(d)&&g.current.removeChild(d)}},[T,ee,c,s,e]);const se=()=>{_(null),u(null),f(null),o(null,t),m.current&&(m.current.value="")},ge=d=>{if(!d)return"";const[y,h]=d.split("-"),b=k=>{try{const[w,z]=k.split(":");return new Date(2e3,0,1,parseInt(w),parseInt(z)).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:!0})}catch{return k}};return`${b(y)} - ${b(h)}`},me=()=>x?t==="delivery":t==="pickup",xe=()=>{var w;if(!i||i===null)return null;const[d]=i==null?void 0:i.value.split(", "),y=((w=i==null?void 0:i.value.split(", ")[1])==null?void 0:w.replace(" - ","-"))||(i==null?void 0:i.value),h=ge(y);let b="",k="";try{const z=new Date(d+"T00:00:00"),S=new Date,E=new Date(S);E.setDate(E.getDate()+1),S.setHours(0,0,0,0),E.setHours(0,0,0,0),z.setHours(0,0,0,0);const I=z.toDateString();if(I===S.toDateString())b="Today";else if(I===E.toDateString())b="Tomorrow";else{const C={month:"short",day:"numeric"};b=new Intl.DateTimeFormat("en-US",C).format(z)}k=new Intl.DateTimeFormat("en-US",{weekday:"long"}).format(z)}catch(z){console.error("Date parsing error in pickup time:",z),b="The Soonest",k=""}return a.jsxs(G.div,{className:"kkco-when",initial:{opacity:0,y:6},animate:{opacity:1,y:0},exit:{opacity:0},children:["Earliest pickup: ",a.jsxs("b",{children:[b,k?` (${k})`:"",", ",h]}),a.jsx("small",{children:"The first hour-long window our rider can come."})]},"pickuptime")};return T?a.jsxs("div",{className:"relative kkco-vars",children:[a.jsx("div",{ref:g,className:"w-full place-autocomplete-input-container",onFocus:p}),a.jsx(ve,{children:l?a.jsxs(G.p,{className:"kkco-placeholder",style:{display:"flex",alignItems:"center",justifyContent:"center",gap:10},initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},role:"status",children:[a.jsx("span",{className:"kkco-spin","aria-hidden":"true"})," Checking availability and price…"]},"loading"):A?a.jsxs(a.Fragment,{children:[a.jsx(Ue,{location:A,type:t,onClear:se},"location"),me()&&xe()]}):W?a.jsx(We,{place:W,onDismiss:se},"out-of-area"):a.jsx(G.p,{className:"kkco-placeholder",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:"Start typing, then pick your address from the list."},"placeholder")})]}):a.jsxs("div",{className:"kkco-vars",children:[a.jsx("div",{className:"kkco-skel","aria-hidden":"true"}),a.jsx("p",{className:"kkco-placeholder",children:"Loading address search…"})]})},Ke="AIzaSyAViQNRAKxGaJ-i6oTYKq4H9OF72p6P9sI";let ne=!1;const to=({children:o,onLoad:e})=>{var r;const t=n.useRef(!1);return n.useEffect(()=>{if(t.current)return;if(t.current=!0,window.google&&window.google.maps){ne=!0,e&&e();return}const p=setInterval(()=>{window.google&&window.google.maps&&(ne=!0,clearInterval(p),e&&e())},100);return setTimeout(()=>clearInterval(p),1e4),()=>clearInterval(p)},[e]),!ne&&!((r=window.google)!=null&&r.maps)?a.jsx(De,{apiKey:Ke,libraries:["places","geocoding"],onLoad:e,children:o}):a.jsx(a.Fragment,{children:o})};export{Je as A,eo as C,to as G,oo as P,Xe as a,Qe as b,Ve as c,Ze as d,Ye as e,Ne as f,$e as m,ue as u};
