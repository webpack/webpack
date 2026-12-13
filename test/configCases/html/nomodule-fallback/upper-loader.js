"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function upperLoader(source) {
	return `window.loaded = ${JSON.stringify(source.trim().toUpperCase())};`;
};
