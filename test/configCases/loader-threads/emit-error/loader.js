"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function (source) {
	this.emitError(new Error("worker error"));
	return source;
};
