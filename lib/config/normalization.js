/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { deprecate } = require("../util/deprecation");
const { fileUrlToPath } = require("../util/identifier");
const memoize = require("../util/memoize");

const getCreatePathGlobRegExp = memoize(
	() => require("../util/globUtils").createPathGlobRegExp
);

/**
 * @import {
 * 	CacheOptionsNormalized as CacheOptions,
 * 	EntryDescriptionNormalized,
 * 	EntryStatic,
 * 	EntryStaticNormalized,
 * 	Externals,
 * 	LibraryName,
 * 	LibraryOptions,
 * 	ModuleOptionsNormalized,
 * 	Optimization,
 * 	OptimizationNormalized,
 * 	OptimizationRuntimeChunk,
 * 	OptimizationRuntimeChunkNormalized,
 * 	OutputNormalized,
 * 	PluginsNormalized,
 * 	RawDevTool,
 * 	WebpackOptions,
 * 	WebpackOptionsNormalized, ResourceHints, ResourceHintsOptions, ResourceHintsInitial, BuildDependencyItem, FileCacheOptions
 * } from "../../declarations/WebpackOptions.js"
 */
/** @import Compiler from "../Compiler.js" */
/** @import WebpackError from "../errors/WebpackError.js" */

/**
 * Defines the webpack options interception type used by this module.
 * @typedef {object} WebpackOptionsInterception
 * @property {WebpackOptionsNormalized["devtool"]=} devtool
 */

const handledDeprecatedNoEmitOnErrors = deprecate(
	/**
	 * Handles the callback logic for this hook.
	 * @param {boolean} noEmitOnErrors no emit on errors
	 * @param {boolean | undefined} emitOnErrors emit on errors
	 * @returns {boolean} emit on errors
	 */
	(noEmitOnErrors, emitOnErrors) => {
		if (
			emitOnErrors !== undefined &&
			noEmitOnErrors === Boolean(emitOnErrors)
		) {
			throw new Error(
				"Conflicting use of 'optimization.noEmitOnErrors' and 'optimization.emitOnErrors'. Remove deprecated 'optimization.noEmitOnErrors' from config."
			);
		}
		return !noEmitOnErrors;
	},
	"optimization.noEmitOnErrors is deprecated in favor of optimization.emitOnErrors",
	"DEP_WEBPACK_CONFIGURATION_OPTIMIZATION_NO_EMIT_ON_ERRORS"
);

/**
 * Returns result value.
 * @template T
 * @template R
 * @param {T | undefined} value value or not
 * @param {(value: T) => R} fn nested handler
 * @returns {R} result value
 */
const nestedConfig = (value, fn) =>
	fn(value === undefined ? /** @type {T} */ ({}) : value);

/**
 * Returns result value.
 * @template T
 * @param {T | undefined} value value or not
 * @returns {T} result value
 */
const cloneObject = (value) => /** @type {T} */ ({ ...value });
/**
 * Optional nested config.
 * @template T
 * @template R
 * @param {T | undefined} value value or not
 * @param {(value: T) => R} fn nested handler
 * @returns {R | undefined} result value
 */
const optionalNestedConfig = (value, fn) =>
	value === undefined ? undefined : fn(value);

/**
 * Returns cloned value.
 * @template T
 * @template R
 * @param {T[] | undefined} value array or not
 * @param {(value: T[]) => R[]} fn nested handler
 * @returns {R[] | undefined} cloned value
 */
const nestedArray = (value, fn) => fn(Array.isArray(value) ? value : []);

/**
 * Optional nested array.
 * @template T
 * @template R
 * @param {T[] | undefined} value array or not
 * @param {(value: T[]) => R[]} fn nested handler
 * @returns {R[] | undefined} cloned value
 */
const optionalNestedArray = (value, fn) =>
	Array.isArray(value) ? fn(value) : undefined;

/**
 * Keyed nested config.
 * @template {Record<string, T[keyof T]>} T
 * @param {T | undefined} value value or not
 * @param {<K extends keyof T>(value: T[K]) => T[K]} fn nested handler
 * @param {{ [K in keyof T]?: (value: T[K]) => T[K] }=} customKeys custom nested handler for some keys
 * @returns {T} result value
 */
