import"./Bzak7iHL.js";import{o as K}from"./DiROElqH.js";import{p as N,t as W,c as D,e as H,f as J,s as r,g as c,j as S,r as v,i as e,k as T,h as p,u as O}from"./BSJZimal.js";import{a as P,s as j}from"./DboZmjOu.js";import{a as Q}from"./4U9uqTGw.js";import{b as U}from"./BrB8K1ct.js";import{p as q}from"./DOCsFwfG.js";import{a as V,g as X}from"./usfarAs2.js";var Z=J('<section><div><span class="ring svelte-ya492e" aria-hidden="true"><svg viewBox="0 0 60 60" class="svelte-ya492e"><circle class="ring-track svelte-ya492e" cx="30" cy="30" r="26"></circle><circle class="ring-fill svelte-ya492e" cx="30" cy="30" r="26"></circle></svg> <svg class="arrow svelte-ya492e" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5" class="svelte-ya492e"></line><polyline points="5 12 12 5 19 12" class="svelte-ya492e"></polyline></svg></span> <span class="text svelte-ya492e"><span class="kicker svelte-ya492e"> </span> <span class="label svelte-ya492e"> </span></span></div></section>');const $={hash:"svelte-ya492e",code:`.scroll-back.svelte-ya492e {position:fixed;top:0;left:0;right:0;z-index:100;display:flex;justify-content:center;pointer-events:none;opacity:0;transform:translateY(-20px);height:0;overflow:visible;transition:opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);padding-top:2rem;}.scroll-back.active.svelte-ya492e {opacity:1;transform:translateY(0);height:auto;}.back-panel.svelte-ya492e {display:flex;align-items:center;gap:1.5rem;padding:0.9rem 1.6rem 0.9rem 0.9rem;border-radius:999px;background:var(--bg-card);border:1px solid var(--border-light);box-shadow:var(--shadow-aceternity);transition:border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
			box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1);pointer-events:auto;}.back-panel.armed.svelte-ya492e {border-color:var(--blue-500);}.text.svelte-ya492e {display:flex;flex-direction:column;align-items:flex-start;gap:0.2rem;}.kicker.svelte-ya492e {font-size:0.64rem;font-weight:600;text-transform:uppercase;letter-spacing:0.14em;color:var(--text-muted);}.label.svelte-ya492e {font-family:'Instrument Serif', Georgia, serif;font-size:clamp(1.35rem, 2.6vw, 1.65rem);font-style:italic;line-height:1.05;color:var(--text);}

	/* Ring progress */.ring.svelte-ya492e {position:relative;flex-shrink:0;width:46px;height:46px;display:grid;place-items:center;color:var(--bg-card);}.ring.svelte-ya492e svg:where(.svelte-ya492e) {width:100%;height:100%;}.ring-track.svelte-ya492e,
	.ring-fill.svelte-ya492e {fill:none;stroke-width:3;}.ring-track.svelte-ya492e {stroke:var(--border);}.ring-fill.svelte-ya492e {stroke:var(--blue-500);stroke-linecap:round;stroke-dasharray:163.363;stroke-dashoffset:calc(163.363 * (1 - var(--progress, 0)));transform:rotate(-90deg);transform-origin:center;}.arrow.svelte-ya492e {position:absolute;width:18px;height:18px;color:var(--blue-700);
		animation: svelte-ya492e-nudge 2s ease-in-out infinite;}.back-panel.armed.svelte-ya492e .arrow:where(.svelte-ya492e) {
		animation: none;}

	@keyframes svelte-ya492e-nudge {
		0%,
		100% {
			transform: translateY(2px);
		}
		50% {
			transform: translateY(-3px);
		}
	}

	@media (prefers-reduced-motion: reduce) {.scroll-back.svelte-ya492e,
		.back-panel.svelte-ya492e {transition:none;}.arrow.svelte-ya492e {
			animation: none;}
	}

	@media (max-width: 600px) {.scroll-back.svelte-ya492e {padding-top:1rem;}.back-panel.svelte-ya492e {gap:1.1rem;padding:0.8rem 1.35rem 0.8rem 0.8rem;}.ring.svelte-ya492e {width:40px;height:40px;}
	}`};function le(y,o){N(o,!0),P(y,$);let I=q(o,"kicker",3,"Back to"),d=q(o,"threshold",3,420),g=p(void 0),l=p(!1),t=p(0),s=p(!1),w=O(()=>Math.min(e(t)/d(),1));function R(){e(s)||(r(s,!0),r(t,d()),X(o.prevRoute))}function n(){r(l,window.scrollY<=4),e(l)||r(t,0)}function b(a){e(s)||!e(l)||(_=performance.now(),r(t,Math.min(Math.max(e(t)-a,0),d()),!0),e(t)>=d()&&R())}function k(a){b(a.deltaY)}let m=0;function x(a){m=a.touches[0].clientY}function E(a){const F=a.touches[0].clientY;b((m-F)*1.6),m=F}function L(){e(s)||r(t,0)}let _=0,u=0;function z(){u=requestAnimationFrame(z),!(e(s)||e(t)<=0)&&(performance.now()-_<160||r(t,Math.max(0,e(t)-Math.max(6,e(t)*.09)),!0))}V(()=>{r(s,!1),r(t,0),requestAnimationFrame(n)}),K(()=>(window.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n,{passive:!0}),window.addEventListener("wheel",k,{passive:!0}),window.addEventListener("touchstart",x,{passive:!0}),window.addEventListener("touchmove",E,{passive:!0}),window.addEventListener("touchend",L,{passive:!0}),n(),u=requestAnimationFrame(z),()=>{cancelAnimationFrame(u),window.removeEventListener("scroll",n),window.removeEventListener("resize",n),window.removeEventListener("wheel",k),window.removeEventListener("touchstart",x),window.removeEventListener("touchmove",E),window.removeEventListener("touchend",L)}));var i=Z();let Y;var f=c(i);let M;var A=S(c(f),2),h=c(A),C=c(h,!0);v(h);var B=S(h,2),G=c(B,!0);v(B),v(A),v(f),v(i),U(i,a=>r(g,a),()=>e(g)),W(()=>{Y=j(i,1,"scroll-back svelte-ya492e",null,Y,{active:e(t)>0}),Q(i,`--progress: ${e(w)??""}`),M=j(f,1,"back-panel svelte-ya492e",null,M,{armed:e(l),complete:e(w)>=1}),T(C,e(l)?"Keep scrolling for":I()),T(G,o.prevLabel)}),D(y,i),H()}export{le as S};
