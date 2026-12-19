export const sortStandings = (info) =>
	Object.values(info).sort((a, b) => b.wins - a.wins || b.ties - a.ties || b.fpts - a.fpts);
