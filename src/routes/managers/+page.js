import { getLeagueTeamManagers, loadPlayers, managers } from '$lib/utils/helper';

export async function load() {
	return {
		managers,
		leagueTeamManagersData: getLeagueTeamManagers(),
		playersData: loadPlayers(null)
	};
}
