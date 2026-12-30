/** @ironclad strict */

"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

const { reversed } = require("./letters");

const EMPTY = "";
const GREETING = "é and ✓";

let last = "none";

/**
 * @param {string} text a text
 * @returns {string} the same one
 */
const same = (text) => text;

/**
 * @param {string} first a text
 * @param {string} second another
 * @returns {string} both joined
 */
function join(first, second) {
	return first + "-" + second;
}

/**
 * @param {string} text a text
 * @param {i32} from where to start
 * @param {i32} to where to end
 * @returns {string} what is between
 */
function part(text, from, to) {
	return text.slice(from, to);
}

/**
 * Keeps what it is given past the call.
 * @param {string} text a text
 * @returns {string} what it was given before
 */
function swap(text) {
	const before = last;
	last = text;
	return before;
}

/**
 * @param {string} text a text
 * @returns {string | undefined} its first word, if it has one
 */
function firstWord(text) {
	const at = text.indexOf(" ");
	return at === -1 ? undefined : text.slice(0, at);
}

/**
 * @param {string | null} text a text, or none
 * @returns {i32} its length, `-1` for none
 */
function lengthOf(text) {
	return text === null ? -1 : text.length;
}

/**
 * @param {string} text a text
 * @param {string=} end what it ends with
 * @returns {string} both
 */
function ended(text, end) {
	return end === undefined ? text : text + end;
}

module.exports = {
	EMPTY,
	GREETING,
	ended,
	firstWord,
	join,
	lengthOf,
	part,
	reversed,
	same,
	swap
};
