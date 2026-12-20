"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{ type: "module", minimize: false },
	{ type: "module", minimize: true },
	{ type: "modern-module", minimize: false },
	{ type: "modern-module", minimize: true }
].map(({ type, minimize }, index) => ({
	mode: minimize ? "production" : "development",
	entry: {
		main: "./index.js",
		conflict: { import: "./conflict.js", library: { type } },
		explicit: { import: "./explicit.js", library: { type } },
		library: { import: "./library.js", library: { type } }
	},
	output: { module: true, filename: `[name]${index}.mjs` },
	externalsType: "module",
	externals: {
		"./conflict.mjs": `./conflict${index}.mjs`,
		"./explicit.mjs": `./explicit${index}.mjs`,
		"./library.mjs": `./library${index}.mjs`,
		external: "external"
	},
	module: { parser: { javascript: { reexportExportsPresence: "warn" } } },
	optimization: { minimize, concatenateModules: minimize }
}));
