<script>
	import Card from '$lib/ui/Card.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import AwardsView from '$lib/features/awards/AwardsView.svelte';

	let { data } = $props();
	const loaded = $derived(Promise.all([data.awardsData, data.teamManagersData]));
</script>

<svelte:head><title>Awards | Tha Dissy</title></svelte:head>

<div class="l-page stack">
	{#await loaded}
		<Card title="Awards"><Skeleton rows={8} /></Card>
	{:then [podiums, teamManagers]}
		{#each podiums as podium}
			<AwardsView {podium} {teamManagers} />
		{:else}
			<Card title="Awards"><p class="muted">No seasons have been completed yet, so no awards have been earned.</p></Card>
		{/each}
	{:catch error}
		<Card title="Awards"><p class="muted">Couldn’t load awards: {error.message}</p></Card>
	{/await}
</div>

<style>
	.stack { display: grid; gap: var(--gap); }
</style>
