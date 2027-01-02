import first, { Box as Crate, add, total } from "./values.mjs";
import * as values from "./values.mjs";
import Unnamed, { Outer } from "./classes.mjs";

export { twice as double } from "./values.mjs";
export * from "./passed.mjs";

/** @import { i32, Borrowed } from "../../../../tooling/ironclad/ironclad" */

/**
 * @borrow list
 * @param {i32[]} list some numbers
 * @returns {i32} how many
 */
const size = (list) => list.length + values.twice(2);

/**
 * @borrow one
 * @param {Unnamed} one a class with no name of its own
 * @param {Borrowed<Outer>} other a class under another name
 * @returns {i32} what both hold
 */
const sum = (one, other) => one.twice() + other.n;

// An import runs first, wherever it stands.
import { Small } from "./passed.mjs";

/**
 * @returns {i32} a number each import has a part in
 */
export const main = () => {
	add(3);
	const before = total;
	add(4);
	const crate = new Crate(5);
	return (
		before * 1000 +
		total * 100 +
		size([1, 2, 3]) +
		first([7]) +
		crate.n +
		sum(new Unnamed(3), new Outer(4)) +
		sum(new Unnamed(1), new Small(2))
	);
};
