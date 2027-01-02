/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const webpackOptionsSchemaCheck = require("../schemas/WebpackOptions.check");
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
const { getBrowsers } = require("./config/target");
const NodeEnvironmentPlugin = require("./node/NodeEnvironmentPlugin");
const { deprecate } = require("./util/deprecation");
const memoize = require("./util/memoize");
const { nextTick } = require("./util/nodeApi");

const getValidateSchema = memoize(() => require("./config/validateSchema"));
// Read only to explain a failure the precompiled check already found, so a
// valid configuration never parses the schema - 498 KB of objects.
const getWebpackOptionsSchema = memoize(
	() =>
		/** @type {Parameters<typeof validateSchema>[0]} */
		(require("../schemas/WebpackOptions.json"))
);
const getMultiCompiler = memoize(() => require("./MultiCompiler"));
const getProgressPlugin = memoize(() => require("./logging/ProgressPlugin"));

/**
 * @import {
 * 	WebpackOptions,
 * 	WatchOptions
 * } from "../declarations/WebpackOptions.js"
 */
/** @import { WebpackOptionsNormalizedWithDefaults } from "./config/defaults.js" */
/** @import { WebpackOptionsInterception } from "./config/normalization.js" */
/**
 * @import MultiCompiler, {
 * 	MultiCompilerOptions,
 * 	MultiWebpackOptions
 * } from "./MultiCompiler.js"
 */
/** @import MultiStats from "./stats/MultiStats.js" */
/** @import Stats from "./stats/Stats.js" */
/** @import validateSchema from "./config/validateSchema.js" */

/** @typedef {(this: Compiler, compiler: Compiler) => void} WebpackPluginFunction */
/** @typedef {(compiler: Compiler) => void} WebpackPluginInstanceApplyFunction */

// only an array config reaches the multi compiler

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
 * Defines the callback callback.
 * @template T
 * @template [R=void]
 * @callback Callback
 * @param {Error | null} err
 * @param {T=} result
 * @returns {R}
 */

/** @typedef {Callback<void>} ErrorCallback */

/**
 * Creates a multi compiler.
 * @param {ReadonlyArray<WebpackOptions>} childOptions options array
 * @param {MultiCompilerOptions} options options
 * @returns {MultiCompiler} a multi-compiler
 */
const createMultiCompiler = (childOptions, options) => {
	const MultiCompiler = getMultiCompiler();
	const compilers = childOptions.map((options, index) =>
		createCompiler(options, index)
	);
	const compiler = new MultiCompiler(compilers, options);
	for (const childCompiler of compilers) {
		if (childCompiler.options.dependencies) {
			compiler.setDependencies(
				childCompiler,
				childCompiler.options.dependencies
			);
		}
	}
	const firstOptions =
		compilers.length > 0 &&
		/** @type {WebpackOptionsNormalizedWithDefaults} */ (compilers[0].options);
	if (firstOptions) {
		applyDefaultProgressPlugin(
			compiler,
			firstOptions,
			() =>
				hasUserProgressPlugin(options) ||
				compilers.some((c) =>
					hasUserProgressPlugin(
						/** @type {WebpackOptionsNormalizedWithDefaults} */ (c.options)
					)
				)
		);
	}
	return compiler;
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
	// read after plugins, which may set it, and before defaults fill it in
	const isModeUnset = options.mode === undefined;
	const resolvedDefaultOptions = applyWebpackOptionsDefaults(
		options,
		compilerIndex
	);
	if (resolvedDefaultOptions.platform) {
		compiler.platform = resolvedDefaultOptions.platform;
	}
	// Lazy: a target naming no browsers needs browserslist's data to have any,
	// which most builds never ask for.
	Object.defineProperty(compiler.platform, "browsers", {
		configurable: true,
		enumerable: true,
		get: memoize(() =>
			getBrowsers(options.target, /** @type {string} */ (options.context))
		)
	});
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
	if (isModeUnset) {
		const WarnNoModeSetPlugin = require("./diagnostics/WarnNoModeSetPlugin");

		new WarnNoModeSetPlugin().apply(compiler);
	}
	compiler.hooks.initialize.call();
	return compiler;
};

/**
 * Returns array of options.
 * @template T
 * @param {T[] | T} options options
 * @returns {T[]} array of options
 */
