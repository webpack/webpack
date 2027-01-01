"use strict";

module.exports = {
	/**
	 * @param {number=} size how many functions the chain holds, four to one
	 * @returns {string} a function declaring a chain of functions, each calling the one before once
	 */
	source(size) {
		// More than a program settled by printing it again may hold.
		const count = size === undefined ? 3 : size * 4;
		/** @type {string[]} */
		const functions = [];
		for (let i = 0; i < count; i++) {
			functions.push(
				`function step${i}(value) { return ${i === 0 ? "value" : `step${i - 1}(value)`} + ${i}; }`
			);
		}
		return `(function () {
${functions.join("\n")}
console.log(step${count - 1}(1));
})();`;
	}
};
