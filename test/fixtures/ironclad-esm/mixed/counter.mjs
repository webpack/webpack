/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

export let total = 0;
export const add = (value) => {
	total += [value].map((each) => each)[0];
};

/**
 * @borrow list
 * @param {i32[]} list some numbers
 * @returns {i32} how many
 */
export function size(list) {
	return list.length;
}

export default (list) => ({ name: `${list[0]}!` });
