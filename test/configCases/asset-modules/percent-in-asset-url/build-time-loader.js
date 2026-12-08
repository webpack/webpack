"use strict";

/** @type {import("../../../../").PitchLoaderDefinitionFunction} */
exports.pitch = async function (remaining) {
	const url = await this.importModule("./asset.txt");
	return `export default ${JSON.stringify(url)};`;
};
