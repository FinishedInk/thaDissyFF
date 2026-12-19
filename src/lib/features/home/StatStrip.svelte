<script>
	import { getTeamFromTeamManagers } from '$lib/utils/helperFunctions/universalFunctions';
	import { playedWeeks, weeklyHighs } from '$lib/features/matchups/weekly';

	let { matchupsData, teamManagersData, nflStateData } = $props();
	const loaded = $derived(Promise.all([matchupsData, teamManagersData, nflStateData]));
	const fmt = (n) => Number(n ?? 0).toFixed(2);
	const phase = (s) => (s.season_type === 'pre' ? 'Preseason' : s.season_type === 'post' ? 'Postseason' : `Week ${s.week}`);
</script>

<div class="strip">
	{#await loaded}
		{#each [0, 1, 2, 3] as _}<div class="stat"><span class="k">&nbsp;</span><span class="v">…</span></div>{/each}
	{:then [m, tm, nfl]}
		{@const highs = weeklyHighs(m.matchupWeeks)}
		{@const best = highs.length ? highs.reduce((a, b) => (b.total > a.total ? b : a)) : null}
		<div class="stat"><span class="k">Season</span><span class="v num">{nfl.season}</span></div>
		<div class="stat"><span class="k">NFL</span><span class="v">{phase(nfl)}</span></div>
		<div class="stat"><span class="k">Weeks played</span><span class="v num">{playedWeeks(m.matchupWeeks).length}</span></div>
		<div class="stat">
			<span class="k">Season-high score</span>
			<span class="v"><span class="num gold">{best ? fmt(best.total) : '–'}</span>
				{#if best}<small>{getTeamFromTeamManagers(tm, best.rosterID, m.year).name}</small>{/if}</span>
		</div>
	{:catch}
		<div class="stat"><span class="k">Stats</span><span class="v">unavailable</span></div>
	{/await}
</div>

<style>
	.strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: var(--gap); margin-bottom: var(--gap); }
	.stat { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 10px 14px; display: grid; gap: 2px; min-width: 0; }
	.k { font-size: 11px; letter-spacing: 0.9px; text-transform: uppercase; color: var(--muted); }
	.v { font-size: 22px; font-weight: 700; display: flex; align-items: baseline; gap: 8px; min-width: 0; }
	.gold { color: var(--gold); }
	small { font-size: 12px; font-weight: 400; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
</style>
