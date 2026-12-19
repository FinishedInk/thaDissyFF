import { building } from '$app/environment';
import { getLeagueMatchups, getLeagueTeamManagers, getNflState } from '$lib/utils/helper';

// Never resolves: prerendered pages render the loading state instead of hitting Sleeper at build time.
const pending = () => new Promise(() => {});

// Promises are shared by the ticker and every page; helpers cache in stores, so repeat calls are free.
export function load() {
	if (building) {
		return { matchupsData: pending(), teamManagersData: pending(), nflStateData: pending() };
	}
	return {
		matchupsData: getLeagueMatchups(),
		teamManagersData: getLeagueTeamManagers(),
		nflStateData: getNflState()
	};
}
