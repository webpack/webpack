"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */

/** @type {i32[]} */
const sizes = [];

/**
 * @param {Borrowed<i32[]>} given sizes
 * @returns {i32} how many there are now
 */
const keep = (given) => {
	for (const size of given) sizes.push(size);
	return sizes.length;
};

exports.run = () => [keep([1]), sizes.map((size) => ({ size }))];
