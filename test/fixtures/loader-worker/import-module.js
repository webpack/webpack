"use strict";

/** @type {import("../../../").LoaderDefinition} */
module.exports = async function () {
	return String(await this.importModule("./value.js"));
};
