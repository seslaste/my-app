<script>
	let {
		title = 'Noch keine Karten',
		description = 'Lege deine erste TopKicks-Karte an.',
		children
	} = $props();
</script>

<div class="empty">
	<div class="glow"></div>
	<h3>{title}</h3>
	<p>{description}</p>
	{@render children?.()}
</div>

<style>
	.empty {
		border: 1px dashed rgba(255, 255, 255, 0.2);
		border-radius: 16px;
		padding: 1.5rem;
		text-align: center;
		color: #c7cfdf;
		position: relative;
		overflow: hidden;
	}

	.glow {
		position: absolute;
		inset: 0;
		background: radial-gradient(circle at 50% 30%, rgba(108, 248, 191, 0.12), transparent 45%);
		pointer-events: none;
	}

	h3 {
		margin: 0 0 0.35rem 0;
	}

	p {
		margin: 0 0 0.75rem 0;
		color: #9fb1c9;
	}
</style>
