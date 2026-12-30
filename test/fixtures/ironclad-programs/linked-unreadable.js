"use strict";

// Reads a constant the required file declares with a value computed at run time.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const { UNREAD } = require("./texts-constants");

/**
 * @returns {i32} the constant
 */
function unread() {
	return UNREAD;
}

module.exports = { unread };
