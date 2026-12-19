<script>
	import Avatar from '$lib/ui/Avatar.svelte';
	import Player from '$lib/ui/Player.svelte';
	import { getTeamFromTeamManagers } from '$lib/utils/helperFunctions/universalFunctions';
	import { summarize } from './format';

	let { transaction, players, teamManagers } = $props();
	const s = $derived(summarize(transaction));
	const team = (id, year) => getTeamFromTeamManagers(teamManagers, id, year);
	const pick = (g, year) => `${g.season} round ${g.round}${g.original_owner ? ` (from ${team(g.original_owner, year).name})` : ''}`;
</script>

<article class="tx">
	<header>
		<span class="badge" class:trade={s.type === 'trade'}>{s.type === 'trade' ? 'Trade' : 'Waiver'}</span>
		<span class="muted date">{s.date}</span>
	</header>
	<div class="teams">
		{#each s.teams as tm}
			{@const info = team(tm.rosterID, s.season)}
			<div class="team">
				<div class="who"><Avatar src={info.avatar} /> <b>{info.name}</b></div>
				{#each tm.gets as g}
					<div class="line get">
						<span class="sign">⇄</span>
						{#if g.kind === 'player'}<Player id={g.id} {players} />
						{:else if g.kind === 'pick'}<span>{pick(g, s.season)}</span>
						{:else}<span class="num">${g.amount} FAAB</span>{/if}
					</div>
				{/each}
				{#each tm.adds as a}
					<div class="line add"><span class="sign">+</span><Player id={a.id} {players} />{#if a.bid}<span class="muted num">${a.bid}</span>{/if}</div>
				{/each}
				{#each tm.drops as d}
					<div class="line drop"><span class="sign">−</span><Player id={d.id} {players} /></div>
				{/each}
			</div>
		{/each}
	</div>
</article>

<style>
	.tx { padding: 12px 0; border-bottom: 1px solid var(--line); }
	.tx:last-child { border-bottom: 0; }
	header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
	.badge { font-size: 11px; font-weight: 700; padding: 1px 9px; border-radius: 99px; background: var(--surface-2); color: var(--accent); }
	.badge.trade { color: var(--gold); }
	.date { font-size: 12px; }
	.teams { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); }
	.who { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
	.line { display: flex; align-items: center; gap: 8px; padding: 2px 0 2px 8px; font-size: 14px; }
	.sign { width: 14px; font-weight: 800; flex: none; }
	.add .sign { color: var(--accent); }
	.drop .sign { color: var(--danger); }
	.get .sign { color: var(--gold); }
</style>
