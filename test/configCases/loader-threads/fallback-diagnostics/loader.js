"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("webpack").LoaderDefinition} */
module.exports = function () {
	const thread = onPoolThread();
	this.emitWarning(new Error(thread ? "from thread" : "from main thread"));
	try {
		// a function cannot cross threads, so the module builds on the main thread
		/** @type {import("webpack").Compiler} */ (this._compiler).hooks.done.tap(
			"FallbackDiagnostics",
			() => {}
		);
	} catch (_error) {
		// Catching the error must not prevent the main-thread retry.
	}
	return `module.exports = ${JSON.stringify({ thread })};`;
};
