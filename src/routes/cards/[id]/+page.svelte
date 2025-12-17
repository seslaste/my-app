<script>
	import { CardForm } from '$lib';

	let { data, form } = $props();
	const values = $derived(form?.values ?? data.card);
	const errors = $derived(form?.errors ?? []);
</script>

<section class="section">
	<p class="eyebrow">Edit</p>
	<h1>{data.card.name}</h1>
	<p class="muted">Passe Werte oder Notizen an. Änderungen werden direkt gespeichert.</p>

	<CardForm action="?/update" submitLabel="Update" {values} {errors}>
		<svelte:fragment slot="secondary">
			<form method="post" action="?/delete">
				<button class="danger" type="submit">Löschen</button>
			</form>
		</svelte:fragment>
	</CardForm>
</section>

<style>
	h1 {
		margin: 0.1rem 0 0.35rem;
	}

	.muted {
		color: #9fb1c9;
		margin-bottom: 1rem;
	}

	form {
		display: inline;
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
</style>
