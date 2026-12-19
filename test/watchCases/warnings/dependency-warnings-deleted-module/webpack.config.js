"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = /** @satisfies {Configuration[]} */ ([
	{ cache: { type: "memory" } },
	{ cache: { type: "filesystem" } },
	{ cache: { type: "memory" }, experiments: { cacheUnaffected: true } }
]).map((options, index) => ({
	...options,
	mode: "production",
	output: { filename: `bundle${index}.js`, clean: false },
	optimization: { minimize: false, emitOnErrors: true },
	module: { parser: { javascript: { exportsPresence: "warn" } } }
}));
