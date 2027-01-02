"use strict";

const { add, total } = require("./copied-kept");

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

/**
 * @returns {i32} what `module.exports` copied of a variable, which no later write changes
 */
const main = () => {
	add(3);
	return total;
};

module.exports = { main };
