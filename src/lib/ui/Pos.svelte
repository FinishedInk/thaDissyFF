<script>
	let { pos } = $props();
</script>

{#if pos}
	<span class="pos" style="--c: var(--pos-{pos.toLowerCase()}, var(--muted))">{pos}</span>
{/if}

<style>
	.pos { display: inline-block; min-width: 34px; text-align: center; padding: 1px 6px; border-radius: 99px; font-size: 11px; font-weight: 700; color: var(--c); border: 1px solid var(--c); background: color-mix(in srgb, var(--c) 14%, transparent); }
</style>
