"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("webpack").LoaderDefinition} */
module.exports = async function () {
	// a clone keeps these as they are, so the thread goes on to the next import
	const plain = /** @type {{ map: Map<string, number[]> }} */ (
		await this.importModule("./plain.js")
	);
	const [bytes] = /** @type {Set<Map<string, Buffer>>} */ (
		await this.importModule("./bytes.js")
	);
	return `module.exports = ${JSON.stringify({
		thread: onPoolThread(),
		key: plain.map.get("key"),
		buffer: Buffer.isBuffer(bytes.get("bytes"))
	})};`;
};
