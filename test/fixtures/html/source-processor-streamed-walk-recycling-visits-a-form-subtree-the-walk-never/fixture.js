"use strict";

// Past the streaming threshold (49152 nodes), so the walk enters open
// elements, flushes under them and recycles node ids.
const BIG = 40000;

/**
 * @param {string} visits a print's visit log
 * @returns {string[]} the log's lines
 */
const linesOf = (visits) => (visits === "" ? [] : visits.split("\n"));

/**
 * @returns {string} 40000 paragraphs, then a form whose end tag leaves a `<div>` open
 */
const source = () =>
	`<!DOCTYPE html><html><body>${"<p>x</p>".repeat(BIG)}<form><div></form><p>y</p></div></body></html>`;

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
 * @returns {{ asserted: unknown[] }} the log from the form on
 */
const fromForm = (result, { visits }) => {
	const log = linesOf(visits);
	return { asserted: [log.slice(log.indexOf("+form"))] };
};

module.exports = {
	fromForm,
	source,
	walk
};
