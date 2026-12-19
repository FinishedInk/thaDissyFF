<script>
	import Card from '$lib/ui/Card.svelte';
	import StandingsTable from '$lib/features/standings/StandingsTable.svelte';

	let { data } = $props();
</script>

<svelte:head><title>Standings | Tha Dissy</title></svelte:head>

<div class="l-page">
	<Card title="Standings">
		<StandingsTable standingsData={data.standingsData} teamManagersData={data.teamManagersData} />
	</Card>
</div>
