/** @ironclad strict */
/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

const { step } = /** @type {{ step: (value: i32) => i32 }} */ (
	require("./steps")
);

/**
 * @param {i32} value a number
 * @returns {string} it, and all below it, each through a dynamic function
 */
function down(value) {
	return value === 0 ? "0" : String(value) + " " + String(step(value));
}

/**
 * @param {i32} value a number
 * @returns {i32} the one before it
 */
function before(value) {
	return value - 1;
}

/**
 * @returns {i32} what a dynamic function gives once every file ran
 */
const late = () => step(1);

module.exports.before = before;
module.exports.down = down;
module.exports.first = before;
module.exports.late = late;
module.exports.second = before;
