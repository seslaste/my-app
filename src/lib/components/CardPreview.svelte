<script>
	import RarityBadge from './RarityBadge.svelte';

	let { card, children } = $props();
</script>

<article class="card" data-rarity={card.rarity}>
	<header>
		<div>
			<p class="eyebrow">{card.club}</p>
			<h3>{card.name}</h3>
			<p class="position">{card.position}</p>
		</div>
		<RarityBadge rarity={card.rarity} />
	</header>

	<div class="rating">
		<span>Rating</span>
		<strong>{card.rating}</strong>
	</div>

	<p class="notes">{card.notes || 'Keine Notizen hinterlegt.'}</p>

	<div class="meta">
		<span class="chip">ID {card.id}</span>
	</div>

	<div class="actions">
		{@render children?.()}
	</div>
</article>

<style>
	.card {
		display: grid;
		gap: 0.75rem;
		padding: 1rem;
		border-radius: 16px;
		border: 1px solid rgba(255, 255, 255, 0.08);
		background: linear-gradient(145deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.28);
		position: relative;
		overflow: hidden;
	}

	.card::before {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.08), transparent 40%);
		pointer-events: none;
	}

	header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.eyebrow {
		letter-spacing: 0.08em;
		text-transform: uppercase;
		font-size: 0.7rem;
		color: #7ea0ff;
		margin: 0 0 0.2rem 0;
	}

	h3 {
		margin: 0;
		font-size: 1.25rem;
	}

	.position {
		margin: 0.1rem 0 0;
		color: #aab4c6;
	}

	.rating {
		display: flex;
		align-items: center;
		gap: 0.45rem;
	}

	.rating span {
		text-transform: uppercase;
		font-size: 0.75rem;
		color: #9cb3ce;
		letter-spacing: 0.04em;
	}

	.rating strong {
		font-size: 2rem;
		color: #6cf8bf;
	}

	.notes {
		margin: 0;
		color: #cfd7e8;
		line-height: 1.4;
	}

	.meta {
		display: flex;
		gap: 0.5rem;
		flex-wrap: wrap;
	}

	.chip {
		font-size: 0.75rem;
		padding: 0.35rem 0.7rem;
		border-radius: 999px;
		border: 1px dashed rgba(255, 255, 255, 0.2);
		color: #8fa1bb;
	}

	.actions {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 0.4rem;
		flex-wrap: wrap;
	}
</style>
