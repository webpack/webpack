"use strict";

const onPoolThread = require("../../../helpers/onPoolThread");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function () {
	const module = /** @type {import("../../../../").NormalModule} */ (
		this._module
	);
	this.emitError(new Error("cleared error"));
	module.clearWarningsAndErrors();
	return `module.exports = ${JSON.stringify({ thread: onPoolThread() })};`;
};
