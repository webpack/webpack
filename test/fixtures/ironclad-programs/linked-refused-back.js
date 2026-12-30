"use strict";

// Required by `linked-refused.js`, reading its constant back.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const { FRONT } = require("./linked-refused");

const BACK = 2;

/**
 * @returns {i32} the other file's constant
 */
function front() {
	return FRONT;
}

module.exports = { BACK, front };
