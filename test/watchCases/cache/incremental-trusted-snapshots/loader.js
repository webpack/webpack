"use strict";

const fs = require("fs");
const path = require("path");

/**
 * @this {import("../../../..").LoaderContext<Record<string, never>>}
 * @returns {string} a module exporting what `a.js` reads now
 */
module.exports = function loader() {
	const file = path.join(this.context, "a.js");
	// the module's snapshot tracks `a.js`, which another module owns
	this.addDependency(file);
	// a Windows checkout may write the fixture with CRLF line endings
	const content = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
	return `export const read = ${JSON.stringify(content)};`;
};
