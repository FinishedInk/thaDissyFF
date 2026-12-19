<script>
	import Card from '$lib/ui/Card.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import StatStrip from '$lib/features/home/StatStrip.svelte';
	import HighScores from '$lib/features/home/HighScores.svelte';
	import PrizePool from '$lib/features/home/PrizePool.svelte';
	import MatchupList from '$lib/features/matchups/MatchupList.svelte';
	import StandingsTable from '$lib/features/standings/StandingsTable.svelte';
	import { latestPlayedWeek, allWeeks } from '$lib/features/matchups/weekly';

	let { data } = $props();
	const loaded = $derived(Promise.all([data.matchupsData, data.teamManagersData]));
</script>

<div class="l-page">
	<StatStrip matchupsData={data.matchupsData} teamManagersData={data.teamManagersData} nflStateData={data.nflStateData} />

	<div class="cols">
		<div class="main">
			<Card title="Latest scores">
				{#await loaded}
					<Skeleton rows={6} />
				{:then [m, tm]}
					{@const wk = latestPlayedWeek(allWeeks(m))}
					{#if wk}
						<p class="muted wk">Week {wk.week} · <a href="/matchups?week={wk.week}">all matchups →</a></p>
						<MatchupList week={wk} teamManagers={tm} year={m.year} />
					{:else}
						<p class="muted">No scores yet.</p>
					{/if}
				{:catch}
					<p class="muted">Couldn’t load scores.</p>
				{/await}
			</Card>

			<Card title="Standings">
				<StandingsTable standingsData={data.standingsData} teamManagersData={data.teamManagersData} compact />
				<p class="more"><a href="/standings">Full standings →</a></p>
			</Card>
		</div>

		<aside>
			<HighScores matchupsData={data.matchupsData} teamManagersData={data.teamManagersData} />
			<PrizePool />
		</aside>
	</div>
</div>

<style>
	.cols { display: grid; gap: var(--gap); grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); align-items: start; }
	.main, aside { display: grid; gap: var(--gap); min-width: 0; }
	.wk { margin: 0 0 10px; font-size: 13px; }
	.more { margin: 10px 0 0; font-size: 13px; }
	@media (max-width: 900px) { .cols { grid-template-columns: 1fr; } }
</style>
