// Pure helpers over getLeagueMatchups().matchupWeeks: [{ week, matchups: { [id]: [{roster_id, total}] } }]
const entries = (w) => Object.values(w.matchups).flat();

export const weekTotal = (w) => entries(w).reduce((s, m) => s + (m.total || 0), 0);

export const latestPlayedWeek = (weeks) => [...weeks].reverse().find((w) => weekTotal(w) > 0) ?? null;

export const playedWeeks = (weeks) => weeks.filter((w) => weekTotal(w) > 0);

export const gamesOf = (w) => Object.values(w.matchups).filter((g) => g.length === 2);

/** Highest-scoring roster for each played week. */
export const weeklyHighs = (weeks) =>
	playedWeeks(weeks).map((w) => {
		const top = entries(w).reduce((a, b) => (b.total > a.total ? b : a));
		return { week: w.week, rosterID: top.roster_id, total: top.total };
	});

/** Regular-season weeks followed by any playoff weeks that have been played. */
export const allWeeks = (m) => [...m.matchupWeeks, ...(m.playoffWeeks ?? [])];
