/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What `exec` and `match` give compiled code: a match's text, kept by one
 * reference, and its capture slots, as `regexps.js` found them. Pointers are
 * `i32` here, as in `strings.js`; compiled code sees a `RegExpExecArray`.
 */

/** @import { i32 } from "./ironclad.d.ts" */

const { allocate, release } = require("./heap");
const { load32, store32, trap } = require("./memory");
const { stringRelease, stringRetain, stringSlice } = require("./strings");

// A match's fields, by offset; its slots are an `Int32Array`, the length first.
const TEXT = 0;
const SLOTS = 4;
const SIZE = 8;

/**
 * @param {i32} text the string matched
 * @param {i32} slots what `regexpMatch` found, which the match takes
 * @returns {i32} a match, `0` when nothing matched: the slots then freed
 */
function matchNew(text, slots) {
	if (load32(slots + 4) === -1) {
		release(slots);
		return 0;
	}
	const match = allocate(SIZE);
	if (match === 0) trap();
	stringRetain(text);
	store32(match + TEXT, text);
	store32(match + SLOTS, slots);
	return match;
}

/**
 * @param {i32} match a match
 * @param {i32} group a group's number, `0` for the whole match
 * @returns {i32} the slot of its start, `-1` when the match has no such group
 */
function startSlot(match, group) {
	const slots = load32(match + SLOTS);
	if (group < 0 || group * 2 >= load32(slots)) return -1;
	return slots + 4 + group * 8;
}

/**
 * @param {i32} match a match
 * @param {i32} group a group's number
 * @returns {boolean} whether the group took part, so reading it gives a string
 */
function matchHas(match, group) {
	const slot = startSlot(match, group);
	return slot !== -1 && load32(slot) !== -1;
}

/**
 * @param {i32} match a match
 * @param {i32} group a group's number
 * @returns {i32} the text it captured, a new string; one that did not take part stops the program, where JavaScript gives `undefined`
 */
function matchGroup(match, group) {
	if (!matchHas(match, group)) trap();
	const slot = startSlot(match, group);
	return stringSlice(load32(match + TEXT), load32(slot), load32(slot + 4));
}

/**
 * @param {i32} match a match
 * @returns {i32} where it starts
 */
function matchIndex(match) {
	return load32(load32(match + SLOTS) + 4);
}

/**
 * @param {i32} match a match
 * @returns {i32} how many items it has: the whole match and each group
 */
function matchLength(match) {
	return load32(load32(match + SLOTS)) >> 1;
}

/**
 * @param {i32} match a match, or `0`
 * @returns {void}
 */
function matchFree(match) {
	if (match === 0) return;
	stringRelease(load32(match + TEXT));
	release(load32(match + SLOTS));
	release(match);
}

module.exports = {
	matchFree,
	matchGroup,
	matchHas,
	matchIndex,
	matchLength,
	matchNew
};
