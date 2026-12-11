"use strict";

// Strings, booleans and numbers that may be `undefined` or `null`, and
// `find`, which gives one.

/** @import { f32, f64, i32, u32 } from "../../../tooling/ironclad/numbers" */

class Entry {
	/**
	 * @param {string} key its key
	 */
	constructor(key) {
		/** @type {string} */
		this.key = key;
		/** @type {string | undefined} */
		this.value = undefined;
		/** @type {i32 | undefined} */
		this.count = undefined;
	}
}

/**
 * @param {string} text a text
 * @returns {string | undefined} its first word of three letters or more
 */
function firstLong(text) {
	const words = text.split(/ /);
	return words.find((word) => word.length >= 3);
}

/**
 * @param {string} text a text
 * @returns {string} what `firstLong` found, or a mark
 */
function described(text) {
	const found = firstLong(text);
	if (found === undefined) return "-";
	return found + "!" + String(found.length) + found.slice(1);
}

/**
 * @param {string} text a text
 * @param {string} value a value to keep
 * @returns {string} what an entry's optional fields hold, before and after
 */
function entries(text, value) {
	/** @mut */
	const entry = new Entry(text);
	let out = entry.value === undefined ? "none" : "some";
	entry.value = value;
	entry.count = 3;
	if (entry.value !== undefined) out += ":" + entry.value;
	if (entry.count !== undefined) out += ":" + String(entry.count + 1);
	entry.value = undefined;
	out += entry.value === undefined ? ":cleared" : ":kept";
	return out;
}

/**
 * @param {i32} which which value to give
 * @returns {string} what optional booleans and numbers hold
 */
function kinds(which) {
	/** @type {boolean | undefined} */
	let flag = undefined;
	/** @type {f64 | undefined} */
	let ratio = undefined;
	/** @type {string | null} */
	let name = null;
	if (which > 0) {
		flag = which > 1;
		ratio = which / 4;
		name = "n" + String(which);
	}
	let out = flag === undefined ? "u" : flag ? "t" : "f";
	out += ratio === undefined ? ",u" : "," + String(ratio);
	out += name === null ? ",null" : "," + name;
	out += name === "n2" ? ",two" : ",other";
	out += name !== "n1" ? ",not one" : ",one";
	/** @type {f32 | undefined} */
	let small = undefined;
	/** @type {u32 | undefined} */
	let wide = undefined;
	const plain = which / 2;
	if (which > 1) {
		small = Math.fround(which / 8);
		wide = 4000000000;
	}
	out += small === undefined ? ",u" : "," + String(small);
	out += wide === undefined ? ",u" : "," + String(wide);
	out += plain === undefined ? ",never" : ",plain";
	return out;
}

/**
 * @param {i32} limit a bound
 * @returns {f64} the first square above it, found among numbers
 */
function firstSquare(limit) {
	/**
	 * @type {f64[]}
	 * @mut
	 */
	const squares = [];
	for (let i = 0; i < 10; i++) squares.push(i * i);
	const found = squares.find((square) => square > Number(limit));
	return found === undefined ? -1 : found;
}

/**
 * @param {string | undefined} text a text, or none
 * @returns {string | null} its first word of three letters or more, `null` for none
 */
function longOrNull(text) {
	if (text === undefined) return null;
	const found = firstLong(text);
	return found === undefined ? null : found;
}

module.exports = {
	described,
	entries,
	firstLong,
	firstSquare,
	kinds,
	longOrNull
};
