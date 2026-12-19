<script>
	import Card from '$lib/ui/Card.svelte';
	import { resources, dynasty } from './resources';

	const visible = resources.filter((r) => (r.dynastyOnly ? dynasty : r.redraftOnly ? !dynasty : true));
</script>

<Card title={dynasty ? 'Helpful dynasty resources' : 'Helpful fantasy resources'}>
	<ul>
		{#each visible as r}
			<li>
				<a href={r.url} target="_blank" rel="noopener noreferrer">
					{#if r.icon}<span class="material-icons ic" aria-hidden="true">{r.icon}</span>{/if}
					<span>{r.name}{r.premium ? '*' : ''}</span>
				</a>
			</li>
		{/each}
	</ul>
	<p class="muted note">*Some or all content is behind a paywall</p>
</Card>

<style>
	ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); }
	a { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: var(--radius-sm); color: var(--text); }
	a:hover { background: var(--surface-2); text-decoration: none; }
	.ic { color: var(--accent); font-size: 20px; }
	.note { margin: 10px 0 0; font-size: 12px; }
</style>
