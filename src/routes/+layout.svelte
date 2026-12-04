<script lang="ts">
	import '../app.css';
	import { initTheme } from '$lib/theme.svelte';
	import { onMount } from 'svelte';
	import { afterNavigate, beforeNavigate, onNavigate } from '$app/navigation';
	import Lenis from 'lenis';
	import 'lenis/dist/lenis.css';
	import { setLenis } from '$lib/scroll';
	import Navbar from '$lib/components/Navbar.svelte';
	import ShaderBackground from '$lib/components/ShaderBackground.svelte';
	import PageTransition from '$lib/components/PageTransition.svelte';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();

	let lenis: Lenis | undefined;
	let rafId = 0;
	let unlockTimer: ReturnType<typeof setTimeout> | undefined;

	// Freeze wheel input while the route changes so carried-over momentum cannot
	// drag the next page down; then land it at the top and re-measure it.
	beforeNavigate(() => {
		lenis?.lock();
		clearTimeout(unlockTimer);
		unlockTimer = setTimeout(() => lenis?.unlock(), 1500);
	});

	afterNavigate(() => {
		lenis?.scrollTo(0, { immediate: true });
		requestAnimationFrame(() => {
			lenis?.resize();
			lenis?.scrollTo(0, { immediate: true });
		});
		clearTimeout(unlockTimer);
		unlockTimer = setTimeout(() => lenis?.unlock(), 300);
	});

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		lenis = new Lenis({
			duration: 1.05,
			easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			wheelMultiplier: 0.9,
			anchors: true
		});
		setLenis(lenis);

		const loop = (time: number) => {
			lenis?.raf(time);
			rafId = requestAnimationFrame(loop);
		};
		rafId = requestAnimationFrame(loop);

		const onResize = () => lenis?.resize();
		window.addEventListener('resize', onResize);

		return () => {
			cancelAnimationFrame(rafId);
			clearTimeout(unlockTimer);
			window.removeEventListener('resize', onResize);
			lenis?.destroy();
			lenis = undefined;
			setLenis(undefined);
		};
	});

	onMount(initTheme);
</script>

<ShaderBackground />
<Navbar />

{@render children()}
<PageTransition />

<style>
	@keyframes vt-fade-out {
		to {
			opacity: 0;
			transform: translateY(-14px) scale(0.99);
			filter: blur(4px);
		}
	}

	@keyframes vt-fade-in {
		from {
			opacity: 0;
			transform: translateY(18px) scale(0.985);
			filter: blur(4px);
		}
	}

	:global(::view-transition-old(root)) {
		animation: vt-fade-out 0.22s cubic-bezier(0.4, 0, 1, 1) both;
	}

	:global(::view-transition-new(root)) {
		animation: vt-fade-in 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
	}
</style>
