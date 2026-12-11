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
				const { minimizeOptions } = compiler.options.optimization;
				const javascript =
					minimizerOptions || (minimizeOptions && minimizeOptions.javascript);
				if (
					typeof javascript === "object" &&
					javascript.ecma === undefined &&
					printsEs2020(compiler.options.output.environment)
				) {
					javascript.ecma = 2019;
				}
			});
		}
	});
};
