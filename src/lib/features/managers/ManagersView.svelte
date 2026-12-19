<script>
	import Avatar from '$lib/ui/Avatar.svelte';
	import Pos from '$lib/ui/Pos.svelte';
	import { getTeamFromTeamManagers, getDatesActive } from '$lib/utils/helperFunctions/universalFunctions';
	import { playerOf } from '$lib/features/shared/players';

	let { managers, teamManagers, players = null } = $props();

	const season = $derived(String(teamManagers.currentSeason));
	const text = (v) => (v && v !== 'loading..' ? v : null);

	// Configured managers first; if none are configured, fall back to everyone in the Sleeper league.
	const people = $derived.by(() => {
		if (managers?.length) return managers.map((m, i) => ({ ...m, index: i }));
		const map = teamManagers.teamManagersMap?.[season] ?? {};
		return Object.keys(map).map((rosterID, i) => {
			const managerID = map[rosterID].managers?.[0];
			return { index: i, roster: rosterID, managerID, name: teamManagers.users?.[managerID]?.display_name ?? `Manager ${rosterID}` };
		});
	});

	const view = (m) => {
		const team = getTeamFromTeamManagers(teamManagers, m.roster ?? m.rosterID, season);
		const active = m.managerID ? getDatesActive(teamManagers, m.managerID) : null;
		const retired = !!(active?.end && String(active.end) < season);
		const commissioner = m.managerID ? !!teamManagers.users?.[m.managerID]?.is_owner : false;
		const since = active?.start ? `${retired ? `${active.start}–${active.end}` : `Since ${active.start}`}` : m.fantasyStart ? `Playing since ${m.fantasyStart}` : null;
		const fav = m.favoritePlayer && players ? playerOf(players, m.favoritePlayer) : null;
		return { team, retired, commissioner, since, fav };
	};

	const facts = (m, v) =>
		[
			['Location', text(m.location)],
			['Style', text(m.mode)],
			['Rookies or vets', text(m.rookieOrVets)],
			['Favourite team', m.favoriteTeam ? String(m.favoriteTeam).toUpperCase() : null],
			['Contact', text(m.preferredContact)],
			['Rival', text(m.rival?.name)]
		].filter(([, val]) => val);
</script>

<div class="grid">
	{#each people as m}
		{@const v = view(m)}
		<a class="card" class:retired={v.retired} href={m.managerID || managers?.length ? `/manager?manager=${m.index}` : null}>
			<div class="head">
				{#if m.photo}
					<img class="photo" src={m.photo} alt="" width="64" height="64" loading="lazy" onerror={(e) => (e.currentTarget.style.display = 'none')} />
				{:else}
					<span class="photo initial" aria-hidden="true">{(m.name ?? '?').charAt(0).toUpperCase()}</span>
				{/if}
				<div class="who">
					<div class="name">{m.name}
						{#if v.commissioner}<span class="badge" title="Commissioner">C</span>{/if}
						{#if v.retired}<span class="badge muted">Retired</span>{/if}
					</div>
					<div class="team"><Avatar src={v.team.avatar} size={18} /> {v.team.name}</div>
					{#if v.since}<div class="since">{v.since}</div>{/if}
				</div>
			</div>

			{#if text(m.bio) || text(m.philosophy)}<p class="bio">{text(m.bio) ?? text(m.philosophy)}</p>{/if}

			<div class="tags">
				{#if m.valuePosition}<span class="tag">Fav asset <Pos pos={m.valuePosition} /></span>{/if}
				{#if v.fav}<span class="tag">Fav player <b>{v.fav.name}</b> <Pos pos={v.fav.pos} /></span>{/if}
			</div>

			{#if m.tradingScale}
				<div class="trade">
					<span class="lbl">Desire to trade</span>
					<span class="meter" role="img" aria-label="{m.tradingScale} out of 10"><i style="width:{Math.min(10, Math.max(0, m.tradingScale)) * 10}%"></i></span>
					<span class="num">{m.tradingScale}/10</span>
				</div>
			{/if}

			<dl>
				{#each facts(m, v) as [k, val]}<dt>{k}</dt><dd>{val}</dd>{/each}
			</dl>
		</a>
	{/each}
</div>

<style>
	.grid { display: grid; gap: var(--gap); grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); }
	.card { display: block; color: var(--text); background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 14px 16px; min-width: 0; }
	a.card:hover { text-decoration: none; border-color: var(--accent); }
	.card.retired { opacity: 0.7; }
	.head { display: flex; align-items: center; gap: 14px; margin-bottom: 10px; }
	.photo { width: 64px; height: 64px; border-radius: 50%; object-fit: cover; background: var(--surface-2); flex: none; }
	.initial { display: grid; place-items: center; font-size: 26px; font-weight: 800; color: var(--accent); }
	.who { min-width: 0; }
	.name { font-size: 18px; font-weight: 700; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
	.badge { font-size: 11px; font-weight: 800; padding: 0 7px; border-radius: 99px; background: var(--gold); color: #241800; }
	.badge.muted { background: var(--surface-2); color: var(--muted); font-weight: 600; }
	.team { display: flex; align-items: center; gap: 6px; color: var(--muted); font-size: 13px; }
	.since { color: var(--muted); font-size: 12px; margin-top: 2px; }
	.bio { margin: 0 0 10px; color: var(--muted); font-size: 14px; }
	.tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; }
	.tag { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--muted); background: var(--bg); border: 1px solid var(--line); border-radius: 99px; padding: 2px 10px; }
	.tag b { color: var(--text); font-weight: 600; }
	.trade { display: flex; align-items: center; gap: 10px; margin: 8px 0; font-size: 13px; }
	.lbl { color: var(--muted); white-space: nowrap; }
	.meter { flex: 1; height: 8px; border-radius: 4px; background: var(--surface-2); overflow: hidden; }
	.meter i { display: block; height: 100%; background: var(--accent); }
	dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; margin: 8px 0 0; font-size: 13px; }
	dt { color: var(--muted); }
	dd { margin: 0; text-align: right; }
</style>
