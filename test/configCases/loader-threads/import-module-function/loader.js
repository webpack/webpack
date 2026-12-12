"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("webpack").LoaderDefinition} */
module.exports = async function () {
	const config = /** @type {{ name: string, read: () => string }} */ (
		await this.importModule("./config.js")
	);
	return `module.exports = ${JSON.stringify({
		thread: onPoolThread(),
		name: config.name,
		read: config.read()
	})};`;
};
