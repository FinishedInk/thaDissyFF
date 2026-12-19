<script>
	import { page } from '$app/state';
	import { tabs } from '$lib/utils/tabs';
	import { leagueName, enableBlog } from '$lib/utils/leagueInfo';

	let open = $state(false);
	const visible = tabs.filter((t) => t.key !== 'blog' || enableBlog);
	const isActive = (dest) => (dest === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(dest));
	const external = (dest) => dest.startsWith('http');

	$effect(() => {
		page.url.pathname;
		open = false;
	});
</script>

<header>
	<a class="brand" href="/">{leagueName}</a>
	<button class="burger" aria-expanded={open} aria-controls="nav" onclick={() => (open = !open)}>Menu</button>
	<nav id="nav" class:open>
		{#each visible as tab}
			{#if tab.nest}
				<div class="group">
					<button type="button" class="grouplabel">{tab.label}</button>
					<div class="menu">
						{#each tab.children as c}
							<a href={c.dest} target={external(c.dest) ? '_blank' : null} rel={external(c.dest) ? 'noopener noreferrer' : null} class:active={!external(c.dest) && isActive(c.dest)}>{c.label}</a>
						{/each}
					</div>
				</div>
			{:else}
				<a href={tab.dest} class:active={isActive(tab.dest)}>{tab.label}</a>
			{/if}
		{/each}
	</nav>
</header>

<style>
	header { position: relative; display: flex; align-items: center; gap: 20px; height: var(--header-h); padding: 0 16px; background: var(--surface); border-bottom: 1px solid var(--line); }
	.brand { font-weight: 800; letter-spacing: 0.5px; font-size: 18px; white-space: nowrap; }
	.brand:hover { text-decoration: none; }
	nav { display: flex; align-items: center; gap: 4px; flex: 1; }
	nav a, .grouplabel { padding: 8px 12px; border-radius: var(--radius-sm); color: var(--text); font-size: 14px; cursor: pointer; }
	nav a:hover, .grouplabel:hover { background: var(--surface-2); text-decoration: none; }
	nav a.active { color: var(--accent); }
	.group { position: relative; }
	.grouplabel { background: none; border: 0; font: inherit; font-size: 14px; }
	.menu { display: none; position: absolute; top: 100%; left: 0; min-width: 200px; flex-direction: column; background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 6px; box-shadow: 0 12px 32px rgb(0 0 0 / 0.4); z-index: 30; }
	.group:hover .menu, .group:focus-within .menu { display: flex; }
	.burger { display: none; margin-left: auto; background: var(--surface-2); color: var(--text); border: 1px solid var(--line); border-radius: var(--radius-sm); padding: 6px 12px; font: inherit; cursor: pointer; }

	@media (max-width: 860px) {
		.burger { display: inline-flex; }
		nav { display: none; position: absolute; top: 100%; left: 0; right: 0; flex-direction: column; align-items: stretch; background: var(--surface); border-bottom: 1px solid var(--line); padding: 8px 12px 12px; max-height: calc(100vh - var(--header-h) - var(--ticker-h)); overflow: auto; }
		nav.open { display: flex; }
		.menu { display: flex; position: static; background: none; border: 0; box-shadow: none; padding: 0 0 0 12px; }
		.grouplabel { color: var(--muted); font-size: 12px; letter-spacing: 0.8px; text-transform: uppercase; cursor: default; }
	}
</style>
