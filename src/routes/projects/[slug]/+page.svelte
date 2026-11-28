<script lang="ts">
	import type { PageData } from './$types';
	import ScrollBack from '$lib/components/ScrollBack.svelte';
	import ScrollIndicator from '$lib/components/ScrollIndicator.svelte';
	import TechStack from '$lib/components/TechStack.svelte';
	import BrowserFrame from '$lib/components/BrowserFrame.svelte';
	import CaseSection from '$lib/components/CaseSection.svelte';
	import DecisionCard from '$lib/components/DecisionCard.svelte';
	import { projectGallery } from '$lib/gallery';

	let { data }: { data: PageData } = $props();

	let project = $derived(data.project);
	let card = $derived(data.card);
	let study = $derived(project.study);

	const unresolved = (value?: string | null) => !value || value.trim().startsWith('TODO');

	function shortTitle(title: string): string {
		return title.split('—')[0].trim();
	}

	let name = $derived(card?.name ?? shortTitle(project.title));
	let subtitle = $derived(card?.subtitle ?? '');
	let status = $derived(study?.status ?? card?.status ?? 'live');
	let statusLabel = $derived(
		status === 'live' ? 'Live' : status === 'source' ? 'Source' : 'Private'
	);

	let role = $derived(study?.role);
	let year = $derived(study?.year);

	let ctaUrl = $derived(card?.externalUrl);
	let ctaLabel = $derived(card?.externalLabel ?? project.linkLabel);
	let hostLabel = $derived(
		ctaUrl && ctaUrl.startsWith('http') ? new URL(ctaUrl).host : ''
	);
	let frameUrl = $derived(status === 'live' ? hostLabel : '');
	let linkFactLabel = $derived(
		status === 'live' ? 'Live' : status === 'source' ? 'Source' : 'Link'
	);

	let overview = $derived(study?.overview || project.caseStudy || project.desc);
	let challenge = $derived(study?.challenge);
	let features = $derived(study?.features ?? []);
	let decisions = $derived(study?.decisions ?? []);
	let architecture = $derived(study?.architecture);
	let outcome = $derived(study?.outcome);

	let gallery = $derived(projectGallery(project));
	let cover = $derived(gallery[0]);
	let screenshots = $derived(gallery.slice(0, 2));

	let metaParts = $derived(
		[role, year, statusLabel].filter((part): part is string => !unresolved(part))
	);

	type TocItem = { id: string; label: string };

	let toc = $derived(
		[
			{ id: 'overview', label: 'Overview' },
			features.length > 0 ? { id: 'build', label: 'What I built' } : null,
			decisions.length > 0 ? { id: 'decisions', label: 'Key decisions' } : null,
			architecture ? { id: 'deploy', label: 'Deploy' } : null,
			screenshots.length > 0 ? { id: 'screenshots', label: 'Screenshots' } : null
		].filter((item): item is TocItem => item !== null)
	);
</script>

<svelte:head>
	<title>{name} — Dawam Amali</title>
	<meta name="description" content={project.desc} />
</svelte:head>

<ScrollBack prevRoute="/projects/" prevLabel="Projects" />

