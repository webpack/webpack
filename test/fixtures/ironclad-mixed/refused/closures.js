/** @ironclad strict */

"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

const { listen } =
	/** @type {{ listen: (run: (value: i32) => i32) => void }} */ (
		require("../files/plain")
	);

/**
 * @param {i32} by a number
 * @returns {void}
 */
function both(by) {
	const add = (value) => value + by;
	listen(add);
	listen(add);
}

module.exports = { both };
