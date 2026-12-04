<script lang="ts">
	import { onMount } from 'svelte';
	import { transitionTo } from '$lib/pageTransition.svelte';

	let { nextRoute = '/contact' }: { nextRoute?: string } = $props();

	let sectionEl: HTMLElement | undefined = $state();
	let stageEl: HTMLElement | undefined = $state();
	let live = $state(false);
	let isReady = $state(false);

	type Stop = [at: number, value: number, ease?: (t: number) => number];

	const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
	const easeInCubic = (t: number) => t * t * t;
	const easeInOutCubic = (t: number) =>
		t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

	function track(p: number, stops: Stop[]): number {
		if (p <= stops[0][0]) return stops[0][1];

		for (let i = 1; i < stops.length; i += 1) {
			const [fromAt, fromValue] = stops[i - 1];
			const [toAt, toValue, ease] = stops[i];

			if (p <= toAt) {
				const span = toAt - fromAt;
				const t = span <= 0 ? 1 : (p - fromAt) / span;
				return fromValue + (toValue - fromValue) * (ease ? ease(t) : t);
			}
		}

		return stops[stops.length - 1][1];
	}

	const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

	onMount(() => {
		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		let observer: IntersectionObserver | undefined;
		let active = false;
		let queued = false;
		let ready = false;

		// Geometry is stable between resizes, so it is measured once (not every scroll
		// frame). Reading offsetHeight/getComputedStyle per frame forced layout thrash.
		let stageHeight = 0;
		let scrollable = 0;
		let lineHeight = 0;
		let keyShift = 0;

		const measure = () => {
			if (!sectionEl || !stageEl) return;
			stageHeight = stageEl.offsetHeight || window.innerHeight;
			scrollable = sectionEl.offsetHeight - stageHeight;
			const lineEl = sectionEl.querySelector<HTMLElement>('.flood-line');
			const leadWrap = sectionEl.querySelector<HTMLElement>('.flood-lead-wrap');
			const lineGap = lineEl ? parseFloat(getComputedStyle(lineEl).gap) || 0 : 0;
			lineHeight = lineEl ? lineEl.offsetHeight : 0;
			keyShift = leadWrap ? (leadWrap.offsetHeight + lineGap) / 2 : stageHeight * 0.07;
		};

		const apply = () => {
			queued = false;
			if (!live || !sectionEl || !stageEl) return;

			const rect = sectionEl.getBoundingClientRect();
			const p = scrollable > 0 ? clamp01(-rect.top / scrollable) : 0;

			const sunScale = track(p, [
				[0, 0.5],
				[0.22, 1, easeOutCubic],
				[0.42, 3, easeInCubic],
				[0.64, 3],
				[0.92, 1.15, easeInOutCubic],
				[1, 1.15]
			]);
			const sunY = track(p, [
				[0, 0.12],
				[0.3, -0.12, easeOutCubic],
				[0.64, -0.12],
				[0.96, 0.25, easeInCubic],
				[1, 0.25]
			]);
			const sunO = track(p, [
				[0, 1],
				[0.84, 1],
				[0.96, 0],
				[1, 0]
			]);
			const haloO = track(p, [
				[0, 1],
				[0.56, 1],
				[0.7, 0],
				[1, 0]
			]);
			const coreO = track(p, [
				[0, 0],
				[0.3, 0],
				[0.42, 1],
				[1, 1]
			]);
			const nightO = track(p, [
				[0, 0],
				[0.62, 0],
				[0.8, 1],
				[1, 1]
			]);
			const nightY = track(p, [
				[0, -80],
				[0.54, -80],
				[0.84, -31, easeInOutCubic],
				[1, -31]
			]);
			const leadDarkO = track(p, [
				[0, 1],
				[0.3, 1],
				[0.44, 0],
				[1, 0]
			]);
			const leadLightO = track(p, [
				[0, 0],
				[0.3, 0],
				[0.44, 1],
				[1, 1]
			]);
			const leadO = track(p, [
				[0, 1],
				[0.6, 1],
				[0.74, 0],
				[1, 0]
			]);
			const leadY = track(p, [
				[0, 0],
				[0.6, 0],
				[0.74, -0.04, easeInCubic],
				[1, -0.04]
			]);
			const leadS = track(p, [
				[0, 1],
				[0.6, 1],
				[0.74, 0.95, easeInCubic],
				[1, 0.95]
			]);
			const keyO = track(p, [
				[0, 0.02],
				[0.3, 0.02],
				[0.5, 1, easeOutCubic],
				[1, 1]
			]);
			const keyUp = track(p, [
				[0, 0],
				[0.74, 0],
				[0.9, 1, easeOutCubic],
				[1, 1]
			]);
			const soft1O = track(p, [
				[0, 0],
				[0.3, 0],
				[0.36, 1, easeOutCubic],
				[0.48, 0, easeOutCubic],
				[1, 0]
			]);
			const soft2O = track(p, [
				[0, 0],
				[0.38, 0],
				[0.44, 1, easeOutCubic],
				[0.54, 0, easeOutCubic],
				[1, 0]
			]);
			const soft3O = track(p, [
				[0, 0],
				[0.44, 0],
				[0.5, 1, easeOutCubic],
				[0.6, 0, easeOutCubic],
				[1, 0]
			]);
			const subO = track(p, [
				[0, 0],
				[0.74, 0],
				[0.86, 1, easeOutCubic],
				[1, 1]
			]);
			const ctaO = track(p, [
				[0, 0],
				[0.78, 0],
				[0.9, 1, easeOutCubic],
				[1, 1]
			]);
			const ctaY = track(p, [
				[0, 0.02],
				[0.78, 0.02],
				[0.9, 0, easeOutCubic],
				[1, 0]
			]);

			const nextReady = p > 0.84;
			if (nextReady !== ready) {
				ready = nextReady;
				isReady = nextReady;
			}

			const vars: Array<[string, string]> = [
				['--p', p.toFixed(4)],
				['--line-h', `${lineHeight.toFixed(2)}px`],
				['--sun-scale', sunScale.toFixed(4)],
				['--sun-y', `${(sunY * stageHeight).toFixed(2)}px`],
				['--sun-o', sunO.toFixed(4)],
				['--halo-o', haloO.toFixed(4)],
				['--core-o', coreO.toFixed(4)],
				['--night-o', nightO.toFixed(4)],
				['--night-y', `${nightY.toFixed(3)}%`],
				['--lead-o', leadO.toFixed(4)],
				['--lead-dark-o', leadDarkO.toFixed(4)],
				['--lead-light-o', leadLightO.toFixed(4)],
				['--lead-y', `${(leadY * stageHeight).toFixed(2)}px`],
				['--lead-s', leadS.toFixed(4)],
				['--key-o', keyO.toFixed(4)],
				['--key-y', `${(-keyUp * keyShift).toFixed(2)}px`],
				['--soft-1-o', soft1O.toFixed(4)],
				['--soft-2-o', soft2O.toFixed(4)],
				['--soft-3-o', soft3O.toFixed(4)],
				['--sub-o', subO.toFixed(4)],
				['--cta-o', ctaO.toFixed(4)],
				['--cta-y', `${(ctaY * stageHeight).toFixed(2)}px`]
			];

			for (const [name, value] of vars) sectionEl.style.setProperty(name, value);
		};

		const queue = (force = false) => {
			if (!force && !active) return;
			if (queued) return;
			queued = true;
			requestAnimationFrame(apply);
		};

		const onScroll = () => queue();
		const onResize = () => {
			measure();
			queue(true);
		};

		const syncMotion = () => {
			if (media.matches) {
				live = false;
				isReady = true;
				sectionEl?.removeAttribute('style');
				return;
			}

			live = true;
			isReady = false;

			// Let the tall sticky layout settle, then measure it and let Lenis know.
			requestAnimationFrame(() => {
				requestAnimationFrame(() => {
					measure();
					queue(true);
					window.dispatchEvent(new Event('resize'));
				});
			});
		};

		observer = new IntersectionObserver(
			([entry]) => {
				active = entry.isIntersecting;
				if (active) {
					measure();
					queue(true);
				}
			},
			{ rootMargin: '30% 0px 30% 0px' }
		);

		if (sectionEl) observer.observe(sectionEl);

		syncMotion();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onResize, { passive: true });

		const onMediaChange = () => syncMotion();
		media.addEventListener?.('change', onMediaChange);

		// The dynamic viewport changes as the mobile toolbar shows/hides; re-measure so
		// the pinned progress stays consistent with the new stage height. Throttle to one
		// rAF per frame — visualViewport fires rapidly during the toolbar animation and
		// measure() reads layout, so calling it per event would cause layout thrash.
		const vv = window.visualViewport;
		let viewportRaf = 0;
		const onViewportChange = () => {
			if (viewportRaf) return;
			viewportRaf = requestAnimationFrame(() => {
				viewportRaf = 0;
				onResize();
			});
		};
		vv?.addEventListener('resize', onViewportChange);

		return () => {
			observer?.disconnect();
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onResize);
			media.removeEventListener?.('change', onMediaChange);
			cancelAnimationFrame(viewportRaf);
			vv?.removeEventListener('resize', onViewportChange);
		};
	});
