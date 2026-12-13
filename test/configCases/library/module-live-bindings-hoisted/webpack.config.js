"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../");

/** @import { Configuration, Compiler } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{ concatenateModules: false, minimize: false },
	{ concatenateModules: true, minimize: false },
	{
		concatenateModules: true,
		minimize: true,
		// A minifier keeps the name a function took from its binding only when asked
		minimizer: [
			new MinimizerPlugin({
				minify: require.resolve("../../../../lib/javascript/jsMinify"),
				minimizerOptions: { keep_fnames: true }
			})
		]
	}
].map((optimization, index) => ({
	target: "node14",
	entry: {
		main: "./index.js",
		library: { import: "./library.js", library: { type: "module" } }
	},
	output: { module: true, filename: `[name]-${index}.mjs` },
	externalsType: "module",
	externals: {
		"./library.mjs": `./library-${index}.mjs`,
		"external-counter": "var counter"
	},
	plugins: [
		new webpack.DefinePlugin({
			GLOBAL_COUNTER: "counter",
			MINIFIED: JSON.stringify(
				Boolean(optimization.minimize || process.env.WEBPACK_TEST_MINIMIZE)
			),
			// the test run's default minimizer renames bindings, `name` included
			KEEPS_NAMES: JSON.stringify(
				!process.env.WEBPACK_TEST_MINIMIZE || Boolean(optimization.minimizer)
			)
		}),
		/**
		 * Fails the build when a module whose bindings are live reports them as copies.
		 * @this {Compiler} the compiler
		 */
		function noCopyBailouts() {
			this.hooks.compilation.tap("test", (compilation) => {
				compilation.hooks.afterSeal.tap("test", () => {
					for (const module of compilation.modules) {
						for (const source of module.getSourceModules()) {
							for (const reason of compilation.moduleGraph.getOptimizationBailout(
								source
							)) {
								if (typeof reason === "string" && reason.includes("copies")) {
									compilation.errors.push(
										new webpack.WebpackError(
											`${source.identifier()}: ${reason}`
										)
									);
								}
							}
						}
					}
				});
			});
		}
	],
	optimization
}));
