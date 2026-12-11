"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function () {
	return Buffer.from(this.resourceQuery.slice(this.resourceQuery.indexOf("-") + 1), "hex");
};
