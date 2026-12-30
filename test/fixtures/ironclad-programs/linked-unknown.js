"use strict";

// Requires a name the other file does not export, and a class under another
// name: both refused.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const { missing, Counter: Tally } = require("./linked-parts");

/**
 * @returns {i32} nothing useful
 */
function one() {
	return 1;
}

let flag = 0;
flag = 1;

module.exports = { Tally, missing, one };
module.exports = [flag];
