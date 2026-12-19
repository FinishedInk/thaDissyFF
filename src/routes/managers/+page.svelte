<script>
	import Card from '$lib/ui/Card.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import ManagersView from '$lib/features/managers/ManagersView.svelte';

	let { data } = $props();
	// Player names are optional (favourite player only); never block the page on them.
	const loaded = $derived(Promise.all([data.leagueTeamManagersData, Promise.resolve(data.playersData).then((p) => p?.players ?? null).catch(() => null)]));
</script>

<svelte:head><title>Managers | Tha Dissy</title></svelte:head>

<div class="l-page">
	{#await loaded}
		<Card title="Managers"><Skeleton rows={8} /></Card>
	{:then [teamManagers, players]}
		<ManagersView managers={data.managers} {teamManagers} {players} />
	{:catch error}
		<Card title="Managers"><p class="muted">Couldn’t load managers: {error.message}</p></Card>
	{/await}
</div>
