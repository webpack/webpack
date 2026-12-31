/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { AsyncSeriesWaterfallHook } = require("tapable");
const { RawSource } = require("webpack-sources");
const CommonJsRequireDependency = require("../dependencies/commonjs/CommonJsRequireDependency");
const AsyncDependenciesBlock = require("../graph/AsyncDependenciesBlock");
const Dependency = require("../graph/Dependency");
const isDependencyKind = require("../graph/isDependencyKind");
const Module = require("../module/Module");
const ModuleFactory = require("../module/ModuleFactory");
const { JAVASCRIPT_TYPES } = require("../module/ModuleSourceTypeConstants");
const { JAVASCRIPT_TYPE } = require("../module/ModuleSourceTypeConstants");
const {
	WEBPACK_MODULE_TYPE_LAZY_COMPILATION_PROXY
} = require("../module/ModuleTypeConstants");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const Template = require("../template/Template");
const { resolveByProperty } = require("../util/cleverMerge");
const memoize = require("../util/memoize");
const { registerNotSerializable } = require("../util/serialization");
const testRegExp = require("../util/testRegExp");

const getMatchModuleGlobCondition = memoize(
	() => require("../util/globUtils").matchModuleGlobCondition
);

/**
 * @import {
 * 	WebpackOptionsNormalizedWithDefaults as WebpackOptions
 * } from "../config/defaults.js"
 */
/** @import Compilation from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { UpdateHashContext } from "../graph/Dependency.js" */
/**
 * @import {
 * 	BuildCallback,
 * 	BuildInfo,
 * 	ModuleState,
 * 	BuildMeta,
 * 	CodeGenerationContext,
 * 	CodeGenerationResult,
 * 	LibIdentOptions,
 * 	LibIdent,
 * 	NeedBuildCallback,
 * 	NeedBuildContext,
 * 	SourceTypes,
 * 	Sources,
 * 	RuntimeRequirements,
 * 	ModuleKinds
 * } from "../module/Module.js"
 */
/**
 * @import {
 * 	ModuleFactoryCallback,
 * 	ModuleFactoryCreateData
 * } from "../module/ModuleFactory.js"
 */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import { ResolverWithOptions } from "../resolve/ResolverFactory.js" */
/** @import ESMImportDependency from "../dependencies/esm/ESMImportDependency.js" */
/** @import { JavascriptModuleBuildMeta } from "../javascript/JavascriptModule.js" */
/** @import Hash from "../util/Hash.js" */
/** @import { InputFileSystem } from "../fs/fs.js" */

/** @typedef {{ client: string, data: string, active: boolean }} ModuleResult */

/**
 * Library wrappers of these types pass external modules as closure arguments
 * (e.g. `__WEBPACK_EXTERNAL_MODULE_react__`) baked into the entry chunk at
 * render time. When `lazyCompilation` activates a proxy for the first time,
 * any external dependency the lazily-built module pulls in lands in a hot
 * update chunk that lives outside the original wrapper closure, so the
 * factory body can't resolve its closure identifier and throws at runtime.
 * Reserving the externals up front (during the inactive build) folds them
 * into the initial wrapper, so the closure identifiers are already defined
 * when the activation update arrives.
 */
const CLOSURE_LIBRARY_TYPES = new Set([
	"umd",
	"umd2",
	"amd",
	"amd-require",
	"system"
]);

/**
 * `enabledLibraryTypes` covers both the global `output.library.type` and any
 * per-entry `entry.<name>.library.type`, so a UMD/AMD/System wrapper attached
 * to an individual entry is still detected.
 * @param {OutputNormalized} output normalized output option
 * @returns {boolean} true when at least one library wrapper passes externals as closure arguments
 */
const hasClosureLibrary = (output) => {
	const enabled = output.enabledLibraryTypes;
	for (const type of enabled || []) {
		if (CLOSURE_LIBRARY_TYPES.has(type)) return true;
	}
	if (output.library && output.library.type) {
		return CLOSURE_LIBRARY_TYPES.has(output.library.type);
	}
	return false;
};

