/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const AssetModulesPlugin = require("../asset/AssetModulesPlugin");

const InferAsyncModulesPlugin = require("../async-modules/InferAsyncModulesPlugin");

const ResolverCachePlugin = require("../cache/ResolverCachePlugin");

const CommonJsPlugin = require("../dependencies/commonjs/CommonJsPlugin");
const RequireEnsurePlugin = require("../dependencies/commonjs/RequireEnsurePlugin");
const RequireIncludePlugin = require("../dependencies/commonjs/RequireIncludePlugin");
const ImportMetaContextPlugin = require("../dependencies/context/ImportMetaContextPlugin");
const RequireContextPlugin = require("../dependencies/context/RequireContextPlugin");
const ESMModulesPlugin = require("../dependencies/esm/ESMModulesPlugin");
const ImportPlugin = require("../dependencies/import/ImportPlugin");
const ImportMetaPlugin = require("../dependencies/import-meta/ImportMetaPlugin");

const SystemPlugin = require("../dependencies/system/SystemPlugin");
const URLPlugin = require("../dependencies/url/URLPlugin");

const WorkerAndWorkletPlugin = require("../dependencies/worker/WorkerAndWorkletPlugin");
const WarnCaseSensitiveModulesPlugin = require("../diagnostics/WarnCaseSensitiveModulesPlugin");
const EntryOptionPlugin = require("../entry/EntryOptionPlugin");
const RecordIdsPlugin = require("../ids/RecordIdsPlugin");
const APIPlugin = require("../javascript/APIPlugin");
const CompatibilityPlugin = require("../javascript/CompatibilityPlugin");
const ConstPlugin = require("../javascript/ConstPlugin");
const ExportsInfoApiPlugin = require("../javascript/ExportsInfoApiPlugin");
const JavascriptMetaInfoPlugin = require("../javascript/JavascriptMetaInfoPlugin");

const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const UseStrictPlugin = require("../javascript/UseStrictPlugin");
const WebpackIsIncludedPlugin = require("../javascript/WebpackIsIncludedPlugin");

const JsonModulesPlugin = require("../json/JsonModulesPlugin");
const LoaderPlugin = require("../loaders/LoaderPlugin");
const NodeStuffPlugin = require("../node/NodeStuffPlugin");
const FlagDependencyExportsPlugin = require("../optimize/FlagDependencyExportsPlugin");

const ChunkPrefetchPreloadPlugin = require("../prefetch/ChunkPrefetchPreloadPlugin");
const ResourceHintPlugin = require("../prefetch/ResourceHintPlugin");
const RuntimePlugin = require("../runtime/RuntimePlugin");

const DataUriPlugin = require("../schemes/DataUriPlugin");
const FileUriPlugin = require("../schemes/FileUriPlugin");

const DefaultStatsFactoryPlugin = require("../stats/DefaultStatsFactoryPlugin");
const DefaultStatsPresetPlugin = require("../stats/DefaultStatsPresetPlugin");
const DefaultStatsPrinterPlugin = require("../stats/DefaultStatsPrinterPlugin");
const TemplatedPathPlugin = require("../template/TemplatedPathPlugin");

const { cleverMerge } = require("../util/cleverMerge");
const { isCrossChunkImportsEnabled } = require("../util/concatenate");
const { NODE_MODULES_REGEXP } = require("../util/identifier");
const memoize = require("../util/memoize");
const OptionsApply = require("./OptionsApply");

const getElectronTargetPlugin = memoize(() =>
	require("../electron/ElectronTargetPlugin")
);
const getExternalsPlugin = memoize(() =>
	require("../externals/ExternalsPlugin")
);
const getMemoryCachePlugin = memoize(() =>
	require("../cache/MemoryCachePlugin")
);
const getMemoryWithGcCachePlugin = memoize(() =>
	require("../cache/MemoryWithGcCachePlugin")
);
const getOccurrenceChunkIdsPlugin = memoize(() =>
	require("../ids/OccurrenceChunkIdsPlugin")
);

/** @import { WebpackPluginFunction } from "../webpack.js" */
/** @import { NormalizedBuildDependencyItem } from "../cache/AddBuildDependenciesPlugin.js" */
/**
 * @import {
 * 	WebpackOptionsNormalizedWithDefaults as WebpackOptions
 * } from "./defaults.js"
 */
/** @import { WebpackOptionsInterception } from "./normalization.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { InputFileSystem, IntermediateFileSystem } from "../fs/fs.js" */
/** @import { ResolveOptionsWithDependencyType } from "../resolve/ResolverFactory.js" */

const CLASS_NAME = "WebpackOptionsApply";

/**
 * Returns whether an externals config contains a function that may read the issuer.
 * @param {import("../../declarations/WebpackOptions").Externals | undefined} externals externals config
 * @returns {boolean} true when a function external is present
 */
const externalsContainFunction = (externals) => {
	if (typeof externals === "function") return true;
	if (Array.isArray(externals)) {
		for (const item of externals) {
			if (externalsContainFunction(item)) return true;
		}
	}
	return false;
};

class WebpackOptionsApply extends OptionsApply {
	constructor() {
		super();
	}

