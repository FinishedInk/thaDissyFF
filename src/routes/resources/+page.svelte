<script>
	import Card from '$lib/ui/Card.svelte';
	import Skeleton from '$lib/ui/Skeleton.svelte';
	import ResourceList from '$lib/features/resources/ResourceList.svelte';
	import NewsList from '$lib/features/news/NewsList.svelte';

	let { data } = $props();
</script>

<svelte:head><title>Resources | Tha Dissy</title></svelte:head>

<div class="l-page stack">
	<ResourceList />
	{#await data.articlesData}
		<Card title="Fantasy news"><Skeleton rows={8} /></Card>
	{:then news}
		<NewsList {news} />
	{:catch error}
		<Card title="Fantasy news"><p class="muted">Couldn’t load news: {error.message}</p></Card>
	{/await}
</div>

<style>
	.stack { display: grid; gap: var(--gap); }
</style>
