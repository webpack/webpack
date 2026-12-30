"use strict";

// A file whose whole export is one function, required as `const twice = require(…)`.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const { add } = require("./linked-parts");

/**
 * @param {i32} value a number
 * @returns {i32} it doubled
 */
function twice(value) {
	return add(value, value);
}

module.exports = twice;
