<script lang="ts">
	import { onMount } from 'svelte';
	import { techRegistry } from '$lib/tech';
	import type { ProjectCardData } from '$lib/projects';

	let {
		project,
		index,
		featured = false,
		dimmed = false,
		onHoverChange = () => {},
		onTransitionStart = () => {}
	}: {
		project: ProjectCardData;
		index: number;
		featured?: boolean;
		dimmed?: boolean;
		onHoverChange?: (slug: string | null) => void;
		onTransitionStart?: (slug: string) => void;
	} = $props();

	/** Tilt ceiling in degrees. Lower it for a calmer feel. */
	const MAX_TILT = 6.5;
	/** Milliseconds between hover screenshots. */
	const SLIDE_INTERVAL = 1100;

	let cardEl: HTMLElement | undefined = $state();
	let mediaEl: HTMLElement | undefined = $state();
	let isHovered = $state(false);
	let isFocused = $state(false);
	let imageIndex = $state(0);
	let reduced = $state(false);
	let canHover = $state(true);

	let timer: ReturnType<typeof setInterval> | null = null;
	let raf = 0;
	let pending: { x: number; y: number } | null = null;

	let slides = $derived(project.images.slice(0, 4));
	let active = $derived(isHovered || isFocused);
	let statusLabel = $derived(
		project.status === 'live' ? 'Live' : project.status === 'source' ? 'Source' : 'Private'
	);
	let externalAria = $derived(
		project.status === 'source'
			? `View the ${project.name} source code in a new tab`
			: `Visit the ${project.name} site in a new tab`
	);

	onMount(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

		return () => {
			stopSlideshow();
			cancelAnimationFrame(raf);
		};
	});

	function startSlideshow() {
		if (reduced || !canHover || slides.length < 2 || timer) return;
		timer = setInterval(() => {
			imageIndex = (imageIndex + 1) % slides.length;
		}, SLIDE_INTERVAL);
	}

	function stopSlideshow() {
		if (timer) {
			clearInterval(timer);
			timer = null;
		}
		imageIndex = 0;
	}

	function resetTilt() {
		if (!cardEl) return;
		cardEl.style.setProperty('--rx', '0deg');
		cardEl.style.setProperty('--ry', '0deg');
		cardEl.style.willChange = 'auto';
	}

	function handlePointerEnter() {
		if (!canHover) return;
		isHovered = true;
		onHoverChange(project.slug);
		startSlideshow();
	}

	function handlePointerMove(event: PointerEvent) {
		if (!canHover || reduced || !cardEl) return;
		const rect = cardEl.getBoundingClientRect();
		pending = {
			x: (event.clientX - rect.left) / rect.width,
			y: (event.clientY - rect.top) / rect.height
		};
		if (raf) return;
		cardEl.style.willChange = 'transform';
		raf = requestAnimationFrame(applyPointer);
	}

	function applyPointer() {
		raf = 0;
		if (!pending || !cardEl) return;
		const { x, y } = pending;
		cardEl.style.setProperty('--mx', `${(x * 100).toFixed(2)}%`);
		cardEl.style.setProperty('--my', `${(y * 100).toFixed(2)}%`);
		cardEl.style.setProperty('--rx', `${((0.5 - y) * 2 * MAX_TILT).toFixed(2)}deg`);
		cardEl.style.setProperty('--ry', `${((x - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
	}

	function handlePointerLeave() {
		isHovered = false;
		onHoverChange(null);
		stopSlideshow();
		resetTilt();
	}

	function handleFocusIn() {
		isFocused = true;
		onHoverChange(project.slug);
		startSlideshow();
	}

	function handleFocusOut(event: FocusEvent) {
		const next = event.relatedTarget as Node | null;
		if (next && cardEl?.contains(next)) return;
		isFocused = false;
		onHoverChange(null);
		stopSlideshow();
	}

	function handleCardClick(event: MouseEvent) {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
			return;
		}
		if (
			reduced ||
			!mediaEl ||
			typeof document === 'undefined' ||
			!document.startViewTransition
		) {
			return;
		}
		mediaEl.style.viewTransitionName = `project-cover-${project.slug}`;
		onTransitionStart(project.slug);
	}
</script>

<article
	class="project-card"
	class:is-hovered={active}
	class:is-dimmed={dimmed}
	class:is-featured={featured}
	data-status={project.status}
	bind:this={cardEl}
	onpointerenter={handlePointerEnter}
	onpointermove={handlePointerMove}
	onpointerleave={handlePointerLeave}
	onfocusin={handleFocusIn}
	onfocusout={handleFocusOut}
>
	<a
		class="card-hit"
		href={project.caseStudy}
		onclick={handleCardClick}
	>
		<span class="sr-only">Read the {project.name} case study</span>
	</a>

	<div class="card-media" bind:this={mediaEl}>
		{#if slides.length > 0}
			{#each slides as src, i}
				<img
					class="shot"
					class:is-active={i === imageIndex}
					src={src}
					alt="{project.name} interface screenshot {i + 1}"
					width="1200"
					height="800"
					loading={index < 2 ? 'eager' : 'lazy'}
					decoding="async"
					fetchpriority={index === 0 && i === 0 ? 'high' : 'auto'}
				/>
			{/each}
		{:else}
			<div class="fallback" aria-hidden="true" data-initial={project.name.charAt(0)}>
				<span class="sk sk-line sk-wide"></span>
				<span class="sk sk-line"></span>
				<span class="sk sk-block"></span>
			</div>
		{/if}

		<div class="spotlight" aria-hidden="true"></div>
		<div class="scrim" aria-hidden="true"></div>
	</div>

	<div class="card-top">
		<span class="badge badge--{project.status}">
			{#if project.status === 'live'}
				<span class="dot" aria-hidden="true"></span>
			{:else if project.status === 'source'}
				<svg
					class="badge-icon"
					width="11"
					height="11"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<polyline points="8 6 2 12 8 18" />
					<polyline points="16 6 22 12 16 18" />
				</svg>
			{:else}
				<svg
					class="badge-icon"
					width="11"
					height="11"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<rect x="4" y="10" width="16" height="10" rx="2" />
					<path d="M8 10V7a4 4 0 0 1 8 0v3" />
				</svg>
			{/if}
			{statusLabel}
		</span>

		{#if project.externalUrl}
			<a
				class="ext"
				href={project.externalUrl}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={externalAria}
			>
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
					<path d="M7 17l9.2-9.2M17 17V7H7" />
				</svg>
			</a>
		{:else}
			<span class="ext ext--static" aria-hidden="true">
				<svg
					width="15"
					height="15"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<rect x="4" y="10" width="16" height="10" rx="2" />
					<path d="M8 10V7a4 4 0 0 1 8 0v3" />
				</svg>
			</span>
		{/if}
	</div>

	<div class="card-body">
		<div class="reveal">
			<p class="desc">{project.description}</p>
			{#if project.tech.length > 0}
				<ul class="chips" aria-label="Technology stack">
					{#each project.tech as key (key)}
						{@const tech = techRegistry[key]}
						<li class="chip" title={tech.label}>
							{#if tech.icon}
								<span
									class="chip-icon"
									style={`--icon: url('${tech.icon}')`}
									aria-hidden="true"
								></span>
							{/if}
							<span>{tech.label}</span>
						</li>
					{/each}
				</ul>
			{/if}
		</div>

		<h2 class="name">{project.name}</h2>
		<p class="subtitle">{project.subtitle}</p>
	</div>
</article>

<style>
	.project-card {
		position: relative;
		isolation: isolate;
		width: 100%;
		height: 100%;
		min-height: 0;
		overflow: hidden;
		border-radius: 22px;
		background: #0b1424;
		color: #fff;
		box-shadow: 0 14px 34px -20px rgba(9, 20, 40, 0.7);
		transform: perspective(1000px) translateY(var(--lift, 0)) rotateX(var(--rx, 0deg))
			rotateY(var(--ry, 0deg));
		transition:
			transform 0.18s ease-out,
			opacity 0.45s ease,
			filter 0.45s ease,
			box-shadow 0.3s ease;
	}

	.project-card.is-hovered {
		--lift: -2px;
		box-shadow: 0 26px 60px -26px rgba(9, 20, 40, 0.8);
	}

	.project-card.is-dimmed {
		opacity: 0.55;
		filter: saturate(0.55);
	}

	.card-hit {
		position: absolute;
		inset: 0;
		z-index: 2;
		border-radius: inherit;
		color: transparent;
	}

	.card-hit:focus-visible {
		outline: 2px solid #93c5fd;
		outline-offset: -4px;
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}

	/* Media */
	.card-media {
		position: absolute;
		inset: 0;
		z-index: 0;
		overflow: hidden;
		border-radius: inherit;
	}

	.shot {
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0;
		transform: scale(1.005);
		transition:
			opacity 0.55s ease,
			transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.shot.is-active {
		opacity: 1;
	}

	.project-card.is-hovered .shot.is-active {
		transform: scale(1.07);
	}

	.fallback {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		gap: 0.55rem;
		padding: 1.25rem;
		background:
			radial-gradient(120% 100% at 18% 0%, rgba(75, 184, 250, 0.55), transparent 62%),
			linear-gradient(135deg, #10203b 0%, #1c3a66 46%, #2c5ead 100%);
	}

	.fallback::before {
		content: attr(data-initial);
		position: absolute;
		top: -0.12em;
		right: 0.5rem;
		font-family: 'Instrument Serif', Georgia, serif;
		font-size: 9rem;
		line-height: 0.8;
		color: rgba(255, 255, 255, 0.12);
	}

	.sk {
		display: block;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.16);
	}

	.sk-line {
		width: 40%;
		height: 9px;
	}

	.sk-wide {
		width: 62%;
	}

	.sk-block {
		width: 74%;
		height: 34px;
		border-radius: 10px;
		background: rgba(255, 255, 255, 0.1);
		border: 1px solid rgba(255, 255, 255, 0.1);
	}

	.spotlight {
		position: absolute;
		inset: 0;
		background: radial-gradient(
			340px circle at var(--mx, 50%) var(--my, 50%),
			rgba(255, 255, 255, 0.24),
			transparent 72%
		);
		opacity: 0;
		transition: opacity 0.3s ease;
		pointer-events: none;
	}

	.project-card.is-hovered .spotlight {
		opacity: 1;
	}

	.scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			to top,
			rgba(7, 12, 24, 0.95) 0%,
			rgba(7, 12, 24, 0.8) 28%,
			rgba(7, 12, 24, 0.52) 52%,
			rgba(7, 12, 24, 0.16) 72%,
			rgba(7, 12, 24, 0) 88%
		);
	}

	/* Top row */
	.card-top {
		position: absolute;
		top: 1rem;
		left: 1rem;
		right: 1rem;
		z-index: 3;
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.75rem;
		pointer-events: none;
	}

	.badge {
		display: inline-flex;
		align-items: center;
		gap: 0.42rem;
		padding: 0.38rem 0.72rem;
		border-radius: 999px;
		background: rgba(8, 14, 26, 0.44);
		border: 1px solid rgba(255, 255, 255, 0.18);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		font-size: 0.64rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: #fff;
	}

	.dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: #4ade80;
		box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.18);
	}

	.badge-icon {
		display: block;
		opacity: 0.9;
	}

	.ext {
		pointer-events: auto;
		display: grid;
		place-items: center;
		flex: none;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		background: rgba(8, 14, 26, 0.44);
		border: 1px solid rgba(255, 255, 255, 0.22);
		color: #fff;
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		text-decoration: none;
		opacity: 0.72;
		transform: rotate(-45deg) scale(0.88);
		transition:
			transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1),
			opacity 0.3s ease,
			background 0.2s ease;
	}

	.project-card.is-hovered .ext,
	.project-card:focus-within .ext {
		opacity: 1;
		transform: rotate(0) scale(1);
		background: rgba(8, 14, 26, 0.62);
	}

	.ext:hover {
		background: rgba(8, 14, 26, 0.78);
	}

	.ext:focus-visible {
		outline: 2px solid #93c5fd;
		outline-offset: 2px;
	}

	.ext--static {
		opacity: 0.78;
		transform: none;
		pointer-events: none;
	}

	/* Bottom */
	.card-body {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 1;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		padding: 1.1rem 1.15rem 1.15rem;
		pointer-events: none;
	}

	.reveal {
		max-height: 0;
		opacity: 0;
		transform: translateY(10px);
		overflow: hidden;
		transition:
			max-height 0.5s cubic-bezier(0.16, 1, 0.3, 1),
			opacity 0.35s ease,
			transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.project-card.is-hovered .reveal,
	.project-card:focus-within .reveal {
		max-height: 160px;
		opacity: 1;
		transform: none;
	}

	.desc {
		margin: 0 0 0.55rem;
		font-size: 0.78rem;
		line-height: 1.5;
		color: rgba(255, 255, 255, 0.84);
		display: -webkit-box;
		line-clamp: 2;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.32rem;
		list-style: none;
		margin: 0 0 0.65rem;
		padding: 0;
	}

	.chip {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0.2rem 0.46rem;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.12);
		border: 1px solid rgba(255, 255, 255, 0.16);
		font-size: 0.6rem;
		font-weight: 500;
		line-height: 1.1;
		color: rgba(255, 255, 255, 0.92);
	}

	.chip-icon {
		flex: none;
		width: 10px;
		height: 10px;
		background-color: rgba(255, 255, 255, 0.92);
		-webkit-mask-image: var(--icon);
		mask-image: var(--icon);
		-webkit-mask-repeat: no-repeat;
		mask-repeat: no-repeat;
		-webkit-mask-position: center;
		mask-position: center;
		-webkit-mask-size: contain;
		mask-size: contain;
	}

	.name {
		margin: 0;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: clamp(1.1rem, 1.5vw, 1.4rem);
		line-height: 1.08;
		letter-spacing: -0.015em;
		color: #fff;
		text-wrap: balance;
	}

	.is-featured .name {
		font-size: clamp(1.55rem, 2.6vw, 2.2rem);
	}

	.subtitle {
		margin: 0.1rem 0 0;
		font-size: 0.72rem;
		line-height: 1.35;
		color: rgba(255, 255, 255, 0.68);
	}

	.is-featured .subtitle {
		font-size: 0.8rem;
	}

	.is-featured .desc {
		font-size: 0.84rem;
	}

	@media (max-width: 520px) {
		.project-card {
			border-radius: 18px;
		}

		.reveal {
			max-height: 220px;
			opacity: 1;
			transform: none;
			transition: none;
		}

		.desc {
			font-size: 0.82rem;
		}

		.ext {
			opacity: 1;
			transform: none;
		}

		.is-featured .name {
			font-size: clamp(1.35rem, 6.4vw, 1.75rem);
		}
	}

	/* Touch devices: no hover-only information, no tilt. */
	@media (hover: none) {
		.reveal {
			max-height: 220px;
			opacity: 1;
			transform: none;
			transition: none;
		}

		.ext {
			opacity: 1;
			transform: none;
		}

		.spotlight {
			display: none;
		}

		.project-card {
			transform: none;
		}

		.scrim {
			background: linear-gradient(
				to top,
				rgba(7, 12, 24, 0.97) 0%,
				rgba(7, 12, 24, 0.86) 44%,
				rgba(7, 12, 24, 0.42) 68%,
				rgba(7, 12, 24, 0) 92%
			);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.project-card {
			transform: none;
			transition:
				opacity 0.2s ease,
				filter 0.2s ease;
		}

		.shot {
			transition: opacity 0.2s ease;
		}

		.reveal {
			transition: none;
		}

		.ext {
			transition: none;
		}
	}
</style>
