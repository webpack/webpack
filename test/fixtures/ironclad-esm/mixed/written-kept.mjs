/** @import { i32, Borrowed } from "../../../../tooling/ironclad/ironclad" */

/** @type {i32} */
export let total = 0;
export let isBig = false;
let label = "none";

/**
 * @param {Borrowed<i32[]>} list some numbers
 * @returns {i32} how many there were before
 */
export const take = (list) => {
	total += list.length;
	isBig = total > 2;
	label = isBig ? "big" : "small";
	const before = total++;
	--total;
	return before;
};

/**
 * @returns {i32} the same, of two
 */
export const add = () => take([1, 2]);

// What plain code writes is seen as well.
export const reset = () => {
	total = [7].map((value) => value)[0];
	return `${total} ${label}`;
};

export { label, total as sum };