</script>

<section
	class="flood"
	class:is-live={live}
	bind:this={sectionEl}
	aria-label="Contact"
>
	<div class="flood-stage" bind:this={stageEl}>
		<div class="flood-ground" aria-hidden="true"></div>
		<div class="flood-ground flood-ground--core" aria-hidden="true"></div>
		<div class="flood-ground flood-ground--night" aria-hidden="true"></div>

		<div class="flood-sun" aria-hidden="true">
			<span class="flood-halo"></span>
			<span class="flood-core"></span>
		</div>

		<div class="flood-night" aria-hidden="true"></div>
		<div class="flood-grain" aria-hidden="true"></div>

		<div class="flood-content">
			<div class="flood-line" aria-hidden="true">
				<span class="flood-lead-wrap">
					<span class="flood-lead flood-lead--dark">That's the work.</span>
					<span class="flood-lead flood-lead--light">That's the work.</span>
				</span>
				<span class="flood-key-wrap">
					<span class="flood-key">Get in touch.</span>
					<span class="flood-soft flood-soft--1" data-text="Get in touch."></span>
					<span class="flood-soft flood-soft--2" data-text="Get in touch."></span>
					<span class="flood-soft flood-soft--3" data-text="Get in touch."></span>
				</span>
			</div>

			<div class="flood-foot">
				<p class="flood-sub">Send a short brief and I'll reply by email.</p>

				<a
					class="flood-cta"
					class:is-ready={isReady}
					href={nextRoute}
					onclick={(e) => transitionTo(nextRoute, e)}
					tabindex={live && !isReady ? -1 : 0}
				>
					<span>Start a conversation</span>
					<svg
						width="17"
						height="17"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.9"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<line x1="5" y1="12" x2="19" y2="12" />
						<polyline points="13 6 19 12 13 18" />
					</svg>
				</a>
			</div>
		</div>
	</div>
