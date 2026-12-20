"use strict";

module.exports = {
	/**
	 * @param {number=} size how many aliases the function declares
	 * @returns {string} a function whose body declares and reads many aliases of one parameter
	 */
	source(size) {
		const count = size === undefined ? 3 : size;
		/** @type {string[]} */
		const aliases = [];
		for (let i = 0; i < count; i++) {
			aliases.push(`var alias${i} = value; use(alias${i});`);
		}
		return `var log = [];
function use(value) { log.push(value); }
function run(value) { ${aliases.join("\n")} }
run(1);
console.log(log.join(","));`;
	}
};
