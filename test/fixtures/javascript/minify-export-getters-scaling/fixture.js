"use strict";

module.exports = {
	/**
	 * @param {number=} size how many names the function exports
	 * @returns {string} a function declaring many values and exporting each through a getter, as a module's exports object does
	 */
	source(size) {
		const count = size === undefined ? 3 : size;
		/** @type {string[]} */
		const values = [];
		/** @type {string[]} */
		const getters = [];
		for (let i = 0; i < count; i++) {
			values.push(`var value${i} = ${i};`);
			getters.push(`name${i}: () => value${i},`);
		}
		return `var exports = {};
function define(target, getters) {
	for (var key in getters) Object.defineProperty(target, key, { enumerable: true, get: getters[key] });
}
(function () {
${values.join("\n")}
define(exports, {
${getters.join("\n")}
});
})();
console.log(Object.keys(exports).map(function (key) { return exports[key]; }).join(","));`;
	}
};
