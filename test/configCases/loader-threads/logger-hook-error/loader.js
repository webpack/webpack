"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function () {
	this.getLogger("logger-hook-error").info("refused by a hook");
	return "module.exports = 1;";
};
