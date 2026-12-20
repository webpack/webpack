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
 * @returns {string} 40000 forms, each holding a paragraph
 */
const source = () =>
	`<!DOCTYPE html><html><body>${"<form><p>x</p></form>".repeat(BIG)}</body></html>`;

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
 * @returns {{ asserted: unknown[] }} the forms entered and exited
 */
const forms = (result, { visits }) => {
	const log = linesOf(visits);
	return { asserted: [only(log, "+form"), only(log, "-form")] };
};

/**
 * @param {import("../../../helpers/fixture").ProcessResult} result the print's result
 * @param {import("../../../helpers/fixture").CheckContext} context the print, its visit log read
 * @returns {{ asserted: unknown[] }} the forms entered and exited, and the walk's balance
 */
const formsBalanced = (result, { visits }) => {
	const log = linesOf(visits);
	return { asserted: [only(log, "+form").length, only(log, "-form").length, ...balanced(log)] };
};

module.exports = {
	forms,
	formsBalanced,
	source,
	walk
};
