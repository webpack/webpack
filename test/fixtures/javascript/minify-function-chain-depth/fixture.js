"use strict";

module.exports = {
	/**
	 * @param {number=} size how many functions the chain holds, past the 32 that may move one into the next
	 * @returns {string} a chain of functions each calling the one before once, beside two reading each other and one each of them reads
	 */
	source(size) {
		const count = size === undefined ? 34 : size;
		/** @type {string[]} */
		const functions = [];
		for (let i = 0; i < count; i++) {
			functions.push(
				`function step${i}(value) { log.push(value); ${i === 0 ? "" : `step${i - 1}(value + 1);`} }`
			);
		}
		return `(function () {
var log = [];
${functions.join("\n")}
step${count - 1}(log.length);
function leaf(value) { log.push(value); }
function ping(value) { leaf(value); if (value < 3) pong(value + 1); }
function tail(value) { log.push(value); }
function pong(value) { tail(value); if (value < 3) ping(value + 1); }
console.log(log.join());
})();`;
	}
};
