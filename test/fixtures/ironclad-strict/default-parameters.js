"use strict";

// Defaults the callee makes: an expression over the parameters before it, a
// module's state or a string, where a call leaves it out or passes `undefined`.

// call: totals("abcd")
// call: sums(5)
// call: quoted("a")
// call: greeted("Ann", "Hi")
// call: greeted("Ann")
// call: levels(4)
// call: closed(3)
// call: flags(2)

/** @import { i32 } from "../../../tooling/ironclad/ironclad.d.ts" */

let base = 10;

/**
 * @param {string} text a text
 * @param {number=} count how many units to add up, all by default
 * @returns {number} their sum
 */
const total = (text, count = text.length) => {
	let sum = 0;
	for (let i = 0; i < count; i++) sum += text.charCodeAt(i);
	return sum;
};

/**
 * @param {number} from where to start
 * @param {i32=} step the step, the module's by default
 * @param {number=} last the last one, by the two before it
 * @returns {number} the last after the step
 */
const stepped = (from, step = base, last = from + step * 2) => {
	base++;
	return last + step;
};

/**
 * @param {number} from where to start
 * @returns {number} the calls that leave out more and more, summed
 */
const sums = (from) =>
	stepped(from) * 10000 +
	stepped(from, 2) * 100 +
	stepped(from, undefined, 3) +
	stepped(from, 1, undefined);

/**
 * @param {string} text a text
 * @param {string=} quote what goes around it
 * @returns {string} it quoted
 */
const quote = (text, quote = "'") => quote + text + quote;

/**
 * @param {string} text a text
 * @returns {string} it quoted twice
 */
const quoted = (text) => quote(quote(text), '"');

/**
 * @param {string} name a name
 * @param {string=} greeting what goes before it
 * @returns {string} both
 */
const greeted = (name, greeting = `Dear ${name.toUpperCase()}`) => {
	greeting += ", ";
	return greeting + name;
};

/**
 * @param {number} depth how deep
 * @param {number=} left what is left
 * @returns {number} the levels, one with a default in each
 */
const nested = (depth, left = depth * depth) =>
	depth === 0 ? left : left + nested(depth - 1);

/**
 * @param {number} count how many
 * @returns {number} what a closure with a default of its own gives
 */
const closed = (count) => {
	let seen = 0;
	/**
	 * @param {number} value a value
	 * @param {number=} weight its weight, what was seen by default
	 * @returns {void}
	 */
	const see = (value, weight = seen + count) => {
		seen += value * weight;
	};
	see(1);
	see(2);
	see(3, 4);
	return seen;
};

/**
 * @param {number} value a value
 * @param {boolean=} isEven whether it is even, asked by default
 * @returns {string} what it is
 */
const parity = (value, isEven = value % 2 === 0) => (isEven ? "even" : "odd");

/**
 * @param {number} value a value
 * @returns {string} what it is asked and told
 */
const flags = (value) =>
	parity(value) + parity(value + 1) + parity(value, false) + parity(3, true);

/**
 * @param {string} text a text
 * @returns {number} its units, all and the first two
 */
const totals = (text) => total(text) * 1000 + total(text, 2);

/**
 * @param {number} depth how deep
 * @returns {number} the levels
 */
const levels = (depth) => nested(depth);

module.exports = { closed, flags, greeted, levels, quoted, sums, totals };
