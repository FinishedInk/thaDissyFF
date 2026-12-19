<script>
	import '$lib/styles/tokens.css';
	import '$lib/styles/base.css';
	import Header from '$lib/features/shell/Header.svelte';
	import Ticker from '$lib/features/shell/Ticker.svelte';
	import { dev } from '$app/environment';
	import { injectAnalytics } from '@vercel/analytics/sveltekit';
	import { leagueName } from '$lib/utils/leagueInfo';

	let { data, children } = $props();
	injectAnalytics({ mode: dev ? 'development' : 'production' });
</script>

<svelte:head><title>{leagueName}</title></svelte:head>

<div class="top">
	<Ticker matchupsData={data.matchupsData} teamManagersData={data.teamManagersData} />
	<Header />
</div>

<main>{@render children()}</main>

<footer>
	{leagueName} · Data from <a href="https://sleeper.com" target="_blank" rel="noopener noreferrer">Sleeper</a>
</footer>

<style>
	.top { position: sticky; top: 0; z-index: 20; }
	main { min-height: 70vh; }
	footer { padding: 24px 16px; text-align: center; color: var(--muted); font-size: 13px; border-top: 1px solid var(--line); }
</style>
