"use strict";

/** @type {import("../../../").LoaderDefinition<{ method: "getNumberOfWarnings" | "clearWarningsAndErrors" }>} */
module.exports = function (source) {
	const module = /** @type {import("../../../").NormalModule} */ (this._module);
	this.emitWarning(new Error("emitted"));
	try {
		module[this.getOptions().method]();
	} catch (_err) {
		// The job must fall back all the same: the module misses the warning
	}
	return source;
};
