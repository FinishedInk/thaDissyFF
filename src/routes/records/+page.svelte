<script>
	import Card from '$lib/ui/Card.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import RecordsView from '$lib/features/records/RecordsView.svelte';

	let { data } = $props();
</script>

<svelte:head><title>Records | Tha Dissy</title></svelte:head>

<div class="l-page">
	{#await data.recordsInfo}
		<Card title="Records"><Skeleton rows={10} /></Card>
	{:then [leagueData, transactionsInfo, teamManagers]}
		<RecordsView {leagueData} totals={transactionsInfo.totals} transactionsStale={transactionsInfo.stale} {teamManagers} />
	{:catch error}
		<Card title="Records"><p class="muted">Couldn’t load records: {error.message}</p></Card>
	{/await}
</div>
