<script>
	import Card from '$lib/ui/Card.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import TransactionsView from '$lib/features/transactions/TransactionsView.svelte';

	let { data } = $props();
	const loaded = $derived(Promise.all([data.transactionsData, data.playersData, data.leagueTeamManagersData]));
</script>

<svelte:head><title>Transactions | Tha Dissy</title></svelte:head>

<div class="l-page">
	{#await loaded}
		<Card title="Transactions"><Skeleton rows={10} /></Card>
	{:then [{ transactions }, playersInfo, teamManagers]}
		<TransactionsView {transactions} {playersInfo} {teamManagers} />
	{:catch error}
		<Card title="Transactions"><p class="muted">Couldn’t load transactions: {error.message}</p></Card>
	{/await}
</div>