const asArray = (options) =>
	Array.isArray(options) ? [...options] : [options];

/**
 * Whether the options describe multiple compilers.
 * @param {WebpackOptions | MultiWebpackOptions} options options
 * @returns {options is MultiWebpackOptions} true when an array of options is given
 */
const isMultiWebpackOptions = (options) => Array.isArray(options);

/**
 * Checks whether it needs validate.
 * @param {WebpackOptions | null | undefined} options options
 * @returns {boolean} true when need to validate, otherwise false
 */
const needValidate = (options) =>
	!(
		options &&
		(options.validate === false ||
			(options.experiments &&
				options.experiments.futureDefaults === true &&
				(options.mode === "production" || !options.mode)))
	);

/**
 * Returns the compiler object.
 * @overload
 * @param {WebpackOptions} options options object
 * @param {Callback<Stats>} callback callback
 * @returns {Compiler | null} the compiler object
 */
/**
 * Returns the compiler object.
 * @overload
 * @param {WebpackOptions} options options object
 * @returns {Compiler} the compiler object
 */
/**
 * Returns the multi compiler object.
 * @overload
 * @param {MultiWebpackOptions} options options objects
 * @param {Callback<MultiStats>} callback callback
 * @returns {MultiCompiler | null} the multi compiler object
 */
/**
 * Returns the multi compiler object.
 * @overload
 * @param {MultiWebpackOptions} options options objects
 * @returns {MultiCompiler} the multi compiler object
 */
/**
 * Returns compiler or MultiCompiler.
 * @param {WebpackOptions | MultiWebpackOptions} options options
 * @param {Callback<Stats> & Callback<MultiStats>=} callback callback
 * @returns {Compiler | MultiCompiler | null} Compiler or MultiCompiler
 */
function webpack(options, callback) {
	const create = () => {
		const isMultiCompiler = isMultiWebpackOptions(options);

		if (
			asArray(/** @type {WebpackOptions} */ (options)).some(
				(options) =>
					!(needValidate(options) ? webpackOptionsSchemaCheck(options) : true)
			)
		) {
			getValidateSchema()(
				getWebpackOptionsSchema(),
				isMultiCompiler
					? options.map((options) => (needValidate(options) ? options : {}))
					: needValidate(options)
						? options
						: {}
			);
			deprecate(
				() => {},
				"webpack bug: Pre-compiled schema reports error while real schema is happy. This has performance drawbacks.",
				"DEP_WEBPACK_PRE_COMPILED_SCHEMA_INVALID"
			)();
		}
		/** @type {MultiCompiler | Compiler} */
		let compiler;
		/** @type {boolean | undefined} */
		let watch = false;
		/** @type {WatchOptions | WatchOptions[]} */
		let watchOptions;
		if (isMultiCompiler) {
			/** @type {MultiCompiler} */
			compiler = createMultiCompiler(
				options,
				/** @type {MultiCompilerOptions} */
				(options)
			);
			watch = options.some((options) => options.watch);
			watchOptions = options.map((options) => options.watchOptions || {});
		} else {
			const webpackOptions = options;
			/** @type {Compiler} */
			compiler = createCompiler(webpackOptions);
			watch = webpackOptions.watch;
			watchOptions = webpackOptions.watchOptions || {};
		}
		return { compiler, watch, watchOptions };
	};
	if (callback) {
		try {
			const { compiler, watch, watchOptions } = create();
			if (watch) {
				compiler.watch(watchOptions, callback);
			} else {
				compiler.run((err, stats) => {
					compiler.close((err2) => {
						callback(
							err || err2,
							/** @type {typeof options extends WebpackOptions ? Stats : MultiStats} */
							(stats)
						);
					});
				});
			}
			return compiler;
		} catch (err) {
			nextTick(() => callback(/** @type {Error} */ (err)));
			return null;
		}
	} else {
		const { compiler, watch } = create();
		if (watch) {
			deprecate(
				() => {},
				"A 'callback' argument needs to be provided to the 'webpack(options, callback)' function when the 'watch' option is set. There is no way to handle the 'watch' option without a callback.",
				"DEP_WEBPACK_WATCH_WITHOUT_CALLBACK"
			)();
		}
		return compiler;
	}
}

module.exports = webpack;
