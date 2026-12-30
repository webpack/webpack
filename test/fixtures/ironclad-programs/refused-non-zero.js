"use strict";

/** @import { NonZeroI32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @returns {NonZeroI32} a `0`, which it never is
 */
function zero() {
	return 0;
}

/**
 * @param {NonZeroI32} id an id
 * @returns {NonZeroI32} the one before, perhaps `0`
 */
function before(id) {
	id--;
	return id;
}

module.exports = { before, zero };
