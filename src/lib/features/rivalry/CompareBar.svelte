<script>
	let { label, one, two, unit = '' } = $props();
	const total = $derived((one || 0) + (two || 0));
	const pct = $derived(total ? ((one || 0) / total) * 100 : 50);
	const f = (n) => (Number.isInteger(Number(n)) ? Number(n) : Number(n).toFixed(2));
</script>

<div class="cb">
	<div class="vals"><b class="num a" class:lead={one > two}>{f(one || 0)}{unit}</b><span class="muted">{label}</span><b class="num b" class:lead={two > one}>{f(two || 0)}{unit}</b></div>
	<div class="bar" role="img" aria-label="{label}: {f(one || 0)} to {f(two || 0)}"><i style="width:{pct}%"></i></div>
</div>

<style>
	.cb { margin: 10px 0; }
	.vals { display: flex; justify-content: space-between; align-items: baseline; font-size: 14px; gap: 8px; }
	.vals span { font-size: 12px; text-transform: uppercase; letter-spacing: 0.8px; }
	.a.lead { color: var(--accent); }
	.b.lead { color: var(--gold); }
	.bar { height: 8px; border-radius: 4px; background: var(--gold); overflow: hidden; margin-top: 4px; }
	.bar i { display: block; height: 100%; background: var(--accent); }
</style>
