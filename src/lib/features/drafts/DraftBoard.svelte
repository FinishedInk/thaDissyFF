<script>
	import Avatar from '$lib/ui/Avatar.svelte';
	import Pos from '$lib/ui/Pos.svelte';
	import { getTeamFromTeamManagers } from '$lib/utils/helperFunctions/universalFunctions';
	import { playerOf, headshot } from '$lib/features/shared/players';
	import { pickLabel } from './pickLabel';

	let { draftData, teamManagers, players, previous = false } = $props();
	const { draftOrder, draft, draftType, reversalRound, year } = $derived(draftData);
	const team = (id) => getTeamFromTeamManagers(teamManagers, id, year);
</script>

<div class="scroll">
	<table class="board" style="min-width:{(draftOrder?.length ?? 10) * 120}px">
		<thead>
			<tr>
				{#each draftOrder as id}
					{#if id}
						{@const t = team(id)}
						<th><Avatar src={t.avatar} size={24} /><div class="tn">{t.name}</div></th>
					{/if}
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each draft as row, r}
				<tr>
					{#each row as cell, c}
						{#if !previous || cell}
							{@const label = pickLabel({ row: r + 1, col: c, len: row.length, draftType, reversalRound })}
							<td class:traded={!previous && cell}>
								<span class="pk num">{previous && draftType === 'auction' ? `$${cell?.amount ?? ''}` : label}{#if cell?.newOwner} · {team(cell.newOwner).name}{/if}</span>
								{#if previous && cell}
									{@const p = playerOf(players, cell.player)}
									<div class="pl">
										<img src={headshot(cell.player, p.pos)} alt="" width="28" height="28" loading="lazy" onerror={(e) => (e.currentTarget.style.visibility = 'hidden')} />
										<div class="pn">{p.name}</div>
										<Pos pos={p.pos} />
									</div>
								{:else if !previous && cell}
									<div class="pn muted">{team(cell).name}</div>
								{/if}
							</td>
						{:else}
							<td></td>
						{/if}
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.scroll { overflow-x: auto; }
	.board { border-collapse: separate; border-spacing: 4px; width: 100%; table-layout: fixed; }
	th { background: var(--surface-2); border-radius: var(--radius-sm); padding: 6px 4px; font-size: 12px; font-weight: 600; text-align: center; vertical-align: top; }
	.tn { margin-top: 2px; line-height: 1.15; }
	td { background: var(--bg); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 6px; vertical-align: top; height: 84px; font-size: 12px; }
	td.traded { border-color: var(--gold); }
	.pk { display: block; color: var(--muted); font-size: 11px; margin-bottom: 4px; }
	.pl { display: grid; justify-items: center; gap: 2px; text-align: center; }
	.pl img { border-radius: 50%; object-fit: cover; background: var(--surface-2); }
	.pn { line-height: 1.15; }
</style>