/**
 * Collects request strings from statically-enumerable externals (string,
 * object, and arrays of those). Function and RegExp forms are skipped because
 * their effective request set isn't knowable until something asks for it.
 *
 * Layer resolution mirrors `ExternalModuleFactoryPlugin.resolveLayer`: the
 * effective map for the proxy's layer is computed via the same
 * `resolveByProperty(..., "byLayer", layer)` helper that the externals system
 * uses, so `byLayer.default` fallback and function-form `byLayer` entries are
 * honored the same way.
 *
 * Entries whose effective value is `false` are skipped - `false` explicitly
 * disables externalization for that request, and reserving it would force the
 * real module into the entry chunk.
 * @param {Externals | undefined} externals normalized externals option
 * @param {string | null} layer issuer layer for which to resolve `byLayer`
 * @returns {Set<string>} requests to reserve in the entry chunk
 */
const collectStaticExternalRequests = (externals, layer) => {
	/** @type {Set<string>} */
	const requests = new Set();
	if (!externals) return requests;
	/** @param {ExternalItem} item one item */
	const visit = (item) => {
		if (typeof item === "string") {
			requests.add(item);
			return;
		}
		if (!item || typeof item !== "object" || item instanceof RegExp) return;
		const resolved = resolveByProperty(item, "byLayer", layer);
		for (const [request, value] of Object.entries(resolved)) {
			// `false` explicitly opts the request out of externalization; reserving
			// it would pull the actual module into the entry chunk.
			if (value === false) continue;
			requests.add(request);
		}
	};
	if (Array.isArray(externals)) {
		for (const item of externals) visit(item);
	} else {
		visit(externals);
	}
	return requests;
};

/**
 * Defines the backend api type used by this module.
 * @typedef {object} BackendApi
 * @property {(callback: (err?: (Error | null)) => void) => void} dispose
 * @property {(module: Module) => ModuleResult} module
 */

const HMR_DEPENDENCY_TYPES = new Set([
	"import.meta.webpackHot.accept",
	"import.meta.webpackHot.decline",
	"module.hot.accept",
	"module.hot.decline"
]);

/**
 * Checks true, if the module should be selected.
 * @param {Options["test"]} test test option
 * @param {Module} module the module
 * @returns {boolean | null | string} true, if the module should be selected
 */
const checkTest = (test, module) => {
	if (test === undefined) return true;
	if (typeof test === "function") {
		return test(module);
	}
	if (typeof test === "string") {
		const name = module.nameForCondition();
		return name && name.startsWith(test);
	}
	if (test instanceof RegExp) {
		const name = module.nameForCondition();
		return name && testRegExp(test, name);
	}
	if (typeof test === "object") {
		return getMatchModuleGlobCondition()(test, module);
	}
	return false;
};

class LazyCompilationDependency extends Dependency {
	/**
	 * Creates an instance of LazyCompilationDependency.
	 * @param {LazyCompilationProxyModule} proxyModule proxy module
	 */
	constructor(proxyModule) {
		super();
		/** @type {LazyCompilationProxyModule} */
		this.proxyModule = proxyModule;
	}

	get category() {
		return "esm";
	}

	get type() {
		return "lazy import()";
	}

	/**
	 * Returns an identifier to merge equal requests.
	 * @returns {string | null} an identifier to merge equal requests
	 */
	getResourceIdentifier() {
		return this.proxyModule.originalModule.identifier();
	}
}

registerNotSerializable(LazyCompilationDependency);

/**
 * Defines the build info properties specific to lazy compilation proxy modules.
 * @typedef {object} KnownLazyCompilationProxyModuleBuildInfo
 * @property {boolean=} active whether the proxied module was active when built
 */

/** @typedef {BuildInfo & KnownLazyCompilationProxyModuleBuildInfo} LazyCompilationProxyModuleBuildInfo */

/** @typedef {ModuleState & { buildInfo: LazyCompilationProxyModuleBuildInfo }} LazyCompilationProxyModuleState */

/** @extends {Module<LazyCompilationProxyModuleState>} */
class LazyCompilationProxyModule extends Module {
	/**
	 * Creates an instance of LazyCompilationProxyModule.
	 * @param {string} context context
	 * @param {Module} originalModule an original module
	 * @param {string} request request
	 * @param {ModuleResult["client"]} client client
	 * @param {ModuleResult["data"]} data data
	 * @param {ModuleResult["active"]} active true when active, otherwise false
	 * @param {boolean} strict whether its importers are strict ES modules
	 */
	constructor(context, originalModule, request, client, data, active, strict) {
		super(
			WEBPACK_MODULE_TYPE_LAZY_COMPILATION_PROXY,
			context,
			originalModule.layer
		);
		/** @type {Module} */
		this.originalModule = originalModule;
		/** @type {string} */
		this.request = request;
		/** @type {string} */
		this.client = client;
		/** @type {string} */
		this.data = data;
		/** @type {boolean} */
		this.active = active;
		/** @type {boolean} */
		this.strict = strict;
	}

