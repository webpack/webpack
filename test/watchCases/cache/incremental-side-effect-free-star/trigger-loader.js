"use strict";

const path = require("path");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function triggerLoader(source) {
	// the barrel reads a file that is also a module, so editing it rebuilds both
	this.addDependency(path.resolve(this.context, "../trigger.js"));
	return source;
};
