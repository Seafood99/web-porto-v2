import"./Bzak7iHL.js";import{o as G}from"./DiROElqH.js";import{d as O,p as P,t as V,a as W,c as D,e as J,f as Q,s,g as u,h as d,i as e,r as m,j as U,n as X,k as q,u as Z}from"./BSJZimal.js";import{a as $,s as B}from"./DboZmjOu.js";import{s as ee,a as te}from"./4U9uqTGw.js";import{b as ne}from"./BrB8K1ct.js";import{p as x}from"./DOCsFwfG.js";import{a as se,g as re}from"./usfarAs2.js";var oe=Q('<section><a><span class="text svelte-oyptsu"><span class="kicker svelte-oyptsu"> </span> <span class="label svelte-oyptsu"> </span></span> <span class="ring svelte-oyptsu" aria-hidden="true"><svg viewBox="0 0 60 60" class="svelte-oyptsu"><circle class="ring-track svelte-oyptsu" cx="30" cy="30" r="26"></circle><circle class="ring-fill svelte-oyptsu" cx="30" cy="30" r="26"></circle></svg> <svg class="arrow svelte-oyptsu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19" class="svelte-oyptsu"></line><polyline points="19 12 12 19 5 12" class="svelte-oyptsu"></polyline></svg></span></a></section>');const ie={hash:"svelte-oyptsu",code:`.scroll-next.svelte-oyptsu {position:relative;z-index:1;display:flex;align-items:center;justify-content:center;min-height:46vh;padding:2.5rem 1.5rem 5rem;opacity:0;transform:translateY(12px);transition:opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
			height 0.6s cubic-bezier(0.16, 1, 0.3, 1),
			min-height 0.6s cubic-bezier(0.16, 1, 0.3, 1),
			padding 0.6s cubic-bezier(0.16, 1, 0.3, 1);}.scroll-next.locked-state.svelte-oyptsu {height:0 !important;min-height:0 !important;padding:0 !important;opacity:0 !important;pointer-events:none !important;overflow:hidden !important;}.scroll-next.in-view.svelte-oyptsu {opacity:1;transform:translateY(0);}.next-panel.svelte-oyptsu {display:flex;align-items:center;gap:1.5rem;padding:0.9rem 0.9rem 0.9rem 1.6rem;border-radius:999px;background:var(--bg-card);border:1px solid var(--border-light);box-shadow:var(--shadow-aceternity);text-decoration:none;color:inherit;transition:border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
			box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1);}.next-panel.svelte-oyptsu:hover,
	.next-panel.armed.svelte-oyptsu {border-color:var(--blue-500);transform:translateY(-2px);}.next-panel.complete.svelte-oyptsu {transform:translateY(-2px) scale(0.99);}.text.svelte-oyptsu {display:flex;flex-direction:column;align-items:flex-start;gap:0.2rem;}.kicker.svelte-oyptsu {font-size:0.64rem;font-weight:600;text-transform:uppercase;letter-spacing:0.14em;color:var(--text-muted);}.label.svelte-oyptsu {font-family:'Instrument Serif', Georgia, serif;font-size:clamp(1.35rem, 2.6vw, 1.65rem);font-style:italic;line-height:1.05;color:var(--text);}

	/* Ring progress */.ring.svelte-oyptsu {position:relative;flex-shrink:0;width:46px;height:46px;display:grid;place-items:center;color:var(--bg-card);}.ring.svelte-oyptsu svg:where(.svelte-oyptsu) {width:100%;height:100%;}.ring-track.svelte-oyptsu,
	.ring-fill.svelte-oyptsu {fill:none;stroke-width:3;}.ring-track.svelte-oyptsu {stroke:var(--border);}.ring-fill.svelte-oyptsu {stroke:var(--blue-500);stroke-linecap:round;
		/* keliling lingkaran r=26 -> 2 * PI * 26 */stroke-dasharray:163.363;stroke-dashoffset:calc(163.363 * (1 - var(--progress, 0)));transform:rotate(-90deg);transform-origin:center;}.arrow.svelte-oyptsu {position:absolute;width:18px;height:18px;color:var(--blue-700);
		animation: svelte-oyptsu-nudge 2s ease-in-out infinite;}.next-panel.armed.svelte-oyptsu .arrow:where(.svelte-oyptsu) {
		animation: none;}

	@keyframes svelte-oyptsu-nudge {
		0%,
		100% {
			transform: translateY(-2px);
		}
		50% {
			transform: translateY(3px);
		}
	}

	@media (prefers-reduced-motion: reduce) {.scroll-next.svelte-oyptsu,
		.next-panel.svelte-oyptsu {transition:none;}.arrow.svelte-oyptsu {
			animation: none;}
	}

	@media (max-width: 600px) {.scroll-next.svelte-oyptsu {min-height:42vh;padding:2rem 1.25rem 3.5rem;}.next-panel.svelte-oyptsu {gap:1.1rem;padding:0.8rem 0.8rem 0.8rem 1.35rem;}.ring.svelte-oyptsu {width:40px;height:40px;}
	}`};function he(w,r){P(r,!0),$(w,ie);let R=x(r,"kicker",3,"Next"),v=x(r,"threshold",3,420),b=x(r,"unlocked",3,!0),h=d(void 0),k=d(!1),c=d(!1),n=d(0),o=d(!1),E=Z(()=>Math.min(e(n)/v(),1));function T(){e(o)||(s(o,!0),s(n,v()),re(r.nextRoute))}function C(t){t.metaKey||t.ctrlKey||t.shiftKey||t.button!==0||s(o,!0)}function z(t){e(o)||!e(c)||!b()||(M=performance.now(),s(n,Math.min(Math.max(e(n)+t,0),v()),!0),e(n)>=v()&&T())}function i(){const l=document.documentElement.scrollHeight-(window.scrollY+window.innerHeight);s(c,l<=4),e(c)||s(n,0)}function L(t){z(t.deltaY)}let f=0;function _(t){f=t.touches[0].clientY}function Y(t){const l=t.touches[0].clientY;z((f-l)*1.6),f=l}function I(){e(o)||s(n,0)}let M=0,g=0;function A(){g=requestAnimationFrame(A),!(e(o)||e(n)<=0)&&(performance.now()-M<160||s(n,Math.max(0,e(n)-Math.max(6,e(n)*.09)),!0))}se(()=>{s(o,!1),s(n,0),requestAnimationFrame(i)}),G(()=>{const t=new IntersectionObserver(([l])=>{s(k,l.isIntersecting,!0)},{threshold:.25});return e(h)&&t.observe(e(h)),window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("resize",i,{passive:!0}),window.addEventListener("wheel",L,{passive:!0}),window.addEventListener("touchstart",_,{passive:!0}),window.addEventListener("touchmove",Y,{passive:!0}),window.addEventListener("touchend",I,{passive:!0}),i(),g=requestAnimationFrame(A),()=>{t.disconnect(),cancelAnimationFrame(g),window.removeEventListener("scroll",i),window.removeEventListener("resize",i),window.removeEventListener("wheel",L),window.removeEventListener("touchstart",_),window.removeEventListener("touchmove",Y),window.removeEventListener("touchend",I)}});var p=oe();let F;var a=u(p);let K;var S=u(a),y=u(S),H=u(y,!0);m(y);var j=U(y,2),N=u(j,!0);m(j),m(S),X(2),m(a),m(p),ne(p,t=>s(h,t),()=>e(h)),V(()=>{F=B(p,1,"scroll-next svelte-oyptsu",null,F,{"in-view":e(k),"locked-state":!b()}),K=B(a,1,"next-panel svelte-oyptsu",null,K,{armed:e(c),complete:e(E)>=1}),ee(a,"href",r.nextRoute),te(a,`--progress: ${e(E)??""}`),q(H,e(c)?"Keep scrolling for":R()),q(N,r.nextLabel)}),W("click",a,C),D(w,p),J()}O(["click"]);export{he as S};
