"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function (source) {
	return source;
};

/** @type {import("../../../../").PitchLoaderDefinitionFunction<{ path: string }>} */
module.exports.pitch = function () {
	// `Object.assign` runs the setter; a plain `this.x =` reads to TypeScript as a constructor
	Object.assign(this, { resourcePath: this.getOptions().path });
};
