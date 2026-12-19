<script>
	let { title = null, children } = $props();
</script>

<section class="card">
	{#if title}<h2>{title}</h2>{/if}
	{@render children?.()}
</section>

<style>
	.card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 14px 16px; min-width: 0; }
	h2 { font-size: 12px; letter-spacing: 0.9px; text-transform: uppercase; color: var(--muted); margin-bottom: 10px; }
</style>
