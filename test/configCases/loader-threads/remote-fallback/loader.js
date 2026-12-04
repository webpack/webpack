"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function (source) {
	const compiler = /** @type {import("../../../../").Compiler} */ (
		this._compiler
	);
	try {
		// A hook tap hands the main thread a function from this thread
		compiler.hooks.done.tap("RemoteFallback", () => {});
	} catch (_err) {
		// Swallowed on purpose: the module must still build on the main thread
	}
	return `module.exports = ${JSON.stringify(
		`${source.trim()}:${onPoolThread() ? "thread" : "main"}`
	)};`;
};
