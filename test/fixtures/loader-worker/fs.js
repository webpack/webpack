"use strict";

/** @type {import("../../../").LoaderDefinition} */
module.exports = function () {
	return `module.exports = ${JSON.stringify(this.fs)};`;
};