<main class="case-page">
	<div class="case-wrap">
		<a href="/projects/" class="back">&larr; Back to projects</a>

		<figure class="cover">
			<BrowserFrame
				src={cover?.src ?? ''}
				alt="{name} interface"
				width={cover?.w ?? 800}
				height={cover?.h ?? 412}
				url={frameUrl}
				transitionName={`project-cover-${project.slug}`}
				initial={name.charAt(0)}
				eager
			/>
		</figure>

		<header class="case-head">
			<div class="title-row">
				<h1 class="title">{name}</h1>
				{#if ctaUrl}
					<a class="visit" href={ctaUrl} target="_blank" rel="noopener noreferrer">
						{ctaLabel}
						<svg
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M7 17l9.2-9.2M17 17V7H7" />
						</svg>
					</a>
				{/if}
			</div>

			{#if subtitle}
				<p class="subtitle">{subtitle}</p>
			{/if}

			<div class="meta" aria-label="Project summary">
				{#each metaParts as part, i (part)}
					{#if i > 0}<span class="sep" aria-hidden="true">·</span>{/if}
					<span class="meta-item">{part}</span>
				{/each}
				{#if metaParts.length > 0 && project.tags.length > 0}
					<span class="sep" aria-hidden="true">·</span>
				{/if}
				<TechStack tags={project.tags} />
			</div>
		</header>

		<div class="case-grid">
			<aside class="side">
				<div class="side-block">
					<h2 class="side-title">Facts</h2>
					<dl class="facts">
						{#if !unresolved(role)}
							<div class="fact">
								<dt>Role</dt>
								<dd>{role}</dd>
							</div>
						{/if}
						{#if !unresolved(year)}
							<div class="fact">
								<dt>Year</dt>
								<dd>{year}</dd>
							</div>
						{/if}
						<div class="fact">
							<dt>Status</dt>
							<dd>{statusLabel}</dd>
						</div>
						{#if hostLabel}
							<div class="fact">
								<dt>{linkFactLabel}</dt>
								<dd>
									<a class="fact-link" href={ctaUrl} target="_blank" rel="noopener noreferrer"
										>{hostLabel}</a
									>
								</dd>
							</div>
						{/if}
					</dl>
				</div>

				{#if project.tags.length > 0}
					<div class="side-block">
						<h2 class="side-title">Stack</h2>
						<TechStack tags={project.tags} />
					</div>
				{/if}

				{#if toc.length > 0}
					<nav class="side-block toc" aria-label="On this page">
						<h2 class="side-title">On this page</h2>
						<ul>
							{#each toc as item (item.id)}
								<li><a href="#{item.id}">{item.label}</a></li>
							{/each}
						</ul>
					</nav>
				{/if}
			</aside>

			<div class="content">
				<CaseSection id="overview" title="Overview">
					<p class="prose">{overview}</p>
					{#if !unresolved(challenge)}
						<p class="prose">{challenge}</p>
					{/if}
					{#if !unresolved(outcome)}
						<p class="prose">{outcome}</p>
					{/if}
				</CaseSection>

				{#if features.length > 0}
					<CaseSection id="build" title="What I built">
						<ul class="features">
							{#each features as feature, i (feature.title)}
								<li class="feature stagger" style={`--i:${i}`}>
									<h3>{feature.title}</h3>
									<p>{feature.text}</p>
								</li>
							{/each}
						</ul>
					</CaseSection>
				{/if}

				{#if decisions.length > 0}
					<CaseSection id="decisions" title="Key decisions">
						<div class="decisions">
							{#each decisions as decision, i (decision.decision)}
								<DecisionCard
									decision={decision.decision}
									why={decision.why}
									tradeoff={decision.tradeoff}
									index={i}
								/>
							{/each}
						</div>
					</CaseSection>
				{/if}

				{#if architecture}
					<CaseSection id="deploy" title="Deploy">
						<div class="deploy">
							<p class="prose">{architecture.text}</p>
							{#if architecture.diagramSrc}
								<BrowserFrame
									src={architecture.diagramSrc}
									alt="{name} deployment diagram"
									width={800}
									height={412}
								/>
							{/if}
						</div>
					</CaseSection>
				{/if}

				{#if screenshots.length > 0}
					<CaseSection id="screenshots" title="Screenshots">
						<div class="shots">
							{#each screenshots as shot, i (shot.src)}
								<BrowserFrame
									src={shot.src}
									alt="{name} screenshot {i + 1}"
									width={shot.w}
									height={shot.h}
									url={frameUrl}
								/>
							{/each}
						</div>
					</CaseSection>
				{/if}
			</div>
		</div>
	</div>

	<ScrollIndicator
		nextRoute={data.next ? `/projects/${data.next.slug}/` : '/projects/'}
		nextLabel={data.next ? data.next.name : 'All projects'}
		kicker={data.next ? 'Next project' : 'Back to'}
	/>
</main>

<style>
	.case-page {
		position: relative;
		z-index: 1;
		min-height: 100svh;
	}

	/* Edge-less scrim so the shader stays visible without hurting text contrast. */
	.case-page::before {
		content: '';
		position: fixed;
		z-index: -1;
		inset: 0;
		pointer-events: none;
		background: radial-gradient(
			115% 90% at 42% 30%,
			color-mix(in srgb, var(--bg) 90%, transparent) 0%,
			color-mix(in srgb, var(--bg) 84%, transparent) 34%,
			color-mix(in srgb, var(--bg) 62%, transparent) 62%,
			color-mix(in srgb, var(--bg) 28%, transparent) 84%,
			transparent 100%
		);
	}

	.case-wrap {
		max-width: 1120px;
		margin: 0 auto;
		padding: 5rem 2rem 5rem;
	}

	.back {
		display: inline-flex;
		align-items: center;
		min-height: 40px;
		margin-bottom: 1.25rem;
		font-size: 0.85rem;
		color: var(--text-muted);
		text-decoration: none;
		transition: color 0.2s ease;
	}
	.back:hover,
	.back:focus-visible {
		color: var(--blue-700);
	}
	:global(html.dark) .back:hover {
		color: var(--blue-400);
	}

	/* Cover */
	.cover {
		margin: 0 0 1.75rem;
	}

	/* Head */
	.case-head {
		margin-bottom: 2rem;
	}

	.title-row {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.25rem;
		flex-wrap: wrap;
	}

	.title {
		margin: 0;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: clamp(1.9rem, 4vw, 3rem);
		line-height: 1.02;
		letter-spacing: -0.025em;
		color: var(--text);
		text-wrap: balance;
	}

	.visit {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		flex: none;
		min-height: 42px;
		padding: 0.6rem 1.15rem;
		border-radius: 999px;
		background: var(--blue-700);
		color: #fff;
		font-size: 0.85rem;
		font-weight: 600;
		text-decoration: none;
		box-shadow: 0 4px 12px -2px var(--shadow-hover);
		transition:
			background 0.2s ease,
			transform 0.2s ease,
			box-shadow 0.2s ease;
	}
	.visit:hover {
		background: var(--blue-500);
		transform: translateY(-2px);
		box-shadow: 0 8px 20px -4px var(--shadow-hover);
	}
	.visit svg {
		transition: transform 0.2s ease;
	}
	.visit:hover svg {
		transform: translate(2px, -2px);
	}
	.visit:focus-visible {
		outline: 2px solid var(--blue-500);
		outline-offset: 3px;
	}

	.subtitle {
		margin: 0.5rem 0 0;
		font-size: clamp(0.95rem, 1.2vw, 1.05rem);
		line-height: 1.5;
		color: var(--text-muted);
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.55rem;
		margin-top: 1rem;
		font-size: 0.85rem;
		color: var(--text-muted);
	}
	.meta-item {
		font-weight: 500;
		color: var(--text);
	}
	.sep {
		color: var(--text-muted);
		opacity: 0.55;
	}

	/* Grid */
	.case-grid {
		display: grid;
		grid-template-columns: minmax(0, 230px) minmax(0, 1fr);
		gap: clamp(2rem, 5vw, 4rem);
		align-items: start;
		padding-top: 2rem;
		border-top: 1px solid var(--border-light);
	}

	.side {
		position: sticky;
		top: 6.5rem;
		display: flex;
		flex-direction: column;
		gap: 1.75rem;
	}

	.side-title {
		margin: 0 0 0.7rem;
		font-size: 0.66rem;
		font-weight: 600;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	.facts {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
		margin: 0;
	}
	.fact dt {
		margin: 0;
		font-size: 0.62rem;
		font-weight: 600;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	.fact dd {
		margin: 0.15rem 0 0;
		font-size: 0.88rem;
		line-height: 1.4;
		color: var(--text);
	}
	.fact-link {
		color: var(--blue-700);
		text-decoration: none;
		word-break: break-word;
	}
	:global(html.dark) .fact-link {
		color: var(--blue-400);
	}
	.fact-link:hover {
		text-decoration: underline;
	}

	.toc ul {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.toc a {
		font-size: 0.88rem;
		color: var(--text-muted);
		text-decoration: none;
		transition:
			color 0.2s ease,
			padding-left 0.2s ease;
	}
	.toc a:hover,
	.toc a:focus-visible {
		color: var(--blue-700);
		padding-left: 0.25rem;
	}
	:global(html.dark) .toc a:hover {
		color: var(--blue-400);
	}

	.content {
		min-width: 0;
	}

	.prose {
		margin: 0;
		font-size: 0.98rem;
		line-height: 1.8;
		color: var(--text-muted);
	}
	.prose + .prose {
		margin-top: 1rem;
	}

	/* What I built */
	.features {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.feature {
		padding: 1.15rem 1.25rem;
		border: 1px solid var(--border-light);
		border-radius: 14px;
		background: var(--bg-card);
		box-shadow: 0 2px 8px var(--shadow);
		transition:
			transform 0.25s ease,
			border-color 0.25s ease,
			box-shadow 0.25s ease;
	}
	.feature:hover {
		transform: translateY(-2px);
		border-color: var(--blue-500);
		box-shadow: 0 10px 24px -10px var(--shadow-hover);
	}
	.feature h3 {
		margin: 0 0 0.35rem;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: 1.08rem;
		line-height: 1.25;
		letter-spacing: -0.01em;
		color: var(--text);
		text-wrap: balance;
	}
	.feature p {
		margin: 0;
		font-size: 0.85rem;
		line-height: 1.6;
		color: var(--text-muted);
	}

	.decisions {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.deploy {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.shots {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	@media (max-width: 900px) {
		.case-grid {
			grid-template-columns: 1fr;
			gap: 2rem;
		}
		.side {
			position: static;
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 1.5rem;
			padding-bottom: 1.5rem;
			border-bottom: 1px solid var(--border-light);
		}
		.toc {
			grid-column: 1 / -1;
		}
	}

	@media (max-width: 640px) {
		.case-wrap {
			padding: 6rem 1.25rem 3.5rem;
		}
		.title-row {
			align-items: flex-start;
			flex-direction: column;
			gap: 1rem;
		}
		.visit {
			width: 100%;
			justify-content: center;
		}
		.features {
			grid-template-columns: 1fr;
		}
		.side {
			grid-template-columns: 1fr;
		}
		.toc {
			grid-column: auto;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.feature,
		.toc a,
		.visit {
			transition: none;
		}
	}
</style>
