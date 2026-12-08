/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const Compiler = require("./Compiler");
const WebpackOptionsApply = require("./config/WebpackOptionsApply");
const {
	applyWebpackOptionsBaseDefaults,
	applyWebpackOptionsDefaults
} = require("./config/defaults");
const {
	applyWebpackOptionsInterception,
	getNormalizedWebpackOptions
} = require("./config/normalization");
const NodeEnvironmentPlugin = require("./node/NodeEnvironmentPlugin");
const memoize = require("./util/memoize");

const getProgressPlugin = memoize(() => require("./logging/ProgressPlugin"));

/** @import { WebpackOptions } from "../declarations/WebpackOptions.js" */
/** @import { WebpackOptionsNormalizedWithDefaults } from "./config/defaults.js" */
/** @import { WebpackOptionsInterception } from "./config/normalization.js" */
/** @import MultiCompiler, { MultiCompilerOptions } from "./MultiCompiler.js" */
/** @import { WebpackPluginFunction } from "./webpack.js" */

/**
 * Whether core should auto-apply progress, from `infrastructureLogging.progress`.
 * Like other bundlers, `"auto"` shows it in a TTY and stays silent in CI; `true`
 * forces it on (unless logging is off), `false` disables it.
 * @param {WebpackOptionsNormalizedWithDefaults} options resolved options
 * @returns {boolean} true when progress should be applied by default
 */
const isDefaultProgressEnabled = (options) => {
	const infrastructureLogging = options.infrastructureLogging;
	if (!infrastructureLogging) return false;
	const progress = infrastructureLogging.progress;
	if (!progress) return false;
	if (
		infrastructureLogging.level === "none" ||
		/** @type {typeof infrastructureLogging.level | false} */ (
			infrastructureLogging.level
		) === false
	) {
		return false;
	}
	return progress === "auto" ? !infrastructureLogging.appendOnly : true;
};

/**
 * @param {WebpackOptionsNormalizedWithDefaults | MultiCompilerOptions} options resolved or multi compiler options
 * @returns {boolean} true when the user already added a ProgressPlugin
 */
const hasUserProgressPlugin = (options) =>
	Array.isArray(options.plugins) &&
	options.plugins.some((p) => p instanceof getProgressPlugin());

/**
 * Auto-applies a default `ProgressPlugin` driven by `infrastructureLogging.progress`,
 * unless the user already added one. `hasUserPlugin` is lazy so the plugin scan
 * only runs when progress is actually enabled.
 * @param {Compiler | MultiCompiler} compiler compiler to apply to
 * @param {WebpackOptionsNormalizedWithDefaults} options options deciding whether progress is on
 * @param {() => boolean} hasUserPlugin whether a ProgressPlugin is already present
 * @returns {void}
 */
const applyDefaultProgressPlugin = (compiler, options, hasUserPlugin) => {
	if (!isDefaultProgressEnabled(options) || hasUserPlugin()) return;
	const ProgressPlugin = getProgressPlugin();
	new ProgressPlugin({ progressBar: "auto" }).apply(compiler);
};

/**
 * Creates a compiler.
 * @param {WebpackOptions} rawOptions options object
 * @param {number=} compilerIndex index of compiler
 * @returns {Compiler} a compiler
 */
const createCompiler = (rawOptions, compilerIndex) => {
	let options = getNormalizedWebpackOptions(rawOptions);
	applyWebpackOptionsBaseDefaults(options);

	/** @type {WebpackOptionsInterception=} */
	let interception;
	({ options, interception } = applyWebpackOptionsInterception(options));

	const compiler = new Compiler(
		/** @type {string} */ (options.context),
		options
	);
	new NodeEnvironmentPlugin({
		infrastructureLogging: options.infrastructureLogging
	}).apply(compiler);
	if (Array.isArray(options.plugins)) {
		for (const plugin of options.plugins) {
			if (typeof plugin === "function") {
				/** @type {WebpackPluginFunction} */
				(plugin).call(compiler, compiler);
			} else if (plugin) {
				plugin.apply(compiler);
			}
		}
	}
	const resolvedDefaultOptions = applyWebpackOptionsDefaults(
		options,
		compilerIndex
	);
	if (resolvedDefaultOptions.platform) {
		compiler.platform = resolvedDefaultOptions.platform;
	}
	// Child compilers skip this; the MultiCompiler applies one aggregated reporter.
	if (compilerIndex === undefined) {
		const resolvedOptions =
			/** @type {WebpackOptionsNormalizedWithDefaults} */ (options);
		applyDefaultProgressPlugin(compiler, resolvedOptions, () =>
			hasUserProgressPlugin(resolvedOptions)
		);
	}
	if (options.validate) {
		compiler.hooks.validate.call();
	}
	compiler.hooks.environment.call();
	compiler.hooks.afterEnvironment.call();
	new WebpackOptionsApply().process(
		/** @type {WebpackOptionsNormalizedWithDefaults} */
		(options),
		compiler,
		interception
	);
	compiler.hooks.initialize.call();
	return compiler;
};

module.exports = {
	applyDefaultProgressPlugin,
	createCompiler,
	hasUserProgressPlugin
};
