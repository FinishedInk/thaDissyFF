<script>
	import Avatar from '$lib/ui/Avatar.svelte';
	import { getTeamFromTeamManagers } from '$lib/utils/helperFunctions/universalFunctions';
	import { playerOf } from '$lib/features/shared/players';
	import { gamesOf } from './weekly';

	let { week, teamManagers, year, players = null } = $props();
	const games = $derived(gamesOf(week));
	const team = (id) => getTeamFromTeamManagers(teamManagers, id, year);
	const fmt = (n) => Number(n ?? 0).toFixed(2);

	// "Ja'Marr Chase" -> "J. Chase"; defences show just the team nickname.
	const short = (p) => {
		if (p.pos === 'DEF') return p.name.split(' ').slice(-1)[0];
		const parts = p.name.split(' ');
		return parts.length > 1 ? `${parts[0].charAt(0)}. ${parts.slice(1).join(' ')}` : p.name;
	};
</script>

<ul class="board" style="--n:{games.length}">
	{#each games as [a, b]}
		<li class="tile">
			<div class="heads">
				{#each [[a, b], [b, a]] as [me, other]}
					<div class="head" class:win={me.total > other.total}>
						<span class="who"><Avatar src={team(me.roster_id).avatar} size={20} /><span class="tn">{team(me.roster_id).name}</span></span>
						<span class="tot num">{fmt(me.total)}</span>
					</div>
				{/each}
			</div>
			<div class="cols">
				{#each [a, b] as side}
					<ul class="col">
						{#each side.starters ?? [] as id, i}
							{@const p = playerOf(players, id)}
							<li class="row" style="--c: var(--pos-{(p.pos ?? '').toLowerCase()}, var(--line))">
								<span class="nm">{String(id) === '0' ? '—' : short(p)}</span>
								<span class="pts num" class:zero={!side.points?.[i]}>{fmt(side.points?.[i])}</span>
							</li>
						{/each}
					</ul>
				{/each}
			</div>
		</li>
	{/each}
</ul>

<style>
	/* Everything below is in em, so the whole card scales with the screen: ~15px at 1440 wide, ~18px at 1920, ~23px at 2560 (capped at 24px). */
	.board { font-size: clamp(13px, 0.7vw + 5px, 24px); list-style: none; margin: 0; padding: 0; display: grid; gap: 1.1em; grid-template-columns: repeat(auto-fill, minmax(min(100%, 19em), 1fr)); align-items: start; }
	/* One row, one column per game: 5 today, 6 when the league grows. */
	@media (min-width: 1000px) {
		.board { grid-template-columns: repeat(var(--n), minmax(0, 1fr)); }
	}
	.tile { background: var(--surface); border: 1px solid var(--line); border-radius: 0.8em; padding: 0.8em; min-width: 0; }
	.heads, .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6em; }
	.heads { padding-bottom: 0.6em; margin-bottom: 0.5em; border-bottom: 1px solid var(--line); }
	.head { min-width: 0; color: var(--muted); }
	.head.win { color: var(--text); }
	.who { display: flex; align-items: center; gap: 0.45em; min-width: 0; font-size: 1em; font-weight: 600; }
	.who :global(img) { width: 1.7em; height: 1.7em; }
	.tn { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.tot { display: block; margin-top: 0.15em; font-size: 1.45em; font-weight: 700; }
	.head.win .tot { color: var(--accent); }
	.col { list-style: none; margin: 0; padding: 0; min-width: 0; }
	.row { display: flex; justify-content: space-between; align-items: baseline; gap: 0.4em; padding: 0.25em 0 0.25em 0.5em; border-left: 0.25em solid var(--c); font-size: 0.92em; }
	.row + .row { margin-top: 0.15em; }
	.nm { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
	.pts { flex: none; color: var(--text); }
	.pts.zero { color: var(--muted); }
</style>
