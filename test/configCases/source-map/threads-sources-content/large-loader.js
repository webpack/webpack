"use strict";

const LARGE = require("./large-value");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function largeLoader() {
	return `module.exports = ${JSON.stringify(LARGE)};\n`;
};
