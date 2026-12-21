"use strict";

const path = require("path");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function loader(source) {
	const file = path.join(__dirname, "module.js");
	this.addDependency(path.join(file, "dependency"));
	this.addContextDependency(path.join(file, "context"));
	this.addMissingDependency(path.join(file, "missing", "nested"));
	return source;
};
