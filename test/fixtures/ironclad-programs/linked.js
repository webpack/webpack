"use strict";

// A program of four files linked into one module: what each `require` names
// is called or read where the other file declares it.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const {
	Color,
	Counter,
	LIMIT,
	SQUARES,
	orDash,
	orHyphen
} = require("./linked-parts");
const twice = require("./linked-twice");
const { viaEntry } = require("./linked-cycle");

// This file's own table, filled after `linked-parts.js` fills its own.
const CUBES = new Int32Array(4);
for (let i = 0; i < 4; i++) CUBES[i] = SQUARES[i] * i;

/**
 * @param {i32} value a number
 * @returns {i32} half of it
 */
function half(value) {
	return value >> 1;
}

/**
 * @param {i32} rounds how many squares to count
 * @returns {i32} their sum, past the limit, in the green
 */
function sum(rounds) {
	/** @type {Mutable<Counter>} */
	const counter = new Counter();
	for (let i = 0; i < rounds; i++) counter.bump(SQUARES[i % 8]);
	return counter.count + LIMIT + Color.Green + CUBES[3];
}

/**
 * @param {i32} value a number
 * @returns {i32} it, plus it doubled, counted by a class a late `require` names
 */
function late(value) {
	const { Counter, add: plus } = require("./linked-parts");
	/** @type {Mutable<Counter>} */
	const counter = new Counter();
	counter.bump(plus(value, twice(value)));
	return counter.count;
}

/**
 * @param {i32} value a number
 * @returns {i32} what the file requiring this one back makes of it
 */
function cycle(value) {
	return viaEntry(value);
}

/**
 * @param {string} text a text
 * @returns {string} what another file gives back for it, decoded as a URI component when it can be
 */
function decoded(text) {
	try {
		return decodeURIComponent(orHyphen(orDash(text)));
	} catch (_err) {
		return `!${text}`;
	}
}

module.exports = { cycle, decoded, half, late, sum };
