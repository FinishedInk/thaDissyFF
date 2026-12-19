<script>
	import Card from '$lib/ui/Card.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import RivalryView from '$lib/features/rivalry/RivalryView.svelte';

	let { data } = $props();
	const loaded = $derived(Promise.all([data.leagueTeamManagerData, data.playersData, data.transactionsData, data.recordsData]));
</script>

<svelte:head><title>Rivalry | Tha Dissy</title></svelte:head>

<div class="l-page">
	{#await loaded}
		<Card title="Rivalry"><Skeleton rows={8} /></Card>
	{:then [teamManagers, playersInfo, transactionsInfo, recordsInfo]}
		<RivalryView {teamManagers} {playersInfo} {transactionsInfo} {recordsInfo} playerOne={data.playerOne} playerTwo={data.playerTwo} />
	{:catch error}
		<Card title="Rivalry"><p class="muted">Couldn’t load rivalry data: {error.message}</p></Card>
	{/await}
</div>
