<script lang="ts">
	import { pageTransition } from '$lib/pageTransition.svelte';
	import { getLenis } from '$lib/scroll';

	let timer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => {
		if (!pageTransition.active) return;

		const root = document.documentElement;
		root.classList.add('is-page-transitioning');
		const lenis = getLenis();
		lenis?.lock();
		clearTimeout(timer);
		timer = setTimeout(() => {
			pageTransition.active = false;
			root.classList.remove('is-page-transitioning');
			lenis?.unlock();
			lenis?.resize();
		}, 2100);

		return () => {
			clearTimeout(timer);
			root.classList.remove('is-page-transitioning');
		};
	});
</script>

{#if pageTransition.active}
	<div class="arrival" aria-hidden="true">
		<span class="arrival-glow" aria-hidden="true"></span>
		<span class="arrival-lines">
			<span class="arrival-line arrival-line--top">Every project</span>
			<span class="arrival-line arrival-line--bottom">starts with a hello.</span>
		</span>
	</div>
{/if}

<style>
	.arrival {
		position: fixed;
		inset: 0;
		z-index: 200;
		display: grid;
		place-items: center;
		overflow: hidden;
		pointer-events: all;
		background:
			radial-gradient(90% 70% at 50% 55%, rgba(75, 184, 250, 0.4), transparent 62%),
			linear-gradient(155deg, var(--blue-700) 0%, #0a1c3a 60%, #06101f 100%);
		will-change: clip-path, opacity;
		animation: arrival-cycle 2.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
	}

	.arrival-glow {
		position: absolute;
		left: 50%;
		top: 50%;
		width: 130vw;
		height: 130vw;
		transform: translate(-50%, -50%);
		border-radius: 50%;
		background: radial-gradient(circle, rgba(75, 184, 250, 0.35) 0%, transparent 62%);
		filter: blur(40px);
		animation: glow-in 2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
	}

	.arrival-lines {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.04em;
		width: 100%;
		padding: 0 1.25rem;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: clamp(2.75rem, 8vw, 7rem);
		line-height: 0.98;
		letter-spacing: -0.03em;
		color: #f5f9ff;
		text-align: center;
	}

	.arrival-line {
		display: block;
		will-change: transform, opacity;
	}

	.arrival-line--top {
		transform-origin: center bottom;
		animation: rise-top 2.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
	}

	.arrival-line--bottom {
		font-style: italic;
		padding-left: 0.06em;
		transform-origin: center top;
		animation: rise-bottom 2.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
	}

	@keyframes rise-top {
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

	@keyframes rise-bottom {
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

	@keyframes glow-in {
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

	@keyframes arrival-cycle {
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

	/* A 40px blur on a 130vw element is expensive on phone GPUs. A smaller radius keeps
	   the same glow during the transition at a fraction of the fill cost. */
	@media (max-width: 767px) {
		.arrival-glow {
			filter: blur(18px);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.arrival {
			display: none;
		}
	}
</style>
