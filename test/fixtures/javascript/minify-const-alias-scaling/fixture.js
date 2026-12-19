"use strict";

module.exports = {
	/**
	 * @param {number=} size how many aliases follow one another
	 * @returns {string} a function declaring a run of aliases, `const` and `let` in turn so none joins the next, then reading them
	 */
	source(size) {
		const count = size === undefined ? 3 : size;
		/** @type {string[]} */
		const values = [];
		/** @type {string[]} */
		const aliases = [];
		/** @type {string[]} */
		const reads = [];
		for (let i = 0; i < count; i++) {
			values.push(`const value${i} = make(${i});`);
			aliases.push(`${i % 2 ? "let" : "const"} alias${i} = value${i};`);
			reads.push(`log.push(alias${i});`);
		}
		return `(function () {
var log = [];
function make(value) { log.push(value); return { value: value }; }
${values.join("\n")}
${aliases.join("\n")}
${reads.join("\n")}
console.log(JSON.stringify(log));
})();`;
	}
};
