<script lang="ts">
	import { onMount } from 'svelte';
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { projectCards } from '$lib/projects';
	import ProjectCard from '$lib/components/ProjectCard.svelte';
	import ScrollBack from '$lib/components/ScrollBack.svelte';
	import ContactFlood from '$lib/components/ContactFlood.svelte';
	import { transitionTo } from '$lib/pageTransition.svelte';

	let gridEl: HTMLElement | undefined = $state();
	let activeSlug: string | null = $state(null);
	let transitionSlug: string | null = $state(null);

	// One clean shared-element transition from a card cover into the case-study hero.
	onNavigate((navigation) => {
		if (!transitionSlug) return;
		transitionSlug = null;
		if (typeof document === 'undefined' || !document.startViewTransition) return;

		return new Promise<void>((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	afterNavigate(() => {
		transitionSlug = null;
		activeSlug = null;
	});

	onMount(() => {
		const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

		let observer: IntersectionObserver | undefined;

		if (gridEl) {
			const items = Array.from(gridEl.querySelectorAll<HTMLElement>('.grid-item'));

			if (motion.matches) {
				items.forEach((item) => item.classList.add('is-in'));
			} else {
				observer = new IntersectionObserver(
					(entries) => {
						for (const entry of entries) {
							if (!entry.isIntersecting) continue;
							entry.target.classList.add('is-in');
							observer?.unobserve(entry.target);
						}
					},
					{ threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
				);

				items.forEach((item) => observer?.observe(item));
			}
		}

		return () => {
			observer?.disconnect();
		};
	});
</script>

<svelte:head>
	<title>Selected Work — Dawam Amali</title>
	<meta
		name="description"
		content="Client projects, production systems, and a Bangkit capstone by Muhammad Dawam Amali — full-stack developer and cloud engineer."
	/>
	<noscript>
		<style>
			.grid-item {
				opacity: 1 !important;
				transform: none !important;
			}
		</style>
	</noscript>
</svelte:head>

<ScrollBack prevRoute="/about" prevLabel="About" />

<main class="projects-page">
	<div class="page-wrap">
		<header class="projects-head">
			<h1 class="head-title">Selected <em>work.</em></h1>
		</header>

		<ul class="bento" bind:this={gridEl} aria-label="Projects">
			{#each projectCards as project, i (project.slug)}
				<li
					class="grid-item"
					class:featured={i === 0}
					class:wide={i === 1}
					style={`--i:${i}`}
				>
					<ProjectCard
						{project}
						index={i}
						featured={i === 0}
						dimmed={activeSlug !== null && activeSlug !== project.slug}
						onHoverChange={(slug) => (activeSlug = slug)}
						onTransitionStart={(slug) => (transitionSlug = slug)}
					/>
				</li>
			{/each}
		</ul>

		<footer class="projects-foot">
			<p class="foot-note">Full case study included with every project.</p>
			<a class="foot-link" href="/contact" onclick={(e) => transitionTo('/contact', e)}>
				Start a conversation
				<svg
					width="15"
					height="15"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<line x1="5" y1="12" x2="19" y2="12" />
					<polyline points="13 6 19 12 13 18" />
				</svg>
			</a>
		</footer>
	</div>
</main>

<ContactFlood nextRoute="/contact" />

<style>
	.projects-page {
		position: relative;
		z-index: 1;
		min-height: 100svh;
	}

	/* Edge-less scrim, same treatment as the rest of the site. */
	.projects-page::before {
		content: '';
		position: fixed;
		z-index: -1;
		inset: 0;
		pointer-events: none;
		background: radial-gradient(
			115% 90% at 42% 34%,
			color-mix(in srgb, var(--bg) 90%, transparent) 0%,
			color-mix(in srgb, var(--bg) 84%, transparent) 34%,
			color-mix(in srgb, var(--bg) 62%, transparent) 62%,
			color-mix(in srgb, var(--bg) 28%, transparent) 84%,
			transparent 100%
		);
	}

	.page-wrap {
		max-width: 1120px;
		margin: 0 auto;
		padding: 5.25rem 2rem 0.75rem;
	}

	.projects-head {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.5rem;
		flex-wrap: wrap;
		margin-bottom: 1.25rem;
	}

	.head-title {
		margin: 0;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: clamp(1.65rem, 2.6vw, 2.3rem);
		line-height: 1;
		letter-spacing: -0.025em;
		color: var(--text);
	}

	.head-title em {
		font-style: italic;
		padding-left: 0.04em;
	}

	/* Bento */
	.bento {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		grid-auto-rows: 212px;
		gap: 14px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.grid-item {
		min-width: 0;
		opacity: 0;
		transform: translateY(26px) scale(0.97);
		transition:
			opacity 0.6s ease,
			transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: calc(var(--i, 0) * 70ms);
	}

	:global(.grid-item.is-in) {
		opacity: 1;
		transform: none;
	}

	.grid-item.featured {
		grid-column: span 2;
		grid-row: span 2;
	}

	.grid-item.wide {
		grid-column: span 2;
	}

	/* Footer line */
	.projects-foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
		margin-top: 1.25rem;
		padding-top: 0.875rem;
		border-top: 1px solid var(--border-light);
	}

	.foot-note {
		margin: 0;
		font-size: 0.78rem;
		color: var(--text-muted);
	}

	.foot-link {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 44px;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--text);
		text-decoration: none;
		transition: color 0.2s ease;
	}

	.foot-link svg {
		transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.foot-link:hover,
	.foot-link:focus-visible {
		color: var(--blue-700);
	}

	.foot-link:hover svg,
	.foot-link:focus-visible svg {
		transform: translateX(3px);
	}

	:global(html.dark) .foot-link:hover,
	:global(html.dark) .foot-link:focus-visible {
		color: var(--blue-400);
	}

	.foot-link:focus-visible {
		outline: 2px solid var(--blue-500);
		outline-offset: 4px;
		border-radius: 2px;
	}

	/* Shared-element transition */
	:global(::view-transition-group(*)) {
		animation-duration: 460ms;
		animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
	}

	:global(::view-transition-old(*)),
	:global(::view-transition-new(*)) {
		animation-duration: 300ms;
	}

	@media (prefers-reduced-motion: reduce) {
		.grid-item {
			opacity: 1;
			transform: none;
			transition: none;
		}

		:global(::view-transition-group(*)),
		:global(::view-transition-old(*)),
		:global(::view-transition-new(*)) {
			animation: none !important;
		}
	}

	@media (max-width: 1023px) {
		.bento {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 720px) {
		.page-wrap {
			padding: 6rem 1.5rem 2.5rem;
		}

		.projects-head {
			align-items: flex-start;
			flex-direction: column;
			gap: 1rem;
		}
	}

	@media (max-width: 520px) {
		.page-wrap {
			padding: 5.5rem 1.25rem 2.5rem;
		}

		.bento {
			grid-template-columns: 1fr;
			grid-auto-rows: 300px;
		}

		.grid-item.featured,
		.grid-item.wide {
			grid-column: auto;
			grid-row: auto;
		}

		.projects-foot {
			margin-top: 1.25rem;
		}
	}
</style>
