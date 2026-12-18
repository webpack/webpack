"use strict";

module.exports = {
	/**
	 * @param {number=} size how many modules the function imports
	 * @returns {string} a function importing many modules as a concatenated module does, each through its default getter
	 */
	source(size) {
		const count = size === undefined ? 3 : size;
		/** @type {string[]} */
		const imports = [];
		for (let i = 0; i < count; i++) {
			imports.push(
				`var module${i} = load(${i}); var module${i}Default = load.n(module${i}); log.push(module${i}Default());`
			);
		}
		return `var log = [];
function load(id) { return { id: id }; }
load.n = function (module) { return function () { return module.id; }; };
(function () { ${imports.join("\n")} })();
console.log(log.join(","));`;
	}
};