	/**
	 * Returns the unique identifier used to reference this module.
	 * @returns {string} a unique identifier of the module
	 */
	identifier() {
		const identifier = this.originalModule.identifier();
		// a loose proxy of a module whose identifier already ends like a marker
		// (a `strict` layer) gets one more, so it never equals a strict proxy's
		const suffix = this.strict
			? "|strict"
			: identifier.endsWith("|strict") || identifier.endsWith("|loose")
				? "|loose"
				: "";
		return `${WEBPACK_MODULE_TYPE_LAZY_COMPILATION_PROXY}|${identifier}${suffix}`;
	}

	/**
	 * Returns a human-readable identifier for this module.
	 * @param {RequestShortener} requestShortener the request shortener
	 * @returns {string} a user readable identifier of the module
	 */
	readableIdentifier(requestShortener) {
		return `${WEBPACK_MODULE_TYPE_LAZY_COMPILATION_PROXY} ${this.originalModule.readableIdentifier(
			requestShortener
		)}`;
	}

	/**
	 * Assuming this module is in the cache. Update the (cached) module with
	 * the fresh module from the factory. Usually updates internal references
	 * and properties.
	 * @param {Module} module fresh module
	 * @returns {void}
	 */
	updateCacheModule(module) {
		super.updateCacheModule(module);
		const m = /** @type {LazyCompilationProxyModule} */ (module);
		this.originalModule = m.originalModule;
		this.request = m.request;
		this.client = m.client;
		this.data = m.data;
		this.active = m.active;
		this.strict = m.strict;
	}

	/**
	 * Gets the library identifier.
	 * @param {LibIdentOptions} options options
	 * @returns {LibIdent | null} an identifier for library inclusion
	 */
	libIdent(options) {
		return `${this.originalModule.libIdent(
			options
		)}!${WEBPACK_MODULE_TYPE_LAZY_COMPILATION_PROXY}`;
	}

	/**
	 * Checks whether the module needs to be rebuilt for the current build state.
	 * @param {NeedBuildContext} context context info
	 * @param {NeedBuildCallback} callback callback function, returns true, if the module needs a rebuild
	 * @returns {void}
	 */
	needBuild(context, callback) {
		callback(
			null,
			!this.buildInfo ||
				/** @type {KnownLazyCompilationProxyModuleBuildInfo} */ (this.buildInfo)
					.active !== this.active
		);
	}

	/**
	 * Builds the module using the provided compilation context.
	 * @param {WebpackOptions} options webpack options
	 * @param {Compilation} compilation the compilation
	 * @param {ResolverWithOptions} resolver the resolver
	 * @param {InputFileSystem} fs the file system
	 * @param {BuildCallback} callback callback function
	 * @returns {void}
	 */
	build(options, compilation, resolver, fs, callback) {
		this.buildInfo = {
			active: this.active
		};
		/** @type {BuildMeta} */
		this.buildMeta = {};
		this.clearDependenciesAndBlocks();
		const dep = new CommonJsRequireDependency(this.client);
		this.addDependency(dep);
		if (this.active) {
			const dep = new LazyCompilationDependency(this);
			const block = new AsyncDependenciesBlock({});
			block.addDependency(dep);
			this.addBlock(block);
		} else if (hasClosureLibrary(compilation.options.output)) {
			// Reserve the statically declared externals on the inactive proxy, so the
			// entry chunk's library wrapper already exposes their closure identifiers
			// and they resolve rather than throw once the proxy activates.
			const requests = collectStaticExternalRequests(
				options.externals,
				this.layer
			);
			for (const request of requests) {
				this.addDependency(new CommonJsRequireDependency(request));
			}
		}
		callback();
	}

