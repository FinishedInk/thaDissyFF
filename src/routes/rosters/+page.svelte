<script>
	import Card from '$lib/ui/Card.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import RostersView from '$lib/features/rosters/RostersView.svelte';

	let { data } = $props();
</script>

<svelte:head><title>Rosters | Tha Dissy</title></svelte:head>

<div class="l-page">
	{#await data.rostersInfo}
		<Card title="Rosters"><Skeleton rows={10} /></Card>
	{:then [leagueData, rosterData, teamManagers, playersInfo]}
		<RostersView {leagueData} {rosterData} {teamManagers} {playersInfo} />
	{:catch error}
		<Card title="Rosters"><p class="muted">Couldn’t load rosters: {error.message}</p></Card>
	{/await}
</div>
