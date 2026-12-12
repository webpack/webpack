"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("webpack").LoaderDefinition} */
module.exports = async function () {
	const { point } = /** @type {{ point: { read?: () => number } }} */ (
		await this.importModule("./point.js")
	);
	return `module.exports = ${JSON.stringify({
		thread: onPoolThread(),
		read: point.read ? point.read() : "lost"
	})};`;
};
