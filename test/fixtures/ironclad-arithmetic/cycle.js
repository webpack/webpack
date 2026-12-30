"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const { twice: imported } = require("./cycle");

/**
 * @param {i32} value a value
 * @returns {i32} it, doubled through its own import
 */
function doubled(value) {
	return imported(value);
}

/**
 * @param {i32} value a value
 * @returns {i32} it, doubled
 */
function twice(value) {
	return value + value;
}

module.exports = { doubled, twice };