	/**
	 * Returns the source types this module can generate.
	 * @returns {SourceTypes} types available (do not mutate)
	 */
	getSourceTypes() {
		return JAVASCRIPT_TYPES;
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {string=} type the source type for which the size should be estimated
	 * @returns {number} the estimated size of the module (must be non-zero)
	 */
	size(type) {
		return 200;
	}

	/**
	 * Generates code and runtime requirements for this module.
	 * @param {CodeGenerationContext} context context for code generation
	 * @returns {CodeGenerationResult} result
	 */
	codeGeneration({ runtimeTemplate, chunkGraph, moduleGraph }) {
		/** @type {Sources} */
		const sources = new Map();
		/** @type {RuntimeRequirements} */
		const runtimeRequirements = new Set();
		runtimeRequirements.add(RuntimeGlobals.module);
		const clientDep = /** @type {CommonJsRequireDependency} */ (
			this.dependencies[0]
		);
		const clientModule = moduleGraph.getModule(clientDep);
		const block = this.blocks[0];
		const cst = runtimeTemplate.renderConst();
		const lt = runtimeTemplate.renderLet();
		const client = Template.asString([
			`${cst} client = ${runtimeTemplate.moduleExports({
				module: clientModule,
				chunkGraph,
				request: clientDep.userRequest,
				runtimeRequirements
			})}`,
			`${cst} data = ${JSON.stringify(this.data)};`
		]);
		const keepActive = Template.asString([
			`${cst} dispose = client.keepAlive({ data: data, active: ${JSON.stringify(
				Boolean(block)
			)}, module: module, onError: onError });`
		]);
		/** @type {string} */
		let source;
		if (block) {
			const dep = block.dependencies[0];
			const module = /** @type {Module} */ (moduleGraph.getModule(dep));
			const namespacePromise = runtimeTemplate.moduleNamespacePromise({
				chunkGraph,
				block,
				module,
				request: this.request,
				dependency: dep,
				strict: this.strict,
				message: "import()",
				runtimeRequirements,
				originModule: this
			});
			source = Template.asString([
				client,
				`${cst} load = ${runtimeTemplate.returningFunction(namespacePromise)};`,
				`${lt} pending = load().then(${runtimeTemplate.basicFunction(
					"namespace",
					["pending = undefined;", "return namespace;"]
				)}, ${runtimeTemplate.basicFunction("error", [
					"pending = undefined;",
					"throw error;"
				])});`,
				`module.exports = { then: ${runtimeTemplate.returningFunction(
					"(pending || load()).then(onFulfilled, onRejected)",
					"onFulfilled, onRejected"
				)} };`,
				"if (module.hot) {",
				Template.indent([
					"module.hot.accept();",
					`module.hot.accept(${JSON.stringify(
						chunkGraph.getModuleId(module)
					)}, function() { module.hot.invalidate(); });`,
					"module.hot.dispose(function(data) { delete data.resolveSelf; dispose(data); });",
					`if (${runtimeTemplate.optionalChaining(
						"module.hot.data",
						"resolveSelf"
					)}) module.hot.data.resolveSelf(module.exports);`
				]),
				"}",
				"function onError() { /* ignore */ }",
				keepActive
			]);
		} else {
			source = Template.asString([
				client,
				`${lt} resolveSelf, onError;`,
				"module.exports = new Promise(function(resolve, reject) { resolveSelf = resolve; onError = reject; });",
				"if (module.hot) {",
				Template.indent([
					"module.hot.accept();",
					`if (${runtimeTemplate.optionalChaining(
						"module.hot.data",
						"resolveSelf"
					)}) module.hot.data.resolveSelf(module.exports);`,
					"module.hot.dispose(function(data) { data.resolveSelf = resolveSelf; dispose(data); });"
				]),
				"}",
				keepActive
			]);
		}
		sources.set(JAVASCRIPT_TYPE, new RawSource(source));
		return {
			sources,
			runtimeRequirements
		};
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash the hash used to track dependencies
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		super.updateHash(hash, context);
		hash.update(this.active ? "active" : "");
		hash.update(JSON.stringify(this.data));
	}
}

/** @type {Set<keyof ModuleKinds>} */
LazyCompilationProxyModule.KINDS = new Set([
	...Module.KINDS,
	"lazy-compilation-proxy"
]);

registerNotSerializable(LazyCompilationProxyModule);

class LazyCompilationDependencyFactory extends ModuleFactory {
	constructor() {
		super();
	}

