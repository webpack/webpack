"use strict";

/** @type {import("../../../../").LoaderDefinition} */
const loader = function loader(source) {
	return source;
};

/** @type {import("../../../../").PitchLoaderDefinitionFunction} */
loader.pitch = function pitch() {
	throw new Error("thrown from pitch");
};

module.exports = loader;
