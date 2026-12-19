<script>
	import Pos from './Pos.svelte';
	import { playerOf, headshot, injuryTag } from '$lib/features/shared/players';

	let { id, players, team = true } = $props();
	const p = $derived(playerOf(players, id));
	const tag = $derived(injuryTag(p.status));
</script>

<span class="pl">
	{#if String(id) !== '0'}
		<img src={headshot(id, p.pos)} alt="" width="28" height="28" loading="lazy" onerror={(e) => (e.currentTarget.style.visibility = 'hidden')} />
	{/if}
	<span class="nm">{p.name}</span>
	{#if tag}<span class="inj">{tag}</span>{/if}
	<Pos pos={p.pos} />
	{#if team && p.team}<span class="tm">{p.team}</span>{/if}
</span>

<style>
	.pl { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }
	img { border-radius: 50%; object-fit: cover; background: var(--surface-2); flex: none; }
	.nm { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.inj { font-size: 10px; font-weight: 800; color: var(--danger); border: 1px solid var(--danger); border-radius: 4px; padding: 0 4px; }
	.tm { color: var(--muted); font-size: 12px; }
</style>