	/**
	 * Returns options object.
	 * @param {WebpackOptions} options options object
	 * @param {Compiler} compiler compiler object
	 * @param {WebpackOptionsInterception=} interception intercepted options
	 * @returns {WebpackOptions} options object
	 */
	process(options, compiler, interception) {
		compiler.outputPath = options.output.path;
		compiler.recordsInputPath = options.recordsInputPath || null;
		compiler.recordsOutputPath = options.recordsOutputPath || null;
		compiler.name = options.name;

		if (options.externals) {
			const ExternalsPlugin = getExternalsPlugin();

			new ExternalsPlugin(
				options.externalsType,
				options.externals,
				externalsContainFunction(options.externals)
			).apply(compiler);
		}

		if (options.externalsPresets.node) {
			const NodeTargetPlugin = require("../node/NodeTargetPlugin");

			// Some older versions of Node.js don't support all built-in modules via import, only via `require`,
			// but it seems like there shouldn't be a warning here since these versions are rarely used in real applications
			new NodeTargetPlugin(
				options.output.module ? "module-import" : "node-commonjs"
			).apply(compiler);

			// Handle external CSS `@import` and `url()`
			if (options.experiments.css) {
				const ExternalsPlugin = getExternalsPlugin();

				new ExternalsPlugin(
					"module",
					({ request, dependencyType, contextInfo }, callback) => {
						if (
							/\.css(?:\?|$)/.test(contextInfo.issuer) &&
							/^(?:\/\/|https?:\/\/|#)/.test(request)
						) {
							if (dependencyType === "url") {
								return callback(null, `asset ${request}`);
							} else if (
								(dependencyType === "css-import" ||
									dependencyType === "css-import-local-module" ||
									dependencyType === "css-import-global-module") &&
								options.experiments.css
							) {
								return callback(null, `css-import ${request}`);
							}
						}

						callback();
					}
				).apply(compiler);
			}
		}
		if (options.externalsPresets.nodeModules) {
			const ExternalsPlugin = getExternalsPlugin();

			const type = options.output.module ? "module-import" : "node-commonjs";
			const preset = options.externalsPresets.nodeModules;
			const allowlist = preset === true ? undefined : preset.allowlist;
			/**
			 * @param {string} request the request
			 * @returns {boolean} true when the request should stay bundled
			 */
			const isAllowed = (request) =>
				allowlist !== undefined &&
				allowlist.some((entry) =>
					entry instanceof RegExp
						? entry.test(request)
						: typeof entry === "function"
							? entry(request)
							: entry === request
				);
			// Relative/absolute requests are never installed packages, and `#` subpath
			// imports only resolve against the importing package's own `imports` field.
			const NEVER_EXTERNAL = /^(?:\.\.?(?:\/|$)|\/|[A-Za-z]:[\\/]|#)/;
			// Only JS-loadable resolutions are externalized; a package's CSS/asset
			// imported from JS must stay bundled so webpack can process it.
			const RUNTIME_LOADABLE = /\.(?:m|c)?js$|\.json$|\.node$/i;
			/**
			 * @param {string} request a request or a path below a `node_modules` directory
			 * @returns {string} the package name it belongs to
			 */
			const getPackageName = (request) => {
				const parts = request.split("/");
				return request.startsWith("@") ? `${parts[0]}/${parts[1]}` : parts[0];
			};
			// `url()`/CSS `@import` references are handled by their own presets.
			const NON_JS_DEPENDENCY_TYPES = new Set([
				"url",
				"css-import",
				"css-import-local-module",
				"css-import-global-module"
			]);

			new ExternalsPlugin(
				// Keep `require()` semantics for CommonJS deps even with module output.
				(dependency) =>
					dependency.category === "commonjs" ? "node-commonjs" : type,
				({ request, context, dependencyType, getResolve }, callback) => {
					if (
						NEVER_EXTERNAL.test(request) ||
						NON_JS_DEPENDENCY_TYPES.has(dependencyType) ||
						isAllowed(request)
					) {
						return callback();
					}

					/** @type {(context: string, request: string, callback: (err?: Error | null, result?: string | false) => void) => void} */
					const resolve = getResolve();

					// Externalize the package only when it resolves to a runtime-loadable
					// file inside a node_modules directory.
					resolve(context, request, (err, result) => {
						if (
							err ||
							!result ||
							!NODE_MODULES_REGEXP.test(result) ||
							!RUNTIME_LOADABLE.test(result)
						) {
							return callback();
						}
						// The external keeps the original request, so requests that
						// `resolve.alias` sends to another package must stay bundled.
						const resolvedPath = result.split(NODE_MODULES_REGEXP).pop();
						const resolvedPackageName = getPackageName(
							/** @type {string} */ (resolvedPath).replace(/\\/g, "/")
						);
						callback(
							null,
							resolvedPackageName === getPackageName(request) ? true : undefined
						);
					});
				},
				false
			).apply(compiler);
		}
		if (options.externalsPresets.deno) {
			const DenoTargetPlugin = require("../deno/DenoTargetPlugin");

			new DenoTargetPlugin().apply(compiler);
		}
		if (options.externalsPresets.bun) {
			const BunTargetPlugin = require("../bun/BunTargetPlugin");

			new BunTargetPlugin().apply(compiler);
		}
		if (options.externalsPresets.webAsync || options.externalsPresets.web) {
			const type = options.externalsPresets.webAsync ? "import" : "module";

			const ExternalsPlugin = getExternalsPlugin();

			new ExternalsPlugin(
				type,
				({ request, dependencyType }, callback) => {
					if (/^(?:\/\/|https?:\/\/|#|std:|jsr:|npm:)/.test(request)) {
						if (dependencyType === "url") {
							return callback(null, `asset ${request}`);
						} else if (
							(dependencyType === "css-import" ||
								dependencyType === "css-import-local-module" ||
								dependencyType === "css-import-global-module") &&
							options.experiments.css
						) {
							return callback(null, `css-import ${request}`);
						} else if (/^(?:\/\/|https?:\/\/|std:|jsr:|npm:)/.test(request)) {
							return callback(null, `${type} ${request}`);
						}
					}

					callback();
				},
				false
			).apply(compiler);
		}
		if (options.externalsPresets.electron) {
			// Use ESM imports only when the targeted electron version supports them
			const type =
				options.output.module && options.output.environment.module
					? "module-import"
					: "node-commonjs";

			// Warn when ESM output is requested but the electron version lacks it (added in electron 28)
			if (options.output.module && !options.output.environment.module) {
				const WebpackError = require("../WebpackError");

				compiler.hooks.thisCompilation.tap(CLASS_NAME, (compilation) => {
					compilation.warnings.push(
						new WebpackError(
							"'output.module' is enabled, but the targeted electron version does not support ECMAScript modules (added in electron 28). Electron built-in modules are externalized as 'node-commonjs'."
						)
					);
				});
			}

			if (options.externalsPresets.electronMain) {
				const ElectronTargetPlugin = getElectronTargetPlugin();

				new ElectronTargetPlugin("main", type).apply(compiler);
			}
			if (options.externalsPresets.electronPreload) {
				const ElectronTargetPlugin = getElectronTargetPlugin();

				new ElectronTargetPlugin("preload", type).apply(compiler);
			}
			if (options.externalsPresets.electronRenderer) {
				const ElectronTargetPlugin = getElectronTargetPlugin();

				new ElectronTargetPlugin("renderer", type).apply(compiler);
			}
			if (
				!options.externalsPresets.electronMain &&
				!options.externalsPresets.electronPreload &&
				!options.externalsPresets.electronRenderer
			) {
				const ElectronTargetPlugin = getElectronTargetPlugin();

				new ElectronTargetPlugin(undefined, type).apply(compiler);
			}
		}
		if (options.externalsPresets.nwjs) {
			const ExternalsPlugin = getExternalsPlugin();

			new ExternalsPlugin("node-commonjs", "nw.gui").apply(compiler);
		}

		new ChunkPrefetchPreloadPlugin().apply(compiler);
		new ResourceHintPlugin(options.output.resourceHints).apply(compiler);

		if (typeof options.output.chunkFormat === "string") {
			switch (options.output.chunkFormat) {
				case "array-push": {
					const ArrayPushCallbackChunkFormatPlugin = require("../javascript/ArrayPushCallbackChunkFormatPlugin");

					new ArrayPushCallbackChunkFormatPlugin().apply(compiler);
					break;
				}
				case "commonjs": {
					const CommonJsChunkFormatPlugin = require("../javascript/CommonJsChunkFormatPlugin");

					new CommonJsChunkFormatPlugin().apply(compiler);
					break;
				}
				case "module": {
					const ModuleChunkFormatPlugin = require("../esm/ModuleChunkFormatPlugin");

					new ModuleChunkFormatPlugin().apply(compiler);
					break;
				}
				default:
					throw new Error(
						`Unsupported chunk format '${options.output.chunkFormat}'.`
					);
			}
		}

		const enabledChunkLoadingTypes = options.output.enabledChunkLoadingTypes;

		for (const type of enabledChunkLoadingTypes) {
			const EnableChunkLoadingPlugin = require("../javascript/EnableChunkLoadingPlugin");

			new EnableChunkLoadingPlugin(type).apply(compiler);
		}

		const enabledWasmLoadingTypes = options.output.enabledWasmLoadingTypes;

		for (const type of enabledWasmLoadingTypes) {
			const EnableWasmLoadingPlugin = require("../wasm/EnableWasmLoadingPlugin");

			new EnableWasmLoadingPlugin(type).apply(compiler);
		}

		const enabledLibraryTypes = options.output.enabledLibraryTypes;

		if (enabledLibraryTypes.length > 0) {
			let once = true;
			for (const type of enabledLibraryTypes) {
				const EnableLibraryPlugin = require("../library/EnableLibraryPlugin");

				new EnableLibraryPlugin(type, {
					// eslint-disable-next-line no-loop-func
					additionalApply: () => {
						if (!once) return;
						// We rely on `exportInfo` to generate the `export statement` in certain library bundles.
						// Therefore, we ignore the disabling of `optimization.providedExport` and continue to apply `FlagDependencyExportsPlugin`.
						if (
							["module", "commonjs-static", "modern-module"].includes(type) &&
							!options.optimization.providedExports
						) {
							once = false;
							new FlagDependencyExportsPlugin().apply(compiler);
						}
					}
				}).apply(compiler);
			}
		}

		if (options.output.pathinfo) {
			const ModuleInfoHeaderPlugin = require("../template/ModuleInfoHeaderPlugin");

			new ModuleInfoHeaderPlugin(options.output.pathinfo !== true).apply(
				compiler
			);
		}

		if (options.output.clean) {
			const CleanPlugin = require("../output/CleanPlugin");

			new CleanPlugin(
				options.output.clean === true ? {} : options.output.clean
			).apply(compiler);
		}

		if (options.output.copy) {
			const CopyPlugin = require("../output/CopyPlugin");

			new CopyPlugin(options.output.copy).apply(compiler);
		}

		if (options.dotenv) {
			const DotenvPlugin = require("../define/DotenvPlugin");

			new DotenvPlugin(
				typeof options.dotenv === "boolean" ? {} : options.dotenv
			).apply(compiler);
		}

		let devtool =
			interception === undefined ? options.devtool : interception.devtool;
		devtool = Array.isArray(devtool)
			? devtool
			: typeof devtool === "string"
				? [{ type: "all", use: devtool }]
				: [];

		for (const item of devtool) {
			const { type, use } = item;

			if (use) {
				if (use.includes("source-map")) {
					const hidden = use.includes("hidden");
					const inline = use.includes("inline");
					const evalWrapped = use.includes("eval");
					const cheap = use.includes("cheap");
					const moduleMaps = use.includes("module");
					const noSources = use.includes("nosources");
					const debugIds = use.includes("debugids");
					const scopes = use.includes("scopes");

					const Plugin = require(
						evalWrapped
							? "../devtool/EvalSourceMapDevToolPlugin"
							: "../devtool/SourceMapDevToolPlugin"
					);

					const assetExt =
						type === "javascript"
							? /\.((c|m)?js)($|\?)/i
							: type === "css"
								? /\.(css)($|\?)/i
								: /\.((c|m)?js|css)($|\?)/i;

					new Plugin({
						test: evalWrapped ? undefined : assetExt,
						filename: inline ? null : options.output.sourceMapFilename,
						moduleFilenameTemplate:
							options.output.devtoolModuleFilenameTemplate,
						fallbackModuleFilenameTemplate:
							options.output.devtoolFallbackModuleFilenameTemplate,
						append: hidden ? false : undefined,
						module: moduleMaps ? true : !cheap,
						columns: !cheap,
						noSources,
						namespace: options.output.devtoolNamespace,
						debugIds,
						scopes
					}).apply(compiler);
				} else if (use.includes("eval")) {
					const EvalDevToolModulePlugin = require("../devtool/EvalDevToolModulePlugin");

					new EvalDevToolModulePlugin({
						moduleFilenameTemplate:
							options.output.devtoolModuleFilenameTemplate,
						namespace: options.output.devtoolNamespace
					}).apply(compiler);
				}
			}
		}

		new JavascriptModulesPlugin().apply(compiler);

		new JsonModulesPlugin().apply(compiler);
		new AssetModulesPlugin({
			sideEffectFree: options.experiments.futureDefaults
		}).apply(compiler);

		if (options.output.module) {
			// Analyzable output is ESM output, so this is every build that can reserve a name.
			const RuntimeTemplate = require("../template/RuntimeTemplate");

			RuntimeTemplate.fillReservedNames(compiler);
		}

		if (options.experiments.syncWebAssembly) {
			const WebAssemblyModulesPlugin = require("../wasm-sync/WebAssemblyModulesPlugin");

			new WebAssemblyModulesPlugin({
				mangleImports: options.optimization.mangleWasmImports
			}).apply(compiler);
		}

		if (options.experiments.asyncWebAssembly) {
			const AsyncWebAssemblyModulesPlugin = require("../wasm/AsyncWebAssemblyModulesPlugin");

			new AsyncWebAssemblyModulesPlugin({
				mangleImports: options.optimization.mangleWasmImports
			}).apply(compiler);
		}

		if (options.experiments.css) {
			const CssModulesPlugin = require("../css/CssModulesPlugin");

			new CssModulesPlugin().apply(compiler);
		}

		if (options.experiments.html) {
			const HtmlModulesPlugin = require("../html/HtmlModulesPlugin");

			new HtmlModulesPlugin().apply(compiler);
		}

		if (options.experiments.threads) {
			const WorkerPlugin = require("../worker/WorkerPlugin");

			new WorkerPlugin().apply(compiler);

			const LoaderThreadsPlugin = require("../loaders/LoaderThreadsPlugin");

			new LoaderThreadsPlugin().apply(compiler);
		}

		if (options.experiments.lazyCompilation) {
			const LazyCompilationPlugin = require("../hmr/LazyCompilationPlugin");

			const lazyOptions =
				typeof options.experiments.lazyCompilation === "object"
					? options.experiments.lazyCompilation
					: {};
			const isUniversalTarget =
				options.output.module &&
				compiler.platform.node === null &&
				compiler.platform.web === null;

			if (isUniversalTarget) {
				const emitter = require.resolve("../../hot/emitter-event-target.js");

				const NormalModuleReplacementPlugin = require("../resolve/NormalModuleReplacementPlugin");

				// Override emitter that using `EventEmitter` to `EventTarget`
				// TODO in the next major release: migrate to `EventTarget` by default
				new NormalModuleReplacementPlugin(/emitter(\.js)?$/, (result) => {
					if (
						/webpack[/\\]hot|webpack-dev-server[/\\]client|webpack-hot-middleware[/\\]client/.test(
							result.context
						)
					) {
						result.request = emitter;
					}

					return result;
				}).apply(compiler);
			}

			const backend = require.resolve(
				isUniversalTarget
					? "../../hot/lazy-compilation-universal.js"
					: `../../hot/lazy-compilation-${
							options.externalsPresets.node ? "node" : "web"
						}.js`
			);

			const lazyBackend = lazyOptions.backend;
			new LazyCompilationPlugin({
				backend:
					typeof lazyBackend === "function"
						? { client: backend, backend: lazyBackend }
						: {
								...lazyBackend,
								client: (lazyBackend && lazyBackend.client) || backend
							},
				entries: !lazyOptions || lazyOptions.entries !== false,
				imports: !lazyOptions || lazyOptions.imports !== false,
				test: (lazyOptions && lazyOptions.test) || undefined
			}).apply(compiler);
		}

		if (options.experiments.buildHttp) {
			const HttpUriPlugin = require("../schemes/HttpUriPlugin");

			const httpOptions = options.experiments.buildHttp;
			new HttpUriPlugin(httpOptions).apply(compiler);
		}

		new EntryOptionPlugin().apply(compiler);
		compiler.hooks.entryOption.call(options.context, options.entry);

		new RuntimePlugin().apply(compiler);

		new InferAsyncModulesPlugin().apply(compiler);

		new DataUriPlugin().apply(compiler);
		new FileUriPlugin().apply(compiler);

		new CompatibilityPlugin().apply(compiler);
		new ESMModulesPlugin({
			deferImport: options.experiments.deferImport
		}).apply(compiler);
		if (options.amd !== false) {
			const AMDPlugin = require("../dependencies/amd/AMDPlugin");
			const RequireJsStuffPlugin = require("../dependencies/amd/RequireJsStuffPlugin");

			new AMDPlugin(options.amd || {}).apply(compiler);
			new RequireJsStuffPlugin().apply(compiler);
		}
		new CommonJsPlugin().apply(compiler);
		new LoaderPlugin().apply(compiler);
		new NodeStuffPlugin({
			global: options.node ? options.node.global : false,
			__dirname: options.node ? options.node.__dirname : false,
			__filename: options.node ? options.node.__filename : false
		}).apply(compiler);
		new APIPlugin().apply(compiler);
		new ExportsInfoApiPlugin().apply(compiler);
		new WebpackIsIncludedPlugin().apply(compiler);
		new ConstPlugin().apply(compiler);
		new UseStrictPlugin().apply(compiler);
		new RequireIncludePlugin().apply(compiler);
		new RequireEnsurePlugin().apply(compiler);
		new RequireContextPlugin().apply(compiler);
		new ImportPlugin().apply(compiler);
		new ImportMetaContextPlugin().apply(compiler);
		new SystemPlugin().apply(compiler);
		new ImportMetaPlugin(options.experiments.futureDefaults).apply(compiler);
		new URLPlugin().apply(compiler);
		new WorkerAndWorkletPlugin(
			options.output.workerChunkLoading,
			options.output.workerWasmLoading,
			options.output.module,
			options.output.workerPublicPath,
			options.experiments.futureDefaults
		).apply(compiler);

		new DefaultStatsFactoryPlugin().apply(compiler);
		new DefaultStatsPresetPlugin().apply(compiler);
		new DefaultStatsPrinterPlugin().apply(compiler);

		new JavascriptMetaInfoPlugin().apply(compiler);

		if (typeof options.mode !== "string") {
			const WarnNoModeSetPlugin = require("../diagnostics/WarnNoModeSetPlugin");

			new WarnNoModeSetPlugin().apply(compiler);
		}

		const { hashDigest, hashFunction } = options.output;
		// a digest whose alphabet holds "/" can split a hashed file name into directories
		if (hashDigest === "base64" && hashFunction !== "debug") {
			const WarnHashDigestInFilenamePlugin = require("../diagnostics/WarnHashDigestInFilenamePlugin");

			new WarnHashDigestInFilenamePlugin().apply(compiler);
		}
		if (typeof hashFunction === "string" && hashFunction !== "debug") {
			const { canEncode } = require("../util/hash/hash-digest");

			if (hashDigest === undefined || !canEncode(hashDigest)) {
				throw new Error(
					`Unsupported hash digest "${hashDigest}" in output.hashDigest (use hex, base64, base64url, or base26/32/36/49/52/58/62)`
				);
			}
		}

		const EnsureChunkConditionsPlugin = require("../optimize/EnsureChunkConditionsPlugin");

		new EnsureChunkConditionsPlugin().apply(compiler);
		if (options.optimization.removeAvailableModules) {
			const RemoveParentModulesPlugin = require("../optimize/RemoveParentModulesPlugin");

			new RemoveParentModulesPlugin().apply(compiler);
		}
		if (options.optimization.removeEmptyChunks) {
			const RemoveEmptyChunksPlugin = require("../optimize/RemoveEmptyChunksPlugin");

			new RemoveEmptyChunksPlugin().apply(compiler);
		}
		if (options.optimization.mergeDuplicateChunks) {
			const MergeDuplicateChunksPlugin = require("../optimize/MergeDuplicateChunksPlugin");

			new MergeDuplicateChunksPlugin().apply(compiler);
		}
		if (options.optimization.flagIncludedChunks) {
			const FlagIncludedChunksPlugin = require("../optimize/FlagIncludedChunksPlugin");

			new FlagIncludedChunksPlugin().apply(compiler);
		}
		if (options.optimization.sideEffects) {
			const SideEffectsFlagPlugin = require("../optimize/SideEffectsFlagPlugin");

			new SideEffectsFlagPlugin(
				options.optimization.sideEffects === true
			).apply(compiler);
		}
		if (options.optimization.providedExports) {
			new FlagDependencyExportsPlugin().apply(compiler);
		}
		if (options.optimization.usedExports) {
			const FlagDependencyUsagePlugin = require("../optimize/FlagDependencyUsagePlugin");

			new FlagDependencyUsagePlugin(
				options.optimization.usedExports === "global",
				// Keep an escaping module's exports mangleable when mangling is on.
				Boolean(options.optimization.mangleExports)
			).apply(compiler);
		}
		if (options.optimization.innerGraph) {
			const InnerGraphPlugin = require("../optimize/InnerGraphPlugin");

			new InnerGraphPlugin().apply(compiler);
		}

		const circularHints =
			options.performance && options.performance.circularDependencies
				? options.performance.hints
				: false;
		// ConstExportsPlugin Binding checks need CircularModulesPlugin when this is on.
		const inlineExports = options.optimization.inlineExports;

		if (options.mode === "production" || circularHints || inlineExports) {
			const CircularModulesPlugin = require("../optimize/CircularModulesPlugin");

			new CircularModulesPlugin({ hints: circularHints }).apply(compiler);
		}

		const ConstExportsPlugin = require("../optimize/ConstExportsPlugin");

		new ConstExportsPlugin({
			inlineExports
		}).apply(compiler);

		if (options.optimization.mangleExports) {
			const MangleExportsPlugin = require("../optimize/MangleExportsPlugin");

			new MangleExportsPlugin(
				options.optimization.mangleExports !== "size"
			).apply(compiler);
		}
		if (options.optimization.concatenateModules) {
			const ModuleConcatenationPlugin = require("../optimize/ModuleConcatenationPlugin");

			new ModuleConcatenationPlugin().apply(compiler);
		}
		if (isCrossChunkImportsEnabled(options.optimization.concatenateModules)) {
			const ChunkLinkingPlugin = require("../esm/ChunkLinkingPlugin");

			new ChunkLinkingPlugin().apply(compiler);
		}
		if (options.optimization.splitChunks) {
			const SplitChunksPlugin = require("../optimize/SplitChunksPlugin");

			new SplitChunksPlugin(options.optimization.splitChunks).apply(compiler);
		}
		if (options.optimization.runtimeChunk) {
			const RuntimeChunkPlugin = require("../optimize/RuntimeChunkPlugin");

			new RuntimeChunkPlugin(options.optimization.runtimeChunk).apply(compiler);
		}
		if (!options.optimization.emitOnErrors) {
			const NoEmitOnErrorsPlugin = require("../diagnostics/NoEmitOnErrorsPlugin");

			new NoEmitOnErrorsPlugin().apply(compiler);
		}
		// ESM output may bake a name into a chunk whose hashed name would then go stale;
		// the repair runs for those alone where it was not asked for outright.
		if (options.optimization.realContentHash || options.output.module) {
			const RealContentHashPlugin = require("../optimize/RealContentHashPlugin");

			new RealContentHashPlugin({
				hashFunction:
					/** @type {NonNullable<WebpackOptions["output"]["hashFunction"]>} */
					(options.output.hashFunction),
				hashDigest: options.output.hashDigest,
				onDemand: !options.optimization.realContentHash
			}).apply(compiler);
		}
		if (options.optimization.checkWasmTypes) {
			const WasmFinalizeExportsPlugin = require("../wasm-sync/WasmFinalizeExportsPlugin");

			new WasmFinalizeExportsPlugin().apply(compiler);
		}
		const moduleIds = options.optimization.moduleIds;
		if (moduleIds) {
			switch (moduleIds) {
				case "natural": {
					const NaturalModuleIdsPlugin = require("../ids/NaturalModuleIdsPlugin");

					new NaturalModuleIdsPlugin().apply(compiler);
					break;
				}
				case "named": {
					const NamedModuleIdsPlugin = require("../ids/NamedModuleIdsPlugin");

					new NamedModuleIdsPlugin().apply(compiler);
					break;
				}
				case "hashed": {
					const WarnDeprecatedOptionPlugin = require("../diagnostics/WarnDeprecatedOptionPlugin");
					const HashedModuleIdsPlugin = require("../ids/HashedModuleIdsPlugin");

					new WarnDeprecatedOptionPlugin(
						"optimization.moduleIds",
						"hashed",
						"deterministic"
					).apply(compiler);
					new HashedModuleIdsPlugin({
						hashFunction: options.output.hashFunction
					}).apply(compiler);
					break;
				}
				case "deterministic": {
					const DeterministicModuleIdsPlugin = require("../ids/DeterministicModuleIdsPlugin");

					new DeterministicModuleIdsPlugin().apply(compiler);
					break;
				}
				case "size": {
					const OccurrenceModuleIdsPlugin = require("../ids/OccurrenceModuleIdsPlugin");

					new OccurrenceModuleIdsPlugin({
						prioritiseInitial: true
					}).apply(compiler);
					break;
				}
				default:
					throw new Error(
						`webpack bug: moduleIds: ${moduleIds} is not implemented`
					);
			}
		}
		const chunkIds = options.optimization.chunkIds;
		if (chunkIds) {
			switch (chunkIds) {
				case "natural": {
					const NaturalChunkIdsPlugin = require("../ids/NaturalChunkIdsPlugin");

					new NaturalChunkIdsPlugin().apply(compiler);
					break;
				}
				case "named": {
					const NamedChunkIdsPlugin = require("../ids/NamedChunkIdsPlugin");

					new NamedChunkIdsPlugin().apply(compiler);
					break;
				}
				case "deterministic": {
					const DeterministicChunkIdsPlugin = require("../ids/DeterministicChunkIdsPlugin");

					new DeterministicChunkIdsPlugin().apply(compiler);
					break;
				}
				case "size": {
					const OccurrenceChunkIdsPlugin = getOccurrenceChunkIdsPlugin();

					new OccurrenceChunkIdsPlugin({
						prioritiseInitial: true
					}).apply(compiler);
					break;
				}
				case "total-size": {
					const OccurrenceChunkIdsPlugin = getOccurrenceChunkIdsPlugin();

					new OccurrenceChunkIdsPlugin({
						prioritiseInitial: false
					}).apply(compiler);
					break;
				}
				default:
					throw new Error(
						`webpack bug: chunkIds: ${chunkIds} is not implemented`
					);
			}
		}
		if (options.optimization.nodeEnv) {
			const DefinePlugin = require("../define/DefinePlugin");

			const defValue = JSON.stringify(options.optimization.nodeEnv);
			const development = options.mode === "development";
			// SSR = server-only build (node, not browser); a universal (node+browser) target is null here, so not SSR.
			const ssr =
				compiler.platform.node === true && compiler.platform.browser !== true;
			const { publicPath } = options.output;
			// Vite-compatible base URL; fall back to "/" for runtime ("auto") or empty publicPath.
			const baseUrl =
				typeof publicPath === "string" &&
				publicPath !== "auto" &&
				publicPath !== ""
					? publicPath
					: "/";

			// Marked internal: these keys are webpack's, so `performance.unusedConfig`
			// must not report them against the user.
			DefinePlugin.markInternal(
				new DefinePlugin({
					"process.env.NODE_ENV": defValue,
					"import.meta.env.NODE_ENV": defValue,
					"import.meta.env.MODE": defValue,
					"import.meta.env.DEV": JSON.stringify(development),
					"import.meta.env.PROD": JSON.stringify(!development),
					"import.meta.env.SSR": JSON.stringify(ssr),
					"import.meta.env.BASE_URL": JSON.stringify(baseUrl)
				})
			).apply(compiler);
		}
		if (options.optimization.minimize) {
			for (const minimizer of options.optimization.minimizer) {
				if (typeof minimizer === "function") {
					/** @type {WebpackPluginFunction} */
					(minimizer).call(compiler, compiler);
				} else if (minimizer !== "..." && minimizer) {
					minimizer.apply(compiler);
				}
			}
		}

		if (options.performance) {
			if (options.performance.hotspots) {
				const HotspotsPlugin = require("../performance/HotspotsPlugin");

				new HotspotsPlugin(options.performance).apply(compiler);
			}

			const SizeLimitsPlugin = require("../performance/SizeLimitsPlugin");

			new SizeLimitsPlugin(options.performance).apply(compiler);

			if (options.performance.duplicatePackages) {
				const DuplicatePackagesPlugin = require("../performance/DuplicatePackagesPlugin");

				new DuplicatePackagesPlugin(options.performance).apply(compiler);
			}

			if (options.performance.cacheEffectiveness) {
				const CacheEffectivenessPlugin = require("../performance/CacheEffectivenessPlugin");

				new CacheEffectivenessPlugin(options.performance).apply(compiler);
			}

			if (options.performance.duplicateModules) {
				const DuplicateModulesPlugin = require("../performance/DuplicateModulesPlugin");

				new DuplicateModulesPlugin(options.performance).apply(compiler);
			}

			if (options.performance.redundantDynamicImports) {
				const RedundantDynamicImportsPlugin = require("../performance/RedundantDynamicImportsPlugin");

				new RedundantDynamicImportsPlugin(options.performance).apply(compiler);
			}

			if (options.performance.largeModules) {
				const LargeModulesPlugin = require("../performance/LargeModulesPlugin");

				new LargeModulesPlugin(options.performance).apply(compiler);
			}

			if (options.performance.analyzableBailouts) {
				const AnalyzableBailoutsPlugin = require("../performance/AnalyzableBailoutsPlugin");

				new AnalyzableBailoutsPlugin(options.performance).apply(compiler);
			}

			if (options.performance.asyncChunkWaterfalls) {
				const AsyncChunkWaterfallsPlugin = require("../performance/AsyncChunkWaterfallsPlugin");

				new AsyncChunkWaterfallsPlugin(options.performance).apply(compiler);
			}

			if (options.performance.broadContexts) {
				const BroadContextsPlugin = require("../performance/BroadContextsPlugin");

				new BroadContextsPlugin(options.performance).apply(compiler);
			}

			if (options.performance.legacyJavascript) {
				const LegacyJavascriptPlugin = require("../performance/LegacyJavascriptPlugin");

				new LegacyJavascriptPlugin(options.performance).apply(compiler);
			}

			if (options.performance.mixedExports) {
				const MixedExportsPlugin = require("../performance/MixedExportsPlugin");

				new MixedExportsPlugin(options.performance).apply(compiler);
			}

			if (options.performance.pureAnnotations) {
				const PureAnnotationsPlugin = require("../performance/PureAnnotationsPlugin");

				new PureAnnotationsPlugin(options.performance).apply(compiler);
			}

			if (options.performance.evalUsage) {
				const EvalUsagePlugin = require("../performance/EvalUsagePlugin");

				new EvalUsagePlugin(options.performance).apply(compiler);
			}

			if (options.performance.tinyChunks) {
				const TinyChunksPlugin = require("../performance/TinyChunksPlugin");

				new TinyChunksPlugin(options.performance).apply(compiler);
			}

			if (options.performance.topLevelThis) {
				const TopLevelThisPlugin = require("../performance/TopLevelThisPlugin");

				new TopLevelThisPlugin(options.performance).apply(compiler);
			}

			if (options.performance.unsplitVendors) {
				const UnsplitVendorsPlugin = require("../performance/UnsplitVendorsPlugin");

				new UnsplitVendorsPlugin(options.performance).apply(compiler);
			}

			if (options.performance.splitChunksCapped) {
				const SplitChunksCappedPlugin = require("../performance/SplitChunksCappedPlugin");

				new SplitChunksCappedPlugin(options.performance).apply(compiler);
			}

			if (options.performance.dynamicExports) {
				const DynamicExportsPlugin = require("../performance/DynamicExportsPlugin");

				new DynamicExportsPlugin(options.performance).apply(compiler);
			}

			if (options.performance.inlinedAssets) {
				const InlinedAssetsPlugin = require("../performance/InlinedAssetsPlugin");

				new InlinedAssetsPlugin(options.performance).apply(compiler);
			}

			if (options.performance.missingSideEffects) {
				const MissingSideEffectsPlugin = require("../performance/MissingSideEffectsPlugin");

				new MissingSideEffectsPlugin(options.performance).apply(compiler);
			}

			if (options.performance.scopeHoistingBailouts) {
				const ScopeHoistingBailoutsPlugin = require("../performance/ScopeHoistingBailoutsPlugin");

				new ScopeHoistingBailoutsPlugin(options.performance).apply(compiler);
			}

			// One switch for source maps: a devtool that ships the map to everyone,
			// and a loader that loses it, are both about the map being worth its cost.
			if (options.performance.sourceMaps) {
				const EmbeddedSourceMapsPlugin = require("../performance/EmbeddedSourceMapsPlugin");
				const MissingSourceMapsPlugin = require("../performance/MissingSourceMapsPlugin");

				new EmbeddedSourceMapsPlugin(options.performance).apply(compiler);
				new MissingSourceMapsPlugin(options.performance).apply(compiler);
			}

			// One switch for configuration that did nothing: the four read different
			// parts of the config, but the finding and the fix are the same.
			if (options.performance.unusedConfig) {
				const UnusedAliasesPlugin = require("../performance/UnusedAliasesPlugin");
				const UnusedDefinesPlugin = require("../performance/UnusedDefinesPlugin");
				const UnusedExternalsPlugin = require("../performance/UnusedExternalsPlugin");
				const UnusedFederationPlugin = require("../performance/UnusedFederationPlugin");
				// Reports even where size hints are off: a dead rule is a configuration
				// mistake either way.
				const UnusedRuleWarningPlugin = require("../performance/UnusedRuleWarningPlugin");

				new UnusedAliasesPlugin(options.performance).apply(compiler);
				new UnusedDefinesPlugin(options.performance).apply(compiler);
				new UnusedExternalsPlugin(options.performance).apply(compiler);
				new UnusedFederationPlugin(options.performance).apply(compiler);
				new UnusedRuleWarningPlugin(options.performance).apply(compiler);
			}

			// One switch for a module nothing uses: the two differ only in what kept
			// it there, and each names the cause it knows about.
			if (options.performance.unusedModules) {
				const UnusedModulesPlugin = require("../performance/UnusedModulesPlugin");
				const UnusedReexportsPlugin = require("../performance/UnusedReexportsPlugin");

				new UnusedModulesPlugin(options.performance).apply(compiler);
				new UnusedReexportsPlugin(options.performance).apply(compiler);
			}

			// Deliberately not gated on `hints`, like `unusedConfig` above: a rule
			// that only matches on one OS is a configuration mistake, not a size.
			if (options.performance.osDependentRules) {
				const OsDependentRuleWarningPlugin = require("../performance/OsDependentRuleWarningPlugin");

				new OsDependentRuleWarningPlugin(options.performance).apply(compiler);
			}

			if (options.performance.unusedAssets) {
				const UnusedAssetsPlugin = require("../performance/UnusedAssetsPlugin");

				new UnusedAssetsPlugin(options.performance).apply(compiler);
			}

			// Deliberately not gated on `hints`: asking for both directives on one
			// import is a configuration mistake, not a size.
			if (options.performance.conflictingResourceHints) {
				const ConflictingResourceHintsPlugin = require("../performance/ConflictingResourceHintsPlugin");

				new ConflictingResourceHintsPlugin(options.performance).apply(compiler);
			}
		}

		new TemplatedPathPlugin().apply(compiler);

		new RecordIdsPlugin({
			portableIds: options.optimization.portableRecords
		}).apply(compiler);

		new WarnCaseSensitiveModulesPlugin().apply(compiler);

		const AddManagedPathsPlugin = require("../cache/AddManagedPathsPlugin");

		/**
		 * @param {NonNullable<WebpackOptions["snapshot"]["managedPaths"]>} paths snapshot paths
		 * @returns {NonNullable<WebpackOptions["snapshot"]["managedPaths"]>} paths with relative globs compiled
		 */
		const compileSnapshotPaths = (paths) => {
			const {
				compileRelativeGlobPaths,
				createPathGlobPrefixRegExp
			} = require("../util/globUtils");

			return compileRelativeGlobPaths(paths, (pattern) =>
				createPathGlobPrefixRegExp(pattern, options.context)
			);
		};
		const snapshotOptions = {
			...options.snapshot,
			managedPaths: compileSnapshotPaths(options.snapshot.managedPaths),
			immutablePaths: compileSnapshotPaths(options.snapshot.immutablePaths),
			unmanagedPaths: compileSnapshotPaths(options.snapshot.unmanagedPaths)
		};

		new AddManagedPathsPlugin(
			snapshotOptions.managedPaths,
			snapshotOptions.immutablePaths,
			snapshotOptions.unmanagedPaths
		).apply(compiler);

		if (options.cache && typeof options.cache === "object") {
			const cacheOptions = options.cache;
			switch (cacheOptions.type) {
				case "memory": {
					if (Number.isFinite(cacheOptions.maxGenerations)) {
						const MemoryWithGcCachePlugin = getMemoryWithGcCachePlugin();

						new MemoryWithGcCachePlugin({
							maxGenerations:
								/** @type {number} */
								(cacheOptions.maxGenerations)
						}).apply(compiler);
					} else {
						const MemoryCachePlugin = getMemoryCachePlugin();

						new MemoryCachePlugin().apply(compiler);
					}
					if (cacheOptions.cacheUnaffected) {
						if (!options.experiments.cacheUnaffected) {
							throw new Error(
								"'cache.cacheUnaffected: true' is only allowed when 'experiments.cacheUnaffected' is enabled"
							);
						}
						compiler.moduleMemCaches = new Map();
					}
					break;
				}
				case "filesystem": {
					const AddBuildDependenciesPlugin = require("../cache/AddBuildDependenciesPlugin");

					for (const key in cacheOptions.buildDependencies) {
						const list = cacheOptions.buildDependencies[key];
						new AddBuildDependenciesPlugin(
							/** @type {NormalizedBuildDependencyItem[]} */ (list)
						).apply(compiler);
					}
					if (!Number.isFinite(cacheOptions.maxMemoryGenerations)) {
						const MemoryCachePlugin = getMemoryCachePlugin();

						new MemoryCachePlugin().apply(compiler);
					} else if (cacheOptions.maxMemoryGenerations !== 0) {
						const MemoryWithGcCachePlugin = getMemoryWithGcCachePlugin();

						new MemoryWithGcCachePlugin({
							maxGenerations:
								/** @type {number} */
								(cacheOptions.maxMemoryGenerations)
						}).apply(compiler);
					}
					if (cacheOptions.memoryCacheUnaffected) {
						if (!options.experiments.cacheUnaffected) {
							throw new Error(
								"'cache.memoryCacheUnaffected: true' is only allowed when 'experiments.cacheUnaffected' is enabled"
							);
						}
						compiler.moduleMemCaches = new Map();
					}
					switch (cacheOptions.store) {
						case "pack": {
							const IdleFileCachePlugin = require("../cache/IdleFileCachePlugin");
							const PackFileCacheStrategy = require("../cache/PackFileCacheStrategy");

							new IdleFileCachePlugin(
								new PackFileCacheStrategy({
									compiler,
									fs:
										/** @type {IntermediateFileSystem} */
										(compiler.intermediateFileSystem),
									context: options.context,
									cacheLocation:
										/** @type {string} */
										(cacheOptions.cacheLocation),
									version: /** @type {string} */ (cacheOptions.version),
									logger: compiler.getInfrastructureLogger(
										"webpack.cache.PackFileCacheStrategy"
									),
									snapshot: snapshotOptions,
									maxAge: /** @type {number} */ (cacheOptions.maxAge),
									profile: cacheOptions.profile,
									allowCollectingMemory: cacheOptions.allowCollectingMemory,
									compression: cacheOptions.compression,
									readonly: cacheOptions.readonly
								}),
								/** @type {number} */
								(cacheOptions.idleTimeout),
								/** @type {number} */
								(cacheOptions.idleTimeoutForInitialStore),
								/** @type {number} */
								(cacheOptions.idleTimeoutAfterLargeChanges)
							).apply(compiler);
							break;
						}
						default:
							throw new Error("Unhandled value for cache.store");
					}
					break;
				}
				default:
					throw new Error(
						`Unknown cache type ${/** @type {{ type: string }} */ (cacheOptions).type}`
					);
			}
		}
		new ResolverCachePlugin().apply(compiler);
		if (options.cache && typeof options.cache === "object") {
			const LoaderOptionsCachePlugin = require("../cache/LoaderOptionsCachePlugin");

			new LoaderOptionsCachePlugin().apply(compiler);
		}

		if (options.ignoreWarnings && options.ignoreWarnings.length > 0) {
			const IgnoreWarningsPlugin = require("../diagnostics/IgnoreWarningsPlugin");

			new IgnoreWarningsPlugin(options.ignoreWarnings).apply(compiler);
		}

		compiler.hooks.afterPlugins.call(compiler);
		if (!compiler.inputFileSystem) {
			throw new Error("No input filesystem provided");
		}
		/**
		 * Supplies the compiler's input filesystem as the default for a resolver.
		 * A filesystem set in the configuration is kept, so that `resolve.fileSystem`
		 * reaches enhanced-resolve the way `resolve.resolver` already does.
		 * @param {ResolveOptionsWithDependencyType} resolveOptions merged resolve options
		 * @returns {ResolveOptionsWithDependencyType} the same options
		 */
		const withFileSystem = (resolveOptions) => {
			if (!resolveOptions.fileSystem) {
				resolveOptions.fileSystem =
					/** @type {InputFileSystem} */
					(compiler.inputFileSystem);
			}
			return resolveOptions;
		};

		compiler.resolverFactory.hooks.resolveOptions
			.for("normal")
			.tap(CLASS_NAME, (resolveOptions) =>
				withFileSystem(cleverMerge(options.resolve, resolveOptions))
			);
		compiler.resolverFactory.hooks.resolveOptions
			.for("context")
			.tap(CLASS_NAME, (resolveOptions) => {
				resolveOptions = withFileSystem(
					cleverMerge(options.resolve, resolveOptions)
				);
				resolveOptions.resolveToContext = true;
				return resolveOptions;
			});
		compiler.resolverFactory.hooks.resolveOptions
			.for("loader")
			.tap(CLASS_NAME, (resolveOptions) =>
				withFileSystem(cleverMerge(options.resolveLoader, resolveOptions))
			);
		compiler.hooks.afterResolvers.call(compiler);
		return options;
	}
}

module.exports = WebpackOptionsApply;
