"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function (source) {
	// Rewrites the content and returns no map.
	return source.replace("__REPLACED__", "1");
};
