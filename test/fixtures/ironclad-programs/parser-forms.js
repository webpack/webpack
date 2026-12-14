"use strict";

// Forms the JavaScript parser is written in: a nested `?:` that may give
// `null`, a module's constant record pushed as a copy, an enum's names,
// `boolean | string` held boxed, `instanceof` and `throw` of a value that
// may be absent, and a lazily built static returned as `(S = value)`.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/**
 * @param {number} n which
 * @returns {string} the kind
 */
const kind = (n) => {
	const usingKind = n > 1 ? "await using" : n > 0 ? "using" : null;
	if (usingKind !== null) return usingKind;
	return "none";
};

/** @typedef {{ kind?: string | null, name?: string }} Label */

/** @type {Label} */
const LOOP_LABEL = { kind: "loop" };

/**
 * @param {i32} loops how many loops to enter
 * @param {string} name the label to put after them
 * @returns {string} each label's kind and name
 */
const labels = (loops, name) => {
	/**
	 * @type {Label[]}
	 * @mut
	 */
	const stack = [];
	for (let i = 0; i < loops; i++) stack.push(LOOP_LABEL);
	stack.push({ kind: null, name });
	let out = "";
	for (const label of stack) {
		out += `${label.kind || "-"}:${label.name || "-"} `;
	}
	return `${out}${LOOP_LABEL.kind}`;
};

const Color = { Red: 1, Green: 2, Blue: 3 };

const COLOR_COUNT = Object.keys(Color).length + 1;

/**
 * @returns {string} each color's name by its value, then how many there are
 */
const colors = () => {
	/**
	 * @type {string[]}
	 * @mut
	 */
	const names = [""];
	for (const name of /** @type {string[]} */ (Object.keys(Color))) {
		names[/** @type {Record<string, number>} */ (Color)[name]] = name;
	}
	let out = "";
	for (const name of names) out += `${name},`;
	return `${out} ${COLOR_COUNT}`;
};

/**
 * @param {boolean | string=} forInit whether `in` is held back, or `"await"`
 * @returns {string} what it is
 */
const forInitOf = (forInit) => {
	if (typeof forInit === "string") return `s:${forInit}`;
	return forInit ? "yes" : "no";
};

/**
 * @param {i32} n which
 * @returns {string} what each form gives
 */
const initForms = (n) =>
	n === 0 ? forInitOf() : n === 1 ? forInitOf(true) : forInitOf("await");

class Failure extends Error {}

/**
 * @param {i32} n which error to keep, 0 for none
 * @returns {string} what was kept, after it is thrown and caught
 */
const kept = (n) => {
	/** @type {Error | undefined} */
	let failure;
	if (n === 1) failure = new Failure("one");
	else if (n === 2) failure = new Error("two");
	const isFailure = failure instanceof Failure;
	try {
		if (failure === undefined) return "none";
		throw failure;
	} catch (error) {
		return `${isFailure} ${/** @type {Error} */ (error).message}`;
	}
};

/** @type {Map<string, i32> | undefined} */
let lengths;

/**
 * @returns {Map<string, i32>} each word's length, built once
 */
const getLengths = () => {
	if (lengths !== undefined) return lengths;
	/**
	 * @type {Map<string, i32>}
	 * @mut
	 */
	const made = new Map();
	for (const word of ["a", "bb", "ccc"]) made.set(word, word.length);
	return (lengths = made);
};

// Built once as the program starts, which keeps it.
getLengths();

/**
 * @param {string} word a word
 * @returns {i32} its length from the table, -1 where it has none
 */
const lengthOf = (word) => {
	const length = getLengths().get(word);
	return length === undefined ? -1 : length;
};

module.exports = { kind, labels, colors, initForms, kept, lengthOf };
