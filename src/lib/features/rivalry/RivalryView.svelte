<script>
	import { goto } from '$app/navigation';
	import Card from '$lib/ui/Card.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import CompareBar from './CompareBar.svelte';
	import TransactionItem from '$lib/features/transactions/TransactionItem.svelte';
	import { getRivalryMatchups } from '$lib/utils/helper';
	import { getRosterIDFromManagerIDAndYear } from '$lib/utils/helperFunctions/universalFunctions';

	let { teamManagers, playersInfo, transactionsInfo, recordsInfo, playerOne, playerTwo } = $props();

	const users = $derived(Object.keys(teamManagers.users));
	const label = (id) => teamManagers.users[id]?.display_name ?? `Manager ${id}`;
	const sum = (arr) => (arr ?? []).reduce((t, n) => t + n, 0);

	const pick = (which, id) => {
		const p1 = which === 1 ? id : (playerOne ?? '');
		const p2 = which === 2 ? id : (playerTwo ?? '');
		goto(`/rivalry?player_one=${p1}&player_two=${p2}`, { noScroll: true, keepFocus: true });
	};

	let rivalry = $state(null);
	let loading = $state(false);
	$effect(() => {
		const p1 = playerOne;
		const p2 = playerTwo;
		rivalry = null;
		if (!p1 || !p2) return;
		loading = true;
		let live = true;
		getRivalryMatchups(p1, p2)
			.then((r) => { if (live) { rivalry = r; loading = false; } })
			.catch(() => { if (live) loading = false; });
		return () => { live = false; };
	});

	const trades = $derived.by(() => {
		if (!playerOne || !playerTwo) return [];
		return transactionsInfo.transactions.filter((t) => {
			if (t.type !== 'trade') return false;
			const a = parseInt(getRosterIDFromManagerIDAndYear(teamManagers, playerOne, t.season));
			const b = parseInt(getRosterIDFromManagerIDAndYear(teamManagers, playerTwo, t.season));
			return a !== b && t.rosters.includes(a) && t.rosters.includes(b);
		});
	});

	const recs = $derived(recordsInfo?.regularSeasonData?.leagueManagerRecords ?? null);
	const r1 = $derived(recs?.[playerOne]);
	const r2 = $derived(recs?.[playerTwo]);
	const games = (r) => (r ? r.wins + r.ties + r.losses : 0);
	const winPct = (r) => (games(r) ? (r.wins / games(r)) * 100 : 0);
	const perGame = (r, k) => (games(r) ? r[k] / games(r) : 0);
</script>

<Card title="Choose two managers">
	<div class="pickers">
		<select value={playerOne ?? ''} onchange={(e) => pick(1, e.currentTarget.value)} aria-label="Manager one">
			<option value="">Manager one…</option>
			{#each users.filter((u) => u !== playerTwo) as u}<option value={u}>{label(u)}</option>{/each}
		</select>
		<span class="vs muted">vs</span>
		<select value={playerTwo ?? ''} onchange={(e) => pick(2, e.currentTarget.value)} aria-label="Manager two">
			<option value="">Manager two…</option>
			{#each users.filter((u) => u !== playerOne) as u}<option value={u}>{label(u)}</option>{/each}
		</select>
	</div>
</Card>

{#if playerOne && playerTwo}
	<div class="stack">
		<Card title="Head to head">
			{#if loading}
				<Skeleton rows={5} />
			{:else if rivalry?.matchups?.length}
				<div class="names"><b class="a">{label(playerOne)}</b><b class="b">{label(playerTwo)}</b></div>
				<CompareBar label="Wins" one={rivalry.wins.one} two={rivalry.wins.two} />
				<CompareBar label="Points" one={rivalry.points.one} two={rivalry.points.two} />
				{#if rivalry.ties}<p class="muted note">{rivalry.ties} tied</p>{/if}
			{:else}
				<p class="muted">These managers haven’t played each other yet.</p>
			{/if}
		</Card>

		{#if rivalry?.matchups?.length}
			<Card title="Matchups">
				<table class="tbl">
					<thead><tr><th>Season</th><th>Week</th><th class="r">{label(playerOne)}</th><th class="r">{label(playerTwo)}</th></tr></thead>
					<tbody>
						{#each rivalry.matchups as m}
							{@const a = sum(m.matchup[0]?.points)}
							{@const b = sum(m.matchup[1]?.points)}
							<tr>
								<td class="num">{m.year}</td><td class="num">{m.week}</td>
								<td class="r num" class:win={a > b}>{a.toFixed(2)}</td>
								<td class="r num" class:win2={b > a}>{b.toFixed(2)}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</Card>
		{/if}

		<Card title="Trade history">
			{#each trades as transaction}
				<TransactionItem {transaction} players={playersInfo.players} {teamManagers} />
			{:else}
				<p class="muted">No trades between these two yet.</p>
			{/each}
		</Card>

		{#if r1 && r2}
			<Card title="Performance comparison">
				<CompareBar label="Win %" one={winPct(r1)} two={winPct(r2)} unit="%" />
				<CompareBar label="Wins" one={r1.wins} two={r2.wins} />
				<CompareBar label="Losses" one={r1.losses} two={r2.losses} />
				<CompareBar label="Points for" one={r1.fptsFor} two={r2.fptsFor} />
				<CompareBar label="Points against" one={r1.fptsAgainst} two={r2.fptsAgainst} />
				<CompareBar label="Points per game" one={perGame(r1, 'fptsFor')} two={perGame(r2, 'fptsFor')} />
			</Card>
		{/if}
	</div>
{:else}
	<p class="muted hint">Pick two managers to compare their history.</p>
{/if}

<style>
	.pickers { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
	select { flex: 1 1 200px; padding: 8px 10px; border-radius: var(--radius-sm); background: var(--bg); color: var(--text); border: 1px solid var(--line); font: inherit; }
	.stack { display: grid; gap: var(--gap); margin-top: var(--gap); }
	.names { display: flex; justify-content: space-between; margin-bottom: 4px; }
	.a { color: var(--accent); }
	.b { color: var(--gold); }
	.win { color: var(--accent); font-weight: 700; }
	.win2 { color: var(--gold); font-weight: 700; }
	.note { margin: 8px 0 0; font-size: 12px; }
	.hint { text-align: center; margin-top: 32px; }
</style>
