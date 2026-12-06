import{n as e,r as t}from"./rolldown-runtime-XKyaHtl9.js";import{a as n,f as r,n as i,o as a,p as o,r as s}from"./motion-jP3yDm3S.js";import{C as c,P as l,a as u,g as d,m as f,r as p,t as m,v as h}from"./visualizerModes-Btrxds7I.js";import{N as g,U as _,_ as v,a as y,h as b,j as x,k as S,l as C,r as w,x as T}from"./lucide-icons-C0kIgqmf.js";import{n as E,o as D,r as O,t as k}from"./db-BtH8rs0L.js";import{C as ee,D as A,E as j,N as te,O as ne,S as re,T as ie,X as M,a as ae,d as oe,f as se,g as ce,l as le,n as N,p as ue,r as P,s as de,t as F,u as fe,v as pe}from"./panelRows-L9tSm-Ag.js";import{n as me,r as he,t as I}from"./colorMix-08vn8-lY.js";import{n as ge,r as _e,t as ve}from"./storagePrimitives-DxF9As4u.js";import{n as ye}from"./beatEffects-nj-_E0MS.js";import{t as be}from"./preload-helper-BDPrMDWa.js";import{i as xe,n as Se,r as Ce,s as we,t as Te}from"./lucideIconResolver-C82-f_Vl.js";import{t as L}from"./defineProperty-BbfpZ9Tg.js";import{C as Ee,S as De,m as Oe,n as ke,w as Ae}from"./beatFxLive-DeN1JGcm.js";import"./appPlaybackHelpers-O7iVE6q-.js";var R=r(),z=t(o(),1),je=e=>{let t=new Set;return{subscribe:e=>(t.add(e),()=>t.delete(e)),notify:()=>{t.forEach(t=>{try{t()}catch(t){console.warn(`[Folium] ${e} failed`,t)}})}}},Me=e=>{let t=(0,z.useRef)(null);return t.current!=null||(t.current=je(e)),t.current},Ne=(e,t)=>{let n=(0,z.useRef)(!1);(0,z.useEffect)(()=>{n.current?e.notify():n.current=!0},t)},Pe=/^[a-z0-9][a-z0-9-]*$/,Fe=(e,t)=>`${e}:${t}`,Ie=(e,t={})=>{let n=new Map,r=je(`${e} listener`),i=Object.freeze([]),a=()=>{i=Object.freeze(Array.from(n.values())),r.notify()},o=r=>{let i=n.get(r);if(i){n.delete(r);try{var o;(o=t.onRemove)==null||o.call(t,i)}catch(t){console.warn(`[Folium] ${e}: removing ${r} failed`,t)}a()}};return{name:e,register:(r,i)=>{if(!i||typeof i!=`object`||typeof i.id!=`string`||!Pe.test(i.id))throw Error(`[Folium] ${e}.register: id must match /^[a-z0-9][a-z0-9-]*$/`);let s=Fe(r,i.id);if(n.has(s))throw Error(`[Folium] ${e}.register: duplicate id "${s}"`);let c=t.validate?t.validate(i,{modId:r,id:s}):i,l={id:s,modId:r,name:i.id,def:c};n.set(s,l);try{var u;(u=t.onAdd)==null||u.call(t,l)}catch(e){throw n.delete(s),e}return a(),Object.freeze({id:s,unregister:()=>{n.get(s)===l&&o(s)}})},unregister:o,unregisterAll:e=>{Array.from(n.values()).filter(t=>t.modId===e).forEach(e=>o(e.id))},get:e=>{var t;return(t=n.get(e))==null?null:t},list:()=>i,subscribe:r.subscribe}},Le=e=>(0,z.useSyncExternalStore)(e.subscribe,e.list,e.list),Re=e=>Symbol.iterator in e,ze=e=>`entries`in e,Be=(e,t)=>{let n=e instanceof Map?e:new Map(e.entries()),r=t instanceof Map?t:new Map(t.entries());if(n.size!==r.size)return!1;for(let[e,t]of n)if(!r.has(e)||!Object.is(t,r.get(e)))return!1;return!0},Ve=(e,t)=>{let n=e[Symbol.iterator](),r=t[Symbol.iterator](),i=n.next(),a=r.next();for(;!i.done&&!a.done;){if(!Object.is(i.value,a.value))return!1;i=n.next(),a=r.next()}return!!i.done&&!!a.done};function He(e,t){return Object.is(e,t)?!0:typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)?!1:Re(e)&&Re(t)?ze(e)&&ze(t)?Be(e,t):Ve(e,t):Be({entries:()=>Object.entries(e)},{entries:()=>Object.entries(t)})}function Ue(e){let t=z.useRef(void 0);return n=>{let r=e(n);return He(t.current,r)?t.current:t.current=r}}var We=e=>e,Ge={id:`bg-common`,titleKey:`options.visualizerBackgroundModeCommon`},Ke={id:`bg-common-cover`,titleKey:`options.previewCoverBackgroundSettings`},qe=({config:e,actions:t,t:n,onSliderPointerDown:r,onSliderCommit:i})=>{var a,o,s,c;let l=e==null?void 0:e.common,u=t==null?void 0:t.common,d=(a=l==null?void 0:l.useCoverColorBg)!=null&&a;return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(A,{def:Ge,bare:!0,children:[(0,R.jsx)(N,{label:n(`options.disableVisualizerVignette`),note:n(`options.disableVisualizerVignetteDesc`),checked:(o=l==null?void 0:l.disableVignette)!=null&&o,onChange:e=>{var t;return u==null||(t=u.onDisableVignetteChange)==null?void 0:t.call(u,e)}}),(0,R.jsx)(N,{label:n(`options.disableVisualizerGeometricBackground`),note:n(`options.disableVisualizerGeometricBackgroundDesc`),checked:(s=l==null?void 0:l.disableGeometricBackground)!=null&&s,onChange:e=>{var t;return u==null||(t=u.onDisableGeometricChange)==null?void 0:t.call(u,e)}})]}),(0,R.jsxs)(A,{def:Ke,children:[(0,R.jsx)(N,{label:n(`theme.addCoverColor`),note:n(`options.coverColorBackgroundDesc`),checked:d,onChange:e=>{var t;return u==null||(t=u.onCoverColorChange)==null?void 0:t.call(u,e)}}),(0,R.jsx)(j,{when:d,children:(0,R.jsx)(F,{sub:!0,label:n(`options.previewCoverBackgroundOpacity`),value:(c=l==null?void 0:l.opacity)==null?.75:c,min:0,max:1,step:.05,format:P,onChange:e=>{var t;return u==null||(t=u.onOpacityChange)==null?void 0:t.call(u,e)},onDragStart:r,onDragEnd:i})})]})]})},Je=`data-picture-arriving`,Ye=(0,z.createContext)(null),Xe=()=>{let e=(0,z.useContext)(Ye);return(0,z.useLayoutEffect)(()=>{e==null||e.claim()},[e]),(0,z.useCallback)(()=>e==null?void 0:e.drawn(),[e])},Ze=(0,z.createContext)(!1),Qe=()=>(0,z.useContext)(Ze),$e=e=>Math.max(0,Math.min(1,e)),et=(e,t)=>t>=1?1:$e((e-t)/(1-t)),tt=e=>1-(1-e)**3,nt=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),rt=(e,t,n)=>{let r=e.join(`|`),i=(0,z.useMemo)(()=>r.split(`|`),[r]),[a,o]=(0,z.useState)(i),s=(0,z.useRef)(i);return(0,z.useEffect)(()=>{var e;let r=s.current,a=e=>{s.current=e,o(e)};if(nt(r,i))return;if(t<=0||r.length!==i.length){a(i);return}let c=e=>e>=1?i:i.map((t,n)=>me(r[n],t,e)),l=(e=n==null?void 0:n.get())==null?1:e;if(n&&l<1)return n.on(`change`,e=>a(c(et(e,l))));let u=performance.now(),d=0,f=e=>{let n=Math.min(1,(e-u)/t);a(c(n>=1?1:tt(n))),n<1&&(d=requestAnimationFrame(f))};return d=requestAnimationFrame(f),()=>cancelAnimationFrame(d)},[i,t,n]),t<=0?i:a},it=24,at=96,ot=()=>{if(typeof navigator>`u`)return!1;let e=navigator.userAgent,t=/iPad|iPhone|iPod/i.test(e)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1,n=/WebKit/i.test(e),r=/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|YaBrowser|GSA/i.test(e);return t&&n&&!r},st=e=>new Promise(t=>{if(typeof document>`u`){t(null);return}let n=new Image;n.crossOrigin=`anonymous`,n.decoding=`async`,n.onload=()=>{try{let e=document.createElement(`canvas`),r=document.createElement(`canvas`);e.width=it,e.height=it,r.width=at,r.height=at;let i=e.getContext(`2d`),a=r.getContext(`2d`);if(!i||!a){t(null);return}let o=n.naturalWidth||n.width,s=n.naturalHeight||n.height,c=Math.min(o,s),l=Math.max(0,(o-c)/2),u=Math.max(0,(s-c)/2);i.imageSmoothingEnabled=!0,i.imageSmoothingQuality=`high`,i.drawImage(n,l,u,c,c,0,0,it,it),a.imageSmoothingEnabled=!0,a.imageSmoothingQuality=`high`,a.globalAlpha=1,a.drawImage(e,0,0,it,it,0,0,at,at),[{x:-8,y:-8,size:112,alpha:.22},{x:6,y:0,size:at,alpha:.14},{x:0,y:6,size:at,alpha:.14}].forEach(({x:t,y:n,size:r,alpha:i})=>{a.globalAlpha=i,a.drawImage(e,0,0,it,it,t,n,r,r)}),a.globalAlpha=1,t(r.toDataURL(`image/jpeg`,.72))}catch(e){console.warn(`[FluidBackground] Failed to build soft focus cover`,e),t(null)}},n.onerror=()=>t(null),n.src=e}),ct=320,lt=640,ut=1e3,dt=(e,t)=>{var n;e.fillStyle=`#000`,e.fillStyle=t;let r=String(e.fillStyle),[i,a,o]=r.startsWith(`#`)?[1,3,5].map(e=>parseInt(r.slice(e,e+2),16)):(n=r.match(/[\d.]+/g))==null?[`0`,`0`,`0`]:n;return[r,`rgba(${i}, ${a}, ${o}, 0)`]},ft=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n},pt=e=>{typeof ImageBitmap<`u`&&e instanceof ImageBitmap&&e.close()},mt=e=>new Promise((t,n)=>{let r=new Image;r.decoding=`async`,r.onload=()=>t(r),r.onerror=()=>n(Error(`cover failed to load`)),r.src=e}),ht=(e,t)=>{let n=e.naturalWidth||e.width||1,r=e.naturalHeight||e.height||1,i=Math.max(1,Math.round(n*t)),a=Math.max(1,Math.round(r*t)),o=ft(i,a),s=o.getContext(`2d`);return s&&(s.imageSmoothingEnabled=!0,s.imageSmoothingQuality=`high`,s.drawImage(e,0,0,i,a)),o},gt=e=>{let t=Math.min(1,lt/Math.max(e.naturalWidth,e.naturalHeight));return typeof createImageBitmap==`function`?createImageBitmap(e,{resizeWidth:Math.max(1,Math.round(e.naturalWidth*t)),resizeHeight:Math.max(1,Math.round(e.naturalHeight*t)),resizeQuality:`high`}).catch(()=>createImageBitmap(e).catch(()=>ht(e,t))):Promise.resolve(ht(e,t))},_t=null,vt=()=>{if(_t!==null)return _t;try{let e=ft(4,1).getContext(`2d`,{willReadFrequently:!0});!e||typeof e.filter!=`string`?_t=!1:(e.filter=`blur(1px)`,e.fillStyle=`#fff`,e.fillRect(2,0,1,1),_t=e.getImageData(1,0,1,1).data[3]>0)}catch{_t=!1}return _t},yt=(e,t)=>{let{width:n,height:r}=e,i=n/Math.max(1,t*2.5),a=[],o=n,s=r;for(;o/2>=i&&o>2&&s>2;)o=Math.ceil(o/2),s=Math.ceil(s/2),a.push([o,s]);let c=[...a,...a.slice(0,-1).reverse(),[n,r]],l=e;for(let[e,t]of c){let n=ft(e,t),r=n.getContext(`2d`);if(!r)return l;r.imageSmoothingEnabled=!0,r.imageSmoothingQuality=`high`,r.drawImage(l,0,0,e,t),l=n}return l},bt=(e,t,n,r)=>{let i=ft(t,n),a=i.getContext(`2d`);if(!a)return null;let o=Math.max(t/e.width,n/e.height)*1.5,s=e.width*o,c=e.height*o,l=60*t/r,u=vt();return u&&(a.filter=`blur(${l}px)`),a.imageSmoothingEnabled=!0,a.imageSmoothingQuality=`high`,a.drawImage(e,(t-s)/2,(n-c)/2,s,c),u?i:yt(i,l)},xt=(e,t,n,r)=>{let i=e.getContext(`2d`);if(!i)return;let{width:a,height:o}=e;if(i.clearRect(0,0,a,o),!t)return;i.drawImage(t,0,0,a,o);let s=Math.hypot(a,o),c=a*o/s,l=o/s*c,u=a/s*c,d=i.createLinearGradient(a/2-l,o/2-u,a/2+l,o/2+u),[f,p]=dt(i,n),[m,h]=dt(i,r);d.addColorStop(0,f),d.addColorStop(.5,p),d.addColorStop(.5,h),d.addColorStop(1,m),i.globalCompositeOperation=`overlay`,i.globalAlpha=.4,i.fillStyle=d,i.fillRect(0,0,a,o),i.globalCompositeOperation=`source-over`,i.globalAlpha=1},St=({image:e,primaryColor:t,secondaryColor:n,onDrawn:r})=>{let i=(0,z.useRef)(null),[a,o]=(0,z.useState)(null);(0,z.useLayoutEffect)(()=>{let e=i.current;if(!e)return;let t=()=>{let t=e.clientWidth,n=e.clientHeight;o(e=>e&&e.width===t&&e.height===n?e:{width:t,height:n})};if(t(),typeof ResizeObserver>`u`)return window.addEventListener(`resize`,t),window.addEventListener(`orientationchange`,t),()=>{window.removeEventListener(`resize`,t),window.removeEventListener(`orientationchange`,t)};let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let s=(0,z.useRef)(r);(0,z.useLayoutEffect)(()=>{s.current=r});let c=(0,z.useRef)(!1),l=(0,z.useRef)(null);return(0,z.useLayoutEffect)(()=>{let r=i.current;if(!r||!a)return;if(a.width>0&&a.height>0){var o;let i=Math.max(1,Math.round(ct*a.height/a.width));(r.width!==ct||r.height!==i)&&(r.width=ct,r.height=i);let s=l.current;e?s&&s.image===e&&s.width===r.width&&s.height===r.height&&s.cssWidth===a.width||(s={image:e,width:r.width,height:r.height,cssWidth:a.width,canvas:bt(e,r.width,r.height,a.width)}):s=null,l.current=s,xt(r,(o=s==null?void 0:s.canvas)==null?null:o,t,n)}if(c.current)return;let u=requestAnimationFrame(()=>{c.current=!0,s.current()});return()=>cancelAnimationFrame(u)},[a,e,t,n]),(0,R.jsx)(`canvas`,{ref:i,"aria-hidden":`true`,className:`absolute inset-0 w-full h-full`})},Ct=(0,z.memo)(({coverUrl:e,theme:t})=>{var r;let i=(0,z.useMemo)(ot,[]),[a,o]=(0,z.useState)(null),[s,c]=rt([t.primaryColor,t.secondaryColor],ut);(0,z.useEffect)(()=>{let t=!1;return!i||!e?(o(null),()=>{t=!0}):(o(null),st(e).then(e=>{t||o(e)}),()=>{t=!0})},[e,i]);let l=Xe(),u=(0,z.useRef)(0),[d,f]=(0,z.useState)([]),[p,m]=(0,z.useState)(()=>new Set),h=(0,z.useRef)(new Set);(0,z.useEffect)(()=>{let e=new Set(d.map(e=>e.image));h.current.forEach(t=>{e.has(t)||(pt(t),h.current.delete(t))})},[d]),(0,z.useEffect)(()=>()=>{h.current.forEach(e=>pt(e)),h.current.clear()},[]),(0,z.useEffect)(()=>{if(i)return;if(!e){f([]);return}let t=!1;return mt(e).then(gt).then(n=>{t?pt(n):(h.current.add(n),f(t=>{let r=t[t.length-1];return r&&r.sourceCover===e?t:(u.current+=1,[...r?[r]:[],{image:n,sourceCover:e,key:u.current}])}))},()=>{t||(f(t=>t.length>0?t:(u.current+=1,[{image:null,sourceCover:e,key:u.current}])),l())}),()=>{t=!0}},[e,i,l]);let g=Qe(),_=(0,z.useRef)(g);(0,z.useLayoutEffect)(()=>{_.current=g});let[v,y]=(0,z.useState)(null);(0,z.useEffect)(()=>{(!e||i)&&l()},[e,i,l]);let b=(0,z.useCallback)(e=>{_.current&&y(e),m(t=>t.has(e)?t:new Set(t).add(e)),l()},[l]),[x,S]=(0,z.useState)(null),C=d[d.length-1],w=!!e&&!i&&!(C&&C.sourceCover===e&&C.key===x),T=i?(r=a==null?e:a)==null?null:r:null,E=i&&!!a,D=(0,z.useMemo)(()=>({transform:`scale(${E?1.28:1.2}) translateZ(0)`,opacity:E?.94:.3,willChange:`transform, opacity`,backfaceVisibility:`hidden`,WebkitBackfaceVisibility:`hidden`}),[E]);return(0,R.jsxs)(`div`,{className:`absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0`,style:{isolation:`isolate`,contain:`paint`,transform:`translateZ(0)`},...w?{[Je]:``}:{},children:[e?(0,R.jsxs)(R.Fragment,{children:[i?(0,R.jsx)(`img`,{src:T==null?e:T,alt:``,"aria-hidden":`true`,draggable:!1,decoding:`async`,className:`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out`,style:D}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{className:`absolute inset-0 w-full h-full transition-colors duration-1000`,style:{backgroundColor:t.backgroundColor,opacity:.8}}),d.map((e,t)=>{let r=t===d.length-1,i=p.has(e.key);return(0,R.jsx)(n.div,{className:`absolute inset-0 w-full h-full`,style:{willChange:`opacity`},initial:{opacity:+!r},animate:{opacity:r&&!i?0:1},transition:{duration:e.key===v?0:1.5,ease:`easeInOut`},onAnimationComplete:()=>{r&&i&&(f(t=>t.filter(t=>t.key===e.key)),m(t=>t.has(e.key)?new Set([e.key]):t),S(e.key))},children:(0,R.jsx)(St,{image:e.image,primaryColor:s,secondaryColor:c,onDrawn:()=>b(e.key)})},e.key)})]}),i&&(0,R.jsxs)(R.Fragment,{children:[!E&&(0,R.jsx)(`img`,{src:e,alt:``,"aria-hidden":`true`,draggable:!1,decoding:`async`,className:`absolute inset-0 w-full h-full object-cover`,style:{transform:`scale(1.36) translateZ(0)`,opacity:.12,willChange:`transform, opacity`,backfaceVisibility:`hidden`,WebkitBackfaceVisibility:`hidden`}}),(0,R.jsx)(`div`,{className:`absolute inset-0 w-full h-full`,style:{backgroundColor:t.backgroundColor,opacity:.28}}),(0,R.jsx)(`div`,{className:`absolute inset-0 w-full h-full`,style:{background:`radial-gradient(circle at 20% 20%, ${t.accentColor}55 0%, transparent 42%), radial-gradient(circle at 80% 28%, ${t.secondaryColor}50 0%, transparent 44%), radial-gradient(circle at 50% 78%, ${t.primaryColor}28 0%, transparent 52%)`,opacity:E?.52:.7}})]})]}):(0,R.jsx)(`div`,{className:`absolute inset-0 w-full h-full transition-colors duration-1000`,style:{backgroundColor:t.backgroundColor,opacity:.8}}),(!e||i||C&&!C.image)&&(0,R.jsx)(`div`,{className:`absolute inset-0 w-full h-full`,style:{background:`linear-gradient(to bottom right, ${s}, transparent, ${c})`,opacity:i?.2:.4,mixBlendMode:i?`normal`:`overlay`}})]})},(e,t)=>{if(e.coverUrl!==t.coverUrl)return!1;let n=e.theme,r=t.theme;return n.backgroundColor===r.backgroundColor&&n.primaryColor===r.primaryColor&&n.secondaryColor===r.secondaryColor}),wt=e=>{var t;let n=(t=e==null?void 0:e.join(`
`))==null?``:t;return(0,z.useEffect)(()=>{n&&Ce(n.split(`
`))},[n]),(0,z.useSyncExternalStore)(we,Te,Te)},Tt=e=>{switch(e.type){case`circle`:return`bass`;case`square`:return`lowMid`;case`triangle`:return`mid`;case`cross`:return`treble`;default:return`default`}},Et=e=>e===`triangle`?`polygon(50% 0%, 0% 100%, 100% 100%)`:e===`cross`?`polygon(20% 0%, 0% 20%, 30% 50%, 0% 80%, 20% 100%, 50% 70%, 80% 100%, 100% 80%, 70% 50%, 100% 20%, 80% 0%, 50% 30%)`:`none`,Dt=(e,t)=>{let n=(e.type===`circle`||e.type===`square`)&&!e.filled;return{border:n?`1px solid ${t.secondaryColor}`:`none`,backgroundColor:n?`transparent`:t.secondaryColor,borderRadius:e.type===`circle`?`50%`:`0%`,opacity:e.opacity,clipPath:Et(e.type)}},Ot=e=>({left:`${e.initialX}%`,top:`${e.initialY}%`,width:e.size,height:e.size,animationDuration:`${e.duration}s`,animationDelay:`${e.delay}s`,"--geometric-dir":e.reverse?-1:1,"--geometric-rotate":`${e.initialRotation}deg`}),kt=(e,t)=>{if(e.iconSlot===null||t.length===0)return null;let n=t[Math.floor(e.iconSlot*t.length)];return Se(n)===`loading`?`loading`:xe(n)},At=({disabled:e=!1})=>e?null:(0,R.jsx)(`div`,{className:`absolute inset-0 pointer-events-none`,style:{background:`radial-gradient(circle, transparent 40%, rgba(0,0,0,0.6) 100%)`}}),jt=({theme:e,audioPower:t,audioBands:r,shapes:a,particles:o,hideShapes:c,disableVignette:l,paused:u})=>{let d=e=>{let n=i(e||t,{stiffness:300,damping:30});return s(n,[10,200],[.95,1.45])},f={bass:d(r==null?void 0:r.bass),lowMid:d(r==null?void 0:r.lowMid),mid:d(r==null?void 0:r.mid),vocal:d(r==null?void 0:r.vocal),treble:d(r==null?void 0:r.treble),default:d(t)},p=e.lyricsIcons||[];return(0,R.jsxs)(`div`,{className:u?`absolute inset-0 geometric-paused`:`absolute inset-0`,children:[!c&&(0,R.jsxs)(n.div,{className:`absolute inset-0`,children:[a.map(t=>{let r=kt(t,p),i=r===`loading`?null:r;return(0,R.jsxs)(`div`,{className:`absolute geometric-drift`,style:Ot(t),children:[(0,R.jsx)(n.div,{className:`w-full h-full transition-[color,background-color,border-color,opacity] duration-1000`,style:{...Dt(t,e),...r===null?{}:{opacity:0},scale:f[Tt(t)]}}),t.iconSlot!==null&&(0,R.jsx)(`div`,{className:`absolute inset-0 transition-opacity duration-1000`,style:{opacity:+!!i},children:(0,R.jsx)(n.div,{className:`w-full h-full flex items-center justify-center geometric-pulse transition-colors duration-1000`,style:{color:e.secondaryColor,scale:f.vocal,animationDuration:`${t.duration*.5}s`,animationDelay:`${t.delay}s`,"--geometric-peak":t.opacity*3},children:i&&(0,R.jsx)(i,{size:t.size,strokeWidth:1,absoluteStrokeWidth:!0})})})]},t.id)}),o.map(t=>(0,R.jsx)(`div`,{className:`absolute rounded-full geometric-rise transition-colors duration-1000`,style:{backgroundColor:e.accentColor,width:t.size,height:t.size,left:`${t.left}%`,top:`${t.top}%`,animationDuration:`${t.duration}s`,animationDelay:`${t.delay}s`,"--geometric-peak":t.opacity}},`p-${t.id}`))]}),(0,R.jsx)(At,{disabled:l})]})},Mt=({theme:e,audioPower:t,audioBands:r,seed:i,hideShapes:a=!1,disableVignette:o=!1,paused:s=!1})=>{wt(e.lyricsIcons);let c=(0,z.useMemo)(()=>{let e=[`circle`,`square`,`triangle`,`cross`],t=0;return Array.from({length:15}).map((n,r)=>{let i=t<6&&Math.random()>.7?Math.random():null;return i!==null&&(t+=1),{id:r,type:e[Math.floor(Math.random()*e.length)],iconSlot:i,initialX:Math.random()*100,initialY:Math.random()*100,size:40+Math.random()*100,duration:i===null?30+Math.random()*30:20+Math.random()*20,delay:Math.random()*5,opacity:.11+Math.random()*.08,reverse:Math.random()>.5,filled:Math.random()<.3,initialRotation:Math.random()*360}})},[i]),l=(0,z.useMemo)(()=>Array.from({length:20}).map((e,t)=>({id:t,size:Math.random()*4+1,left:Math.random()*100,top:Math.random()*100,opacity:Math.random()*.3,duration:15+Math.random()*20,delay:Math.random()*10})),[i]);return(0,R.jsx)(n.div,{className:`absolute inset-0`,initial:!1,animate:{opacity:1},exit:{opacity:0},transition:{duration:.6,ease:`easeInOut`},children:(0,R.jsx)(jt,{theme:e,audioPower:t,audioBands:r,shapes:c,particles:l,hideShapes:a,disableVignette:o,paused:s})})},Nt=z.memo(e=>{var t;let n=String((t=e.seed)==null?`default`:t);return(0,R.jsx)(`div`,{className:`absolute inset-0 overflow-hidden pointer-events-none`,children:(0,R.jsx)(a,{mode:`sync`,children:(0,R.jsx)(Mt,{...e},n)})})},(e,t)=>{var n,r,i;if(e.seed!==t.seed||e.audioPower!==t.audioPower||e.hideShapes!==t.hideShapes||e.disableVignette!==t.disableVignette||e.paused!==t.paused)return!1;let a=e.audioBands,o=t.audioBands;if(!a!=!o)return!1;let s=!0;if(a&&o&&(s=a.bass===o.bass&&a.lowMid===o.lowMid&&a.mid===o.mid&&a.vocal===o.vocal&&a.treble===o.treble),!s)return!1;let c=e.theme,l=t.theme,u=c.backgroundColor===l.backgroundColor&&c.primaryColor===l.primaryColor&&c.secondaryColor===l.secondaryColor&&c.accentColor===l.accentColor,d=!!(c.lyricsIcons===l.lyricsIcons||((n=c.lyricsIcons)==null?void 0:n.length)===((r=l.lyricsIcons)==null?void 0:r.length)&&(i=c.lyricsIcons)!=null&&i.every((e,t)=>{var n;return e===((n=l.lyricsIcons)==null?void 0:n[t])}));return u&&d}),Pt=e({default:()=>Ft}),Ft=We({mode:`common`,order:10,labelKey:`options.visualizerBackgroundModeCommon`,labelFallback:`Common`,glyph:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`path`,{d:`M4 17l5-8 5 8z`}),(0,R.jsx)(`circle`,{cx:`17.5`,cy:`8.5`,r:`3`,opacity:`0.55`})]}),command:{title:`Background: Common`,description:`Switch background to general layout`,keywords:[`background general`,`common`,`general`,`通用背景`,`ty`,`背景切换到 通用`,`背景切换到通用`]},song:({config:e,coverUrl:t,seed:n,staticMode:r})=>{var i;return[r||n==null?null:n,e!=null&&(i=e.common)!=null&&i.useCoverColorBg?t==null?null:t:null]},render:({config:e,theme:t,coverUrl:n,audioPower:r,audioBands:i,seed:a,staticMode:o,paused:s})=>{var c,l,u,d;let f=e==null?void 0:e.common,p=(c=f==null?void 0:f.useCoverColorBg)!=null&&c;return(0,R.jsxs)(R.Fragment,{children:[p&&(0,R.jsx)(`div`,{className:`absolute inset-0 z-0`,children:(0,R.jsx)(Ct,{coverUrl:n,theme:t})}),(0,R.jsx)(`div`,{className:`absolute inset-0 z-0 transition-all duration-1000`,style:{backgroundColor:t.backgroundColor,opacity:p?(l=f==null?void 0:f.opacity)==null?.75:l:1}}),!o&&(0,R.jsx)(`div`,{className:`absolute inset-0 z-0`,children:(0,R.jsx)(Nt,{theme:t,audioPower:r,audioBands:i,seed:a,hideShapes:(u=f==null?void 0:f.disableGeometricBackground)!=null&&u,disableVignette:(d=f==null?void 0:f.disableVignette)!=null&&d,paused:s})})]})},renderSettingsPanel:e=>(0,R.jsx)(qe,{...e}),renderQuickControls:({config:e,actions:t,t:n})=>{var r,i,a,o;let s=(r=e==null||(i=e.common)==null?void 0:i.useCoverColorBg)!=null&&r,c=!((a=e==null||(o=e.common)==null?void 0:o.disableVignette)!=null&&a);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(fe,{active:s,label:n(s?`theme.addCoverColor`:`theme.useDefaultColor`),onToggle:()=>{var e,n;return t==null||(e=t.common)==null||(n=e.onCoverColorChange)==null?void 0:n.call(e,!s)},children:(0,R.jsx)(x,{size:14})}),(0,R.jsx)(fe,{active:c,label:n(`options.visualizerVignette`),onToggle:()=>{var e,n;return t==null||(e=t.common)==null||(n=e.onDisableVignetteChange)==null?void 0:n.call(e,c)},children:(0,R.jsx)(_,{size:14})})]})},resetSettings:e=>{var t,n,r,i,a,o,s,c;e==null||(t=e.common)==null||(n=t.onOpacityChange)==null||n.call(t,.75),e==null||(r=e.common)==null||(i=r.onCoverColorChange)==null||i.call(r,!1),e==null||(a=e.common)==null||(o=a.onDisableVignetteChange)==null||o.call(a,!1),e==null||(s=e.common)==null||(c=s.onDisableGeometricChange)==null||c.call(s,!1)}}),It=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  #ifdef ADD_HELPERS
  v_responsiveHelperBox = uv;
  v_responsiveHelperBox *= responsiveBoxScale;
  v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
  #endif

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`,Lt=8294400,Rt=class{constructor(e,t,n,r,i=0,a=0,o=2,s=Lt,c=[]){var l;if(L(this,`parentElement`,void 0),L(this,`canvasElement`,void 0),L(this,`gl`,void 0),L(this,`program`,null),L(this,`uniformLocations`,{}),L(this,`fragmentShader`,void 0),L(this,`rafId`,null),L(this,`lastRenderTime`,0),L(this,`currentFrame`,0),L(this,`speed`,0),L(this,`currentSpeed`,0),L(this,`providedUniforms`,void 0),L(this,`mipmaps`,[]),L(this,`hasBeenDisposed`,!1),L(this,`resolutionChanged`,!0),L(this,`textures`,new Map),L(this,`minPixelRatio`,void 0),L(this,`maxPixelCount`,void 0),L(this,`isSafari`,Ht()),L(this,`uniformCache`,{}),L(this,`textureUnitMap`,new Map),L(this,`ownerDocument`,void 0),L(this,`initProgram`,()=>{let e=Bt(this.gl,It,this.fragmentShader);e&&(this.program=e)}),L(this,`setupPositionAttribute`,()=>{let e=this.gl.getAttribLocation(this.program,`a_position`),t=this.gl.createBuffer();this.gl.bindBuffer(this.gl.ARRAY_BUFFER,t),this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(e),this.gl.vertexAttribPointer(e,2,this.gl.FLOAT,!1,0,0)}),L(this,`setupUniforms`,()=>{let e={u_time:this.gl.getUniformLocation(this.program,`u_time`),u_pixelRatio:this.gl.getUniformLocation(this.program,`u_pixelRatio`),u_resolution:this.gl.getUniformLocation(this.program,`u_resolution`)};Object.entries(this.providedUniforms).forEach(([t,n])=>{if(e[t]=this.gl.getUniformLocation(this.program,t),n instanceof HTMLImageElement){let n=`${t}AspectRatio`;e[n]=this.gl.getUniformLocation(this.program,n)}}),this.uniformLocations=e}),L(this,`renderScale`,1),L(this,`parentWidth`,0),L(this,`parentHeight`,0),L(this,`parentDevicePixelWidth`,0),L(this,`parentDevicePixelHeight`,0),L(this,`devicePixelsSupported`,!1),L(this,`intersectionObserver`,null),L(this,`isInViewport`,!0),L(this,`resizeObserver`,null),L(this,`setupResizeObserver`,()=>{this.resizeObserver=new ResizeObserver(([e])=>{if(e!=null&&e.borderBoxSize[0]){var t;let n=(t=e.devicePixelContentBoxSize)==null?void 0:t[0];n!==void 0&&(this.devicePixelsSupported=!0,this.parentDevicePixelWidth=n.inlineSize,this.parentDevicePixelHeight=n.blockSize),this.parentWidth=e.borderBoxSize[0].inlineSize,this.parentHeight=e.borderBoxSize[0].blockSize}this.handleResize()}),this.resizeObserver.observe(this.parentElement)}),L(this,`setupIntersectionObserver`,()=>{let e=this.ownerDocument.defaultView;e!=null&&e.IntersectionObserver&&(this.intersectionObserver=new e.IntersectionObserver(([e])=>{var t;this.isInViewport=(t=e==null?void 0:e.isIntersecting)==null||t,this.updateCurrentSpeed()}),this.intersectionObserver.observe(this.parentElement))}),L(this,`handleVisualViewportChange`,()=>{var e;(e=this.resizeObserver)==null||e.disconnect(),this.setupResizeObserver()}),L(this,`handleResize`,()=>{var e,t;let n=0,r=0,i=Math.max(1,window.devicePixelRatio),a=(e=(t=visualViewport)==null?void 0:t.scale)==null?1:e;if(this.devicePixelsSupported){let e=Math.max(1,this.minPixelRatio/i);n=this.parentDevicePixelWidth*e*a,r=this.parentDevicePixelHeight*e*a}else{let e=Math.max(i,this.minPixelRatio)*a;if(this.isSafari){let t=Ut(this.ownerDocument);e*=Math.max(1,t)}n=Math.round(this.parentWidth)*e,r=Math.round(this.parentHeight)*e}let o=Math.sqrt(this.maxPixelCount)/Math.sqrt(n*r),s=Math.min(1,o),c=Math.round(n*s),l=Math.round(r*s),u=c/Math.round(this.parentWidth);(this.canvasElement.width!==c||this.canvasElement.height!==l||this.renderScale!==u)&&(this.renderScale=u,this.canvasElement.width=c,this.canvasElement.height=l,this.resolutionChanged=!0,this.gl.viewport(0,0,this.gl.canvas.width,this.gl.canvas.height),this.render(performance.now()))}),L(this,`render`,e=>{if(this.hasBeenDisposed)return;if(this.program===null){console.warn(`Tried to render before program or gl was initialized`);return}let t=e-this.lastRenderTime;this.lastRenderTime=e,this.currentSpeed!==0&&(this.currentFrame+=t*this.currentSpeed),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.useProgram(this.program),this.gl.uniform1f(this.uniformLocations.u_time,this.currentFrame*.001),this.resolutionChanged&&(this.gl.uniform2f(this.uniformLocations.u_resolution,this.gl.canvas.width,this.gl.canvas.height),this.gl.uniform1f(this.uniformLocations.u_pixelRatio,this.renderScale),this.resolutionChanged=!1),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.currentSpeed===0?this.rafId=null:this.requestRender()}),L(this,`requestRender`,()=>{this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=requestAnimationFrame(this.render)}),L(this,`setTextureUniform`,(e,t)=>{if(!t.complete||t.naturalWidth===0)throw Error(`Paper Shaders: image for uniform ${e} must be fully loaded`);let n=this.textures.get(e);n&&this.gl.deleteTexture(n),this.textureUnitMap.has(e)||this.textureUnitMap.set(e,this.textureUnitMap.size);let r=this.textureUnitMap.get(e);this.gl.activeTexture(this.gl.TEXTURE0+r);let i=this.gl.createTexture();this.gl.bindTexture(this.gl.TEXTURE_2D,i),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,t),this.mipmaps.includes(e)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR));let a=this.gl.getError();if(a!==this.gl.NO_ERROR||i===null){console.error(`Paper Shaders: WebGL error when uploading texture:`,a);return}this.textures.set(e,i);let o=this.uniformLocations[e];if(o){this.gl.uniform1i(o,r);let n=`${e}AspectRatio`,i=this.uniformLocations[n];if(i){let e=t.naturalWidth/t.naturalHeight;this.gl.uniform1f(i,e)}}}),L(this,`areUniformValuesEqual`,(e,t)=>e===t?!0:Array.isArray(e)&&Array.isArray(t)&&e.length===t.length?e.every((e,n)=>this.areUniformValuesEqual(e,t[n])):!1),L(this,`setUniformValues`,e=>{this.gl.useProgram(this.program),Object.entries(e).forEach(([e,t])=>{let n=t;if(t instanceof HTMLImageElement&&(n=`${t.src.slice(0,200)}|${t.naturalWidth}x${t.naturalHeight}`),this.areUniformValuesEqual(this.uniformCache[e],n))return;this.uniformCache[e]=n;let r=this.uniformLocations[e];if(!r)console.warn(`Uniform location for ${e} not found`);else if(t instanceof HTMLImageElement)this.setTextureUniform(e,t);else if(Array.isArray(t)){let n=null,i=null;if(t[0]!==void 0&&Array.isArray(t[0])){let r=t[0].length;if(t.every(e=>e.length===r))n=t.flat(),i=r;else{console.warn(`All child arrays must be the same length for ${e}`);return}}else n=t,i=n.length;switch(i){case 2:this.gl.uniform2fv(r,n);break;case 3:this.gl.uniform3fv(r,n);break;case 4:this.gl.uniform4fv(r,n);break;case 9:this.gl.uniformMatrix3fv(r,!1,n);break;case 16:this.gl.uniformMatrix4fv(r,!1,n);break;default:console.warn(`Unsupported uniform array length: ${i}`)}}else typeof t==`number`?this.gl.uniform1f(r,t):typeof t==`boolean`?this.gl.uniform1i(r,+!!t):console.warn(`Unsupported uniform type for ${e}: ${typeof t}`)})}),L(this,`getCurrentFrame`,()=>this.currentFrame),L(this,`setFrame`,e=>{this.currentFrame=e,this.lastRenderTime=performance.now(),this.render(performance.now())}),L(this,`setSpeed`,(e=1)=>{this.speed=e,this.updateCurrentSpeed()}),L(this,`updateCurrentSpeed`,()=>{this.setCurrentSpeed(this.ownerDocument.hidden||!this.isInViewport?0:this.speed)}),L(this,`setCurrentSpeed`,e=>{this.currentSpeed=e,this.rafId===null&&e!==0&&(this.lastRenderTime=performance.now(),this.rafId=requestAnimationFrame(this.render)),this.rafId!==null&&e===0&&(cancelAnimationFrame(this.rafId),this.rafId=null)}),L(this,`setMaxPixelCount`,(e=Lt)=>{this.maxPixelCount=e,this.handleResize()}),L(this,`setMinPixelRatio`,(e=2)=>{this.minPixelRatio=e,this.handleResize()}),L(this,`setUniforms`,e=>{this.setUniformValues(e),this.providedUniforms={...this.providedUniforms,...e},this.render(performance.now())}),L(this,`handleDocumentVisibilityChange`,()=>{this.updateCurrentSpeed()}),L(this,`dispose`,()=>{var e;this.hasBeenDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.gl&&this.program&&(this.textures.forEach(e=>{this.gl.deleteTexture(e)}),this.textures.clear(),this.gl.deleteProgram(this.program),this.program=null,this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,null),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.getError()),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null),(e=visualViewport)==null||e.removeEventListener(`resize`,this.handleVisualViewportChange),this.ownerDocument.removeEventListener(`visibilitychange`,this.handleDocumentVisibilityChange),this.uniformLocations={},this.canvasElement.remove(),delete this.parentElement.paperShaderMount}),(e==null?void 0:e.nodeType)===1)this.parentElement=e;else throw Error(`Paper Shaders: parent element must be an HTMLElement`);if(this.ownerDocument=e.ownerDocument,!this.ownerDocument.querySelector(`style[data-paper-shader]`)){let e=this.ownerDocument.createElement(`style`);e.innerHTML=Vt,e.setAttribute(`data-paper-shader`,``),this.ownerDocument.head.prepend(e)}let u=this.ownerDocument.createElement(`canvas`);this.canvasElement=u,this.parentElement.prepend(u),this.fragmentShader=t,this.providedUniforms=n,this.mipmaps=c,this.currentFrame=a,this.minPixelRatio=o,this.maxPixelCount=s;let d=u.getContext(`webgl2`,r);if(!d)throw Error(`Paper Shaders: WebGL is not supported in this browser`);this.gl=d,this.initProgram(),this.setupPositionAttribute(),this.setupUniforms(),this.setUniformValues(this.providedUniforms),this.setupResizeObserver(),(l=visualViewport)==null||l.addEventListener(`resize`,this.handleVisualViewportChange),this.setupIntersectionObserver(),this.setSpeed(i),this.parentElement.setAttribute(`data-paper-shader`,``),this.parentElement.paperShaderMount=this,this.ownerDocument.addEventListener(`visibilitychange`,this.handleDocumentVisibilityChange)}};function zt(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.error(`An error occurred compiling the shaders: `+e.getShaderInfoLog(r)),e.deleteShader(r),null)):null}function Bt(e,t,n){let r=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT),i=r?r.precision:null;i&&i<23&&(t=t.replace(/precision\s+(lowp|mediump)\s+float;/g,`precision highp float;`),n=n.replace(/precision\s+(lowp|mediump)\s+float/g,`precision highp float`).replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,`$1 highp $3`));let a=zt(e,e.VERTEX_SHADER,t),o=zt(e,e.FRAGMENT_SHADER,n);if(!a||!o)return null;let s=e.createProgram();return s?(e.attachShader(s,a),e.attachShader(s,o),e.linkProgram(s),e.getProgramParameter(s,e.LINK_STATUS)?(e.detachShader(s,a),e.detachShader(s,o),e.deleteShader(a),e.deleteShader(o),s):(console.error(`Unable to initialize the shader program: `+e.getProgramInfoLog(s)),e.deleteProgram(s),e.deleteShader(a),e.deleteShader(o),null)):null}var Vt=`@layer paper-shaders {
  :where([data-paper-shader]) {
    isolation: isolate;
    position: relative;

    & canvas {
      contain: strict;
      display: block;
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      corner-shape: inherit;
    }
  }
}`;function Ht(){let e=navigator.userAgent.toLowerCase();return e.includes(`safari`)&&!e.includes(`chrome`)&&!e.includes(`android`)}function Ut(e){var t,n,r,i;let a=(t=(n=visualViewport)==null?void 0:n.scale)==null?1:t,o=(r=(i=visualViewport)==null?void 0:i.width)==null?window.innerWidth:r,s=window.innerWidth-e.documentElement.clientWidth,c=a*o+s,l=outerWidth/c,u=Math.round(100*l);return u%5==0?u/100:u===33?1/3:u===67?2/3:u===133?4/3:l}var B={fit:`contain`,scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},Wt={fit:`none`,scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0},Gt={none:0,contain:1,cover:2},Kt=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,qt=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,Jt=`
  float hash11(float p) {
    p = fract(p * 0.3183099) + 0.1;
    p *= p + 19.19;
    return fract(p * p);
  }
