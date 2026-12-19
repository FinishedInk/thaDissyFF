<script>
	import Card from '$lib/ui/Card.svelte';
	import TransactionItem from './TransactionItem.svelte';

	let { transactions, playersInfo, teamManagers } = $props();
	const PAGE = 15;
	let filter = $state('all');
	let count = $state(PAGE);

	const players = $derived(playersInfo.players);
	const filtered = $derived(filter === 'all' ? transactions : transactions.filter((t) => t.type === filter));
	const shown = $derived(filtered.slice(0, count));
	const setFilter = (f) => { filter = f; count = PAGE; };
</script>

<div class="chips" role="tablist" aria-label="Filter">
	{#each [['all', 'All'], ['trade', 'Trades'], ['waiver', 'Waivers']] as [k, label]}
		<button role="tab" aria-selected={filter === k} class:on={filter === k} onclick={() => setFilter(k)}>{label}</button>
	{/each}
</div>

<Card title={`Transactions · ${filtered.length}`}>
	{#each shown as transaction}
		<TransactionItem {transaction} {players} {teamManagers} />
	{:else}
		<p class="muted">No transactions yet.</p>
	{/each}

	{#if filtered.length > shown.length}
		<button class="more" onclick={() => (count += PAGE)}>Show more ({filtered.length - shown.length} left)</button>
	{/if}
</Card>

<style>
	.chips { display: flex; gap: 6px; margin-bottom: var(--gap); }
	.chips button { padding: 6px 14px; border-radius: var(--radius-sm); background: var(--surface); border: 1px solid var(--line); color: var(--text); font: inherit; font-size: 13px; cursor: pointer; }
	.chips button.on { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); font-weight: 700; }
	.more { margin-top: 12px; width: 100%; padding: 8px; border-radius: var(--radius-sm); background: var(--surface-2); border: 1px solid var(--line); color: var(--text); font: inherit; cursor: pointer; }
</style>
