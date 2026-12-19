<script>
	import Card from '$lib/ui/Card.svelte';

	// rows: [{ label, sub?, value }] already ranked. Shows `initial`, expands to `max`.
	let { title, rows, initial = 10, max = 20 } = $props();
	let expanded = $state(false);
	const capped = $derived(rows.slice(0, max));
	const shown = $derived(expanded ? capped : capped.slice(0, initial));
</script>

<Card {title}>
	<table class="tbl">
		<tbody>
			{#each shown as r, i}
				<tr>
					<td class="num muted rank">{i + 1}</td>
					<td>{r.label}{#if r.sub}<div class="muted sub">{r.sub}</div>{/if}</td>
					<td class="r num val" class:gold={i === 0}>{r.value}</td>
				</tr>
			{:else}
				<tr><td class="muted">Nothing here yet.</td></tr>
			{/each}
		</tbody>
	</table>
	{#if capped.length > initial}
		<button class="more" onclick={() => (expanded = !expanded)} aria-expanded={expanded}>
			{expanded ? 'Show less' : `Show more (top ${capped.length})`}
		</button>
	{/if}
</Card>

<style>
	.rank { width: 28px; }
	.sub { font-size: 12px; }
	.val { white-space: nowrap; }
	.gold { color: var(--gold); font-weight: 700; }
	.more { margin-top: 8px; width: 100%; padding: 6px; border-radius: var(--radius-sm); background: var(--surface-2); border: 1px solid var(--line); color: var(--text); font: inherit; font-size: 13px; cursor: pointer; }
	.more:hover { border-color: var(--accent); }
</style>
