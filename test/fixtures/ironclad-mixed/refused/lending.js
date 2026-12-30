/** @ironclad strict */

"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable, MutablyBorrowed } from "../../../../tooling/ironclad/markers" */

class Names {
	constructor() {
		/** @type {string[]} */
		this.list = [];
	}
}

/** @type {Mutable<Names>} */
const KEPT = new Names();

/**
 * @returns {string[]} the ones the file keeps
 */
function kept() {
	return KEPT.list;
}

module.exports = { kept };
