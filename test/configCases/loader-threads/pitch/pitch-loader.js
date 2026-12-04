"use strict";

/** @type {import("../../../../").PitchLoaderDefinitionFunction} */
module.exports.pitch = function () {
	return `module.exports = ${JSON.stringify(this.resourcePath)};`;
};
