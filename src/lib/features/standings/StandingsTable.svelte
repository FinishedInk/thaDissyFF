<script>
	import Avatar from '$lib/ui/Avatar.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import { getTeamFromTeamManagers } from '$lib/utils/helperFunctions/universalFunctions';
	import { sortStandings } from './sortStandings';

	let { standingsData, teamManagersData, limit = null, compact = false } = $props();
	const loaded = $derived(Promise.all([standingsData, teamManagersData]));
	const fmt = (n) => Number(n ?? 0).toFixed(2);
</script>

{#await loaded}
	<Skeleton rows={limit ?? 10} />
{:then [s, tm]}
	{#if !s}
		<p class="muted">Standings appear once Week 1 is in the books.</p>
	{:else}
		{@const rows = sortStandings(s.standingsInfo)}
		{@const shown = limit ? rows.slice(0, limit) : rows}
		<div class="scroll">
			<table class="tbl">
				<thead>
					<tr>
						<th>#</th><th>Team</th><th class="r">W-L</th><th class="r">PF</th>
						{#if !compact}<th class="r">PA</th><th class="r">Streak</th>{/if}
					</tr>
				</thead>
				<tbody>
					{#each shown as r, i}
						{@const t = getTeamFromTeamManagers(tm, r.rosterID, s.yearData)}
						<tr>
							<td class="num muted">{i + 1}</td>
							<td><span class="team"><Avatar src={t.avatar} /> {t.name}</span></td>
							<td class="r num">{r.wins}-{r.losses}{r.ties ? `-${r.ties}` : ''}</td>
							<td class="r num">{fmt(r.fpts)}</td>
							{#if !compact}
								<td class="r num muted">{fmt(r.fptsAgainst)}</td>
								<td class="r num">{r.streak || '–'}</td>
							{/if}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
{:catch}
	<p class="muted">Couldn’t load standings.</p>
{/await}

<style>
	.scroll { overflow-x: auto; }
	.team { display: inline-flex; align-items: center; gap: 8px; white-space: nowrap; }
</style>
