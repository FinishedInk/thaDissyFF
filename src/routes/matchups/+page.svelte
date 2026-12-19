<script>
	import Card from '$lib/ui/Card.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import MatchupBoard from '$lib/features/matchups/MatchupBoard.svelte';
	import { latestPlayedWeek, weekTotal, allWeeks } from '$lib/features/matchups/weekly';

	let { data } = $props();
	// Player names are only needed for the starter lists, so a failed player load never blocks the page.
	const loaded = $derived(Promise.all([data.matchupsData, data.teamManagersData, Promise.resolve(data.playersData).then((p) => p?.players ?? null).catch(() => null)]));
</script>

<svelte:head><title>Matchups | Tha Dissy</title></svelte:head>

<div class="l-page wide">
	{#await loaded}
		<Card title="Matchups"><Skeleton rows={8} /></Card>
	{:then [m, tm, players]}
		{@const weeks = allWeeks(m)}
		{@const selected = data.queryWeek ?? latestPlayedWeek(weeks)?.week ?? 1}
		{@const wk = weeks.find((w) => w.week === selected)}
		{@const playoffs = selected > m.regularSeasonLength}
		<nav class="weeks" aria-label="Week">
			{#each weeks as w}
				<a href="?week={w.week}" class:active={w.week === selected} class:future={weekTotal(w) === 0} class:po={w.week > m.regularSeasonLength} title={w.week > m.regularSeasonLength ? 'Playoffs' : null}>{w.week}</a>
			{/each}
		</nav>
		<Card title={`Week ${selected}${playoffs ? ' · Playoffs' : ''}`}>
			{#if wk}
				<MatchupBoard week={wk} teamManagers={tm} year={m.year} {players} />
			{:else}
				<p class="muted">No data for this week.</p>
			{/if}
			<p class="muted more"><a href="/matchups/classic?week={selected}">Playoff brackets (classic view) →</a></p>
		</Card>
	{:catch}
		<Card title="Matchups"><p class="muted">Couldn’t load matchups.</p></Card>
	{/await}
</div>

<style>
	.wide { max-width: min(98vw, 2400px); }
	.weeks { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: var(--gap); }
	.weeks a { min-width: 36px; text-align: center; padding: 6px 10px; border-radius: var(--radius-sm); background: var(--surface); border: 1px solid var(--line); color: var(--text); font-family: var(--font-mono); font-size: 13px; }
	.weeks a:hover { text-decoration: none; background: var(--surface-2); }
	.weeks a.active { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); font-weight: 700; }
	.weeks a.future { color: var(--muted); }
	.weeks a.po:not(.active) { border-color: var(--gold); color: var(--gold); }
	.more { margin: 12px 0 0; font-size: 13px; }
</style>
