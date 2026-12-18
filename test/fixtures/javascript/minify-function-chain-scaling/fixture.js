"use strict";

module.exports = {
	/**
	 * @param {number=} size how many functions the chain holds
	 * @returns {string} a function declaring a chain of functions, each calling the one before once
	 */
	source(size) {
		const count = size === undefined ? 3 : size;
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
