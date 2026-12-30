"use strict";

// Declares a class that a file it requires declares too.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const { add } = require("./linked-parts");

class Counter {
	constructor() {
		this.count = 0;
	}
}

/**
 * @returns {i32} a sum
 */
function three() {
	return add(1, 2);
}

module.exports = { three };
