"use strict";

// Requires a file that reads one of this file's constants back at its top
// level, before Node.js has run this file's: refused.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const { BACK } = require("./linked-refused-back");

const FRONT = 3;

/**
 * @returns {i32} both constants
 */
function both() {
	return BACK + FRONT;
}

module.exports = { FRONT, both };
