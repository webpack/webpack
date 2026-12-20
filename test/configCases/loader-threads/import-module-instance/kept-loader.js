"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");
const link = require("./link");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = async function () {
	const plain = /** @type {{ map: Map<string, number[]> }} */ (
		await this.importModule("./plain.js")
	);
	const esm = /** @type {{ value: number, default: string }} */ (
		await this.importModule("./esm.js")
	);
	// an ordinary import error stays the loader's to handle on the thread
	const thrown = await /** @type {Promise<never>} */ (
		this.importModule("./throwing.js")
	).then(
		() => false,
		() => true
	);
	return link("kept", {
		thrown,
		thread: onPoolThread(),
		key: /** @type {number[]} */ (plain.map.get("key")),
		value: esm.value,
		default: esm.default
	});
};
