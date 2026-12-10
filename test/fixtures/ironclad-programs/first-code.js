"use strict";

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/**
 * @param {string} text a text
 * @returns {i32} its first UTF-16 unit
 */
function firstCode(text) {
	return text.charCodeAt(0);
}

module.exports = { firstCode };
