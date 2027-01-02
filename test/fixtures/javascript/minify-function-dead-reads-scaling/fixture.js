"use strict";

module.exports = {
	/**
	 * @param {number=} size how many functions the function declares, four to one
	 * @returns {string} a function whose body declares many functions, each read by its call and by a `var` nothing reads
	 */
	source(size) {
		// More than a program settled by printing it again may hold.
		const count = size === undefined ? 3 : size * 4;
		/** @type {string[]} */
		const functions = [];
		for (let i = 0; i < count; i++) {
			functions.push(
				`function read${i}() { return ${i}; } var unused${i} = read${i}; use(read${i}());`
			);
		}
		return `var log = [];
function use(value) { log.push(value); }
function run() { ${functions.join("\n")} }
run();
console.log(log.join(","));`;
	}
};
