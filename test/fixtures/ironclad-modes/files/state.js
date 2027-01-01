"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable } from "../../../../tooling/ironclad/markers" */

// What only reads literal data shares it: each part has its own.
const KINDS = { none: 0, letter: 1 };

/** @type {Mutable<string[]>} */
const texts = [];

/**
 * A description may name `@import` and `@typedef`.
 * @param {Borrowed<string[]>} given texts
 * @returns {void}
 */
// A comment between the two changes nothing.
const reset = (given) => {
	texts.length = 0;
	for (const text of given) texts.push(text);
};

/** @type {(at: i32) => i32} */
const kindOf = (at) => (texts[at] === "a" ? KINDS.letter : KINDS.none);

// Typed, with no ownership type: it is owned for the state it reads.
/**
 * @returns {string} every text
 */
const read = () => texts.join("-");

const nameOfKind = (kind) =>
	Object.keys(KINDS).find((name) => KINDS[name] === kind);

module.exports = { KINDS, kindOf, nameOfKind, read, reset, texts };