const keyedNestedConfig = (value, fn, customKeys) => {
	const result = /** @type {T} */ ({});
	if (value !== undefined) {
		for (const key of /** @type {(keyof T)[]} */ (Object.keys(value))) {
			const custom = customKeys && customKeys[key];
			result[key] = custom ? custom(value[key]) : fn(value[key]);
		}
	}
	if (customKeys) {
		for (const key of /** @type {(keyof T)[]} */ (Object.keys(customKeys))) {
			const custom = customKeys[key];
			if (custom && !(key in result)) {
				result[key] = custom(/** @type {T[keyof T]} */ ({}));
			}
		}
	}
	return result;
};

/**
 * Converts a file URL to the path it names. Anything that is not a string is
 * returned unchanged, so `false` and `undefined` pass through.
 * @template {string | false | undefined} T
 * @param {T} pathOrUrl an absolute path, a file URL, `false` or `undefined`
 * @returns {T} an absolute path, `false` or `undefined`
 */
const optionalFileUrlToPath = (pathOrUrl) =>
	typeof pathOrUrl === "string"
		? /** @type {T} */ (fileUrlToPath(pathOrUrl))
		: pathOrUrl;

/**
 * Tests a value against an `ignoreWarnings` regexp. A global or sticky regexp
 * resumes at `lastIndex`, so it starts over on every test.
 * @param {RegExp} regExp the regexp to test with
 * @param {string} value the value to test
 * @returns {boolean} true, when the regexp matches the value
 */
const testRegExp = (regExp, value) => {
	if (regExp.global || regExp.sticky) regExp.lastIndex = 0;
	return regExp.test(value);
};

/**
 * Converts every file URL of a list to the path it names.
 * @param {(string | RegExp)[]} pathsOrUrls absolute paths, file URLs or regular expressions
 * @returns {(string | RegExp)[]} absolute paths and regular expressions
 */
const fileUrlsToPaths = (pathsOrUrls) =>
	pathsOrUrls.map((pathOrUrl) =>
		typeof pathOrUrl === "string" ? fileUrlToPath(pathOrUrl) : pathOrUrl
	);

/**
 * Normalize `output.resourceHints` into its object form: the scalar / array /
 * function shorthand becomes `{ initial: <value> }` (with `"preload"` aliased to
 * `true`); an object is passed through, its `initial` getting the same alias.
 * @param {ResourceHints=} resourceHints raw value
 * @returns {ResourceHintsOptions | undefined} normalized object form
 */
const normalizeResourceHints = (resourceHints) => {
	if (resourceHints === undefined) return undefined;
	/**
	 * @param {ResourceHintsInitial=} value initial value
	 * @returns {ResourceHintsInitial | undefined} `"preload"` aliased to `true`
	 */
	const alias = (value) => (value === "preload" ? true : value);
	if (
		typeof resourceHints === "object" &&
		!Array.isArray(resourceHints) &&
		typeof resourceHints !== "function"
	) {
		return { ...resourceHints, initial: alias(resourceHints.initial) };
	}
	return { initial: alias(resourceHints) };
};

/**
 * @typedef {object} NormalizedBuildDependencyItem
 * @property {string} dependency request to resolve
 * @property {boolean} optional when true the dependency may be missing
 */

/**
 * @param {BuildDependencyItem} item build dependency
 * @returns {NormalizedBuildDependencyItem} normalized build dependency
 */
const normalizeBuildDependencyItem = (item) => {
	if (typeof item === "string") {
		return { dependency: item, optional: false };
	}
	return {
		dependency: item.dependency,
		optional: item.optional === true
	};
};

/**
 * @param {FileCacheOptions["buildDependencies"]=} buildDependencies build dependencies
 * @returns {Record<string, NormalizedBuildDependencyItem[]>} normalized build dependencies
 */
const normalizeBuildDependencies = (buildDependencies) => {
	/** @type {Record<string, NormalizedBuildDependencyItem[]>} */
	const result = Object.create(null);
	if (buildDependencies === undefined) return result;
	for (const key of Object.keys(buildDependencies)) {
		result[key] = buildDependencies[key].map(normalizeBuildDependencyItem);
	}
	return result;
};

/**
 * Gets normalized webpack options.
 * @param {WebpackOptions} config input config
 * @returns {WebpackOptionsNormalized} normalized options
 */
