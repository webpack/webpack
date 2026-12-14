"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {NonNullable<Configuration["optimization"]>["minimize"][]} */
const presets = [
	false,
	{ javascript: { compress: false, mangle: false } },
	{ javascript: { compress: { passes: 2 }, mangle: false, keep_fnames: true } },
	// The Events suite asserts public function names.
	{ javascript: { keep_fnames: true, keep_classnames: true } }
];

/** @type {Configuration[]} */
module.exports = presets.map((minimize, index) => ({
	mode: "production",
	target: "node",
	entry: {
		index: "./index.js",
		events: require.resolve("events/"),
		zod: require.resolve("zod")
	},
	experiments: { futureDefaults: true },
	output: {
		module: false,
		filename: `bundle${index}-[name].js`,
		library: { type: "commonjs2" }
	},
	optimization: { minimize, minimizer: ["..."] }
}));
