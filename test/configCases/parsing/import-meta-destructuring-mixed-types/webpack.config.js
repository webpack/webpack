"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * @param {true | "warn-mock" | "eval-only" | "node-module"} value the `node.__dirname` and `node.__filename` value
 * @param {boolean} module whether to output an ES module
 * @param {boolean=} importMetaDirnameAndFilename whether the output supports `import.meta.dirname` and `import.meta.filename`
 * @returns {Configuration} the configuration
 */
const config = (value, module, importMetaDirnameAndFilename = false) => ({
	target: "node",
	node: {
		__dirname: value,
		__filename: value
	},
	output: {
		module,
		environment: { importMetaDirnameAndFilename }
	},
	plugins: [
		new webpack.DefinePlugin({
			VALUE: JSON.stringify(String(value)),
			FORMAT: JSON.stringify(module ? "esm" : "cjs")
		})
	]
});

/** @type {Configuration[]} */
module.exports = [
	config(true, false),
	config("warn-mock", false),
	config("eval-only", false),
	config("node-module", true),
	config("node-module", true, true)
];
