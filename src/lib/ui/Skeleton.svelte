<script>
	let { rows = 5 } = $props();
</script>

<div class="sk" aria-hidden="true">
	{#each Array(rows) as _, i}
		<div class="bar" style="width:{92 - (i % 3) * 14}%"></div>
	{/each}
</div>

<style>
	.sk { display: grid; gap: 10px; padding: 4px 0; }
	.bar { height: 14px; border-radius: 6px; background: linear-gradient(90deg, var(--surface-2), var(--line), var(--surface-2)); background-size: 200% 100%; animation: sh 1.4s linear infinite; }
	@keyframes sh { to { background-position: -200% 0; } }
	@media (prefers-reduced-motion: reduce) { .bar { animation: none; } }
</style>
