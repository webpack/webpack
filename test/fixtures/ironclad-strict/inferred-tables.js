"use strict";

// Module-level tables that write no type: it is what they hold, as Rust infers
// a `vec![…]`'s; numbers meet as doubles.

// call: canonical("hz")
// call: canonical("no")
// call: longhands("border")
// call: longhands("no")
// call: weight("half")
// call: weight("two")
// call: accepts("linear", "100%")
// call: accepts("radial", "1turn")
// call: accepts("none", "1turn")
// call: white(1)
// call: row(0)
// call: row(1)
// call: isMark(38)
// call: isMark(40)
// call: isKnown("khz")
// call: isKnown("mhz")
// call: scaled(2)

const CC_AMPERSAND = 38;
const CC_ASTERISK = 42;
const EPSILON = 216 / 24389;
const SEED = 0x811c9dc5 | 0;
const HERTZ = "Hz";

const CANONICAL_NAMES = new Map([
	["hz", HERTZ],
	["khz", "kHz"]
]);
const LONGHANDS = new Map([
	["border", ["border-width", "border-style"]],
	["font", ["font-size"]]
]);
const WEIGHTS = new Map([
	["two", 2],
	["half", 0.5]
]);
const LAST_POSITIONS = new Map([
	["linear", new Set(["100%"])],
	["radial", new Set(["100%", "1turn"])]
]);
const WHITE = [0.3457 / 0.3585, 1, (1 - 0.3457 - 0.3585) / 0.3585];
const ROWS = [
	[1, 2, 3],
	[0.5, 0.25]
];
const NAMES = ["hz", "khz"];
// Read as the program starts alone.
const KNOWN = new Set(NAMES);
// Read by nothing.
const UNREAD = new Map([["never", ["read"]]]);
const MARKS = new Set([CC_AMPERSAND, CC_ASTERISK]);

/**
 * @param {string} name a name
 * @returns {string} how it is spelled
 */
const canonical = (name) => {
	const spelled = CANONICAL_NAMES.get(name);
	return spelled === undefined ? `${name}?` : spelled;
};

/**
 * @param {string} name a name
 * @returns {string} what it sets
 */
const longhands = (name) => {
	const found = LONGHANDS.get(name);
	return found === undefined ? "" : found.join(",");
};

/**
 * @param {string} name a name
 * @returns {number} its weight
 */
const weight = (name) => {
	const found = WEIGHTS.get(name);
	return found === undefined ? 0 : found * 3;
};

/**
 * @param {string} name a gradient
 * @param {string} position a position
 * @returns {boolean} whether it says nothing there
 */
const accepts = (name, position) => {
	const positions = LAST_POSITIONS.get(name);
	return positions !== undefined && positions.has(position);
};

/**
 * @param {number} at which
 * @returns {number} it
 */
const white = (at) => WHITE[at] + WHITE[0] + EPSILON;

/**
 * @param {number} at which row
 * @returns {number} its sum
 */
const row = (at) => {
	/** @type {number} */
	let sum = 0;
	for (const value of ROWS[at]) sum += value;
	return sum;
};

/**
 * @param {number} code a character
 * @returns {boolean} whether it is one of the marks
 */
const isMark = (code) => MARKS.has(code);

/**
 * @param {string} name a name
 * @returns {boolean} whether it is known
 */
const isKnown = (name) => KNOWN.has(name);

/**
 * @param {number} by how much
 * @returns {number} the seed scaled
 */
const scaled = (by) => SEED * by;

module.exports = {
	UNREAD,
	accepts,
	canonical,
	isKnown,
	isMark,
	longhands,
	row,
	scaled,
	weight,
	white
};
