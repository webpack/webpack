/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// The comment that excuses one spot `tooling/type-coverage.js` counts:
// `// types-coverage-ignore <kind>: <reason>`, on the line above the code or
// the block comment holding the spot.

/** @typedef {"any" | "unknown" | "object" | "Function" | "untyped"} IgnoredKind */

/** @typedef {[number, number]} LineRange a first and a last line, from 1 */

/**
 * @typedef {object} Ignore
 * @property {number} line the comment's line, from 1
 * @property {IgnoredKind} kind the kind it excuses
 * @property {number} start the first line it covers
 * @property {number} end the last line it covers
 */

const IGNORE_REGEXP = /^\s*\/\/ types-coverage-ignore\b(.*)$/;
const IGNORE_BODY_REGEXP = /^ (any|unknown|object|Function|untyped): \S/;

/**
 * Finds the comments of a source; each covers the next line that is no `//`
 * comment, or the whole block comment that line opens.
 * @param {string} source the source
 * @param {LineRange[]=} literals the lines each template literal of several lines spans, whose text holds no comment
 * @returns {{ ignores: Ignore[], malformed: number[] }} the comments, and the lines of those naming no kind or no reason
 */
const findIgnores = (source, literals = []) => {
	/** @type {Ignore[]} */
	const ignores = [];
	/** @type {number[]} */
	const malformed = [];
	if (!source.includes("types-coverage-ignore")) return { ignores, malformed };
	const lines = source.split(/\r?\n/);
	// Whether a quoted string goes on into the next line, over a backslash.
	let continues = false;
	for (const [index, text] of lines.entries()) {
		/** @type {boolean} */
		const continued = continues;
		continues = text.endsWith("\\") && (continued || !/^\s*\/\//.test(text));
		const comment = IGNORE_REGEXP.exec(text);
		if (
			comment === null ||
			continued ||
			literals.some(([first, last]) => index + 1 > first && index + 1 <= last)
		) {
			continue;
		}
		const body = IGNORE_BODY_REGEXP.exec(comment[1]);
		if (body === null) {
			malformed.push(index + 1);
			continue;
		}
		let start = index + 1;
		while (start < lines.length && /^\s*\/\//.test(lines[start])) start++;
		let end = start;
		if (start < lines.length && /^\s*\/\*/.test(lines[start])) {
			while (end < lines.length - 1 && !lines[end].includes("*/")) end++;
		}
		ignores.push({
			line: index + 1,
			kind: /** @type {IgnoredKind} */ (body[1]),
			start: start + 1,
			end: end + 1
		});
	}
	return { ignores, malformed };
};

/**
 * Drops the spots comments excuse, one per comment, so a second spot beside an
 * excused one still counts.
 * @template {{ line: number }} T
 * @param {T[]} spots the spots of one file
 * @param {Ignore[]} ignores the file's comments for the kinds in `spots`
 * @param {(spot: T) => IgnoredKind} kindOf tells a spot's kind
 * @returns {{ kept: T[], unused: Ignore[] }} the spots left, and the comments that excuse none
 */
const applyIgnores = (spots, ignores, kindOf) => {
	const kept = [...spots];
	const unused = ignores.filter(({ kind, start, end }) => {
		const index = kept.findIndex(
			(spot) => kindOf(spot) === kind && spot.line >= start && spot.line <= end
		);
		if (index === -1) return true;
		kept.splice(index, 1);
		return false;
	});
	return { kept, unused };
};

module.exports.applyIgnores = applyIgnores;
module.exports.findIgnores = findIgnores;
