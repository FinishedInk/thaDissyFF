import { getLeagueData } from "./leagueData"
import { leagueID } from '$lib/utils/leagueInfo';
import { getNflState } from "./nflState"
import { waitForAll } from './multiPromise';
import { get } from 'svelte/store';
import {matchupsStore} from '$lib/stores';

export const getLeagueMatchups = async () => {
	if(get(matchupsStore).matchupWeeks) {
		return get(matchupsStore);
	}

	const [nflState, leagueData] = await waitForAll(
		getNflState(),
		getLeagueData(),
	).catch((err) => { console.error(err); });

	let week = 1;
	if(nflState.season_type == 'regular') {
		week = nflState.display_week;
	} else if(nflState.season_type == 'post') {
		week = 18;
	}
	const year = leagueData.season;
	const regularSeasonLength = leagueData.settings.playoff_week_start - 1;

	// pull in all matchup data for the season
	const matchupsPromises = [];
	for(let i = 1; i < leagueData.settings.playoff_week_start; i++) {
		matchupsPromises.push(fetch(`https://api.sleeper.app/v1/league/${leagueID}/matchups/${i}`, {compress: true}))
	}
	const matchupsRes = await waitForAll(...matchupsPromises);

	// convert the json matchup responses
	const matchupsJsonPromises = [];
	for(const matchupRes of matchupsRes) {
		const data = matchupRes.json();
		matchupsJsonPromises.push(data)
		if (!matchupRes.ok) {
			throw new Error(data);
		}
	}
	const matchupsData = await waitForAll(...matchupsJsonPromises).catch((err) => { console.error(err); }).catch((err) => { console.error(err); });

	const matchupWeeks = [];
	// process all the matchups
	for(let i = 1; i < matchupsData.length + 1; i++) {
		const processed = processMatchups(matchupsData[i - 1], i);
		if(processed) {
			matchupWeeks.push({
				matchups: processed.matchups,
				week: processed.week
			});
		}
	}

	// playoff weeks (kept separate so regular-season consumers are unaffected): only weeks that have been played
	const playoffWeeks = [];
	const playoffStart = leagueData.settings.playoff_week_start;
	const playoffEnd = (leagueData.status == 'complete' || nflState.season_type == 'post') ? 18 : Math.min(18, week);
	if(playoffEnd >= playoffStart) {
		try {
			const requests = [];
			for(let i = playoffStart; i <= playoffEnd; i++) {
				requests.push(fetch(`https://api.sleeper.app/v1/league/${leagueID}/matchups/${i}`, {compress: true}));
			}
			const responses = await waitForAll(...requests);
			const bodies = await waitForAll(...responses.map((r) => r.json()));
			bodies.forEach((data, idx) => {
				if(!Array.isArray(data) || !data.some((m) => m.points > 0)) return;
				const processed = processMatchups(data, playoffStart + idx, true);
				if(processed) {
					playoffWeeks.push({ matchups: processed.matchups, week: processed.week });
				}
			});
		} catch(err) {
			console.error(err);
		}
	}

	const matchupsResponse = {
		matchupWeeks,
		playoffWeeks,
		year,
		week,
		regularSeasonLength
	}
	
	matchupsStore.update(() => matchupsResponse);

	return matchupsResponse;
}

const processMatchups = (inputMatchups, week, dropUnpaired = false) => {
	if(!inputMatchups || inputMatchups.length == 0) {
		return false;
	}
	const matchups = {};
	for(const match of inputMatchups) {
		if(dropUnpaired && !match.matchup_id) continue;
		if(!matchups[match.matchup_id]) {
			matchups[match.matchup_id] = [];
		}
		matchups[match.matchup_id].push({
			roster_id: match.roster_id,
			starters: match.starters,
			points: match.starters_points,
			total: match.points,
		})
	}
	if(dropUnpaired && Object.keys(matchups).length == 0) {
		return false;
	}
	return {matchups, week};
}
