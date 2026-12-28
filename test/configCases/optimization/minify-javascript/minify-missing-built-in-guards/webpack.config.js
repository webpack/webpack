"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const { jsMinify } = require("../../../../../").javascript;

/** @import { Configuration } from "../../../../../" */

/** @type {[string, string, NonNullable<Configuration["optimization"]>["minimize"]][]} */
const builds = [
	["ie-9", "browserslist:ie 9", true],
	["safari-9", "browserslist:safari 9", true],
	["safari-10", "browserslist:safari 10", true],
	["safari-13", "browserslist:safari 13", true],
	["safari-14", "browserslist:safari 14", true],
	// It has `BigInt`, but `globalThis` only from 71 on.
	["chrome-67", "browserslist:chrome 67", true],
	// What the caller states about the built-ins wins over the target.
	[
		"ecma",
		"browserslist:safari 13",
		{ javascript: { compress: { ecma: 2020 } } }
	],
	["ecma-5", "browserslist:ie 9", { javascript: { compress: { ecma: 5 } } }],
	[
		"builtins-ecma",
		"browserslist:safari 13",
		{ javascript: { compress: { builtins_ecma: 2020 } } }
	],
	[
		"builtins-ecma-camel-case",
		"browserslist:safari 13",
		{ javascript: { compress: { builtinsEcma: 2020 } } }
	],
	[
		"compress-true",
		"browserslist:safari 13",
		{ javascript: { compress: true } }
	],
	["no-compress", "browserslist:safari 13", { javascript: { compress: false } }]
];

/** @type {Configuration[]} */
module.exports = builds.map(([name, target, minimize]) => ({
	name,
	mode: "production",
	target,
	output: { filename: `${name}.js` },
	optimization: { minimizer: ["..."], minimize }
}));

// A plugin the user adds hands the minifier the edition alone.
/** @type {[string, string, Record<string, Record<string, number>>][]} */
const ownPlugins = [
	["own-plugin-ie-9", "browserslist:ie 9", {}],
	["own-plugin-safari-9", "browserslist:safari 9", {}],
	["own-plugin-safari-13", "browserslist:safari 13", {}],
	[
		"own-plugin-builtins-ecma",
		"browserslist:safari 13",
		{ compress: { builtins_ecma: 2020 } }
	]
];

for (const [name, target, minimizerOptions] of ownPlugins) {
	module.exports.push({
		name,
		mode: "production",
		target,
		output: { filename: `${name}.js` },
		optimization: {
			minimize: true,
			minimizer: [
				new MinimizerPlugin({
					// Keep coverage counters in the process running the tests.
					parallel: false,
					minify: jsMinify,
					minimizerOptions
				})
			]
		}
	});
}