const getNormalizedWebpackOptions = (config) => ({
	amd: config.amd,
	bail: config.bail,
	cache:
		/** @type {NonNullable<CacheOptions>} */
		(
			optionalNestedConfig(config.cache, (cache) => {
				if (cache === false) return false;
				if (cache === true) {
					return {
						type: "memory",
						maxGenerations: undefined
					};
				}
				switch (cache.type) {
					case "filesystem":
						return {
							type: "filesystem",
							allowCollectingMemory: cache.allowCollectingMemory,
							maxMemoryGenerations: cache.maxMemoryGenerations,
							maxAge: cache.maxAge,
							profile: cache.profile,
							buildDependencies: normalizeBuildDependencies(
								cache.buildDependencies
							),
							cacheDirectory: optionalFileUrlToPath(cache.cacheDirectory),
							cacheLocation: optionalFileUrlToPath(cache.cacheLocation),
							hashAlgorithm: cache.hashAlgorithm,
							compression: cache.compression,
							idleTimeout: cache.idleTimeout,
							idleTimeoutForInitialStore: cache.idleTimeoutForInitialStore,
							idleTimeoutAfterLargeChanges: cache.idleTimeoutAfterLargeChanges,
							name: cache.name,
							store: cache.store,
							version: cache.version,
							readonly: cache.readonly
						};
					case undefined:
					case "memory":
						return {
							type: "memory",
							maxGenerations: cache.maxGenerations
						};
					default:
						throw new Error(
							`Not implemented cache.type ${
								/** @type {{ type: string }} */ (cache).type
							}`
						);
				}
			})
		),
	context: optionalFileUrlToPath(config.context),
	dependencies: config.dependencies,
	devServer: optionalNestedConfig(config.devServer, (devServer) => {
		if (devServer === false) return false;
		return { ...devServer };
	}),
	devtool: config.devtool,
	dotenv: config.dotenv,
	entry:
		config.entry === undefined
			? { main: {} }
			: typeof config.entry === "function"
				? (
						(fn) => () =>
							Promise.resolve().then(fn).then(getNormalizedEntryStatic)
					)(config.entry)
				: getNormalizedEntryStatic(config.entry),
	experiments: nestedConfig(config.experiments, (experiments) => ({
		...experiments,
		buildHttp: optionalNestedConfig(experiments.buildHttp, (options) =>
			Array.isArray(options) ? { allowedUris: options } : options
		),
		lazyCompilation: optionalNestedConfig(
			experiments.lazyCompilation,
			(options) => (options === true ? {} : options)
		),
		threads: optionalNestedConfig(experiments.threads, (options) =>
			options === true ? {} : options && { ...options }
		)
	})),
	externals: /** @type {NonNullable<Externals>} */ (config.externals),
	externalsPresets: cloneObject(config.externalsPresets),
	externalsType: config.externalsType,
	ignoreWarnings: config.ignoreWarnings
		? config.ignoreWarnings.map((ignore) => {
				if (typeof ignore === "function") return ignore;
				const i = ignore instanceof RegExp ? { message: ignore } : ignore;
				const file =
					typeof i.file === "string"
						? getCreatePathGlobRegExp()(i.file)
						: i.file;
				return (warning, { requestShortener }) => {
					if (!i.message && !i.module && !i.file) return false;
					if (i.message && !testRegExp(i.message, warning.message)) {
						return false;
					}
					if (
						i.module &&
						(!(/** @type {WebpackError} */ (warning).module) ||
							!testRegExp(
								i.module,
								/** @type {WebpackError} */
								(warning).module.readableIdentifier(requestShortener)
							))
					) {
						return false;
					}
					if (
						file &&
						(!(/** @type {WebpackError} */ (warning).file) ||
							!testRegExp(file, /** @type {WebpackError} */ (warning).file))
					) {
						return false;
					}
					return true;
				};
			})
		: undefined,
	infrastructureLogging: cloneObject(config.infrastructureLogging),
	loader: cloneObject(config.loader),
	mode: config.mode,
	module:
		/** @type {ModuleOptionsNormalized} */
		(
			nestedConfig(config.module, (module) => ({
				noParse: module.noParse,
				unsafeCache: module.unsafeCache,
				parser: keyedNestedConfig(module.parser, cloneObject, {
					javascript: (parserOptions) => ({
						// TODO in the next major release: remove from `ModuleOptions`, keep only `*ByModuleType`
						unknownContextRequest: module.unknownContextRequest,
						unknownContextRegExp: module.unknownContextRegExp,
						unknownContextRecursive: module.unknownContextRecursive,
						unknownContextCritical: module.unknownContextCritical,
						exprContextRequest: module.exprContextRequest,
						exprContextRegExp: module.exprContextRegExp,
						exprContextRecursive: module.exprContextRecursive,
						exprContextCritical: module.exprContextCritical,
						wrappedContextRegExp: module.wrappedContextRegExp,
						wrappedContextRecursive: module.wrappedContextRecursive,
						wrappedContextCritical: module.wrappedContextCritical,
						strictExportPresence: module.strictExportPresence,
						strictThisContextOnImports: module.strictThisContextOnImports,
						...parserOptions
					})
				}),
				generator: cloneObject(module.generator),
				defaultRules: optionalNestedArray(module.defaultRules, (r) => [...r]),
				rules: nestedArray(module.rules, (r) => [...r])
			}))
		),
	name: config.name,
	node: nestedConfig(
		config.node,
		(node) =>
			node && {
				...node
			}
	),
	optimization: nestedConfig(config.optimization, (optimization) => ({
		...optimization,
		runtimeChunk: getNormalizedOptimizationRuntimeChunk(
			optimization.runtimeChunk
		),
		splitChunks: nestedConfig(
			optimization.splitChunks,
			(splitChunks) =>
				splitChunks && {
					...splitChunks,
					defaultSizeTypes: splitChunks.defaultSizeTypes
						? [...splitChunks.defaultSizeTypes]
						: ["..."],
					cacheGroups: cloneObject(splitChunks.cacheGroups)
				}
		),
		// TODO in the next major release: normalize `minimize` to the per-asset-type object and
		// drop `minimizeOptions` - a breaking change for what plugins read back.
		minimize:
			typeof optimization.minimize === "object" ? true : optimization.minimize,
		minimizeOptions: getNormalizedOptimizationMinimizeOptions(
			optimization.minimize,
			optimization.minimizeOptions
		),
		minimizer:
			optimization.minimizer !== undefined
				? /** @type {OptimizationNormalized["minimizer"]} */ (
						nestedArray(optimization.minimizer, (p) => p.filter(Boolean))
					)
				: optimization.minimizer,
		emitOnErrors:
			optimization.noEmitOnErrors !== undefined
				? handledDeprecatedNoEmitOnErrors(
						optimization.noEmitOnErrors,
						optimization.emitOnErrors
					)
				: optimization.emitOnErrors
	})),
	output: nestedConfig(config.output, (output) => {
		const { library } = output;
		const libraryAsName = /** @type {LibraryName} */ (library);
		const libraryBase =
			typeof library === "object" &&
			library &&
			!Array.isArray(library) &&
			"type" in library
				? library
				: libraryAsName || output.libraryTarget
					? /** @type {LibraryOptions} */ ({
							name: libraryAsName
						})
					: undefined;
		/** @type {OutputNormalized} */
		const result = {
			assetModuleFilename: output.assetModuleFilename,
			asyncChunks: output.asyncChunks,
			charset: output.charset,
			chunkFilename: output.chunkFilename,
			chunkFormat: output.chunkFormat,
			chunkLoading: output.chunkLoading,
			chunkLoadingGlobal: output.chunkLoadingGlobal,
			chunkLoadTimeout: output.chunkLoadTimeout,
			cssFilename: output.cssFilename,
			cssChunkFilename: output.cssChunkFilename,
			clean: output.clean,
			allowOutside: Array.isArray(output.allowOutside)
				? [...output.allowOutside]
				: output.allowOutside,
			compareBeforeEmit: output.compareBeforeEmit,
			copy: optionalNestedConfig(output.copy, (copy) => ({
				patterns: typeof copy === "string" ? [copy] : [...copy]
			})),
			crossOriginLoading: output.crossOriginLoading,
			devtoolFallbackModuleFilenameTemplate:
				output.devtoolFallbackModuleFilenameTemplate,
			devtoolModuleFilenameTemplate: output.devtoolModuleFilenameTemplate,
			devtoolNamespace: output.devtoolNamespace,
			environment: cloneObject(output.environment),
			enabledChunkLoadingTypes: output.enabledChunkLoadingTypes
				? [...output.enabledChunkLoadingTypes]
				: ["..."],
			enabledLibraryTypes: output.enabledLibraryTypes
				? [...output.enabledLibraryTypes]
				: ["..."],
			enabledWasmLoadingTypes: output.enabledWasmLoadingTypes
				? [...output.enabledWasmLoadingTypes]
				: ["..."],
			filename: output.filename,
			globalObject: output.globalObject,
			hashDigest: output.hashDigest,
			hashDigestLength: output.hashDigestLength,
			hashFunction: output.hashFunction,
			hashSalt: output.hashSalt,
			hotUpdateChunkFilename: output.hotUpdateChunkFilename,
			hotUpdateGlobal: output.hotUpdateGlobal,
			hotUpdateMainFilename: output.hotUpdateMainFilename,
			html: output.html,
			htmlChunkFilename: output.htmlChunkFilename,
			htmlFilename: output.htmlFilename,
			ignoreBrowserWarnings: output.ignoreBrowserWarnings,
			iife: output.iife,
			importFunctionName: output.importFunctionName,
			importMetaName: output.importMetaName,
			scriptType: output.scriptType,
			// TODO in the next major release: remove `libraryTarget`/`auxiliaryComment`/`amdContainer`/etc in favor of the `library` option
			library: libraryBase && {
				type:
					output.libraryTarget !== undefined
						? output.libraryTarget
						: libraryBase.type,
				auxiliaryComment:
					output.auxiliaryComment !== undefined
						? output.auxiliaryComment
						: libraryBase.auxiliaryComment,
				amdContainer:
					output.amdContainer !== undefined
						? output.amdContainer
						: libraryBase.amdContainer,
				export:
					output.libraryExport !== undefined
						? output.libraryExport
						: libraryBase.export,
				entryExports: libraryBase.entryExports,
				name: libraryBase.name,
				umdAmdContainer: libraryBase.umdAmdContainer,
				umdNamedDefine:
					output.umdNamedDefine !== undefined
						? output.umdNamedDefine
						: libraryBase.umdNamedDefine
			},
			module: output.module,
			path: optionalFileUrlToPath(output.path),
			pathinfo: output.pathinfo,
			publicPath: output.publicPath,
			resourceHints: normalizeResourceHints(output.resourceHints),
			sourceMapFilename: output.sourceMapFilename,
			sourcePrefix: output.sourcePrefix,
			strictModuleErrorHandling: output.strictModuleErrorHandling,
			strictModuleExceptionHandling: output.strictModuleExceptionHandling,
			strictModuleResolution: output.strictModuleResolution,
			trustedTypes: optionalNestedConfig(
				output.trustedTypes,
				(trustedTypes) => {
					if (trustedTypes === true) return {};
					if (typeof trustedTypes === "string") {
						return { policyName: trustedTypes };
					}
					return { ...trustedTypes };
				}
			),
			uniqueName: output.uniqueName,
			wasmLoading: output.wasmLoading,
			wasmStreamingFallback: output.wasmStreamingFallback,
			webassemblyModuleFilename: output.webassemblyModuleFilename,
			workerPublicPath: output.workerPublicPath,
			workerChunkFilename: output.workerChunkFilename,
			workerChunkLoading: output.workerChunkLoading,
			workerWasmLoading: output.workerWasmLoading
		};
		return result;
	}),
	parallelism: config.parallelism,
	validate: config.validate,
	performance: optionalNestedConfig(config.performance, (performance) => {
		if (performance === false) return false;
		return {
			...performance
		};
	}),
	plugins: /** @type {PluginsNormalized} */ (
		nestedArray(config.plugins, (p) => p.filter(Boolean))
	),
	profile: config.profile,
	recordsInputPath: optionalFileUrlToPath(
		config.recordsInputPath !== undefined
			? config.recordsInputPath
			: config.recordsPath
	),
	recordsOutputPath: optionalFileUrlToPath(
		config.recordsOutputPath !== undefined
			? config.recordsOutputPath
			: config.recordsPath
	),
	resolve: nestedConfig(config.resolve, (resolve) => ({
		...resolve,
		byDependency: keyedNestedConfig(resolve.byDependency, cloneObject)
	})),
	resolveLoader: cloneObject(config.resolveLoader),
	snapshot: nestedConfig(config.snapshot, (snapshot) => ({
		resolveBuildDependencies: optionalNestedConfig(
			snapshot.resolveBuildDependencies,
			(resolveBuildDependencies) => ({
				timestamp: resolveBuildDependencies.timestamp,
				hash: resolveBuildDependencies.hash
			})
		),
		buildDependencies: optionalNestedConfig(
			snapshot.buildDependencies,
			(buildDependencies) => ({
				timestamp: buildDependencies.timestamp,
				hash: buildDependencies.hash
			})
		),
		resolve: optionalNestedConfig(snapshot.resolve, (resolve) => ({
			timestamp: resolve.timestamp,
			hash: resolve.hash
		})),
		module: optionalNestedConfig(snapshot.module, (module) => ({
			timestamp: module.timestamp,
			hash: module.hash
		})),
		contextModule: optionalNestedConfig(
			snapshot.contextModule,
			(contextModule) => ({
				timestamp: contextModule.timestamp,
				hash: contextModule.hash
			})
		),
		immutablePaths: optionalNestedArray(
			snapshot.immutablePaths,
			fileUrlsToPaths
		),
		managedPaths: optionalNestedArray(snapshot.managedPaths, fileUrlsToPaths),
		unmanagedPaths: optionalNestedArray(
			snapshot.unmanagedPaths,
			fileUrlsToPaths
		)
	})),
	stats: nestedConfig(config.stats, (stats) => {
		if (stats === false) {
			return {
				preset: "none"
			};
		}
		if (stats === true) {
			return {
				preset: "normal"
			};
		}
		if (typeof stats === "string") {
			return {
				preset: stats
			};
		}
		return {
			...stats
		};
	}),
	target: config.target,
	watch: config.watch,
	watchOptions: cloneObject(config.watchOptions)
});

