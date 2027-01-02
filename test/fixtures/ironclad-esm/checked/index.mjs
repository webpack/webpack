import { Kept, last } from "./kept.mjs";

/** @import { Borrowed } from "../../../../tooling/ironclad/ironclad" */

const kept = [];
const limit = await Promise.resolve(3);

/**
 * @borrow list
 * @param {number[]} list some numbers
 * @returns {void}
 */
const push = (list) => {
	list.push(limit);
};

export const run = () => {
	const list = [1, 2];
	push(list);
	kept.push(new Kept(last(list)));
};
