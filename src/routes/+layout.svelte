<script lang="ts">
	import '../app.css';
	import { initTheme } from '$lib/theme.svelte';
	import { onMount } from 'svelte';
	import { afterNavigate, beforeNavigate } from '$app/navigation';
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
