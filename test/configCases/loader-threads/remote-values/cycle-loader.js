"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @typedef {{ self?: Cycle }} Cycle */

/** @type {import("webpack").LoaderDefinition} */
module.exports = function () {
	const compiler = /** @type {import("webpack").Compiler & { remoteCycle?: Cycle }} */ (this._compiler);
	/** @type {Cycle} */
	const value = {};
	value.self = value;
	try {
		compiler.remoteCycle = value;
	} catch (_error) {
		// Catching the error must not prevent the main-thread retry.
	}
	const stored = compiler.remoteCycle;
	return `module.exports = ${JSON.stringify({
		thread: onPoolThread(),
		circular: stored !== undefined && stored.self === stored
	})};`;
};
