// Pure helpers for league records. No imports, so they can be unit tested.

/**
 * Head-to-head record per roster from raw Sleeper matchup weeks.
 * Only real opponent pairings count, so "vs. league median" games are never included.
 * @param {Object[][]} weeks array of weeks, each an array of Sleeper matchup entries
 * @returns {Object} { [rosterID]: { wins, losses, ties } }
 */
export const tallyH2H = (weeks) => {
	const tally = {};
	const bump = (id, key) => {
		if (!tally[id]) tally[id] = { wins: 0, losses: 0, ties: 0 };
		tally[id][key]++;
	};
	for (const week of weeks ?? []) {
		const groups = {};
		for (const m of week ?? []) {
			if (!m.roster_id || !m.matchup_id) continue;
			(groups[m.matchup_id] ??= []).push(m);
		}
		for (const g of Object.values(groups)) {
			if (g.length !== 2) continue;
			const [a, b] = g;
			if (!a.points && !b.points) continue; // week not played yet
			if (a.points > b.points) { bump(a.roster_id, 'wins'); bump(b.roster_id, 'losses'); }
			else if (b.points > a.points) { bump(b.roster_id, 'wins'); bump(a.roster_id, 'losses'); }
			else { bump(a.roster_id, 'ties'); bump(b.roster_id, 'ties'); }
		}
	}
	return tally;
};

/**
 * Games (weeks) actually played against an opponent.
 * Median seasons count every week twice in wins+losses+ties, so fall back to half of that.
 */
export const gamesPlayed = ({ h2h, decided, hasMedian }) => {
	if (h2h) return h2h.wins + h2h.losses + h2h.ties;
	return hasMedian ? decided / 2 : decided;
};
