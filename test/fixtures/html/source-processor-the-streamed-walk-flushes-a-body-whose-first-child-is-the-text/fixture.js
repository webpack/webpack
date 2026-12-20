"use strict";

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
 * @param {string[]} log a walk's log
 * @returns {unknown[]} the element each exit closes, then what is left open
 */
const balanced = (log) => {
	/** @type {unknown[]} */
	const out = [];
	/** @type {string[]} */
	const open = [];
	for (const entry of log) {
		if (entry.startsWith("+")) open.push(entry.slice(1));
		else out.push(open.pop());
	}
	out.push(open);
	return out;
};

/**
 * @returns {string} a head of 50000 `<meta>`s that a text ends
 */
const source = () =>
	`<head>${"<meta>".repeat(50000)}x<p>y</p>`;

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
 * @returns {{ asserted: unknown[] }} the metas entered, the last four visits, and the walk's balance
 */
const flushed = (result, { visits }) => {
	const log = linesOf(visits);
	return { asserted: [only(log, "+meta").length, log.slice(-4), ...balanced(log)] };
};

module.exports = {
	flushed,
	source,
	walk
};
