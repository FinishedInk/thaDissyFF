<script>
	import Card from '$lib/ui/Card.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import DraftBoard from '$lib/features/drafts/DraftBoard.svelte';

	let { data } = $props();
	const upcoming = $derived(Promise.all([data.upcomingDraftData, data.leagueTeamManagersData, data.playersData]));
	const previous = $derived(Promise.all([data.previousDraftsData, data.leagueTeamManagersData, data.playersData]));
</script>

<svelte:head><title>Drafts | Tha Dissy</title></svelte:head>

<div class="l-page stack">
	{#await upcoming}
		<Card title="Upcoming draft"><Skeleton rows={8} /></Card>
	{:then [draftData, teamManagers, { players }]}
		<Card title={`Upcoming ${draftData.year} draft`}>
			<DraftBoard {draftData} {teamManagers} {players} />
		</Card>
	{:catch error}
		<Card title="Upcoming draft"><p class="muted">Couldn’t load the upcoming draft: {error.message}</p></Card>
	{/await}

	{#await previous}
		<Card title="Previous drafts"><Skeleton rows={8} /></Card>
	{:then [drafts, teamManagers, { players }]}
		{#each drafts as draftData}
			<Card title={`${draftData.year} draft`}>
				<DraftBoard {draftData} {teamManagers} {players} previous />
			</Card>
		{/each}
	{:catch error}
		<Card title="Previous drafts"><p class="muted">Couldn’t load previous drafts: {error.message}</p></Card>
	{/await}
</div>

<style>
	.stack { display: grid; gap: var(--gap); }
</style>