	/**
	 * Processes the provided data.
	 * @param {ModuleFactoryCreateData} data data object
	 * @param {ModuleFactoryCallback} callback callback
	 * @returns {void}
	 */
	create(data, callback) {
		const dependency =
			/** @type {LazyCompilationDependency} */
			(data.dependencies[0]);
		callback(null, {
			module: dependency.proxyModule.originalModule
		});
	}
}

/**
 * Defines the backend handler callback.
 * @callback BackendHandler
 * @param {Compiler} compiler compiler
 * @param {(err: Error | null, backendApi?: BackendApi) => void} callback callback
 * @param {LazyCompilationTransport=} transport the options the `transport` hook settled on, e.g. a development server's `server` and `urlBase`
 * @returns {void}
 */

/**
 * Defines the promise backend handler callback.
 * @callback PromiseBackendHandler
 * @param {Compiler} compiler compiler
 * @param {((err: Error | null, backendApi?: BackendApi) => void)=} callback unused: the backend resolves its promise instead
 * @param {LazyCompilationTransport=} transport the options the `transport` hook settled on, e.g. a development server's `server` and `urlBase`
 * @returns {Promise<BackendApi>} backend
 */

/** @typedef {BackendHandler | PromiseBackendHandler} BackEnd */

/** @typedef {(module: Module) => boolean} TestFn */
/** @import { GlobCondition, LazyCompilationDefaultBackendOptions, OutputNormalized, Externals, ExternalItem } from "../../declarations/WebpackOptions.js" */
/** @import { Server } from "http" */
/** @import { Server as HttpsServer } from "https" */

/**
 * Defines the options type used by this module.
 * @typedef {object} Options options
 * @property {LazyCompilationTransport} backend how the browser and the compiler talk
 * @property {boolean=} entries
 * @property {boolean=} imports
 * @property {RegExp | string | TestFn | GlobCondition=} test additional filter for lazy compiled entrypoint modules
 */

/**
 * The built-in backend's options as the `transport` hook sees them.
 * @typedef {object} LazyCompilationBackendHookOptions
 * @property {string} client the client module the proxy modules load
 * @property {LazyCompilationDefaultBackendOptions["server"] | Server | HttpsServer=} server a server instance is shared: the backend serves its own urls on it, hands every other request to the server's request listeners, and neither listens on it nor closes it; needs a `urlBase`
 * @property {string=} urlBase the url clients reach a shared server at, e.g. `https://localhost:8080`
 */
/** @typedef {Omit<LazyCompilationDefaultBackendOptions, "client" | "server"> & LazyCompilationBackendHookOptions} LazyCompilationBackendOptions */
/**
 * How the browser and the compiler talk: the options every backend gets, and a backend that replaces the built-in one.
 * @typedef {LazyCompilationBackendOptions & { backend?: BackEnd }} LazyCompilationTransport
 */

/**
 * @typedef {object} LazyCompilationPluginHooks
 * @property {AsyncSeriesWaterfallHook<[LazyCompilationTransport]>} transport how the browser and the compiler talk, before the backend starts: options such as a development server's own `server` and `urlBase`, which a custom `backend` gets too, or a `backend` that brings its own `client` module, e.g. over a WebSocket
 */

const PLUGIN_NAME = "LazyCompilationPlugin";

/** @type {WeakMap<Compiler, LazyCompilationPluginHooks>} */
const compilerHooksMap = new WeakMap();

class LazyCompilationPlugin {
	/**
	 * Creates an instance of LazyCompilationPlugin.
	 * @param {Options} options options
	 */
	constructor({ backend, entries, imports, test }) {
		/** @type {LazyCompilationTransport} */
		this.backend = backend;
		/** @type {boolean | undefined} */
		this.entries = entries;
		/** @type {boolean | undefined} */
		this.imports = imports;
		/** @type {string | RegExp | GlobCondition | TestFn | undefined} */
		this.test = test;
	}

