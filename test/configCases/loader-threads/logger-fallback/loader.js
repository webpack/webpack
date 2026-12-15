"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function () {
	this.getLogger("logger-fallback").info("logged before the fallback");
	this.emitWarning(new Error("fallback warning"));
	/** @type {import("../../../../").NormalModule} */ (
		this._module
	).getNumberOfWarnings();
	return `module.exports = ${JSON.stringify({ thread: onPoolThread() })};`;
};
