"use strict";

module.exports = {
	/**
	 * @param {number=} size how many classes the chain holds
	 * @returns {string} a function declaring a chain of classes, each extending the one before
	 */
	source(size) {
		const count = size === undefined ? 3 : size;
		/** @type {string[]} */
		const classes = [];
		for (let i = 0; i < count; i++) {
			classes.push(
				`class Class${i} extends ${i === 0 ? "Object" : `Class${i - 1}`} { method${i}() { return ${i}; } }`
			);
		}
		return `(function () {
${classes.join("\n")}
console.log(new Class${count - 1}().method0());
})();`;
	}
};