`,Yt=`
  float hash21(vec2 p) {
    p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }
`,Xt=`
  float randomR(vec2 p) {
    vec2 uv = floor(p) / 100. + .5;
    return texture(u_noiseTexture, fract(uv)).r;
  }
`,Zt=`
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`,Qt=`
float fiberRandom(vec2 p) {
  vec2 uv = floor(p) / 100.;
  return texture(u_noiseTexture, fract(uv)).b;
}

float fiberValueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = fiberRandom(i);
  float b = fiberRandom(i + vec2(1.0, 0.0));
  float c = fiberRandom(i + vec2(0.0, 1.0));
  float d = fiberRandom(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float fiberNoiseFbm(in vec2 n, vec2 seedOffset) {
  float total = 0.0, amplitude = 1.;
  for (int i = 0; i < 4; i++) {
    n = rotate(n, .7);
    total += fiberValueNoise(n + seedOffset) * amplitude;
    n *= 2.;
    amplitude *= 0.6;
  }
  return total;
}

float fiberNoise(vec2 uv, vec2 seedOffset) {
  float epsilon = 0.001;
  float n1 = fiberNoiseFbm(uv + vec2(epsilon, 0.0), seedOffset);
  float n2 = fiberNoiseFbm(uv - vec2(epsilon, 0.0), seedOffset);
  float n3 = fiberNoiseFbm(uv + vec2(0.0, epsilon), seedOffset);
  float n4 = fiberNoiseFbm(uv - vec2(0.0, epsilon), seedOffset);
  return length(vec2(n1 - n2, n3 - n4)) / (2.0 * epsilon);
}
`,$t={maxColorCount:10},en=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colors[${$t.maxColorCount}];
uniform float u_colorsCount;

uniform float u_distortion;
uniform float u_swirl;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_objectUV;
out vec4 fragColor;

${Kt}
${qt}
${Yt}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float noise(vec2 n, vec2 seedOffset) {
  return valueNoise(n + seedOffset);
}

vec2 getPosition(int i, float t) {
  float a = float(i) * .37;
  float b = .6 + fract(float(i) / 3.) * .9;
  float c = .8 + fract(float(i + 1) / 4.);

  float x = sin(t * b + a);
  float y = cos(t * c + a * 1.5);

  return .5 + .5 * vec2(x, y);
}

void main() {
  vec2 uv = v_objectUV;
  uv += .5;
  vec2 grainUV = uv * 1000.;

  float grain = noise(grainUV, vec2(0.));
  float mixerGrain = .4 * u_grainMixer * (grain - .5);

  const float firstFrameOffset = 41.5;
  float t = .5 * (u_time + firstFrameOffset);

  float radius = smoothstep(0., 1., length(uv - .5));
  float center = 1. - radius;
  for (float i = 1.; i <= 2.; i++) {
    uv.x += u_distortion * center / i * sin(t + i * .4 * smoothstep(.0, 1., uv.y)) * cos(.2 * t + i * 2.4 * smoothstep(.0, 1., uv.y));
    uv.y += u_distortion * center / i * cos(t + i * 2. * smoothstep(.0, 1., uv.x));
  }

  vec2 uvRotated = uv;
  uvRotated -= vec2(.5);
  float angle = 3. * u_swirl * radius;
  uvRotated = rotate(uvRotated, -angle);
  uvRotated += vec2(.5);

  vec3 color = vec3(0.);
  float opacity = 0.;
  float totalWeight = 0.;

  for (int i = 0; i < ${$t.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;

    vec2 pos = getPosition(i, t) + mixerGrain;
    vec3 colorFraction = u_colors[i].rgb * u_colors[i].a;
    float opacityFraction = u_colors[i].a;

    float dist = length(uvRotated - pos);

    dist = pow(dist, 3.5);
    float weight = 1. / (dist + 1e-3);
    color += colorFraction * weight;
    opacity += opacityFraction * weight;
    totalWeight += weight;
  }

  color /= max(1e-4, totalWeight);
  opacity /= max(1e-4, totalWeight);

  float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
  grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,tn=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

uniform float u_pxSize;
uniform vec4 u_colorBack;
uniform vec4 u_colorFront;
uniform float u_shape;
uniform float u_type;

out vec4 fragColor;

${Zt}
${Kt}
${Jt}
${Yt}

float getSimplexNoise(vec2 uv, float t) {
  float noise = .5 * snoise(uv - vec2(0., .3 * t));
  noise += .5 * snoise(2. * uv + vec2(0., .32 * t));

  return noise;
}

const int bayer2x2[4] = int[4](0, 2, 3, 1);
const int bayer4x4[16] = int[16](
0, 8, 2, 10,
12, 4, 14, 6,
3, 11, 1, 9,
15, 7, 13, 5
);

const int bayer8x8[64] = int[64](
0, 32, 8, 40, 2, 34, 10, 42,
48, 16, 56, 24, 50, 18, 58, 26,
12, 44, 4, 36, 14, 46, 6, 38,
60, 28, 52, 20, 62, 30, 54, 22,
3, 35, 11, 43, 1, 33, 9, 41,
51, 19, 59, 27, 49, 17, 57, 25,
15, 47, 7, 39, 13, 45, 5, 37,
63, 31, 55, 23, 61, 29, 53, 21
);

float getBayerValue(vec2 uv, int size) {
  ivec2 pos = ivec2(fract(uv / float(size)) * float(size));
  int index = pos.y * size + pos.x;

  if (size == 2) {
    return float(bayer2x2[index]) / 4.0;
  } else if (size == 4) {
    return float(bayer4x4[index]) / 16.0;
  } else if (size == 8) {
    return float(bayer8x8[index]) / 64.0;
  }
  return 0.0;
}


void main() {
  float t = .5 * u_time;

  float pxSize = u_pxSize * u_pixelRatio;
  vec2 pxSizeUV = gl_FragCoord.xy - .5 * u_resolution;
  pxSizeUV /= pxSize;
  vec2 canvasPixelizedUV = (floor(pxSizeUV) + .5) * pxSize;
  vec2 normalizedUV = canvasPixelizedUV / u_resolution;

  vec2 ditheringNoiseUV = canvasPixelizedUV;
  vec2 shapeUV = normalizedUV;

  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * PI / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 boxSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  
  if (u_shape > 3.5) {
    vec2 objectBoxSize = vec2(0.);
    // fit = none
    objectBoxSize.x = min(boxSize.x, boxSize.y);
    if (u_fit == 1.) { // fit = contain
      objectBoxSize.x = min(u_resolution.x, u_resolution.y);
    } else if (u_fit == 2.) { // fit = cover
      objectBoxSize.x = max(u_resolution.x, u_resolution.y);
    }
    objectBoxSize.y = objectBoxSize.x;
    vec2 objectWorldScale = u_resolution.xy / objectBoxSize;

    shapeUV *= objectWorldScale;
    shapeUV += boxOrigin * (objectWorldScale - 1.);
    shapeUV += vec2(-u_offsetX, u_offsetY);
    shapeUV /= u_scale;
    shapeUV = graphicRotation * shapeUV;
  } else {
    vec2 patternBoxSize = vec2(0.);
    // fit = none
    patternBoxSize.x = patternBoxRatio * min(boxSize.x / patternBoxRatio, boxSize.y);
    float patternWorldNoFitBoxWidth = patternBoxSize.x;
    if (u_fit == 1.) { // fit = contain
      patternBoxSize.x = patternBoxRatio * min(u_resolution.x / patternBoxRatio, u_resolution.y);
    } else if (u_fit == 2.) { // fit = cover
      patternBoxSize.x = patternBoxRatio * max(u_resolution.x / patternBoxRatio, u_resolution.y);
    }
    patternBoxSize.y = patternBoxSize.x / patternBoxRatio;
    vec2 patternWorldScale = u_resolution.xy / patternBoxSize;

    shapeUV += vec2(-u_offsetX, u_offsetY) / patternWorldScale;
    shapeUV += boxOrigin;
    shapeUV -= boxOrigin / patternWorldScale;
    shapeUV *= u_resolution.xy;
    shapeUV /= u_pixelRatio;
    if (u_fit > 0.) {
      shapeUV *= (patternWorldNoFitBoxWidth / patternBoxSize.x);
    }
    shapeUV /= u_scale;
    shapeUV = graphicRotation * shapeUV;
    shapeUV += boxOrigin / patternWorldScale;
    shapeUV -= boxOrigin;
    shapeUV += .5;
  }

  float shape = 0.;
  if (u_shape < 1.5) {
    // Simplex noise
    shapeUV *= .001;

    shape = 0.5 + 0.5 * getSimplexNoise(shapeUV, t);
    shape = smoothstep(0.3, 0.9, shape);

  } else if (u_shape < 2.5) {
    // Warp
    shapeUV *= .003;

    for (float i = 1.0; i < 6.0; i++) {
      shapeUV.x += 0.6 / i * cos(i * 2.5 * shapeUV.y + t);
      shapeUV.y += 0.6 / i * cos(i * 1.5 * shapeUV.x + t);
    }

    shape = .15 / max(0.001, abs(sin(t - shapeUV.y - shapeUV.x)));
    shape = smoothstep(0.02, 1., shape);

  } else if (u_shape < 3.5) {
    // Dots
    shapeUV *= .05;

    float stripeIdx = floor(2. * shapeUV.x / TWO_PI);
    float rand = hash11(stripeIdx * 10.);
    rand = sign(rand - .5) * pow(.1 + abs(rand), .4);
    shape = sin(shapeUV.x) * cos(shapeUV.y - 5. * rand * t);
    shape = pow(abs(shape), 6.);

  } else if (u_shape < 4.5) {
    // Sine wave
    shapeUV *= 4.;

    float wave = cos(.5 * shapeUV.x - 2. * t) * sin(1.5 * shapeUV.x + t) * (.75 + .25 * cos(3. * t));
    shape = 1. - smoothstep(-1., 1., shapeUV.y + wave);

  } else if (u_shape < 5.5) {
    // Ripple

    float dist = length(shapeUV);
    float waves = sin(pow(dist, 1.7) * 7. - 3. * t) * .5 + .5;
    shape = waves;

  } else if (u_shape < 6.5) {
    // Swirl

    float l = length(shapeUV);
    float angle = 6. * atan(shapeUV.y, shapeUV.x) + 4. * t;
    float twist = 1.2;
    float offset = 1. / pow(max(l, 1e-6), twist) + angle / TWO_PI;
    float mid = smoothstep(0., 1., pow(l, twist));
    shape = mix(0., fract(offset), mid);

  } else {
    // Sphere
    shapeUV *= 2.;

    float d = 1. - pow(length(shapeUV), 2.);
    vec3 pos = vec3(shapeUV, sqrt(max(0., d)));
    vec3 lightPos = normalize(vec3(cos(1.5 * t), .8, sin(1.25 * t)));
    shape = .5 + .5 * dot(lightPos, pos);
    shape *= step(0., d);
  }


  int type = int(floor(u_type));
  float dithering = 0.0;

  switch (type) {
    case 1: {
      dithering = step(hash21(ditheringNoiseUV), shape);
    } break;
    case 2:
    dithering = getBayerValue(pxSizeUV, 2);
    break;
    case 3:
    dithering = getBayerValue(pxSizeUV, 4);
    break;
    default :
    dithering = getBayerValue(pxSizeUV, 8);
    break;
  }

  dithering -= .5;
  float res = step(.5, shape + dithering);

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;

  color += bgColor * (1. - opacity);
  opacity += bgOpacity * (1. - opacity);

  fragColor = vec4(color, opacity);
}
`,nn={simplex:1,warp:2,dots:3,wave:4,ripple:5,swirl:6,sphere:7},rn={random:1,"2x2":2,"4x4":3,"8x8":4},an=`#version 300 es
precision mediump float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_contrast;
uniform float u_roughness;
uniform float u_fiber;
uniform float u_fiberSize;
uniform float u_crumples;
uniform float u_crumpleSize;
uniform float u_folds;
uniform float u_foldCount;
uniform float u_drops;
uniform float u_seed;
uniform float u_fade;

uniform sampler2D u_noiseTexture;

in vec2 v_imageUV;

out vec4 fragColor;

float getUvFrame(vec2 uv) {
  float aax = 2. * fwidth(uv.x);
  float aay = 2. * fwidth(uv.y);

  float left   = smoothstep(0., aax, uv.x);
  float right = 1. - smoothstep(1. - aax, 1., uv.x);
  float bottom = smoothstep(0., aay, uv.y);
  float top = 1. - smoothstep(1. - aay, 1., uv.y);

  return left * right * bottom * top;
}

${Kt}
${qt}
${Xt}
float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = randomR(i);
  float b = randomR(i + vec2(1.0, 0.0));
  float c = randomR(i + vec2(0.0, 1.0));
  float d = randomR(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}
float fbm(vec2 n) {
  float total = 0.0, amplitude = .4;
  for (int i = 0; i < 3; i++) {
    total += valueNoise(n) * amplitude;
    n *= 1.99;
    amplitude *= 0.65;
  }
  return total;
}


float randomG(vec2 p) {
  vec2 uv = floor(p) / 50. + .5;
  return texture(u_noiseTexture, fract(uv)).g;
}
float roughness(vec2 p) {
  p *= .1;
  float o = 0.;
  for (float i = 0.; ++i < 4.; p *= 2.1) {
    vec4 w = vec4(floor(p), ceil(p));
    vec2 f = fract(p);
    o += mix(
    mix(randomG(w.xy), randomG(w.xw), f.y),
    mix(randomG(w.zy), randomG(w.zw), f.y),
    f.x);
    o += .2 / exp(2. * abs(sin(.2 * p.x + .5 * p.y)));
  }
  return o / 3.;
}

${Qt}

vec2 randomGB(vec2 p) {
  vec2 uv = floor(p) / 50. + .5;
  return texture(u_noiseTexture, fract(uv)).gb;
}
float crumpledNoise(vec2 t, float pw) {
  vec2 p = floor(t);
  float wsum = 0.;
  float cl = 0.;
  for (int y = -1; y < 2; y += 1) {
    for (int x = -1; x < 2; x += 1) {
      vec2 b = vec2(float(x), float(y));
      vec2 q = b + p;
      vec2 q2 = q - floor(q / 8.) * 8.;
      vec2 c = q + randomGB(q2);
      vec2 r = c - t;
      float w = pow(smoothstep(0., 1., 1. - abs(r.x)), pw) * pow(smoothstep(0., 1., 1. - abs(r.y)), pw);
      cl += (.5 + .5 * sin((q2.x + q2.y * 5.) * 8.)) * w;
      wsum += w;
    }
  }
  return pow(wsum != 0.0 ? cl / wsum : 0.0, .5) * 2.;
}
float crumplesShape(vec2 uv) {
  return crumpledNoise(uv * .25, 16.) * crumpledNoise(uv * .5, 2.);
}


vec2 folds(vec2 uv) {
  vec3 pp = vec3(0.);
  float l = 9.;
  for (float i = 0.; i < 15.; i++) {
    if (i >= u_foldCount) break;
    vec2 rand = randomGB(vec2(i, i * u_seed));
    float an = rand.x * TWO_PI;
    vec2 p = vec2(cos(an), sin(an)) * rand.y;
    float dist = distance(uv, p);
    l = min(l, dist);

    if (l == dist) {
      pp.xy = (uv - p.xy);
      pp.z = dist;
    }
  }
  return mix(pp.xy, vec2(0.), pow(pp.z, .25));
}

float drops(vec2 uv) {
  vec2 iDropsUV = floor(uv);
  vec2 fDropsUV = fract(uv);
  float dropsMinDist = 1.;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 neighbor = vec2(float(i), float(j));
      vec2 offset = randomGB(iDropsUV + neighbor);
      offset = .5 + .5 * sin(10. * u_seed + TWO_PI * offset);
      vec2 pos = neighbor + offset - fDropsUV;
      float dist = length(pos);
      dropsMinDist = min(dropsMinDist, dropsMinDist*dist);
    }
  }
  return 1. - smoothstep(.05, .09, pow(dropsMinDist, .5));
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

void main() {

  vec2 imageUV = v_imageUV;
  vec2 patternUV = v_imageUV - .5;
  patternUV = 5. * (patternUV * vec2(u_imageAspectRatio, 1.));

  vec2 roughnessUv = 1.5 * (gl_FragCoord.xy - .5 * u_resolution) / u_pixelRatio;
  float roughness = roughness(roughnessUv + vec2(1., 0.)) - roughness(roughnessUv - vec2(1., 0.));

  vec2 crumplesUV = fract(patternUV * .02 / u_crumpleSize - u_seed) * 32.;
  float crumples = u_crumples * (crumplesShape(crumplesUV + vec2(.05, 0.)) - crumplesShape(crumplesUV));

  vec2 fiberUV = 2. / u_fiberSize * patternUV;
  float fiber = fiberNoise(fiberUV, vec2(0.));
  fiber = .5 * u_fiber * (fiber - 1.);

  vec2 normal = vec2(0.);
  vec2 normalImage = vec2(0.);

  vec2 foldsUV = patternUV * .12;
  foldsUV = rotate(foldsUV, 4. * u_seed);
  vec2 w = folds(foldsUV);
  foldsUV = rotate(foldsUV + .007 * cos(u_seed), .01 * sin(u_seed));
  vec2 w2 = folds(foldsUV);

  float drops = u_drops * drops(patternUV * 2.);

  float fade = u_fade * fbm(.17 * patternUV + 10. * u_seed);
  fade = clamp(8. * fade * fade * fade, 0., 1.);

  w = mix(w, vec2(0.), fade);
  w2 = mix(w2, vec2(0.), fade);
  crumples = mix(crumples, 0., fade);
  drops = mix(drops, 0., fade);
  fiber *= mix(1., .5, fade);
  roughness *= mix(1., .5, fade);

  normal.xy += u_folds * min(5. * u_contrast, 1.) * 4. * max(vec2(0.), w + w2);
  normalImage.xy += u_folds * 2. * w;

  normal.xy += crumples;
  normalImage.xy += 1.5 * crumples;

  normal.xy += 3. * drops;
  normalImage.xy += .2 * drops;

  normal.xy += u_roughness * 1.5 * roughness;
  normal.xy += fiber;

  normalImage += u_roughness * .75 * roughness;
  normalImage += .2 * fiber;

  vec3 lightPos = vec3(1., 2., 1.);
  float res = dot(normalize(vec3(normal, 9.5 - 9. * pow(u_contrast, .1))), normalize(lightPos));

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  imageUV += .02 * normalImage;
  float frame = getUvFrame(imageUV);
  vec4 image = texture(u_image, imageUV);
  image.rgb += .6 * pow(u_contrast, .4) * (res - .7);

  frame *= image.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;

  color += bgColor * (1. - opacity);
  opacity += bgOpacity * (1. - opacity);
  opacity = mix(opacity, 1., frame);

  color -= .007 * drops;

  color.rgb = mix(color, image.rgb, frame);

  fragColor = vec4(color, opacity);
}
`,on=`#version 300 es
precision mediump float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_rotation;

uniform vec4 u_colorBack;
uniform vec4 u_colorShadow;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_shadows;
uniform float u_angle;
uniform float u_stretch;
uniform float u_shape;
uniform float u_distortion;
uniform float u_highlights;
uniform float u_distortionShape;
uniform float u_shift;
uniform float u_blur;
uniform float u_edges;
uniform float u_marginLeft;
uniform float u_marginRight;
uniform float u_marginTop;
uniform float u_marginBottom;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_imageUV;

out vec4 fragColor;

${Kt}
${qt}
${Yt}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float getUvFrame(vec2 uv, float softness) {
  float aax = 2. * fwidth(uv.x);
  float aay = 2. * fwidth(uv.y);
  float left   = smoothstep(0., aax + softness, uv.x);
  float right  = 1. - smoothstep(1. - softness - aax, 1., uv.x);
  float bottom = smoothstep(0., aay + softness, uv.y);
  float top    = 1. - smoothstep(1. - softness - aay, 1., uv.y);
  return left * right * bottom * top;
}

const int MAX_RADIUS = 50;
vec4 samplePremultiplied(sampler2D tex, vec2 uv) {
  vec4 c = texture(tex, uv);
  c.rgb *= c.a;
  return c;
}
vec4 getBlur(sampler2D tex, vec2 uv, vec2 texelSize, vec2 dir, float sigma) {
  if (sigma <= .5) return texture(tex, uv);
  int radius = int(min(float(MAX_RADIUS), ceil(3.0 * sigma)));

  float twoSigma2 = 2.0 * sigma * sigma;
  float gaussianNorm = 1.0 / sqrt(TWO_PI * sigma * sigma);

  vec4 sum = samplePremultiplied(tex, uv) * gaussianNorm;
  float weightSum = gaussianNorm;

  for (int i = 1; i <= MAX_RADIUS; i++) {
    if (i > radius) break;

    float x = float(i);
    float w = exp(-(x * x) / twoSigma2) * gaussianNorm;

    vec2 offset = dir * texelSize * x;
    vec4 s1 = samplePremultiplied(tex, uv + offset);
    vec4 s2 = samplePremultiplied(tex, uv - offset);

    sum += (s1 + s2) * w;
    weightSum += 2.0 * w;
  }

  vec4 result = sum / weightSum;
  if (result.a > 0.) {
    result.rgb /= result.a;
  }

  return result;
}

vec2 rotateAspect(vec2 p, float a, float aspect) {
  p.x *= aspect;
  p = rotate(p, a);
  p.x /= aspect;
  return p;
}

float smoothFract(float x) {
  float f = fract(x);
  float w = fwidth(x);

  float edge = abs(f - 0.5) - 0.5;
  float band = smoothstep(-w, w, edge);

  return mix(f, 1.0 - f, band);
}

void main() {

  float patternRotation = -u_angle * PI / 180.;
  float patternSize = mix(200., 5., u_size);

  vec2 uv = v_imageUV;

  vec2 uvMask = gl_FragCoord.xy / u_resolution.xy;
  vec2 sw = vec2(.005);
  vec4 margins = vec4(u_marginLeft, u_marginTop, u_marginRight, u_marginBottom);
  float mask =
  smoothstep(margins[0], margins[0] + sw.x, uvMask.x + sw.x) *
  smoothstep(margins[2], margins[2] + sw.x, 1.0 - uvMask.x + sw.x) *
  smoothstep(margins[1], margins[1] + sw.y, uvMask.y + sw.y) *
  smoothstep(margins[3], margins[3] + sw.y, 1.0 - uvMask.y + sw.y);
  float maskOuter =
  smoothstep(margins[0] - sw.x, margins[0], uvMask.x + sw.x) *
  smoothstep(margins[2] - sw.x, margins[2], 1.0 - uvMask.x + sw.x) *
  smoothstep(margins[1] - sw.y, margins[1], uvMask.y + sw.y) *
  smoothstep(margins[3] - sw.y, margins[3], 1.0 - uvMask.y + sw.y);
  float maskStroke = maskOuter - mask;
  float maskInner =
  smoothstep(margins[0] - 2. * sw.x, margins[0], uvMask.x) *
  smoothstep(margins[2] - 2. * sw.x, margins[2], 1.0 - uvMask.x) *
  smoothstep(margins[1] - 2. * sw.y, margins[1], uvMask.y) *
  smoothstep(margins[3] - 2. * sw.y, margins[3], 1.0 - uvMask.y);
  float maskStrokeInner = maskInner - mask;

  uv -= .5;
  uv *= patternSize;
  uv = rotateAspect(uv, patternRotation, u_imageAspectRatio);

  float curve = 0.;
  float patternY = uv.y / u_imageAspectRatio;
  if (u_shape > 4.5) {
    // pattern
    curve = .5 + .5 * sin(.5 * PI * uv.x) * cos(.5 * PI * patternY);
  } else if (u_shape > 3.5) {
    // zigzag
    curve = 10. * abs(fract(.1 * patternY) - .5);
  } else if (u_shape > 2.5) {
    // wave
    curve = 4. * sin(.23 * patternY);
  } else if (u_shape > 1.5) {
    // lines irregular
    curve = .5 + .5 * sin(.5 * uv.x) * sin(1.7 * uv.x);
  } else {
    // lines
  }

  vec2 UvToFract = uv + curve;
  vec2 fractOrigUV = fract(uv);
  vec2 floorOrigUV = floor(uv);

  float x = smoothFract(UvToFract.x);
  float xNonSmooth = fract(UvToFract.x) + .0001;

  float highlightsWidth = 2. * max(.001, fwidth(UvToFract.x));
  highlightsWidth += 2. * maskStrokeInner;
  float highlights = smoothstep(0., highlightsWidth, xNonSmooth);
  highlights *= smoothstep(1., 1. - highlightsWidth, xNonSmooth);
  highlights = 1. - highlights;
  highlights *= u_highlights;
  highlights = clamp(highlights, 0., 1.);
  highlights *= mask;

  float shadows = pow(x, 1.3);
  float distortion = 0.;
  float fadeX = 1.;
  float frameFade = 0.;

  float aa = fwidth(xNonSmooth);
  aa = max(aa, fwidth(uv.x));
  aa = max(aa, fwidth(UvToFract.x));
  aa = max(aa, .0001);

  if (u_distortionShape == 1.) {
    distortion = -pow(1.5 * x, 3.);
    distortion += (.5 - u_shift);

    frameFade = pow(1.5 * x, 3.);
    aa = max(.2, aa);
    aa += mix(.2, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion = mix(.5, distortion, fadeX);
  } else if (u_distortionShape == 2.) {
    distortion = 2. * pow(x, 2.);
    distortion -= (.5 + u_shift);

    frameFade = pow(abs(x - .5), 4.);
    aa = max(.2, aa);
    aa += mix(.2, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion = mix(.5, distortion, fadeX);
    frameFade = mix(1., frameFade, .5 * fadeX);
  } else if (u_distortionShape == 3.) {
    distortion = pow(2. * (xNonSmooth - .5), 6.);
    distortion -= .25;
    distortion -= u_shift;

    frameFade = 1. - 2. * pow(abs(x - .4), 2.);
    aa = .15;
    aa += mix(.1, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    frameFade = mix(1., frameFade, fadeX);

  } else if (u_distortionShape == 4.) {
    x = xNonSmooth;
    distortion = sin((x + .25) * TWO_PI);
    shadows = .5 + .5 * asin(distortion) / (.5 * PI);
    distortion *= .5;
    distortion -= u_shift;
    frameFade = .5 + .5 * sin(x * TWO_PI);
  } else if (u_distortionShape == 5.) {
    distortion -= pow(abs(x), .2) * x;
    distortion += .33;
    distortion -= 3. * u_shift;
    distortion *= .33;

    frameFade = .3 * (smoothstep(.0, 1., x));
    shadows = pow(x, 2.5);

    aa = max(.1, aa);
    aa += mix(.1, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion *= fadeX;
  }

  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec2 grainUV = v_imageUV - .5;
  grainUV *= (.8 / vec2(length(dudx), length(dudy)));
  grainUV += .5;
  float grain = valueNoise(grainUV);
  grain = smoothstep(.4, .7, grain);
  grain *= u_grainMixer;
  distortion = mix(distortion, 0., grain);

  shadows = min(shadows, 1.);
  shadows += maskStrokeInner;
  shadows *= mask;
  shadows = min(shadows, 1.);
  shadows *= pow(u_shadows, 2.);
  shadows = clamp(shadows, 0., 1.);

  distortion *= 3. * u_distortion;
  frameFade *= u_distortion;

  fractOrigUV.x += distortion;
  floorOrigUV = rotateAspect(floorOrigUV, -patternRotation, u_imageAspectRatio);
  fractOrigUV = rotateAspect(fractOrigUV, -patternRotation, u_imageAspectRatio);

  uv = (floorOrigUV + fractOrigUV) / patternSize;
  uv += pow(maskStroke, 4.);

  uv += vec2(.5);

  uv = mix(v_imageUV, uv, smoothstep(0., .7, mask));
  float blur = mix(0., 50., u_blur);
  blur = mix(0., blur, smoothstep(.5, 1., mask));

  float edgeDistortion = mix(.0, .04, u_edges);
  edgeDistortion += .06 * frameFade * u_edges;
  edgeDistortion *= mask;
  float frame = getUvFrame(uv, edgeDistortion);

  float stretch = 1. - smoothstep(0., .5, xNonSmooth) * smoothstep(1., 1. - .5, xNonSmooth);
  stretch = pow(stretch, 2.);
  stretch *= mask;
  stretch *= getUvFrame(uv, .1 + .05 * mask * frameFade);
  uv.y = mix(uv.y, .5, u_stretch * stretch);

  vec4 image = getBlur(u_image, uv, 1. / u_resolution / u_pixelRatio, vec2(0., 1.), blur);
  image.rgb *= image.a;
  vec4 backColor = u_colorBack;
  backColor.rgb *= backColor.a;
  vec4 highlightColor = u_colorHighlight;
  highlightColor.rgb *= highlightColor.a;
  vec4 shadowColor = u_colorShadow;

  vec3 color = highlightColor.rgb * highlights;
  float opacity = highlightColor.a * highlights;

  shadows = mix(shadows * shadowColor.a, 0., highlights);
  color = mix(color, shadowColor.rgb * shadowColor.a, .5 * shadows);
  color += .5 * pow(shadows, .5) * shadowColor.rgb;
  opacity += shadows;
  color = clamp(color, vec3(0.), vec3(1.));
  opacity = clamp(opacity, 0., 1.);

  color += image.rgb * (1. - opacity) * frame;
  opacity += image.a * (1. - opacity) * frame;

  color += backColor.rgb * (1. - opacity);
  opacity += backColor.a * (1. - opacity);

  float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
  grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  grainOverlayStrength *= mask;
  color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,sn={lines:1,linesIrregular:2,wave:3,zigzag:4,pattern:5},cn={prism:1,lens:2,contour:3,cascade:4,flat:5},ln=`#version 300 es
precision mediump float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;

uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_type;
uniform float u_pxSize;
uniform bool u_originalColors;
uniform bool u_inverted;
uniform float u_colorSteps;

out vec4 fragColor;


${Yt}
${Kt}

float getUvFrame(vec2 uv, vec2 pad) {
  float aa = 0.0001;

  float left   = smoothstep(-pad.x, -pad.x + aa, uv.x);
  float right  = smoothstep(1.0 + pad.x, 1.0 + pad.x - aa, uv.x);
  float bottom = smoothstep(-pad.y, -pad.y + aa, uv.y);
  float top    = smoothstep(1.0 + pad.y, 1.0 + pad.y - aa, uv.y);

  return left * right * bottom * top;
}

vec2 getImageUV(vec2 uv) {
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  float r = u_rotation * PI / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  vec2 imageUV = uv;
  imageUV *= imageBoxScale;
  imageUV += boxOrigin * (imageBoxScale - 1.);
  imageUV += graphicOffset;
  imageUV /= u_scale;
  imageUV.x *= u_imageAspectRatio;
  imageUV = graphicRotation * imageUV;
  imageUV.x /= u_imageAspectRatio;

  imageUV += .5;
  imageUV.y = 1. - imageUV.y;

  return imageUV;
}

const int bayer2x2[4] = int[4](0, 2, 3, 1);
const int bayer4x4[16] = int[16](
0, 8, 2, 10,
12, 4, 14, 6,
3, 11, 1, 9,
15, 7, 13, 5
);

const int bayer8x8[64] = int[64](
0, 32, 8, 40, 2, 34, 10, 42,
48, 16, 56, 24, 50, 18, 58, 26,
12, 44, 4, 36, 14, 46, 6, 38,
60, 28, 52, 20, 62, 30, 54, 22,
3, 35, 11, 43, 1, 33, 9, 41,
51, 19, 59, 27, 49, 17, 57, 25,
15, 47, 7, 39, 13, 45, 5, 37,
63, 31, 55, 23, 61, 29, 53, 21
);

float getBayerValue(vec2 uv, int size) {
  ivec2 pos = ivec2(fract(uv / float(size)) * float(size));
  int index = pos.y * size + pos.x;

  if (size == 2) {
    return float(bayer2x2[index]) / 4.0;
  } else if (size == 4) {
    return float(bayer4x4[index]) / 16.0;
  } else if (size == 8) {
    return float(bayer8x8[index]) / 64.0;
  }
  return 0.0;
}


void main() {

  float pxSize = u_pxSize * u_pixelRatio;
  vec2 pxSizeUV = gl_FragCoord.xy - .5 * u_resolution;
  pxSizeUV /= pxSize;
  vec2 canvasPixelizedUV = (floor(pxSizeUV) + .5) * pxSize;
  vec2 normalizedUV = canvasPixelizedUV / u_resolution;

  vec2 imageUV = getImageUV(normalizedUV);
  vec2 ditheringNoiseUV = canvasPixelizedUV;
  vec4 image = texture(u_image, imageUV);
  float frame = getUvFrame(imageUV, pxSize / u_resolution);

  int type = int(floor(u_type));
  float dithering = 0.0;

  float lum = dot(vec3(.2126, .7152, .0722), image.rgb);
  lum = u_inverted ? (1. - lum) : lum;

  switch (type) {
    case 1: {
      dithering = step(hash21(ditheringNoiseUV), lum);
    } break;
    case 2:
    dithering = getBayerValue(pxSizeUV, 2);
    break;
    case 3:
    dithering = getBayerValue(pxSizeUV, 4);
    break;
    default :
    dithering = getBayerValue(pxSizeUV, 8);
    break;
  }

  float colorSteps = max(floor(u_colorSteps), 1.);
  vec3 color = vec3(0.0);
  float opacity = 1.;

  dithering -= .5;
  float brightness = clamp(lum + dithering / colorSteps, 0.0, 1.0);
  brightness = mix(0.0, brightness, frame);
  brightness = mix(0.0, brightness, image.a);
  float quantLum = floor(brightness * colorSteps + 0.5) / colorSteps;
  quantLum = mix(0.0, quantLum, frame);

  if (u_originalColors == true) {
    vec3 normColor = image.rgb / max(lum, 0.001);
    color = normColor * quantLum;

    float quantAlpha = floor(image.a * colorSteps + 0.5) / colorSteps;
    opacity = mix(quantLum, 1., quantAlpha);
  } else {
    vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
    float fgOpacity = u_colorFront.a;
    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    float bgOpacity = u_colorBack.a;
    vec3 hlColor = u_colorHighlight.rgb * u_colorHighlight.a;
    float hlOpacity = u_colorHighlight.a;

    fgColor = mix(fgColor, hlColor, step(1.02 - .02 * u_colorSteps, brightness));
    fgOpacity = mix(fgOpacity, hlOpacity, step(1.02 - .02 * u_colorSteps, brightness));

    color = fgColor * quantLum;
    opacity = fgOpacity * quantLum;
    color += bgColor * (1.0 - opacity);
    opacity += bgOpacity * (1.0 - opacity);
  }

  fragColor = vec4(color, opacity);
}
`,un=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;
uniform float u_spread;
uniform float u_bias;
uniform float u_angle;
uniform float u_perspective;
uniform float u_count;
uniform float u_dispersion;
uniform float u_dispersionShift;
uniform float u_dispersionColor;
uniform float u_focusCenter;
uniform float u_focusEdges;
uniform float u_swirl;
uniform float u_noise;
uniform float u_noiseFrequency;
uniform float u_noiseOffset;
uniform float u_lensBulge;
uniform float u_lensCircle;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_imageX;
uniform float u_imageY;

in vec2 v_imageUV;

out vec4 fragColor;

${Kt}
${Yt}
${qt}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1., 0.));
  float c = hash21(i + vec2(0., 1.));
  float d = hash21(i + vec2(1., 1.));
  vec2 u = f * f * (3. - 2. * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float getUvFrame(vec2 uv) {
  vec2 invAA = 1. / clamp(fwidth(uv), 1e-5, .02);
  vec2 lo = clamp(uv * invAA + .5, 0., 1.);
  vec2 hi = clamp((1. - uv) * invAA + .5, 0., 1.);
  return lo.x * hi.x * lo.y * hi.y;
}

vec4 sampleOverWhite(vec2 uv) {
  vec4 img = texture(u_image, uv);
  float cover = img.a * getUvFrame(uv);
  vec3 colorOverWhite = mix(vec3(1.), img.rgb, cover);
  return vec4(colorOverWhite, cover);
}

vec3 hueColor(float hue) {
  vec3 rgb = clamp(abs(mod(hue * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
  rgb = rgb * rgb * (3. - 2. * rgb);
  return rgb;
}
                                            
float boxInradius() {
  return .5 * min(u_imageAspectRatio, 1.);
}

float boxOutradius() {
  return .5 * length(vec2(u_imageAspectRatio, 1.));
}

float spreadReach() {
  return .7 * pow(u_spread, 1.3 + 2.7 * u_spread);
}

float innerCircleMask(float radius, float inradius) {
  return 1. - smoothstep(.5 * inradius, 1.1 * inradius, radius);
}

float dispersionCurve(float t, float biasPow) {
  float mirroredT = u_bias < 0. ? 1. - t : t;
  float curved = pow(mirroredT, biasPow);
  return u_bias < 0. ? 1. - curved : curved;
}

vec2 getSpread(vec2 fromCenter, float radius, vec2 warpedUV, float edgeAA, float inradius, float outradius, float reach, out float outStrength) {
  float angleRad = radians(u_angle);
  vec2 uniformDir = vec2(cos(angleRad), sin(angleRad));

  float invInradius = 1. / inradius;
  vec2 radialDir = fromCenter * invInradius;
  float maxLen = (outradius + reach) * invInradius;
  float radialLen = radius * invInradius;
  if (radialLen > maxLen) radialDir *= maxLen / radialLen;
  vec2 spreadDir = mix(uniformDir, radialDir, u_perspective);

  float bandProximity = smoothstep(inradius * .8, inradius, radius);
  float lensCircleMaxing = bandProximity * u_lensCircle * u_lensCircle * u_lensCircle;
  spreadDir = mix(spreadDir, radialDir, lensCircleMaxing);

  vec2 warpedAbs = abs(warpedUV - .5);
  float inner = mix(1., smoothstep(0., mix(inradius, outradius, u_focusCenter), radius), u_focusCenter);
  float boxDist = max(warpedAbs.x, warpedAbs.y) * 2.;
  float outer = mix(1., 1. - min(boxDist, 1.), u_focusEdges);
  float strength = inner * outer;

  strength *= mix(1., mix(.15, .03, max(-u_lensBulge, 0.)), lensCircleMaxing);

  vec2 outside = max(warpedAbs - .5, 0.);
  float margin = max(reach * length(spreadDir) * (1. - u_lensCircle), edgeAA);
  strength *= 1. - smoothstep(0., margin, length(outside));

  outStrength = strength;
  vec2 axis = spreadDir * (reach * strength);

  if (u_noise > 0.) {
    float turn = (valueNoise(fromCenter * u_noiseFrequency * 18. + u_noiseOffset * 30.) - .5) * 2. * u_noise;
    float cs = cos(turn), sn = sin(turn);
    axis = mat2(cs, -sn, sn, cs) * axis;
  }

  axis.x /= u_imageAspectRatio;
  return axis;
}

vec2 lensWarp(vec2 fromCenter, float radius, float inradius, out float bulgeFade) {
  bulgeFade = 1.;
  if (u_lensBulge == 0. && u_lensCircle <= 0.) return fromCenter;
  if (radius < 1e-5) return fromCenter;
  
  float r = radius;

  if (u_lensBulge != 0.) {
    float rn = radius / inradius;
    float bulge = abs(u_lensBulge) * (u_lensBulge > 0. ? 1.4 : 1.2);
    if (u_lensBulge > 0.) bulgeFade = 1. - smoothstep(1.45, 1.53, rn * bulge);
    float map = u_lensBulge > 0.
      ? tan(min(rn * bulge, 1.53)) / tan(bulge)
      : atan(rn * tan(bulge)) / bulge;
    float bulgeScale = map / rn;
    fromCenter *= bulgeScale;
    r *= bulgeScale;
  }

  if (u_lensCircle > 0.) {
    vec2 dir = fromCenter / max(r, 1e-5);
    vec2 halfBox = vec2(u_imageAspectRatio, 1.) * .5;
    float rBox = min(halfBox.x / max(abs(dir.x), 1e-4), halfBox.y / max(abs(dir.y), 1e-4));
    float band = inradius * mix(.03, .2, .5 * (u_lensBulge + 1.));
    float innerEdge = inradius - band;
    float over = smoothstep(0., 1., (r - innerEdge) / band);
    float g = r + (rBox - inradius) * pow(over, 14.);
    fromCenter = dir * mix(r, g, u_lensCircle);
  }

  return fromCenter;
}

void main() {
  vec2 uv = v_imageUV;

  float invAspect = 1. / u_imageAspectRatio;
  float inradius = boxInradius();
  float outradius = boxOutradius();
  float reach = spreadReach();

  vec2 fromCenter = uv - .5;
  fromCenter.x *= u_imageAspectRatio;
  float radius = length(fromCenter);

  float bulgeFade;
  vec2 warpedFromCenter = lensWarp(fromCenter, radius, inradius, bulgeFade);
  vec2 baseUV = vec2(warpedFromCenter.x * invAspect, warpedFromCenter.y) + .5;

  vec2 baseDerivative = fwidth(baseUV);
  float edgeAA = clamp(2. * max(baseDerivative.x, baseDerivative.y), .001, .02);

  float spreadStrength;
  vec2 spreadAxis = getSpread(fromCenter, radius, baseUV, edgeAA, inradius, outradius, reach, spreadStrength);

  vec2 grainUV = vec2(0.);
  if (u_grainMixer > 0. || u_grainOverlay > 0.) {
    vec2 dudx = dFdx(v_imageUV);
    vec2 dudy = dFdy(v_imageUV);
    grainUV = (v_imageUV - .5) * (.8 / vec2(length(dudx), length(dudy))) + .5;
  }

  if (u_grainMixer > 0.) {
    float grainSeed = valueNoise(grainUV);
    vec2 jit = fract(grainSeed * vec2(157.31, 113.57)) * 2. - 1.;
    spreadAxis += jit * .3 * u_grainMixer * length(spreadAxis);
  }

  float count = floor(u_count);
  int countInteger = int(count);

  float invCount = 1. / count;
  float invSpan = 1. / max(count - 1., 1.);
  float hueBase = u_dispersionColor + .5;
  float biasPower = 1. + 2. * abs(u_bias);
  vec2 tapBias = .5 - vec2(u_imageX, u_imageY);

  float centerAmount = clamp(1. - u_dispersionShift, 0., 1.);
  float edgesAmount = clamp(1. + u_dispersionShift, 0., 1.);
  float dispersion = u_dispersion * mix(edgesAmount, centerAmount, innerCircleMask(radius, inradius));
  float dispersionPower = pow(dispersion, .8);

  float warpedRadius = length(warpedFromCenter);
  float swirlAngle = u_swirl * .4 * PI * spreadStrength * u_spread * min(1., inradius / max(warpedRadius, 1e-4));

  vec3 colorSum = vec3(0.);
  vec3 weightSum = vec3(0.);
  float coverSum = 0.;

  for (int i = 0; i < ${{maxSamples:50}.maxSamples}; i++) {
    if (i >= countInteger) break;

    float layer = float(i);
    float hue = hueBase + layer * invCount;

    float spread = layer * invSpan;
    if (u_bias != 0.) spread = dispersionCurve(spread, biasPower);

    // mix(axis, -axis, spread) is axis scaled by the signed position along the fan
    float fanPos = 1. - 2. * spread;
    vec2 tapUV = baseUV + spreadAxis * fanPos - .5;

    if (u_swirl != 0.) {
      tapUV.x *= u_imageAspectRatio;
      tapUV = rotate(tapUV, swirlAngle * fanPos);
      tapUV.x *= invAspect;
    }

    vec4 tap = sampleOverWhite(tapUV + tapBias);
    vec3 weight = 1. - dispersionPower * hueColor(hue);

    colorSum += tap.rgb * weight;
    weightSum += weight;
    coverSum += tap.a;
  }

  vec3 color = colorSum / max(weightSum, 1e-4);
  float coverAvg = coverSum * invCount;

  float ground = min(color.r, min(color.g, color.b));
  float alpha = max(coverAvg, 1. - ground);
  vec3 premult = max(color - (1. - alpha), 0.);
  fragColor = vec4(premult, alpha) * bulgeFade;

  if (u_grainOverlay > 0.) {
    float grain = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grain = mix(grain, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grain = pow(grain, 1.3);
    float grainV = grain * 2. - 1.;
    float grainStrength = pow(u_grainOverlay * abs(grainV), .8) * fragColor.a;
    fragColor.rgb = mix(fragColor.rgb, vec3(step(0., grainV)) * fragColor.a, .35 * grainStrength);
  }
}
`,dn=`#version 300 es
precision mediump float;

uniform float u_rotation;

uniform float u_time;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;
uniform float u_radius;
uniform float u_contrast;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_grainSize;
uniform float u_grid;
uniform bool u_originalColors;
uniform bool u_inverted;
uniform float u_type;

in vec2 v_imageUV;

out vec4 fragColor;

${Kt}
${qt}
${Yt}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

float getCircle(vec2 uv, float r, float baseR) {
  r = mix(.25 * baseR, 0., r);
  float d = length(uv - .5);
  float aa = fwidth(d);
  return 1. - smoothstep(r - aa, r + aa, d);
}

float getCell(vec2 uv) {
  float insideX = step(0.0, uv.x) * (1.0 - step(1.0, uv.x));
  float insideY = step(0.0, uv.y) * (1.0 - step(1.0, uv.y));
  return insideX * insideY;
}

float getCircleWithHole(vec2 uv, float r, float baseR) {
  float cell = getCell(uv);

  r = mix(.75 * baseR, 0., r);
  float rMod = mod(r, .5);

  float d = length(uv - .5);
  float aa = fwidth(d);
  float circle = 1. - smoothstep(rMod - aa, rMod + aa, d);
  if (r < .5) {
    return circle;
  } else {
    return cell - circle;
  }
}

float getGooeyBall(vec2 uv, float r, float baseR) {
  float d = length(uv - .5);
  float sizeRadius = .3;
  if (u_grid == 1.) {
    sizeRadius = .42;
  }
  sizeRadius = mix(sizeRadius * baseR, 0., r);
  d = 1. - sst(0., sizeRadius, d);

  d = pow(d, 2. + baseR);
  return d;
}

float getSoftBall(vec2 uv, float r, float baseR) {
  float d = length(uv - .5);
  float sizeRadius = clamp(baseR, 0., 1.);
  sizeRadius = mix(.5 * sizeRadius, 0., r);
  d = 1. - lst(0., sizeRadius, d);
  float powRadius = 1. - lst(0., 2., baseR);
  d = pow(d, 4. + 3. * powRadius);
  return d;
}

float getUvFrame(vec2 uv, vec2 pad) {
  float aa = 0.0001;

  float left   = smoothstep(-pad.x, -pad.x + aa, uv.x);
  float right  = smoothstep(1.0 + pad.x, 1.0 + pad.x - aa, uv.x);
  float bottom = smoothstep(-pad.y, -pad.y + aa, uv.y);
  float top    = smoothstep(1.0 + pad.y, 1.0 + pad.y - aa, uv.y);

  return left * right * bottom * top;
}

float sigmoid(float x, float k) {
  return 1.0 / (1.0 + exp(-k * (x - 0.5)));
}

float getLumAtPx(vec2 uv, float contrast) {
  vec4 tex = texture(u_image, uv);
  vec3 color = vec3(
  sigmoid(tex.r, contrast),
  sigmoid(tex.g, contrast),
  sigmoid(tex.b, contrast)
  );
  float lum = dot(vec3(0.2126, 0.7152, 0.0722), color);
  lum = mix(1., lum, tex.a);
  lum = u_inverted ? (1. - lum) : lum;
  return lum;
}

float getLumBall(vec2 p, vec2 pad, vec2 inCellOffset, float contrast, float baseR, float stepSize, out vec4 ballColor) {
  p += inCellOffset;
  vec2 uv_i = floor(p);
  vec2 uv_f = fract(p);
  vec2 samplingUV = (uv_i + .5 - inCellOffset) * pad + vec2(.5);
  float outOfFrame = getUvFrame(samplingUV, pad * stepSize);

  float lum = getLumAtPx(samplingUV, contrast);
  ballColor = texture(u_image, samplingUV);
  ballColor.rgb *= ballColor.a;
  ballColor *= outOfFrame;

  float ball = 0.;
  if (u_type == 0.) {
    // classic
    ball = getCircle(uv_f, lum, baseR);
  } else if (u_type == 1.) {
    // gooey
    ball = getGooeyBall(uv_f, lum, baseR);
  } else if (u_type == 2.) {
    // holes
    ball = getCircleWithHole(uv_f, lum, baseR);
  } else if (u_type == 3.) {
    // soft
    ball = getSoftBall(uv_f, lum, baseR);
  }

  return ball * outOfFrame;
}


void main() {

  float stepMultiplier = 1.;
  if (u_type == 0.) {
    // classic
    stepMultiplier = 2.;
  } else if (u_type == 1. || u_type == 3.) {
    // gooey & soft
    stepMultiplier = 6.;
  }

  float cellsPerSide = mix(300., 7., pow(u_size, .7));
  cellsPerSide /= stepMultiplier;
  float cellSizeY = 1. / cellsPerSide;
  vec2 pad = cellSizeY * vec2(1. / u_imageAspectRatio, 1.);
  if (u_type == 1. && u_grid == 1.) {
    // gooey diagonal grid works differently
    pad *= .7;
  }

  vec2 uv = v_imageUV;
  uv -= vec2(.5);
  uv /= pad;

  float contrast = mix(0., 15., pow(u_contrast, 1.5));
  float baseRadius = u_radius;
  if (u_originalColors == true) {
    contrast = mix(.1, 4., pow(u_contrast, 2.));
    baseRadius = 2. * pow(.5 * u_radius, .3);
  }

  float totalShape = 0.;
  vec3 totalColor = vec3(0.);
  float totalOpacity = 0.;

  vec4 ballColor;
  float shape;
  float stepSize = 1. / stepMultiplier;
  for (float x = -0.5; x < 0.5; x += stepSize) {
    for (float y = -0.5; y < 0.5; y += stepSize) {
      vec2 offset = vec2(x, y);

      if (u_grid == 1.) {
        float rowIndex = floor((y + .5) / stepSize);
        float colIndex = floor((x + .5) / stepSize);
        if (stepSize == 1.) {
          rowIndex = floor(uv.y + y + 1.);
          if (u_type == 1.) {
            colIndex = floor(uv.x + x + 1.);
          }
        }
        if (u_type == 1.) {
          if (mod(rowIndex + colIndex, 2.) == 1.) {
            continue;
          }
        } else {
          if (mod(rowIndex, 2.) == 1.) {
            offset.x += .5 * stepSize;
          }
        }
      }

      shape = getLumBall(uv, pad, offset, contrast, baseRadius, stepSize, ballColor);
      totalColor   += ballColor.rgb * shape;
      totalShape   += shape;
      totalOpacity += shape;
    }
  }

  const float eps = 1e-4;

  totalColor /= max(totalShape, eps);
  totalOpacity /= max(totalShape, eps);

  float finalShape = 0.;
  if (u_type == 0.) {
    finalShape = min(1., totalShape);
  } else if (u_type == 1.) {
    float aa = fwidth(totalShape);
    float th = .5;
    finalShape = smoothstep(th - aa, th + aa, totalShape);
  } else if (u_type == 2.) {
    finalShape = min(1., totalShape);
  } else if (u_type == 3.) {
    finalShape = totalShape;
  }

  vec2 grainSize = mix(2000., 200., u_grainSize) * vec2(1., 1. / u_imageAspectRatio);
  vec2 grainUV = v_imageUV - .5;
  grainUV *= grainSize;
  grainUV += .5;
  float grain = valueNoise(grainUV);
  grain = smoothstep(.55, .7 + .2 * u_grainMixer, grain);
  grain *= u_grainMixer;
  finalShape = mix(finalShape, 0., grain);

  vec3 color = vec3(0.);
  float opacity = 0.;

  if (u_originalColors == true) {
    color = totalColor * finalShape;
    opacity = totalOpacity * finalShape;

    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    color = color + bgColor * (1. - opacity);
    opacity = opacity + u_colorBack.a * (1. - opacity);
  } else {
    vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
    float fgOpacity = u_colorFront.a;
    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    float bgOpacity = u_colorBack.a;

    color = fgColor * finalShape;
    opacity = fgOpacity * finalShape;
    color += bgColor * (1. - opacity);
    opacity += bgOpacity * (1. - opacity);
  }

  float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
  grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  color = mix(color, grainOverlayColor, .5 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,fn={classic:0,gooey:1,holes:2,soft:3},pn={square:0,hex:1};function mn(e){if(Array.isArray(e))return e.length===4?e:e.length===3?[...e,1]:bn;if(typeof e!=`string`)return bn;let t,n,r,i=1;if(e.startsWith(`#`))[t,n,r,i]=hn(e);else if(e.startsWith(`rgb`)){let a=gn(e);if(a===null)return bn;[t,n,r,i]=a}else if(e.startsWith(`hsl`)){let a=_n(e);if(a===null)return bn;[t,n,r,i]=vn(a)}else return console.error(`Unsupported color format`,e),bn;return[yn(t,0,1),yn(n,0,1),yn(r,0,1),yn(i,0,1)]}function hn(e){return e=e.replace(/^#/,``),(e.length===3||e.length===4)&&(e=e.split(``).map(e=>e+e).join(``)),e.length===6&&(e+=`ff`),/^[0-9a-f]{8}$/i.test(e)?[parseInt(e.slice(0,2),16)/255,parseInt(e.slice(2,4),16)/255,parseInt(e.slice(4,6),16)/255,parseInt(e.slice(6,8),16)/255]:(console.warn(`Invalid hex color`),bn)}function gn(e){var t,n,r;let i=e.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);return i?[parseInt((t=i[1])==null?`0`:t)/255,parseInt((n=i[2])==null?`0`:n)/255,parseInt((r=i[3])==null?`0`:r)/255,i[4]===void 0?1:parseFloat(i[4])]:null}function _n(e){var t,n,r;let i=e.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);return i?[parseInt((t=i[1])==null?`0`:t),parseInt((n=i[2])==null?`0`:n),parseInt((r=i[3])==null?`0`:r),i[4]===void 0?1:parseFloat(i[4])]:null}function vn(e){let[t,n,r,i]=e,a=t/360,o=n/100,s=r/100,c,l,u;if(n===0)c=l=u=s;else{let e=(e,t,n)=>(n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e),t=s<.5?s*(1+o):s+o-s*o,n=2*s-t;c=e(n,t,a+1/3),l=e(n,t,a),u=e(n,t,a-1/3)}return[c,l,u,i]}var yn=(e,t,n)=>Math.min(Math.max(e,t),n),bn=[.5,.5,.5,1];function xn(){if(typeof window>`u`)return;let e=new Image;return e.src=Sn,e}var Sn=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAADAFBMVEUCAQMBAf7/AgMD/wID//7+/wT+A/4FAmYIAqIKnw7+//4EAisEAUgGBIYIewkFVhEJjAoFAuEFA8GWAv6T/gz+AzER/25z/wu1/w1nAggL/049BQUC/y39BrckAQQp/wr+AZYNOvx9AQkN/pELUvMFaAZTBAgIRgsO/7cJNQT+YgkLwRELIf5O/wlP/v79/q4IGAYLK4+kAQ1tAv4IdMpc/4xNMBF2/lQN2vTFAws9BLf9/3kJJgsMRF3+HwkLxfv9BVL8BHEN/9gMsg7cA/13/vv9OAqWA0sOofP9TAsIe/4FQqoF4Q/aAgsQwnKQAwa5BP0JW21NqgmY/f3Z/wkI7whGjAr7oAkLrGGf/JH8jg4zAj4R0Qr+xQ8VZv1Y/8O6//wfA/5bAT79/lQ1AGn8egkKdom0BgYOsfjtBAVDBoz9/zG0A238P/tsbQ/+A9rIig/HCEtvIgrM/1lwBWgIlmr62Q5qA5FndnEIXa+PthUMrqiRfw6SAodE/0cQm6UOirP5swuMCrEOjvo/dBVSA/79KvCgSBL9M1E/TwjUag/e//2WdPZ2TQ9ZMvfPxRD7aPpmOFqXSPu3pww5B/wR00wTgVf3y6dXW137ffv3c7GNj/icJG+4xvYQ61++CZOVll8p//uXzgyTKg6m/1L47w3cAY8EI1T7xvgKbkr7UsGBJPNsB7xL2wuvd5z3svmDmgipcGT8jez8oP0R6bNYuVpUxRn9LZVkqIijYxK7K/dZBtjH/71ZT/1myfz52fVm2WBfk0vxUFj+Vfv9/9plbfz3yl6VUl+flbNijrpfpfz5TZSGRKAI15X14pSt4vwQKMHOTQlKifz1sKW6A9u2A7R65waprffGcfeY/8iyUsFh3rn4lGERMUHJolveAs+PBdb5iZFuX8S8SH7Ekfe8Lwy0t5cLwsD3s2TzbHXa/478nLtNQ6NtstW15QvaKgr25FJm4vyXwFlPInIPId79dUr77fmr18BGdLHIS/mGx6dKw64L7v6k32XMJrWl8ELA3C70AAAgAElEQVR42gTBCTyUeQMA4P97zIx3ZjDvHGaMYQxjhhm33BGTY8h95sodkaNkXVGhKGdUri+SIxQ6nG36VUhS0rnZ6tsVfR2ibKlta7/d5wH7kMaTxlOVozEoHgU29/ayNC9YlrZdyVT+Lf/dAsDDc/xfzX+MLBa2LK23goK0aXhCxZ8qIAdXYj+c8zviDOtRkhEtRxNajHWLuCtdcfQqV2mgRlpDD6wJpKpBrGON27qa4nNeQOU8ViU0pZ2eCMN5mWO7bfR17Q9ItpsqgZJNJcJSq6cSWiV4q1zIDMmkqzAdpqT8gI5G3qm3YEyliPPG9kiwF7P99ghNn7zLs9EXFvFdLmlOdKBAp2ZyGTcI4JuBPYrWyGCYwgFwOhTmHeYC0zEDSp1iX3W71cqoW332M++OAYJUrEySVX0c5lzmDgLcAQ1yFVVOgQ5l+j1k6TEBidTUek7OF4T2kDYo2eVGwOrglKyGBXYyBrxFv9ptR16B+BJ0IFCsryJve0ZEuzNjLeEcw/0aK/kyku6JW0BiicnCBFptKAQRRNRrtmUV/YOn6GNMHXddsFf1YZCHMnFWgcyp2gnLOWTTBcVQVvM/FTgJAHl0NWHHzL0eqzuRXTDCEO03DoThV3kezhrtpNqKW0Bb3MSSAJMmmVnLEpexS8JrmYOr4KXz1cUmByty3N/sbEzBSP8tfGSCJ3caYDhymsPdGbwO4HAl/+PYDCZNf+H6kofkNk4N4Zn6NM4y1lJD7Tt2gyklnrR48dgbfHXgd9uzHvpamm3wKhcaLcawXWxL5T97dL7MeW3aZ7NDWksVZyZv8VQyjm94CDU7UjtbedqOCvB2DdE+wFC6a5JcEIgkKRJ8cfTGmW/2jMS5LEWWKiGY0BFaDNQ++2+sOifPMQ7CcHeFx+PPpcbzRoy4IKmVwHg/1842BwoGc2qlRVoNjCF59oXsrcBgVEP4u1GIX7jshIMqqPdbGTRJzMXcyyyiNG5fr5qFrUVntrktt4QdJugkr1kzNJCK1roWpTraix9JVMpZcsxGYsJlGiSyEgOFZzHy6YVlilnicmxUVkdX/PetzMBk92PNJNkIaLhmA30XPCrMuncWxOZK9kpLnqpYOOsLFFmaf2Mk8OH+BbwPH7HBX2KGI0Ns80gleH+Y6k0YZcF0sWgpoJA30BBbG59XaKyBHoxFtc2p9sFvyXqo2v2aRKN+1HLPshCibfZESAESYsLXmz3tT4wNMp0Wali+VPN93JIJaQ0AcXGrNMnSS0YASPcaNh32NhO0sWHKPhrNVpCBzyk4EWR/PnmKE+3s2cDO+YF6OddPNx7G4AIrZBPldw6tcss4bqzb6hBy6ccf3YaBSNRBFELueRFp7DXWNMFVAT9J1LNTntEyEI2gJS64oyKMKvSRrbpPQGE0rEEmHyqCl2oQravq51FwJXG0m/pPdRA6Xp3sSLdwGwNytaLg3g3VEE2eFESy/GijQPwmYPjwJT+bH/ax0dNT0NZAFQxyIqKzET00vUDuJ+T25QGCclaGZiJBxsjtz3YMZ0PPsq751h0ldwbZstMgHfnauk/7n1eZxEmYIPf5wPt0KJvg2V9bcYWGgua/Lvn/xG5q98tPLcGzHaac2+Cbs3niyPtGgfYgBT2OHgxvhGxzApoPxPoCOtUNCXX+ojW0ug7DOuyrOOG5GkWhaAzx6ZyGE8qbCPS1oxzPjcWSrG/ICNaNMKsra8bIlQVvmRQ/FY4WiHhnrVz/VfdOiOu6u66gG3NKogJ/0rGdbC+iPN1pbZ4HQAZODS+mC2z9dNBqSzd6mTQWKq+EI3fXgJQdqfqz6jY6Fbs4sWT/QkaLUOBnMhWRmSdrpTy769BcCql1UOmaqtFbDA9d7qEox8Lpa+TPXX+xm40jrB7EBK1lwu6IMud9xh7NBZCbq6PNN/QdTu0BVa2neF+s8b1dGns5tMGxQIP/+fiY60jZNp9n5D9MLm4NLWO2gXVG4xwDXHeHXMFEAITOVUGJRoBUwOV3miiTEPPzLrwDm74zFsW9zkfCASQvPi2RaF9qJ2HHWMJNxCHzDym6tNfXiEe28ZnjmHVGwlSvfgBo4afqcoTh4NNq7QQ1KrPJW+1uHEK1VvTghGa0DAePo8D6D1NCYgEPY239D/RQSUMxWJsAIi5KEp/3/9LH1wSTwl8/mfekwWyIhAwMPErzWxVSL7sFnFT1NqJ+Zb8hX4cqwyucXdUVkaqNeVL7abNtJV++aASn/d+Fw9qlVwplz4SqpVw5CBK7nq483nxbZ8p/8TtFwr8oD5uhq+lxfovd0x4+MHo1Wv14SJzqBo9Un1KCZ8NWfbA7jLeoMjnCcS8bjtKuxii0+0RPZlLS6NdhNKHeN2NSdCswa+K+aGFUTD9MLW9R7mhPT5i88TZvV5rWtuek07W/vBev9eJznPGkM8FrCZ53AB8+Ig7vKms99yRb5fpyoQssijTwz0i22O+HvjsjyGXpqseb4t4j6YW86PfJF2cnjmy8EKVF8sIomGUdVGBquOIDIlHsrgPkJEzw7KovqHB/kS+NPgs9nG9FkG1MJiA0GNwTyj5dRS0uiWTfSLf7jpL0ioLExajL/OJPkUbA6CIdKjpU6XrSY/6mE5Z1IDBoHX7tGx9fFkJZQPrPIW49pj9oUEykkiolzaein8mBh/C/0eAzYoFXHWJxYZWrv/ayPmcWsjfWyDy8ndnmPTldcJ05MaxOoIHWPcND2SOan44Wc1Oxyk59KHbiXwbrxB3qvAEA+Pd3zc3MkDFmxjG3K4ZxjHHfFXKNI691kyRLjmRCUmTQWnQo6XS8JNFBsTkqiRQpijalraTe1VPbpa1394/4PM+naUIl5jb9OQw4tXHsFyAoD/x8vmlYJu23hfowcTnJOXSMUdKum4IqKUd4HJguRiprd/Etw9K/NJ+UKE+T2v39ms2JRGhtNDxShw6kmZEdsr6fwVSzZUCgj/xK8CaD46MMqjtVmEE0DTPS7yo7so402lkAAr5A9TA8YbapYO+4tLHK+uBAqCsdrmkNB/tSNQxgrZRiBjhVSt904TQbBmEDW36UhZEwZN9TbWh1vtrLVYdkQKayJHgjO5aVftyaOhbtIVFjq0gImWcFJbXqPp+aGTaOzHzPptvWbli/tEz5BHs2WdU4y01sOWIdG+CPWbxSDnQ/KbYgddG1ggtPPUFvXeLdNH2EoslAveJl8GUVaLs6WWsoo3G2Q8KnvSkrNV13rJm4fF2jG2NKE3FMgjWPyCyVVZXDxk0WKQyzIcdGvhovfXwvS237WZN3PvX9Dh50V1CMuemc5AkPWBJzzlg8giqz/M3mICBajNsO3PSuByw3zV51gCTybHlfu/R+zXwVekhzN1C0gZCgqc3x8EUR5Mt8LndPRv3AbLnf2ZMLJ2TZBapthY8hSsIET5/vpH1T7/l1IKZl4pTp2eMVFT8J+1JyElnizM32GmBQTaTDJOwuvPCV3QDonD/6xjwgR6SA92MF+v+Xlo/BDyOZJpkM7QFh73uKxzX9hlDol/x5HVESyPM/HNyF6MwCg866UWXm9Jd2xsjrXyEKgjl11K41nEwzFzjyP0V9T87dStAustB/MkOwBaQoOCNG0+6dfSw2YIL2d+aAFbtewoPIATWJC+6il2nDFDx8Vlxg2a22oZG4My48gnrQEcDxOuE71wz51mkfvC3B8gjF04baNRpg6SGoHIAc+zB2Qqqn9yEzCXfpmpdN2kxdkiMQ/W/X7iT/RzkpBGvlGrx2Bs4pl3s8Akl3mRTsubk3x+CQH47r1ZNgECzf7IP0nV8lRUj1XqsW9+wNI0+oAx/lOGVsHcmalqdAqT/Rb+rp3wthEPxjXI6irxhTZc9U20OHSbYAJCX6MKHYW/P8XRlyam7KHfk5VTu8Tmebd889NmQ7hiuPb6bQu8inM/FOXkO7iEWd9hgyBVEErR+8P+Om2lFcXGp8DGe734LHfS2Pk7/pzSwPvdrkd7/NgVo0V8s5ir4NYME0CzGbOVoiygQKh+vexBN5PkUBa1bYInKhFqBi7f3FP9xdy5wmH5ByEL6YmlsN4H+lvQJBG8TSvwBmhcGUafV9uPlIYlkx7S81YuG+rzfC3Eb07PGLSnvKO1ujlkiGMoliWkYJ6XYpHzhP4z5odeImZqKxZT1hFN+arPz5Dw2e00ODXsBCGrf4jB+45ZT7UrN7VBRUYgrUJx0WkxNyMCSxRCIYwgyqxP8Zv9VC+6aiUgB0eIt08YI0fh2ZFRqSilUuRRvmt5jejdoSCjfaRFSca6RXh9kVAjX/OeC8Fbgdo+Ffx9K0zF8p4sLEk27kG2vWNThL82M/h1BScI2Kr8fOKkYdh+WXxAYVPhsD11sx5SDIEyx5CGwE1cQ3osdYdlEP3/AZPwvH8oc1WdqXU/OM6fdPELtY9JRSNHEepmC3ZWgsLZss2H2qwq00xxA81SAexVdwbL1ektQlJeVMZAGObIMXLK5lkb95dhjMzkc/Lq17iiAPa1uAovfIZZLe/kaNzRCUCr39gjN5YW18DwBEKdQkVriaJc5BKEHi5s3DEMukQIe9bStXDHyciJ0Xv84FSgb6OW6WuhFqtyjdjWTw/jt87MnpqzC9LTP5d6vqhMo3Y4u6dwfNAzL++6ah0G8ahltlcWiZPeGtcG104UJ67f4QMwOqq/jMIFw8leQ9VsbOhuOtjYqx9cXIaiBcng3fueAQPIz7hl+NJ2ltWAECQIyl81LAaRwlbECUyuuxtH/i/nb25kFilIsdm9q0qzIVxbO2/dyBPwsOdwI/A1NIhXctIgDDfKCMOLIhEHXE0TYiDRDEMkzWtQ9aBbO3WRIhTdI8MGpPh+xE3SEvZM3TsaSkSwo8aIp7vcBPSpNIUWc9dx2ihGIUfcCMA6h6H0sgzlYo2LzwzsSBG/vPLUKBRAIDClNo2hylJMPNHUF6/FyCi7vsPpUBU5f1Zryco/9dyqeIEYzdzRL4fhRqyDTW1lv0jlQjuBtfaUaKBPI7Hr/G7RcawKWd8xytCCHq0tGrABFlLf+tFnXvcFRUS9SdsaU+DOI67yy47KiS86yVHnkbvbnhw7R5+QMX6efQ0ueOVdVkKZ5o+0GzRYPc72WXnZ220/EEPvQ2mJs9umccvaJ9JQDlWujkWdH+bCuOl6OBriPwtt/6D57aofIHy0JVbraWRZDo7xiUeThF4JL+APjur4ftrBDOoDbMmJGGRvnl0iv71YPgcPgMSa8PT1ZvFkRgx3zPM6BFff0dTJbRNIHNd92hlQTTuYNVd2W6Pu7Myx+NgVOiFPeih7aHHc/Dn2tVtPIQZTLWhr1BSVJzNpZo72uzoDQW1D6KG7aCPz+193FdMxFtZ/hYE8idJqfsq7jHo6USnTep5tp8D4LWtSPqIJS9+U4cc8Ym8lJ94wuv8uj5DlIsflhtItJUoeNhAnkdEmUMIsLbGt6thjaw5suLGIwXg96aII8ttrigpcKpcdmqmOegLraj5h8AAQj+90zF3YhqscELTAFaWZuUAQMThYiUb/FNHAlDUttdbQAyP0iCmwvBlXj3bwwGkEZxh7Y8fY1TB+UUdVfjDXKAaoLYaWGWCmVzzxQxUQK7wSFq7btNyjcmKx2vXgKNSocDI3W0q3gacABoST1YfO0NC0OZ3VJ2PUAwXIcsOj7fJ6GGGw3hkT0GAMOIASUuHGB1NI2BNAAuhQtFj2vT4FWOBwA8AZQCJQw8v+fPYq97G8tFNng/7Ieg+y8KHAcI5wACkQOUMBG9bgUsiYNGzPHqgpWonRw8Fzw7aDForw4oGUkSvQQ4H18ev2sHhEVc+aMCAykFFh8LmGKQVJKhIlOdALmkAKIDBkf5txoCxwKdUAz0ToWOJaUGAeneA3pOjwFyZwApO7V3akpwjkl8oyOFoQqEjYfUC0cBHVCoAzuMMH42EggBKSJqxhsQWwBEu1doBqQKAktnbzMzwTSck8w4yPZwGjYeKiAjDxSHIz0HE3EjHAUOAk5RLXQHqIsOrysqUAHM8BmGZRVNw6Mi1QOeAQRaLLABABIkQAM0yABTbYCxYAC+HWBJ00xdN0r3YZU7ubbjAi0CrjFHxLMzaNEjFLz+4ScStCg4r358a5kbAtifbaHcTY18qVrMIdEEISdanHgWFdkBnM8/SEkTKfoHaS1aNTmZvNwAflsqqgZLAjBXyAMFyrIpbAVGV6oAKrCcPqAr45KYS/sfi9mObGiSlB0D+wALckOOCGOriDK83ywNfxUfTw5tHzwDGiJaJ4SU9holF5fx3X6qZhsRAQeNjT8E/kvHIKvUY1sAUZAea4Onlj9sE68EoEUB458HLCDmAB8MIw6JSiQAN73SPLEOfGU31KMYEYrTousmiyRtBTQ7ClaT3ANP6uFYKL84ahsIP6ssogAAK2ks+AYESgB6V3UYAypGWgKVqngClwwJ4MMim9fqCAHJWh0U5DQ7OVAdSk8dtdOMDCrNkgSBo/c0qyIuBDEFbkh0SUHxE+47GQEo0sga4YD6zesDkgAXwjKzLArVShiyFFWSYXkS3iSlNQsBUb4kAQKUESNv4bFLCMoBtfxJAAAACsmEpW4PjIM0DDK2ZbpZmBCz6FoZBgXsbtnLKab9EAxgAVmSeUimBgihp8IvMSfWAwTyz2AE0IhEJxVzmmrwNT0PncoCGQXQtXwua50xk3uPDI1DfqKHdklTBVYAioGcInu/CGIX1GcrkE1cTAHQHxBAprY2Ib/AxT4WBxZveQAd5CwBQsaMPgkdmgYbVQpqCW6JAP29BmFQDW+aDAMuXCMvfT9WrGXn00cmaaaXZvgDOV/4nwXQKgfTiEmisC6eemBCMrpfiElpnHRef3auBiVEA0qLWeFLEAUBBa5BCblqmQV/CgAZ1UEFS2EgCvpyuAMpGyc9BVooZsCBADmIoACXkboDAEwGNNmnABevAQcGNhceIVFDux3uWIIEPQAsjr5l1g8ClQpMAwJsOVsOFi0Uvq4cDl8PEVl0AAdaC6mFaVQiDNeeA9ECv47hpTZ7Qk1VRRwbdRax8vFXryTiYolAIwprBlZ0pa+KKl5wBU1lQRMCjFIw0l0YdXYDC6i9MgDUC6kp3+A48fLH86hBDQILLQBhZJ5hWwInm3QIHgYZEWvbV70xWqoFLAPERDLK4HM5/cWVKbX8bAMEE7o/Am2aue5ZF6OcLqqvVu8EC6f8aJbYBZOWXW5xKyBANEqjA6AskyIoAf5MBQGnKBpoPTABR+0/oFUHAU1VAKsOqV5NYgBBHwZZh1rUncwDCp7sSWwDQTYKBQdpCzmIrMgNN5QDEbEvW2QFgmmkKFOns0WDQamWLPHDNVGTniIfRQ5HqfKsg8Uue/ER8pZHd+ebUSOm7KgF63WiTIhrWg6oJYgEMYc0LhWELTvncXdcgScC3S+BnrjLYYsZK1PXQ4GJZugCuQAClGncjGcMCJwGMHx8c7mRwoVCQAMJPQO/MQBbcs68Zz2lDQgs/R85PVvPAzRJwGkC7MYIF/UDBRoHd1GhwYuAEoXDO6sFqIIUr3wOHGmZFK1zH11Bh8iGFWc8HgEoQwXvQRxHJDEUBTF/AplEfWUmWSMJpiEUvAcghlFGEQtETwA/BxQAeDBBt1IYKa4cADo6WpUuAAMg0w4DBroB1hgTiAJ/RN9REX0qcIM3Fb7b2AEEm+mOawIEXgFg1ne8ByE6fvMKVpI3IjdsAQETBiWUmjZGDQhjQTF8FgldAgNRNiACM16kCBXhkWoUp+4SP+hEEghL9k9wZjlmc6scT6cUqAASj5U5aTAbAwOEl3ICCG25JR4ffsEKYfUNKIkoY2UMcAkXDqEhrGQ2b2RrqaXjAx81CAUWeXVrAI4mGDm6bXtoAwYVMi4GSk5PUVtclscH8gIhvXQ9UiUA1unQH3gHBwkwq/5SRAaUD0GYbE0QL2MAiQbzlasuGxcYAwE0vhmvfgAe3CW/9BQfAiZ8Tnxx5COM3BRtf6U+K/tpYA+lJQO+LQPteW4WmCHRYyCQALcpWAIX8w0S5CQPI1seMBmCcEAegczCb/8FJpCzbAWD3H5NorMaMENXbcyM+SqnzMa1KAA9KRESUQB+C5mbhqFe5lVYhRtCGAK/a7AxcRIgu2O0PwDuLixjUViaEgz3FA0zqDci2tBRCSARPgRBM/NkGRlZeCFnHlEiyaQrgIgQyl66REcXNJslVzwimlyANCOKfrhClEyKOdFL7hiibMlFBQQg1jaLPAADCPz3BFXbRsbE1+oiTTkKCl8XnvRMQbUbRUgqR+ICSw/lJnACx3kIAhaIfB8W/BnkAGo4MoPAYEEA7RTnB5Sg3RinVnQRBQYS8wR+CaYzXT07BdYMDs8Gu44ABtULIyJHDl9wejIEAGo6jg0VoCpEOI0/YewzCgIzcEmGYDY8+rhtRfEyZQblSwUeDSI/X7sFhPM8FQbc4nCqKe0BtEIkeVqJcscyajxYOUfpyk2ANDYfAOmZD6zJTRSBDpgL/N5wnUqyClKcYB05MI1UBooALCvUhuAcyf9sJiv8GyJRzX/IQQCyC3ZBSzwcO9sXB4AIlRE2vh0HBpcF5grsAQPnqAA7obcALildiZ92TM224bdMmAwPQINWrPd+RCgHJxgDfwMv0YKRlEBHJnpxkJytDXXpANUtIEdWWmUSBAcJCSPkZZ0GEy8MDKof72cdh+oTQjqaLH0McSmDa3cQnJ6lQ0N/+aitLGabIwgrEzCvmmp/o49p5V0GNlRLPRbu2UehI31oa8rgCQhEB6mYuZpU0KMCA2URBW47L4EFCEEgFz8IC8xlQBN3t0iRJY+oxFKsIMEPAMBxbQZ5ChYjF24zfKVBA5UGcHmAAsQ3Zgwn9mMueQ53L9/rahkcB2PJEpl5AIasYhP/UBsSETYp00xgawArAIQDBEgPegICAY7xP353eEuT/Ty9fCWnKMRFNQQACMlLA661MINMsM2jlS7bJr8GyFo0bmasanYGCDqsgIONKQqkAGeBYAkHowDYzhhEM59lCAFQLOH9SCzwQAl9AQZI8AdUPFsoFXJbAAEoFp1vvyL6CQ8nDsdymYQNX0B+FM0EBi+IBmIX5R0i5ed+S0/eRBB2EQBmGBUDWLTLNyEHJKJOPiJaTmkSDpwQNgYCGQqA1LUHqtAwOYMi/of0CMIHTBipAIYEO2MKkkC1BQPDFD4Ax8nmll9bNkZ7bmwv1wIH6qkQQndEHQYPeXxUrLUnE28cVsctUWoZGjYVKWe9VAI7RFHZnmsoBWVmYD4xTWNtGZ9wFawr+wAASdAIf6sAjAbfucWuRAx4jNliQHDSAII30QYUYqZ4xSGTct2+WT1bCnw+AJcbNXKKSE8ZFR+fPATWLFkeHQcVH4CxT9sDtA1cAFADBk8ZBBaRRpJovyFHBAEoMwPaXYvvOh8bfQxDvxShtHKe4KQeeg/AXhcIJKBkjxwgXgB+PCAtPifdTwusJGdXJibqGQzCPyySkBZJpz9En7iGYiCX83wDeQbt1TdkV6IAAGxhL0wERTmBBzESBRUdFRMctnmVblQLazgBAsJXtHhcHCclXRoeywgpDynhVqyFWAZBYTWCEviIXzaHwMxdN05xDT5FAwDkBC0TbBYFo2ssKCNOTQkodAEG0uYMXix5sMvSBZxfQ3Egc5k+AjwvJQOEN9rFpuYXv4oFPCULWRr5AKprOYWuCATtAAlKBrcGkIICAd6cnwxqtl0lfz/5+hUR6q/mHdbFA68Qz8syO8Gibp8LetHFNF8tRAV0bEYORkJhTRQFxAMdPwUJMicmXlQKBmMsZwKoAMA1DGAAEQEnMhcBtQZgNggLxcHiAoCFFYEMAd91E7K+4vHKXBbOfJrOAG1E1YEkqxGsNwUr0w0pR2MitIQ5BlqXAA1atwMCSgBYnTuUtAxxNg0ApC4fgrhL7D5sQQM+pLcGg2RmHwIZNZPGC/cI+3Dbb8WlBSCJ/uO2txmjCBULLyHgqeRjEBLnACxYAkBvBQE2owNsMXy0kzWqADm6Oh7HbSK2kQ53AIoKAFWwN02IAuhiBIQgP30OBTUCcpQr5T2fJjB+bUd/2g5Go9sMv5CrnFlpfAWsi+mamCLtIz5VFsBrbb4AM42rGna4cyoQ2eMO3z8NN8BeNKCKBQp3jFrOL+zqP9WWCQukQGBjmPsTAChybv4zgnVctaQ+ynQlaFQJtTPSxEAsRLwRAK0pStgs2M0EBQtIBmKomNWHKHU1uDIsAg2kEHvlUc5/AgICJ34VcpskFZHSgGFydLhFCo6nCXFfWXgIGgY6R9CKIkFdswK6euK1SRkYAxdXV1Z+9UWpQQOzIqloZy0FIoAZfxX7FAEasEKHC04pAAbnGP4CkFFkEZniWC3xBD13ADNArAFjkW8nICQKAOvmzBI8y+QwMBUgcrY0WJdtSxl0hFiiptgP3hDTlmpdVwDTCwZ0BDrZS0eTQt5GALQLQQJcPsQNOkguZZwCIMTEeadTAyR+ijoz4Qo4VzZZAAAlkSVs6VUcZJepUq0Svzx14BNIbWLpMC7XFJGvfVpoWr+cAI4twmWi2I9wqgwAaiwDPtB9E7z2SlYSA4hvaKQ1nAZ/MnZ2kRZ5P60FIq16lCYDVwVsKAx1BqPRgzsOZvKTPIoBn9kCKTDuDtMFqtp2nRYWNRw6ZBc0MvZ2DYu0CLhiWBeCK9jSZwBQ2CySAafnVwKo3rdJXGWGUQv5gHlWsQQUAFUmWXi4AQNX/oqvEnkEUKG6tlZ9QkzDT1jLpmR9fWCg4wByAi0AWeNCBgYJ12ItvmMCNwrVZkYzcU5GBs8aT0XcqZ04IN6FTgQuL9dZDbIa1W0ER64dUb07oB0eE80fZ8/do84xBFGBcwGbppkJq530TW9GuGMsjLJLNAWrBU0KAKYedUoDH3QB0iGTAE7OOxuOVL8BIAMPUxKLA7HUBjHBHEQvFD87HYE40ZqAAXEF3+EI/FQAACAASURBVAA5VAcYSqwlTR4TFY8AFHwtHQXQhYMABwj490xjbrxCQRY1FA0MBmQdfy8KK5JQK5jIhiNb0AgjOAP7zB0TqcsihQUwRXSdVE4CD0RhWQx6EEYLhhYAeoE3P05iEwbgIiTEHEUiq1SOJcmGFl7Xv0dlavCgAliw5QDiemOUAuaucf5lhTXGhc5AoiqoZFu0WZDr+oQYAoJy3YAB2FsNETiWuCXLoc1tIQasfWYAMgQUTgYARFslHwpiRDUs1hBRoB0bQ7+s0NKTRd1E/RCeHiCeUK9JN5EAdJfznAEq8htHb5ADuUQCf8tY/UgQKaRCDSYrhAiA7UateS9WPksK2cYTfUrVpCTmA0SUrFBkXh0Am/veTf7P7Lb4DU8aKbKXz0zdwW3XchzRimAwkx59hHaKO2GnMbYaFW0YBYkNxWp1SEXiNNCm5g3DNIMgtw+ShZNpOpYq/Q8AswmkIiOEHX99N+JMMAC+JKYI7yrXvJWhZgcNbtz2wQA+bk7APAHTMxnOjSWcrcbzX+OZWahITJEaSlVq6X0QGs2kD7jsDlU8ixd3KQOKAgHdAVMANmNMOIuMjEusSjd7Aw4HHBUmlmJgCkxWYk4Veq5jVQ9CFDiuddoVjHF4dDYARDwtTkEhkSROFdWSdDsWaCj4BExuaA8OTiCxBNJIORyAAoMOTk1iT5wDLiZJBrs7VV4uAKKQCxESEKAfymPGhzOP0pVhBGA8ol5iCxpyOoZZFCJJRRXFTm8sA7PfEnuAEgFx0kBskwNQZhyzMLaesB4SdgBuQAKmhMetRhYAICQAP7EL9S9J8rk7xDAYgIxMIlDWBG0DAW8BYAdGkayHGwwrAi4b/r5sA0rCezgdXjtnijaFR5eSBAz/aVQ+mggCDxmYem6hDQtN369pqjuUEgAYD0BSUCT2CaA0BkkSSiDM6jOEQDOFjTDiIQAVX1TPI7bMwK6hF1sFT16bBoFTnVAAFcgndTYODzc/52xpHRZyNxDDkQBPhGMNhklGAbYDJLs3NFGGnC8lCpbuAl06ZWbRM0QQJgfnBAVVCyqR6L9SLIHQDAVNGpYiAIc1AJk8AIAA0TfDOzNArLrhf7hEtVMnMAEBCT81VCmAL7wJ+AKFpQS0Xx0tbQDcQgEJZzcdBW4AOQB2yAAFEeGWwhWAatIHABBbsCfCPlQAikYBjxdYEHgjNAUNL8OWdGkAXgMfOQDJ05gDZyTItT4pIibKF7+xXSp4Shfkxy9Vylsra8P4h50uKHAGw0KZJbkH2GZs1xvMPI3ddzg1sNxcsWHdA6IsCN0GeRJtVDCuDUWwaQAlQj0Ad2Ca6wMJA8+cfEoKOwP0EoXGHg6EdQUZaed7cUveOVMeswMfGy++GDwFsSsb6S9ehSIqVZF71JbZh6LBFLIRDiAACUrQGh3yN1sIIYIkUOeTKl1MTeQYCiMBFATQgh+ynTsCSAOav9AxNUF/AClE0gY7BIsUJiVNABBFJRT2FwgAslkF4mtM9lMDI6AGHrsDBEMhcPQBAnwmdg8o7YkIzxJYkJ77A35vQ2M8AOfeGivv6N1CumQj+RUGPQOXLeEAqgIp1Ig6o3nGdRl8PTUJyQFDEAJ/KNdr3gkIBywcNHDoiAfNW0CHClyw+AbbsU+ruOwbBAncmpU0WePmFgtJd4UAHD+zLgBSQQAugirUKWA8ERwyAjfDPLchDh3EdJRQgbHANWS4bDX2QWzJ2mJZh18YFTBxVgJsBe9gFSoE7VZXKLlzBo5G6q7l1hLxmQMMA6MLWH9PJUb3QgGZC4SBAx0BINreFj822QBjNwMgk00EK/kAtPUvcwxhc8cPRQBSsLgAbRwSGiMBLa5gDN0OekNWCnc1aV9sqeReuiznCC+PLMjJAh4xhq9iAwgOI3IvvyBg2TibaC5IlpM0Lkp8BdcGL9/LB3D9u3oJVwBZDSkkPQIITsjVS5NtqzukBoSUItLaLUeGQlRph9bxmRwAOCK8upGsTd/aP9AhFkwjBnErDQYAAT28k+5LG8IaPTLcvCciEHIbDW8PS3F7ZABuCV2xjgQ+9MHk5jktIvwbTCddCpWOGVBD4QIOfa+MURkdX70FKoRNAA08ttApUKfTq7tHm6YZAJYNRtEWHxgn4AKWIzQrKipAgSK8tk9aOQpky24DUkQGZnVQoRUBP0NDRI/UwgIAMfAoEBSLZDEgLRO1Br6SV38EF7rXIx/JAQ8E3EALBQcSgN0AFFDXMM+Lcw4EFpWDb2knRW/mRYYdfAUdfQLwWhkUCJQyms1ksgTMpHhbAHil+gEBS7anHDTwiRpCrmULHlgkaWl2VL1GDsrg1apysgeLQcKytiGpZUOcDMqz7zAAQwIiuAc+MjjuBK+JmoanK95NcXD4JyZd2Nh5dmU8IRLLDQdeCTYLvtBn6g+P6dw9JTYeVpoGi4ogu1N/K1HYkQC/YBpZAtrEZABeIfY1qIPPzFLFqQ4DDANRwxLNOQFjDca2WfiWsYh/pDePNz8H8AwduiJsSFkTWQRoen8WGw4Ahh81nyQBP5AGhR0E26ZwQ6DHcrwHTrJhA8yogTgLH9PiAFsgFGUJZgB2SLsyWzN9ASa5CB0yXwEJCam2WKEPNT54YlMBn+0OZwAdDwgEA9SnqxNDFoEDQT0NGaOFEHRADFm8F23JWUQQGhMCArWvLhNCfHChBBcNC6QNK40boQEAO+lRHA2CUxLhZyStpJ7pkDc/Cj5S9VMYHgC1PkR/KyVZmwEdKqJACDEcjSYbdxq+AKHVJUhxUMLPdHUdbAACCP33H9UAA8AELkYySGs1NZFvoAsnLu86CBTGMDtrpS3xOIHVHOVVSwUjxA3XFS3diDMPLbOzB9k7Wc9QwVJ5rhsB6E8S1AAGLXom2BIGMhblrl1bFXIYjQSmRiUtBVEKRbNsx4GKS0NiJC+HPpi9LQ76mjyf6OVwqBcGUmYEXgMTd2A6HWqzv7eGEQxBjkcBU/NVLCeshKpDLHJlq2tKGXeSSwFCJS0yAwEd0QEQYULiWW5o1uMgCv2UbVQVInoFKCv7FzYEEgB+31t4HjUs6mheCcGtRwxkMsMlBBHf1b0ADh8dZLtXOJM2kDUSjgxbWZmpAjISVgRbC4sCJugEjdR31gAp7hMAnkgTM5YXSQOZPGsHOAKwefkwknwPEBMqfn0NhJUI15ICbM0TWmmseAWuYeBQiaoWCRAA1AKbxAo92wPXEUQw7wDfnSIrnG4CGV3YXaBnPavwW4OXApQBfZxDwQ1iC6MENCEJAOKZqDFUARg48iFDTDLhNwWjqH4WHAE7PALJFQV7EwMBmYl4Mx4WDqsCAVgA3AQC/Ncp2LMA2aotBnxeNApPDKe9EVSiGS9JMEtKwJUIlwMUDac5oIEPRnapEikLMwAhzQUgJ3QiA/CiOgqWe23hYA0ZAglKDSQZOAEOC72KBJoavjfOPF3IWRciaEYtEzhLKwC2bklkNZgpRwI6WBtPAw+npsDsD6wU0TJ18JCbBy4aNIHPCstFAhRbFzkDOiYSlyULWoWJuUmHMaMPQhe5B3kbXkVL5bZfW0cOMzb+WAAAkGLfDwBkZAAVpGI4umrpsOchSIGKAzcBIjSXoBNokAlDLAFxFpsCbPTQTw5xswgtiyR9QVUGBDzWTAaVDqEAbCsATiO9za1IUezkU2NfcW/LHFaJ0Z8ACSpJVAV9AnL57hOjBs+jBFaPVyvne8dqLUfbF8GOEKVCDVsBLgxdJgBoClkAqUMmZS9cZrUUCgko/DTSHhYGPC75Dm1CIhnzGV44TgJ57DncEMTOEBWMAIEzFCASqi8BMQDtz2WwAChwVFEFYF5qEVJU837Uyx7fUGxE1YBGgu1N0nEsGiYBARCJGiv7nw4CCctmfyoGrnruhwzdwJUyHQMCWypq8T6caAAE20uVHZAlymbvOgSEAwDthEIcfAVjEQBvBRkXkhxrAm2ikI8RNt45FNuOoFokRRdegaaQOtexKJK1HiUAJWEDJgZz22IINjqFaReWG/QEzfsCRBPGyDdYRgcCrzIksE9ZRSXiAdKtH2VYAuzuqgMa3rADi5QGUH9vDzLeOQIEWwAJV4ubXVPDh5EkEzIVBjBkdMcxmAdVxQcDjxzkZr7HeTUzAQ3p9AaLaZGNHWb007EKkvOzc+9NfzgpIllL5myLFbQLygM4XgYF1J2Tvk0uFwIOEtlkSmFFA/yLJ80NAoMAXcbeHgxwl1jcouxbixCh2lPHTFx3qtaG2fp20wrwOgAL5yMrCgRJvQQtg38vXwf6doIW284PZBpHpsBJPzedw5AHCAEMS7YabRQzbkW6L7ndADPqNCkhAZiLdAMYfiZIPOYjGAwGD9Y6vGuiItqzLShPPJ6nT1V7ZoqepyOwL/dvFVxifBwAiHaMARYTQUxgAgACKxRvBh4kjk4AAwUq3gAAEeZC8yAMw5i22C0+GDtgBDwBXg98AwkROUA8S8YCBF903leViZjUa90cdTEOBrwDXHw1Bg8SIAD9EsSgIQwFDEcasGfBcl/3AGhtMD6YjLVaO7gLSl0BA32wU8o5AecqKYOtbh4BdQNIjo0geknWgXWS7wGzHxZ0A3NqHQEBcwCtNqlyt+c0AOkASngGAApBSYNSsGARwxoqz0NA/ggLh2AmkXEAlkauySUDu3QbBNpQUzkdYm+uYokbAjUmTZkCjHh5Zg4uAQ1OY2Z3mUl9vCwNoKYnFjSlbmiP4RmPUKK7eZ0DPgnn0ZqDmJDuA98yAQ+aL1PCSm9NBjcyE3BMmwCmEOyvBOilD8z03gZJS04dEK5yxwBKUnLULgA795xy0+1MXWEPe0MSTWdOSllnH4JfHofxViJmgMVAnbIMYSY+wAUMGScQ1g8AYqARnwEBAwBI5pMFeFOj84MHBNMeuweIjvkDExPKh9omslGCSVgAiN7YEB44Qpp2LiBjPdarEADOBIQdaOdMeA1XMJ8TpvwQ2tGMe61kiAcdEAoCrtBNJ2/Rhs5WfILCBiM/lIG64B5EVH5MfuQS8x03Za2ACu7cEw7NMQ8fIgA9EhYzJYmjV4svwhdqDI+guRTTWvBAXB1UdpDG1QI4DIY3NMjq48cHAg/PbAeQEFlY8rE5ClIACwBx5RxSJp0jQxFhGENVSjUQBQw2iMOKTHxkGjWS9SnbArELcrY0rwyMZT8ShykQV+FwUJMuUgaIWSeyRBZdbRACRCCiiSAml2AEGGImDUh7HGwsHG5KaxaGKsADQ18qC6KJsaYtDUsAATMPnDFfNa8EAH09YH2HsN5GykhFWAxNkwAGCSh0Vh/nMSOlhmUY7RVMBADQmDc6QPpXOVQoBbAMOyECuunUyxPgsQ0ETnBwRXQBAD4Z9IYX3tRMpbUBBbEOtydiCAIYue+9ssJjHgR/2AeVIIGbAmlLYUymQyRwZQTXBlCWmgNl48hVM7QSIL0CdJNSu2lFnk8fiZUZPRFODQCEH0ExjxJKSHJHTWlhSvJmIZZqczI+ADBfRQ6D4Q78UtkAAwsBw2I4MWsZlxhDLwD/BwD4WAUGCne4shiGGyeronSUAQXP5UkAOZ+BfwIRRANQS2eyNSEDcP67cPQAAA5dPwTl5Eg5FHSFGiQZF6BZBxttv2GoyEQFB0xSNBUW/EssG1aRABX0L0oXTk9w9P/nm+ZVMmhBQhcIGxhYOHHoHwNzJldxFQB0KHapYgBDkY+WKIQBBS3cJQYOvmYAR0qKAE8GApuhVQDTKawrE0mPBQG0gt28GoU0YHBDwfqHHhjbkDpoSWVWA6kEs0e1jAIvmkyegpM6G1IBXUzELwUOM2kAISwmADRsQ0MwYxeYL/A6RQABzliwKBgSK4MIxgogDTzGA86dDMa+XUMCLkazOuVDGApvbCfg4CQac2iJU8SvkQMoMrD+PQICV+oinEEdBm0iJT4MyAhTZgFYEnkWnG9xn0y74ilvXe25Jbli4UIJQAJDDjXiA4QDDSiVdiMi/rXIbh7VAPAPxA4UU/bFj9kDQwQKkZtHAlmRGwAt1n4c5uKmg4kORgd5WBq/V17bNiFuAu4AXIauVmwyb1tJ3gLMkljMvYJpCGEM79RBkhofAX06o1gaLwLwTDaMDQEFuzw6UlE9ASVc4VhyijlwMBC8q5TXBwY+MsgHe0VJoAJjlgAUvh8zAAcyNgUYl0e7u2JdGR5GbEOPBQRZBIQBZnrZAvJGzYKVQg8nTwskXgRp1hvgBRwEizz0V35fMqtosBADNwJ5EsGJBAriES8rADV+1ohgBwcBL3YBFAiISgIAAaiaHtpdDgh2Oj1Dg8G1gzdxdGkYQwW7CQCTNDW1GGtT5qJptqfhAAM2bhqP/YwZCWvDU8wVZmt9qQ2yMo6+KHLZ/dslAgWy5BanAIcBnb5hcjI7WBZ6AqTuASP9LHZRiHh0WQ1dJzgqMXGNqSWF7duSohXEqt3EAck4ZwUVVX45ChZEIBYeFnpOC5wPIwA/Gt0cIcKsoqTJPZ1UTRMBWA9OMqWcK8/YAIvfnzBhEwXifwgthgYgEecXBAsQZSVfVQ0ER3w4TgE8iE6ZEIwoFTYzUwGwt2El03Wp4Q2IALsOJnVYBGZdKCUBwQAqAFqlQEZJRbtrwqcgXlIIUx2NcEShuvIBbgq0XVCNBAKhUT4JQB/OBgqIf3FzY6V7OyKAOAoBASg2GU9GAA4AfSMKojG0m5gyqAe3MXWTUgDAAgxFtBcbx3gCmAYBRCEIaWdBmXYDgQdPhQMSeVkjt+IFTuC6Ij8N8+cIOhMxFvN0DJU7rf6eCTpJ9QNR1LoQQQMgEY26fApxVC5HOGr9sKU9GORpdSRjAW4rUEs3GgRFo9IJvYmKIxn3EuAwADMMjc+dCqyePSGpQbkhEXoVHwb9SJ5eMR3zbXZ4JW2BqZVw2l7pIXRrAhSAEAVRS84yK4rNO2l2wNVcCFW7FQwbADpohDhH+ALV5AgD4rQpGReMQ9tkmLIzbxPPHStlIdXCbS1hCEj4yktcH8cO9QspuSFFc2sfFMjhw8WBfwH4AL00SwUDOthSQB54xEsG0i0ACE7WuddaHtLJZxcCSUEYrDRF7xRceFE3AC2x0k8HnShj+8mn1AICDQvHh7yrNLLpdSMBOF7XG0MIKTpg3XePZSgxj4EUDQW6ERczAmkHACMqRzp7jwLBHE1J+9rgGE0jMKR9eAC3iUeONakBJAvMALJ5jyVnHDpo4HcqIQQqJDKFNBhoGQpAAb6m34tpMCwA0p2et1pv9wIkr2yOkSgpxQLKc1IqDDsWJgQWiFnICOdG5B2pQ1FQEqBk2k0FSQ8oLkFGe38tCE61lDAABt0AMaACES7m5uDMWkOQJp0/Hg41dp5mhRNyv+xrYjkRExpXAACXB7ToUYIOVBcRGpltVbe8OYgfXFsByY4hGhkpkyoB7hcF6K0uvEqfZ3griUwBA1c/lD66CQFPcuK8UwRxQHrjeyZEa4w1vRQqYTgxzxgQEhpdGRUUHRNnf4vqR4ObYGCWlrtDMwhWI0ZhExohPDYcfbYDowruYrcukRU+j0IGABZOTatOWA6DbwRHWnODFRc4PImVa24k7ATGb0kbQpcSsL4YFbkgARWhBHl6vFpBPRSyVmOdTmIXefPQCLgLUWUpNV+MAwdW3p10p0eu5BxC504BVIXy9c4JWFeJA2BjBxPZAnIBVQAZhQU1ADH4DjnMGeNHLOhzGY0L6yQtbYoXAJyb6u1PF7UZ5yAt4JwGYldYBd0VembYLQBnVTpvhSA/ckID5KwqDCHKBp0YAiR0oOcfXFD5GQY+oUJH5JqHAR8UBB9QqIcTPwQDE/cukJsaOVIbAuUBaxEVKvd3i2+Q8BAfV8nGOwKY/DtMAgkLMOnoHpCTARcGXgIUhPyYDnVrAExDQSJ1gGIMGgtYAytm5mAuUxtoB58TXTtv6wUAa0NdRSmbkMUEc15QPzEmWRQCSiw5cA1VoRQfWtxc+T0F03kr1T9b7QirrbwAXiw9TpIQLwMRz1BPIlLVz2C9KLQez0US9jMGnUkwCDWWKKWkjQlmXDZjQFxL7nsoey5VQwonAARTHV+7T2o2FlIjAghKc4pLVFWlP5YBH+iWBrccMUpWvxfLgF2Uc3GlpxBgKSA1C26DD6lECOuPBZ1vBhzxaoJkOfOGBXEfH4SpqLmcqQgHLqpA2FJvoLGFBTTtEVwPgIAWD5czgF1YKwbKK0omhid9pnsG3sdBFgMCnWEwrAt/AAxsDcl3PWYuBXYZt/VAEHZFRyu9ERMlZA7aGdcCBgAJCPb3D2AtAxKrHCcRQEh3PMxxSgZzhpKkABTYngRSabRPLwAEwOdIZ7q4CXUDSQBW4y0NAs3GAJEzApI+A3ch8L5wJxDHl31utHwtomsfuOkYFHczQFQ9YpEkspI90XQaQREGQDYArfYUTT1n+WnEVRlkMK0YFEehewNFXB9Qf7NnPPRJozTB8ggFWhokACEeqsVTFD4NFOtfQSlGkYutE1BndA5zBjM1zCAsKWfDYBYCKsZanqqU8mgF3ANrEAI/HOsHDjgi8oycUYmlahbDEym+E2RZoJ7CuZQvFIZ+Jo+CNsk+dvgAXSsCovgCRS0tyH+aFYaA2V8ApQLIFAW2ZfgiAlIEuwIO4Ap2I1xnL9wAdig3UgIGf6YE6DbBBHsBdxUYPHjSAHNWkIRV4yToTJo9fHKeIa32X0luKS0KMxP3Ko1eRBJCWkIMxCT0QmGFVau4JCE8fyjMBrtGXRFQD0ey3ylvRggAFQMds0jrARM9SsnGPBPwES6Nxm00yQBywllTABaqCdwPMUoO5Qd85Skqddq+OgvwnB0cAXVO92EWHA4IdbRkNjHKtgz1P9igRVKWJTcjwZrR8wLfBG0HCOFOoHq8bxdTQkAxKg8nE1DGHtA3kQgro0sY9PUYwjnZqgN5FQeHiEMAFRkElNIELGVYpCzs7psuagceOx6VnFMNPy/MDQe9BwEqPVUNBAhc0tpXAFewAxZ+AKsGSriss+52JIsIOj6JVHuNtiQnblFpaV8ED8LHvw4EmBgHL1UP5gNrBQ0SQdz+AxUBqnMDNuBtmgbCMweoGxIq9AbOQIyvOd0DVEUOXzQAcJCuFF52j5Jz5aHRQ5YwMny8QQJcFYgAF1sGkRMQBTDDzDdfK4SKytaorCm44gSOswA1lc1IVWqFuh+6x3LnBSUAE2QIWigFHb3YC1BVDwWdb4eIFzrNRimjqSKpwzltIIWEdI49Mh06XQYKBw41oWjUAHwgEoKXEKItKQEDAAsANWhxAN8K2QR2g1UjAts3mDkh2jA/LHK7BM5OEQ6oBqLLHj0aA3U3MX2Kb1wEBNIHNul/ogAnOGEERQWVVxvZA01dshtiBA9sUJqjJEs0APzrxA5TLhld+ImbOIIBSAJ5CsWQ9nwDE4EAmwYAFsoF28p6D1uFMYMFfgYtE6qkNwAATiwqvE9QADoAAQBqF4wG3QAumBeeN0klpFMCJGmFA9QrBAiYUiAsAFvNnm/HCXOBHKIZXyFlQikDC34xeT4IqQES+kh8NAMYAUEAvgB0HiVoCiMIbI4DGSYNQndiOymW01MRHDwWzs/FkmNBosBbZlMJj0LSAQJUiguvPQAHSxcATgAEbkceKlAmA966PQGGvYaul2NcZG64cOS55stIjxIVAZyuYlwBAVoJLrV6cSQeOwLpDQQb3gMFBUOMOKCAHgTAJd/0fsZGRCZz9eoBhQZ9Lx+BmQgjUNWgNZEbkzIzJz7Kn22XMHV5p49UihqXk6EAeqS6kDqzQcAcjElhAwsAIw4bkjXuBXHmkwJFAT8NLgCQSA9fAmoWAII8yBinKIFM5qNFDVITCBY3q1P2BKNnIPIJoA1wSGtOVkMVL0wuW3qGmRItFEJdIwMNRwI4VlZyFA5ntqYu3bk8FuzvX73m+0e8MiSObrkfXIS3PqwgW30csgKb+sNWNAqkAUAHHBcAHisPF8KyNVwdjib4CQEEqB8BBk3RmxoOcAYqEdnBQnikHk+GCzazSTmuSQXIjV1IPVWWBJEz61wSEA0AQA89r+DVIWexHfEtWzwaxWhXkAxh4jFolqsEVsMROEk9ijfAAR5jTmj6exsBtYRyIiMoZ/4tVhPlPMTKWBfLMQIxUwEAmQxJGCMFSwPjJwj2GUxYFhcWg5u0ntEASB9dCwNnhlcp7wADVo2t9ZEqG8wJWw3bW4IBpoWxDiGWcPxTjgYaN78JGGW0oA4BFsFpqTAKAAQ80REueg8DlcPFnx1jXTAK5NnxwgEb60cNmUb1gDo4IDUGyQgCAW8uBE8AClg+kQEACiJyVT5uW8RBG87AFApFlOwHAicmhoIYJ5YKAQzVZCfCeuuSnEUSeZckEiordDgJUX3LlPazKnfNjiIeqMxVZAZZADTEEkZ8EXGL+gFGwrjaTHyCEb//H6AY7NQKJgsWLAEZPFuLZnZGRnQtp1EuJRVuJTGdca2pHwCthB51+ZgAuXp+lRMyJ2SAgrYB6m0Q+/4YDM6aKGi/fSuVCQVuWtMBKztbqWEoa85PVdo7zihmsFxiXjnaYQAUn5bbKOh6s08RBhjdaU82QD8htgUalV8OGmIHAFTgUJyiMgTgxg8fON4ZAaBIgnxJeaqd1gRvBBMITAdGJWRKWx0lAVHR0j4AdvYAdQNaQJUDRHlHml5cSLMjaYxAqHmbAaTZAZcZ5s6JLJGip7sCXaw2LCRnK1YMO4sFRAgVWgfXMfc+zt038JeI6lkCDQU5yCGeZRBOA9aMG3e0AZ7cmQmKjgeCWvmJnn7yAwY8uoEEL1wLBADizps1VFIzm5UYtBHFT5Qy46UAsQTBZCwPgljNPekNGEwdic0FR1JmP5AAhShTl4MCWwq2By1NKlUqzQQGAidkywDoSgYGtQ8JRdefJLqPjw5YsD85GiBWlRsDZ2GzVDkCvRSyUzIq16YUXEBLd2kGn+rLIwAAAK1JREFUf54DD3C0WwmGPi9OSjpCA0A7fFwUZTm0ktDZLl5VXmbFDDQACl7+QSry5QCM2bfNC+WAFj1LAzLsiwEBaQCW/1EGcMN/tG8OViQtylulBUxRADYm5SEBRAcAARkeMC5iRNgZhOoxnz4oHApa6gD3ASdbmF188wxpDZVKUL4RUhTSSRvrQAZLDcgauImabgJzkXIaALePAXot1j6Bdwe3AXoQAnXMFVuCApGWbjuRvTu7AAAAAElFTkSuQmCC`;function Cn(e){let t=z.useRef(void 0),n=z.useCallback(t=>{let n=e.map(e=>{if(e!=null){if(typeof e==`function`){let n=e,r=n(t);return typeof r==`function`?r:()=>{n(null)}}return e.current=t,()=>{e.current=null}}});return()=>{n.forEach(e=>e==null?void 0:e())}},e);return z.useMemo(()=>e.every(e=>e==null)?null:e=>{t.current&&(t.current(),t.current=void 0),e!=null&&(t.current=n(e))},e)}function wn(e){if(e.naturalWidth<1024&&e.naturalHeight<1024){if(e.naturalWidth<1||e.naturalHeight<1)return;let t=e.naturalWidth/e.naturalHeight;e.width=Math.round(t>1?1024*t:1024),e.height=Math.round(t>1?1024:1024/t)}}async function Tn(e){let t={},n=[],r=e=>{try{return e.startsWith(`/`)||new URL(e),!0}catch{return!1}},i=e=>{try{return!e.startsWith(`/`)&&new URL(e,window.location.origin).origin!==window.location.origin}catch{return!1}};return Object.entries(e).forEach(([e,a])=>{if(typeof a==`string`){let o=a||`data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==`;if(!r(o)){console.warn(`Uniform "${e}" has invalid URL "${o}". Skipping image loading.`);return}let s=new Promise((n,r)=>{let a=new Image;i(o)&&(a.crossOrigin=`anonymous`),a.onload=()=>{wn(a),t[e]=a,n()},a.onerror=()=>{console.error(`Could not set uniforms. Failed to load image at ${o}`),r()},a.src=o});n.push(s)}else if(a instanceof HTMLImageElement){let r=a.decode().then(()=>{wn(a),t[e]=a});n.push(r)}else t[e]=a}),await Promise.all(n),t}var En=(0,z.forwardRef)(function({fragmentShader:e,uniforms:t,webGlContextAttributes:n,speed:r=0,frame:i=0,width:a,height:o,minPixelRatio:s,maxPixelCount:c,mipmaps:l,style:u,...d},f){let[p,m]=(0,z.useState)(!1),h=(0,z.useRef)(null),g=(0,z.useRef)(null),_=(0,z.useRef)(n);(0,z.useEffect)(()=>((async()=>{let n=await Tn(t);h.current&&!g.current&&(g.current=new Rt(h.current,e,n,_.current,r,i,s,c,l),m(!0))})(),()=>{var e;(e=g.current)==null||e.dispose(),g.current=null}),[e]),(0,z.useEffect)(()=>{let e=!1;return(async()=>{let n=await Tn(t);if(!e){var r;(r=g.current)==null||r.setUniforms(n)}})(),()=>{e=!0}},[t,p]),(0,z.useEffect)(()=>{var e;(e=g.current)==null||e.setSpeed(r)},[r,p]),(0,z.useEffect)(()=>{var e;(e=g.current)==null||e.setMaxPixelCount(c)},[c,p]),(0,z.useEffect)(()=>{var e;(e=g.current)==null||e.setMinPixelRatio(s)},[s,p]),(0,z.useEffect)(()=>{var e;(e=g.current)==null||e.setFrame(i)},[i,p]);let v=Cn([h,f]);return(0,R.jsx)(`div`,{ref:v,style:a!==void 0||o!==void 0?{width:typeof a==`string`&&isNaN(+a)===!1?+a:a,height:typeof o==`string`&&isNaN(+o)===!1?+o:o,...u}:u,...d})});En.displayName=`ShaderMount`;function Dn(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let a in e)if(a===`colors`){var n,r,i;let a=Array.isArray(e.colors),o=Array.isArray(t.colors);if(!a||!o){if(Object.is(e.colors,t.colors)===!1)return!1;continue}if(((n=e.colors)==null?void 0:n.length)!==((r=t.colors)==null?void 0:r.length)||!((i=e.colors)!=null&&i.every((e,n)=>{var r;return e===((r=t.colors)==null?void 0:r[n])})))return!1}else if(Object.is(e[a],t[a])===!1)return!1;return!0}var V={name:`Default`,params:{...B,speed:1,frame:0,colors:[`#e0eaff`,`#241d9a`,`#f75092`,`#9f50d3`],distortion:.8,swirl:.1,grainMixer:0,grainOverlay:0}};({...B}),{...B},{...B};var On=(0,z.memo)(function({speed:e=V.params.speed,frame:t=V.params.frame,colors:n=V.params.colors,distortion:r=V.params.distortion,swirl:i=V.params.swirl,grainMixer:a=V.params.grainMixer,grainOverlay:o=V.params.grainOverlay,fit:s=V.params.fit,rotation:c=V.params.rotation,scale:l=V.params.scale,originX:u=V.params.originX,originY:d=V.params.originY,offsetX:f=V.params.offsetX,offsetY:p=V.params.offsetY,worldWidth:m=V.params.worldWidth,worldHeight:h=V.params.worldHeight,...g}){let _={u_colors:n.map(mn),u_colorsCount:n.length,u_distortion:r,u_swirl:i,u_grainMixer:a,u_grainOverlay:o,u_fit:Gt[s],u_rotation:c,u_scale:l,u_offsetX:f,u_offsetY:p,u_originX:u,u_originY:d,u_worldWidth:m,u_worldHeight:h};return(0,R.jsx)(En,{...g,speed:e,frame:t,fragmentShader:en,uniforms:_})},Dn),H={name:`Default`,params:{...Wt,speed:1,frame:0,scale:.6,colorBack:`#000000`,colorFront:`#00b2ff`,shape:`sphere`,type:`4x4`,size:2}};({...Wt}),{...Wt},{...B},{...B},{...B};var kn=(0,z.memo)(function({speed:e=H.params.speed,frame:t=H.params.frame,colorBack:n=H.params.colorBack,colorFront:r=H.params.colorFront,shape:i=H.params.shape,type:a=H.params.type,pxSize:o,size:s=o===void 0?H.params.size:o,fit:c=H.params.fit,scale:l=H.params.scale,rotation:u=H.params.rotation,originX:d=H.params.originX,originY:f=H.params.originY,offsetX:p=H.params.offsetX,offsetY:m=H.params.offsetY,worldWidth:h=H.params.worldWidth,worldHeight:g=H.params.worldHeight,..._}){let v={u_colorBack:mn(n),u_colorFront:mn(r),u_shape:nn[i],u_type:rn[a],u_pxSize:s,u_fit:Gt[c],u_scale:l,u_rotation:u,u_offsetX:p,u_offsetY:m,u_originX:d,u_originY:f,u_worldWidth:h,u_worldHeight:g};return(0,R.jsx)(En,{..._,speed:e,frame:t,fragmentShader:tn,uniforms:v})}),U={name:`Default`,params:{...B,fit:`cover`,scale:.6,speed:0,frame:0,colorFront:`#9fadbc`,colorBack:`#ffffff`,contrast:.3,roughness:.4,fiber:.3,fiberSize:.2,crumples:.3,crumpleSize:.35,folds:.65,foldCount:5,fade:0,drops:.2,seed:5.8}};({...B}),{...B},{...B};var An=(0,z.memo)(function({speed:e=U.params.speed,frame:t=U.params.frame,colorFront:n=U.params.colorFront,colorBack:r=U.params.colorBack,image:i=``,contrast:a=U.params.contrast,roughness:o=U.params.roughness,fiber:s=U.params.fiber,crumples:c=U.params.crumples,folds:l=U.params.folds,drops:u=U.params.drops,seed:d=U.params.seed,fiberScale:f,fiberSize:p=f===void 0?U.params.fiberSize:.2/f,crumplesScale:m,crumpleSize:h=m===void 0?U.params.crumpleSize:.2/m,blur:g,fade:_=g===void 0?U.params.fade:g,foldsNumber:v,foldCount:y=v===void 0?U.params.foldCount:v,fit:b=U.params.fit,scale:x=U.params.scale,rotation:S=U.params.rotation,originX:C=U.params.originX,originY:w=U.params.originY,offsetX:T=U.params.offsetX,offsetY:E=U.params.offsetY,worldWidth:D=U.params.worldWidth,worldHeight:O=U.params.worldHeight,...k}){let ee=typeof window<`u`&&{u_noiseTexture:xn()},A={u_image:i,u_colorFront:mn(n),u_colorBack:mn(r),u_contrast:a,u_roughness:o,u_fiber:s,u_fiberSize:p,u_crumples:c,u_crumpleSize:h,u_foldCount:y,u_folds:l,u_fade:_,u_drops:u,u_seed:d,...ee,u_fit:Gt[b],u_scale:x,u_rotation:S,u_offsetX:T,u_offsetY:E,u_originX:C,u_originY:w,u_worldWidth:D,u_worldHeight:O};return(0,R.jsx)(En,{...k,speed:e,frame:t,fragmentShader:an,mipmaps:[`u_image`],uniforms:A})},Dn),W={name:`Default`,params:{...B,fit:`cover`,speed:0,frame:0,colorBack:`#00000000`,colorShadow:`#000000`,colorHighlight:`#ffffff`,shadows:.25,size:.5,angle:0,distortionShape:`prism`,highlights:.1,shape:`lines`,distortion:.5,shift:0,blur:0,edges:.25,stretch:0,margin:0,marginLeft:0,marginRight:0,marginTop:0,marginBottom:0,grainMixer:0,grainOverlay:0}};({...B}),{...B},{...B};var jn=(0,z.memo)(function({speed:e=W.params.speed,frame:t=W.params.frame,colorBack:n=W.params.colorBack,colorShadow:r=W.params.colorShadow,colorHighlight:i=W.params.colorHighlight,image:a=``,shadows:o=W.params.shadows,angle:s=W.params.angle,distortion:c=W.params.distortion,distortionShape:l=W.params.distortionShape,highlights:u=W.params.highlights,shape:d=W.params.shape,shift:f=W.params.shift,blur:p=W.params.blur,edges:m=W.params.edges,margin:h,marginLeft:g=h==null?W.params.marginLeft:h,marginRight:_=h==null?W.params.marginRight:h,marginTop:v=h==null?W.params.marginTop:h,marginBottom:y=h==null?W.params.marginBottom:h,grainMixer:b=W.params.grainMixer,grainOverlay:x=W.params.grainOverlay,stretch:S=W.params.stretch,count:C,size:w=C===void 0?W.params.size:(1/(C*1.6))**(1/6)/.7-.5,fit:T=W.params.fit,scale:E=W.params.scale,rotation:D=W.params.rotation,originX:O=W.params.originX,originY:k=W.params.originY,offsetX:ee=W.params.offsetX,offsetY:A=W.params.offsetY,worldWidth:j=W.params.worldWidth,worldHeight:te=W.params.worldHeight,...ne}){let re={u_image:a,u_colorBack:mn(n),u_colorShadow:mn(r),u_colorHighlight:mn(i),u_shadows:o,u_size:w,u_angle:s,u_distortion:c,u_shift:f,u_blur:p,u_edges:m,u_stretch:S,u_distortionShape:cn[l],u_highlights:u,u_shape:sn[d],u_marginLeft:g,u_marginRight:_,u_marginTop:v,u_marginBottom:y,u_grainMixer:b,u_grainOverlay:x,u_fit:Gt[T],u_scale:E,u_rotation:D,u_offsetX:ee,u_offsetY:A,u_originX:O,u_originY:k,u_worldWidth:j,u_worldHeight:te};return(0,R.jsx)(En,{...ne,speed:e,frame:t,fragmentShader:on,mipmaps:[`u_image`],uniforms:re})}),G={name:`Default`,params:{...B,fit:`cover`,speed:0,frame:0,colorFront:`#94ffaf`,colorBack:`#000c38`,colorHighlight:`#eaff94`,type:`8x8`,size:2,colorSteps:2,originalColors:!1,inverted:!1}};({...B}),{...B},{...B};var Mn=(0,z.memo)(function({speed:e=G.params.speed,frame:t=G.params.frame,colorFront:n=G.params.colorFront,colorBack:r=G.params.colorBack,colorHighlight:i=G.params.colorHighlight,image:a=``,type:o=G.params.type,colorSteps:s=G.params.colorSteps,originalColors:c=G.params.originalColors,inverted:l=G.params.inverted,pxSize:u,size:d=u===void 0?G.params.size:u,fit:f=G.params.fit,scale:p=G.params.scale,rotation:m=G.params.rotation,originX:h=G.params.originX,originY:g=G.params.originY,offsetX:_=G.params.offsetX,offsetY:v=G.params.offsetY,worldWidth:y=G.params.worldWidth,worldHeight:b=G.params.worldHeight,...x}){let S={u_image:a,u_colorFront:mn(n),u_colorBack:mn(r),u_colorHighlight:mn(i),u_type:rn[o],u_pxSize:d,u_colorSteps:s,u_originalColors:c,u_inverted:l,u_fit:Gt[f],u_rotation:m,u_scale:p,u_offsetX:_,u_offsetY:v,u_originX:h,u_originY:g,u_worldWidth:y,u_worldHeight:b};return(0,R.jsx)(En,{...x,speed:e,frame:t,fragmentShader:ln,uniforms:S})},Dn),K={name:`Default`,params:{...B,scale:1,fit:`contain`,speed:0,frame:0,spread:.6,bias:1,angle:0,perspective:.1,count:35,dispersion:1,dispersionShift:0,dispersionColor:.6,focusCenter:.8,focusEdges:1,swirl:.35,noise:0,noiseFrequency:.25,noiseOffset:0,lensBulge:0,lensCircle:0,grainMixer:0,grainOverlay:0,imageX:0,imageY:0}};({...B}),{...B},{...B};var Nn=(0,z.memo)(function({speed:e=K.params.speed,frame:t=K.params.frame,image:n=``,spread:r=K.params.spread,bias:i=K.params.bias,angle:a=K.params.angle,perspective:o=K.params.perspective,count:s=K.params.count,dispersion:c=K.params.dispersion,dispersionShift:l=K.params.dispersionShift,dispersionColor:u=K.params.dispersionColor,focusCenter:d=K.params.focusCenter,focusEdges:f=K.params.focusEdges,swirl:p=K.params.swirl,noise:m=K.params.noise,noiseFrequency:h=K.params.noiseFrequency,noiseOffset:g=K.params.noiseOffset,lensBulge:_=K.params.lensBulge,lensCircle:v=K.params.lensCircle,grainMixer:y=K.params.grainMixer,grainOverlay:b=K.params.grainOverlay,imageX:x=K.params.imageX,imageY:S=K.params.imageY,fit:C=K.params.fit,scale:w=K.params.scale,rotation:T=K.params.rotation,originX:E=K.params.originX,originY:D=K.params.originY,offsetX:O=K.params.offsetX,offsetY:k=K.params.offsetY,worldWidth:ee=K.params.worldWidth,worldHeight:A=K.params.worldHeight,...j}){let te={u_image:n,u_spread:r,u_bias:i,u_angle:a,u_perspective:o,u_count:s,u_dispersion:c,u_dispersionShift:l,u_dispersionColor:u,u_focusCenter:d,u_focusEdges:f,u_swirl:p,u_noise:m,u_noiseFrequency:h,u_noiseOffset:g,u_lensBulge:_,u_lensCircle:v,u_grainMixer:y,u_grainOverlay:b,u_imageX:x,u_imageY:S,u_fit:Gt[C],u_rotation:T,u_scale:w,u_offsetX:O,u_offsetY:k,u_originX:E,u_originY:D,u_worldWidth:ee,u_worldHeight:A};return(0,R.jsx)(En,{...j,speed:e,frame:t,fragmentShader:un,mipmaps:[`u_image`],uniforms:te})},Dn),q={name:`Default`,params:{...B,fit:`cover`,speed:0,frame:0,colorBack:`#f2f1e8`,colorFront:`#2b2b2b`,size:.5,radius:1.25,contrast:.4,originalColors:!1,inverted:!1,grainMixer:.2,grainOverlay:.2,grainSize:.5,grid:`hex`,type:`gooey`}};({...B}),{...B},{...B};var Pn=(0,z.memo)(function({speed:e=q.params.speed,frame:t=q.params.frame,colorFront:n=q.params.colorFront,colorBack:r=q.params.colorBack,image:i=``,size:a=q.params.size,radius:o=q.params.radius,contrast:s=q.params.contrast,originalColors:c=q.params.originalColors,inverted:l=q.params.inverted,grainMixer:u=q.params.grainMixer,grainOverlay:d=q.params.grainOverlay,grainSize:f=q.params.grainSize,grid:p=q.params.grid,type:m=q.params.type,fit:h=q.params.fit,scale:g=q.params.scale,rotation:_=q.params.rotation,originX:v=q.params.originX,originY:y=q.params.originY,offsetX:b=q.params.offsetX,offsetY:x=q.params.offsetY,worldWidth:S=q.params.worldWidth,worldHeight:C=q.params.worldHeight,...w}){let T={u_image:i,u_colorFront:mn(n),u_colorBack:mn(r),u_size:a,u_radius:o,u_contrast:s,u_originalColors:c,u_inverted:l,u_grainMixer:u,u_grainOverlay:d,u_grainSize:f,u_grid:pn[p],u_type:fn[m],u_fit:Gt[h],u_rotation:_,u_scale:g,u_offsetX:b,u_offsetY:x,u_originX:v,u_originY:y,u_worldWidth:S,u_worldHeight:C};return(0,R.jsx)(En,{...w,speed:e,frame:t,fragmentShader:dn,uniforms:T})},Dn),Fn=4,In=128,Ln=(e,t)=>{let n=255,r=0;for(let i of e)n=Math.min(n,i[t]),r=Math.max(r,i[t]);return r-n},Rn=e=>{if(e.colors.length<2)return null;let t={r:Ln(e.colors,`r`),g:Ln(e.colors,`g`),b:Ln(e.colors,`b`)},n=Object.keys(t).reduce((e,n)=>t[n]>t[e]?n:e,`r`),r=[...e.colors].sort((e,t)=>e[n]-t[n]),i=e.weight/2,a=0,o=1;for(let e=0;e<r.length-1&&(a+=r[e].weight,o=e+1,!(a>=i));e+=1);let s=r.slice(0,o),c=r.slice(o);return[{colors:s,weight:s.reduce((e,t)=>e+t.weight,0)},{colors:c,weight:c.reduce((e,t)=>e+t.weight,0)}]},zn=e=>{let t=e.colors.reduce((e,t)=>({r:e.r+t.r*t.weight,g:e.g+t.g*t.weight,b:e.b+t.b*t.weight}),{r:0,g:0,b:0});return{r:Math.round(t.r/e.weight),g:Math.round(t.g/e.weight),b:Math.round(t.b/e.weight),weight:e.weight}},Bn=({r:e,g:t,b:n})=>`#${e.toString(16).padStart(2,`0`)}${t.toString(16).padStart(2,`0`)}${n.toString(16).padStart(2,`0`)}`,Vn=(e,t=5)=>{if(t<=0)return[];let n=new Map;for(let t=0;t<e.length;t+=4){if(e[t+3]<In)continue;let r=e[t],i=e[t+1],a=e[t+2],o=r>>Fn<<8|i>>Fn<<4|a>>Fn,s=n.get(o);s?(s.r+=r,s.g+=i,s.b+=a,s.weight+=1):n.set(o,{r,g:i,b:a,weight:1})}let r=[...n.values()].map(e=>({r:Math.round(e.r/e.weight),g:Math.round(e.g/e.weight),b:Math.round(e.b/e.weight),weight:e.weight}));if(r.length===0)return[];let i=[{colors:r,weight:r.reduce((e,t)=>e+t.weight,0)}];for(;i.length<Math.min(t,r.length);){let e=-1,t=-1;for(let n=0;n<i.length;n+=1){let r=i[n];if(r.colors.length<2)continue;let a=Math.max(Ln(r.colors,`r`),Ln(r.colors,`g`),Ln(r.colors,`b`))*Math.sqrt(r.weight);a>t&&(t=a,e=n)}if(e<0)break;let n=Rn(i[e]);if(!n)break;i.splice(e,1,...n)}return i.map(zn).sort((e,t)=>t.weight-e.weight).map(Bn)},Hn=(e,{silent:t=!1}={})=>new Promise(n=>{let r=new Image;r.crossOrigin=`Anonymous`,r.onload=()=>{let e=document.createElement(`canvas`),i=e.getContext(`2d`);if(!i)n(null);else{e.width=50,e.height=50;try{i.imageSmoothingEnabled=!0,i.imageSmoothingQuality=`high`,i.drawImage(r,0,0,50,50),n(i.getImageData(0,0,50,50).data)}catch(e){t||console.warn(`Failed to read image pixels for color extraction`,e),n(null)}}},r.onerror=e=>{t||console.warn(`Failed to load image for color extraction`,e),n(null)},r.src=e}),Un=async(e,t=5)=>{let n=await Hn(e);return n?Vn(n,t):[]},Wn=(e,t,n)=>{let r=e.setUniformValues;n&&typeof r==`function`?r(t):e.setUniforms(t)},Gn=Object.freeze({antialias:!1,depth:!1}),Kn=e=>(t=>{if(e.current=t,t)return()=>{var n;e.current=null;let r=(n=t.paperShaderMount)==null?void 0:n.canvasElement;if(!r)return;let i=r.getContext(`webgl2`);queueMicrotask(()=>{var e;!i||r.isConnected||i.isContextLost()||(e=i.getExtension(`WEBGL_lose_context`))==null||e.loseContext()})}}),qn=921600,Jn=.12,Yn=300,Xn=e=>Math.min(1,Math.max(0,e/255)),Zn=e=>Math.min(2,Math.max(0,e)),Qn=e=>Math.min(1,Math.max(0,e)),$n=(e,t,n)=>e+(t-e)*n,er=(e,t,n,r,i)=>(Xn(e)*.22+Xn(t)*.18+Xn(n)*.22+Xn(r)*.28+Xn(i)*.1)**.55,tr=(e,t,n)=>Math.max(n*.84,Qn((e-t)*7)),nr=(e,t)=>Qn(e*.42+t*.85),rr=(e,t)=>Math.max(e,t),ir=(e,t,n)=>n?nr(e,t):Qn(e),ar=(e,t,n,r)=>Zn(r?e*Jn:$n(e,t,n)),or=(e,t,n)=>{var r,i,a,o;let s=(r=e[0])==null?t.secondaryColor:r;if(n===`cover-only`){var c,l,u,d,f;let t=(c=e[1])==null?s:c,n=(l=e[2])==null?t:l;return{ditheringBack:n,ditheringFront:s,mesh:[s,t,n,(u=e[3])==null?s:u,(d=e[4])==null?t:d,(f=e[5])==null?n:f]}}let p=(i=e[1])==null?t.primaryColor:i,m=(a=e[2])==null?s:a,h=(o=e[3])==null?p:o;return{ditheringBack:t.backgroundColor,ditheringFront:s,mesh:[s,p,m,h,t.backgroundColor,t.accentColor]}},sr=z.memo(({theme:e,coverUrl:t,audioPower:n,audioBands:r,staticMode:i,paused:a,tuning:o,blendMs:s=0,blendProgress:c})=>{let l=(0,z.useRef)(null),u=(0,z.useRef)(null),d=(0,z.useMemo)(()=>Kn(l),[]),p=(0,z.useMemo)(()=>Kn(u),[]),m=(0,z.useRef)(null),h=(0,z.useRef)(null),g=(0,z.useRef)(a),_=(0,z.useRef)(+!a),[v,y]=(0,z.useState)([]),b=o==null?f:o,x=b.displayMode!==`mesh`,S=b.displayMode!==`dithering`;g.current=a;let C=Xe();(0,z.useEffect)(()=>{let e=!0;return t?(Un(t,6).then(t=>{e&&(y(t),C())}),()=>{e=!1}):(y([]),C(),()=>{e=!1})},[t,C]);let w=(0,z.useMemo)(()=>or(v,e,b.colorSource),[v,e,b.colorSource]),T=rt([e.backgroundColor,w.ditheringBack,w.ditheringFront,...w.mesh],s,c),[E,D,O]=T,k=(0,z.useMemo)(()=>({ditheringBack:D,ditheringFront:O,mesh:T.slice(3)}),[T,D,O]);return(0,z.useEffect)(()=>{var e,t;let a=(e=l.current)==null?void 0:e.paperShaderMount,o=(t=u.current)==null?void 0:t.paperShaderMount;if(i){a==null||a.setSpeed(0),o==null||o.setSpeed(0);return}let s=0,c=new WeakMap,d=(e,t,n)=>{let r=c.get(e);r||(r={},c.set(e,r)),r[t]!==n&&(r[t]=n,e.style[t]=n)},f=0,p=0,v=0,y=0,x=0,C=0,w=null,T=(e,t)=>$n(ar(e,t,y,!0),ar(e,t,y,!1),_.current),E=e=>{var t,i;s=requestAnimationFrame(E);let a=g.current,o=w===null?0:1-Math.exp((w-e)/Yn);w=e,_.current=$n(_.current,+!a,o);let c=a?0:Xn(n.get()),D=a?0:Xn(r.bass.get()),O=a?0:er(r.bass.get(),r.lowMid.get(),r.mid.get(),r.vocal.get(),r.treble.get()),k=a?0:Xn(Math.max(r.mid.get(),r.vocal.get()));f=$n(f,c,.12),p=$n(p,D,.16),v=$n(v,k,.13),C=b.enhancedBeatResponse?tr(O,x,C):0,x=O;let ee=!a&&Oe()&&ke(ye.latentPulse)>0?nr(O,rr(De.get(),Ae.get())):ir(O,C,b.enhancedBeatResponse);y=$n(y,ee,ee>y?.42:.14);let A=(t=l.current)==null?void 0:t.paperShaderMount,j=(i=u.current)==null?void 0:i.paperShaderMount;if(A){let e=T(b.ditheringSpeed,b.ditheringAudioSpeed);A.setSpeed(e),Wn(A,{u_pxSize:Math.max(.5,b.ditheringSize-p*b.ditheringSize*.34)},e!==0)}if(j){let e=T(b.meshSpeed,b.meshAudioSpeed);j.setSpeed(e),Wn(j,{u_distortion:b.meshDistortion+f*.62,u_swirl:b.meshSwirl+v*.38},e!==0)}m.current&&(d(m.current,`opacity`,S?`${Math.min(1,b.ditheringOpacity+p*.25)}`:`1`),d(m.current,`transform`,`scale(${1.015+p*.025})`)),h.current&&(d(h.current,`filter`,`saturate(${1.04+v*.34}) brightness(${.94+f*.16})`),d(h.current,`transform`,`scale(${1.025+f*.018})`))};return s=requestAnimationFrame(E),()=>cancelAnimationFrame(s)},[r,n,S,i,b]),(0,R.jsxs)(`div`,{className:`absolute inset-0 z-0 overflow-hidden`,style:{backgroundColor:E,pointerEvents:`none`},children:[S&&(0,R.jsx)(`div`,{ref:h,className:`absolute inset-0`,style:{transform:`scale(1.025)`,transformOrigin:`center`},children:(0,R.jsx)(On,{ref:p,width:`100%`,height:`100%`,colors:k.mesh,distortion:b.meshDistortion,swirl:b.meshSwirl,grainMixer:0,grainOverlay:.01,speed:i?0:b.meshSpeed,minPixelRatio:1,maxPixelCount:qn,webGlContextAttributes:Gn,style:{width:`100%`,height:`100%`}})}),x&&(0,R.jsx)(`div`,{ref:m,className:`absolute inset-0`,style:{mixBlendMode:S?`soft-light`:`normal`,opacity:S?b.ditheringOpacity:1,transform:`scale(1.015)`,transformOrigin:`center`},children:(0,R.jsx)(kn,{ref:d,width:`100%`,height:`100%`,colorBack:k.ditheringBack,colorFront:k.ditheringFront,shape:`warp`,type:`4x4`,size:b.ditheringSize,speed:i?0:b.ditheringSpeed,minPixelRatio:1,maxPixelCount:qn,webGlContextAttributes:Gn,style:{width:`100%`,height:`100%`}})}),b.overlayEnabled&&b.overlayOpacity>0&&(0,R.jsx)(`div`,{className:`absolute inset-0`,style:{backgroundColor:E,opacity:b.overlayOpacity}})]})}),cr={id:`bg-latent`,titleKey:`options.latentBackgroundSettings`},lr={id:`bg-latent-dithering`,titleKey:`options.latentDitheringGroup`},ur={id:`bg-latent-mesh`,titleKey:`options.latentMeshGroup`},dr=e=>e.toFixed(1),fr=e=>e.toFixed(2),pr=({t:e,tuning:t,onTuningChange:n,onSliderPointerDown:r,onSliderCommit:i})=>{let a={onDragStart:r,onDragEnd:i};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(A,{def:cr,children:[(0,R.jsx)(M,{label:e(`options.latentDisplayMode`),children:(0,R.jsx)(re,{value:t.displayMode,options:[{value:`dithering`,label:e(`options.latentDisplayDithering`)},{value:`mesh`,label:e(`options.latentDisplayMesh`)},{value:`both`,label:e(`options.latentDisplayBoth`)}],onChange:e=>n==null?void 0:n({displayMode:e})})}),(0,R.jsx)(M,{label:e(`options.latentColorSource`),children:(0,R.jsx)(re,{value:t.colorSource,options:[{value:`cover-theme`,label:e(`options.latentColorSourceCoverTheme`)},{value:`cover-only`,label:e(`options.latentColorSourceCoverOnly`)}],onChange:e=>n==null?void 0:n({colorSource:e})})}),(0,R.jsx)(N,{label:e(`options.latentDynamicOnlyInPlayer`),note:e(`options.latentDynamicOnlyInPlayerDesc`),checked:t.dynamicOnlyInPlayer,onChange:e=>n==null?void 0:n({dynamicOnlyInPlayer:e})}),(0,R.jsx)(N,{label:e(`options.latentEnhancedBeatResponse`),note:e(`options.latentEnhancedBeatResponseDesc`),checked:t.enhancedBeatResponse,onChange:e=>n==null?void 0:n({enhancedBeatResponse:e})}),(0,R.jsx)(N,{label:e(`options.nomandBackgroundOverlay`),note:e(`options.nomandBackgroundOverlayDesc`),checked:t.overlayEnabled,onChange:e=>n==null?void 0:n({overlayEnabled:e})}),(0,R.jsx)(j,{when:t.overlayEnabled,children:(0,R.jsx)(F,{...a,sub:!0,label:e(`options.nomandBackgroundOverlayOpacity`),value:t.overlayOpacity,min:0,max:1,step:.05,format:P,onChange:e=>n==null?void 0:n({overlayOpacity:e})})})]}),(0,R.jsxs)(A,{def:lr,children:[(0,R.jsx)(F,{...a,label:e(`options.latentBaseSpeed`),value:t.ditheringSpeed,min:0,max:2,step:.1,format:dr,onChange:e=>n==null?void 0:n({ditheringSpeed:e})}),(0,R.jsx)(F,{...a,label:e(`options.latentAudioSpeed`),value:t.ditheringAudioSpeed,min:0,max:2,step:.1,format:dr,onChange:e=>n==null?void 0:n({ditheringAudioSpeed:e})}),(0,R.jsx)(F,{...a,label:e(`options.latentDitheringSize`),value:t.ditheringSize,min:.5,max:8,step:.25,format:fr,onChange:e=>n==null?void 0:n({ditheringSize:e})}),(0,R.jsx)(F,{...a,label:e(`options.latentDitheringOpacity`),value:t.ditheringOpacity,min:0,max:1,step:.05,format:P,onChange:e=>n==null?void 0:n({ditheringOpacity:e})})]}),(0,R.jsxs)(A,{def:ur,children:[(0,R.jsx)(F,{...a,label:e(`options.latentBaseSpeed`),value:t.meshSpeed,min:0,max:2,step:.1,format:dr,onChange:e=>n==null?void 0:n({meshSpeed:e})}),(0,R.jsx)(F,{...a,label:e(`options.latentAudioSpeed`),value:t.meshAudioSpeed,min:0,max:2,step:.1,format:dr,onChange:e=>n==null?void 0:n({meshAudioSpeed:e})}),(0,R.jsx)(F,{...a,label:e(`options.latentMeshDistortion`),value:t.meshDistortion,min:0,max:2,step:.05,format:fr,onChange:e=>n==null?void 0:n({meshDistortion:e})}),(0,R.jsx)(F,{...a,label:e(`options.latentMeshSwirl`),value:t.meshSwirl,min:0,max:1,step:.05,format:fr,onChange:e=>n==null?void 0:n({meshSwirl:e})})]})]})},mr=e({default:()=>yr}),hr=[`dithering`,`mesh`,`both`],gr={dithering:`options.latentDisplayDithering`,mesh:`options.latentDisplayMesh`,both:`options.latentDisplayBoth`},_r=[`cover-theme`,`cover-only`],vr={"cover-theme":`options.latentColorSourceCoverTheme`,"cover-only":`options.latentColorSourceCoverOnly`},yr=We({mode:`latent`,order:35,labelKey:`options.visualizerBackgroundModeLatent`,labelFallback:`Latent`,glyph:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`path`,{d:`M4.5 7.5h.01M9 7.5h.01M13.5 7.5h.01M18 7.5h.01`,strokeWidth:`2.2`,opacity:`0.55`}),(0,R.jsx)(`path`,{d:`M3 15c3-3.5 6-3.5 9 0s6 3.5 9 0`})]}),command:{title:`Background: Latent`,description:`Switch background to cover-colored audio-reactive shaders`,keywords:[`latent`,`latent background`,`shader background`,`隐现`,`隐现背景`,`音频响应背景`]},beatEffects:[{id:ye.latentPulse,nameKey:`options.beatEffect_latentPulse`,descKey:`options.beatEffect_latentPulseDesc`,source:`beats`,retired:!0}],render:({config:e,theme:t,coverUrl:n,audioPower:r,audioBands:i,staticMode:a,paused:o,blendMs:s,blendProgress:c})=>{var l;return(0,R.jsx)(sr,{theme:t,coverUrl:n,audioPower:r,audioBands:i,staticMode:a,paused:o,tuning:e==null||(l=e.latent)==null?void 0:l.tuning,blendMs:s,blendProgress:c})},renderSettingsPanel:({config:e,actions:t,...n})=>{var r,i,a;return(0,R.jsx)(pr,{...n,tuning:(r=e==null||(i=e.latent)==null?void 0:i.tuning)==null?f:r,onTuningChange:t==null||(a=t.latent)==null?void 0:a.onTuningChange})},renderQuickControls:({config:e,actions:t,t:n})=>{var r,i;let a=(r=e==null||(i=e.latent)==null?void 0:i.tuning)==null?f:r,o=n(gr[a.displayMode]),s=n(vr[a.colorSource]);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(le,{label:o,title:`${n(`options.latentDisplayMode`)}: ${o}`,onClick:()=>{var e,n;return t==null||(e=t.latent)==null||(n=e.onTuningChange)==null?void 0:n.call(e,{displayMode:oe(hr,a.displayMode)})}}),(0,R.jsx)(le,{label:s,title:`${n(`options.latentColorSource`)}: ${s}`,onClick:()=>{var e,n;return t==null||(e=t.latent)==null||(n=e.onTuningChange)==null?void 0:n.call(e,{colorSource:oe(_r,a.colorSource)})}}),(0,R.jsx)(fe,{active:a.overlayEnabled,label:n(`options.nomandBackgroundOverlay`),onToggle:()=>{var e,n;return t==null||(e=t.latent)==null||(n=e.onTuningChange)==null?void 0:n.call(e,{overlayEnabled:!a.overlayEnabled})},children:(0,R.jsx)(T,{size:14})})]})},resetSettings:e=>{var t,n;return e==null||(t=e.latent)==null||(n=t.onResetTuning)==null?void 0:n.call(t)}});function br(){return(br=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}function xr(e,t){if(e==null)return{};var n,r,i={},a=Object.keys(e);for(r=0;r<a.length;r++)t.indexOf(n=a[r])>=0||(i[n]=e[n]);return i}function Sr(e){var t=(0,z.useRef)(e),n=(0,z.useRef)(function(e){t.current&&t.current(e)});return t.current=e,n.current}var Cr=function(e,t,n){return t===void 0&&(t=0),n===void 0&&(n=1),e>n?n:e<t?t:e},wr=function(e){return`touches`in e},Tr=function(e){return e&&e.ownerDocument.defaultView||self},Er=function(e,t,n){var r=e.getBoundingClientRect(),i=wr(t)?function(e,t){for(var n=0;n<e.length;n++)if(e[n].identifier===t)return e[n];return e[0]}(t.touches,n):t;return{left:Cr((i.pageX-(r.left+Tr(e).pageXOffset))/r.width),top:Cr((i.pageY-(r.top+Tr(e).pageYOffset))/r.height)}},Dr=function(e){!wr(e)&&e.preventDefault()},Or=z.memo(function(e){var t=e.onMove,n=e.onKey,r=e.onEnd,i=xr(e,[`onMove`,`onKey`,`onEnd`]),a=(0,z.useRef)(null),o=Sr(t),s=Sr(n),c=Sr(r),l=(0,z.useRef)(null),u=(0,z.useRef)(!1),d=(0,z.useMemo)(function(){var e=function(e){Dr(e),(wr(e)?e.touches.length>0:e.buttons>0)&&a.current?o(Er(a.current,e,l.current)):(n(!1),c())},t=function(){n(!1),c()};function n(n){var r=u.current,i=Tr(a.current),o=n?i.addEventListener:i.removeEventListener;o(r?`touchmove`:`mousemove`,e),o(r?`touchend`:`mouseup`,t)}return[function(e){var t=e.nativeEvent,r=a.current;if(r&&(Dr(t),!function(e,t){return t&&!wr(e)}(t,u.current)&&r)){if(wr(t)){u.current=!0;var i=t.changedTouches||[];i.length&&(l.current=i[0].identifier)}r.focus(),o(Er(r,t,l.current)),n(!0)}},function(e){var t=e.which||e.keyCode;t<37||t>40||(e.preventDefault(),s({left:t===39?.05:t===37?-.05:0,top:t===40?.05:t===38?-.05:0}))},function(e){var t=e.which||e.keyCode;t>=37&&t<=40&&c()},n]},[s,o,c]),f=d[0],p=d[1],m=d[2],h=d[3];return(0,z.useEffect)(function(){return h},[h]),z.createElement(`div`,br({},i,{onTouchStart:f,onMouseDown:f,className:`react-colorful__interactive`,ref:a,onKeyDown:p,onKeyUp:m,tabIndex:0,role:`slider`}))}),kr=function(e){return e.filter(Boolean).join(` `)},Ar=function(e){var t=e.color,n=e.left,r=e.top,i=r===void 0?.5:r,a=kr([`react-colorful__pointer`,e.className]);return z.createElement(`div`,{className:a,style:{top:100*i+`%`,left:100*n+`%`}},z.createElement(`div`,{className:`react-colorful__pointer-fill`,style:{backgroundColor:t}}))},J=function(e,t,n){return t===void 0&&(t=0),n===void 0&&(n=10**t),Math.round(n*e)/n},jr=function(e){return zr(Mr(e))},Mr=function(e){return e[0]===`#`&&(e=e.substring(1)),e.length<6?{r:parseInt(e[0]+e[0],16),g:parseInt(e[1]+e[1],16),b:parseInt(e[2]+e[2],16),a:e.length===4?J(parseInt(e[3]+e[3],16)/255,2):1}:{r:parseInt(e.substring(0,2),16),g:parseInt(e.substring(2,4),16),b:parseInt(e.substring(4,6),16),a:e.length===8?J(parseInt(e.substring(6,8),16)/255,2):1}},Nr=function(e){return Rr(Ir(e))},Pr=function(e){var t=e.s,n=e.v,r=e.a,i=(200-t)*n/100;return{h:J(e.h),s:J(i>0&&i<200?t*n/100/(i<=100?i:200-i)*100:0),l:J(i/2),a:J(r,2)}},Fr=function(e){var t=Pr(e);return`hsl(`+t.h+`, `+t.s+`%, `+t.l+`%)`},Ir=function(e){var t=e.h,n=e.s,r=e.v,i=e.a;t=t/360*6,n/=100,r/=100;var a=Math.floor(t),o=r*(1-n),s=r*(1-(t-a)*n),c=r*(1-(1-t+a)*n),l=a%6;return{r:J(255*[r,s,o,o,c,r][l]),g:J(255*[c,r,r,s,o,o][l]),b:J(255*[o,o,c,r,r,s][l]),a:J(i,2)}},Lr=function(e){var t=e.toString(16);return t.length<2?`0`+t:t},Rr=function(e){var t=e.r,n=e.g,r=e.b,i=e.a,a=i<1?Lr(J(255*i)):``;return`#`+Lr(t)+Lr(n)+Lr(r)+a},zr=function(e){var t=e.r,n=e.g,r=e.b,i=e.a,a=Math.max(t,n,r),o=a-Math.min(t,n,r),s=o?a===t?(n-r)/o:a===n?2+(r-t)/o:4+(t-n)/o:0;return{h:60*(s<0?s+6:s),s:a?o/a*100:0,v:a/255*100,a:i}},Br=z.memo(function(e){var t=e.hue,n=e.onChange,r=e.onChangeEnd,i=kr([`react-colorful__hue`,e.className]);return z.createElement(`div`,{className:i},z.createElement(Or,{onMove:function(e){n({h:360*e.left})},onKey:function(e){n({h:Cr(t+360*e.left,0,360)})},onEnd:r,"aria-label":`Hue`,"aria-valuenow":J(t),"aria-valuemax":`360`,"aria-valuemin":`0`},z.createElement(Ar,{className:`react-colorful__hue-pointer`,left:t/360,color:Fr({h:t,s:100,v:100,a:1})})))}),Vr=z.memo(function(e){var t=e.hsva,n=e.onChange,r=e.onChangeEnd,i={backgroundColor:Fr({h:t.h,s:100,v:100,a:1})};return z.createElement(`div`,{className:`react-colorful__saturation`,style:i},z.createElement(Or,{onMove:function(e){n({s:100*e.left,v:100-100*e.top})},onKey:function(e){n({s:Cr(t.s+100*e.left,0,100),v:Cr(t.v-100*e.top,0,100)})},onEnd:r,"aria-label":`Color`,"aria-valuetext":`Saturation `+J(t.s)+`%, Brightness `+J(t.v)+`%`},z.createElement(Ar,{className:`react-colorful__saturation-pointer`,top:1-t.v/100,left:t.s/100,color:Fr(t)})))}),Hr=function(e,t){if(e===t)return!0;for(var n in e)if(e[n]!==t[n])return!1;return!0},Ur=function(e,t){return e.toLowerCase()===t.toLowerCase()||Hr(Mr(e),Mr(t))};function Wr(e,t,n,r){var i=Sr(n),a=Sr(r),o=(0,z.useState)(function(){return e.toHsva(t)}),s=o[0],c=o[1],l=(0,z.useRef)({color:t,hsva:s}),u=(0,z.useRef)(!1);return(0,z.useEffect)(function(){if(!e.equal(t,l.current.color)){var n=e.toHsva(t);l.current={hsva:n,color:t},c(n),u.current=!1}},[t,e]),(0,z.useEffect)(function(){var t;Hr(s,l.current.hsva)||e.equal(t=e.fromHsva(s),l.current.color)||(l.current={hsva:s,color:t},i(t),u.current=!0)},[s,e,i]),[s,(0,z.useCallback)(function(e){c(function(t){return Object.assign({},t,e)})},[]),(0,z.useCallback)(function(){u.current&&(u.current=!1,a(l.current.color))},[a])]}var Gr=typeof window<`u`?z.useLayoutEffect:z.useEffect,Kr=function(){return typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0},qr=new WeakMap,Jr=function(e){Gr(function(){var t=e.current;if(typeof document<`u`&&t){var n=t.getRootNode?t.getRootNode():t.ownerDocument,r=n&&(`head`in n||`host`in n)?n:t.ownerDocument;if(!qr.has(r)){var i=`head`in r?r.head:r,a=(i.ownerDocument||document).createElement(`style`);a.innerHTML=`.react-colorful{position:relative;display:flex;flex-direction:column;width:200px;height:200px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;cursor:default}.react-colorful__saturation{position:relative;flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.react-colorful__alpha-gradient,.react-colorful__pointer-fill{content:"";position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;border-radius:inherit}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}.react-colorful__alpha,.react-colorful__hue{position:relative;height:24px}.react-colorful__hue{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;outline:none;touch-action:none}.react-colorful__pointer{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%) scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url('data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill-opacity=".05"><path d="M8 0h8v8H8zM0 8h8v8H0z"/></svg>')}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}`;var o=Kr();o&&a.setAttribute(`nonce`,o),qr.set(r,a),i.appendChild(a)}}},[])},Yr=function(e){var t=e.className,n=e.colorModel,r=e.color,i=r===void 0?n.defaultColor:r,a=e.onChange,o=e.onChangeEnd,s=xr(e,[`className`,`colorModel`,`color`,`onChange`,`onChangeEnd`]),c=(0,z.useRef)(null);Jr(c);var l=Wr(n,i,a,o),u=l[0],d=l[1],f=l[2],p=kr([`react-colorful`,t]);return z.createElement(`div`,br({},s,{ref:c,className:p}),z.createElement(Vr,{hsva:u,onChange:d,onChangeEnd:f}),z.createElement(Br,{hue:u.h,onChange:d,onChangeEnd:f,className:`react-colorful__last-control`}))},Xr={defaultColor:`000`,toHsva:jr,fromHsva:function(e){return Nr({h:e.h,s:e.s,v:e.v,a:1})},equal:Ur},Zr=function(e){return z.createElement(Yr,br({},e,{colorModel:Xr}))},Qr={id:`bg-monet-source`,titleKey:`options.monetGroupBackgroundSource`},$r={id:`bg-monet-layout`,titleKey:`options.monetGroupLayoutPosition`},ei={id:`bg-monet-filters`,titleKey:`options.monetGroupFiltersPostProcessing`},ti={id:`bg-monet-tint`,titleKey:`options.monetGroupColorTintWash`},ni=(e,t,n,r)=>Number.isFinite(e)?Math.min(n,Math.max(t,e)):r,ri=e=>{let t=e.trim().replace(/^#/,``);return/^[0-9a-fA-F]{6}$/.test(t)?`#${t.toLowerCase()}`:null},ii=e=>(0,R.jsx)(`span`,{className:`absolute inset-0`,style:{backgroundImage:e===`full-overlay`?`linear-gradient(var(--st-t3), var(--st-t3))`:`linear-gradient(90deg, var(--st-t3) 30%, transparent 62%)`}}),ai=({t:e,tuning:t=d,onTuningChange:n,monetBackgroundImage:r,onUploadMonetBackgroundImage:i,onClearMonetBackgroundImage:a,isDaylight:o=!1,onSliderPointerDown:s,onSliderCommit:c})=>{var l,u,f,p,m,h,g,_,v,b,x,C,w;let[T,E]=(0,z.useState)(null),[D,O]=(0,z.useState)(!1),k={backgroundSource:(l=t.backgroundSource)==null?d.backgroundSource:l,backgroundLayout:(u=t.backgroundLayout)==null?d.backgroundLayout:u,backgroundBlurPx:ni((f=t.backgroundBlurPx)==null?d.backgroundBlurPx:f,0,60,d.backgroundBlurPx),backgroundOverlayOpacity:ni((p=t.backgroundOverlayOpacity)==null?d.backgroundOverlayOpacity:p,0,1,d.backgroundOverlayOpacity),backgroundGrayscale:ni((m=t.backgroundGrayscale)==null?d.backgroundGrayscale:m,0,1,d.backgroundGrayscale),backgroundSaturation:ni((h=t.backgroundSaturation)==null?d.backgroundSaturation:h,0,2,d.backgroundSaturation),backgroundWash:ni((g=t.backgroundWash)==null?d.backgroundWash:g,0,1,d.backgroundWash),backgroundHalfPaneOffsetX:ni((_=t.backgroundHalfPaneOffsetX)==null?d.backgroundHalfPaneOffsetX:_,-40,40,d.backgroundHalfPaneOffsetX),backgroundWashColorMode:(v=t.backgroundWashColorMode)==null?d.backgroundWashColorMode:v,backgroundWashCustomColor:(b=ri(t.backgroundWashCustomColor))==null?d.backgroundWashCustomColor:b,backgroundDriftEnabled:(x=t.backgroundDriftEnabled)==null?d.backgroundDriftEnabled:x,backgroundDriftStrength:ni((C=t.backgroundDriftStrength)==null?d.backgroundDriftStrength:C,0,1,d.backgroundDriftStrength),backgroundStreaksEnabled:(w=t.backgroundStreaksEnabled)==null?d.backgroundStreaksEnabled:w},te={onDragStart:s,onDragEnd:c},ie=e=>{n==null||n({backgroundSource:e})},oe=async e=>{let t=e[0];if(t&&i){E(null);try{let e=await i([await de(t)]);e.ok?(n==null||n({backgroundSource:`uploaded-global`}),E(t.name)):E(e.error||`读取素材失败`)}catch(e){E(e instanceof Error?e.message:`读取素材失败`)}}};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(A,{def:Qr,children:[(0,R.jsx)(M,{label:e(`options.monetBackgroundSource`),children:(0,R.jsx)(re,{value:k.backgroundSource,options:[{value:`cover-derived`,label:e(`options.monetBackgroundSourceCover`)},{value:`uploaded-global`,label:e(`options.monetBackgroundSourceUploaded`)}],onChange:ie})}),(0,R.jsxs)(M,{label:e(`options.materialLibrary`)||`素材库`,hint:T||(r==null?void 0:r.name)||void 0,note:e(`options.materialLibraryHint`),children:[(0,R.jsx)(ne,{icon:S,disabled:!i,onClick:()=>O(!0),children:e(`options.materialLibraryChoose`)||`选择图片`}),(0,R.jsx)(ne,{icon:y,disabled:!r||!a,onClick:()=>void(a==null?void 0:a()),children:e(`options.monetClearBackground`)})]})]}),(0,R.jsxs)(A,{def:$r,children:[(0,R.jsx)(M,{label:e(`options.monetBackgroundLayout`),below:(0,R.jsx)(ee,{className:`-mx-4`,columns:4,label:e(`options.monetBackgroundLayout`),value:k.backgroundLayout,options:[{value:`half-pane-gradient`,label:e(`options.monetLayoutHalfPane`)},{value:`full-overlay`,label:e(`options.monetLayoutFullOverlay`)}],picture:ii,onChange:e=>n==null?void 0:n({backgroundLayout:e})})}),(0,R.jsx)(j,{when:k.backgroundLayout===`half-pane-gradient`,children:(0,R.jsx)(F,{...te,sub:!0,label:e(`options.monetHalfPaneOffsetX`),value:k.backgroundHalfPaneOffsetX,min:-40,max:40,step:2,format:e=>`${Math.round(e)}%`,onChange:e=>n==null?void 0:n({backgroundHalfPaneOffsetX:e})})}),(0,R.jsx)(N,{label:e(`options.monetBackgroundDriftEnabled`),note:e(`options.monetBackgroundDriftEnabledDesc`),checked:k.backgroundDriftEnabled,onChange:e=>n==null?void 0:n({backgroundDriftEnabled:e})}),(0,R.jsx)(j,{when:k.backgroundDriftEnabled,children:(0,R.jsx)(F,{...te,sub:!0,label:e(`options.monetBackgroundDriftStrength`),value:k.backgroundDriftStrength,min:0,max:1,step:.05,format:P,onChange:e=>n==null?void 0:n({backgroundDriftStrength:e})})})]}),(0,R.jsxs)(A,{def:ei,children:[(0,R.jsx)(F,{...te,label:e(`options.monetBackgroundBlur`),value:k.backgroundBlurPx,min:0,max:60,step:2,format:e=>`${Math.round(e)}px`,onChange:e=>n==null?void 0:n({backgroundBlurPx:e})}),(0,R.jsx)(F,{...te,label:e(`options.monetBackgroundSaturation`),value:k.backgroundSaturation,min:0,max:2,step:.05,format:P,onChange:e=>n==null?void 0:n({backgroundSaturation:e})}),(0,R.jsx)(F,{...te,label:e(`options.monetBackgroundGrayscale`),value:k.backgroundGrayscale,min:0,max:1,step:.02,format:P,onChange:e=>n==null?void 0:n({backgroundGrayscale:e})})]}),(0,R.jsxs)(A,{def:ti,children:[(0,R.jsx)(F,{...te,label:e(`options.monetBackgroundOverlayOpacity`),value:k.backgroundOverlayOpacity,min:0,max:1,step:.02,format:P,onChange:e=>n==null?void 0:n({backgroundOverlayOpacity:e})}),(0,R.jsx)(F,{...te,label:e(`options.monetBackgroundWash`),value:k.backgroundWash,min:0,max:1,step:.02,format:P,onChange:e=>n==null?void 0:n({backgroundWash:e})}),(0,R.jsx)(N,{label:e(`options.monetBackgroundStreaksEnabled`),note:e(`options.monetBackgroundStreaksEnabledDesc`),checked:k.backgroundStreaksEnabled,onChange:e=>n==null?void 0:n({backgroundStreaksEnabled:e})}),(0,R.jsx)(M,{label:e(`options.monetBackgroundWashColorMode`),children:(0,R.jsx)(re,{value:k.backgroundWashColorMode,options:[{value:`theme`,label:e(`options.monetBackgroundWashTheme`)},{value:`custom`,label:e(`options.monetBackgroundWashCustom`)}],onChange:e=>n==null?void 0:n({backgroundWashColorMode:e})})}),(0,R.jsx)(j,{when:k.backgroundWashColorMode===`custom`,children:(0,R.jsxs)(M,{sub:!0,label:e(`options.monetBackgroundWashCustomColor`),below:(0,R.jsx)(Zr,{color:k.backgroundWashCustomColor,onChange:e=>n==null?void 0:n({backgroundWashCustomColor:e}),style:{width:`100%`,height:180}}),children:[(0,R.jsx)(`span`,{className:`h-4 w-4 rounded-full shadow-[0_0_0_1px_var(--st-line)]`,style:{backgroundColor:k.backgroundWashCustomColor}}),(0,R.jsx)(ce,{children:k.backgroundWashCustomColor.toUpperCase()})]})})]}),(0,R.jsx)(ae,{isOpen:D,onClose:()=>O(!1),isDaylight:o,multiple:!1,title:e(`options.materialLibrary`),onPick:e=>void oe(e)})]})},oi=new Map,si=(e,t,n)=>Math.min(n,Math.max(t,e)),ci=({coverUrl:e,monetBackgroundImage:t,tuning:n})=>{var r,i,a;return n.backgroundSource===`uploaded-global`?(r=(i=t==null?void 0:t.url)==null?e:i)==null?null:r:(a=e==null?t==null?void 0:t.url:e)==null?null:a},li=async e=>{let t=new Image;(e.startsWith(`http://`)||e.startsWith(`https://`))&&(t.crossOrigin=`anonymous`),t.decoding=`async`;let n=new Promise((n,r)=>{t.onload=()=>n(),t.onerror=()=>r(Error(`Failed to load image: ${e}`))});t.src=e;try{await t.decode()}catch{await n}return t},ui=({coverUrl:e,monetBackgroundImage:t,theme:n,tuning:r})=>{var i;return JSON.stringify({sourceUrl:ci({coverUrl:e,monetBackgroundImage:t,tuning:r}),uploadedId:r.backgroundSource===`uploaded-global`?(i=t==null?void 0:t.id)==null?null:i:null,theme:{backgroundColor:n.backgroundColor,primaryColor:n.primaryColor,accentColor:n.accentColor},tuning:{backgroundSource:r.backgroundSource,backgroundBlurPx:r.backgroundBlurPx,backgroundOverlayOpacity:r.backgroundOverlayOpacity,backgroundGrayscale:r.backgroundGrayscale,backgroundSaturation:r.backgroundSaturation,backgroundWash:r.backgroundWash,backgroundWashColorMode:r.backgroundWashColorMode,backgroundWashCustomColor:r.backgroundWashCustomColor,backgroundStreaksEnabled:r.backgroundStreaksEnabled}})},di=null,fi=()=>{if(di!==null)return di;if(typeof document>`u`)return!1;try{let e=document.createElement(`canvas`);e.width=2,e.height=2;let t=e.getContext(`2d`);return!t||typeof t.filter!=`string`?(di=!1,!1):(t.fillStyle=`#000000`,t.fillRect(0,0,2,2),t.filter=`blur(1px)`,t.fillStyle=`#ffffff`,t.fillRect(0,0,1,1),di=t.getImageData(1,1,1,1).data[0]>0,di)}catch{return di=!1,!1}},pi=null,mi=0,hi=null,gi=[],_i=()=>{for(;!hi&&gi.length>0;){let e=gi.shift();if(!e.wanted()){e.request.image.close(),e.settle(void 0);continue}let t=mi+=1;hi={...e,id:t};try{yi().postMessage({...e.request,id:t},{transfer:[e.request.image]})}catch{hi=null,e.request.image.close(),e.settle(null)}}},vi=e=>{let t=hi;hi=null,t==null||t.settle(e),_i()},yi=()=>{if(pi)return pi;let e=new Worker(new URL(`/assets/monetBackground.worker-BdbhyxNv.js`,``+import.meta.url),{type:`module`});return e.onmessage=e=>{e.data.id===(hi==null?void 0:hi.id)&&vi(`picture`in e.data?e.data.picture:null)},e.onerror=()=>{e.terminate(),pi=null,vi(null)},pi=e,e},bi=(e,t)=>new Promise(n=>{gi.push({request:e,wanted:t,settle:n}),_i()}),xi=async({coverUrl:e,monetBackgroundImage:t,theme:n,tuning:r},i)=>{let a=ci({coverUrl:e,monetBackgroundImage:t,tuning:r});if(!a)return null;let o=await bi({image:await createImageBitmap(await li(a)),colors:{backgroundColor:n.backgroundColor,primaryColor:n.primaryColor,accentColor:n.accentColor},tuning:r,blurPx:fi()?si(r.backgroundBlurPx,0,60):null},i);if(!o)return o;let s=URL.createObjectURL(o),c=new Image;c.src=s;try{await c.decode()}catch(e){throw URL.revokeObjectURL(s),e}return s},Si=e=>{let t=ui(e),n=oi.get(t);if(!n){let r={url:Promise.resolve(null),holders:0};r.url=xi(e,()=>r.holders>0||(oi.get(t)===r&&oi.delete(t),!1)).then(e=>e==null?null:e,()=>null),oi.set(t,r),n=r}let r=n;r.holders+=1;let i=!1;return{url:r.url,release:()=>{i||(i=!0,--r.holders)}}},Ci=240,wi=76,Ti=156,Ei=3.4,Di=.035,Oi=.01,ki=12.9898,Ai=78.233,ji=39.425,Mi=(e,t)=>(e%t+t)%t,Ni=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},Pi=e=>e*e*(3-2*e),Fi=(e,t,n)=>{let r=Math.floor(e),i=Ni(Mi(r,t),n);return i+(Ni(Mi(r+1,t),n)-i)*Pi(e-r)},Ii=(e,t)=>{let n=Fi(e,wi,t),r=Fi(e*2,152,t+17.31);return(n*.68+r*.32)*2-1},Li=e=>{let t=e.reduce((e,t)=>Math.max(e,Math.abs(t)),0);return t>0?e.map(e=>e/t):e},Ri=e=>{let t=Math.min(1,Math.max(0,e)),n=Ei*t,r=1+n/100*2+Oi,i=Di*t,a=[],o=[],s=[];for(let e=0;e<=Ti;e+=1){let t=wi*e/Ti;a.push(Ii(t,ki)),o.push(Ii(t,Ai)),s.push(Ii(t,ji))}let c=Li(a),l=Li(o),u=Li(s);return{keyframes:c.map((e,t)=>({transform:`translate3d(${(e*n).toFixed(4)}%, ${(l[t]*n).toFixed(4)}%, 0) scale(${(r+i*((u[t]+1)/2)).toFixed(5)})`})),durationMs:Ci*1e3,maxTravelPercent:n,minScale:r}},zi=180,Bi=(e,t,n)=>Math.min(n,Math.max(t,e)),Vi=(e,t,n,r)=>{(0,z.useEffect)(()=>{let i=e.current;if(!i||!t||n<=0||typeof i.animate!=`function`||r)return;let a=Ri(n),o=i.animate(a.keyframes,{duration:a.durationMs,iterations:1/0,easing:`linear`});return()=>o.cancel()},[t,e,n,r])},Hi=(e,t,n)=>{var r,i,a;return n.backgroundSource===`uploaded-global`?(r=(i=t==null?void 0:t.url)==null?e:i)==null?null:r:(a=e==null?t==null?void 0:t.url:e)==null?null:a},Ui=({coverUrl:e,monetBackgroundImage:t,theme:r,isDaylight:i=!1,tuning:o=d,transparentBackground:s=!1,staticMode:c=!1})=>{var l;let[u,f]=(0,z.useState)(null),[p,m]=(0,z.useState)(!1),h=Hi(e,t,o),g=Xe(),[_,v]=(0,z.useState)(null),y=(0,z.useRef)(null),b=(0,z.useMemo)(()=>`linear-gradient(135deg, ${I(r.accentColor,.22)}, ${I(r.backgroundColor,.96)} 50%, ${I(r.primaryColor,.18)})`,[r]),x=(0,z.useMemo)(()=>`linear-gradient(90deg, ${I(r.backgroundColor,.18)} 0%, ${I(r.backgroundColor,.32)} 34%, ${I(r.backgroundColor,.66)} 70%, ${I(r.backgroundColor,.82)} 100%)`,[r]),S=(0,z.useMemo)(()=>ui({coverUrl:e,monetBackgroundImage:t,theme:r,tuning:o}),[e,t,r,o]);(0,z.useEffect)(()=>{let n=!1,i;if(!h||s)return f(null),m(!1),g(),()=>{n=!0};m(!0);let a={coverUrl:e,monetBackgroundImage:t,theme:r,tuning:o},c=h===y.current?null:Si(a),l=null;return i=window.setTimeout(()=>{l=Si(a),l.url.then(e=>{n||(f(t=>t===e?t:e),m(!1),y.current=h,e&&v(t=>t==null?e:t),g())})},zi),()=>{n=!0,i!==void 0&&window.clearTimeout(i),c==null||c.release(),l==null||l.release()}},[S,h,s,g]);let C=(0,z.useRef)(null),w=Bi((l=o.backgroundDriftStrength)==null?0:l,0,1),T=!!o.backgroundDriftEnabled&&!c&&w>0;Vi(C,T,w,te(`monetBackground`));let E=(0,z.useMemo)(()=>T?{willChange:`transform`}:void 0,[T]),D=(0,z.useMemo)(()=>fi(),[])?0:o.backgroundBlurPx,O=(0,z.useMemo)(()=>D<=0?{}:{filter:`blur(${D}px)`,WebkitFilter:`blur(${D}px)`,transform:`scale(1.1) translateZ(0)`},[D]);if(s)return null;let k=u?`url(${u})`:h?`linear-gradient(135deg, ${I(r.accentColor,.2)}, ${I(r.backgroundColor,.78)}), url(${h})`:b,ee=p?{[Je]:``}:{},A=u||h||`fallback`,j=A!==_&&{opacity:0};if(o.backgroundLayout===`full-overlay`)return(0,R.jsxs)(`div`,{className:`absolute inset-0 z-0 overflow-hidden`,...ee,children:[(0,R.jsx)(`div`,{ref:C,className:`absolute inset-0`,style:E,children:(0,R.jsx)(a,{initial:!1,children:(0,R.jsx)(n.div,{initial:j,animate:{opacity:1},exit:{opacity:0},transition:{duration:.8,ease:`easeInOut`},className:`absolute inset-0`,style:{backgroundColor:r.backgroundColor,backgroundImage:k,backgroundSize:`cover`,backgroundPosition:`center`,...O}},A)})}),(0,R.jsx)(`div`,{className:`absolute inset-0`,style:{background:x}})]});let ne=(i?.7:.3)+Bi(o.backgroundOverlayOpacity,0,1)*.16,re=Bi(50+o.backgroundHalfPaneOffsetX,10,90);return(0,R.jsxs)(`div`,{className:`absolute inset-0 z-0 overflow-hidden`,...ee,children:[(0,R.jsx)(`div`,{className:`absolute inset-0`,style:{backgroundColor:r.backgroundColor,backgroundImage:b}}),(0,R.jsx)(a,{initial:!1,children:u||h?(0,R.jsx)(`div`,{className:`absolute inset-y-0 left-0 w-[72%] sm:w-[68%] lg:w-[60%] overflow-hidden`,style:{WebkitMaskImage:`linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 48%, rgba(0,0,0,0.46) 74%, rgba(0,0,0,0) 100%)`,maskImage:`linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.94) 48%, rgba(0,0,0,0.46) 74%, rgba(0,0,0,0) 100%)`},children:(0,R.jsx)(`div`,{ref:C,className:`absolute inset-0`,style:E,children:(0,R.jsx)(n.div,{initial:j,animate:{opacity:ne},exit:{opacity:0},transition:{duration:.8,ease:`easeInOut`},className:`absolute inset-0`,style:{backgroundImage:k,backgroundRepeat:`no-repeat`,backgroundSize:`cover`,backgroundPosition:`${re}% center`,...O}},A)})}):null}),(0,R.jsx)(`div`,{className:`absolute inset-0`,style:{background:`linear-gradient(90deg, ${I(r.backgroundColor,.14)} 0%, ${I(r.backgroundColor,.28)} 28%, ${I(r.backgroundColor,.62)} 64%, ${I(r.backgroundColor,.86)} 100%)`}}),(0,R.jsx)(`div`,{className:`absolute inset-0`,style:{backgroundImage:`radial-gradient(circle at 18% 34%, ${I(r.accentColor,.18)}, transparent 36%)`,backgroundSize:`cover`,backgroundPosition:`center`}}),(0,R.jsx)(`div`,{className:`absolute inset-0`,style:{background:x}})]})},Wi=e({default:()=>Ki}),Gi={"cover-derived":`options.monetBackgroundSourceCover`,"uploaded-global":`options.monetBackgroundSourceUploaded`},Ki=We({mode:`monet`,order:20,labelKey:`options.visualizerBackgroundModeMonet`,labelFallback:`Monet`,glyph:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`rect`,{x:`3.5`,y:`4.5`,width:`17`,height:`15`,rx:`2`}),(0,R.jsx)(`path`,{d:`M20.5 8.5L8 19.5`,opacity:`0.55`})]}),song:({config:e,coverUrl:t})=>{var n,r;return[Hi(t,e==null?void 0:e.customImage,(n=e==null||(r=e.monet)==null?void 0:r.tuning)==null?d:n)]},render:({config:e,coverUrl:t,theme:n,isDaylight:r,staticMode:i})=>{var a;return(0,R.jsx)(Ui,{coverUrl:t,monetBackgroundImage:e==null?void 0:e.customImage,theme:n,isDaylight:r,tuning:e==null||(a=e.monet)==null?void 0:a.tuning,transparentBackground:e==null?void 0:e.transparent,staticMode:i})},renderSettingsPanel:({config:e,actions:t,t:n,isDaylight:r,onSliderPointerDown:i,onSliderCommit:a})=>{var o,s,c,l,u,f;return(0,R.jsx)(ai,{t:n,isDaylight:r,tuning:(o=e==null||(s=e.monet)==null?void 0:s.tuning)==null?d:o,onTuningChange:t==null||(c=t.monet)==null?void 0:c.onTuningChange,monetBackgroundImage:e==null?void 0:e.customImage,onUploadMonetBackgroundImage:t==null||(l=t.customImage)==null?void 0:l.onUpload,onClearMonetBackgroundImage:t==null||(u=t.customImage)==null?void 0:u.onClear,isLoadingMonetBackgroundImage:t==null||(f=t.customImage)==null?void 0:f.isLoading,onSliderPointerDown:i,onSliderCommit:a})},renderQuickControls:({config:e,actions:t,t:n})=>{var r,i;let a=(r=e==null||(i=e.monet)==null?void 0:i.tuning)==null?d:r,o=a.backgroundLayout===`full-overlay`,s=n(o?`options.monetLayoutFullOverlay`:`options.monetLayoutHalfPane`),c=e=>{var n,r;return t==null||(n=t.monet)==null||(r=n.onTuningChange)==null?void 0:r.call(n,e)},l=a.backgroundSource,u=n(Gi[l]),f=!!(e!=null&&e.customImage);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(le,{label:s,title:`${n(`options.monetBackgroundLayout`)}: ${s}`,onClick:()=>c({backgroundLayout:o?`half-pane-gradient`:`full-overlay`})}),(0,R.jsx)(le,{label:u,title:`${n(`options.monetBackgroundSource`)}: ${u}`,disabled:!f&&l===`cover-derived`,onClick:()=>c({backgroundSource:f&&l===`cover-derived`?`uploaded-global`:`cover-derived`})}),(0,R.jsx)(fe,{active:a.backgroundStreaksEnabled,label:n(`options.monetBackgroundStreaksEnabled`),onToggle:()=>c({backgroundStreaksEnabled:!a.backgroundStreaksEnabled}),children:(0,R.jsx)(g,{size:14})}),(0,R.jsx)(fe,{active:a.backgroundDriftEnabled,label:n(`options.monetBackgroundDriftEnabled`),onToggle:()=>c({backgroundDriftEnabled:!a.backgroundDriftEnabled}),children:(0,R.jsx)(w,{size:14})})]})},resetSettings:e=>{var t,n;return e==null||(t=e.monet)==null||(n=t.onResetTuning)==null?void 0:n.call(t)}}),qi=1.8,Ji=.01,Yi=16/9,Xi={fiberSize:.2,crumples:.35,crumpleSize:.35,folds:.65,foldCount:5,drops:.2,seed:5.8},Zi={perspective:.4,count:20,focusCenter:.55,focusEdges:.8,swirl:.08,lensCircle:.1},Qi=e=>Math.min(1,Math.max(0,e)),$i=e=>Math.min(qi,Math.max(1,e)),ea=e=>e<=1?1:$i(e+Ji),ta=e=>ea(1/(1-2*Math.min(Math.max(e,0),.45))),na=(e,t,n)=>n&&!t?!e:e,ra=(e,t,n)=>na(!e,t,n),ia=(e,t)=>{let{folds:n,crumples:r,drops:i}=Xi;return ta(.02*(2*n+1.5*r+.2*i+.75*Qi(e)+.1*Qi(t)))},aa=(e,t)=>{let n=.5*Math.hypot(Yi,1),r=Qi(t),i=.7*r**(1.3+2.7*r)*(1-Zi.focusEdges),a=Math.max(.35,1-i/n);if(e<=0)return ea(1/a);let o=Math.min(e,1)*1.4,s=e=>{let t=2*n/e;return Math.tan(t*o)/Math.tan(o)/t},c=Math.max(1,2*n*o/1.45);if(c>=qi||s(qi)>qi*a)return qi;if(c===1&&s(1)<=a)return ea(1/a);let l=qi;for(let e=0;e<32;e+=1){let e=(c+l)/2;s(e)>e*a?c=e:l=e}return ea(l)},oa=(e,t)=>{let n=Xe();(0,z.useEffect)(()=>{if(t===null){n();return}let r=0,i=()=>{var t;r=requestAnimationFrame((t=e.current)!=null&&t.paperShaderMount?n:i)};return i(),()=>cancelAnimationFrame(r)},[e,t,n])},sa=(e,t,n)=>{var r;return n.imageSource===`uploaded-global`?(r=t==null?void 0:t.url)==null?e:r:e==null?t==null?void 0:t.url:e},ca=z.memo(({coverUrl:e,monetBackgroundImage:t,tuning:n,theme:r,isDaylight:i})=>{let a={...h,...n},o=sa(e,t,a),s=(0,z.useRef)(null);return oa(s,o?`${o}:${a.effect}`:null),o?(0,R.jsxs)(`div`,{className:`absolute inset-0 z-0 overflow-hidden`,style:{backgroundColor:r.backgroundColor,pointerEvents:`none`},children:[(()=>{let e={width:`100%`,height:`100%`,ref:s,image:o,fit:`cover`,minPixelRatio:1,maxPixelCount:2073600,webGlContextAttributes:Gn,style:{width:`100%`,height:`100%`}};switch(a.effect){case`fluted-glass`:return(0,R.jsx)(jn,{...e,colorBack:r.backgroundColor,colorShadow:r.secondaryColor,colorHighlight:r.primaryColor,shadows:.25,size:a.flutedGlassSize,distortion:a.flutedGlassDistortion,blur:a.flutedGlassBlur,shape:`lines`,distortionShape:`prism`,highlights:.1,edges:.25},`${o}:fluted-glass`);case`paper-texture`:return(0,R.jsx)(An,{...e,...Xi,colorFront:r.accentColor,colorBack:r.backgroundColor,contrast:a.paperTextureContrast,roughness:a.paperTextureRoughness,fiber:a.paperTextureFiber,scale:ia(a.paperTextureRoughness,a.paperTextureFiber)},`${o}:paper-texture`);case`halftone-dots`:return(0,R.jsx)(Pn,{...e,colorBack:r.backgroundColor,colorFront:r.accentColor,size:a.halftoneDotsSize,radius:a.halftoneDotsRadius,contrast:a.halftoneDotsContrast,originalColors:a.halftoneDotsOriginalColors,inverted:ra(a.halftoneDotsInverted,a.halftoneDotsOriginalColors,i),grid:`hex`,type:`gooey`,grainMixer:.12,grainOverlay:.06,grainSize:.5},`${o}:halftone-dots`);case`lens-distortion`:return(0,R.jsx)(Nn,{...e,...Zi,spread:a.lensDistortionSpread,dispersion:a.lensDistortionDispersion,lensBulge:a.lensDistortionBulge,scale:aa(a.lensDistortionBulge,a.lensDistortionSpread)},`${o}:lens-distortion`);default:return(0,R.jsx)(Mn,{...e,colorBack:r.backgroundColor,colorFront:r.accentColor,colorHighlight:r.primaryColor,originalColors:a.originalColors,inverted:na(a.inverted,a.originalColors,i),type:a.ditheringType,size:a.size,colorSteps:a.colorSteps},`${o}:dithering`)}})(),a.overlayEnabled&&a.overlayOpacity>0&&(0,R.jsx)(`div`,{className:`absolute inset-0`,style:{backgroundColor:r.backgroundColor,opacity:a.overlayOpacity}})]}):(0,R.jsx)(`div`,{className:`absolute inset-0 z-0`,style:{backgroundColor:r.backgroundColor}})}),la=[`2x2`,`4x4`,`8x8`],ua=({t:e,tuning:t,onTuningChange:n,onSliderPointerDown:r,onSliderCommit:i})=>{let a={onDragStart:r,onDragEnd:i};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(M,{label:e(`options.nomandBackgroundDitheringType`),children:(0,R.jsx)(re,{value:t.ditheringType,options:la.map(e=>({value:e,label:e})),onChange:e=>n==null?void 0:n({ditheringType:e})})}),(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundSize`),value:t.size,min:.5,max:20,step:.5,format:e=>e.toFixed(1),onChange:e=>n==null?void 0:n({size:e})}),(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundColorSteps`),value:t.colorSteps,min:1,max:7,step:1,format:e=>String(Math.round(e)),onChange:e=>n==null?void 0:n({colorSteps:e})}),(0,R.jsx)(N,{label:e(`options.nomandBackgroundOriginalColors`),checked:t.originalColors,onChange:e=>n==null?void 0:n({originalColors:e})}),(0,R.jsx)(N,{label:e(`options.nomandBackgroundInverted`),checked:t.inverted,onChange:e=>n==null?void 0:n({inverted:e})})]})},da=e=>e.toFixed(2),fa=({t:e,tuning:t,onTuningChange:n,onSliderPointerDown:r,onSliderCommit:i})=>{let a={onDragStart:r,onDragEnd:i};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundFlutedGlassSize`),value:t.flutedGlassSize,min:.1,max:1,step:.05,format:da,onChange:e=>n==null?void 0:n({flutedGlassSize:e})}),(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundFlutedGlassDistortion`),value:t.flutedGlassDistortion,min:0,max:1,step:.05,format:P,onChange:e=>n==null?void 0:n({flutedGlassDistortion:e})}),(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundFlutedGlassBlur`),value:t.flutedGlassBlur,min:0,max:1,step:.01,format:P,onChange:e=>n==null?void 0:n({flutedGlassBlur:e})})]})},pa=({t:e,tuning:t,onTuningChange:n,onSliderPointerDown:r,onSliderCommit:i})=>{let a={onDragStart:r,onDragEnd:i};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundHalftoneDotsSize`),value:t.halftoneDotsSize,min:.1,max:1,step:.05,format:da,onChange:e=>n==null?void 0:n({halftoneDotsSize:e})}),(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundHalftoneDotsRadius`),value:t.halftoneDotsRadius,min:.1,max:2,step:.05,format:da,onChange:e=>n==null?void 0:n({halftoneDotsRadius:e})}),(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundHalftoneDotsContrast`),value:t.halftoneDotsContrast,min:0,max:1,step:.05,format:P,onChange:e=>n==null?void 0:n({halftoneDotsContrast:e})}),(0,R.jsx)(N,{label:e(`options.nomandBackgroundOriginalColors`),checked:t.halftoneDotsOriginalColors,onChange:e=>n==null?void 0:n({halftoneDotsOriginalColors:e})}),(0,R.jsx)(N,{label:e(`options.nomandBackgroundInverted`),checked:t.halftoneDotsInverted,onChange:e=>n==null?void 0:n({halftoneDotsInverted:e})})]})},ma=({t:e,tuning:t,onTuningChange:n,onSliderPointerDown:r,onSliderCommit:i})=>{let a={onDragStart:r,onDragEnd:i};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundLensDistortionSpread`),value:t.lensDistortionSpread,min:0,max:1,step:.05,format:P,onChange:e=>n==null?void 0:n({lensDistortionSpread:e})}),(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundLensDistortionBulge`),value:t.lensDistortionBulge,min:-1,max:1,step:.05,format:da,onChange:e=>n==null?void 0:n({lensDistortionBulge:e})}),(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundLensDistortionDispersion`),value:t.lensDistortionDispersion,min:0,max:1,step:.05,format:P,onChange:e=>n==null?void 0:n({lensDistortionDispersion:e})})]})},ha=({t:e,tuning:t,onTuningChange:n,onSliderPointerDown:r,onSliderCommit:i})=>{let a={onDragStart:r,onDragEnd:i};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundPaperTextureContrast`),value:t.paperTextureContrast,min:0,max:1,step:.01,format:P,onChange:e=>n==null?void 0:n({paperTextureContrast:e})}),(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundPaperTextureRoughness`),value:t.paperTextureRoughness,min:0,max:1,step:.01,format:P,onChange:e=>n==null?void 0:n({paperTextureRoughness:e})}),(0,R.jsx)(F,{...a,label:e(`options.nomandBackgroundPaperTextureFiber`),value:t.paperTextureFiber,min:0,max:1,step:.05,format:P,onChange:e=>n==null?void 0:n({paperTextureFiber:e})})]})},ga={id:`bg-nomand-effect`,titleKey:`options.nomandBackgroundEffect`},_a=[`dithering`,`fluted-glass`,`paper-texture`,`halftone-dots`,`lens-distortion`],va={dithering:`options.nomandBackgroundEffectDithering`,"fluted-glass":`options.nomandBackgroundEffectFlutedGlass`,"paper-texture":`options.nomandBackgroundEffectPaperTexture`,"halftone-dots":`options.nomandBackgroundEffectHalftoneDots`,"lens-distortion":`options.nomandBackgroundEffectLensDistortion`},ya={dithering:{backgroundImage:`conic-gradient(var(--st-t2) 25%, transparent 0 50%, var(--st-t2) 0 75%, transparent 0)`,backgroundSize:`8px 8px`},"fluted-glass":{backgroundImage:`repeating-linear-gradient(90deg, transparent 0 2px, var(--st-t2) 5px, transparent 8px)`},"paper-texture":{backgroundImage:`repeating-linear-gradient(37deg, transparent 0 3px, var(--st-t3) 3px 4px), repeating-linear-gradient(-58deg, transparent 0 5px, var(--st-t3) 5px 6px)`},"halftone-dots":{backgroundImage:`radial-gradient(var(--st-t2) 32%, transparent 36%)`,backgroundSize:`8px 8px`},"lens-distortion":{backgroundImage:`radial-gradient(circle at 50% 50%, transparent 0 22%, var(--st-t2) 24% 28%, transparent 30% 46%, var(--st-t3) 48% 52%, transparent 54%)`}},ba=e=>(0,R.jsx)(`span`,{className:`absolute inset-0`,style:ya[e]}),xa=e=>{let{t,tuning:n}=e;return(0,R.jsxs)(A,{def:ga,children:[(0,R.jsx)(M,{below:(0,R.jsx)(ee,{className:`-mx-4`,columns:3,label:t(`options.nomandBackgroundEffect`),value:n.effect,options:_a.map(e=>({value:e,label:t(va[e])})),picture:ba,onChange:t=>{var n;return(n=e.onTuningChange)==null?void 0:n.call(e,{effect:t})}})}),n.effect===`dithering`&&(0,R.jsx)(ua,{...e}),n.effect===`fluted-glass`&&(0,R.jsx)(fa,{...e}),n.effect===`paper-texture`&&(0,R.jsx)(ha,{...e}),n.effect===`halftone-dots`&&(0,R.jsx)(pa,{...e}),n.effect===`lens-distortion`&&(0,R.jsx)(ma,{...e})]})},Sa={id:`bg-nomand`,titleKey:`options.nomandBackgroundSettings`},Ca=({t:e,tuning:t,onTuningChange:n,monetBackgroundImage:r,onUploadMonetBackgroundImage:i,onClearMonetBackgroundImage:a,isDaylight:o=!1,onSliderPointerDown:s,onSliderCommit:c})=>{let l={...h,...t},[u,d]=(0,z.useState)(``),[f,p]=(0,z.useState)(!1),m=e=>{n==null||n({imageSource:e})},g=async e=>{let t=e[0];if(t&&i){d(``);try{let e=await i([await de(t)]);if(e.ok)n==null||n({imageSource:`uploaded-global`}),d(t.name);else{var r;d((r=e.error)==null?`读取素材失败`:r)}}catch(e){d(e instanceof Error?e.message:`读取素材失败`)}}};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(A,{def:Sa,children:[(0,R.jsx)(M,{label:e(`options.nomandBackgroundSource`),children:(0,R.jsx)(re,{value:l.imageSource,options:[{value:`cover-derived`,label:e(`options.monetBackgroundSourceCover`)},{value:`uploaded-global`,label:e(`options.monetBackgroundSourceUploaded`)}],onChange:m})}),(0,R.jsxs)(M,{label:e(`options.materialLibrary`),hint:u||(r==null?void 0:r.name)||`-`,children:[(0,R.jsx)(ne,{icon:S,disabled:!i,onClick:()=>p(!0),children:e(`options.materialLibraryChoose`)}),(0,R.jsx)(ne,{icon:y,disabled:!r||!a,onClick:()=>void(a==null?void 0:a()),children:e(`options.monetClearBackground`)})]}),(0,R.jsx)(N,{label:e(`options.nomandBackgroundOverlay`),note:e(`options.nomandBackgroundOverlayDesc`),checked:l.overlayEnabled,onChange:e=>n==null?void 0:n({overlayEnabled:e})}),(0,R.jsx)(j,{when:l.overlayEnabled,children:(0,R.jsx)(F,{sub:!0,label:e(`options.nomandBackgroundOverlayOpacity`),value:l.overlayOpacity,min:0,max:1,step:.05,format:P,onChange:e=>n==null?void 0:n({overlayOpacity:e}),onDragStart:s,onDragEnd:c})})]}),(0,R.jsx)(xa,{t:e,tuning:l,onTuningChange:n,onSliderPointerDown:s,onSliderCommit:c}),(0,R.jsx)(ae,{isOpen:f,onClose:()=>p(!1),isDaylight:o,multiple:!1,title:e(`options.materialLibrary`),onPick:e=>void g(e)})]})},wa=e({default:()=>Ea}),Ta={"cover-derived":`options.monetBackgroundSourceCover`,"uploaded-global":`options.monetBackgroundSourceUploaded`},Ea=We({mode:`nomand`,order:30,labelKey:`options.visualizerBackgroundModeNomand`,labelFallback:`Nomand`,glyph:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`rect`,{x:`4`,y:`4`,width:`6.5`,height:`6.5`,rx:`0.8`}),(0,R.jsx)(`rect`,{x:`13.5`,y:`4`,width:`6.5`,height:`6.5`,rx:`0.8`,opacity:`0.45`}),(0,R.jsx)(`rect`,{x:`4`,y:`13.5`,width:`6.5`,height:`6.5`,rx:`0.8`,opacity:`0.45`}),(0,R.jsx)(`rect`,{x:`13.5`,y:`13.5`,width:`6.5`,height:`6.5`,rx:`0.8`})]}),command:{title:`Background: Nomand`,description:`Switch background to theme-colored image dithering`,keywords:[`nomand`,`dithering`,`dither`,`shader background`,`漫游`,`像素画`,`像素画背景`,`抖动背景`,`网点背景`,`主题色背景`]},song:({config:e,coverUrl:t})=>{var n,r;return[(n=sa(t,e==null?void 0:e.customImage,{...h,...e==null||(r=e.nomand)==null?void 0:r.tuning}))==null?null:n]},render:({config:e,coverUrl:t,theme:n,isDaylight:r})=>{var i;return(0,R.jsx)(ca,{coverUrl:t,monetBackgroundImage:e==null?void 0:e.customImage,tuning:e==null||(i=e.nomand)==null?void 0:i.tuning,theme:n,isDaylight:r})},renderSettingsPanel:({config:e,actions:t,...n})=>{var r,i,a,o,s,c;return(0,R.jsx)(Ca,{...n,tuning:(r=e==null||(i=e.nomand)==null?void 0:i.tuning)==null?h:r,onTuningChange:t==null||(a=t.nomand)==null?void 0:a.onTuningChange,monetBackgroundImage:e==null?void 0:e.customImage,onUploadMonetBackgroundImage:t==null||(o=t.customImage)==null?void 0:o.onUpload,onClearMonetBackgroundImage:t==null||(s=t.customImage)==null?void 0:s.onClear,isLoadingMonetBackgroundImage:t==null||(c=t.customImage)==null?void 0:c.isLoading})},renderQuickControls:({config:e,actions:t,t:n})=>{var r,i;let a=(r=e==null||(i=e.nomand)==null?void 0:i.tuning)==null?h:r,o=e=>{var n,r;return t==null||(n=t.nomand)==null||(r=n.onTuningChange)==null?void 0:r.call(n,e)},s=a.imageSource,c=n(Ta[s]),l=!!(e!=null&&e.customImage),u=n(va[a.effect]);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(le,{label:c,title:`${n(`options.nomandBackgroundSource`)}: ${c}`,disabled:!l&&s===`cover-derived`,onClick:()=>o({imageSource:l&&s===`cover-derived`?`uploaded-global`:`cover-derived`})}),(0,R.jsx)(le,{label:u,title:`${n(`options.nomandBackgroundEffect`)}: ${u}`,onClick:()=>o({effect:oe(_a,a.effect)})}),(0,R.jsx)(fe,{active:a.overlayEnabled,label:n(`options.nomandBackgroundOverlay`),onToggle:()=>o({overlayEnabled:!a.overlayEnabled}),children:(0,R.jsx)(T,{size:14})})]})},resetSettings:e=>{var t,n;return e==null||(t=e.nomand)==null||(n=t.onResetTuning)==null?void 0:n.call(t)}}),Da=5120,Oa=5121,ka=5122,Aa=5123,ja=5124,Ma=5125,Na=5126,Pa=32819,Fa=32820,Ia=33635,La=5131,Ra=33640,za=35899,Ba=35902,Va=36269,Ha=34042,Ua={};{let e=Ua;e[Da]=Int8Array,e[Oa]=Uint8Array,e[ka]=Int16Array,e[Aa]=Uint16Array,e[ja]=Int32Array,e[Ma]=Uint32Array,e[Na]=Float32Array,e[Pa]=Uint16Array,e[Fa]=Uint16Array,e[Ia]=Uint16Array,e[La]=Uint16Array,e[Ra]=Uint32Array,e[za]=Uint32Array,e[Ba]=Uint32Array,e[Va]=Uint32Array,e[Ha]=Uint32Array}function Wa(e){if(e instanceof Int8Array)return Da;if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)return Oa;if(e instanceof Int16Array)return ka;if(e instanceof Uint16Array)return Aa;if(e instanceof Int32Array)return ja;if(e instanceof Uint32Array)return Ma;if(e instanceof Float32Array)return Na;throw Error(`unsupported typed array type`)}function Ga(e){if(e===Int8Array)return Da;if(e===Uint8Array||e===Uint8ClampedArray)return Oa;if(e===Int16Array)return ka;if(e===Uint16Array)return Aa;if(e===Int32Array)return ja;if(e===Uint32Array)return Ma;if(e===Float32Array)return Na;throw Error(`unsupported typed array type`)}function Ka(e){let t=Ua[e];if(!t)throw Error(`unknown gl type`);return t}var qa=typeof SharedArrayBuffer<`u`?function(e){return e&&e.buffer&&(e.buffer instanceof ArrayBuffer||e.buffer instanceof SharedArrayBuffer)}:function(e){return e&&e.buffer&&e.buffer instanceof ArrayBuffer};function Ja(...e){console.error(...e)}function Ya(...e){console.warn(...e)}var Xa=new Map;function Za(e,t){if(!e||typeof e!=`object`)return!1;let n=Xa.get(t);n||(n=new WeakMap,Xa.set(t,n));let r=n.get(e);if(r===void 0){let i=Object.prototype.toString.call(e);r=i.substring(8,i.length-1)===t,n.set(e,r)}return r}function Qa(e,t){return typeof WebGLBuffer<`u`&&Za(t,`WebGLBuffer`)}function $a(e,t){return typeof WebGLTexture<`u`&&Za(t,`WebGLTexture`)}var eo=35044,to=34962,no=34963,ro=34660,io=5120,ao=5121,oo=5122,so=5123,co=5124,lo=5125,uo=5126,fo={attribPrefix:``};function po(e,t,n,r,i){e.bindBuffer(t,n),e.bufferData(t,r,i||eo)}function mo(e,t,n,r){if(Qa(e,t))return t;n=n||to;let i=e.createBuffer();return po(e,n,i,t,r),i}function ho(e){return e===`indices`}function go(e){return e===Int8Array||e===Uint8Array}function _o(e){return e.length?e:e.data}var vo=/coord|texture/i,yo=/color|colour/i;function bo(e,t){let n;if(n=vo.test(e)?2:yo.test(e)?4:3,t%n>0)throw Error(`Can not guess numComponents for attribute '${e}'. Tried ${n} but ${t} values is not evenly divisible by ${n}. You should specify it.`);return n}function xo(e,t,n){return e.numComponents||e.size||bo(t,n||_o(e).length)}function So(e,t){if(qa(e))return e;if(qa(e.data))return e.data;Array.isArray(e)&&(e={data:e});let n=e.type?wo(e.type):void 0;return n||(n=ho(t)?Uint16Array:Float32Array),new n(e.data)}function Co(e){return typeof e==`number`?e:e?Ga(e):uo}function wo(e){return typeof e==`number`?Ka(e):e||Float32Array}function To(e,t){return{buffer:t.buffer,numValues:24,type:Co(t.type),arrayType:wo(t.type)}}function Eo(e,t){let n=t.data||t,r=wo(t.type),i=n*r.BYTES_PER_ELEMENT,a=e.createBuffer();return e.bindBuffer(to,a),e.bufferData(to,i,t.drawType||eo),{buffer:a,numValues:n,type:Ga(r),arrayType:r}}function Do(e,t,n){let r=So(t,n);return{arrayType:r.constructor,buffer:mo(e,r,void 0,t.drawType),type:Wa(r),numValues:0}}function Oo(e,t){let n={};return Object.keys(t).forEach(function(r){if(!ho(r)){let i=t[r],a=i.attrib||i.name||i.attribName||fo.attribPrefix+r;if(i.value){if(!Array.isArray(i.value)&&!qa(i.value))throw Error(`array.value is not array or typedarray`);n[a]={value:i.value}}else{let t;t=i.buffer&&i.buffer instanceof WebGLBuffer?To:typeof i==`number`||typeof i.data==`number`?Eo:Do;let{buffer:o,type:s,numValues:c,arrayType:l}=t(e,i,r),u=i.normalize===void 0?go(l):i.normalize,d=xo(i,r,c);n[a]={buffer:o,numComponents:d,type:s,normalize:u,stride:i.stride||0,offset:i.offset||0,divisor:i.divisor===void 0?void 0:i.divisor,drawType:i.drawType}}}}),e.bindBuffer(to,null),n}function ko(e,t){return t===io||t===ao?1:t===oo||t===so?2:t===co||t===lo||t===uo?4:0}var Ao=[`position`,`positions`,`a_position`];function jo(e,t){let n,r=0;for(;r<Ao.length&&(n=Ao[r],!(n in t||(n=fo.attribPrefix+n,n in t)));++r);r===Ao.length&&(n=Object.keys(t)[0]);let i=t[n];if(!i.buffer)return 1;e.bindBuffer(to,i.buffer);let a=e.getBufferParameter(to,ro);e.bindBuffer(to,null);let o=a/ko(e,i.type),s=i.numComponents||i.size,c=o/s;if(c%1!=0)throw Error(`numComponents ${s} not correct for length ${length}`);return c}function Mo(e,t,n){let r=Oo(e,t),i=Object.assign({},n||{});i.attribs=Object.assign({},n?n.attribs:{},r);let a=t.indices;if(a){let t=So(a,`indices`);i.indices=mo(e,t,no),i.numElements=t.length,i.elementType=Wa(t)}else i.numElements||(i.numElements=jo(e,i.attribs));return i}function No(e){return!!e.texStorage2D}var Po=function(){let e={},t={};function n(n){let r=n.constructor.name;if(!e[r]){for(let e in n)if(typeof n[e]==`number`){let r=t[n[e]];t[n[e]]=r?`${r} | ${e}`:e}e[r]=!0}}return function(e,r){return n(e),t[r]||(typeof r==`number`?`0x${r.toString(16)}`:r)}}();new Uint8Array([128,192,255,255]);var Fo=6406,Io=6407,Lo=6408,Ro=6409,zo=6410,Bo=6402,Vo=34041,Ho=33319,Uo=33320,Wo=6403,Go=36244,Ko=36248,qo=36249,Jo={};{let e=Jo;e[Fo]={numColorComponents:1},e[Ro]={numColorComponents:1},e[zo]={numColorComponents:2},e[Io]={numColorComponents:3},e[Lo]={numColorComponents:4},e[Wo]={numColorComponents:1},e[Go]={numColorComponents:1},e[Ho]={numColorComponents:2},e[Uo]={numColorComponents:2},e[Io]={numColorComponents:3},e[Ko]={numColorComponents:3},e[Lo]={numColorComponents:4},e[qo]={numColorComponents:4},e[Bo]={numColorComponents:1},e[Vo]={numColorComponents:2}}var Yo=Ja;function Xo(e){return typeof document<`u`&&document.getElementById?document.getElementById(e):null}var Zo=33984,Qo=34962,$o=34963,es=35713,ts=35714,ns=35632,rs=35633,is=35981,as=35718,os=35721,ss=35971,cs=35382,ls=35396,us=35398,ds=35392,fs=35395,ps=5126,ms=35664,hs=35665,gs=35666,_s=5124,vs=35667,ys=35668,bs=35669,xs=35670,Ss=35671,Cs=35672,ws=35673,Ts=35674,Es=35675,Ds=35676,Os=35678,ks=35680,As=35679,js=35682,Ms=35685,Ns=35686,Ps=35687,Fs=35688,Is=35689,Ls=35690,Rs=36289,zs=36292,Bs=36293,Vs=5125,Hs=36294,Us=36295,Ws=36296,Gs=36298,Ks=36299,qs=36300,Js=36303,Ys=36306,Xs=36307,Zs=36308,Qs=36311,$s=3553,ec=34067,tc=32879,nc=35866,Y={};function rc(e,t){return Y[t].bindPoint}function ic(e,t){return function(n){e.uniform1f(t,n)}}function ac(e,t){return function(n){e.uniform1fv(t,n)}}function oc(e,t){return function(n){e.uniform2fv(t,n)}}function sc(e,t){return function(n){e.uniform3fv(t,n)}}function cc(e,t){return function(n){e.uniform4fv(t,n)}}function lc(e,t){return function(n){e.uniform1i(t,n)}}function uc(e,t){return function(n){e.uniform1iv(t,n)}}function dc(e,t){return function(n){e.uniform2iv(t,n)}}function fc(e,t){return function(n){e.uniform3iv(t,n)}}function pc(e,t){return function(n){e.uniform4iv(t,n)}}function mc(e,t){return function(n){e.uniform1ui(t,n)}}function hc(e,t){return function(n){e.uniform1uiv(t,n)}}function gc(e,t){return function(n){e.uniform2uiv(t,n)}}function _c(e,t){return function(n){e.uniform3uiv(t,n)}}function vc(e,t){return function(n){e.uniform4uiv(t,n)}}function yc(e,t){return function(n){e.uniformMatrix2fv(t,!1,n)}}function bc(e,t){return function(n){e.uniformMatrix3fv(t,!1,n)}}function xc(e,t){return function(n){e.uniformMatrix4fv(t,!1,n)}}function Sc(e,t){return function(n){e.uniformMatrix2x3fv(t,!1,n)}}function Cc(e,t){return function(n){e.uniformMatrix3x2fv(t,!1,n)}}function wc(e,t){return function(n){e.uniformMatrix2x4fv(t,!1,n)}}function Tc(e,t){return function(n){e.uniformMatrix4x2fv(t,!1,n)}}function Ec(e,t){return function(n){e.uniformMatrix3x4fv(t,!1,n)}}function Dc(e,t){return function(n){e.uniformMatrix4x3fv(t,!1,n)}}function X(e,t,n,r){let i=rc(e,t);return No(e)?function(t){let a,o;!t||$a(e,t)?(a=t,o=null):(a=t.texture,o=t.sampler),e.uniform1i(r,n),e.activeTexture(Zo+n),e.bindTexture(i,a),e.bindSampler(n,o)}:function(t){e.uniform1i(r,n),e.activeTexture(Zo+n),e.bindTexture(i,t)}}function Z(e,t,n,r,i){let a=rc(e,t),o=new Int32Array(i);for(let e=0;e<i;++e)o[e]=n+e;return No(e)?function(t){e.uniform1iv(r,o),t.forEach(function(t,r){e.activeTexture(Zo+o[r]);let i,s;!t||$a(e,t)?(i=t,s=null):(i=t.texture,s=t.sampler),e.bindSampler(n,s),e.bindTexture(a,i)})}:function(t){e.uniform1iv(r,o),t.forEach(function(t,n){e.activeTexture(Zo+o[n]),e.bindTexture(a,t)})}}Y[ps]={Type:Float32Array,size:4,setter:ic,arraySetter:ac},Y[ms]={Type:Float32Array,size:8,setter:oc,cols:2},Y[hs]={Type:Float32Array,size:12,setter:sc,cols:3},Y[gs]={Type:Float32Array,size:16,setter:cc,cols:4},Y[_s]={Type:Int32Array,size:4,setter:lc,arraySetter:uc},Y[vs]={Type:Int32Array,size:8,setter:dc,cols:2},Y[ys]={Type:Int32Array,size:12,setter:fc,cols:3},Y[bs]={Type:Int32Array,size:16,setter:pc,cols:4},Y[Vs]={Type:Uint32Array,size:4,setter:mc,arraySetter:hc},Y[Hs]={Type:Uint32Array,size:8,setter:gc,cols:2},Y[Us]={Type:Uint32Array,size:12,setter:_c,cols:3},Y[Ws]={Type:Uint32Array,size:16,setter:vc,cols:4},Y[xs]={Type:Uint32Array,size:4,setter:lc,arraySetter:uc},Y[Ss]={Type:Uint32Array,size:8,setter:dc,cols:2},Y[Cs]={Type:Uint32Array,size:12,setter:fc,cols:3},Y[ws]={Type:Uint32Array,size:16,setter:pc,cols:4},Y[Ts]={Type:Float32Array,size:32,setter:yc,rows:2,cols:2},Y[Es]={Type:Float32Array,size:48,setter:bc,rows:3,cols:3},Y[Ds]={Type:Float32Array,size:64,setter:xc,rows:4,cols:4},Y[Ms]={Type:Float32Array,size:32,setter:Sc,rows:2,cols:3},Y[Ns]={Type:Float32Array,size:32,setter:wc,rows:2,cols:4},Y[Ps]={Type:Float32Array,size:48,setter:Cc,rows:3,cols:2},Y[Fs]={Type:Float32Array,size:48,setter:Ec,rows:3,cols:4},Y[Is]={Type:Float32Array,size:64,setter:Tc,rows:4,cols:2},Y[Ls]={Type:Float32Array,size:64,setter:Dc,rows:4,cols:3},Y[Os]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:$s},Y[ks]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:ec},Y[As]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:tc},Y[js]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:$s},Y[Rs]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:nc},Y[zs]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:nc},Y[Bs]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:ec},Y[Gs]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:$s},Y[Ks]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:tc},Y[qs]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:ec},Y[Js]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:nc},Y[Ys]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:$s},Y[Xs]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:tc},Y[Zs]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:ec},Y[Qs]={Type:null,size:0,setter:X,arraySetter:Z,bindPoint:nc};function Oc(e,t){return function(n){if(n.value)switch(e.disableVertexAttribArray(t),n.value.length){case 4:e.vertexAttrib4fv(t,n.value);break;case 3:e.vertexAttrib3fv(t,n.value);break;case 2:e.vertexAttrib2fv(t,n.value);break;case 1:e.vertexAttrib1fv(t,n.value);break;default:throw Error(`the length of a float constant value must be between 1 and 4!`)}else e.bindBuffer(Qo,n.buffer),e.enableVertexAttribArray(t),e.vertexAttribPointer(t,n.numComponents||n.size,n.type||ps,n.normalize||!1,n.stride||0,n.offset||0),e.vertexAttribDivisor&&e.vertexAttribDivisor(t,n.divisor||0)}}function kc(e,t){return function(n){if(n.value){if(e.disableVertexAttribArray(t),n.value.length===4)e.vertexAttrib4iv(t,n.value);else throw Error(`The length of an integer constant value must be 4!`)}else e.bindBuffer(Qo,n.buffer),e.enableVertexAttribArray(t),e.vertexAttribIPointer(t,n.numComponents||n.size,n.type||_s,n.stride||0,n.offset||0),e.vertexAttribDivisor&&e.vertexAttribDivisor(t,n.divisor||0)}}function Ac(e,t){return function(n){if(n.value){if(e.disableVertexAttribArray(t),n.value.length===4)e.vertexAttrib4uiv(t,n.value);else throw Error(`The length of an unsigned integer constant value must be 4!`)}else e.bindBuffer(Qo,n.buffer),e.enableVertexAttribArray(t),e.vertexAttribIPointer(t,n.numComponents||n.size,n.type||Vs,n.stride||0,n.offset||0),e.vertexAttribDivisor&&e.vertexAttribDivisor(t,n.divisor||0)}}function jc(e,t,n){let r=n.size,i=n.count;return function(n){e.bindBuffer(Qo,n.buffer);let a=n.size||n.numComponents||r,o=a/i,s=n.type||ps,c=Y[s].size*a,l=n.normalize||!1,u=n.offset||0,d=c/i;for(let r=0;r<i;++r)e.enableVertexAttribArray(t+r),e.vertexAttribPointer(t+r,o,s,l,c,u+d*r),e.vertexAttribDivisor&&e.vertexAttribDivisor(t+r,n.divisor||0)}}var Q={};Q[ps]={size:4,setter:Oc},Q[ms]={size:8,setter:Oc},Q[hs]={size:12,setter:Oc},Q[gs]={size:16,setter:Oc},Q[_s]={size:4,setter:kc},Q[vs]={size:8,setter:kc},Q[ys]={size:12,setter:kc},Q[bs]={size:16,setter:kc},Q[Vs]={size:4,setter:Ac},Q[Hs]={size:8,setter:Ac},Q[Us]={size:12,setter:Ac},Q[Ws]={size:16,setter:Ac},Q[xs]={size:4,setter:kc},Q[Ss]={size:8,setter:kc},Q[Cs]={size:12,setter:kc},Q[ws]={size:16,setter:kc},Q[Ts]={size:4,setter:jc,count:2},Q[Es]={size:9,setter:jc,count:3},Q[Ds]={size:16,setter:jc,count:4};var Mc=/ERROR:\s*\d+:(\d+)/gi;function Nc(e,t=``,n=0){let r=[...t.matchAll(Mc)],i=new Map(r.map((e,n)=>{let i=parseInt(e[1]),a=r[n+1],o=a?a.index:t.length,s=t.substring(e.index,o);return[i-1,s]}));return e.split(`
`).map((e,t)=>{let r=i.get(t);return`${t+1+n}: ${e}${r?`\n\n^^^ ${r}`:``}`}).join(`
`)}var Pc=/^[ \t]*\n/;function Fc(e){let t=0;return Pc.test(e)&&(t=1,e=e.replace(Pc,``)),{lineOffset:t,shaderSource:e}}function Ic(e,t){return e.errorCallback(t),e.callback&&setTimeout(()=>{e.callback(`${t}\n${e.errors.join(`
`)}`)}),null}function Lc(e,t,n,r){if(r=r||Yo,!e.getShaderParameter(n,es)){let i=e.getShaderInfoLog(n),{lineOffset:a,shaderSource:o}=Fc(e.getShaderSource(n)),s=`${Nc(o,i,a)}\nError compiling ${Po(e,t)}: ${i}`;return r(s),s}return``}function Rc(e,t,n){let r,i,a;if(typeof t==`function`&&(n=t,t=void 0),typeof e==`function`)n=e,e=void 0;else if(e&&!Array.isArray(e)){let t=e;n=t.errorCallback,e=t.attribLocations,r=t.transformFeedbackVaryings,i=t.transformFeedbackMode,a=t.callback}let o=n||Yo,s=[],c={errorCallback(e,...t){s.push(e),o(e,...t)},transformFeedbackVaryings:r,transformFeedbackMode:i,callback:a,errors:s};{let n={};Array.isArray(e)?e.forEach(function(e,r){n[e]=t?t[r]:r}):n=e||{},c.attribLocations=n}return c}var zc=[`VERTEX_SHADER`,`FRAGMENT_SHADER`];function Bc(e,t){if(t.indexOf(`frag`)>=0)return ns;if(t.indexOf(`vert`)>=0)return rs}function Vc(e,t,n){let r=e.getAttachedShaders(t);for(let t of r)n.has(t)||e.deleteShader(t);e.deleteProgram(t)}var Hc=(e=0)=>new Promise(t=>setTimeout(t,e));function Uc(e,t,n){let r=e.createProgram(),{attribLocations:i,transformFeedbackVaryings:a,transformFeedbackMode:o}=Rc(n);for(let n=0;n<t.length;++n){let i=t[n];if(typeof i==`string`){let t=Xo(i),r=t?t.text:i,a=e[zc[n]];t&&t.type&&(a=Bc(e,t.type)||a),i=e.createShader(a),e.shaderSource(i,Fc(r).shaderSource),e.compileShader(i)}e.attachShader(r,i)}Object.entries(i).forEach(([t,n])=>e.bindAttribLocation(r,n,t));{let t=a;t&&(t.attribs&&(t=t.attribs),Array.isArray(t)||(t=Object.keys(t)),e.transformFeedbackVaryings(r,t,o||is))}return e.linkProgram(r),r}function Wc(e,t,n,r,i){let a=Rc(n,r,i),o=new Set(t),s=Uc(e,t,a);function c(e,t){let n=Kc(e,t,a.errorCallback);return n&&Vc(e,t,o),n}if(a.callback)Gc(e,s).then(()=>{let t=c(e,s);a.callback(t,t?void 0:s)});else return c(e,s)?void 0:s}async function Gc(e,t){let n=e.getExtension(`KHR_parallel_shader_compile`),r=n?(e,t)=>e.getProgramParameter(t,n.COMPLETION_STATUS_KHR):()=>!0,i=0;do await Hc(i),i=1e3/60;while(!r(e,t))}function Kc(e,t,n){if(n=n||Yo,!e.getProgramParameter(t,ts)){let r=e.getProgramInfoLog(t);return n(`Error in program linking: ${r}`),`${r}\n${e.getAttachedShaders(t).map(t=>Lc(e,e.getShaderParameter(t,e.SHADER_TYPE),t,n)).filter(e=>e).join(`
`)}`}}function qc(e,t,n,r,i){return Wc(e,t,n,r,i)}function Jc(e){let t=e.name;return t.startsWith(`gl_`)||t.startsWith(`webgl_`)}var Yc=/(\.|\[|]|\w+)/g,Xc=e=>e>=`0`&&e<=`9`;function Zc(e,t,n,r){let i=e.split(Yc).filter(e=>e!==``),a=0,o=``;for(;;){let e=i[a++];o+=e;let s=Xc(e[0]),c=s?parseInt(e):e;if(s&&(o+=i[a++]),a===i.length){n[c]=t;break}{let e=i[a++],t=e===`[`,s=n[c]||(t?[]:{});n[c]=s,n=s,r[o]=r[o]||function(e){return function(t){tl(e,t)}}(s),o+=e}}}function Qc(e,t){let n=0;function r(t,r,i){let a=r.name.endsWith(`[0]`),o=r.type,s=Y[o];if(!s)throw Error(`unknown type: 0x${o.toString(16)}`);let c;if(s.bindPoint){let t=n;n+=r.size,c=a?s.arraySetter(e,o,t,i,r.size):s.setter(e,o,t,i,r.size)}else c=s.arraySetter&&a?s.arraySetter(e,i):s.setter(e,i);return c.location=i,c}let i={},a={},o=e.getProgramParameter(t,as);for(let n=0;n<o;++n){let o=e.getActiveUniform(t,n);if(Jc(o))continue;let s=o.name;s.endsWith(`[0]`)&&(s=s.substr(0,s.length-3));let c=e.getUniformLocation(t,o.name);if(c){let e=r(t,o,c);i[s]=e,Zc(s,e,a,i)}}return i}function $c(e,t){let n={},r=e.getProgramParameter(t,ss);for(let i=0;i<r;++i){let r=e.getTransformFeedbackVarying(t,i);n[r.name]={index:i,type:r.type,size:r.size}}return n}function el(e,t){let n=e.getProgramParameter(t,as),r=[],i=[];for(let a=0;a<n;++a){i.push(a),r.push({});let n=e.getActiveUniform(t,a);r[a].name=n.name}[[`UNIFORM_TYPE`,`type`],[`UNIFORM_SIZE`,`size`],[`UNIFORM_BLOCK_INDEX`,`blockNdx`],[`UNIFORM_OFFSET`,`offset`]].forEach(function(n){let a=n[0],o=n[1];e.getActiveUniforms(t,i,e[a]).forEach(function(e,t){r[t][o]=e})});let a={},o=e.getProgramParameter(t,cs);for(let n=0;n<o;++n){let r=e.getActiveUniformBlockName(t,n),i={index:e.getUniformBlockIndex(t,r),usedByVertexShader:e.getActiveUniformBlockParameter(t,n,ls),usedByFragmentShader:e.getActiveUniformBlockParameter(t,n,us),size:e.getActiveUniformBlockParameter(t,n,ds),uniformIndices:e.getActiveUniformBlockParameter(t,n,fs)};i.used=i.usedByVertexShader||i.usedByFragmentShader,a[r]=i}return{blockSpecs:a,uniformData:r}}function tl(e,t){for(let n in t){let r=e[n];typeof r==`function`?r(t[n]):tl(e[n],t[n])}}function nl(e,...t){let n=e.uniformSetters||e,r=t.length;for(let e=0;e<r;++e){let r=t[e];if(Array.isArray(r)){let e=r.length;for(let t=0;t<e;++t)nl(n,r[t])}else for(let e in r){let t=n[e];t&&t(r[e])}}}function rl(e,t){let n={},r=e.getProgramParameter(t,os);for(let i=0;i<r;++i){let r=e.getActiveAttrib(t,i);if(Jc(r))continue;let a=e.getAttribLocation(t,r.name),o=Q[r.type],s=o.setter(e,a,o);s.location=a,n[r.name]=s}return n}function il(e,t){for(let n in t){let r=e[n];r&&r(t[n])}}function al(e,t,n){n.vertexArrayObject?e.bindVertexArray(n.vertexArrayObject):(il(t.attribSetters||t,n.attribs),n.indices&&e.bindBuffer($o,n.indices))}function ol(e,t){let n=Qc(e,t),r=rl(e,t),i={program:t,uniformSetters:n,attribSetters:r,uniformLocations:Object.fromEntries(Object.entries(n).map(([e,t])=>[e,t.location])),attribLocations:Object.fromEntries(Object.entries(r).map(([e,t])=>[e,t.location]))};return No(e)&&(i.uniformBlockSpec=el(e,t),i.transformFeedbackInfo=$c(e,t)),i}var sl=/\s|{|}|;/;function cl(e,t,n,r,i){let a=Rc(n,r,i),o=[];if(t=t.map(function(e){if(!sl.test(e)){let t=Xo(e);if(t)e=t.text;else{let t=`no element with id: ${e}`;a.errorCallback(t),o.push(t)}}return e}),o.length)return Ic(a,``);let s=a.callback;s&&(a.callback=(t,n)=>{s(t,t?void 0:ol(e,n))});let c=qc(e,t,a);return c?ol(e,c):null}var ll=4,ul=5123;function dl(e,t,n,r,i,a){n=n===void 0?ll:n;let o=t.indices,s=t.elementType,c=r===void 0?t.numElements:r;i=i===void 0?0:i,s||o?a===void 0?e.drawElements(n,c,s===void 0?ul:t.elementType,i):e.drawElementsInstanced(n,c,s===void 0?ul:t.elementType,i,a):a===void 0?e.drawArrays(n,i,c):e.drawArraysInstanced(n,i,c,a)}var fl=6402,pl=33190,ml=36012,hl=35056,gl=36013,_l=32854,vl=32855,yl=36194,bl=33189,xl=6401,Sl=36168,Cl=34041,wl=36096,Tl=36128,El=33306,Dl={};Dl[Cl]=El,Dl[xl]=Tl,Dl[Sl]=Tl,Dl[fl]=wl,Dl[bl]=wl,Dl[pl]=wl,Dl[ml]=wl,Dl[hl]=El,Dl[gl]=El;var Ol={};Ol[_l]=!0,Ol[vl]=!0,Ol[yl]=!0,Ol[Cl]=!0,Ol[bl]=!0,Ol[xl]=!0,Ol[Sl]=!0;var kl={addExtensionsToContext:!0},Al=/^(.*?)_/;function jl(e,t){Po(e,0);let n=e.getExtension(t);if(n){let r={},i=Al.exec(t)[1],a=`_`+i;for(let t in n){let o=n[t],s=typeof o==`function`,c=s?i:a,l=t;t.endsWith(c)&&(l=t.substring(0,t.length-c.length)),e[l]===void 0?s?e[l]=function(e){return function(){return e.apply(n,arguments)}}(o):(e[l]=o,r[l]=o):!s&&e[l]!==o&&Ya(l,e[l],o,t)}r.constructor={name:n.constructor.name},Po(r,0)}return n}var Ml=`ANGLE_instanced_arrays.EXT_blend_minmax.EXT_color_buffer_float.EXT_color_buffer_half_float.EXT_disjoint_timer_query.EXT_disjoint_timer_query_webgl2.EXT_frag_depth.EXT_sRGB.EXT_shader_texture_lod.EXT_texture_compression_bptc.EXT_texture_compression_rgtc.EXT_texture_filter_anisotropic.OES_element_index_uint.OES_standard_derivatives.OES_texture_float.OES_texture_float_linear.OES_texture_half_float.OES_texture_half_float_linear.OES_vertex_array_object.WEBGL_color_buffer_float.WEBGL_compressed_texture_atc.WEBGL_compressed_texture_etc1.WEBGL_compressed_texture_etc.WEBGL_compressed_texture_pvrtc.WEBGL_compressed_texture_s3tc.WEBGL_compressed_texture_s3tc_srgb.WEBGL_depth_texture.WEBGL_draw_buffers`.split(`.`);function Nl(e){for(let t=0;t<Ml.length;++t)jl(e,Ml[t])}function Pl(e,t){let n=[`webgl2`,`webgl`,`experimental-webgl`],r=null;for(let i=0;i<n.length;++i)if(r=e.getContext(n[i],t),r){kl.addExtensionsToContext&&Nl(r);break}return r}function Fl(e,t){return Pl(e,t)}var Il=150,Ll=`
attribute float a_index;
uniform vec2 u_resolution;
uniform float u_time;
varying float v_color_type;
varying float v_intensity_base;

float hash2(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  float seed = a_index * 123.456;
  
  float speed_rand = hash2(vec2(seed, 1.1));
  float size_rand = hash2(vec2(seed, 2.2));
  float y_rand = hash2(vec2(seed, 3.3));
  float x_rand = hash2(vec2(seed, 4.4));
  float blink_rand = hash2(vec2(seed, 5.5));
  float color_type_rand = hash2(vec2(seed, 6.6));

  float aspect = u_resolution.x / u_resolution.y;
  float speed = 0.008 + speed_rand * 0.024;
  float size = 0.0006 + 0.0032 * pow(size_rand, 3.8);
  
  float y = -0.45 + y_rand * 0.9;
  
  float margin = 0.05;
  float width = aspect + margin * 2.0;
  float x = fract(x_rand + u_time * speed);
  x = x * width - (aspect * 0.5 + margin);
  
  float wave = sin(u_time * 0.3 + y_rand * 6.283) * 0.005;
  
  float ndc_x = x / (aspect * 0.5);
  float ndc_y = (y + wave) / 0.5;
  
  gl_Position = vec4(ndc_x, ndc_y, 0.0, 1.0);
  
  // Point size in pixels. 
  float pointSize = size * u_resolution.y * 3.5;
  gl_PointSize = max(2.0, pointSize);
  
  float blink = 0.3 + 0.7 * sin(u_time * (1.0 + blink_rand * 2.5) + x_rand * 6.283);
  v_intensity_base = blink;
  v_color_type = color_type_rand;
}
`,Rl=`
precision mediump float;
uniform vec3 u_particle_color;
uniform vec3 u_particle_accent_color;

varying float v_color_type;
varying float v_intensity_base;

void main() {
  vec2 pc = gl_PointCoord - 0.5;
  float dist = length(pc);
  
  float alpha = smoothstep(0.5, 0.1, dist) * v_intensity_base;
  if (alpha < 0.01) discard;
  
  vec3 baseColor = v_color_type > 0.90 ? u_particle_accent_color : u_particle_color;
  
  // Pre-multiplied alpha blending
  gl_FragColor = vec4(baseColor * alpha, alpha);
}
`,zl=({theme:e,isDaylight:t,paused:n=!1,blendMs:r=0,blendProgress:i})=>{let a=(0,z.useRef)(null),o=(0,z.useRef)(null),s=(0,z.useRef)(0),c=(0,z.useRef)(null),[l,u]=rt([e.primaryColor,e.accentColor],r,i),d=he(l)||(t?{r:0,g:0,b:0}:{r:255,g:255,b:255}),f=[d.r/255,d.g/255,d.b/255],p=he(u)||d,m=[p.r/255,p.g/255,p.b/255],h=t?[1,1,1]:[0,0,0],g=(0,z.useRef)(n),_=(0,z.useRef)(f),v=(0,z.useRef)(m),y=(0,z.useRef)(h);return g.current=n,_.current=f,v.current=m,y.current=h,(0,z.useEffect)(()=>{let e=a.current;if(!e)return;let t=(()=>{try{return Fl(e,{alpha:!1,depth:!1,antialias:!1})}catch{return null}})();if(!t)return;let n=cl(t,[Ll,Rl],e=>{console.error(`SoraBackground twgl program error:`,e)});if(!n)return;let r=new Float32Array(Il);for(let e=0;e<Il;e++)r[e]=e;let i=Mo(t,{a_index:{numComponents:1,data:r}}),l=null,u=0,d=0,f=0,p=!0,m=()=>{let t=e.clientWidth,n=e.clientHeight;(t!==u||n!==d)&&(u=t,d=n,p=!0)},h=()=>{let n=window.devicePixelRatio||1,r=Math.max(1,Math.round(u*n)),i=Math.max(1,Math.round(d*n));e.width!==r&&(e.width=r),e.height!==i&&(e.height=i),t.viewport(0,0,e.width,e.height),f=n,p=!1};m();let b=()=>{o.current===null&&(o.current=requestAnimationFrame(x))},x=e=>{if(o.current=null,!g.current&&l!==null){let t=(e-l)/1e3;s.current+=t}l=g.current?null:e,(window.devicePixelRatio||1)!==f&&(p=!0),p&&h();let r=y.current;t.clearColor(r[0],r[1],r[2],1),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA);let a={u_resolution:[t.canvas.width,t.canvas.height],u_time:s.current,u_particle_color:_.current,u_particle_accent_color:v.current};t.useProgram(n.program),al(t,n,i),nl(n,a),dl(t,i,t.POINTS),g.current||b()},S=()=>{m(),b()},C=typeof ResizeObserver>`u`?null:new ResizeObserver(S);return C==null||C.observe(e),C||window.addEventListener(`resize`,S),c.current=b,b(),()=>{c.current=null,C==null||C.disconnect(),C||window.removeEventListener(`resize`,S),o.current!==null&&(cancelAnimationFrame(o.current),o.current=null),t.deleteProgram(n.program),i.attribs&&i.attribs.a_index&&i.attribs.a_index.buffer&&t.deleteBuffer(i.attribs.a_index.buffer)}},[]),(0,z.useEffect)(()=>{var e;(e=c.current)==null||e.call(c)},[n,t,l,u]),(0,R.jsx)(`canvas`,{ref:a,className:`absolute inset-0 w-full h-full block pointer-events-none`,style:{width:`100%`,height:`100%`,willChange:`transform`,transform:`translateZ(0)`}})},Bl={id:`bg-sora`,titleKey:`options.soraBackgroundSettings`},Vl=({t:e,tuning:t,onTuningChange:n})=>(0,R.jsx)(A,{def:Bl,children:(0,R.jsx)(N,{label:e(`options.soraBlank`),note:e(`options.soraBlankDesc`),checked:t.blank,onChange:e=>n==null?void 0:n({blank:e})})}),Hl=e({default:()=>Ul}),Ul=We({mode:`sora`,order:50,labelKey:`options.visualizerBackgroundModeSora`,labelFallback:`Sora`,glyph:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`path`,{d:`M12 5.5l1.2 2.9 2.9 1.2-2.9 1.2L12 13.7l-1.2-2.9-2.9-1.2 2.9-1.2z`}),(0,R.jsx)(`path`,{d:`M5.5 16.5h.01M18 15.5h.01M7 7h.01`,strokeWidth:`2.2`,opacity:`0.5`})]}),command:{title:`Background: Sora`,description:`Switch background to Sora (starry sky) layout`,keywords:[`sora`,`starry sky`,`star`,`星空`,`空`,`背景切换到 空`,`背景切换到空`,`背景切换到Sora`,`背景切换到星空`]},render:({config:e,theme:t,isDaylight:n,paused:r,staticMode:i,blendMs:a,blendProgress:o})=>{var s;return(0,R.jsx)(`div`,{className:`absolute inset-0 z-0`,style:{backgroundColor:n?`#ffffff`:`#000000`},children:!(e!=null&&(s=e.sora)!=null&&(s=s.tuning)!=null&&s.blank)&&(0,R.jsx)(zl,{theme:t,isDaylight:n,paused:r||i,blendMs:a,blendProgress:o})})},renderSettingsPanel:({config:e,actions:t,t:n})=>{var r,i,a;return(0,R.jsx)(Vl,{t:n,tuning:(r=e==null||(i=e.sora)==null?void 0:i.tuning)==null?c:r,onTuningChange:t==null||(a=t.sora)==null?void 0:a.onTuningChange})},renderQuickControls:({config:e,actions:t,t:n})=>{var r,i;let a=(r=e==null||(i=e.sora)==null?void 0:i.tuning)==null?c:r;return(0,R.jsx)(fe,{active:a.blank,label:n(`options.soraBlank`),onToggle:()=>{var e,n;return t==null||(e=t.sora)==null||(n=e.onTuningChange)==null?void 0:n.call(e,{blank:!a.blank})},children:(0,R.jsx)(C,{size:14})})},resetSettings:e=>{var t,n;return e==null||(t=e.sora)==null||(n=t.onResetTuning)==null?void 0:n.call(t)}}),Wl=({urlBackgroundList:e=[],urlBackgroundSelectedId:t=null})=>{let n=(0,z.useMemo)(()=>ue(e.find(e=>e.id===t)),[e,t]),r=(0,z.useRef)(null),[i,a]=(0,z.useState)(!1);return(0,z.useEffect)(()=>{a(!1);let e=r.current;if(!e)return;let t=e.getBoundingClientRect();if(t.width>0&&t.height>0){a(!0);return}let n=new ResizeObserver(e=>{for(let t of e){let{width:e,height:r}=t.contentRect;e>0&&r>0&&(a(!0),n.disconnect())}});return n.observe(e),()=>{n.disconnect()}},[n]),n!=null&&n.url?(0,R.jsxs)(`div`,{ref:r,className:`absolute inset-0 z-0 overflow-hidden`,children:[i&&(0,R.jsx)(`iframe`,{src:n.url,title:n.note||n.url,className:`w-full h-full border-0`,style:{pointerEvents:`none`},sandbox:`allow-scripts`,allowFullScreen:!0},n.url),(0,R.jsx)(`div`,{className:`absolute inset-0`,style:{background:`linear-gradient(to bottom, rgba(0,0,0,0.15), rgba(0,0,0,0.35))`,pointerEvents:`none`}})]}):null},Gl={id:`bg-url`,titleKey:`options.urlBackgroundSettings`},Kl=()=>`url-bg-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,ql=({t:e,urlBackgroundList:t=[],urlBackgroundSelectedId:n=null,onAddUrlBackgroundItem:r,onUpdateUrlBackgroundItem:i,onDeleteUrlBackgroundItem:a,onSetUrlBackgroundSelectedId:o})=>{let[s,c]=(0,z.useState)(!1),[l,u]=(0,z.useState)(null),[d,f]=(0,z.useState)(``),[p,m]=(0,z.useState)(``),h=(0,z.useCallback)(()=>{f(``),m(``),c(!1),u(null)},[]),g=(0,z.useCallback)(()=>{let e=se(d);if(!e)return;let t={id:Kl(),url:e,note:p.trim()||e};r==null||r(t),o==null||o(t.id),h()},[d,p,r,o,h]),_=(0,z.useCallback)(e=>{c(!1),u(e.id),f(e.url),m(e.note)},[]),x=(0,z.useCallback)(()=>{if(!l)return;let e=se(d);e&&(i==null||i(l,{url:e,note:p.trim()||e}),h())},[l,d,p,i,h]),S=t=>(0,R.jsx)(M,{below:(0,R.jsxs)(`div`,{className:`flex flex-col gap-2 [&>input]:w-full`,children:[(0,R.jsx)(ie,{type:`url`,value:d,onChange:f,placeholder:`https://example.com`}),(0,R.jsx)(ie,{value:p,onChange:m,placeholder:e(`options.urlBackgroundNotePlaceholder`)}),(0,R.jsxs)(`div`,{className:`flex justify-end gap-2`,children:[(0,R.jsx)(ne,{onClick:h,children:e(`ui.cancel`)}),(0,R.jsx)(ne,{variant:`primary`,onClick:t,disabled:!d.trim(),children:e(`options.save`)})]})]})});return(0,R.jsxs)(A,{def:Gl,foot:e(`options.urlBackgroundSettingsDesc`),children:[t.map(t=>l===t.id?(0,R.jsx)(z.Fragment,{children:S(x)},t.id):(0,R.jsxs)(M,{label:(0,R.jsxs)(`button`,{type:`button`,role:`radio`,"aria-checked":t.id===n,onClick:()=>o==null?void 0:o(t.id),className:`flex w-full min-w-0 items-center gap-2.5 rounded text-left`,children:[(0,R.jsx)(`span`,{"aria-hidden":!0,className:`st-t-fast h-4 w-4 shrink-0 rounded-full transition-shadow ${t.id===n?`shadow-[inset_0_0_0_5px_var(--st-accent)]`:`shadow-[inset_0_0_0_1.5px_var(--st-t3)]`}`}),(0,R.jsxs)(`span`,{className:`min-w-0`,children:[(0,R.jsx)(`span`,{className:`block truncate`,children:t.note}),(0,R.jsx)(`span`,{className:`block truncate text-xs leading-[18px] text-[color:var(--st-t2)]`,children:t.url})]})]}),children:[(0,R.jsx)(ne,{icon:v,tip:e(`options.urlBackgroundEdit`),onClick:()=>_(t)}),(0,R.jsx)(ne,{icon:y,tip:e(`options.urlBackgroundDelete`),onClick:()=>a==null?void 0:a(t.id)})]},t.id)),s?S(g):(0,R.jsx)(M,{label:t.length===0?(0,R.jsx)(pe,{children:e(`options.urlBackgroundEmpty`)}):void 0,children:(0,R.jsx)(ne,{icon:b,onClick:()=>{u(null),f(``),m(``),c(!0)},children:e(`options.urlBackgroundAdd`)})})]})},Jl=e({default:()=>Yl}),Yl=We({mode:`url`,order:40,labelKey:`options.visualizerBackgroundModeUrl`,labelFallback:`Embed`,glyph:(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`rect`,{x:`3.5`,y:`5`,width:`17`,height:`14`,rx:`2`}),(0,R.jsx)(`path`,{d:`M3.5 9.5h17`,opacity:`0.55`})]}),command:{title:`Background: Embedded Background`,description:`Switch background to embedded webpage mode`,keywords:[`embedded background`,`embed background`,`background embed`,`background url`,`url background`,`url`,`webpage`,`嵌入背景`,`网页背景`,`背景切换到 嵌入背景`,`背景切换到嵌入背景`]},render:({config:e})=>{var t,n;return(0,R.jsx)(Wl,{urlBackgroundList:e==null||(t=e.url)==null?void 0:t.items,urlBackgroundSelectedId:e==null||(n=e.url)==null?void 0:n.selectedId})},renderSettingsPanel:({config:e,actions:t,...n})=>{var r,i,a,o,s,c;return(0,R.jsx)(ql,{...n,urlBackgroundList:e==null||(r=e.url)==null?void 0:r.items,urlBackgroundSelectedId:e==null||(i=e.url)==null?void 0:i.selectedId,onAddUrlBackgroundItem:t==null||(a=t.url)==null?void 0:a.onAdd,onUpdateUrlBackgroundItem:t==null||(o=t.url)==null?void 0:o.onUpdate,onDeleteUrlBackgroundItem:t==null||(s=t.url)==null?void 0:s.onDelete,onSetUrlBackgroundSelectedId:t==null||(c=t.url)==null?void 0:c.onSelect})}}),{entries:Xl,byMode:Zl}=(e=>{let t=Object.entries(e).map(([e,t])=>{if(!t.default)throw Error(`[VisualizerBackgroundRegistry] Missing default export in ${e}`);return t.default}),n={};return t.forEach(e=>{if(n[e.mode])throw Error(`[VisualizerBackgroundRegistry] Duplicate background mode "${e.mode}"`);n[e.mode]=e}),{entries:[...t].sort((e,t)=>e.order-t.order),byMode:n}})(Object.assign({"./common/entry.tsx":Pt,"./latent/entry.tsx":mr,"./monet/entry.tsx":Wi,"./nomand/entry.tsx":wa,"./sora/entry.tsx":Hl,"./url/entry.tsx":Jl}));u(`VisualizerBackgroundRegistry`,Xl.map(e=>e.mode),m);var Ql=e=>typeof e==`string`&&!!Zl[e],$l=e=>{var t;return(t=Zl[e])==null?Zl[p]:t},eu=e=>{var t,n,r;return(t=e.config)!=null&&t.transparent?null:$l((n=(r=e.config)==null?void 0:r.mode)==null?p:n).render(e)},$=(e,t)=>typeof e==`function`?e(t):e,tu=()=>{if(typeof window>`u`)return`off`;let e=localStorage.getItem(`local_replaygain_mode`);return e===`track`||e===`album`?e:`off`},nu=D((e,t)=>({currentSong:null,audioSrc:null,lyrics:null,activeLocalLyricsSource:null,cachedCoverUrl:null,duration:0,playerState:l.IDLE,isLoadingToPlay:!1,currentLineIndex:-1,handoffLineIndex:-1,playQueue:[],activePlaybackContext:`main`,isFmMode:!1,replayGainMode:tu(),lyricTimelineOffsetMs:0,transitionDisplay:null,transitionEnd:null,setCurrentSong:n=>e({currentSong:$(n,t().currentSong)}),setAudioSrc:n=>e({audioSrc:$(n,t().audioSrc)}),setLyricsState:n=>e({lyrics:$(n,t().lyrics)}),setActiveLocalLyricsSource:n=>e({activeLocalLyricsSource:$(n,t().activeLocalLyricsSource)}),setCachedCoverUrl:n=>e({cachedCoverUrl:$(n,t().cachedCoverUrl)}),setDuration:n=>e({duration:$(n,t().duration)}),setPlayerState:n=>e({playerState:$(n,t().playerState),isLoadingToPlay:!1}),startLoadingToPlay:()=>e({playerState:l.IDLE,isLoadingToPlay:!0}),endLoadingToPlay:()=>e({isLoadingToPlay:!1}),setCurrentLineIndex:n=>e({currentLineIndex:$(n,t().currentLineIndex)}),setHandoffLineIndex:n=>e({handoffLineIndex:$(n,t().handoffLineIndex)}),setPlayQueue:n=>e({playQueue:$(n,t().playQueue)}),setActivePlaybackContext:n=>e({activePlaybackContext:$(n,t().activePlaybackContext)}),setIsFmMode:n=>e({isFmMode:$(n,t().isFmMode)}),setReplayGainMode:n=>e({replayGainMode:$(n,t().replayGainMode)}),setLyricTimelineOffsetMs:n=>e({lyricTimelineOffsetMs:$(n,t().lyricTimelineOffsetMs)}),setTransitionDisplay:n=>e({transitionDisplay:$(n,t().transitionDisplay)}),releaseTransitionDisplay:t=>e({transitionDisplay:null,transitionEnd:t})})),ru=e=>e.transitionDisplay!==null,iu=e=>{var t,n;return(t=(n=e.transitionDisplay)==null?void 0:n.song)==null?e.currentSong:t},au=e=>e.playerState===l.IDLE&&(ru(e)||e.isLoadingToPlay)?l.PLAYING:e.playerState,ou=`video_layer_file_handle`,su=()=>typeof window<`u`&&typeof window.showOpenFilePicker==`function`,cu=()=>new Promise(e=>{let t=document.createElement(`input`);t.type=`file`,t.accept=`video/*`,t.addEventListener(`change`,()=>{var n,r;return e((n=(r=t.files)==null?void 0:r[0])==null?null:n)},{once:!0}),t.addEventListener(`cancel`,()=>e(null),{once:!0}),t.click()}),lu=async()=>{let e=window.showOpenFilePicker;if(!e){let e=await cu();return e?{file:e,handle:null}:null}try{let[t]=await e({multiple:!1,types:[{description:`Video`,accept:{"video/*":[`.mp4`,`.webm`,`.mov`,`.m4v`,`.mkv`,`.ogv`]}}]});return t?{file:await t.getFile(),handle:t}:null}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return null;throw e}},uu=e=>O(ou,e),du=()=>k(ou),fu=()=>E(ou),pu=async(e,t)=>{var n,r;let i=e,a=(n=await((r=i.queryPermission)==null?void 0:r.call(i,{mode:`read`})))==null?`granted`:n;if(a!==`granted`&&t&&i.requestPermission&&(a=await i.requestPermission({mode:`read`})),a!==`granted`)return{status:`needs-permission`};try{return{status:`ready`,file:await e.getFile()}}catch{return{status:`missing`}}},mu={min:.1,max:1},hu=.6,gu=`video_layer_enabled`,_u=`video_layer_url`,vu=`video_layer_opacity`,yu=`video_layer_fit`,bu=e=>Number.isFinite(e)?Math.max(mu.min,Math.min(mu.max,e)):hu,xu=(e,t)=>{typeof window<`u`&&localStorage.setItem(e,t)},Su=!1,Cu=D((e,t)=>{let n=0,r=n=>{let r=t().localFileUrl;r&&URL.revokeObjectURL(r),e({localFileUrl:URL.createObjectURL(n),localFileName:n.name,localFileStatus:`ready`})},i=()=>{let n=t().localFileUrl;n&&URL.revokeObjectURL(n),e({localFileUrl:null,localFileName:null,localFileStatus:`none`})},a=async t=>{let a=n,o=await du();if(!o||a!==n)return;let s;try{s=await pu(o,t)}catch(e){console.warn(`[VideoLayer] Failed to read the stored video handle:`,e);return}a===n&&(s.status===`ready`?r(s.file):s.status===`needs-permission`?e({localFileName:o.name,localFileStatus:`needs-permission`}):(await fu(),a===n&&i()))};return{videoLayerEnabled:ve(gu,!1),videoLayerUrl:ge(_u,``),videoLayerOpacity:bu(Number(ge(vu,String(hu)))),videoLayerFit:ge(yu,`cover`)===`contain`?`contain`:`cover`,localFileUrl:null,localFileName:null,localFileStatus:`none`,canPersistLocalFile:su(),setVideoLayerEnabled:t=>{e({videoLayerEnabled:t}),_e(gu,t)},setVideoLayerUrl:t=>{let n=t.trim();e({videoLayerUrl:n}),xu(_u,n)},setVideoLayerOpacity:t=>{let n=bu(t);e({videoLayerOpacity:n}),xu(vu,String(n))},setVideoLayerFit:t=>{e({videoLayerFit:t}),xu(yu,t)},pickLocalFile:async()=>{let e=await lu();return e?(n+=1,Su=!0,e.handle?await uu(e.handle):await fu(),r(e.file),t().setVideoLayerEnabled(!0),e.file.name):null},clearLocalFile:async()=>{n+=1,Su=!0,i(),await fu()},restoreLocalFile:()=>a(!1),regrantLocalFile:()=>a(!0)}}),wu=()=>{Su||(Su=!0,Cu.getState().restoreLocalFile())},Tu=2e3,Eu=.35,Du=1,Ou=({paused:e})=>{let t=(0,z.useRef)(null),n=(0,z.useRef)(e);n.current=e;let r=(0,z.useRef)(()=>{}),{enabled:i,url:a,opacity:o,fit:s,localFileUrl:c}=Cu(Ue(e=>({enabled:e.videoLayerEnabled,url:e.videoLayerUrl,opacity:e.videoLayerOpacity,fit:e.videoLayerFit,localFileUrl:e.localFileUrl}))),u=c==null?a||null:c,d=i&&!!u;return(0,z.useEffect)(()=>{wu()},[]),(0,z.useEffect)(()=>{let e=t.current;if(!d||!e)return;let i=()=>{if(n.current&&au(nu.getState())===l.PLAYING||!Number.isFinite(e.duration)||e.duration<=0||e.seeking)return;let t=Ee.get()%e.duration;Math.abs(e.currentTime-t)>Eu&&(e.currentTime=t)},a=()=>{au(nu.getState())===l.PLAYING&&!n.current?e.play().catch(()=>{}):e.pause()},o=()=>{i(),a()};r.current=i,e.addEventListener(`loadedmetadata`,o),e.readyState>=HTMLMediaElement.HAVE_METADATA&&o();let s=nu.subscribe((e,t)=>{au(e)!==au(t)&&a(),iu(e)!==iu(t)&&i()}),c=Ee.get(),u=Ee.on(`change`,e=>{Math.abs(e-c)>Du&&i(),c=e}),f=window.setInterval(i,Tu);return()=>{window.clearInterval(f),u(),s(),e.removeEventListener(`loadedmetadata`,o),e.pause()}},[d,u]),(0,z.useEffect)(()=>{let n=t.current;d&&n&&(e?n.pause():au(nu.getState())===l.PLAYING&&(r.current(),n.play().catch(()=>{})))},[d,e]),!d||!u?null:(0,R.jsx)(`video`,{ref:t,src:u,muted:!0,loop:!0,playsInline:!0,preload:`auto`,"aria-hidden":!0,className:`absolute inset-0 h-full w-full pointer-events-none`,style:{opacity:o,objectFit:s}},u)},ku=(e,t)=>{var n;let r=((n=e.enter.delay)==null?0:n)+e.enter.duration;return{leave:{...e.leave,delay:0,duration:r,easing:`linear`},enter:{...e.enter,delay:0,duration:r,easing:`linear`},progress:t}},Au=(e,t,n)=>{let r=Math.min(1,Math.max(0,t.get()));if(r>=1)return e.playState===`paused`&&e.play(),null;let i=!0,a=()=>{i=!1,s()},o=t=>{if(!i)return;let o=et(t,r);o>=1?(a(),e.finish()):e.currentTime=o*n};e.pause();let s=t.on(`change`,o);return o(t.get()),()=>{i&&(a(),e.play())}},ju=()=>{},Mu=e=>e.map(e=>({...e,waits:!1})),Nu=(e,t,n,r)=>{let i=e[e.length-1],a=i.leaving&&e.length>1?e.slice(0,-1):e,o=a[a.length-1];if(o.value===t)return n?o.waits&&!r?Mu(e):e:e.length===1&&!o.waits?e:[{...o,waits:!1}];let s={key:i.key+1,value:t,leaving:!1,comesIn:n,waits:n&&r};if(!n)return[s];let c=a.length>1?a[a.length-2]:null;return o.waits?c?c.value===t?[{...c,leaving:!1,waits:!1}]:[{...c,waits:s.waits},s]:[s]:(c==null?void 0:c.value)===t?[{...c,leaving:!1,waits:!1},{...o,leaving:!0,waits:!1}]:[{...o,leaving:!0,waits:s.waits},s]},Pu=(e,t)=>{let n=e[e.length-1];return n.key===t&&n.waits?Mu(e):e},Fu=1e3,Iu=(e,t,n)=>{let[r,i]=(0,z.useState)(()=>[{key:0,value:e,leaving:!1,comesIn:!1,waits:!1}]),a=Nu(r,e,t,n);return a!==r&&i(a),[a,(0,z.useCallback)(e=>{i(t=>t.filter(t=>t.key!==e))},[]),(0,z.useCallback)(e=>{i(t=>Pu(t,e))},[])]},Lu=(e,t,n,r,i)=>{let a=(0,z.useRef)(null),o=(0,z.useRef)(null),[s]=(0,z.useState)(()=>t.comesIn&&n?{...n.enter,progress:n.progress}:null),{key:c,leaving:l,waits:u}=t;(0,z.useLayoutEffect)(()=>{let t=e.current;if(!s||!t||typeof t.animate!=`function`)return;let{from:n,delay:r,duration:c,easing:l}=s,u=t.animate([{...n,offset:0}],{delay:r,duration:c,easing:l,fill:`backwards`});a.current=u;let d=i==null?void 0:i();return d&&u.finished.then(d,d),()=>{var e;(e=o.current)==null||e.call(o),u.cancel(),d==null||d()}},[e,s,i]);let d=u&&!l,f=!!(s!=null&&s.progress)&&(n==null?void 0:n.progress)===(s==null?void 0:s.progress);(0,z.useLayoutEffect)(()=>{let e=a.current;if(e){if(d)e.pause();else if(f&&s!=null&&s.progress){var t,n;o.current!=null||(o.current=(t=Au(e,s.progress,((n=s.delay)==null?0:n)+s.duration))==null?ju:t)}else{var r;(r=o.current)==null||r.call(o),o.current=ju,e.playState===`paused`&&e.play()}}},[s,d,f]),(0,z.useLayoutEffect)(()=>{var t;if(!l)return;let s=e.current;if(!n||!s||typeof s.animate!=`function`){r(c);return}if(u)return;let d=a.current;if((d==null?void 0:d.playState)===`running`||(d==null?void 0:d.playState)===`paused`){var f;try{d.commitStyles()}catch{}(f=o.current)==null||f.call(o),d.cancel()}let{to:p,...m}=n.leave,h=s.animate([{...p,offset:1}],{...m,fill:`forwards`});h.onfinish=()=>r(c);let g=((t=m.delay)==null?0:t)+m.duration,_=n.progress?Au(h,n.progress,g):null,v=_?void 0:window.setTimeout(()=>r(c),g+Fu),y=i==null?void 0:i();return()=>{window.clearTimeout(v),_==null||_(),h.cancel(),y==null||y()}},[e,l,u,n,r,c,i])},Ru=1e3,zu=(e,t)=>{var n;return t&&!(e!=null&&e.transparent)?(n=e==null?void 0:e.mode)==null?p:n:null},Bu=(e,t)=>zu(e,!0)===t?e:{...e,mode:t,transparent:!1},Vu=(e,t,n)=>{var r,i,a;let o=zu(e.config,t);if(o===null)return null;let s=n?(r=(i=(a=$l(o)).song)==null?void 0:i.call(a,{...e,config:Bu(e.config,o)}))==null?[]:r:[];return JSON.stringify([o,...s])},Hu=e=>JSON.parse(e)[0],Uu=e=>{var t;return{...e,leave:{to:{opacity:1,filter:`none`,transform:`none`},duration:((t=e.enter.delay)==null?0:t)+e.enter.duration,easing:`linear`}}},Wu=({background:e,inputs:t,now:n,transition:r,styleWaits:i,onLeft:a,onStart:o,render:s})=>{let c=(0,z.useRef)(null);Lu(c,e,r,a);let{key:l,value:u,leaving:d}=e,f=d||i||u!==n,p=(0,z.useRef)(t),m=p.current,h=f?{...t,config:m.config,coverUrl:m.coverUrl,seed:m.seed,theme:m.theme}:t;(0,z.useLayoutEffect)(()=>{p.current=h});let g=e.waits&&!d,_=(0,z.useRef)(!1),v=(0,z.useRef)(i),y=(0,z.useRef)(!1),b=(0,z.useRef)(!1),x=(0,z.useCallback)(()=>{_.current&&y.current&&!v.current&&o(l)},[o,l]),S=(0,z.useMemo)(()=>({claim:()=>{b.current=!0},drawn:()=>{y.current=!0,x()}}),[x]);if((0,z.useLayoutEffect)(()=>{b.current||(y.current=!0)},[]),(0,z.useLayoutEffect)(()=>(_.current=g,v.current=i,x(),()=>{_.current=!1}),[g,i,x]),(0,z.useEffect)(()=>{if(!g)return;let e=window.setTimeout(()=>S.drawn(),Ru);return()=>window.clearTimeout(e)},[g,S]),u===null)return null;let C=Hu(u);return(0,R.jsx)(`div`,{ref:c,className:`absolute inset-0`,inert:d,"data-visualizer-background":C,children:(0,R.jsx)(Ye.Provider,{value:S,children:(0,R.jsx)(Ze.Provider,{value:e.waits&&!d,children:s({...h,config:Bu(h.config,C)})})})})},Gu=({inputs:e,drawn:t,transition:n,waits:r,render:i})=>{let a=n!==null,o=Vu(e,t,a),[s,c,l]=Iu((0,z.useDeferredValue)(o),a,a),u=(0,z.useMemo)(()=>n?Uu(n):null,[n]),d=s.findIndex(e=>!e.leaving),f=d>=0&&s[d].value!==null;return(0,R.jsx)(R.Fragment,{children:s.map((t,a)=>(0,R.jsx)(Wu,{background:t,inputs:e,now:o,transition:t.leaving&&f&&a<d?u:n,styleWaits:r,onLeft:c,onStart:l,render:i},t.key))})},Ku=new Set([`blob:`,`data:`,`file:`,`filesystem:`]),qu=/(?:^|\.)(?:kugou\.com|kgimg\.com)$/i,Ju=/(\/stdmusic\/)(\d+)(\/)/,Yu=/^img\d*\.kuwo\.cn$/i,Xu=/^(\/star\/(?:albumcover|starheads)\/)(\d+)(\/)/,Zu=240,Qu=800,$u=new Set([`y.gtimg.cn`,`y.qq.com`]),ed=/(T00[12])(?:R(\d+)x\d+)?(M000)/,td=300,nd=800,rd=[512,1024],id=e=>{var t;let n=Math.max(1,Math.round(e));return(t=rd.find(e=>e>=n))==null?rd[rd.length-1]:t},ad=(e,t)=>(e.searchParams.set(`size`,String(id(t))),e.toString()),od=e=>qu.test(e.hostname)&&Ju.test(e.pathname),sd=(e,t)=>(e.pathname=e.pathname.replace(Ju,`$1${t}$3`),e.toString()),cd=e=>Yu.test(e.hostname)&&Xu.test(e.pathname),ld=(e,t)=>(e.pathname=e.pathname.replace(Xu,`$1${t}$3`),e.toString()),ud=e=>$u.has(e.hostname)&&ed.test(e.pathname),dd=(e,t)=>(e.pathname=e.pathname.replace(ed,t?`$1R${t}x${t}$3`:`$1$3`),e.toString()),fd=e=>{var t;let n=(t=e==null?void 0:e.trim())==null?``:t;if(!n)return``;try{let e=new URL(n);if(cd(e)){var r;let t=Number((r=Xu.exec(e.pathname))==null?void 0:r[2]);return ld(e,Math.max(Qu,t))}return ud(e)?dd(e,null):n}catch{return n}},pd=(e,t)=>{var n;let r=(n=e==null?void 0:e.trim())==null?``:n;if(!r)return``;let i=Math.max(1,Math.round(t));try{let e=new URL(r);return Ku.has(e.protocol)?r:e.protocol===`folia-cover:`?ad(e,i):od(e)?sd(e,i):cd(e)?i<=256?ld(e,Zu):i<=Qu?ld(e,Qu):fd(r):ud(e)?dd(e,i<=td?td:i<=nd?nd:null):e.hostname.includes(`126.net`)?`${e.origin}${e.pathname}?param=${i}y${i}`:e.pathname.includes(`getCoverArt`)?(e.searchParams.set(`size`,String(i)),e.toString()):r}catch{if(r.startsWith(`/__folia_cover/`)){let e=new URL(r,`https://folia.local`);return e.searchParams.set(`size`,String(id(i))),`${e.pathname}${e.search}`}return r.includes(`126.net`)?`${r.split(`?`)[0]}?param=${i}y${i}`:r}},md=typeof window>`u`?new URLSearchParams:new URLSearchParams(window.location.search),hd=typeof window<`u`&&(md.get(`obs`)===`1`||window.location.pathname===`/obs`);md.get(`obsSource`);var gd=!hd&&md.get(`remote`)===`1`,_d=typeof window<`u`&&!hd&&!gd,vd=[`player.stage.back`,`player.stage.front`,`app.overlay`],yd=Ie(`stageLayers`,{validate:e=>{if(!vd.includes(e.slot))throw Error(`stageLayers.register: slot must be one of ${vd.join(`, `)}`);if(typeof e.mount!=`function`)throw Error(`stageLayers.register: mount must be a function`);return e}}),bd=z.lazy(()=>be(()=>import(`./stageLayerView-D8HiLyaF.js`),[])),xd=e=>Le(yd).some(t=>t.def.slot===e.slot)?(0,R.jsx)(z.Suspense,{fallback:null,children:(0,R.jsx)(bd,{...e})}):null,Sd=(0,z.createContext)(null),Cd=({theme:e,audioPower:t,audioBands:n,sharedProps:r,renderBackground:i,transition:a=null,waits:o=!1})=>{var s,c,l,u,d;let f=(s=r==null?void 0:r.staticMode)!=null&&s,p=(c=r==null?void 0:r.paused)!=null&&c;return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Gu,{inputs:{config:r==null?void 0:r.background,theme:e,isDaylight:(l=r==null?void 0:r.isDaylight)!=null&&l,coverUrl:pd(r==null?void 0:r.coverUrl,1024)||void 0,audioPower:t,audioBands:n,seed:r==null?void 0:r.seed,staticMode:f||(u=r==null?void 0:r.backgroundStaticMode)!=null&&u,paused:p,blendMs:a?((d=a.enter.delay)==null?0:d)+a.enter.duration:0,blendProgress:a==null?void 0:a.progress},drawn:i,transition:a,waits:o,render:e=>(0,R.jsx)(eu,{...e})}),!(r!=null&&r.isPreviewMode)&&!f&&_d&&(0,R.jsx)(Ou,{paused:p})]})},wd=({entry:e,props:t,transition:n,waits:r,children:i})=>{var a,o,s,c;let[l,u]=(0,z.useState)(null),d=(0,z.useMemo)(()=>({pointerArea:l}),[l]),f=!t.isPreviewMode&&!t.staticMode,p={theme:t.theme,isDaylight:(a=t.isDaylight)!=null&&a,paused:(o=t.paused)!=null&&o};return(0,R.jsxs)(`div`,{ref:u,className:`relative w-full h-full overflow-hidden`,style:{opacity:(s=t.visualizerOpacity)==null?1:s,backgroundColor:(c=t.theme.backgroundColor)==null?`#000`:c},children:[(0,R.jsx)(Cd,{theme:t.theme,audioPower:t.audioPower,audioBands:t.audioBands,sharedProps:e.background?{...t,background:e.background(t)}:t,renderBackground:e.background!==!1,transition:n,waits:r}),f&&(0,R.jsx)(xd,{slot:`player.stage.back`,...p}),(0,R.jsx)(Sd.Provider,{value:d,children:i}),f&&(0,R.jsx)(xd,{slot:`player.stage.front`,...p,className:`absolute inset-0 pointer-events-none z-20`})]})},Td=(0,z.createContext)(!1),Ed=()=>(0,z.useContext)(Td),Dd=(0,z.createContext)(32),Od=()=>(0,z.useContext)(Dd);export{Ne as C,Me as S,Ye as _,Sd as a,Ue as b,_d as c,Iu as d,$l as f,et as g,wt as h,wd as i,ku as l,Un as m,Ed as n,Cd as o,Ql as p,Od as r,xd as s,Dd as t,Lu as u,Xe as v,Ie as x,Je as y};