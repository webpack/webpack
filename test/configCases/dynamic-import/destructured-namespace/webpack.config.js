"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [false, true].map((strictThisContextOnImports) => ({
	mode: "production",
	module: { parser: { javascript: { strictThisContextOnImports } } },
	optimization: { minimize: false, moduleIds: "named" }
}));
