<script>
	const rarityOptions = [
		{ value: 'standard', label: 'Standard' },
		{ value: 'rare', label: 'Rare' },
		{ value: 'epic', label: 'Epic' },
		{ value: 'legendary', label: 'Legendary' }
	];

	let {
		values = {},
		errors = [],
		action = '',
		submitLabel = 'Speichern',
		slots
	} = $props();
	let rarity = $state('standard');

	$effect(() => {
		rarity = values.rarity ?? 'standard';
	});
</script>

{#if errors?.length}
	<div class="panel warning">
		<p>Bitte korrigiere die folgenden Punkte:</p>
		<ul>
			{#each errors as err}
				<li>{err}</li>
			{/each}
		</ul>
	</div>
{/if}

<form class="card-form" method="post" action={action}>
	<div class="grid">
		<label>
			<span>Spielername</span>
			<input
				name="name"
				placeholder="z. B. Samira Dribblend"
				value={values.name ?? ''}
				required
			/>
		</label>

		<label>
			<span>Club</span>
			<input name="club" placeholder="z. B. Street Legends" value={values.club ?? ''} />
		</label>

		<label>
			<span>Position</span>
			<input name="position" placeholder="z. B. Sturm" value={values.position ?? ''} />
		</label>

		<label>
			<span>Seltenheit</span>
			<select name="rarity" bind:value={rarity}>
				{#each rarityOptions as opt}
					<option value={opt.value}>{opt.label}</option>
				{/each}
			</select>
		</label>

		<label>
			<span>Rating (0-100)</span>
			<input
				type="number"
				name="rating"
				min="0"
				max="100"
				value={values.rating ?? 80}
				required
			/>
		</label>
	</div>

	<label class="full-row">
		<span>Notizen</span>
		<textarea
			name="notes"
			rows="4"
			placeholder="Stärken, Signature Moves oder Sammelgrund"
		>{values.notes ?? ''}</textarea>
	</label>

	<div class="form-actions">
		<button class="primary" type="submit">{submitLabel}</button>
		{@render slots?.secondary?.()}
	</div>
</form>

<style>
	.panel {
		background: linear-gradient(120deg, rgba(255, 156, 76, 0.1), rgba(255, 104, 75, 0.08));
		border: 1px solid rgba(255, 156, 76, 0.4);
		padding: 0.85rem 1rem;
		border-radius: 12px;
		margin-bottom: 0.75rem;
	}

	.panel p {
		margin: 0 0 0.25rem 0;
		font-weight: 600;
	}

	.panel ul {
		margin: 0;
		padding-left: 1.25rem;
		color: #f4d7c7;
	}

	.card-form {
		background: rgba(255, 255, 255, 0.02);
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 16px;
		padding: 1.25rem;
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.28);
		backdrop-filter: blur(6px);
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 0.9rem;
	}

	label {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-weight: 600;
		color: #c7cfdf;
	}

	input,
	select,
	textarea {
		background: rgba(255, 255, 255, 0.04);
		border: 1px solid rgba(255, 255, 255, 0.08);
		color: #f3f6ff;
		border-radius: 10px;
		padding: 0.75rem 0.9rem;
		font-size: 0.95rem;
		outline: none;
		transition: border-color 0.2s ease, transform 0.2s ease;
	}

	input:focus,
	select:focus,
	textarea:focus {
		border-color: #6cf8bf;
		transform: translateY(-1px);
	}

	textarea {
		resize: vertical;
		min-height: 120px;
	}

	.full-row {
		margin-top: 0.75rem;
	}

	.form-actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-top: 1rem;
		flex-wrap: wrap;
	}

	button.primary {
		background: linear-gradient(135deg, #6cf8bf, #5dd8ff);
		border: none;
		color: #0b0f18;
		font-weight: 700;
		padding: 0.9rem 1.4rem;
		border-radius: 12px;
		cursor: pointer;
		box-shadow: 0 12px 30px rgba(108, 248, 191, 0.2);
	}

	button.primary:hover {
		transform: translateY(-1px);
	}
</style>
