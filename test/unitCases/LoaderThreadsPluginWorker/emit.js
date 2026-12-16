"use strict";

/** @type {import("../../../").LoaderDefinition} */
module.exports = function (source) {
	this.emitFile("asset.txt", "content");
	return source;
};
