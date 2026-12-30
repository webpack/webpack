"use strict";

// Module state that starts as a constant `null`, allocated on first use, as
// the JavaScript parser's word caches are.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const NO_CACHE = /** @type {never} */ (null);

/** @type {Int32Array} */
let COUNTS = NO_CACHE;

/**
 * @param {i32} slot which count, 0 to 7
 * @returns {i32} how often the slot was counted, this time included
 */
function counted(slot) {
	if (COUNTS === null) COUNTS = new Int32Array(8);
	COUNTS[slot] += 1;
	return COUNTS[slot];
}

module.exports = { counted };
