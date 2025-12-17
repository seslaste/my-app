<script>
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>TopKicks Collector</title>
</svelte:head>

<div class="app">
	<header class="topbar">
		<div class="brand">
			<div class="logo">TK</div>
			<div>
				<p class="eyebrow">TopKicks</p>
				<strong>Collector</strong>
			</div>
		</div>

		<nav>
			<a href="/">Übersicht</a>
			<a class="cta" href="/cards/new">Neue Karte</a>
		</nav>
	</header>

	<main class="shell">
		{@render children()}
	</main>
</div>

<style>
	:global(body) {
		font-family: 'Space Grotesk', 'Segoe UI', system-ui, -apple-system, sans-serif;
		background: radial-gradient(circle at 20% 20%, rgba(108, 248, 191, 0.12), transparent 30%),
			radial-gradient(circle at 80% 0%, rgba(93, 216, 255, 0.12), transparent 30%),
			#090c12;
		color: #eef3ff;
		margin: 0;
		min-height: 100vh;
	}

	:global(a) {
		color: inherit;
	}

	.app {
		max-width: 1100px;
		margin: 0 auto;
		padding: 1.25rem;
	}

	.topbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.9rem 1rem;
		border-radius: 16px;
		background: rgba(255, 255, 255, 0.03);
		border: 1px solid rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
		margin-bottom: 1rem;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.logo {
		width: 44px;
		height: 44px;
		border-radius: 14px;
		background: linear-gradient(135deg, #6cf8bf, #5dd8ff);
		color: #0a0c10;
		display: grid;
		place-items: center;
		font-weight: 900;
	}

	:global(.eyebrow) {
		text-transform: uppercase;
		letter-spacing: 0.08em;
		font-size: 0.72rem;
		color: #7ea0ff;
		margin: 0;
	}

	nav {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	nav a {
		text-decoration: none;
		font-weight: 600;
		padding: 0.6rem 0.85rem;
		border-radius: 10px;
		border: 1px solid rgba(255, 255, 255, 0.1);
	}

	nav .cta {
		background: linear-gradient(135deg, #6cf8bf, #5dd8ff);
		color: #0b0f18;
		border: none;
		box-shadow: 0 12px 30px rgba(108, 248, 191, 0.2);
	}

	.shell {
		width: 100%;
	}
</style>
