"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

/** @type {i32} */
let total = 2;

/**
 * @param {i32} value what to add
 * @returns {void}
 */
const add = (value) => {
	total += value;
};

add(5);

module.exports = { add, total };

add(1);
