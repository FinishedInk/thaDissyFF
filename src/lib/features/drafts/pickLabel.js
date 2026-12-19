/** Pick number label ("2.7") for a board cell. row is 1-based, col is 0-based. */
export const pickLabel = ({ row, col, len, draftType, reversalRound }) => {
	const rev = (n) => len - n; // reversed column position
	if (draftType === 'snake') {
		const flip = reversalRound ? (row < reversalRound && row % 2 === 0) || (row >= reversalRound && row % 2 === 1) : row % 2 === 0;
		return `${row}.${flip ? rev(col) : col + 1}`;
	}
	return `${row}.${!reversalRound || row < reversalRound ? col + 1 : rev(col)}`;
};
