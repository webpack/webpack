"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function () {
	const compiler = /** @type {import("webpack").Compiler & { remoteSymbol: symbol }} */ (this._compiler);
	let type;
	try {
		type = typeof compiler.remoteSymbol;
	} catch (_error) {
		// Catching the error must not prevent the main-thread retry.
	}
	return `module.exports = ${JSON.stringify({ thread: onPoolThread(), type })};`;
};
