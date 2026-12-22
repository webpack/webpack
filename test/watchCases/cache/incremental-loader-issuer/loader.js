"use strict";

const path = require("path");

/**
 * @this {import("../../../..").LoaderContext<Record<string, never>>}
 * @param {string} source the module's source
 * @returns {string} the source, with the importer the loader sees
 */
module.exports = function loader(source) {
	const compilation = /** @type {import("../../../..").Compilation} */ (
		this._compilation
	);
	const issuer = compilation.moduleGraph.getIssuer(
		/** @type {import("../../../..").Module} */ (this._module)
	);
	const name = issuer ? path.basename(issuer.nameForCondition() || "") : "";
	return `${source}\nexport const issuer = ${JSON.stringify(name)};`;
};
