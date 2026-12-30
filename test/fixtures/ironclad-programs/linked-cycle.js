"use strict";

// Required by `linked.js`, and requiring it back inside a function: a cycle
// Node.js allows, as the call runs after both files' top-level code.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} value a number
 * @returns {i32} half of it, by `linked.js`, plus one
 */
function viaEntry(value) {
	const { half } = require("./linked");
	return half(value) + 1;
}

module.exports = { viaEntry };
