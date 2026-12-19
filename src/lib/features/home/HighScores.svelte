<script>
	import Card from '$lib/ui/Card.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import { getTeamFromTeamManagers } from '$lib/utils/helperFunctions/universalFunctions';
	import { weeklyHighs } from '$lib/features/matchups/weekly';

	let { matchupsData, teamManagersData } = $props();
	const loaded = $derived(Promise.all([matchupsData, teamManagersData]));
	const fmt = (n) => Number(n ?? 0).toFixed(2);
</script>

<Card title="Weekly high scores">
	{#await loaded}
		<Skeleton rows={6} />
	{:then [m, tm]}
		{@const highs = weeklyHighs(m.matchupWeeks).map((h) => ({ ...h, name: getTeamFromTeamManagers(tm, h.rosterID, m.year).name }))}
		{@const tally = Object.entries(Object.groupBy(highs, (h) => h.name)).map(([name, v]) => [name, v.length]).sort((a, b) => b[1] - a[1])}
		{#if tally.length}
			<p class="lead">Most highs: <strong>{tally[0][0]}</strong> <span class="num gold">×{tally[0][1]}</span></p>
		{/if}
		<table class="tbl">
			<tbody>
				{#each [...highs].reverse() as h}
					<tr>
						<td class="num muted">Wk {h.week}</td>
						<td>{h.name}</td>
						<td class="r num">{fmt(h.total)}</td>
					</tr>
				{:else}
					<tr><td class="muted">No scores yet.</td></tr>
				{/each}
			</tbody>
		</table>
	{:catch}
		<p class="muted">Couldn’t load scores.</p>
	{/await}
</Card>

<style>
	.lead { margin: 0 0 8px; color: var(--muted); font-size: 13px; }
	.lead strong { color: var(--text); }
	.gold { color: var(--gold); }
</style>
