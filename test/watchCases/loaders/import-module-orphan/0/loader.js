"use strict";

/** @type {import("../../../../../").LoaderDefinition} */
module.exports = function (source) {
	// a build nothing waits for, as a loader thread exiting mid-call leaves one
	this.importModule("./nested.js", {}, () => {});
	return source;
};
