<script lang="ts">
	let {
		decision,
		why,
		tradeoff,
		index = 0
	}: {
		decision: string;
		why: string;
		tradeoff: string;
		index?: number;
	} = $props();

	let whyTodo = $derived(why.trim().startsWith('TODO'));
	let tradeoffTodo = $derived(tradeoff.trim().startsWith('TODO'));
</script>

<article class="decision-card stagger" style={`--i:${index}`}>
	<p class="label">Decision</p>
	<h3>{decision}</h3>
	<dl>
		<div>
			<dt>Why</dt>
			<dd class:todo={whyTodo}>{why}</dd>
		</div>
		<div>
			<dt>Trade-off</dt>
			<dd class:todo={tradeoffTodo}>{tradeoff}</dd>
		</div>
	</dl>
</article>

<style>
	.decision-card {
		padding: 1.2rem 1.3rem;
		border: 1px solid var(--border-light);
		border-radius: 14px;
		background: var(--bg-card);
		box-shadow: 0 2px 8px var(--shadow);
	}

	.label {
		margin: 0 0 0.35rem;
		font-size: 0.62rem;
		font-weight: 600;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--blue-700);
	}
	:global(html.dark) .label {
		color: var(--blue-400);
	}

	h3 {
		margin: 0 0 0.85rem;
		font-family: 'Instrument Serif', Georgia, serif;
		font-weight: 400;
		font-size: 1.2rem;
		line-height: 1.25;
		letter-spacing: -0.01em;
		color: var(--text);
		text-wrap: balance;
	}

	dl {
		display: grid;
		gap: 0.7rem;
		margin: 0;
	}

	dt {
		font-size: 0.62rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	dd {
		margin: 0.15rem 0 0;
		font-size: 0.88rem;
		line-height: 1.6;
		color: var(--text-muted);
	}

	dd.todo {
		font-style: italic;
		color: color-mix(in srgb, var(--text-muted) 76%, transparent);
	}
</style>
