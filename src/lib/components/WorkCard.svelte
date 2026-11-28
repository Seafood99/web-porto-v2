<script lang="ts">
	import type { Project } from '$lib/data';
	import TechStack from '$lib/components/TechStack.svelte';

	let { project, index }: { project: Project; index: number } = $props();

	let projectName = $derived(project.title.split('—')[0].trim());
	let projectRole = $derived(
		project.title.includes('—') ? project.title.split('—')[1].trim() : ''
	);
	let number = $derived(String(index + 1).padStart(2, '0'));
	let hasImages = $derived(project.images.length > 0);
	let cover = $derived(project.images[0] ?? '');
	let isPrivate = $derived(project.linkLabel === 'Private');
	let external = $derived(project.link.startsWith('http'));
</script>

<article class="project-row" class:featured={project.featured}>
	<span class="row-number" aria-hidden="true">{number}</span>

	<div class="row-copy">
		<p class="row-eyebrow">
			<span>{project.linkLabel}</span>
			{#if project.featured}<span class="row-featured">Featured</span>{/if}
		</p>

		<h2 class="row-title">
			<a href="/projects/{project.slug}/">{projectName}</a>
		</h2>
		{#if projectRole}
			<p class="row-role">{projectRole}</p>
		{/if}

		<p class="row-desc">{project.desc}</p>

		<TechStack tags={project.tags} />

		<div class="row-actions">
			<a class="row-cta" href="/projects/{project.slug}/">
				Read case study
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

			<a
				class="row-ext"
				href={project.link}
				target={isPrivate ? undefined : external ? '_blank' : undefined}
				rel={isPrivate ? undefined : external ? 'noopener noreferrer' : undefined}
			>
				{isPrivate ? 'Inquire about this project' : project.linkLabel}
				<svg
					width="13"
					height="13"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M7 17l9.2-9.2M17 17V7H7" />
				</svg>
			</a>
		</div>
	</div>

	{#if hasImages}
		<a
			class="row-media"
			href="/projects/{project.slug}/"
			aria-label="View the {projectName} case study"
		>
			<img
				src={cover}
				alt="{projectName} interface screenshot"
				loading="lazy"
				decoding="async"
			/>
			<span class="media-arrow" aria-hidden="true">
				<svg
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<line x1="5" y1="12" x2="19" y2="12" />
					<polyline points="13 6 19 12 13 18" />
				</svg>
			</span>
		</a>
	{:else}
		<div class="row-plate" aria-hidden="true">
			<span class="plate-mark">{projectName.charAt(0)}</span>
			<span class="plate-foot">
				<span>Private build</span>
				<span>{number}</span>
			</span>
		</div>
	{/if}
</article>

<style>
	.project-row {
		position: relative;
		display: grid;
		grid-template-columns: 3.5rem minmax(0, 1fr) minmax(0, 1.05fr);
		gap: clamp(1.5rem, 3vw, 3rem);
		align-items: start;
		padding: clamp(2.25rem, 4vw, 3.5rem) 0;
		border-top: 1px solid var(--border-light);
	}

	.row-number {
		padding-top: 0.55rem;
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: 0.12em;
		color: var(--text-muted);
		font-variant-numeric: tabular-nums;
	}

	.row-copy {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		min-width: 0;
	}

	.row-eyebrow {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		margin: 0;
		font-size: 0.68rem;
		font-weight: 600;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		color: var(--blue-700);
	}
	:global(html.dark) .row-eyebrow {
		color: var(--blue-400);
	}

	.row-featured {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--text-muted);
	}
	.row-featured::before {
		content: '';
		width: 3px;
		height: 3px;
		border-radius: 50%;
		background: currentColor;
	}

	.row-title {
		margin: 0;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: clamp(1.85rem, 3vw, 2.65rem);
		line-height: 1.06;
		letter-spacing: -0.025em;
		color: var(--text);
		text-wrap: balance;
	}

	.row-title a {
		color: inherit;
		text-decoration: none;
		background-image: linear-gradient(currentColor, currentColor);
		background-repeat: no-repeat;
		background-position: 0 100%;
		background-size: 0% 1px;
		transition: background-size 0.35s cubic-bezier(0.16, 1, 0.3, 1), color 0.2s ease;
	}
	.row-title a:hover,
	.row-title a:focus-visible {
		background-size: 100% 1px;
		color: var(--blue-700);
	}
	:global(html.dark) .row-title a:hover,
	:global(html.dark) .row-title a:focus-visible {
		color: var(--blue-400);
	}

	.row-role {
		margin: -0.55rem 0 0;
		font-size: 0.95rem;
		font-weight: 500;
		line-height: 1.4;
		color: var(--text-muted);
	}

	.row-desc {
		margin: 0;
		max-width: 46ch;
		font-size: 0.98rem;
		line-height: 1.65;
		color: var(--text-muted);
	}

	.row-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1.35rem;
		margin-top: 0.25rem;
	}

	.row-cta,
	.row-ext {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 44px;
		font-size: 0.85rem;
		font-weight: 600;
		text-decoration: none;
		transition: color 0.2s ease;
	}

	.row-cta {
		position: relative;
		color: var(--text);
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 4px;
		text-decoration-color: color-mix(in srgb, currentColor 30%, transparent);
	}
	.row-cta:hover,
	.row-cta:focus-visible {
		text-decoration-color: currentColor;
	}
	.row-cta svg {
		transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.row-cta:hover,
	.row-cta:focus-visible {
		color: var(--blue-700);
	}
	.row-cta:hover svg,
	.row-cta:focus-visible svg {
		transform: translateX(3px);
	}
	:global(html.dark) .row-cta:hover,
	:global(html.dark) .row-cta:focus-visible {
		color: var(--blue-400);
	}

	.row-ext {
		color: var(--text-muted);
	}
	.row-ext svg {
		transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.row-ext:hover,
	.row-ext:focus-visible {
		color: var(--blue-700);
	}
	.row-ext:hover svg,
	.row-ext:focus-visible svg {
		transform: translate(2px, -2px);
	}
	:global(html.dark) .row-ext:hover,
	:global(html.dark) .row-ext:focus-visible {
		color: var(--blue-400);
	}

	/* Media */
	.row-media {
		position: relative;
		display: block;
		aspect-ratio: 16 / 11;
		border-radius: 18px;
		overflow: hidden;
		border: 1px solid var(--border-light);
		background: var(--blue-100);
		box-shadow: var(--shadow-aceternity);
		isolation: isolate;
		transition:
			transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
			border-color 0.3s ease,
			box-shadow 0.3s ease;
	}

	.row-media img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.media-arrow {
		position: absolute;
		right: 1rem;
		bottom: 1rem;
		display: grid;
		place-items: center;
		width: 42px;
		height: 42px;
		border-radius: 50%;
		background: color-mix(in srgb, var(--bg-card) 92%, transparent);
		color: var(--blue-700);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		opacity: 0;
		transform: translateY(6px);
		transition:
			opacity 0.25s ease,
			transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
	}

	@media (hover: hover) and (pointer: fine) {
		.row-media:hover {
			transform: translateY(-2px);
			border-color: var(--border);
			box-shadow: 0 18px 42px -16px var(--shadow-hover);
		}
		.row-media:hover img {
			transform: scale(1.03);
		}
		.row-media:hover .media-arrow,
		.row-media:focus-visible .media-arrow {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.row-media:focus-visible,
	.row-title a:focus-visible,
	.row-cta:focus-visible,
	.row-ext:focus-visible {
		outline: 2px solid var(--blue-500);
		outline-offset: 3px;
		border-radius: 4px;
	}

	.row-media:focus-visible {
		border-radius: 18px;
	}

	/* Plate for projects without screenshots */
	.row-plate {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		aspect-ratio: 16 / 11;
		padding: 1.5rem;
		border-radius: 18px;
		border: 1px solid var(--border-light);
		overflow: hidden;
		background:
			radial-gradient(
				120% 120% at 18% 8%,
				color-mix(in srgb, var(--blue-400) 20%, transparent),
				transparent 58%
			),
			color-mix(in srgb, var(--bg-card) 72%, transparent);
		box-shadow: var(--shadow-aceternity);
	}

	.plate-mark {
		font-family: 'Instrument Serif', Georgia, serif;
		font-size: clamp(5rem, 12vw, 9rem);
		line-height: 0.78;
		color: color-mix(in srgb, var(--blue-700) 26%, transparent);
	}
	:global(html.dark) .plate-mark {
		color: color-mix(in srgb, var(--blue-400) 32%, transparent);
	}

	.plate-foot {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		font-size: 0.68rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	@media (max-width: 900px) {
		.project-row {
			grid-template-columns: 2.5rem minmax(0, 1fr);
			gap: 1.25rem 1rem;
			padding: 2.5rem 0;
		}

		.row-number {
			grid-row: 1;
			padding-top: 0.35rem;
		}

		.row-copy {
			grid-column: 2;
		}

		.row-media,
		.row-plate {
			grid-column: 2;
			margin-top: 0.75rem;
		}
	}

	@media (max-width: 560px) {
		.project-row {
			grid-template-columns: 1.9rem minmax(0, 1fr);
			gap: 1rem 0.85rem;
		}

		.row-desc {
			font-size: 0.94rem;
		}

		.row-actions {
			gap: 1rem;
		}

		.row-media,
		.row-plate {
			aspect-ratio: 4 / 3;
			border-radius: 14px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.row-title a,
		.row-cta svg,
		.row-ext svg,
		.row-media,
		.row-media img,
		.media-arrow {
			transition: none;
		}
		.row-media:hover {
			transform: none;
		}
		.row-media:hover img {
			transform: none;
		}
	}
</style>
