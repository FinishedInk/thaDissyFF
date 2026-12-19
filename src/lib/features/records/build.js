// Pure helpers that turn Sleeper record data into display rows: { label, sub, value }.
// ctx = { team(rosterID, year) -> name, manager(managerID) -> name, key, year? }

const f2 = (n) => (Number(n) || 0).toFixed(2);
const desc = (a, k) => [...(a ?? [])].sort((x, y) => y[k] - x[k]);
const asc = (a, k) => [...(a ?? [])].sort((x, y) => x[k] - y[k]);
const weekLabel = (r, key, withYear) => `${withYear ? `${r.year} · ` : ''}${key === 'regularSeasonData' ? 'Week ' : ''}${r.week}`;

export const weekRows = (arr, ctx, { low = false, withYear = true } = {}) =>
	(low ? asc : desc)(arr, 'fpts').map((r) => ({
		label: ctx.team(r.rosterID, r.year ?? ctx.year),
		sub: weekLabel({ ...r, year: r.year ?? ctx.year }, ctx.key, withYear),
		value: f2(r.fpts)
	}));

export const seasonRows = (arr, ctx, { low = false } = {}) =>
	(low ? asc : desc)(arr, 'fptsPerGame').map((r) => ({
		label: ctx.team(r.rosterID, r.year ?? ctx.year),
		sub: `${r.year ?? ctx.year} · ${f2(r.fptsPerGame)} PPG`,
		value: f2(r.fpts)
	}));

export const gameRows = (arr, ctx, { narrow = false, withYear = true } = {}) =>
	(narrow ? asc : desc)(arr, 'differential').map((r) => {
		const [w, l] = r.home.fpts >= r.away.fpts ? [r.home, r.away] : [r.away, r.home];
		const y = r.year ?? ctx.year;
		return {
			label: `${ctx.team(w.rosterID, y)} over ${ctx.team(l.rosterID, y)}`,
			sub: `${weekLabel({ ...r, year: y }, ctx.key, withYear)} · ${f2(w.fpts)}–${f2(l.fpts)}`,
			value: f2(r.differential)
		};
	});

/** entries: [{ label, wins, ties, losses, fpts, fptsAgainst, potentialPoints?, trade?, waiver? }] */
export const rankingRows = (entries) => {
	const g = (e) => e.wins + e.ties + e.losses;
	const pct = (e) => (g(e) ? ((e.wins + e.ties / 2) / g(e)) * 100 : 0);
	// games actually played (median games would otherwise double count); older cached data falls back to W+L+T
	const played = (e) => e.games || g(e);
	const h2hGames = (e) => (e.h2hWins ?? 0) + (e.h2hLosses ?? 0) + (e.h2hTies ?? 0);
	const h2hPct = (e) => (h2hGames(e) ? (((e.h2hWins ?? 0) + (e.h2hTies ?? 0) / 2) / h2hGames(e)) * 100 : 0);
	const by = (fn) => [...entries].sort((a, b) => fn(b) - fn(a));
	return {
		h2h: entries.some((e) => h2hGames(e) > 0)
			? by(h2hPct).map((e) => ({ label: e.label, sub: `${e.h2hWins}-${e.h2hLosses}${e.h2hTies ? `-${e.h2hTies}` : ''}`, value: `${f2(h2hPct(e))}%` }))
			: [],
		winPct: by(pct).map((e) => ({ label: e.label, sub: `${e.wins}-${e.losses}${e.ties ? `-${e.ties}` : ''}`, value: `${f2(pct(e))}%` })),
		points: by((e) => e.fpts).map((e) => ({ label: e.label, sub: `PA ${f2(e.fptsAgainst)} · ${f2(played(e) ? e.fpts / played(e) : 0)} PPG`, value: f2(e.fpts) })),
		iq: entries
			.filter((e) => e.potentialPoints)
			.sort((a, b) => b.fpts / b.potentialPoints - a.fpts / a.potentialPoints)
			.map((e) => ({ label: e.label, sub: `${f2(e.fpts)} of ${f2(e.potentialPoints)} possible`, value: `${f2((e.fpts / e.potentialPoints) * 100)}%` })),
		trades: by((e) => e.trade ?? 0).map((e) => ({ label: e.label, value: `${e.trade ?? 0}` })),
		waivers: by((e) => e.waiver ?? 0).map((e) => ({ label: e.label, value: `${e.waiver ?? 0}` }))
	};
};

/** All-time: leagueManagerRecords is keyed by managerID. */
export const managerEntries = (records, totals, ctx) =>
	Object.entries(records ?? {}).map(([id, r]) => ({
		label: ctx.manager(id),
		wins: r.wins, ties: r.ties, losses: r.losses,
		fpts: r.fptsFor, fptsAgainst: r.fptsAgainst, potentialPoints: r.potentialPoints,
		games: r.games, h2hWins: r.h2hWins, h2hLosses: r.h2hLosses, h2hTies: r.h2hTies,
		trade: totals?.allTime?.[id]?.trade ?? 0,
		waiver: totals?.allTime?.[id]?.waiver ?? 0
	}));

/** One season: leagueRosterRecords is keyed by rosterID, each with a years[] array. */
export const seasonEntries = (records, totals, year, ctx) =>
	Object.entries(records ?? {}).flatMap(([rosterID, rec]) =>
		(rec.years ?? [])
			.filter((s) => String(s.year) === String(year))
			.map((s) => ({
				label: ctx.team(rosterID, year),
				rosterID,
				wins: s.wins, ties: s.ties, losses: s.losses,
				fpts: s.fpts, fptsAgainst: s.fptsAgainst, fptsPerGame: s.fptsPerGame, potentialPoints: s.potentialPoints,
				games: s.games, h2hWins: s.h2hWins, h2hLosses: s.h2hLosses, h2hTies: s.h2hTies,
				trade: totals?.seasons?.[year]?.[rosterID]?.trade ?? 0,
				waiver: totals?.seasons?.[year]?.[rosterID]?.waiver ?? 0
			}))
	);

export const seasonPointRows = (entries, { low = false } = {}) =>
	[...entries].sort((a, b) => (low ? a.fpts - b.fpts : b.fpts - a.fpts)).map((e) => ({ label: e.label, sub: `${f2(e.fptsPerGame)} PPG`, value: f2(e.fpts) }));

const pctOf = (a, b) => (b ? `${f2((a / b) * 100)}%` : '–');

/** Season totals of best-ball potential points for one season's entries (see seasonEntries). */
export const potentialRows = (entries) =>
	entries
		.filter((e) => e.potentialPoints)
		.sort((a, b) => b.potentialPoints - a.potentialPoints)
		.map((e) => ({ label: e.label, sub: `Scored ${f2(e.fpts)} (${pctOf(e.fpts, e.potentialPoints)})`, value: f2(e.potentialPoints) }));

/** All-time: the best season-long potential point totals across every roster and year. */
export const allTimePotentialRows = (rosterRecords, ctx) =>
	Object.entries(rosterRecords ?? {})
		.flatMap(([rosterID, rec]) => (rec.years ?? []).filter((s) => s.potentialPoints).map((s) => ({ rosterID, ...s })))
		.sort((a, b) => b.potentialPoints - a.potentialPoints)
		.map((s) => ({ label: ctx.team(s.rosterID, s.year), sub: `${s.year} · scored ${f2(s.fpts)} (${pctOf(s.fpts, s.potentialPoints)})`, value: f2(s.potentialPoints) }));
