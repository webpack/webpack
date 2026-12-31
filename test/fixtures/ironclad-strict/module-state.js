"use strict";

// Module state in a `let`: a function set before it is called, an array, a map
// and a typed array built as the program starts, `boolean | "strict"`.

// call: walk(4)
// call: walk(0)
// call: gather("a,a")
// call: gather("c")
// call: marks(3)
// call: marks(2)
// call: mode(0)
// call: mode(1)
// call: mode(2)

/** @import { i32 } from "../../../tooling/ironclad/ironclad.d.ts" */

/** @type {(level: number) => number} */
let parentAt;
/** @type {string[]} */
let words = ["first"];
/** @type {Map<string, number>} */
let counts = new Map([
	["a", 5],
	["b", 1],
	["c", 0]
]);
/** @type {Uint8Array} */
let flags = new Uint8Array(4);
/** @type {boolean | "strict"} */
let pure = "strict";

/**
 * @param {number} level how far up
 * @returns {number} twice that
 */
const doubled = (level) => level * 2;

/**
 * @param {number} level how far up
 * @returns {number} the one after
 */
const next = (level) => level + 1;

/**
 * @param {number} count how many levels
 * @returns {number} what the function set for each gives
 */
const walk = (count) => {
	let sum = 0;
	for (let i = 0; i < count; i++) {
		parentAt = i % 2 === 0 ? doubled : next;
		sum += parentAt(i);
	}
	return sum;
};

/**
 * @param {string} text words between commas
 * @returns {string} what the module has seen
 */
const gather = (text) => {
	for (const word of text.split(",")) {
		words.push(word);
		const seen = counts.get(word);
		counts.set(word, seen === undefined ? 1 : seen + 1);
	}
	let out = `${words.length}:`;
	for (const [word, count] of counts) out += `${word}${count} `;
	words.length = 0;
	return out;
};

/**
 * @param {i32} at which mark
 * @returns {number} the marks as a number
 */
const marks = (at) => {
	flags[at] = 1;
	let out = 0;
	for (let i = 0; i < flags.length; i++) out = out * 10 + flags[i];
	return out;
};

/**
 * @param {number} step what to set it to: 0 to read it, 1 for true, 2 for false
 * @returns {string} what it is
 */
const mode = (step) => {
	if (step === 1) pure = true;
	if (step === 2) pure = false;
	return pure === "strict" ? "strict" : pure === true ? "on" : "off";
};

module.exports = { gather, marks, mode, walk };
