<script>
	let { src, size = 24 } = $props();
</script>

<img class="av" {src} alt="" width={size} height={size} loading="lazy" />

<style>
	.av { border-radius: 50%; object-fit: cover; background: var(--surface-2); flex: none; }
</style>
