<script>
	import { CardPreview, EmptyState } from '$lib';

	let { data, form } = $props();
	const cards = $derived(data.cards ?? []);
	const stats = $derived(
		data.stats ?? { total: 0, legendary: 0, topRating: 0, avgRating: 0 }
	);
	const actionMessage = $derived(form?.message);
	const actionSuccess = $derived(form?.success);
</script>

<section class="hero">
	<div>
		<p class="eyebrow">TopKicks Control</p>
		<h1>Verwalte deine Top-Kicks Karten schnell und klar.</h1>
		<p class="lede">
			Sammle, analysiere und kuratiere deine besten Street-Soccer Karten mit Sofort-Persistenz in
			MongoDB. Erfasse neue Karten, halte Ratings aktuell und behalte seltene Drops im Blick.
		</p>

		<div class="hero-actions">
			<a class="primary" href="/cards/new">Neue Karte anlegen</a>
			<a class="ghost" href="/api/cards" target="_blank">API Endpoint ansehen</a>
		</div>
	</div>

	<div class="hero-panel">
		<p class="eyebrow">Live Snapshot</p>
		<div class="stat-block">
			<span>Karten gesamt</span>
			<strong>{stats.total}</strong>
		</div>
		<div class="stat-row">
			<div>
				<span>Ø Rating</span>
				<strong>{stats.avgRating}</strong>
			</div>
			<div>
				<span>Top Rating</span>
				<strong>{stats.topRating}</strong>
			</div>
			<div>
				<span>Legendary</span>
				<strong>{stats.legendary}</strong>
			</div>
		</div>
		<p class="hint">Zahlen aktualisieren sich mit jedem CRUD Schritt.</p>
	</div>
</section>

{#if actionMessage}
	<div class={`banner ${actionSuccess ? 'success' : 'warning'}`}>
		{actionMessage}
	</div>
{/if}

<section class="section">
	<div class="section-head">
		<div>
			<p class="eyebrow">Sammlung</p>
			<h2>Alle Karten</h2>
			<p class="muted">Bearbeite Ratings, passe Notizen an oder lösche nicht mehr relevante Karten.</p>
		</div>
		<a class="ghost" href="/cards/new">+ Karte hinzufügen</a>
	</div>

	{#if cards.length === 0}
		<EmptyState
			title="Noch keine Karten"
			description="Starte mit deiner ersten TopKicks Karte. Der Katalog füllt sich dynamisch."
		>
			<a class="primary" href="/cards/new">Jetzt anlegen</a>
		</EmptyState>
	{:else}
		<div class="grid">
			{#each cards as card}
				<CardPreview {card}>
					<a class="ghost" href={`/cards/${card.id}`}>Bearbeiten</a>
					<form method="post" action="?/delete">
						<input type="hidden" name="id" value={card.id} />
						<button class="danger" type="submit">Löschen</button>
					</form>
				</CardPreview>
			{/each}
		</div>
	{/if}
</section>

<style>
	.hero {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 1.25rem;
		align-items: center;
		margin-bottom: 1.25rem;
	}

	h1 {
		font-size: clamp(1.8rem, 3vw, 2.4rem);
		margin: 0.25rem 0 0.5rem;
	}

	.lede {
		color: #c2cada;
		margin: 0 0 0.85rem 0;
		line-height: 1.5;
	}

	.eyebrow {
		text-transform: uppercase;
		letter-spacing: 0.08em;
		font-size: 0.78rem;
		color: #7ea0ff;
		margin: 0;
	}

	.hero-actions {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
		align-items: center;
	}

	.primary {
		background: linear-gradient(135deg, #6cf8bf, #5dd8ff);
		color: #0b0f18;
		padding: 0.9rem 1.3rem;
		border-radius: 12px;
		text-decoration: none;
		font-weight: 700;
		box-shadow: 0 12px 30px rgba(108, 248, 191, 0.25);
		border: none;
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}

	.ghost {
		border: 1px solid rgba(255, 255, 255, 0.18);
		color: #dfe6f7;
		padding: 0.85rem 1.1rem;
		border-radius: 12px;
		text-decoration: none;
		font-weight: 600;
		background: rgba(255, 255, 255, 0.02);
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}

	.hero-panel {
		background: radial-gradient(circle at 10% 10%, rgba(108, 248, 191, 0.12), transparent 30%),
			radial-gradient(circle at 80% 0%, rgba(93, 216, 255, 0.12), transparent 35%),
			rgba(255, 255, 255, 0.03);
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 16px;
		padding: 1rem;
		box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.03), 0 20px 60px rgba(0, 0, 0, 0.25);
	}

	.stat-block {
		margin: 0.5rem 0;
	}

	.stat-block span {
		display: block;
		color: #9cb3ce;
		font-size: 0.85rem;
	}

	.stat-block strong {
		font-size: 2.4rem;
	}

	.stat-row {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
		gap: 0.5rem;
	}

	.stat-row div {
		background: rgba(255, 255, 255, 0.03);
		border: 1px solid rgba(255, 255, 255, 0.05);
		border-radius: 12px;
		padding: 0.65rem 0.8rem;
	}

	.stat-row span {
		display: block;
		color: #8fa1bb;
		font-size: 0.8rem;
	}

	.stat-row strong {
		font-size: 1.4rem;
	}

	.hint {
		color: #8ea4c0;
		margin: 0.35rem 0 0;
		font-size: 0.9rem;
	}

	.section {
		margin-top: 1.5rem;
	}

	.section-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
	}

	h2 {
		margin: 0.25rem 0 0.2rem;
	}

	.muted {
		color: #99abc5;
		margin: 0;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
		gap: 1rem;
		margin-top: 1rem;
	}

	form {
		margin: 0;
	}

	button.danger {
		border: 1px solid rgba(255, 104, 75, 0.6);
		color: #ff8a6c;
		background: rgba(255, 104, 75, 0.06);
		padding: 0.55rem 0.85rem;
		border-radius: 10px;
		font-weight: 700;
		cursor: pointer;
	}

	.banner {
		margin: 0 0 1rem 0;
		padding: 0.8rem 1rem;
		border-radius: 12px;
		border: 1px solid rgba(255, 255, 255, 0.18);
	}

	.banner.warning {
		background: rgba(255, 166, 77, 0.08);
		border-color: rgba(255, 166, 77, 0.35);
		color: #ffd5a8;
	}

	.banner.success {
		background: rgba(108, 248, 191, 0.08);
		border-color: rgba(108, 248, 191, 0.35);
		color: #d2ffe8;
	}
</style>
