<script>
	import { onMount } from 'svelte';
	import RecordList from './RecordList.svelte';
	import { getLeagueRecords, getLeagueTransactions } from '$lib/utils/helper';
	import { getTeamFromTeamManagers } from '$lib/utils/helperFunctions/universalFunctions';
	import { weekRows, seasonRows, gameRows, rankingRows, managerEntries, seasonEntries, seasonPointRows, potentialRows, allTimePotentialRows } from './build';
	import { medianSeasons } from '$lib/utils/leagueInfo';

	let { leagueData, totals, transactionsStale = false, teamManagers } = $props();

	// refreshed copies replace the cached ones once they arrive
	let freshData = $state(null);
	let freshTotals = $state(null);
	onMount(() => {
		const outdated = !Object.values(leagueData?.regularSeasonData?.leagueRosterRecords ?? {}).some((r) => r.years?.some((y) => 'games' in y));
		if (leagueData?.stale || outdated) getLeagueRecords(true).then((r) => (freshData = r)).catch(() => {});
		if (transactionsStale) getLeagueTransactions(false, true).then((r) => (freshTotals = r.totals)).catch(() => {});
	});

	const live = $derived(freshData ?? leagueData);
	const tot = $derived(freshTotals ?? totals);

	let key = $state('regularSeasonData');
	let mode = $state('allTime');
	let yearSel = $state(null);

	const d = $derived(live?.[key] ?? live?.regularSeasonData ?? {});
	const hasPlayoffs = $derived(!!live?.playoffData);
	const years = $derived.by(() => {
		const out = [];
		for (let y = Number(d.currentYear); y >= Number(d.lastYear); y--) out.push(String(y));
		return out;
	});
	const year = $derived(yearSel && years.includes(yearSel) ? yearSel : years[0]);

	const ctx = $derived({
		key,
		year,
		team: (rosterID, y) => getTeamFromTeamManagers(teamManagers, rosterID, y).name,
		manager: (id) => teamManagers.users?.[id]?.display_name ?? `Manager ${id}`
	});

	const isRegular = $derived(key === 'regularSeasonData');
	const playoffTag = $derived(isRegular ? '' : 'playoff ');
	const hasAllTime = $derived(!!d.leagueWeekHighs?.length);

	const allTime = $derived.by(() => ({
		weekHighs: weekRows(d.leagueWeekHighs, ctx),
		weekLows: weekRows(d.leagueWeekLows, ctx, { low: true }),
		seasonHighs: seasonRows(d.mostSeasonLongPoints, ctx),
		seasonLows: seasonRows(d.leastSeasonLongPoints, ctx, { low: true }),
		blowouts: gameRows(d.allTimeBiggestBlowouts, ctx),
		closest: gameRows(d.allTimeClosestMatchups, ctx, { narrow: true }),
		potential: allTimePotentialRows(d.leagueRosterRecords, ctx),
		rank: rankingRows(managerEntries(d.leagueManagerRecords, tot, ctx))
	}));

	const season = $derived.by(() => {
		const sw = (d.seasonWeekRecords ?? []).find((s) => String(s.year) === String(year)) ?? {};
		const entries = seasonEntries(d.leagueRosterRecords, tot, year, ctx);
		return {
			weekHighs: weekRows(sw.seasonPointsHighs, ctx, { withYear: false }),
			weekLows: weekRows(sw.seasonPointsLows, ctx, { low: true, withYear: false }),
			seasonHighs: seasonPointRows(entries),
			seasonLows: seasonPointRows(entries, { low: true }),
			blowouts: gameRows(sw.biggestBlowouts, ctx, { withYear: false }),
			closest: gameRows(sw.closestMatchups, ctx, { narrow: true, withYear: false }),
			potential: potentialRows(entries),
			rank: rankingRows(entries)
		};
	});

	const r = $derived(mode === 'allTime' ? allTime : season);
	const scope = $derived(mode === 'allTime' ? 'All-time' : year);

	// W/L in median seasons includes the extra "vs. league median" game; say so on the win % card
	const medianNote = $derived.by(() => {
		if (mode === 'season') return medianSeasons.includes(Number(year)) ? ' (incl. median game)' : '';
		const lo = Number(d.lastYear), hi = Number(d.currentYear);
		return medianSeasons.some((y) => y >= lo && y <= hi) ? ' (incl. median games)' : '';
	});
</script>

<div class="controls">
	<div class="chips" role="group" aria-label="View">
		<button class:on={mode === 'allTime'} onclick={() => (mode = 'allTime')}>All-time</button>
		<button class:on={mode === 'season'} onclick={() => (mode = 'season')}>By season</button>
	</div>
	{#if hasPlayoffs}
		<div class="chips" role="group" aria-label="Season type">
			<button class:on={isRegular} onclick={() => (key = 'regularSeasonData')}>Regular season</button>
			<button class:on={!isRegular} onclick={() => (key = 'playoffData')}>Playoffs</button>
		</div>
	{/if}
	{#if mode === 'season'}
		<div class="chips" role="group" aria-label="Year">
			{#each years as y}<button class:on={y === year} onclick={() => (yearSel = y)}>{y}</button>{/each}
		</div>
	{/if}
</div>

{#if mode === 'allTime' && !hasAllTime}
	<p class="muted">No records <i>yet</i>…</p>
{:else}
	<h2 class="sec">{scope} {playoffTag}records</h2>
	<div class="grid">
		<RecordList title={`${scope} single-week highs`} rows={r.weekHighs} />
		<RecordList title={`${scope} single-week lows`} rows={r.weekLows} />
		{#if mode === 'season' || isRegular}
			<RecordList title={`${scope} highest season points`} rows={r.seasonHighs} />
			<RecordList title={`${scope} lowest season points`} rows={r.seasonLows} />
			{#if r.potential.length}<RecordList title={`${scope} potential points (best ball)`} rows={r.potential} />{/if}
		{/if}
		<RecordList title={`${scope} largest ${playoffTag}blowouts`} rows={r.blowouts} />
		<RecordList title={`${scope} narrowest ${playoffTag}wins`} rows={r.closest} />
	</div>

	<h2 class="sec">{scope} {playoffTag}rankings</h2>
	<div class="grid">
		<RecordList title={`Win percentage${medianNote}`} rows={r.rank.winPct} />
		{#if r.rank.h2h.length}<RecordList title="H2H record (excl. median games)" rows={r.rank.h2h} />{/if}
		<RecordList title="Points scored" rows={r.rank.points} />
		{#if r.rank.iq.length}<RecordList title="Lineup IQ" rows={r.rank.iq} />{/if}
		<RecordList title="Trades" rows={r.rank.trades} />
		<RecordList title="Waiver moves" rows={r.rank.waivers} />
	</div>
{/if}

<style>
	.controls { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: var(--gap); }
	.chips { display: flex; flex-wrap: wrap; gap: 6px; }
	.chips button { padding: 6px 14px; border-radius: var(--radius-sm); background: var(--surface); border: 1px solid var(--line); color: var(--text); font: inherit; font-size: 13px; cursor: pointer; }
	.chips button:hover { background: var(--surface-2); }
	.chips button.on { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); font-weight: 700; }
	.sec { font-size: 18px; margin: 8px 0 12px; }
	.grid { display: grid; gap: var(--gap); grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); margin-bottom: 24px; align-items: start; }
</style>
