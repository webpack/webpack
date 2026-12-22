"use strict";

const fs = require("fs");
const path = require("path");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function dropLoader(source) {
	// the importer reads a file that is also a module, so editing it rebuilds both
	const value = path.resolve(this.context, "value.js");
	this.addDependency(value);
	return fs.readFileSync(value, "utf8").includes("drop c")
		? 'export default "none";'
		: source;
};
