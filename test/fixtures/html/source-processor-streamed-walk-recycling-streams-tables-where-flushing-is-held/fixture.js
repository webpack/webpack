"use strict";

const BIG_ROWS = 15000;

/**
 * @param {string} visits a print's visit log
 * @returns {string[]} the log's lines
 */
const linesOf = (visits) => (visits === "" ? [] : visits.split("\n"));

/**
 * @param {string[]} log a walk's log
 * @param {string} entry one entry
 * @returns {string[]} the entries equal to it
 */
const only = (log, entry) => log.filter((e) => e === entry);

/**
 * @returns {string} 15000 one-cell tables
 */
const source = () =>
	`<!DOCTYPE html><html><body>${"<table><tr><td>a</td></tr></table>".repeat(BIG_ROWS)}</body></html>`;

/**
 * @param {string[]} log the visit log
 * @param {import("../../../helpers/fixture").SyntaxEnums} enums the HTML parser's enums
 * @returns {Record<number, EXPECTED_ANY>} visitors logging `+tag` and `-tag`
 */
const walk = (log, enums) => ({
	[enums.NodeType.Element]: {
		enter: (path) => {
			log.push(`+${path.name()}`);
		},
		exit: (path) => log.push(`-${path.name()}`)
	}
});

/**
 * @param {import("../../../helpers/fixture").ProcessResult} result the print's result
 * @param {import("../../../helpers/fixture").CheckContext} context the print, its visit log read
 * @returns {{ asserted: unknown[] }} the tables and cells entered
 */
const tables = (result, { visits }) => {
	const log = linesOf(visits);
	return { asserted: [only(log, "+table"), only(log, "+td")] };
};

module.exports = {
	source,
	tables,
	walk
};
