"use strict";

/**
 * @returns {string} an outer `<div>` of 40000 paragraphs, past the streaming threshold
 */
const source = () =>
	`<div id=outer>${"<p><b>x</b></p>".repeat(40000)}</div>`;

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the HTML parser's enums
 * @returns {Record<number, EXPECTED_ANY>} visitors logging the outer `<div>`'s end at its first enter and exit
 */
const ends = (log, enums) => {
	let entered = false;
	let exited = false;
	return {
		[enums.NodeType.Element]: {
			enter: (path) => {
				if (path.name() === "div" && !entered) {
					entered = true;
					log.push(`enter ${path.range()[1]}`);
				}
			},
			exit: (path) => {
				if (path.name() === "div" && !exited) {
					exited = true;
					log.push(`exit ${path.range()[1]}`);
				}
			}
		}
	};
};

/**
 * @param {import("../../../helpers/fixture").ProcessResult} result the print's result
 * @param {import("../../../helpers/fixture").CheckContext} context the print, its visit log read
 * @returns {{ asserted: unknown[] }} the outer `<div>`'s end at enter and at exit
 */
const endsAtBoth = (result, { visits }) => {
	const ends = visits.split("\n").map((line) => Number(line.split(" ")[1]));
	return { asserted: ends };
};

module.exports = {
	ends,
	endsAtBoth,
	source
};
