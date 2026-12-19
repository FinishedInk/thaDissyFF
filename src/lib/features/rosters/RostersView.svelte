<script>
	import Card from '$lib/ui/Card.svelte';
	import Avatar from '$lib/ui/Avatar.svelte';
	import Player from '$lib/ui/Player.svelte';
	import { getTeamFromTeamManagers } from '$lib/utils/helperFunctions/universalFunctions';
	import { slotLabel } from '$lib/features/shared/players';

	let { leagueData, rosterData, teamManagers, playersInfo } = $props();

	const ids = $derived(Object.keys(rosterData.rosters));
	const year = $derived(teamManagers.currentSeason);
	const players = $derived(playersInfo.players);
	let sel = $state(null);
	const current = $derived(sel ?? ids[0]);
	const roster = $derived(rosterData.rosters[current]);
	const team = (id) => getTeamFromTeamManagers(teamManagers, id, year);

	const slots = $derived((leagueData.roster_positions ?? []).filter((p) => p !== 'BN'));
	const starters = $derived(roster?.starters ?? []);
	const ir = $derived(roster?.reserve ?? []);
	const taxi = $derived(roster?.taxi ?? []);
	const bench = $derived((roster?.players ?? []).filter((p) => !starters.includes(p) && !ir.includes(p) && !taxi.includes(p)));
	const s = $derived(roster?.settings ?? {});
	const pf = $derived((s.fpts ?? 0) + (s.fpts_decimal ?? 0) / 100);
</script>

<div class="chips" role="tablist" aria-label="Team">
	{#each ids as id}
		<button role="tab" aria-selected={id === current} class:on={id === current} onclick={() => (sel = id)}>{team(id).name}</button>
	{/each}
</div>

{#if roster}
	<Card title={`${team(current).name} · ${s.wins ?? 0}-${s.losses ?? 0}${s.ties ? `-${s.ties}` : ''} · ${pf.toFixed(2)} PF`}>
		<table class="tbl">
			<thead><tr><th>Slot</th><th>Starters</th></tr></thead>
			<tbody>
				{#each starters as id, i}
					<tr><td class="num muted slot">{slotLabel(slots[i] ?? 'BN')}</td><td><Player {id} {players} /></td></tr>
				{/each}
			</tbody>
		</table>
	</Card>

	{#if bench.length}
		<div class="gap"></div>
		<Card title="Bench">
			<table class="tbl"><tbody>
				{#each bench as id}<tr><td><Player {id} {players} /></td></tr>{/each}
			</tbody></table>
		</Card>
	{/if}

	{#if ir.length || taxi.length}
		<div class="gap"></div>
		<Card title={ir.length && taxi.length ? 'IR & Taxi' : ir.length ? 'Injured reserve' : 'Taxi squad'}>
			<table class="tbl"><tbody>
				{#each [...ir, ...taxi] as id}<tr><td><Player {id} {players} /></td></tr>{/each}
			</tbody></table>
		</Card>
	{/if}
{/if}

<style>
	.chips { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: var(--gap); }
	.chips button { padding: 6px 12px; border-radius: var(--radius-sm); background: var(--surface); border: 1px solid var(--line); color: var(--text); font: inherit; font-size: 13px; cursor: pointer; }
	.chips button:hover { background: var(--surface-2); }
	.chips button.on { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); font-weight: 700; }
	.slot { width: 56px; }
	.gap { height: var(--gap); }
</style>
