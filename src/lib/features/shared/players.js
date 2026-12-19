const SLOTS = { WRRB_FLEX: 'W/R', SUPER_FLEX: 'SF', REC_FLEX: 'W/T', FLEX: 'FLX', IDP_FLEX: 'IDP', BN: 'BN' };
export const slotLabel = (s) => SLOTS[s] ?? s;

const INJURY = { Questionable: 'Q', Doubtful: 'D', Out: 'OUT', PUP: 'PUP', IR: 'IR' };
export const injuryTag = (status) => INJURY[status] ?? null;

export const headshot = (id, pos) =>
	pos === 'DEF'
		? `https://sleepercdn.com/images/team_logos/nfl/${String(id).toLowerCase()}.png`
		: `https://sleepercdn.com/content/nfl/players/thumb/${id}.jpg`;

/** players = playersInfo.players (keyed by Sleeper player id). Safe for unknown ids. */
export const playerOf = (players, id) => {
	const p = players?.[id];
	if (!p) return { id, name: String(id) === '0' ? 'Empty' : `Player ${id}`, pos: null, team: null, status: null };
	return { id, name: `${p.fn ?? ''} ${p.ln ?? ''}`.trim(), pos: p.pos, team: p.t, status: p.is ?? null };
};