/**
 * Gets normalized entry static.
 * @param {EntryStatic} entry static entry options
 * @returns {EntryStaticNormalized} normalized static entry options
 */
const getNormalizedEntryStatic = (entry) => {
	if (typeof entry === "string") {
		return {
			main: {
				import: [entry]
			}
		};
	}
	if (Array.isArray(entry)) {
		return {
			main: {
				import: entry
			}
		};
	}
	/** @type {EntryStaticNormalized} */
	const result = {};
	for (const key of Object.keys(entry)) {
		const value = entry[key];
		if (typeof value === "string") {
			result[key] = {
				import: [value]
			};
		} else if (Array.isArray(value)) {
			result[key] = {
				import: value
			};
		} else {
			result[key] = {
				import:
					/** @type {EntryDescriptionNormalized["import"]} */
					(
						value.import &&
							(Array.isArray(value.import) ? value.import : [value.import])
					),
				filename: value.filename,
				html: value.html,
				layer: value.layer,
				runtime: value.runtime,
				baseUri: value.baseUri,
				publicPath: value.publicPath,
				chunkLoading: value.chunkLoading,
				asyncChunks: value.asyncChunks,
				wasmLoading: value.wasmLoading,
				worker: value.worker,
				dependOn:
					/** @type {EntryDescriptionNormalized["dependOn"]} */
					(
						value.dependOn &&
							(Array.isArray(value.dependOn)
								? value.dependOn
								: [value.dependOn])
					),
				library: value.library
			};
		}
	}
	return result;
};

