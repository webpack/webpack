"use strict";

/** @type {import("../../../../").LoaderDefinition} */
const loader = function (source) {
	return source;
};

/** @type {import("../../../../").PitchLoaderDefinitionFunction} */
loader.pitch = function () {
	// `Object.assign` runs the setter; a plain `this.x =` reads to TypeScript as a constructor
	Object.assign(this, { resourcePath: "virtual:value" });
};

module.exports = loader;
