/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { SourceMap } from "../../../lib/util/SourceProcessor.js" */
/** @import { Report } from "./relations.js" */

/**
 * A text of the print with the one of the source its first place maps to, one
 * string where both spell it alike.
 * @typedef {string | [string, string]} MapAnchor
 */

const MAP_RELATION = "source map";

/** How much of a text a finding shows. */
const SHOWN = 20;

// What opens a quoted key, an escaped name or a number, each printed as a name.
const RESPELLED = /["'\\\d.]/;

const NAME = /[\p{ID_Start}$_#][\p{ID_Continue}$\u200C\u200D]*/uy;
const SOURCE_LINE = /\r\n|[\n\r\u2028\u2029]/g;

/**
 * @param {string} text a text
 * @param {RegExp} ends its line ends
 * @returns {number[]} where each line starts
 */
const lineStarts = (text, ends) => {
	const starts = [0];
	for (const end of text.matchAll(ends)) {
		starts.push(end.index + end[0].length);
	}
	starts.push(text.length + 1);
	return starts;
};

const DIGITS =
	"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/**
 * @param {string} mappings a map's `mappings`
 * @returns {number[][][]} per printed line, its segments: the column, then the source, its line and column, and the name, where it has them
 */
const decode = (mappings) => {
	// The column starts over on each line, the rest runs on from the last.
	const state = [0, 0, 0, 0, 0];
	return mappings.split(";").map((line) => {
		state[0] = 0;
		return line
			.split(",")
			.filter(Boolean)
			.map((segment) => {
				/** @type {number[]} */
				const fields = [];
				let value = 0;
				let scale = 1;
				for (const character of segment) {
					const digit = DIGITS.indexOf(character);
					value += (digit % 32) * scale;
					scale *= 32;
					if (digit >= 32) continue;
					const field = fields.length;
					const half = Math.floor(value / 2);
					state[field] += value % 2 === 1 ? -half : half;
					fields.push(state[field]);
					value = 0;
					scale = 1;
				}
				return fields;
			});
	});
};

/**
 * @param {string} text a text
 * @param {number} at an offset
 * @returns {string} the name that starts there, empty where none does
 */
const nameAt = (text, at) => {
	NAME.lastIndex = at;
	const found = NAME.exec(text);
	return found === null ? "" : found[0];
};

/**
 * Whether a map stays inside its print and its source, in order, each name
 * maps to itself where the print renames and rewrites nothing, and each anchor
 * to the text it names.
 * @param {string} code a print
 * @param {SourceMap} map its map
 * @param {string} source the source
 * @param {{ names: boolean, anchors?: MapAnchor[] }} held whether names are held, and the anchors
 * @returns {Report[]} what it maps apart
 */
const mapReports = (code, map, source, { names, anchors = [] }) => {
	/** @type {Report[]} */
	const reports = [];
	/**
	 * @param {string} what what is broken
	 * @param {number} from where in the print
	 * @param {string} to what it maps to
	 * @returns {void}
	 */
	const report = (what, from, to) => {
		reports.push({
			relation: MAP_RELATION,
			what,
			repro: `    ${JSON.stringify(code.slice(from, from + SHOWN))} -> ${to}`
		});
	};
	const printed = lineStarts(code, /\n/g);
	const original = lineStarts(source, SOURCE_LINE);
	/** @type {Map<number, number>} */
	const places = new Map();
	for (const [line, segments] of decode(map.mappings).entries()) {
		let last = -1;
		for (const segment of segments) {
			const from = printed[line] + segment[0];
			if (segment[0] < last) report("goes back", from, String(segment));
			last = segment[0];
			if (line + 1 >= printed.length || from >= printed[line + 1]) {
				report("passes the print's line", from, String(segment));
				continue;
			}
			if (segment.length < 4) continue;
			const [, , row, column] = segment;
			if (
				row + 1 >= original.length ||
				original[row] + column >= original[row + 1]
			) {
				report("passes the source's line", from, String(segment));
				continue;
			}
			const to = original[row] + column;
			places.set(from, to);
			if (!names) continue;
			const name = nameAt(code, from);
			const spelled = nameAt(source, to);
			if (
				name !== "" &&
				spelled !== "" &&
				name !== spelled &&
				// Either may escape a character of the name the other spells.
				source[to + spelled.length] !== "\\" &&
				code[from + name.length] !== "\\"
			) {
				report("maps a name to another", from, JSON.stringify(spelled));
			} else if (
				name !== "" &&
				spelled === "" &&
				// `finally` has no node: it maps to its block.
				name !== "finally" &&
				!RESPELLED.test(source[to])
			) {
				report("maps a name to no name", from, JSON.stringify(source[to]));
			}
		}
	}
	for (const anchor of anchors) {
		const [text, spelled] =
			typeof anchor === "string" ? [anchor, anchor] : anchor;
		const from = code.indexOf(text);
		const to = source.indexOf(spelled);
		if (from === -1 || to === -1) {
			report(`has no anchor ${JSON.stringify(anchor)}`, 0, "nothing");
		} else if (places.get(from) !== to) {
			const at = places.get(from);
			report(
				"maps an anchor elsewhere",
				from,
				at === undefined
					? "nothing"
					: JSON.stringify(source.slice(at, at + SHOWN))
			);
		}
	}
	return reports;
};

module.exports = { MAP_RELATION, mapReports };
