import { missing } from "./given.mjs";

/** @import { i32, Borrowed } from "../../../../tooling/ironclad/ironclad" */

/**
 * @param {Borrowed<i32[]>} list some numbers
 * @returns {void}
 */
export const clear = (list) => {
	list[0] = 0;
};

export const main = () => missing;
