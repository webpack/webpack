/** @import { i32, Borrowed } from "../../../../tooling/ironclad/ironclad" */

/** @type {i32} */
export let total = 0;

/**
 * @param {i32} value what to add
 * @returns {void}
 */
export const add = (value) => {
	total += value;
};

/**
 * @param {i32} value a number
 * @returns {i32} twice that
 */
export function twice(value) {
	return value * 2;
}

export class Box {
	/**
	 * @param {i32} n what it holds
	 */
	constructor(n) {
		this.n = n;
	}
}

/**
 * @param {Borrowed<i32[]>} list some numbers
 * @returns {i32} the first
 */
export default (list) => list[0];
