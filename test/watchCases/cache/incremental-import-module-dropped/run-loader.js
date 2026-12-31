"use strict";

/** @type {import("webpack").LoaderDefinition} */
module.exports = function loader(source) {
	this.emitFile("run.txt", source);
	this.emitWarning(new Error("run.js was built"));
	return source;
};
