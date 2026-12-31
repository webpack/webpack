"use strict";

// call: first(5)
// call: first(50)
// call: arrow(3)
// call: logical(2)
// call: logical(9)
// call: early(1)
// call: early(20)

/** @typedef {(node: number) => (boolean | undefined)} Visit */

/**
 * @param {number} from where to start
 * @param {Visit} visit asked for each number
 * @returns {boolean} the first answer given, else false
 */
const find = (from, visit) => {
	for (let node = from; node < from + 4; node++) {
		const answer = visit(node);
		if (answer !== undefined) return answer;
	}
	return false;
};

/**
 * @param {number} node a number
 * @returns {true | undefined} true for a multiple of seven
 */
const isSeventh = (node) => node % 7 === 0 || undefined;

/**
 * @param {number} from where to start
 * @returns {boolean} whether one near it is a multiple of seven
 */
const first = (from) =>
	find(from, (node) => (node % 7 === 0 ? true : undefined));

/**
 * @param {number} from where to start
 * @returns {boolean} whether one near it is a multiple of five
 */
const arrow = (from) =>
	find(from, (node) => {
		if (node === from) return undefined;
		return node % 5 === 0 ? true : undefined;
	});

/**
 * @param {number} from where to start
 * @returns {boolean} whether one near it is a multiple of seven
 */
const logical = (from) => find(from, isSeventh);

/**
 * @param {number} from where to start
 * @returns {boolean} false past ten
 */
const early = (from) => {
	const wanted = from > 10 ? undefined : from * 2;
	return find(from, (node) => node > 10 || undefined) && wanted === undefined;
};

module.exports = { arrow, early, first, logical };
