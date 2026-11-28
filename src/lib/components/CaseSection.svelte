<script lang="ts">
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';

	let {
		id,
		title,
		children
	}: {
		id: string;
		title: string;
		children: Snippet;
	} = $props();

	let el: HTMLElement | undefined = $state();
	let visible = $state(false);

	onMount(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced || !el) {
			visible = true;
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries[0]?.isIntersecting) return;
				visible = true;
				observer.disconnect();
			},
			{ threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
		);

		observer.observe(el);
		return () => observer.disconnect();
	});
</script>

<section
	id={id}
	class="case-section"
	class:is-visible={visible}
	bind:this={el}
	aria-labelledby={`${id}-title`}
>
	<h2 id={`${id}-title`} class="section-title">{title}</h2>
	{@render children()}
</section>

<style>
	.case-section {
		scroll-margin-top: 7rem;
		padding: 2.25rem 0;
		opacity: 0;
		transform: translateY(18px);
		transition:
			opacity 0.6s ease,
			transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.case-section:first-child {
		padding-top: 0;
	}

	.case-section.is-visible {
		opacity: 1;
		transform: none;
	}

	.section-title {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin: 0 0 1.1rem;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: clamp(1.6rem, 2.4vw, 2.05rem);
		line-height: 1.1;
		letter-spacing: -0.02em;
		color: var(--text);
	}

	.section-title::before {
		content: '';
		flex: none;
		width: 1.5rem;
		height: 1px;
		background: var(--blue-500);
	}

	/* Cards in the slot can opt into a small stagger with the .stagger class. */
	.case-section :global(.stagger) {
		opacity: 0;
		transform: translateY(14px);
		transition:
			opacity 0.55s ease,
			transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: calc(var(--i, 0) * 70ms);
	}

	.case-section.is-visible :global(.stagger) {
		opacity: 1;
		transform: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.case-section,
		.case-section :global(.stagger) {
			opacity: 1;
			transform: none;
			transition: none;
		}
	}
</style>
