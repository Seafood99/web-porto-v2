var gt=Object.defineProperty;var yt=(r,t,e)=>t in r?gt(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var n=(r,t,e)=>yt(r,typeof t!="symbol"?t+"":t,e);import"../chunks/Bzak7iHL.js";import{o as tt}from"../chunks/DiROElqH.js";import{v as bt,b9 as wt,E as _t,ba as St,bb as kt,m as xt,q as Et,bc as qt,bd as zt,aK as Tt,be as Y,bf as ht,W as Mt,d as Lt,p as G,al as it,t as Rt,a as F,c as W,e as $,f as V,s as X,g as O,j as N,r as H,i as B,h as rt,J as ut,au as Nt}from"../chunks/BSJZimal.js";import{s as At}from"../chunks/xM1E8Aco.js";import{b as Dt,a as It}from"../chunks/usfarAs2.js";import{p as J,g as Ot,s as ot}from"../chunks/B2V2vuQw.js";import{i as ft}from"../chunks/Cgv1Yzuw.js";import{a as st,s as Z}from"../chunks/DboZmjOu.js";import{b as Ht}from"../chunks/BrB8K1ct.js";const Ct=()=>performance.now(),D={tick:r=>requestAnimationFrame(r),now:()=>Ct(),tasks:new Set};function dt(){const r=D.now();D.tasks.forEach(t=>{t.c(r)||(D.tasks.delete(t),t.f())}),D.tasks.size!==0&&D.tick(dt)}function Ft(r){let t;return D.tasks.size===0&&D.tick(dt),{promise:new Promise(e=>{D.tasks.add(t={c:r,f:e})}),abort(){D.tasks.delete(t)}}}function j(r,t){ht(()=>{r.dispatchEvent(new CustomEvent(t))})}function Pt(r){if(r==="float")return"cssFloat";if(r==="offset")return"cssOffset";if(r.startsWith("--"))return r;const t=r.split("-");return t.length===1?t[0]:t[0]+t.slice(1).map(e=>e[0].toUpperCase()+e.slice(1)).join("")}function nt(r){const t={},e=r.split(";");for(const s of e){const[o,i]=s.split(":");if(!o||i===void 0)break;const c=Pt(o.trim());t[c]=i.trim()}return t}const Wt=r=>r;function Yt(r,t,e,s){var y;var o=(r&qt)!==0,i="both",c,l=t.inert,f=t.style.overflow,a,v;function p(){return ht(()=>c??(c=e()(t,(s==null?void 0:s())??{},{direction:i})))}var m={is_global:o,in(){t.inert=l,a=et(t,p(),v,1,()=>{j(t,"introstart")},()=>{j(t,"introend"),a==null||a.abort(),a=c=void 0,t.style.overflow=f})},out(g){t.inert=!0,v=et(t,p(),a,0,()=>{j(t,"outrostart")},()=>{j(t,"outroend"),g==null||g()})},stop:()=>{a==null||a.abort(),v==null||v.abort()}},h=bt;if(((y=h.nodes).t??(y.t=[])).push(m),wt){var b=o;if(!b){for(var u=h.parent;u&&(u.f&_t)!==0;)for(;(u=u.parent)&&(u.f&St)===0;);b=!u||(u.f&kt)!==0}b&&xt(()=>{Et(()=>m.in())})}}function et(r,t,e,s,o,i){var c=s===1;if(zt(t)){var l,f=!1;return Tt(()=>{if(!f){var g=t({direction:c?"in":"out"});l=et(r,g,e,s,o,i)}}),{abort:()=>{f=!0,l==null||l.abort()},deactivate:()=>l.deactivate(),reset:()=>l.reset(),t:()=>l.t()}}if(e==null||e.deactivate(),!(t!=null&&t.duration)&&!(t!=null&&t.delay))return o(),i(),{abort:Y,deactivate:Y,reset:Y,t:()=>s};const{delay:a=0,css:v,tick:p,easing:m=Wt}=t;var h=[];if(c&&e===void 0&&(p&&p(0,1),v)){var b=nt(v(0,1));h.push(b,b)}var u=()=>1-s,y=r.animate(h,{duration:a,fill:"forwards"});return y.onfinish=()=>{y.cancel(),o();var g=(e==null?void 0:e.t())??1-s;e==null||e.abort();var _=s-g,w=t.duration*Math.abs(_),d=[];if(w>0){var S=!1;if(v)for(var E=Math.ceil(w/16.666666666666668),k=0;k<=E;k+=1){var q=g+_*m(k/E),z=nt(v(q,1-q));d.push(z),S||(S=z.overflow==="hidden")}S&&(r.style.overflow="hidden"),u=()=>{var T=y.currentTime;return g+_*m(T/w)},p&&Ft(()=>{if(y.playState!=="running")return!1;var T=u();return p(T,1-T),!0})}y=r.animate(d,{duration:w,fill:"forwards"}),y.onfinish=()=>{u=()=>s,p==null||p(s,1-s),i()}},{abort:()=>{y&&(y.cancel(),y.effect=null,y.onfinish=Y)},deactivate:()=>{i=Y},reset:()=>{s===0&&(p==null||p(1,0))},t:()=>u()}}const Xt=!0,Bt="always",Ee=Object.freeze(Object.defineProperty({__proto__:null,prerender:Xt,trailingSlash:Bt},Symbol.toStringTag,{value:"Module"})),A=Mt({isDark:!1});function Ut(){if(typeof localStorage>"u")return;const r=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;A.isDark=r==="dark"||r===null&&t,document.documentElement.classList.toggle("dark",A.isDark)}function P(){A.isDark=!A.isDark,document.documentElement.classList.toggle("dark",A.isDark),localStorage.setItem("theme",A.isDark?"dark":"light")}var at="1.3.30";function pt(r,t,e){return Math.max(r,Math.min(t,e))}function Vt(r,t,e){return(1-e)*r+e*t}function jt(r,t,e,s){return Vt(r,t,1-Math.exp(-e*s))}function Gt(r,t){return(r%t+t)%t}const $t=.05;var Qt=class{constructor(){n(this,"isRunning",!1);n(this,"value",0);n(this,"from",0);n(this,"to",0);n(this,"currentTime",0);n(this,"lerp");n(this,"duration");n(this,"easing");n(this,"onUpdate")}advance(r){var e;if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=r;const s=pt(0,this.currentTime/this.duration,1);t=s>=1;const o=t?1:this.easing(s);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=jt(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<$t&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),(e=this.onUpdate)==null||e.call(this,this.value,t)}stop(){this.isRunning=!1}fromTo(r,t,{lerp:e,duration:s,easing:o,onStart:i,onUpdate:c}){this.from=this.value=r,this.to=t,this.lerp=e,this.duration=s,this.easing=o,this.currentTime=0,this.isRunning=!0,i==null||i(),this.onUpdate=c}};function Kt(r,t){let e;return function(...s){clearTimeout(e),e=setTimeout(()=>{e=void 0,r.apply(this,s)},t)}}var Jt=class{constructor(r,t,{autoResize:e=!0,debounce:s=250}={}){n(this,"wrapper");n(this,"content");n(this,"width",0);n(this,"height",0);n(this,"scrollHeight",0);n(this,"scrollWidth",0);n(this,"debouncedResize");n(this,"wrapperResizeObserver");n(this,"contentResizeObserver");n(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});n(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});n(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=t,e&&(this.debouncedResize=Kt(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,t;(r=this.wrapperResizeObserver)==null||r.disconnect(),(t=this.contentResizeObserver)==null||t.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},vt=class{constructor(){n(this,"events",{})}emit(r,...t){var s;const e=this.events[r]||[];for(let o=0,i=e.length;o<i;o++)(s=e[o])==null||s.call(e,...t)}on(r,t){return this.events[r]?this.events[r].push(t):this.events[r]=[t],()=>{var e;this.events[r]=(e=this.events[r])==null?void 0:e.filter(s=>t!==s)}}off(r,t){var e;this.events[r]=(e=this.events[r])==null?void 0:e.filter(s=>t!==s)}destroy(){this.events={}}};const Zt=100/6,C={passive:!1};function lt(r,t){return r===1?Zt:r===2?t:1}var te=class{constructor(r,t={wheelMultiplier:1,touchMultiplier:1}){n(this,"element");n(this,"options");n(this,"touchStart",{x:0,y:0});n(this,"lastDelta",{x:0,y:0});n(this,"window",{width:0,height:0});n(this,"emitter",new vt);n(this,"onTouchStart",r=>{const{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});n(this,"onTouchMove",r=>{const{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r,s=-(t-this.touchStart.x)*this.options.touchMultiplier,o=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:s,y:o},this.emitter.emit("scroll",{deltaX:s,deltaY:o,event:r})});n(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});n(this,"onWheel",r=>{let{deltaX:t,deltaY:e,deltaMode:s}=r;const o=lt(s,this.window.width),i=lt(s,this.window.height);t*=o,e*=i,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:r})});n(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,C),this.element.addEventListener("touchstart",this.onTouchStart,C),this.element.addEventListener("touchmove",this.onTouchMove,C),this.element.addEventListener("touchend",this.onTouchEnd,C)}on(r,t){return this.emitter.on(r,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,C),this.element.removeEventListener("touchstart",this.onTouchStart,C),this.element.removeEventListener("touchmove",this.onTouchMove,C),this.element.removeEventListener("touchend",this.onTouchEnd,C)}};const ct=r=>Math.min(1,1.001-2**(-10*r)),U=new WeakMap;var ee=class mt{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:s=t,smoothWheel:o=!0,syncTouch:i=!1,syncTouchLerp:c=.075,touchInertiaExponent:l=1.7,duration:f,easing:a,lerp:v=.1,infinite:p=!1,orientation:m="vertical",gestureOrientation:h=m==="horizontal"?"both":"vertical",touchMultiplier:b=1,wheelMultiplier:u=1,autoResize:y=!0,prevent:g,virtualScroll:_,overscroll:w=!0,autoRaf:d=!1,anchors:S=!1,autoToggle:E=!1,allowNestedScroll:k=!1,__experimental__naiveDimensions:q=!1,naiveDimensions:z=q,stopInertiaOnNavigate:T=!1,respectReducedMotion:I=!0}={}){n(this,"_isScrolling",!1);n(this,"_isStopped",!1);n(this,"_isLocked",!1);n(this,"_isManuallyLocked",!1);n(this,"_preventNextNativeScrollEvent",!1);n(this,"_resetVelocityTimeout",null);n(this,"_rafId",null);n(this,"_isDraggingSelection",!1);n(this,"nestedInstances",new Set);n(this,"_nestedSweepFrame",0);n(this,"_adopter",null);n(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));n(this,"isTouching");n(this,"isIos");n(this,"time",0);n(this,"userData",{});n(this,"lastVelocity",0);n(this,"velocity",0);n(this,"direction",0);n(this,"options");n(this,"targetScroll");n(this,"animatedScroll");n(this,"animate",new Qt);n(this,"emitter",new vt);n(this,"dimensions");n(this,"virtualScroll");n(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});n(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});n(this,"onTransitionEnd",t=>{var e;(e=t.propertyName)!=null&&e.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});n(this,"onClick",t=>{const e=t.composedPath().filter(o=>o instanceof HTMLAnchorElement&&o.href).map(o=>new URL(o.href)),s=new URL(window.location.href);if(this.options.anchors){const o=e.find(i=>s.host===i.host&&s.pathname===i.pathname&&i.hash);if(o){const i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,c=decodeURIComponent(o.hash);this.scrollTo(c,i);return}}if(this.options.stopInertiaOnNavigate&&e.some(o=>s.host===o.host&&s.pathname!==o.pathname)){this.internalReset();return}});n(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});n(this,"onVirtualScroll",t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;const{deltaX:e,deltaY:s,event:o}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:s,event:o}),o.ctrlKey||o.lenisStopPropagation)return;const i=o.type.includes("touch"),c=o.type.includes("wheel");if(i&&this.isIos&&(o.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(o)),this._isDraggingSelection)){o.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=o.type==="touchstart"||o.type==="touchmove";const l=e===0&&s===0;if(this.options.syncTouch&&i&&o.type==="touchstart"&&l&&!this.isStopped&&!this.isLocked){this.internalReset();return}const f=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&e===0,a=this.options.allowNestedScroll==="smooth";if(l||f&&!a)return;const v=Math.abs(e)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&v!==(this.isHorizontal?"horizontal":"vertical"))return;let p=o.composedPath();p=p.slice(0,p.indexOf(this.rootElement));const m=this.options.prevent,h=d=>{var S,E,k,q,z;return typeof m=="function"&&(m==null?void 0:m(d))||((S=d.hasAttribute)==null?void 0:S.call(d,"data-lenis-prevent"))||v==="vertical"&&((E=d.hasAttribute)==null?void 0:E.call(d,"data-lenis-prevent-vertical"))||v==="horizontal"&&((k=d.hasAttribute)==null?void 0:k.call(d,"data-lenis-prevent-horizontal"))||i&&((q=d.hasAttribute)==null?void 0:q.call(d,"data-lenis-prevent-touch"))||c&&((z=d.hasAttribute)==null?void 0:z.call(d,"data-lenis-prevent-wheel"))},b=p.find(d=>d instanceof HTMLElement&&(h(d)||this.options.allowNestedScroll&&this.hasNestedScroll(d,{deltaX:e,deltaY:s})));if(b){a&&(c&&this.options.smoothWheel||i&&this.options.syncTouch)&&!p.slice(p.indexOf(b)).some(d=>d instanceof HTMLElement&&h(d))&&this.isNestedAdoptable(b)&&this.adoptNestedScroller(b,t);return}if(f)return;const u=this.options.syncTouch&&i||this.options.smoothWheel&&c,y=!u&&o.type==="touchmove"&&!o.cancelable;if(this.isStopped||this.isLocked&&!y){o.cancelable&&o.preventDefault();return}if(!u){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),o.lenisStopPropagation=!0;return}let g=s;this.options.gestureOrientation==="both"?g=Math.abs(s)>Math.abs(e)?s:e:this.options.gestureOrientation==="horizontal"&&(g=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:s)>0||this.animatedScroll===this.limit&&(this._adopter?g:s)<0))&&(o.lenisStopPropagation=!0),o.cancelable&&o.preventDefault();const _=i&&this.options.syncTouch,w=i&&o.type==="touchend";w&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,..._?{lerp:w?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});n(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});n(this,"raf",t=>{const e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(const s of this.nestedInstances)s.time=e,s.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=at,window.lenis||(window.lenis={}),window.lenis.version=at,m==="horizontal"&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof f=="number"&&typeof a!="function"?a=ct:typeof a=="function"&&typeof f!="number"&&(f=1),this.options={wrapper:t,content:e,eventsTarget:s,smoothWheel:o,syncTouch:i,syncTouchLerp:c,touchInertiaExponent:l,duration:f,easing:a,lerp:v,infinite:p,gestureOrientation:h,orientation:m,touchMultiplier:b,wheelMultiplier:u,autoResize:y,prevent:g,virtualScroll:_,overscroll:w,autoRaf:d,anchors:S,autoToggle:E,allowNestedScroll:k,naiveDimensions:z,stopInertiaOnNavigate:T,respectReducedMotion:I},this.dimensions=new Jt(t,e,{autoResize:y}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new te(s,{touchMultiplier:b,wheelMultiplier:u}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),U.set(this.rootElement,this)}static get(t){return U.get(t)}destroy(){for(const t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),U.get(this.rootElement)===this&&U.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){const t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){const e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;const s=t.targetTouches[0]??t.changedTouches[0];if(!s)return!1;const o=e.getRangeAt(0).getClientRects();if(o.length===0)return!1;const i=o[0],c=o[o.length-1],l=40,f=Math.hypot(s.clientX-i.left,s.clientY-i.top)<=l,a=Math.hypot(s.clientX-c.right,s.clientY-c.bottom)<=l;return f||a}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:s=!1,lock:o=!1,programmatic:i=!0,lerp:c=i?this.options.lerp:void 0,duration:l=i?this.options.duration:void 0,easing:f=i?this.options.easing:void 0,onStart:a,onComplete:v,force:p=!1,userData:m}={}){if(this.prefersReducedMotion&&(i?s=!0:(c=1,l=void 0,f=void 0)),(this.isStopped||this._isLocked)&&!p)return;let h=t,b=e;if(typeof h=="string"&&["top","left","start","#"].includes(h))h=0;else if(typeof h=="string"&&["bottom","right","end"].includes(h))h=this.limit;else{let u=null;if(typeof h=="string"?(u=h.startsWith("#")?document.getElementById(h.slice(1)):document.querySelector(h),u||(h==="#top"?h=0:console.warn("Lenis: Target not found",h))):h instanceof Element&&(u=h),u){if(this.options.wrapper!==window){const S=this.rootElement.getBoundingClientRect();b-=this.isHorizontal?S.left:S.top}const y=u.getBoundingClientRect(),g=getComputedStyle(u),_=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),w=getComputedStyle(this.rootElement),d=this.isHorizontal?Number.parseFloat(w.scrollPaddingLeft):Number.parseFloat(w.scrollPaddingTop);h=(this.isHorizontal?y.left:y.top)+this.animatedScroll-(Number.isNaN(_)?0:_)-(Number.isNaN(d)?0:d)}}if(typeof h=="number"){if(h+=b,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;const u=h-this.animatedScroll;u>this.limit/2?h-=this.limit:u<-this.limit/2&&(h+=this.limit)}}else h=pt(0,h,this.limit);if(h===this.targetScroll){a==null||a(this),v==null||v(this);return}if(this.userData=m??{},s){this.animatedScroll=this.targetScroll=h,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),v==null||v(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}i||(this.targetScroll=h),typeof l=="number"&&typeof f!="function"?f=ct:typeof f=="function"&&typeof l!="number"&&(l=1),this.animate.fromTo(this.animatedScroll,h,{duration:l,easing:f,lerp:c,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",a==null||a(this)},onUpdate:(u,y)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=u-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=u,this.setScroll(this.scroll),i&&(this.targetScroll=u),y||this.emit(),y&&(this.internalReset(),this.emit(),v==null||v(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(U.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){var a;const s=getComputedStyle(t),o=["auto","overlay","scroll"].includes(s.overflowX)&&t.scrollWidth>t.clientWidth,i=["auto","overlay","scroll"].includes(s.overflowY)&&t.scrollHeight>t.clientHeight,c=o&&!i?"horizontal":"vertical",l=(a=window.lenis)==null?void 0:a.horizontal,f=new mt({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:c,gestureOrientation:c,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});f._adopter=this,window.lenis&&(window.lenis.horizontal=l),this.nestedInstances.add(f),e.event.type.includes("touch")&&(f.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,f.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,f.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,f.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),f.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:s}){const o=Date.now();t._lenis||(t._lenis={});const i=t._lenis;let c,l,f,a,v,p,m,h,b,u;if(o-(i.time??0)>2e3){i.time=Date.now();const k=window.getComputedStyle(t);if(i.computedStyle=k,c=["auto","overlay","scroll"].includes(k.overflowX),l=["auto","overlay","scroll"].includes(k.overflowY),v=["auto"].includes(k.overscrollBehaviorX),p=["auto"].includes(k.overscrollBehaviorY),i.hasOverflowX=c,i.hasOverflowY=l,!(c||l))return!1;m=t.scrollWidth,h=t.scrollHeight,b=t.clientWidth,u=t.clientHeight,f=m>b,a=h>u,i.isScrollableX=f,i.isScrollableY=a,i.scrollWidth=m,i.scrollHeight=h,i.clientWidth=b,i.clientHeight=u,i.hasOverscrollBehaviorX=v,i.hasOverscrollBehaviorY=p}else f=i.isScrollableX,a=i.isScrollableY,c=i.hasOverflowX,l=i.hasOverflowY,m=i.scrollWidth,h=i.scrollHeight,b=i.clientWidth,u=i.clientHeight,v=i.hasOverscrollBehaviorX,p=i.hasOverscrollBehaviorY;if(!(c&&f||l&&a))return!1;const y=Math.abs(e)>=Math.abs(s)?"horizontal":"vertical";let g,_,w,d,S,E;if(y==="horizontal")g=Math.round(t.scrollLeft),_=m-b,w=e,d=c,S=f,E=v;else if(y==="vertical")g=Math.round(t.scrollTop),_=h-u,w=s,d=l,S=a,E=p;else return!1;return!E&&(g>=_||g<=0)?!0:(w>0?g<_:g>0)&&d&&S}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Gt(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(const t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};const ie=r=>r;function se(r,{delay:t=0,duration:e=400,easing:s=ie}={}){const o=+getComputedStyle(r).opacity;return{delay:t,duration:e,easing:s,css:i=>`opacity: ${i*o}`}}var re=V('<div class="mobile-menu-overlay svelte-rfuq4y"><div class="mobile-menu-header svelte-rfuq4y"><button class="hamburger close svelte-rfuq4y" type="button" aria-label="Close menu"><span class="svelte-rfuq4y"></span> <span class="svelte-rfuq4y"></span></button></div> <div class="mobile-menu-links svelte-rfuq4y"><a href="/about" class="mobile-link svelte-rfuq4y">About</a> <a href="/projects" class="mobile-link svelte-rfuq4y">Projects</a> <a href="/contact" class="mobile-link svelte-rfuq4y">Contact</a> <button class="mode-toggle-mobile svelte-rfuq4y" type="button" aria-label="Toggle dark mode"><svg class="icon-sun svelte-rfuq4y" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5" class="svelte-rfuq4y"></circle><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" class="svelte-rfuq4y"></path></svg> <svg class="icon-moon svelte-rfuq4y" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" class="svelte-rfuq4y"></path></svg></button></div></div>'),oe=V('<div class="desktop-navbar-wrapper svelte-rfuq4y"><nav id="navbar"><a href="/" class="menu-logo svelte-rfuq4y" aria-label="Home"><div class="menu-avatar svelte-rfuq4y"><span class="svelte-rfuq4y">M</span> <div class="menu-avatar-shine svelte-rfuq4y" aria-hidden="true"></div></div></a> <div class="menu__inner svelte-rfuq4y" id="primary-menu"><a href="/about" class="nav-link svelte-rfuq4y"><span class="svelte-rfuq4y">About</span></a> <a href="/projects" class="nav-link svelte-rfuq4y"><span class="svelte-rfuq4y">Projects</span></a> <a href="/contact" class="nav-link svelte-rfuq4y"><span class="svelte-rfuq4y">Contact</span></a> <button class="mode-toggle svelte-rfuq4y" type="button" aria-label="Toggle dark mode"><svg class="icon-sun svelte-rfuq4y" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4" class="svelte-rfuq4y"></circle><path d="M12 2v2m0 16v2m-10-10h2m16 0h2m-2.93-7.07l-1.41 1.41M5.64 17.66l-1.41 1.41M17.66 5.64l1.41-1.41M6.34 17.66l-1.41 1.41" class="svelte-rfuq4y"></path></svg> <svg class="icon-moon svelte-rfuq4y" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" class="svelte-rfuq4y"></path></svg></button></div></nav></div> <nav aria-label="Primary navigation"><div class="mobile-navbar-inner svelte-rfuq4y"><a href="/" class="menu-logo svelte-rfuq4y"><div class="menu-avatar svelte-rfuq4y"><span class="svelte-rfuq4y">M</span> <div class="menu-avatar-shine svelte-rfuq4y" aria-hidden="true"></div></div></a> <button type="button" aria-label="Toggle menu"><span class="svelte-rfuq4y"></span> <span class="svelte-rfuq4y"></span> <span class="svelte-rfuq4y"></span></button></div></nav> <!>',1);const ne={hash:"svelte-rfuq4y",code:`
	/* Desktop navbar: Aceternity-style */.desktop-navbar-wrapper.svelte-rfuq4y {position:fixed;inset:0 0 auto 0;z-index:50;width:100%;display:none;transition:translate 0.55s cubic-bezier(0.16, 1, 0.3, 1),
			opacity 0.35s ease;}
	@media (min-width: 768px) {.desktop-navbar-wrapper.svelte-rfuq4y {display:block;}
	}

	/* Header clears upward while the page transition covers the screen. */html.is-page-transitioning .desktop-navbar-wrapper.svelte-rfuq4y,
	html.is-page-transitioning .mobile-navbar.svelte-rfuq4y {translate:0 -15vh;opacity:0;pointer-events:none;}#navbar.svelte-rfuq4y {display:flex;align-items:center;justify-content:space-between;gap:2px;padding:0.5rem 1.5rem;margin:0 auto;width:100%;max-width:100%;background:transparent;box-shadow:none;border-radius:0;border:1px solid transparent;backdrop-filter:none;-webkit-backdrop-filter:none;transform:none;transition:box-shadow 0.6s cubic-bezier(0.22, 1, 0.36, 1),
			border-radius 0.6s cubic-bezier(0.22, 1, 0.36, 1),
			width 0.6s cubic-bezier(0.22, 1, 0.36, 1),
			max-width 0.6s cubic-bezier(0.22, 1, 0.36, 1),
			transform 0.6s cubic-bezier(0.22, 1, 0.36, 1),
			background-color 0.6s cubic-bezier(0.22, 1, 0.36, 1),
			backdrop-filter 0.6s cubic-bezier(0.22, 1, 0.36, 1),
			border-color 0.6s cubic-bezier(0.22, 1, 0.36, 1);}#navbar.scrolled.svelte-rfuq4y {box-shadow:0 8px 30px var(--shadow);border-radius:4rem;width:85%;max-width:56rem;transform:translateY(10px);background:var(--nav-bg-scrolled);backdrop-filter:blur(16px) saturate(1.8);-webkit-backdrop-filter:blur(16px) saturate(1.8);border-color:var(--nav-border);}

	/* Mobile navbar: simple solid */.mobile-navbar.svelte-rfuq4y {position:fixed;top:0;left:0;z-index:50;width:100%;background:transparent;backdrop-filter:none;-webkit-backdrop-filter:none;border-bottom:1px solid transparent;transition:background-color 0.4s ease,
			backdrop-filter 0.4s ease,
			border-color 0.4s ease,
			translate 0.55s cubic-bezier(0.16, 1, 0.3, 1),
			opacity 0.35s ease;}
	@media (min-width: 768px) {.mobile-navbar.svelte-rfuq4y {display:none;}
	}.mobile-navbar.scrolled.svelte-rfuq4y {background:var(--nav-bg-scrolled);backdrop-filter:blur(16px) saturate(1.8);-webkit-backdrop-filter:blur(16px) saturate(1.8);border-bottom:1px solid var(--border);}.mobile-navbar-inner.svelte-rfuq4y {display:flex;align-items:center;justify-content:space-between;padding:0.75rem 1rem;}.hamburger.svelte-rfuq4y {display:flex;flex-direction:column;justify-content:center;align-items:center;width:40px;height:40px;border-radius:6px;background:transparent;border:none;color:var(--text);cursor:pointer;transition:background 0.2s;position:relative;padding:0;}.hamburger.svelte-rfuq4y:hover {background:var(--hover-bg);}.hamburger.svelte-rfuq4y span {display:block;width:22px;height:2px;background:var(--text);border-radius:2px;transition:all 0.3s cubic-bezier(0.4, 0, 0.2, 1);position:absolute;left:50%;transform:translateX(-50%);}.hamburger.svelte-rfuq4y span:nth-child(1) {top:13px;}.hamburger.svelte-rfuq4y span:nth-child(2) {top:19px;}.hamburger.svelte-rfuq4y span:nth-child(3) {top:25px;}.hamburger.open.svelte-rfuq4y span:nth-child(1) {top:19px;transform:translateX(-50%) rotate(45deg);}.hamburger.open.svelte-rfuq4y span:nth-child(2) {opacity:0;transform:translateX(-50%) scaleX(0);}.hamburger.open.svelte-rfuq4y span:nth-child(3) {top:19px;transform:translateX(-50%) rotate(-45deg);}

	/* Mobile menu fullscreen overlay (Aceternity-style) */.mobile-menu-overlay.svelte-rfuq4y {position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;background:var(--bg);
		animation: svelte-rfuq4y-overlayFadeIn 0.3s ease-out;}.mobile-menu-header.svelte-rfuq4y {display:flex;justify-content:flex-end;padding:0.75rem 1.5rem;}.mobile-menu-header.svelte-rfuq4y .hamburger.close:where(.svelte-rfuq4y) {width:40px;height:40px;position:relative;}.mobile-menu-header.svelte-rfuq4y .hamburger.close:where(.svelte-rfuq4y) span:nth-child(1) {top:50%;transform:translateY(-50%) rotate(45deg);}.mobile-menu-header.svelte-rfuq4y .hamburger.close:where(.svelte-rfuq4y) span:nth-child(2) {top:50%;transform:translateY(-50%) rotate(-45deg);}.mobile-menu-links.svelte-rfuq4y {display:flex;flex-direction:column;flex:1;justify-content:center;align-items:center;padding:2rem;gap:0.5rem;}.mobile-link.svelte-rfuq4y {display:block;padding:1.25rem 0;color:var(--text);text-decoration:none;font-size:1.5rem;font-weight:500;transition:opacity 0.2s;
		animation: svelte-rfuq4y-linkFadeIn 0.4s ease-out both;text-align:center;}.mobile-link.svelte-rfuq4y:nth-child(1) {animation-delay:0.05s;}.mobile-link.svelte-rfuq4y:nth-child(2) {animation-delay:0.1s;}.mobile-link.svelte-rfuq4y:nth-child(3) {animation-delay:0.15s;}.mobile-link.svelte-rfuq4y:nth-child(4) {animation-delay:0.2s;}.mobile-link.svelte-rfuq4y:hover {opacity:0.6;}
	@keyframes svelte-rfuq4y-overlayFadeIn {
		from { opacity: 0; }
		to { opacity: 1; }
	}
	@keyframes svelte-rfuq4y-linkFadeIn {
		from {
			opacity: 0;
			transform: translateY(10px);
			filter: blur(6px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
			filter: blur(0);
		}
	}

	/* Logo & avatar */.menu-logo.svelte-rfuq4y {text-decoration:none;}.menu-avatar.svelte-rfuq4y {position:relative;width:40px;height:40px;border-radius:50%;overflow:hidden;background:linear-gradient(135deg, var(--blue-700), var(--blue-400));display:flex;align-items:center;justify-content:center;color:white;font-weight:600;}.menu-avatar-shine.svelte-rfuq4y {position:absolute;inset:0;background:linear-gradient(
			90deg,
			transparent,
			rgba(255, 255, 255, 0.5),
			transparent
		);width:50%;pointer-events:none;opacity:0;transform:translateX(-50px) rotate(15deg);
		animation: svelte-rfuq4y-avatar-shine 4s ease-in-out infinite;}

	@keyframes svelte-rfuq4y-avatar-shine {
		0%, 100% {
			opacity: 0;
			transform: translateX(-50px) rotate(15deg);
		}
		15%, 35% {
			opacity: 1;
		}
		45% {
			opacity: 0;
			transform: translateX(50px) rotate(15deg);
		}
		45.1%, 99.9% {
			opacity: 0;
			transform: translateX(-50px) rotate(15deg);
		}
	}

	/* Nav links */.menu__inner.svelte-rfuq4y {display:flex;align-items:center;gap:4px;margin-left:auto;}.nav-link.svelte-rfuq4y {position:relative;padding:0.5rem 1rem;border-radius:9999px;text-decoration:none;color:var(--text);font-size:0.875rem;font-weight:500;transition:color 0.3s,
			background-color 0.3s;}.nav-link.svelte-rfuq4y span:where(.svelte-rfuq4y) {position:relative;z-index:2;}.nav-link.svelte-rfuq4y::before {content:'';position:absolute;inset:4px;border-radius:9999px;background:rgba(0, 0, 0, 0.1);transform:scaleX(0);transform-origin:left;transition:transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);z-index:1;}html.dark .nav-link.svelte-rfuq4y::before {background:rgba(255, 255, 255, 0.1);}.nav-link.svelte-rfuq4y:hover::before {transform:scaleX(1);}.nav-link.svelte-rfuq4y:hover {color:var(--text);}

	/* Theme toggle */.mode-toggle.svelte-rfuq4y {display:flex;align-items:center;justify-content:center;padding:0.5rem;border-radius:8px;border:none;background:transparent;color:var(--text-muted);cursor:pointer;transition:background-color 0.2s, color 0.2s;}.mode-toggle.svelte-rfuq4y:hover {background:var(--hover-bg);color:var(--text);}.icon-moon.svelte-rfuq4y {display:none;}html.dark .icon-sun.svelte-rfuq4y {display:none;}html.dark .icon-moon.svelte-rfuq4y {display:block;}.mode-toggle-mobile.svelte-rfuq4y {display:flex;align-items:center;justify-content:center;width:48px;height:48px;margin-top:1rem;background:transparent;border:none;color:var(--text-muted);cursor:pointer;transition:opacity 0.2s;
		animation: svelte-rfuq4y-linkFadeIn 0.4s ease-out both;animation-delay:0.25s;}.mode-toggle-mobile.svelte-rfuq4y:hover {opacity:0.6;}.mode-toggle-mobile.svelte-rfuq4y svg:where(.svelte-rfuq4y) {width:24px;height:24px;}`};function ae(r,t){G(t,!0),st(r,ne);let e=rt(!1),s=rt(!1);function o(){X(s,!1)}tt(()=>{const _=()=>{X(e,window.scrollY>20)},w=()=>{window.innerWidth>768&&X(s,!1)};return _(),window.addEventListener("scroll",_,{passive:!0}),window.addEventListener("resize",w),()=>{window.removeEventListener("scroll",_),window.removeEventListener("resize",w)}});var i=oe(),c=it(i),l=O(c);let f;var a=N(O(l),2),v=N(O(a),6);H(a),H(l),H(c);var p=N(c,2);let m;var h=O(p),b=N(O(h),2);let u;H(h),H(p);var y=N(p,2);{var g=_=>{var w=re(),d=O(w),S=O(d);H(d);var E=N(d,2),k=O(E),q=N(k,2),z=N(q,2),T=N(z,2);H(E),H(w),F("click",S,()=>X(s,!1)),F("click",k,o),F("click",q,o),F("click",z,o),F("click",T,function(...I){P==null||P.apply(this,I)}),Yt(3,w,()=>se,()=>({duration:250})),W(_,w)};ft(y,_=>{B(s)&&_(g)})}Rt(()=>{f=Z(l,1,"svelte-rfuq4y",null,f,{scrolled:B(e)}),m=Z(p,1,"mobile-navbar svelte-rfuq4y",null,m,{scrolled:B(e)}),u=Z(b,1,"hamburger svelte-rfuq4y",null,u,{open:B(s)})}),F("click",v,function(..._){P==null||P.apply(this,_)}),F("click",b,()=>X(s,!B(s))),W(r,i),$()}Lt(["click"]);var le=V('<canvas id="shader-bg" class="svelte-6ms6f"></canvas>');const ce={hash:"svelte-6ms6f",code:"canvas.svelte-6ms6f {position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:0;pointer-events:none;display:block;transition:opacity 0.4s ease;}html.dark canvas.svelte-6ms6f {opacity:0.65;}"};function he(r,t){G(t,!0),st(r,ce);let e;const s={colors:[[.918,.961,.984],[.769,.886,.961],[.294,.722,.98],[.173,.369,.678]],darkColors:[[.059,.09,.165],[.098,.153,.259],[.125,.224,.384],[.149,.298,.525]],colorCount:4,scale:.62,intensity:.06,paramA:.24,warp:.48,detail:1.088,contrast:1,brightness:0,saturation:1,hue:0,vignette:.34,blur:0,grain:.021,seed:1170,rotate:4.0143,offsetX:-.05,offsetY:.14,drift:.204,cursorEffect:3,cursorStrength:.46,cursorRadius:.297,oklab:0,timeScale:-.195};ut(()=>{if(!e)return;const i=e.getContext("webgl",{antialias:!1});if(!i)return;const c=`attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`,l=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec3 u_colors[8];
uniform vec4 u_scene;
uniform vec4 u_shape;
uniform vec4 u_surface;
uniform vec4 u_finish;
uniform vec4 u_transform;
uniform vec4 u_space;
uniform vec4 u_cursor;

#define u_resolution u_scene.xy
#define u_time u_scene.z
#define u_colorCount u_scene.w
#define u_scale u_shape.x
#define u_intensity u_shape.y
#define u_paramA u_shape.z
#define u_warp u_shape.w
#define u_detail u_surface.x
#define u_contrast u_surface.y
#define u_brightness u_surface.z
#define u_saturation u_surface.w
#define u_hue u_finish.x
#define u_vignette u_finish.y
#define u_blur u_finish.z
#define u_grain u_finish.w
#ifdef GL_FRAGMENT_PRECISION_HIGH
#define u_seed u_transform.x
#else
#define u_seed mod(u_transform.x, 31.0)
#endif
#define u_rotate u_transform.y
#define u_drift u_transform.z
#define u_oklab u_transform.w
#define u_offset u_space.xy
#define u_mouse u_space.zw
#define u_cursorPresence u_cursor.x
#define u_cursorEffect u_cursor.y
#define u_cursorStrength u_cursor.z
#define u_cursorRadius u_cursor.w

float hash21(vec2 p) {
#ifndef GL_FRAGMENT_PRECISION_HIGH
  p = mod(p, 31.0);
#endif
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float grainHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.0, 9.2);
    a *= 0.5;
  }
  return v;
}

vec3 palette(float x) {
  float n = max(u_colorCount - 1.0, 1.0);
  float f = clamp(x, 0.0, 1.0) * n;
  vec3 col = u_colors[0];
  for (int i = 0; i < 7; i++) {
    if (float(i) < n)
      col = mix(col, u_colors[i + 1], smoothstep(0.0, 1.0, clamp(f - float(i), 0.0, 1.0)));
  }
  return col;
}

vec3 shade(vec2 uv, vec2 p, float t) {
  float warp = fbm(p * 1.5 + t * 0.15 + u_seed) * u_intensity * 2.0;
  float freq = 3.0 + u_paramA * 20.0;
  float s = 0.5 + 0.5 * sin((p.x * 0.8 + p.y * 0.4 + warp) * freq + t * 0.5);
  return palette(s);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);

  if (u_cursorPresence > 0.001) {
    vec2 cursor = (0.5 * u_mouse * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
    vec2 cursorDelta = p - cursor;
    if (u_cursorEffect < 0.5) {
      p += cursor * u_cursorPresence * u_cursorStrength * 0.55;
    } else {
      float cursorDistance = length(cursorDelta);
      vec2 cursorDirection = cursorDelta / max(cursorDistance, 0.0001);
      float cursorMask = u_cursorPresence * (1.0 - smoothstep(0.0, u_cursorRadius, cursorDistance));
      if (u_cursorEffect < 1.5) {
        p -= cursorDirection * cursorMask * u_cursorStrength * 0.24;
      } else if (u_cursorEffect < 2.5) {
        float cursorAngle = cursorMask * u_cursorStrength * 2.2;
        float cc = cos(cursorAngle), cs = sin(cursorAngle);
        p = cursor + mat2(cc, -cs, cs, cc) * cursorDelta;
      } else if (u_cursorEffect < 3.5) {
        float ripple = sin(cursorDistance / max(u_cursorRadius, 0.001) * 18.0 - u_time * 5.0);
        p -= cursorDirection * ripple * cursorMask * u_cursorStrength * 0.07;
      }
    }
  }

  uv = p * min(u_resolution.x, u_resolution.y) / u_resolution.xy + 0.5;
  p *= u_scale;
  if (abs(u_rotate) > 0.0001) {
    float cr = cos(u_rotate), sr = sin(u_rotate);
    p = mat2(cr, -sr, sr, cr) * p;
  }
  p += u_offset;
  if (u_drift > 0.0001)
    p += u_drift * vec2(sin(u_time * 0.31), cos(u_time * 0.23));
  if (u_warp > 0.0) {
    p += u_warp * (vec2(fbm(p * u_detail + u_seed), fbm(p * u_detail + vec2(5.2, 1.3))) - 0.5);
  }
  vec3 col = shade(uv, p, u_time);
  if (abs(u_contrast - 1.0) > 0.0001)
    col = (col - 0.5) * u_contrast + 0.5;
  if (abs(u_saturation - 1.0) > 0.0001) {
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(vec3(luma), col, u_saturation);
  }
  if (abs(u_hue) > 0.0001) {
    const mat3 toYIQ = mat3(0.299, 0.596, 0.211, 0.587, -0.274, -0.523, 0.114, -0.322, 0.312);
    const mat3 toRGB = mat3(1.0, 1.0, 1.0, 0.956, -0.272, -1.106, 0.621, -0.647, 1.703);
    vec3 yiq = toYIQ * col;
    float ca = cos(u_hue), sa = sin(u_hue);
    yiq = vec3(yiq.x, yiq.y * ca - yiq.z * sa, yiq.y * sa + yiq.z * ca);
    col = toRGB * yiq;
  }
  if (abs(u_brightness) > 0.0001) col += u_brightness;
  if (u_vignette > 0.0001) {
    float vignetteDist = length(uv - 0.5) * 1.41421356;
    col *= 1.0 - u_vignette * smoothstep(0.35, 1.0, vignetteDist);
  }
  if (u_grain > 0.0001)
    col += (grainHash(gl_FragCoord.xy + vec2(u_seed * 17.0, u_seed * 31.0)) - 0.5) * u_grain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,f=(L,R)=>{const x=i.createShader(L);return i.shaderSource(x,R),i.compileShader(x),x},a=i.createProgram();i.attachShader(a,f(i.VERTEX_SHADER,c)),i.attachShader(a,f(i.FRAGMENT_SHADER,l)),i.linkProgram(a),i.useProgram(a);const v=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,v),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),i.STATIC_DRAW);const p=i.getAttribLocation(a,"a_position");i.enableVertexAttribArray(p),i.vertexAttribPointer(p,2,i.FLOAT,!1,0,0);const m={colors:i.getUniformLocation(a,"u_colors"),scene:i.getUniformLocation(a,"u_scene"),shape:i.getUniformLocation(a,"u_shape"),surface:i.getUniformLocation(a,"u_surface"),finish:i.getUniformLocation(a,"u_finish"),transform:i.getUniformLocation(a,"u_transform"),space:i.getUniformLocation(a,"u_space"),cursor:i.getUniformLocation(a,"u_cursor")};let h=A.isDark;function b(L){const R=L?s.darkColors:s.colors,x=new Float32Array(24);for(let M=0;M<4;M++)x.set(R[M],M*3);for(let M=R.length;M<8;M++)x.set(R[R.length-1],M*3);i.uniform3fv(m.colors,x)}b(A.isDark),i.uniform4f(m.shape,s.scale,s.intensity,s.paramA,s.warp),i.uniform4f(m.surface,s.detail,s.contrast,s.brightness,s.saturation),i.uniform4f(m.finish,s.hue,s.vignette,s.blur,s.grain),i.uniform4f(m.transform,s.seed,s.rotate,s.drift,s.oklab);let u=0,y=0,g=0,_=0,w=0,d=0,S=e.getBoundingClientRect();const E=performance.now(),k=window.matchMedia("(pointer: coarse)").matches;let q=performance.now();const z=()=>{S=e.getBoundingClientRect();const L=Math.min(window.devicePixelRatio||1,2),R=Math.max(1,Math.round(S.width*L)),x=Math.max(1,Math.round(S.height*L)),M=Math.min(1,Math.sqrt(2e6/Math.max(1,R*x))),Q=Math.max(1,Math.round(R*M)),K=Math.max(1,Math.round(x*M));(e.width!==Q||e.height!==K)&&(e.width=Q,e.height=K,i.viewport(0,0,Q,K))};window.addEventListener("resize",z),z();let T=0;{const L=x=>{if(S=e.getBoundingClientRect(),!(x.clientX>=S.left&&x.clientX<=S.right)){w=0;return}g=(x.clientX-S.left)/S.width*2-1,_=-((x.clientY-S.top)/S.height*2-1),w=1},R=()=>{w=0};window.addEventListener("pointermove",L,{passive:!0}),window.addEventListener("pointercancel",R)}const I=L=>{A.isDark!==h&&(h=A.isDark,b(A.isDark));const x=1-Math.exp(-12*.016);if(u+=(g-u)*x,y+=(_-y)*x,d+=(w-d)*x,k){const M=L-q;if(document.documentElement.dataset.scrolling==="1"){q=L,T=requestAnimationFrame(I);return}if(M<50){T=requestAnimationFrame(I);return}}q=L,i.uniform4f(m.scene,e.width,e.height,(L-E)/1e3*s.timeScale,s.colorCount),i.uniform4f(m.space,s.offsetX,s.offsetY,u,y),i.uniform4f(m.cursor,d,s.cursorEffect,s.cursorStrength,s.cursorRadius),i.drawArrays(i.TRIANGLES,0,3),T=requestAnimationFrame(I)};return T=requestAnimationFrame(I),()=>{cancelAnimationFrame(T),window.removeEventListener("resize",z)}});var o=le();Ht(o,i=>e=i,()=>e),W(r,o),$()}var ue=V('<div class="arrival svelte-1sgpos4" aria-hidden="true"><span class="arrival-glow svelte-1sgpos4" aria-hidden="true"></span> <span class="arrival-lines svelte-1sgpos4"><span class="arrival-line arrival-line--top svelte-1sgpos4">Every project</span> <span class="arrival-line arrival-line--bottom svelte-1sgpos4">starts with a hello.</span></span></div>');const fe={hash:"svelte-1sgpos4",code:`.arrival.svelte-1sgpos4 {position:fixed;inset:0;z-index:200;display:grid;place-items:center;overflow:hidden;pointer-events:all;background:radial-gradient(90% 70% at 50% 55%, rgba(75, 184, 250, 0.4), transparent 62%),
			linear-gradient(155deg, var(--blue-700) 0%, #0a1c3a 60%, #06101f 100%);will-change:clip-path, opacity;
		animation: svelte-1sgpos4-arrival-cycle 2.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.arrival-glow.svelte-1sgpos4 {position:absolute;left:50%;top:50%;width:130vw;height:130vw;transform:translate(-50%, -50%);border-radius:50%;background:radial-gradient(circle, rgba(75, 184, 250, 0.35) 0%, transparent 62%);filter:blur(40px);
		animation: svelte-1sgpos4-glow-in 2s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.arrival-lines.svelte-1sgpos4 {position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:0.04em;width:100%;padding:0 1.25rem;font-family:'Instrument Serif', Georgia, serif;font-weight:400;font-size:clamp(2.75rem, 8vw, 7rem);line-height:0.98;letter-spacing:-0.03em;color:#f5f9ff;text-align:center;}.arrival-line.svelte-1sgpos4 {display:block;will-change:transform, opacity;}.arrival-line--top.svelte-1sgpos4 {transform-origin:center bottom;
		animation: svelte-1sgpos4-rise-top 2.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.arrival-line--bottom.svelte-1sgpos4 {font-style:italic;padding-left:0.06em;transform-origin:center top;
		animation: svelte-1sgpos4-rise-bottom 2.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;}

	@keyframes svelte-1sgpos4-rise-top {
		0% {
			opacity: 0;
			transform: translateY(-52vh) scale(2.2);
		}
		42% {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
		64% {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
		100% {
			opacity: 0;
			transform: translateY(-8vh) scale(1.15);
		}
	}

	@keyframes svelte-1sgpos4-rise-bottom {
		0% {
			opacity: 0;
			transform: translateY(52vh) scale(2.2);
		}
		42% {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
		64% {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
		100% {
			opacity: 0;
			transform: translateY(8vh) scale(1.15);
		}
	}

	@keyframes svelte-1sgpos4-glow-in {
		0% {
			opacity: 0;
			transform: translate(-50%, -50%) scale(0.7);
		}
		45% {
			opacity: 1;
			transform: translate(-50%, -50%) scale(1);
		}
		100% {
			opacity: 0.4;
			transform: translate(-50%, -50%) scale(1.35);
		}
	}

	@keyframes svelte-1sgpos4-arrival-cycle {
		0% {
			opacity: 1;
			clip-path: circle(0% at 50% 62%);
		}
		24% {
			opacity: 1;
			clip-path: circle(142% at 50% 56%);
		}
		68% {
			opacity: 1;
			clip-path: circle(142% at 50% 56%);
		}
		100% {
			opacity: 0;
			clip-path: circle(168% at 50% 56%);
		}
	}

	@media (prefers-reduced-motion: reduce) {.arrival.svelte-1sgpos4 {display:none;}
	}`};function de(r,t){G(t,!0),st(r,fe);let e;ut(()=>{if(!J.active)return;const c=document.documentElement;c.classList.add("is-page-transitioning");const l=Ot();return l==null||l.lock(),clearTimeout(e),e=setTimeout(()=>{J.active=!1,c.classList.remove("is-page-transitioning"),l==null||l.unlock(),l==null||l.resize()},2100),()=>{clearTimeout(e),c.classList.remove("is-page-transitioning")}});var s=Nt(),o=it(s);{var i=c=>{var l=ue();W(c,l)};ft(o,c=>{J.active&&c(i)})}W(r,s),$()}var pe=V("<!> <!> <!> <!>",1);function qe(r,t){G(t,!0);let e,s=0,o;Dt(()=>{e==null||e.lock(),clearTimeout(o),o=setTimeout(()=>e==null?void 0:e.unlock(),1500)}),It(()=>{e==null||e.scrollTo(0,{immediate:!0}),requestAnimationFrame(()=>{e==null||e.resize(),e==null||e.scrollTo(0,{immediate:!0})}),clearTimeout(o),o=setTimeout(()=>e==null?void 0:e.unlock(),300)}),tt(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;e=new ee({duration:1.05,easing:m=>Math.min(1,1.001-Math.pow(2,-10*m)),wheelMultiplier:.9,anchors:!0}),ot(e);const v=m=>{e==null||e.raf(m),s=requestAnimationFrame(v)};s=requestAnimationFrame(v);const p=()=>e==null?void 0:e.resize();return window.addEventListener("resize",p),()=>{cancelAnimationFrame(s),clearTimeout(o),window.removeEventListener("resize",p),e==null||e.destroy(),e=void 0,ot(void 0)}}),tt(Ut);var i=pe(),c=it(i);he(c,{});var l=N(c,2);ae(l,{});var f=N(l,2);At(f,()=>t.children);var a=N(f,2);de(a,{}),W(r,i),$()}export{qe as component,Ee as universal};
