"use strict";

/** @type {import("../../../").LoaderDefinition} */
module.exports = function (source) {
	const compiler = /** @type {import("../../../").Compiler} */ (this._compiler);
	try {
		compiler.hooks.done.tap("TapHook", () => {});
	} catch (_err) {
		// The job must fail all the same: its result could depend on the tap
	}
	return source;
};
