"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	[false, false],
	[false, true],
	[true, false],
	[true, true]
].map(([minimize, concatenateModules], index) => ({
	mode: "production",
	target: "node14",
	entry: {
		main: "./index.js",
		library: { import: "./library.js", library: { type: "module" } },
		reexport: { import: "./reexport.js", library: { type: "module" } }
	},
	output: { module: true, filename: `[name]-${index}.mjs` },
	externalsType: "module",
	externals: {
		"./library.mjs": `./library-${index}.mjs`,
		"./reexport.mjs": `./reexport-${index}.mjs`
	},
	optimization: { minimize, concatenateModules }
}));
