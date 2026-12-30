"use strict";

// What `exec`, `match`, `search`, `replace` and `split` give, compiled.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const NUMERIC = /^(-?\d+(?:\.\d+)?)([a-z%]*)$/i;
const PAIR = /(\w+)=(\w*)(;)?/g;
const COMMA = /\s*,\s*/;
const RUN = /\d/gy;
const QUOTED = /'([^']*)'|"([^"]*)"/;

/**
 * @param {string} value a CSS-like number
 * @returns {string} its number and unit, or what is missing
 */
function units(value) {
	const found = NUMERIC.exec(value);
	if (found === null) return "none";
	return found[1] + "|" + found[2];
}

/**
 * @param {string} value a CSS-like number
 * @returns {i32} where the match starts, times ten, plus how many items it has; `-1` without one
 */
function shape(value) {
	const found = NUMERIC.exec(value);
	if (found === null) return -1;
	return found.index * 10 + found.length;
}

/**
 * @param {string} text `name=value` pairs
 * @returns {string} each pair, the `;` marked when it is there
 */
function pairs(text) {
	PAIR.lastIndex = 0;
	let out = "";
	for (;;) {
		const pair = PAIR.exec(text);
		if (pair === null) break;
		out += pair[1] + ":" + pair[2] + (pair[3] === undefined ? "" : "!") + " ";
	}
	return out;
}

/**
 * @param {string} text `name=value` pairs
 * @returns {i32} where the first pair ends, read from `lastIndex`
 */
function firstPairEnd(text) {
	PAIR.lastIndex = 0;
	return PAIR.test(text) ? PAIR.lastIndex : -1;
}

/**
 * @param {string} text a text
 * @returns {i32} where its first digit is, `-1` without one
 */
function firstDigit(text) {
	return text.search(/\d/);
}

/**
 * @param {string} text a text
 * @returns {string} its words, the vowels marked, the spaces squeezed
 */
function rewrite(text) {
	return text.replace(/[aeiou]/g, "<$&>").replace(/\s+/g, " ").replace(/^ /, "");
}

/**
 * @param {string} text comma-separated items
 * @returns {string} how many, and the second
 */
function items(text) {
	const parts = text.split(COMMA);
	return parts.length > 1 ? parts[1] : "";
}

/**
 * @param {string} text items, split by a limit
 * @returns {i32} how many, at most two
 */
function countItems(text) {
	const parts = text.split(COMMA, 2);
	return parts.length;
}

/**
 * @param {string} text a text
 * @returns {string} every run of digits in it, or `none`
 */
function digits(text) {
	const runs = text.match(/\d+/g);
	if (runs === null) return "none";
	let out = runs[0];
	for (let i = 1; i < runs.length; i++) out += "+" + runs[i];
	return out;
}

/**
 * @param {string} prelude an at-rule's prelude
 * @returns {string} its name, read from a match made in place
 */
function atName(prelude) {
	return /** @type {RegExpExecArray} */ (/^@([a-z-]+)/.exec(prelude))[1];
}

/**
 * @param {string} text a `name=value` pair
 * @returns {boolean} whether a `;` ends it
 */
function semicolon(text) {
	const pair = /(\w+)=(\w*)(;)?/.exec(text);
	return pair !== null && pair[3] !== undefined;
}

/**
 * @param {string} value a CSS-like number
 * @returns {string} its unit, by a `match` that is not global
 */
function unitOf(value) {
	const found = value.match(NUMERIC);
	return found === null ? "" : found[2];
}

/**
 * @param {string} text `name=value` pairs
 * @returns {string} each pair's name, by a global module-level one
 */
function names(text) {
	return text.replace(PAIR, "$1");
}

/**
 * @param {string} text a text
 * @returns {string} its leading digits, each run of them read sticky, then each doubled
 */
function leading(text) {
	const runs = text.match(RUN);
	const doubled = text.replace(RUN, "$&$&");
	return (runs === null ? "" : runs[runs.length - 1]) + "|" + doubled;
}

/**
 * @param {string} text a text
 * @param {string} by what replaces each `a`
 * @returns {string} the text with each `a` replaced
 */
function swap(text, by) {
	return text.replace(/a/g, by);
}

/**
 * @param {string} text comma-separated items
 * @returns {boolean} whether the first item is missing, which a split never leaves out
 */
function firstMissing(text) {
	const parts = text.split(COMMA);
	return parts[0] === undefined;
}

/**
 * @param {string} text a text
 * @returns {string} what its first quoted string holds: a group that took no part is `undefined`, so `||` reads the other
 */
function quoted(text) {
	const found = QUOTED.exec(text);
	if (found === null) return "none";
	return found[1] || found[2] || "empty";
}

module.exports = {
	atName,
	quoted,
	firstMissing,
	leading,
	names,
	semicolon,
	swap,
	unitOf,
	countItems,
	digits,
	firstDigit,
	firstPairEnd,
	items,
	pairs,
	rewrite,
	shape,
	units
};
