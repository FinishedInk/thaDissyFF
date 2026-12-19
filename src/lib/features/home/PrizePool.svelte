<script>
	import Card from '$lib/ui/Card.svelte';
	import { dues } from '$lib/utils/leagueInfo';

	const money = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
	const rows = [
		['1st place', dues * 3],
		['2nd place', dues * 2],
		['3rd place', dues],
		['Highest weekly points (per week, until Week 15)', dues * 0.25],
		['Most regular season wins', dues * 0.5]
	];
</script>

<Card title="Prize pool">
	<table class="tbl">
		<tbody>
			{#each rows as [label, amt]}
				<tr><td>{label}</td><td class="r num">{money(amt)}</td></tr>
			{/each}
		</tbody>
	</table>
</Card>
