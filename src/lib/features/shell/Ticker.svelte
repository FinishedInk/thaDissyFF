<script>
	import { getTeamFromTeamManagers } from '$lib/utils/helperFunctions/universalFunctions';
	import { latestPlayedWeek, gamesOf, allWeeks } from '$lib/features/matchups/weekly';

	let { matchupsData, teamManagersData } = $props();
	const loaded = $derived(Promise.all([matchupsData, teamManagersData]));
	const fmt = (n) => Number(n ?? 0).toFixed(2);
</script>

<div class="ticker" role="region" aria-label="Latest scores">
	{#await loaded}
		<span class="label">Loading scores…</span>
	{:then [m, tm]}
		{@const wk = latestPlayedWeek(allWeeks(m))}
		{#if wk}
			{@const games = gamesOf(wk)}
			<span class="label">WK {wk.week}</span>
			<div class="track">
				<div class="belt">
					{#each [0, 1] as copy}
						<div class="set" aria-hidden={copy === 1}>
							{#each games as [a, b]}
								<span class="chip">
									<span class="nm" class:win={a.total > b.total}>{getTeamFromTeamManagers(tm, a.roster_id, m.year).name}</span>
									<b class="num">{fmt(a.total)}</b>
									<i>–</i>
									<b class="num">{fmt(b.total)}</b>
									<span class="nm" class:win={b.total > a.total}>{getTeamFromTeamManagers(tm, b.roster_id, m.year).name}</span>
								</span>
							{/each}
						</div>
					{/each}
				</div>
			</div>
		{:else}
			<span class="label">No scores yet</span>
		{/if}
	{:catch}
		<span class="label">Scores unavailable</span>
	{/await}
</div>

<style>
	.ticker { display: flex; align-items: center; height: var(--ticker-h); background: var(--bg); border-bottom: 1px solid var(--line); overflow: hidden; font-size: 13px; }
	.label { flex: none; padding: 0 12px; height: 100%; display: grid; place-items: center; background: var(--accent); color: var(--accent-ink); font-weight: 800; letter-spacing: 0.6px; font-size: 12px; }
	.track { overflow: hidden; flex: 1; }
	.belt { display: flex; width: max-content; animation: scroll 60s linear infinite; }
	.track:hover .belt { animation-play-state: paused; }
	.set { display: flex; }
	.chip { display: inline-flex; align-items: center; gap: 8px; padding: 0 18px; border-right: 1px solid var(--line); white-space: nowrap; }
	.nm { max-width: 16ch; overflow: hidden; text-overflow: ellipsis; color: var(--muted); }
	.nm.win { color: var(--text); font-weight: 600; }
	i { color: var(--muted); font-style: normal; }
	@keyframes scroll { to { transform: translateX(-50%); } }
	@media (prefers-reduced-motion: reduce) {
		.track { overflow-x: auto; }
		.belt { animation: none; }
		.set[aria-hidden='true'] { display: none; }
	}
</style>
