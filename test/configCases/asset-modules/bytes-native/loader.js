"use strict";

/** @type {import("../../../../").LoaderDefinitionFunction} */
module.exports = async function () {
	const result = /** @type {{ default: number[], usesNativeDecoder: boolean }} */ (
		await this.importModule("./build-time.js")
	);
	return `export default ${JSON.stringify(result)};`;
};