/**
 * Gets the per-asset-type minimize options. `minimize` itself stays a boolean,
 * and its object form is a shorthand an explicit `minimizeOptions` overrides.
 * @param {Optimization["minimize"]} minimize minimize option
 * @param {Optimization["minimizeOptions"]} minimizeOptions minimizeOptions option
 * @returns {OptimizationNormalized["minimizeOptions"]} normalized minimize options
 */
const getNormalizedOptimizationMinimizeOptions = (
	minimize,
	minimizeOptions
) => {
	if (minimizeOptions !== undefined) return cloneObject(minimizeOptions);
	if (typeof minimize !== "object") return;
	return cloneObject(minimize);
};

/**
 * Gets normalized optimization runtime chunk.
 * @param {OptimizationRuntimeChunk=} runtimeChunk runtimeChunk option
 * @returns {OptimizationRuntimeChunkNormalized=} normalized runtimeChunk option
 */
const getNormalizedOptimizationRuntimeChunk = (runtimeChunk) => {
	if (runtimeChunk === undefined) return;
	if (runtimeChunk === false) return false;
	if (runtimeChunk === "single") {
		return {
			name: () => "runtime"
		};
	}
	if (runtimeChunk === true || runtimeChunk === "multiple") {
		return {
			name: (entrypoint) => `runtime~${entrypoint.name}`
		};
	}
	const { name } = runtimeChunk;
	return {
		name:
			typeof name === "function"
				? /** @type {Exclude<OptimizationRuntimeChunkNormalized, false>["name"]} */
					(name)
				: () => /** @type {string} */ (name)
	};
};

