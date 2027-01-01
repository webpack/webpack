"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable } from "../../../../tooling/ironclad/markers" */

/** How much there is so far. */
class Total {
	constructor() {
		/** @type {i32} */
		this.value = 1;
	}
}

/** @type {Mutable<Total>} */
const TOTAL = new Total();

/**
 * @param {Borrowed<Total>} total a total
 * @returns {i32} twice as much
 */
const twice = (total) => total.value * 2;

/**
 * @returns {void}
 */
const grow = () => {
	TOTAL.value = twice(TOTAL);
};

// It runs as the file loads.
grow();

/**
 * @returns {i32} how much there is
 */
const total = () => twice(TOTAL);

module.exports = { grow, total };
