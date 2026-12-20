"use strict";

/** @type {import("../../../../").LoaderDefinition<{ path: string }>} */
const loader = function (source) {
	return source;
};

/** @type {import("../../../../").PitchLoaderDefinitionFunction<{ path: string }>} */
loader.pitch = function () {
	// `Object.assign` runs the setter; a plain `this.x =` reads to TypeScript as a constructor
	Object.assign(this, { resourcePath: this.getOptions().path });
};

module.exports = loader;
