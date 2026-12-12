"use strict";

/** @import { Compiler, Configuration } from "../../" */

const PLUGIN_NAME = "CapMinimizeEcmaPlugin";

// Node.js 14 is the first to parse `?.` and `??`.
const NODE_PARSES_ES2020 = Number(process.versions.node.split(".", 1)[0]) >= 14;

/**
 * Whether minimizer-webpack-plugin reads ES2020 off this environment.
 * @param {NonNullable<NonNullable<Configuration["output"]>["environment"]>} environment environment
 * @returns {boolean} true when any ES2020 flag is set
 */
const printsEs2020 = (environment) =>
	Boolean(
		environment.bigIntLiteral ||
		environment.dynamicImport ||
		environment.dynamicImportInWorker ||
		environment.globalThis ||
		environment.optionalChaining
	);

/**
 * Keeps the default minimizer to syntax the running Node.js parses: an unversioned
 * target assumes the latest engine, but the bundle runs in this one.
 * @param {Configuration} options options the default minimizer reads after their defaults
 * @param {{ ecma?: number | string }=} minimizerOptions a minimizer's own options, else the default one's
 * @returns {void}
 */
module.exports = (options, minimizerOptions) => {
	if (NODE_PARSES_ES2020) return;
	if (!options.plugins) options.plugins = [];
	options.plugins.push({
		/**
		 * @param {Compiler} compiler compiler
		 * @returns {void}
		 */
		apply(compiler) {
			compiler.hooks.afterEnvironment.tap(PLUGIN_NAME, () => {
				if (!printsEs2020(compiler.options.output.environment)) return;
				if (minimizerOptions) {
					if (minimizerOptions.ecma === undefined) minimizerOptions.ecma = 2019;
					return;
				}
				const { minimizeOptions } = compiler.options.optimization;
				if (!minimizeOptions) return;
				const { javascript } = minimizeOptions;
				if (typeof javascript !== "object" || javascript.ecma !== undefined) {
					return;
				}
				// The default minimizer keeps the capped copy it reads while plugins
				// apply; the config gets its own object back for a case to read.
				minimizeOptions.javascript = { ...javascript, ecma: 2019 };
				compiler.hooks.afterPlugins.tap(PLUGIN_NAME, () => {
					minimizeOptions.javascript = javascript;
				});
			});
		}
	});
};