</section>

<style>
	.flood {
		/* Final/static state: readable without JS and under reduced motion. */
		--flood-night: #070d18;
		--flood-core: var(--blue-700);
		--flood-halo: var(--blue-400);
		--flood-key: #ffffff;
		--flood-lead: var(--text);

		--flood-hold: 2.3;
		--line-h: 17rem;
		--sun-scale: 0.5;
		--sun-y: 0px;
		--sun-o: 0;
		--halo-o: 0;
		--core-o: 1;
		--night-o: 1;
		--night-y: -31%;
		--lead-o: 0;
		--lead-dark-o: 0;
		--lead-light-o: 1;
		--lead-y: 0px;
		--lead-s: 1;
		--key-o: 1;
		--key-y: 0px;
		--soft-1-o: 0;
		--soft-2-o: 0;
		--soft-3-o: 0;
		--sub-o: 1;
		--cta-o: 1;
		--cta-y: 0px;

		position: relative;
		z-index: 1;
		min-height: 100vh;
		min-height: 100dvh;
		background: var(--flood-night);
		color: var(--flood-key);
	}

	.flood.is-live {
		height: calc((var(--flood-hold, 2.3) + 1) * 100vh);
		height: calc((var(--flood-hold, 2.3) + 1) * 100svh);
		min-height: 0;
		background: transparent;
	}

	.flood-stage {
		position: relative;
		display: grid;
		place-items: center;
		min-height: 100vh;
		min-height: 100dvh;
		overflow: clip;
		isolation: isolate;
		background: transparent;
	}

	/* Size the pinned stage to the *dynamic* viewport. With 100svh the stage stays at
	   the toolbar-visible height, so when the mobile toolbar hides the viewport grows
	   and a strip of background shows at the bottom. dvh tracks the real visible area. */
	.flood.is-live .flood-stage {
		position: sticky;
		top: 0;
		height: 100vh;
		height: 100dvh;
		min-height: 0;
		contain: layout paint;
	}

	.flood-ground,
	.flood-sun,
	.flood-night,
	.flood-grain {
		position: absolute;
		pointer-events: none;
	}

	.flood-ground {
		z-index: 0;
		inset: 0;
		background: radial-gradient(
			115% 90% at 42% 34%,
			color-mix(in srgb, var(--bg) 90%, transparent) 0%,
			color-mix(in srgb, var(--bg) 84%, transparent) 34%,
			color-mix(in srgb, var(--bg) 62%, transparent) 62%,
			color-mix(in srgb, var(--bg) 28%, transparent) 84%,
			transparent 100%
		);
		-webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 100%);
		mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 100%);
	}

	.flood-ground--core {
		background:
			radial-gradient(
				75% 55% at 50% 18%,
				color-mix(in srgb, var(--flood-halo) 30%, transparent) 0%,
				transparent 68%
			),
			linear-gradient(180deg, var(--flood-core) 0%, #0a1c3a 100%);
		opacity: var(--core-o);
	}

	.flood-ground--night {
		background: var(--flood-night);
		opacity: var(--night-o);
	}

	.flood-sun {
		z-index: 1;
		top: 100%;
		left: 50%;
		width: 150%;
		height: 150%;
		transform: translate(-50%, -50%) translateY(var(--sun-y)) scale(var(--sun-scale));
		transform-origin: 50% 50%;
		opacity: var(--sun-o);
		will-change: transform, opacity;
	}

	.flood-halo,
	.flood-core {
		position: absolute;
		border-radius: 50%;
	}

	.flood-halo {
		inset: -10%;
		background: radial-gradient(circle, var(--flood-halo) 0%, transparent 64%);
		filter: blur(54px);
		opacity: var(--halo-o);
	}

	.flood-core {
		inset: 18%;
		background: radial-gradient(
			circle at 50% 50%,
			var(--flood-core) 0%,
			color-mix(in srgb, var(--flood-core) 72%, #000) 58%,
			transparent 74%
		);
		filter: blur(30px);
	}

	.flood-night {
		z-index: 2;
		top: 0;
		left: -10%;
		width: 120%;
		height: 200%;
		border-radius: 0 0 50% 50% / 0 0 8% 8%;
		background: var(--flood-night);
		transform: translateY(var(--night-y));
		opacity: var(--night-o);
		-webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 92%, transparent 100%);
		mask-image: linear-gradient(to bottom, #000 0%, #000 92%, transparent 100%);
		will-change: transform, opacity;
	}

	.flood-grain {
		z-index: 3;
		inset: 0;
		opacity: 0.2;
		mix-blend-mode: overlay;
		background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
	}

	.flood-content {
		position: relative;
		z-index: 4;
		display: grid;
		place-items: center;
		width: 100%;
		max-width: 72rem;
		padding: 10vh 6vw;
		text-align: center;
	}

	.flood-line {
		grid-area: 1 / 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.02em;
		width: 100%;
		font-family: 'Instrument Serif', Georgia, serif;
		font-size: clamp(3.2rem, 10.5vw, 9.6rem);
		font-weight: 400;
		line-height: 1;
		letter-spacing: -0.035em;
	}

	.flood-lead-wrap {
		position: relative;
		display: grid;
		place-items: center;
		opacity: var(--lead-o);
		transform: translateY(var(--lead-y)) scale(var(--lead-s));
		will-change: opacity, transform;
	}

	.flood-lead {
		grid-area: 1 / 1;
		display: block;
		font-size: 0.78em;
		white-space: nowrap;
	}

	.flood-lead--dark {
		color: var(--flood-lead);
		opacity: var(--lead-dark-o);
	}

	.flood-lead--light {
		color: var(--flood-key);
		opacity: var(--lead-light-o);
	}

	.flood-key-wrap {
		position: relative;
		display: block;
		isolation: isolate;
		transform: translateY(var(--key-y));
		will-change: transform;
	}

	.flood-key {
		position: relative;
		display: block;
		color: var(--flood-key);
		opacity: var(--key-o);
		white-space: nowrap;
		will-change: opacity;
	}

	.flood-soft {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--flood-key);
		pointer-events: none;
		white-space: nowrap;
		will-change: opacity;
	}

	.flood-soft::before {
		content: attr(data-text);
	}

	.flood-soft--1 {
		filter: blur(4px);
		opacity: var(--soft-1-o);
	}

	.flood-soft--2 {
		filter: blur(2px);
		opacity: var(--soft-2-o);
	}

	.flood-soft--3 {
		filter: blur(0.9px);
		opacity: var(--soft-3-o);
	}

	.flood-foot {
		position: absolute;
		top: calc(50% + var(--line-h, 17rem) / 2 + clamp(1.5rem, 3.5vh, 2.75rem));
		left: 0;
		right: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.25rem;
	}

	.flood-sub {
		max-width: 34ch;
		margin: 0;
		font-size: clamp(0.95rem, 1.2vw, 1.05rem);
		line-height: 1.6;
		color: rgba(255, 255, 255, 0.72);
		opacity: var(--sub-o);
	}

	.flood-cta {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.6rem;
		min-height: 48px;
		padding: 0.95rem 1.45rem;
		border-radius: 999px;
		background: #ffffff;
		color: #0b1424;
		font-size: 0.95rem;
		font-weight: 600;
		text-decoration: none;
		box-shadow: 0 14px 34px -18px rgba(0, 0, 0, 0.7);
		opacity: var(--cta-o);
		transform: translateY(var(--cta-y));
		pointer-events: auto;
		transition:
			background 0.25s cubic-bezier(0.16, 1, 0.3, 1),
			box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1),
			transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.flood.is-live .flood-cta:not(.is-ready) {
		pointer-events: none;
	}

	.flood-cta svg {
		transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.flood-cta:hover {
		background: var(--blue-100);
		transform: translateY(-2px);
		box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.75);
	}

	.flood-cta:hover svg {
		transform: translateX(3px);
	}

	.flood-cta:active {
		transform: translateY(0) scale(0.99);
	}

	.flood-cta:focus-visible {
		outline: 2px solid var(--flood-halo);
		outline-offset: 4px;
	}

	:global(html.dark) .flood {
		--flood-night: #02060f;
		--flood-lead: var(--text);
	}

	@media (max-width: 767px) {
		.flood {
			--flood-hold: 2;
			--line-h: 4.8rem;
		}

		.flood-content {
			padding: 10vh 1.25rem;
		}

		.flood-line {
			font-size: clamp(2.6rem, 11vw, 4.4rem);
		}

		.flood-foot {
			gap: 1rem;
			width: 100%;
		}

		.flood-sub {
			max-width: 28ch;
		}

		.flood-cta {
			width: 100%;
			max-width: 22rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.flood-cta {
			transition: none;
		}
	}
</style>
