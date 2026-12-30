/** @ironclad strict */

"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

// The program's own file may be the strict one.

const { format } =
	/** @type {{ format: (count: i32, unit: string) => string }} */ (
		require("./files/plain")
	);
const { gcd } = require("./files/numbers");

const VERSION = "1";

/**
 * @returns {string} a text of a dynamic file's
 */
function shown() {
	return format(gcd(12, 18), "item") + " of version " + VERSION;
}

module.exports = { VERSION, shown };
