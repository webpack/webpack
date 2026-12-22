"use strict";

/**
 * @param {number=} size how many aliases the returned function reads
 * @returns {string} a sequence of component declarations and captured aliases
 */
module.exports.source = (size) => {
	const count = size === undefined ? 4 : size;
	/** @type {string[]} */
	const declarations = [];
	/** @type {string[]} */
	const names = [];
	for (let i = 0; i < count; i++) {
		declarations.push(
			`function render${i}() { return ${i}; } const component${i} = render${i};`
		);
		names.push(`component${i}()`);
	}
	return `(function () {
		${declarations.join("\n")}
		return function () { console.log(${names.join(",")}); };
	})()();`;
};
