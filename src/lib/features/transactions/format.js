/**
 * Turns a digested Sleeper transaction ({ rosters, moves: [[null|'origin'|{type,...}]] })
 * into one entry per team: what it added, dropped, or received in a trade.
 */
export const summarize = (t) => {
	const teams = t.rosters.map((rosterID) => ({ rosterID, adds: [], drops: [], gets: [] }));
	for (const move of t.moves) {
		move.forEach((cell, i) => {
			if (!cell || cell === 'origin' || !teams[i]) return;
			if (cell.type === 'Added') teams[i].adds.push({ kind: 'player', id: cell.player, bid: cell.bid });
			else if (cell.type === 'Dropped') teams[i].drops.push({ kind: 'player', id: cell.player });
			else if (cell.type === 'trade') {
				if (cell.player) teams[i].gets.push({ kind: 'player', id: cell.player });
				else if (cell.pick) teams[i].gets.push({ kind: 'pick', ...cell.pick });
				else if (cell.budget) teams[i].gets.push({ kind: 'budget', amount: cell.budget.amount });
			}
		});
	}
	return { id: t.id, type: t.type, date: t.date, season: t.season, teams };
};
