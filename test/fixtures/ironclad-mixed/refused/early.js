/** @ironclad strict */

"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

const { garbage } = /** @type {{ garbage: (count: i32) => i32 }} */ (
	require("../files/plain")
);

let kept = 0;

for (let i = 0; i < 3; i++) kept += garbage(i);

/**
 * @returns {i32} what loading made
 */
function made() {
	return kept;
}

module.exports = { made };
