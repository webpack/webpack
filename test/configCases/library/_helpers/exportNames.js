"use strict";

/**
 * Lists the names the `export { … }` clauses of a module export, minified or not.
 * @param {string} source source of an ES module
 * @returns {string[]} the exported names, in source order and unquoted
 */
module.exports = (source) => {
	/** @type {string[]} */
	const names = [];
	const regexp = /export\s*\{([^}]*)\}/g;
	let match;
	while ((match = regexp.exec(source)) !== null) {
		for (const specifier of match[1].split(",")) {
			const name = specifier.trim().split(/\s*\bas\s*(?=["'\w$])/).pop();
			if (name) names.push(name.replace(/^(["'])(.*)\1$/, "$2"));
		}
	}
	return names;
};
