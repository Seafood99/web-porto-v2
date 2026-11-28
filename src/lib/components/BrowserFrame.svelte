<script lang="ts">
	let {
		src = '',
		alt = '',
		width = 800,
		height = 412,
		url = '',
		eager = false,
		transitionName = '',
		initial = '',
		fixedHeight = 0
	}: {
		src?: string;
		alt?: string;
		width?: number;
		height?: number;
		url?: string;
		eager?: boolean;
		transitionName?: string;
		initial?: string;
		/** When set, the viewport uses this height instead of the image's ratio. */
		fixedHeight?: number;
	} = $props();
</script>

<div class="browser-frame">
	<div class="bar" aria-hidden="true">
		<span class="dots"><span></span><span></span><span></span></span>
		<span class="url">{url}</span>
		<span class="spacer"></span>
	</div>

	<div
		class="viewport"
		class:fixed={fixedHeight > 0}
		style={`${fixedHeight > 0 ? `--frame-h:${fixedHeight}px;` : `aspect-ratio:${width}/${height};`}${transitionName ? `view-transition-name:${transitionName};` : ''}`}
	>
		{#if src}
			<img
				{src}
				{alt}
				{width}
				{height}
				loading={eager ? 'eager' : 'lazy'}
				decoding="async"
				fetchpriority={eager ? 'high' : 'auto'}
			/>
		{:else}
			<div class="fallback" aria-hidden="true" data-initial={initial}>
				<span class="sk sk-wide"></span>
				<span class="sk"></span>
				<span class="sk sk-block"></span>
			</div>
		{/if}
	</div>
</div>

<style>
	.browser-frame {
		overflow: hidden;
		border-radius: 16px;
		border: 1px solid var(--border-light);
		background: var(--bg-card);
		box-shadow: 0 24px 60px -34px rgba(9, 20, 40, 0.55);
	}

	.bar {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		height: 36px;
		padding: 0 0.85rem;
		background: color-mix(in srgb, var(--bg-card) 84%, var(--text) 4%);
		border-bottom: 1px solid var(--border-light);
	}

	.dots {
		display: flex;
		flex: none;
		gap: 5px;
		width: 34px;
	}

	.dots span {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--border);
	}

	.dots span:nth-child(1) {
		background: #ff5f57;
	}
	.dots span:nth-child(2) {
		background: #febc2e;
	}
	.dots span:nth-child(3) {
		background: #28c840;
	}

	.url {
		flex: 1;
		overflow: hidden;
		padding: 0.2rem 0.7rem;
		border-radius: 999px;
		background: color-mix(in srgb, var(--bg) 62%, transparent);
		color: var(--text-muted);
		font-size: 0.66rem;
		line-height: 1.2;
		text-align: center;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.spacer {
		flex: none;
		width: 34px;
	}

	.viewport {
		position: relative;
		overflow: hidden;
		background: #0b1424;
	}

	.viewport.fixed {
		height: var(--frame-h);
	}

	.viewport img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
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
		width: 40%;
		height: 9px;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.16);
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

	@media (max-width: 640px) {
		.browser-frame {
			border-radius: 12px;
		}

		.bar {
			height: 30px;
			padding: 0 0.65rem;
		}

		.viewport.fixed {
			height: 220px;
		}
	}
</style>
