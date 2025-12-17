<script>
	import { CardForm } from '$lib';

	let { data, form } = $props();
	const values = $derived(form?.values ?? data.defaults);
	const errors = $derived(form?.errors ?? []);
</script>

<section class="section">
	<p class="eyebrow">Neuer Eintrag</p>
	<h1>Karte erstellen</h1>
	<p class="muted">
		Lege eine neue TopKicks Karte an. Alle Daten werden nach dem Speichern direkt in MongoDB
		geschrieben.
	</p>

	<CardForm {values} {errors} submitLabel="Speichern" />
</section>

<style>
	h1 {
		margin: 0.1rem 0 0.35rem;
	}

	.muted {
		color: #9fb1c9;
		margin-bottom: 1rem;
	}
</style>