/**
 * Apply webpack options interception.
 * @param {WebpackOptionsNormalized} options options to be intercepted
 * @returns {{ options: WebpackOptionsNormalized, interception?: WebpackOptionsInterception }} options and interception
 */
const applyWebpackOptionsInterception = (options) => {
	// Return origin options when backCompat is disabled
	if (options.experiments.futureDefaults) {
		return {
			options
		};
	}

	// TODO in the next major release: remove compatibility logic and move `devtools` fully into `devtool` with multi-type support
	let _devtool = options.devtool;
	/** @type {WebpackOptionsNormalized["devtool"]} */
	let cached;

	const devtoolBackCompat = () => {
		if (Array.isArray(_devtool)) {
			if (cached) return cached;
			// Prefer `all`, then `javascript`, then `css`
			const match = ["all", "javascript", "css"]
				.map((type) =>
					/** @type {Exclude<WebpackOptionsNormalized["devtool"], RawDevTool | undefined>} */ (
						_devtool
					).find((item) => item.type === type)
				)
				.find(Boolean);

			// If `devtool: []` is specified, return `false` here
			return (cached = match ? match.use : false);
		}
		return _devtool;
	};

	/** @typedef {WebpackOptionsNormalized[keyof WebpackOptionsNormalized]} OptionValue */
	/** @type {ProxyHandler<WebpackOptionsNormalized>} */
	const handler = Object.create(null);
	/**
	 * @param {WebpackOptionsNormalized} target options
	 * @param {string | symbol} prop property
	 * @param {WebpackOptionsNormalized} receiver proxy or an object inheriting from it
	 * @returns {OptionValue} the property value
	 */
	handler.get = (target, prop, receiver) => {
		if (prop === "devtool") {
			return devtoolBackCompat();
		}
		return Reflect.get(target, prop, receiver);
	};
	/**
	 * @param {WebpackOptionsNormalized} target options
	 * @param {string | symbol} prop property
	 * @param {OptionValue} value value assigned to the property
	 * @param {WebpackOptionsNormalized} receiver proxy or an object inheriting from it
	 * @returns {boolean} true when the assignment succeeded
	 */
	handler.set = (target, prop, value, receiver) => {
		if (prop === "devtool") {
			_devtool = /** @type {WebpackOptionsNormalized["devtool"]} */ (value);
			cached = undefined;
			return true;
		}
		return Reflect.set(target, prop, value, receiver);
	};
	handler.deleteProperty = (target, prop) => {
		if (prop === "devtool") {
			_devtool = undefined;
			cached = undefined;
			return true;
		}
		return Reflect.deleteProperty(target, prop);
	};
	handler.defineProperty = (target, prop, descriptor) => {
		if (prop === "devtool") {
			_devtool = descriptor.value;
			cached = undefined;
			return true;
		}
		return Reflect.defineProperty(target, prop, descriptor);
	};
	handler.getOwnPropertyDescriptor = (target, prop) => {
		if (prop === "devtool") {
			return {
				configurable: true,
				enumerable: true,
				value: devtoolBackCompat(),
				writable: true
			};
		}
		return Reflect.getOwnPropertyDescriptor(target, prop);
	};

	return {
		options: new Proxy(options, handler),
		interception: {
			get devtool() {
				return _devtool;
			}
		}
	};
};

/**
 * The options each compiler was created from, as given.
 * @type {WeakMap<Compiler, WebpackOptions>}
 */
const rawOptionsByCompiler = new WeakMap();

/**
 * Records the options a compiler was created from.
 * @param {Compiler} compiler the compiler
 * @param {WebpackOptions} options the options as given
 * @returns {void}
 */
const setRawWebpackOptions = (compiler, options) => {
	rawOptionsByCompiler.set(compiler, options);
};

/**
 * The options a compiler was created from, for a build webpack makes alongside it.
 * @param {Compiler} compiler the compiler
 * @returns {WebpackOptions | undefined} the options as given, or undefined when unknown
 */
const getRawWebpackOptions = (compiler) => rawOptionsByCompiler.get(compiler);

module.exports.applyWebpackOptionsInterception =
	applyWebpackOptionsInterception;
module.exports.getNormalizedWebpackOptions = getNormalizedWebpackOptions;
module.exports.getRawWebpackOptions = getRawWebpackOptions;
module.exports.setRawWebpackOptions = setRawWebpackOptions;
