<script>
	let { children } = $props();
</script>

<!-- Temporary light surface for un-migrated pages. Delete this folder's wrapper as routes get rebuilt. -->
<div class="legacy">{@render children()}</div>

<style>
	.legacy {
		background: #fff;
		color: #1b1b1b;
		color-scheme: light;
		min-height: 70vh;
	}
</style>
