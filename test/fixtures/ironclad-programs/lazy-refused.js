"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

// Top-level code the compiler refuses: a `let` of an object.
let state = { count: 1 };
state = { count: 2 };

/**
 * @returns {i32} the state's count
 */
function refused() {
	return state.count;
}

module.exports = { refused };
