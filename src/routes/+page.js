import { getLeagueStandings } from '$lib/utils/helper';

export function load() {
	return { standingsData: getLeagueStandings() };
}
