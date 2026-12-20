"use strict";

const path = require("path");

/** @import { LoaderContext, Configuration, ConfigurationEnv, Compiler } from "../../../.." */

/** @typedef {{ builds: number, completed: number, callbacks: number, interrupted: Set<string> }} Events */
/** @typedef {LoaderContext<Record<string, never>> & { watchEvents?: Events }} WatchLoaderContext */

/**
 * @param {ConfigurationEnv | undefined} _env environment
 * @param {{ srcPath: string }} paths fixture paths
 * @returns {Configuration[]} watch configurations
 */
module.exports = (_env, { srcPath }) =>
	["development", "production"].map((mode, index) => {
		/** @type {Events} */
		const events = {
			builds: 0,
			completed: 0,
			callbacks: 0,
			interrupted: new Set()
		};
		return {
			context: path.join(srcPath, mode),
			mode: /** @type {"development" | "production"} */ (mode),
			devtool: false,
			cache: { type: index === 0 ? "memory" : "filesystem" },
			output: { clean: false, pathinfo: false, filename: `bundle${index}.js` },
			optimization: { minimize: false, moduleIds: "named", chunkIds: "named" },
			module: {
				rules: [{ test: /value\.js$/, loader: require.resolve("./loader") }]
			},
			plugins: [
				{
					events,
					/**
					 * @param {Compiler} compiler watched compiler
					 * @returns {void}
					 */
					apply(compiler) {
						const { NormalModule } = compiler.webpack;
						compiler.hooks.compilation.tap(
							"InFlightInvalidation",
							(compilation) => {
								if (!compiler.watchMode) return;
								events.builds++;
								NormalModule.getCompilationHooks(compilation).loader.tap(
									"InFlightInvalidation",
									(context) => {
										/** @type {WatchLoaderContext} */ (context).watchEvents =
											events;
									}
								);
							}
						);
						compiler.hooks.done.tap("InFlightInvalidation", () => {
							if (compiler.watchMode) events.completed++;
						});
					}
				}
			]
		};
	});
