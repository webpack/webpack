"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
const configurations = [];
/** @type {Configuration["optimization"][]} */
const optimizations = [
	{ concatenateModules: false },
	{ concatenateModules: true },
	{ concatenateModules: false, runtimeChunk: "single" }
];
for (const target of ["node14", "web", "universal"]) {
	for (const optimization of optimizations) {
		const index = configurations.length;
		configurations.push({
			target,
			entry: {
				main: "./index.js",
				library: { import: "./library.js", library: { type: "module" } }
			},
			output: { module: true, filename: `[name]-${index}.mjs` },
			externalsType: "module",
			externals: { "./library.mjs": `./library-${index}.mjs` },
			optimization,
			plugins: [
				new webpack.DefinePlugin({
					__MINIFIED__: JSON.stringify(
						Boolean(process.env.WEBPACK_TEST_MINIMIZE)
					)
				})
			]
		});
	}
}

module.exports = configurations;
