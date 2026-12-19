<script>
	import { onMount } from 'svelte';
	import Card from '$lib/ui/Card.svelte';
	import { getNews } from '$lib/utils/helper';

	let { news } = $props();
	const PER = 10;
	let articles = $state(news.articles ?? []);
	let page = $state(0);
	const pages = $derived(Math.max(1, Math.ceil(articles.length / PER)));
	const shown = $derived(articles.slice(page * PER, (page + 1) * PER));

	onMount(async () => {
		if (!news.fresh) {
			const fresh = await getNews(null, true).catch(() => null);
			if (fresh?.articles) articles = fresh.articles;
		}
	});
</script>

<Card title="Fantasy news">
	{#each shown as a}
		<article>
			<div class="head">
				{#if a.icon}<img src={a.icon} alt="" width="20" height="20" loading="lazy" />{/if}
				{#if a.link}<a href={a.link} target="_blank" rel="noopener noreferrer">{a.title}</a>{:else}<b>{a.title}</b>{/if}
			</div>
			{#if a.article}<div class="body">{@html a.article}</div>{/if}
			<div class="meta muted">{#if a.author}{a.author} · {/if}{a.date}</div>
		</article>
	{:else}
		<p class="muted">No news right now.</p>
	{/each}
	{#if pages > 1}
		<div class="pager">
			<button disabled={page === 0} onclick={() => (page -= 1)}>Previous</button>
			<span class="muted num">{page + 1} / {pages}</span>
			<button disabled={page >= pages - 1} onclick={() => (page += 1)}>Next</button>
		</div>
	{/if}
</Card>

<style>
	article { padding: 12px 0; border-bottom: 1px solid var(--line); }
	article:last-of-type { border-bottom: 0; }
	.head { display: flex; align-items: center; gap: 8px; font-weight: 600; }
	.head img { border-radius: 4px; flex: none; }
	.body { margin-top: 6px; color: var(--muted); font-size: 14px; max-height: 7.5em; overflow: hidden; }
	.body :global(img) { max-width: 100%; height: auto; }
	.body :global(a) { color: var(--accent); }
	.meta { margin-top: 6px; font-size: 12px; }
	.pager { display: flex; justify-content: center; align-items: center; gap: 12px; margin-top: 12px; }
	.pager button { padding: 6px 14px; border-radius: var(--radius-sm); background: var(--surface-2); border: 1px solid var(--line); color: var(--text); font: inherit; cursor: pointer; }
	.pager button:disabled { opacity: 0.4; cursor: default; }
</style>
