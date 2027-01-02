import { odd } from "./cycle-back.mjs";

/** @import { i32, Borrowed } from "../../../../tooling/ironclad/ironclad" */

export function even(value) {
	return value === 0 ? "even" : odd(value - 1);
}

/**
 * @param {Borrowed<i32[]>} list some numbers
 * @returns {i32} how many
 */
const size = (list) => list.length;

export const run = () => [even(5), even(4), size([1])].map((each) => each);
