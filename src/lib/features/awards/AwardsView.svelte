<script>
	import Card from '$lib/ui/Card.svelte';
	import Avatar from '$lib/ui/Avatar.svelte';
	import { gotoManager } from '$lib/utils/helper';
	import { getTeamFromTeamManagers } from '$lib/utils/helperFunctions/universalFunctions';

	let { podium, teamManagers } = $props();
	const { year, champion, second, third, divisions, toilet } = $derived(podium);
	const team = (id) => getTeamFromTeamManagers(teamManagers, id, year);
	const open = (rosterID) => gotoManager({ year, leagueTeamManagers: teamManagers, rosterID });

	const podiumTiles = $derived([
		{ label: 'Champion', id: champion, tone: 'gold' },
		{ label: 'Runner-up', id: second, tone: 'silver' },
		{ label: 'Third place', id: third, tone: 'bronze' }
	].filter((t) => t.id));
	const extra = $derived([
		...(divisions ?? []).filter((d) => d.rosterID).map((d) => ({ label: d.name ? `${d.name} division champion` : 'Regular season champion', id: d.rosterID })),
		...(toilet ? [{ label: 'Toilet bowl', id: toilet, tone: 'toilet' }] : [])
	]);
</script>

<Card title={`${year} awards`}>
	<div class="podium">
		{#each podiumTiles as t}
			<button class="tile {t.tone}" onclick={() => open(t.id)}>
				<span class="k">{t.label}</span>
				<Avatar src={team(t.id).avatar} size={t.tone === 'gold' ? 56 : 44} />
				<span class="n">{team(t.id).name}</span>
			</button>
		{/each}
	</div>
	{#if extra.length}
		<div class="extra">
			{#each extra as t}
				<button class="mini" onclick={() => open(t.id)}>
					<Avatar src={team(t.id).avatar} size={28} />
					<span><span class="k">{t.label}</span><span class="n">{team(t.id).name}</span></span>
				</button>
			{/each}
		</div>
	{/if}
</Card>

<style>
	.podium { display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); }
	.tile { display: grid; justify-items: center; gap: 6px; padding: 14px 10px; background: var(--bg); border: 1px solid var(--line); border-radius: var(--radius); color: var(--text); font: inherit; cursor: pointer; }
	.tile:hover, .mini:hover { background: var(--surface-2); }
	.tile.gold { border-color: var(--gold); }
	.tile.gold .k { color: var(--gold); }
	.tile.silver .k { color: #c5ccd8; }
	.tile.bronze .k { color: #d28c5a; }
	.k { display: block; font-size: 11px; letter-spacing: 0.9px; text-transform: uppercase; color: var(--muted); font-weight: 700; }
	.n { display: block; font-weight: 600; text-align: center; }
	.extra { display: grid; gap: 8px; margin-top: 10px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
	.mini { display: flex; align-items: center; gap: 10px; text-align: left; padding: 8px 12px; background: var(--bg); border: 1px solid var(--line); border-radius: var(--radius-sm); color: var(--text); font: inherit; cursor: pointer; }
</style>
