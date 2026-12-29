"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/**
 * @param {Configuration["optimization"]} optimization optimization options
 * @param {Configuration=} options further options
 * @returns {Configuration} config
 */
const config = (optimization, options) => ({
	mode: "production",
	target: "node",
	module: {
		rules: [
			{ test: /matrix\.js$/, loader: path.resolve(__dirname, "matrix-loader") },
			{
				include: path.resolve(__dirname, "observers"),
				loader: path.resolve(__dirname, "observer-loader")
			}
		]
	},
	...options,
	optimization: { minimize: false, ...optimization }
});

/** @type {Configuration[]} */
module.exports = [
	config({ concatenateModules: false }),
	// The lazy chunk reads the same barrels, which keeps them out of the scope.
	config({ concatenateModules: true }),
	config({ concatenateModules: false, inlineExports: false }),
	config({ concatenateModules: false, mangleExports: false }),
	config({ concatenateModules: false, mangleExports: "size" }),
	config({ concatenateModules: false, usedExports: false }),
	config({ concatenateModules: false, sideEffects: false }),
	config({ concatenateModules: false, minimize: true }),
	config(
		{ concatenateModules: false },
		{ output: { environment: { arrowFunction: false, const: false } } }
	),
	config({ concatenateModules: false }, { output: { module: true } }),
	config({ concatenateModules: true }, { output: { module: true } })
];
