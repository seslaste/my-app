<script>
	let { rarity = 'standard' } = $props();

	const labels = {
		standard: 'Standard',
		rare: 'Rare',
		epic: 'Epic',
		legendary: 'Legendary'
	};
</script>

<span class={`badge ${rarity}`}>{labels[rarity] ?? rarity}</span>

<style>
	.badge {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0.35rem 0.75rem;
		border-radius: 999px;
		font-weight: 700;
		letter-spacing: 0.02em;
		text-transform: uppercase;
		font-size: 0.75rem;
		background: rgba(255, 255, 255, 0.08);
		border: 1px solid rgba(255, 255, 255, 0.12);
	}

	.badge.standard {
		color: #c8d0e4;
	}

	.badge.rare {
		color: #5dd8ff;
		border-color: rgba(93, 216, 255, 0.6);
		background: rgba(93, 216, 255, 0.12);
	}

	.badge.epic {
		color: #c58bff;
		border-color: rgba(197, 139, 255, 0.6);
		background: rgba(197, 139, 255, 0.12);
	}

	.badge.legendary {
		color: #f8c55c;
		border-color: rgba(248, 197, 92, 0.6);
		background: rgba(248, 197, 92, 0.12);
	}
</style>
