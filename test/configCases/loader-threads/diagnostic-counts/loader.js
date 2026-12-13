"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function () {
	const module = /** @type {import("../../../../").NormalModule} */ (
		this._module
	);
	this.emitWarning(new Error("counted warning"));
	const warnings = module.getNumberOfWarnings();
	this.emitError(new Error("counted error"));
	const errors = module.getNumberOfErrors();
	return `module.exports = ${JSON.stringify({
		warnings,
		errors,
		thread: onPoolThread()
	})};`;
};
