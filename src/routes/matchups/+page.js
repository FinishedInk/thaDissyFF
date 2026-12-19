import { loadPlayers } from '$lib/utils/helper';

export function load({ url }) {
	const week = parseInt(url.searchParams.get('week') ?? '', 10);
	return { queryWeek: Number.isNaN(week) ? null : week, playersData: loadPlayers(null) };
}
