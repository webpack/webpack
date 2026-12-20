"use strict";

/** @type {import("../../../../").LoaderDefinition} */
const loader = function () {
	throw new Error("Normal function should not run after pitch returns");
};

/** @type {import("../../../../").PitchLoaderDefinitionFunction} */
loader.pitch = function () {
	return 'export default "pitch-result";';
};

module.exports = loader;