	/**
	 * Returns the hooks a development server taps to serve the lazy compilation backend from its own server.
	 * @param {Compiler} compiler the compiler
	 * @returns {LazyCompilationPluginHooks} the hooks
	 */
	static getCompilerHooks(compiler) {
		let hooks = compilerHooksMap.get(compiler);
		if (hooks === undefined) {
			hooks = {
				transport: new AsyncSeriesWaterfallHook(["transport"])
			};
			compilerHooksMap.set(compiler, hooks);
		}
		return hooks;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		/** @type {BackendApi | undefined} */
		let backend;
		/** @type {Promise<Error | null | undefined> | undefined} */
		let closing;
		/**
		 * @param {(err?: Error | null) => void} callback called once the backend starts
		 * @returns {void}
		 */
		const startBackend = (callback) => {
			if (backend !== undefined) return callback();
			LazyCompilationPlugin.getCompilerHooks(compiler).transport.callAsync(
				this.backend,
				(err, value) => {
					if (err) return callback(err);
					const transport = /** @type {LazyCompilationTransport} */ (value);
					// A throw here would land in tapable's promise chain and be lost.
					try {
						const start =
							transport.backend ||
							require("./lazyCompilationBackend")(transport);
						const promise = start(
							compiler,
							(err, result) => {
								if (err) return callback(err);
								backend = /** @type {BackendApi} */ (result);
								callback();
							},
							transport
						);
						if (promise && promise.then) {
							promise.then((b) => {
								backend = b;
								callback();
							}, callback);
						}
					} catch (err_) {
						callback(/** @type {Error} */ (err_));
					}
				}
			);
		};
		compiler.hooks.beforeCompile.tapAsync(PLUGIN_NAME, (params, callback) => {
			if (closing !== undefined) {
				closing.then((err) => {
					closing = undefined;
					if (err) return callback(err);
					startBackend(callback);
				});
			} else {
				startBackend(callback);
			}
		});
		compiler.hooks.thisCompilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				// A proxy already loaded in the client outlives the build that required
				// `ensureChunk`, so every runtime keeps it or the proxy calls a dropped global.
				compilation.hooks.additionalTreeRuntimeRequirements.tap(
					PLUGIN_NAME,
					(chunk, set) => {
						set.add(RuntimeGlobals.ensureChunk);
					}
				);
				normalModuleFactory.hooks.module.tap(
					PLUGIN_NAME,
					(module, createData, resolveData) => {
						if (
							resolveData.dependencies.every((dep) =>
								HMR_DEPENDENCY_TYPES.has(dep.type)
							)
						) {
							// for HMR only resolving, try to determine if the HMR accept/decline refers to
							// an import() or not
							const hmrDep = resolveData.dependencies[0];
							const originModule =
								/** @type {Module} */
								(compilation.moduleGraph.getParentModule(hmrDep));
							const isReferringToDynamicImport = originModule.blocks.some(
								(block) =>
									block.dependencies.some(
										(dep) =>
											dep.type === "import()" &&
											/** @type {ESMImportDependency} */ (dep).request ===
												hmrDep.request
									)
							);
							if (!isReferringToDynamicImport) return module;
						} else if (
							resolveData.dependencies.some(
								(dep) =>
									!(
										HMR_DEPENDENCY_TYPES.has(dep.type) ||
										(this.imports &&
											(dep.type === "import()" ||
												dep.type === "import() context element")) ||
										(this.entries && isDependencyKind(dep, "entry"))
									)
							)
						) {
							return module;
						}
						if (
							/webpack[/\\]hot[/\\]|webpack-dev-server[/\\]client|webpack-hot-middleware[/\\]client/.test(
								resolveData.request
							) ||
							!checkTest(this.test, module)
						) {
							return module;
						}
						const moduleInfo = /** @type {BackendApi} */ (backend).module(
							module
						);
						if (!moduleInfo) return module;
						const { client, data, active } = moduleInfo;
						// The proxy builds the namespace its importers get, and a strict ES module
						// importer needs another shape than a loose one, so each gets its own proxy.
						const importer = compilation.moduleGraph.getParentModule(
							resolveData.dependencies[0]
						);
						const strict = Boolean(
							importer &&
							importer.buildMeta &&
							/** @type {JavascriptModuleBuildMeta} */ (importer.buildMeta)
								.strictHarmonyModule
						);

						return new LazyCompilationProxyModule(
							compiler.context,
							module,
							resolveData.request,
							client,
							data,
							active,
							strict
						);
					}
				);
				compilation.dependencyFactories.set(
					LazyCompilationDependency,
					new LazyCompilationDependencyFactory()
				);
			}
		);
		// A development server may stop watching and start again on a new
		// server, so the next build starts the backend through `transport` again.
		compiler.hooks.watchClose.tap(PLUGIN_NAME, () => {
			if (backend === undefined) return;
			const previous = backend;
			backend = undefined;
			closing = new Promise((resolve) => {
				try {
					previous.dispose(resolve);
				} catch (err) {
					resolve(/** @type {Error} */ (err));
				}
			});
			closing.then((err) => {
				if (err) compiler.getInfrastructureLogger(PLUGIN_NAME).warn(err);
			});
		});
		compiler.hooks.shutdown.tapAsync(PLUGIN_NAME, (callback) => {
			if (closing !== undefined) {
				closing.then(callback);
				return;
			}
			// No backend started when a `transport` tap failed.
			if (backend === undefined) return callback();
			backend.dispose(callback);
		});
	}
}

module.exports = LazyCompilationPlugin;
