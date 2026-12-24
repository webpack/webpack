"use strict";

const fs = require("fs");
const path = require("path");

/**
 * @this {import("../../../..").LoaderContext<Record<string, never>>}
 * @returns {string} a module exporting whether `x.js` exists now
 */
module.exports = function loader() {
	const file = path.join(this.context, "x.js");
	// the module's snapshot tracks `x.js`, which another module owns
	this.addDependency(file);
	return `export const exists = ${fs.existsSync(file)};`;
};
