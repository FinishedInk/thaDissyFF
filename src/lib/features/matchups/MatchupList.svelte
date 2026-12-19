<script>
	import Avatar from '$lib/ui/Avatar.svelte';
	import { getTeamFromTeamManagers } from '$lib/utils/helperFunctions/universalFunctions';
	import { gamesOf } from './weekly';

	let { week, teamManagers, year } = $props();
	const games = $derived(gamesOf(week));
	const team = (id) => getTeamFromTeamManagers(teamManagers, id, year);
	const fmt = (n) => Number(n ?? 0).toFixed(2);
</script>

<ul class="games">
	{#each games as [a, b]}
		<li class="game">
			{#each [[a, b], [b, a]] as [me, other]}
				<div class="side" class:win={me.total > other.total}>
					<Avatar src={team(me.roster_id).avatar} />
					<span class="name">{team(me.roster_id).name}</span>
					<span class="pts num">{fmt(me.total)}</span>
				</div>
			{/each}
		</li>
	{/each}
</ul>

<style>
	.games { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); }
	.game { background: var(--bg); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 4px 10px; }
	.side { display: flex; align-items: center; gap: 8px; padding: 6px 0; color: var(--muted); }
	.side + .side { border-top: 1px solid var(--line); }
	.side.win { color: var(--text); }
	.side.win .pts { color: var(--accent); font-weight: 700; }
	.name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
</style>
