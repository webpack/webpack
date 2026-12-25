/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const querystring = require("querystring");
const {
	AsyncSeriesBailHook,
	AsyncSeriesHook,
	AsyncSeriesWaterfallHook,
	HookMap,
	SyncBailHook,
	SyncHook
} = require("tapable");
const {
	CachedSource,
	OriginalSource,
	RawSource,
	SourceMapSource
} = require("webpack-sources");
const { toError } = require("../errors/ErrorHelpers");
const HookWebpackError = require("../errors/HookWebpackError");
const { join } = require("../fs/fs");
const Dependency = require("../graph/Dependency");
const ModuleGraphConnection = require("../graph/ModuleGraphConnection");
const isDependencyKind = require("../graph/isDependencyKind");
const {
	createLoaderContext,
	getContext,
	getLoaderState,
	runLoaders
} = require("../loaders/LoaderRunner");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const LazySet = require("../util/LazySet");
const { isSubset } = require("../util/SetHelpers");
const { getScheme } = require("../util/URLAbsoluteSpecifier");
const { getBuildDiagnostics } = require("../util/buildDiagnostics");
const {
	concatComparators,
	keepOriginalOrder,
	sortWithSourceOrder
} = require("../util/comparators");
const createHash = require("../util/createHash");
const createHooksRegistry = require("../util/createHooksRegistry");
const { createFakeHook } = require("../util/deprecation");
const formatLocation = require("../util/formatLocation");
const {
	ABSOLUTE_PATH_REGEXP,
	absolutify,
	contextify,
	contextifySourceUrl,
	parseResource
} = require("../util/identifier");
const makeSerializable = require("../util/makeSerializable");
const memoize = require("../util/memoize");
const parseJson = require("../util/parseJson");
const testRegExp = require("../util/testRegExp");
const Module = require("./Module");
const { JAVASCRIPT_MODULE_TYPE_AUTO } = require("./ModuleTypeConstants");

const getValidateSchema = memoize(() => require("../util/validateSchema"));
const getValidatedLoaderOptions = memoize(() =>
	require("../loaders/validatedLoaderOptions")
);

const getCreatePathGlobMatcher = memoize(
	() => require("../util/globUtils").createPathGlobMatcher
);

/** @type {Map<string, (path: string) => boolean>} */
const noParseGlobMatchers = new Map();

const getGenerator = memoize(() => require("./Generator"));

const getLazyMake = memoize(() => require("../optimize/LazyMake"));

const getInvalidDependenciesModuleWarning = memoize(() =>
	require("../errors/InvalidDependenciesModuleWarning")
);

const getModuleWarning = memoize(() => require("../errors/ModuleWarning"));

const getExtractSourceMap = memoize(() => require("./extractSourceMap"));

const getUnhandledSchemeError = memoize(() =>
	require("../errors/UnhandledSchemeError")
);

const getModuleParseError = memoize(() =>
	require("../errors/ModuleParseError")
);

const getModuleError = memoize(() => require("../errors/ModuleError"));

const getModuleBuildError = memoize(() =>
	require("../errors/ModuleBuildError")
);

// Drops the redundant string/buffer copy of a source, keeping its map: a
// parsed map is far more expensive to rebuild than a `toString`.
const CLEAR_SOURCE_COPIES = { maps: false, source: true };

/**
 * Marks a rejection as handled where another path reports it.
 * @returns {void}
 */
const ignoreRejection = () => {};

// TODO in the next major release: remove, `esm*` is the new spelling of the
// three aliases this prototype carries. They sit on a prototype because
// accessors written into the state literal cost ~1.2 KB per module parsed.
const DEPRECATED_PARSER_STATE_ALIASES =
	/** @satisfies {ThisType<JavascriptParserState>} */ ({
		/**
		 * @returns {Set<string> | undefined} the names the module exports
		 */
		get harmonyNamedExports() {
			return this.esmNamedExports;
		},
		/**
		 * @param {Set<string> | undefined} value the names the module exports
		 */
		set harmonyNamedExports(value) {
			this.esmNamedExports = value;
		},
		/**
		 * @returns {ESMStarExportsList | undefined} the star exports
		 */
		get harmonyStarExports() {
			return this.esmStarExports;
		},
		/**
		 * @param {ESMStarExportsList | undefined} value the star exports
		 */
		set harmonyStarExports(value) {
			this.esmStarExports = value;
		},
		/**
		 * @returns {number | undefined} the order of the last import
		 */
		get lastHarmonyImportOrder() {
			return this.lastESMImportOrder;
		},
		/**
		 * @param {number | undefined} value the order of the last import
		 */
		set lastHarmonyImportOrder(value) {
			this.lastESMImportOrder = value;
		}
	});

/** @import { ResolveContext, ResolveRequest, Resolver } from "enhanced-resolve" */
/** @import { Source, RawSourceMap } from "webpack-sources" */
/**
 * @import {
 * 	ResolveOptions,
 * 	NoParse,
 * 	HashFunction,
 * 	HashDigest,
 * 	HashDigestLength,
 * 	HashSalt,
 * 	RuleSetLoaderOptions
 * } from "../../declarations/WebpackOptions.js"
 */
/**
 * @import Compilation, {
 * 	AssetInfo,
 * 	FileSystemDependencies,
 * 	UnsafeCacheData
 * } from "../Compilation.js"
 */
/**
 * @import {
 * 	WebpackOptionsNormalizedWithDefaults as WebpackOptions
 * } from "../config/defaults.js"
 */
/** @import { UpdateHashContext } from "../graph/Dependency.js" */
/** @import Generator, { GenerateErrorFn } from "./Generator.js" */
/** @typedef {InstanceType<typeof import("../fs/FileSystemInfo.js").Snapshot>} Snapshot */
/**
 * @import {
 * 	BuildInfo,
 * 	ModuleState,
 * 	ValueCacheVersions,
 * 	BuildMeta,
 * 	Built,
 * 	CodeGenerationContext,
 * 	CodeGenerationResult,
 * 	ConcatenationBailoutReasonContext,
 * 	KnownBuildInfo,
 * 	LibIdentOptions,
 * 	LibIdent,
 * 	NameForCondition,
 * 	NeedBuildContext,
 * 	NeedBuildCallback,
 * 	BuildCallback,
 * 	RuntimeRequirements,
 * 	SourceType,
 * 	SourceTypes,
 * 	ModuleKinds
 * } from "./Module.js"
 */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import { ConnectionState } from "../graph/ModuleGraphConnection.js" */
/**
 * @import NormalModuleFactory, {
 * 	NormalModuleTypes,
 * 	ParserAndGeneratorOf,
 * 	RuleSetGeneratorOptions,
 * 	RuleSetParserOptions,
 * 	ResourceSchemeData
 * } from "./NormalModuleFactory.js"
 */
/** @import Parser, { ParserState, PreparsedAst } from "./Parser.js" */
/** @import { JavascriptParserState } from "../javascript/JavascriptParser.js" */
/** @import { AdditionalData, LoaderData, LoaderResultArgs, LoaderRunnerLoaderContext, RunLoaderResult } from "../loaders/LoaderRunner.js" */
/**
 * @typedef {InstanceType<typeof GenericESMStarExportsList>} ESMStarExportsList
 */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { Logger } from "../logging/Logger.js" */
/**
 * @import {
 * 	ResolverWithOptions,
 * 	ResolveOptionsWithDependencyType
 * } from "../resolve/ResolverFactory.js"
 */
/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../serialization/ObjectMiddleware.js"
 */
/** @import Hash from "../util/Hash.js" */
/** @import { ParsedUrlQuery } from "querystring" */
/** @import { InputFileSystem, JsonValue } from "../fs/fs.js" */
/** @import { AssociatedObjectForCache } from "../util/identifier.js" */

/**
 * The options of a parser whose module type `ParsersAndGeneratorsByModuleType` does not name: any a rule may set.
 * @typedef {RuleSetParserOptions} ParserOptions
 */
/**
 * The options of a generator whose module type `ParsersAndGeneratorsByModuleType` does not name: any a rule may set.
 * @typedef {RuleSetGeneratorOptions} GeneratorOptions
 */

/** @typedef {Parameters<Resolver["resolve"]>[4]} ResolveCallback */
/** @typedef {Parameters<typeof validate>[0]} Schema */
/** @import { PrecompiledCheck, ValidatedValue } from "../util/validateSchema.js" */
/** @import { ValidationErrorConfiguration, validate } from "schema-utils" */
/** @import { ComplexSerializableType } from "../serialization/types.js" */
/** @import { FakeHook } from "../util/deprecation.js" */
/** @import { ESMStarExportsList as GenericESMStarExportsList } from "../dependencies/esm/ESMExportImportedSpecifierDependency.js" */
/** @import { LoaderPluginLoaderContext } from "../loaders/LoaderPlugin.js" */
/** @import { HotModuleReplacementPluginLoaderContext } from "../hmr/HotModuleReplacementPlugin.js" */

/**
 * `getOptions` validates against a schema, or a function returning it, when given one, and TypeScript reads
 * an intersection of call signatures as an overload set. A passing check precompiled with `schema-utils precompile`, last
 * or in the configuration's place, skips the schema, and the configuration, else a schema titled `"<name> <baseDataPath>"`, names the loader in the errors.
 * @template OptionsType
 * @typedef {{ (): OptionsType } & { (schema: Schema | (() => Schema), check?: PrecompiledCheck<OptionsType>): OptionsType } & { (schema: Schema | (() => Schema), configuration?: ValidationErrorConfiguration, check?: PrecompiledCheck<OptionsType>): OptionsType }} GetOptionsMethod
 */

/**
 * @typedef {((context: string, request: string, callback: ResolveCallback) => void) & ((context: string, request: string) => Promise<string>)} DualModeResolve
 */

/**
 * @typedef {object} LoaderContextUtils
 * @property {(context: string, request: string) => string} absolutify returns a new request string using absolute paths when possible
 * @property {(context: string, request: string) => string} contextify returns a new request string avoiding absolute paths when possible
 * @property {(algorithm?: string | typeof Hash) => Hash} createHash creates a hash with the compilation's function
 */

/**
 * These properties are added by the NormalModule
 * @template OptionsType
 * @typedef {object} NormalModuleLoaderContext
 * @property {number} version
 * @property {GetOptionsMethod<OptionsType>} getOptions Extracts and parses the options of the current loader.
 * Parses string options as JSON or a query string, and validates them as `compiler.validate` does when given a schema.
 * @property {(warning: Error | string) => void} emitWarning Emits a warning for this module.
 * The warning will be displayed to the user during compilation.
 * @property {(error: Error | string) => void} emitError Emits an error for this module.
 * The error will be displayed to the user and typically causes the compilation to fail.
 * @property {(name?: string) => Logger} getLogger Gets a logger instance scoped to this loader and module.
 * Useful for emitting debug or compilation information in a structured way.
 * @property {(context: string, request: string, callback: ResolveCallback) => void} resolve Resolves a module request (e.g., a relative path or module name) to an absolute file path.
 * It uses Webpack's internal resolver, taking into account configured aliases and extensions.
 * @property {(options?: ResolveOptionsWithDependencyType) => DualModeResolve} getResolve Creates a resolve function with specific options.
 * The returned function can be used as a Promise-based resolver or a callback-based resolver.
 * @property {(name: string, content: string | Buffer, sourceMap?: string, assetInfo?: AssetInfo) => void} emitFile Emits a new file (asset) to the compilation output directory.
 * This allows loaders to generate additional files alongside the main module output.
 * @property {(dep: string) => void} addBuildDependency
 * @property {LoaderContextUtils} utils
 * @property {string} rootContext
 * @property {InputFileSystem} fs
 * @property {boolean=} sourceMap
 * @property {"development" | "production" | "none"} mode
 * @property {boolean=} webpack
 * @property {HashFunction} hashFunction
 * @property {HashDigest} hashDigest
 * @property {HashDigestLength} hashDigestLength
 * @property {HashSalt=} hashSalt
 * @property {NormalModule=} _module
 * @property {Compilation=} _compilation
 * @property {Compiler=} _compiler
 */

/**
 * @template T
 * @template [DataType=LoaderData]
 * @typedef {NormalModuleLoaderContext<T> & LoaderRunnerLoaderContext<T, DataType> & LoaderPluginLoaderContext & HotModuleReplacementPluginLoaderContext} LoaderContext
 */

/** @typedef {(content: string) => boolean} NoParseFn */

/**
 * @param {NormalModule} mod the module
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Dependency} dep the dep that triggered the bailout
 */
const recordSideEffectsBailout = (mod, moduleGraph, dep) => {
	if (mod._addedSideEffectsBailout === undefined) {
		mod._addedSideEffectsBailout = new WeakSet();
	} else if (mod._addedSideEffectsBailout.has(moduleGraph)) {
		return;
	}
	mod._addedSideEffectsBailout.add(moduleGraph);
	moduleGraph
		.getOptimizationBailout(mod)
		.push(
			() =>
				`Dependency (${dep.type}) with side effects at ${formatLocation(
					dep.loc
				)}`
		);
};

/**
 * Returns context-independent state without walking dependencies.
 * @param {NormalModule} mod module
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {ConnectionState | undefined} resolved state or undefined when a walk is needed
 */
const getSideEffectsState = (mod, moduleGraph) => {
	if (mod._sideEffectsStateGraph === moduleGraph) {
		return /** @type {ConnectionState} */ (mod._sideEffectsStateValue);
	}
	const fm = mod.factoryMeta;
	if (fm !== undefined) {
		if (fm.sideEffectFree) return false;
		if (fm.sideEffectFree === false) return true;
	}
	if (mod.buildMeta === undefined || !mod.buildMeta.sideEffectFree) {
		return true;
	}
	return undefined;
};

/**
 * Walks the `ESMImportSideEffectDependency` graph to decide how `rootMod`
 * connects to a referrer when consumed for its side effects only.
 *
 * Iterative (explicit work stack) so deep import chains never approach V8's
 * recursion limit - the overflow behind #20986 - with no separate recursive
 * form or depth cap. Cycles use Tarjan's `index`/`lowlink`: results are
 * memoized on `_sideEffectsStateGraph` once a strongly-connected component's
 * root finishes, i.e. exactly when they cannot depend on which ancestors are
 * mid-walk. Its members reach the same modules, so all take the root's state;
 * memoizing the root alone re-walked the cycle for every other member.
 *
 * The previous walker disabled memoization for the whole walk the moment any
 * cycle appeared (one global `circular` flag). With diamond-shaped graphs that
 * made the walk exponential, so a single circular import could blow up an
 * otherwise-linear graph. Per-module lowlink keeps the cycle-free majority
 * memoized while a cycle exists elsewhere.
 *
 * Caching under `lowlink === index` is conservative: an imprecise lowlink can
 * only skip caching (a later recompute yields the same value), never memoize a
 * state that depended on stack context. `true` is monotonic and always cached.
 * A non-`NormalModule` dependency (e.g. `ConcatenatedModule` re-entering this
 * method) is treated as a taint so its chain is never memoized, and any module
 * already flagged `_isEvaluatingSideEffects` (this walk or an outer re-entrant
 * one) counts as circular, matching the previous walker.
 * @param {NormalModule} rootMod the module being walked
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {ConnectionState} the side-effects connection state
 */
const walkSideEffects = (rootMod, moduleGraph) => {
	/** @type {Map<NormalModule, number>} module -> Tarjan index */
	const indexOf = new Map();
	/** @type {Map<NormalModule, number>} module -> Tarjan lowlink */
	const lowOf = new Map();
	/** @type {Map<NormalModule, ConnectionState>} finished module not in the memo -> its state in this walk */
	const doneOf = new Map();
	/** @type {NormalModule[]} entered modules whose component is not finished */
	const component = [];
	// Parallel frame arrays, to avoid a per-frame object allocation.
	/** @type {NormalModule[]} */
	const fMod = [];
	/** @type {Dependency[][]} */
	const fDeps = [];
	/** @type {number[]} */
	const fIdx = [];
	/** @type {ConnectionState[]} */
	const fCur = [];
	let counter = 0;

	/**
	 * @param {NormalModule} mod module to push a frame for
	 */
	const enter = (mod) => {
		indexOf.set(mod, counter);
		lowOf.set(mod, counter);
		component.push(mod);
		counter++;
		mod._isEvaluatingSideEffects = true;
		fMod.push(mod);
		fDeps.push(mod.dependencies);
		fIdx.push(0);
		fCur.push(false);
	};

	enter(rootMod);
	/** @type {ConnectionState} the just-popped frame's result */
	let result = false;
	/**
	 * Result of a just-popped child frame, to apply to the new top's current
	 * dep. `undefined` means "no pending; advance normally".
	 * @type {ConnectionState | undefined}
	 */
	let pending;

	while (fMod.length > 0) {
		const top = fMod.length - 1;
		const mod = fMod[top];
		const deps = fDeps[top];
		let i = fIdx[top];
		let current = fCur[top];

		// Apply a popped child's result to the dep that spawned it.
		if (pending !== undefined) {
			const state = pending;
			pending = undefined;
			const dep = deps[i];
			if (state === true) {
				recordSideEffectsBailout(mod, moduleGraph, dep);
				mod._sideEffectsStateGraph = moduleGraph;
				mod._sideEffectsStateValue = true;
				mod._isEvaluatingSideEffects = false;
				fMod.pop();
				fDeps.pop();
				fIdx.pop();
				fCur.pop();
				result = true;
				pending = true;
				continue;
			}
			if (state !== ModuleGraphConnection.CIRCULAR_CONNECTION) {
				current = ModuleGraphConnection.addConnectionStates(current, state);
			}
			i++;
		}

		let descended = false;
		while (i < deps.length) {
			const dep = deps[i];
			/** @type {ConnectionState} */
			let state;

			if (
				isDependencyKind(dep, "esm-side-effect-import") ||
				// the statement check judges whether the call runs while the module
				// evaluates, so the dependency adds only what the required module does
				isDependencyKind(dep, "commonjs-require")
			) {
				const refModule = moduleGraph.getModule(dep);
				if (!refModule) {
					state = !getLazyMake().isLazy(moduleGraph, dep);
				} else if (refModule.is("normal")) {
					if (refModule._isEvaluatingSideEffects) {
						// On the current stack (or an outer re-entrant walk) => cycle.
						state = ModuleGraphConnection.CIRCULAR_CONNECTION;
						const ri = indexOf.get(refModule);
						lowOf.set(
							mod,
							Math.min(
								/** @type {number} */ (lowOf.get(mod)),
								ri === undefined ? -1 : ri
							)
						);
					} else {
						const q = getSideEffectsState(refModule, moduleGraph);
						const done = q === undefined ? doneOf.get(refModule) : undefined;
						if (q !== undefined) {
							state = q;
						} else if (done !== undefined) {
							// All it reaches is walked or on the stack, so walking it again
							// could not reach a `true` either; its partial state joins the
							// same way and the lowlink keeps the memo rule.
							state = done;
							lowOf.set(
								mod,
								Math.min(
									/** @type {number} */ (lowOf.get(mod)),
									/** @type {number} */ (lowOf.get(refModule))
								)
							);
						} else {
							// Descend: pause this frame, walk the child next.
							fIdx[top] = i;
							fCur[top] = current;
							enter(refModule);
							descended = true;
							break;
						}
					}
				} else {
					// A non-NormalModule resolves through a re-entrant walk that may read
					// our in-progress modules as circular, so this chain is tainted and
					// never memoized.
					state = refModule.getSideEffectsConnectionState(moduleGraph);
					lowOf.set(mod, -1);
				}
			} else {
				state = dep.getModuleEvaluationSideEffectsState(moduleGraph);
			}

			if (state === true) {
				recordSideEffectsBailout(mod, moduleGraph, dep);
				// `true` is monotonic - always safe to memoize.
				mod._sideEffectsStateGraph = moduleGraph;
				mod._sideEffectsStateValue = true;
				mod._isEvaluatingSideEffects = false;
				fMod.pop();
				fDeps.pop();
				fIdx.pop();
				fCur.pop();
				result = true;
				pending = true;
				descended = true;
				break;
			}
			if (state !== ModuleGraphConnection.CIRCULAR_CONNECTION) {
				current = ModuleGraphConnection.addConnectionStates(current, state);
			}
			i++;
		}

		if (descended) continue;

		// `mod` finished without a `true` bailout.
		mod._isEvaluatingSideEffects = false;
		// Memoize only when the result is context-independent: no back-edge in
		// this subtree reached above `mod` (a cycle-free module or an SCC root).
		if (lowOf.get(mod) === indexOf.get(mod)) {
			/** @type {NormalModule} */
			let member;
			do {
				member = /** @type {NormalModule} */ (component.pop());
				member._sideEffectsStateGraph = moduleGraph;
				member._sideEffectsStateValue = current;
			} while (member !== mod);
		} else {
			doneOf.set(mod, current);
		}
		fMod.pop();
		fDeps.pop();
		fIdx.pop();
		fCur.pop();
		result = current;
		pending = current;
		if (fMod.length > 0) {
			const parent = fMod[fMod.length - 1];
			lowOf.set(
				parent,
				Math.min(
					/** @type {number} */ (lowOf.get(parent)),
					/** @type {number} */ (lowOf.get(mod))
				)
			);
		}
	}

	return result;
};

/**
 * @typedef {object} LoaderItem
 * @property {string} loader
 * @property {RuleSetLoaderOptions | null | undefined} options
 * @property {string | null=} ident
 * @property {string | null=} type
 * @property {((value: string) => boolean)=} sourceTest compiled condition the loader's current input has to match for its normal function to run
 */

/**
 * @param {string} context absolute context path
 * @param {string | RawSourceMap} sourceMap a source map
 * @param {AssociatedObjectForCache=} associatedObjectForCache an object to which the cache will be attached
 * @returns {string | RawSourceMap} new source map
 */
const contextifySourceMap = (context, sourceMap, associatedObjectForCache) => {
	if (typeof sourceMap === "string" || !Array.isArray(sourceMap.sources)) {
		return sourceMap;
	}
	const { sourceRoot } = sourceMap;
	/** @type {(source: string) => string} */
	const mapper = !sourceRoot
		? (source) => source
		: sourceRoot.endsWith("/")
			? (source) =>
					source.startsWith("/")
						? `${sourceRoot.slice(0, -1)}${source}`
						: `${sourceRoot}${source}`
			: (source) =>
					source.startsWith("/")
						? `${sourceRoot}${source}`
						: `${sourceRoot}/${source}`;
	const newSources = sourceMap.sources.map((source) =>
		contextifySourceUrl(context, mapper(source), associatedObjectForCache)
	);
	return {
		...sourceMap,
		file: "x",
		sourceRoot: undefined,
		sources: newSources
	};
};

/**
 * @param {string | Buffer} input the input
 * @returns {string} the converted string
 */
const asString = (input) => {
	if (Buffer.isBuffer(input)) {
		return input.toString("utf8");
	}
	return input;
};

/**
 * @param {string | Buffer} input the input
 * @returns {Buffer} the converted buffer
 */
const asBuffer = (input) => {
	if (!Buffer.isBuffer(input)) {
		return Buffer.from(input, "utf8");
	}
	return input;
};

/** @typedef {[string | Buffer, string | RawSourceMap | undefined, AdditionalData | undefined]}  Result */
/** @typedef {RunLoaderResult & { buildDependencies?: string[] }} LoaderResult */
/** @typedef {Error & { fileDependencies?: string[], contextDependencies?: string[], missingDependencies?: string[], buildDependencies?: string[], notCacheableReasons?: string[], cacheable?: boolean, loaderIndex?: number }} LoaderError */

/** @typedef {LoaderContext<never>} AnyLoaderContext */

/**
 * What `_doBuild` holds for one loader chain run.
 * @typedef {object} LoaderJobArgs
 * @property {Compilation} compilation the compilation
 * @property {WebpackOptions} options webpack options
 * @property {InputFileSystem} fs the file system the build reads through
 * @property {NormalModuleCompilationHooks} hooks NormalModule's compilation hooks
 * @property {AnyLoaderContext} loaderContext the main-thread loader context
 * @property {ResolverWithOptions} resolver the module's resolver, for resolves a thread asks for
 * @property {LoaderJobRunner} runLocal runs the chain on the main thread
 * @property {(err: Error | LoaderError | null | undefined, result: LoaderResult | null | undefined) => void} finishLoaders finishes the build
 */

/**
 * Runs one module's loader chain, returning whether it took the job.
 * @typedef {(module: NormalModule, args: LoaderJobArgs) => boolean} LoaderJobRunner
 */

/**
 * @deprecated Use the `readResource` hook instead.
 * @typedef {HookMap<FakeHook<AsyncSeriesBailHook<[string, NormalModule], string | Buffer | null>>>} DeprecatedReadResourceForScheme
 */

const createCompilationHooks = () => {
	/** @type {HookMap<AsyncSeriesBailHook<[AnyLoaderContext], string | Buffer | null>>} */
	const readResource = new HookMap(
		() => new AsyncSeriesBailHook(["loaderContext"])
	);
	return {
		// TODO in the next major release: deprecate
		/**
		 * @deprecated Use the `readResource` hook instead.
		 * @type {DeprecatedReadResourceForScheme}
		 */
		readResourceForScheme: new HookMap((/** @type {string} */ scheme) => {
			const hook = readResource.for(scheme);
			return createFakeHook(
				/** @type {AsyncSeriesBailHook<[string, NormalModule], string | Buffer | null>} */ ({
					tap: (options, fn) =>
						hook.tap(options, (loaderContext) =>
							fn(
								loaderContext.resource,
								/** @type {NormalModule} */ (loaderContext._module)
							)
						),
					tapAsync: (options, fn) =>
						hook.tapAsync(options, (loaderContext, callback) =>
							fn(
								loaderContext.resource,
								/** @type {NormalModule} */ (loaderContext._module),
								callback
							)
						),
					tapPromise: (options, fn) =>
						hook.tapPromise(options, (loaderContext) =>
							fn(
								loaderContext.resource,
								/** @type {NormalModule} */ (loaderContext._module)
							)
						)
				})
			);
		}),
		/**
		 * @since 5.58.0
		 */
		readResource,
		/** @type {SyncHook<[AnyLoaderContext, NormalModule]>} */
		loader: new SyncHook(["loaderContext", "module"]),
		/** @type {SyncHook<[LoaderItem[], NormalModule, AnyLoaderContext]>} */
		beforeLoaders: new SyncHook(["loaders", "module", "loaderContext"]),
		/**
		 * Runs the module's loader chain somewhere other than the main thread.
		 * A tap that takes the job returns `true` and finishes the build through
		 * `args.finishLoaders`, or hands it back with `args.runLocal`; without
		 * one, the chain runs on the main thread.
		 * @type {SyncBailHook<[NormalModule, LoaderJobArgs], true | undefined>}
		 * @since 5.113.0
		 */
		runLoaders: new SyncBailHook(["module", "args"]),
		/**
		 * Async since 5.112.0, so a tap can resolve values a module needs
		 * before it is parsed. `tap` keeps working.
		 * @type {AsyncSeriesHook<[NormalModule]>}
		 * @since 5.59.0
		 */
		beforeParse: new AsyncSeriesHook(["module"]),
		/**
		 * @type {SyncHook<[NormalModule]>}
		 * @since 5.59.0
		 */
		beforeSnapshot: new SyncHook(["module"]),
		/**
		 * Async since 5.111.0, so a tap can await work of its own - minifying an
		 * asset, say, which before only a loader could do. `tap` keeps working.
		 * @type {AsyncSeriesWaterfallHook<[Result, NormalModule]>}
		 * @since 5.99.0
		 */
		processResult: new AsyncSeriesWaterfallHook(["result", "module"]),
		/**
		 * @type {AsyncSeriesBailHook<[NormalModule, NeedBuildContext], boolean>}
		 * @since 5.49.0
		 */
		needBuild: new AsyncSeriesBailHook(["module", "context"])
	};
};

/**
 * @typedef {ReturnType<typeof createCompilationHooks>} NormalModuleCompilationHooks
 */

/**
 * @template {NormalModuleTypes | ""} [T=NormalModuleTypes | ""]
 * @typedef {object} NormalModuleCreateData
 * @property {string=} layer an optional layer in which the module is
 * @property {T} type module type. When deserializing, this is set to an empty string "".
 * @property {string} request request string
 * @property {string} userRequest request intended by user (without loaders from config)
 * @property {string} rawRequest request without resolving
 * @property {LoaderItem[]} loaders list of loaders
 * @property {string} resource path + query of the real resource
 * @property {(ResourceSchemeData & Partial<ResolveRequest>)=} resourceResolveData resource resolve data
 * @property {string} context context directory for resolving
 * @property {string=} matchResource path + query of the matched resource (virtual)
 * @property {ParserAndGeneratorOf<T>[0]} parser the parser used
 * @property {ParserAndGeneratorOf<T>[1]=} parserOptions the options of the parser used
 * @property {ParserAndGeneratorOf<T>[2]} generator the generator used
 * @property {ParserAndGeneratorOf<T>[3]=} generatorOptions the options of the generator used
 * @property {ResolveOptions=} resolveOptions options used for resolving requests from this module
 * @property {boolean} extractSourceMap enable/disable extracting source map
 * @property {boolean=} threads run this module's loader chain in a worker thread when `experiments.threads` is on (default: false)
 */

/**
 * Defines the build info properties of normal modules (filesystem-backed, loader-processed).
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownNormalModuleBuildInfo { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownNormalModuleBuildInfo
 * @property {boolean=} parsed
 * @property {string=} hash
 * @property {FileSystemDependencies=} fileDependencies
 * @property {FileSystemDependencies=} contextDependencies
 * @property {FileSystemDependencies=} missingDependencies
 * @property {FileSystemDependencies=} buildDependencies
 * @property {ValueCacheVersions=} valueDependencies
 * @property {(Snapshot | null)=} snapshot
 * @property {string=} resourceIntegrity using in HttpUriPlugin
 */

/** @typedef {BuildInfo & KnownNormalModuleBuildInfo} NormalModuleBuildInfo */

const normalModuleHooksRegistry = createHooksRegistry(createCompilationHooks);

/**
 * @typedef {(resourcePath: string, getLoaderContext: (resourcePath: string) => AnyLoaderContext) => Promise<string | Buffer<ArrayBufferLike>>} ReadResource
 */

/**
 * Runs a module's loader chain on the main thread.
 * @param {NormalModule} module the module being built
 * @param {LoaderJobArgs} args the context `_doBuild` holds
 * @returns {boolean} always true; the chain always runs here
 */
const runLoaderJobLocally = (module, args) => {
	const { hooks, loaderContext, finishLoaders } = args;

	runLoaders(
		{
			resource: module.resource,
			// A resource with a scheme (`data:`, `virtual:`) has no directory of
			// its own; the factory gave the module one to resolve from.
			resourceContext:
				getScheme(module.resource) && module.context
					? module.context
					: undefined,
			loaders: module.loaders,
			context: loaderContext,
			/**
			 * @param {AnyLoaderContext} loaderContext the loader context
			 * @param {string} resourcePath the resource Path
			 * @param {(err: Error | null, ...args: LoaderResultArgs) => void} callback callback
			 * @returns {Promise<void>}
			 */
			processResource: async (loaderContext, resourcePath, callback) => {
				/** @type {ReadResource} */
				const readResource = (resourcePath, getLoaderContext) => {
					const scheme = getScheme(resourcePath);
					return new Promise((resolve, reject) => {
						hooks.readResource
							.for(scheme)
							.callAsync(getLoaderContext(resourcePath), (err, result) => {
								if (err) {
									reject(err);
								} else {
									if (typeof result !== "string" && !result) {
										return reject(
											new (getUnhandledSchemeError())(
												/** @type {string} */
												(scheme),
												resourcePath
											)
										);
									}
									resolve(result);
								}
							});
					});
				};
				try {
					const result = await readResource(resourcePath, () => loaderContext);
					if (
						module.extractSourceMap &&
						!module.useSourceMap &&
						!module.useSimpleSourceMap
					) {
						return callback(
							null,
							getExtractSourceMap().removeSourceMappingURL(result)
						);
					}
					if (module.extractSourceMap) {
						try {
							const { source, sourceMap } = await getExtractSourceMap()(
								result,
								resourcePath,
								(resourcePath) =>
									readResource(
										resourcePath,
										(resourcePath) =>
											/** @type {AnyLoaderContext} */
											({
												addDependency(dependency) {
													loaderContext.addDependency(dependency);
												},
												fs: loaderContext.fs,
												_module: undefined,
												resourcePath,
												resource: resourcePath
											})
									).catch((/** @type {Error} */ err) => {
										throw new Error(
											`Failed to parse source map. ${err.message}`
										);
									})
							);
							return callback(null, source, sourceMap);
						} catch (err) {
							module.addWarning(
								new (getModuleWarning())(/** @type {Error} */ (err))
							);
							return callback(null, result);
						}
					}
					return callback(null, result);
				} catch (error) {
					return callback(/** @type {Error} */ (error));
				}
			}
		},
		finishLoaders
	);
	return true;
};

/** @typedef {ModuleState & { buildInfo: NormalModuleBuildInfo }} NormalModuleState */

/**
 * @template {NormalModuleState} [TState=NormalModuleState]
 * @extends {Module<TState>}
 */
class NormalModule extends Module {
	/**
	 * @param {Compilation} compilation the compilation
	 * @returns {NormalModuleCompilationHooks} the attached hooks
	 */
	static getCompilationHooks(compilation) {
		return normalModuleHooksRegistry(compilation);
	}

	/**
	 * @param {NormalModuleCreateData} options options object
	 */
	constructor({
		layer,
		type,
		request,
		userRequest,
		rawRequest,
		loaders,
		resource,
		resourceResolveData,
		context,
		matchResource,
		parser,
		parserOptions,
		generator,
		generatorOptions,
		resolveOptions,
		extractSourceMap,
		threads = false
	}) {
		super(type, context || getContext(resource), layer);

		// Info from Factory
		/** @type {NormalModuleCreateData['request']} */
		this.request = request;
		/** @type {NormalModuleCreateData['userRequest']} */
		this.userRequest = userRequest;
		/** @type {NormalModuleCreateData['rawRequest']} */
		this.rawRequest = rawRequest;
		/**
		 * The last composite identifier and the request, type and layer it was built from.
		 * @private
		 * @type {{ request: string, type: string, layer: string | null, identifier: string } | undefined}
		 */
		this._identifierCache = undefined;
		/**
		 * The last `libIdent` result with the context, user request and layer it came from.
		 * @private
		 * @type {{ context: string, userRequest: string, layer: string | null, ident: string } | undefined}
		 */
		this._libIdentCache = undefined;
		// Whether the loaders' result is kept as a Buffer; `AssetModule` applies the `binary` generator option
		/** @type {boolean} */
		this.binary = /^(?:asset|webassembly)\b/.test(type);
		/** @type {NormalModuleCreateData['parser'] | undefined} */
		this.parser = parser;
		/** @type {NormalModuleCreateData['parserOptions']} */
		this.parserOptions = parserOptions;
		/** @type {NormalModuleCreateData['generator'] | undefined} */
		this.generator = generator;
		/** @type {NormalModuleCreateData['generatorOptions']} */
		this.generatorOptions = generatorOptions;
		/** @type {NormalModuleCreateData['resource']} */
		this.resource = resource;
		/** @type {NormalModuleCreateData['resourceResolveData']} */
		this.resourceResolveData = resourceResolveData;
		/** @type {NormalModuleCreateData['matchResource']} */
		this.matchResource = matchResource;
		/** @type {NormalModuleCreateData['loaders']} */
		this.loaders = loaders;
		if (resolveOptions !== undefined) {
			// already declared in super class
			/** @type {NormalModuleCreateData['resolveOptions']} */
			this.resolveOptions = resolveOptions;
		}
		/** @type {NormalModuleCreateData['extractSourceMap']} */
		this.extractSourceMap = extractSourceMap;
		/** @type {boolean} */
		this.threads = threads;

		// Set by HotModuleReplacementPlugin via NormalModuleFactory's `module` hook
		/** @type {boolean} */
		this.hot = false;

		// Info from Build
		/** @type {Error | null} */
		this.error = null;
		/**
		 * @private
		 * @type {Source | null}
		 */
		this._source = null;
		// Set at build time; declared here so the instance shape is fixed at construction
		/**
		 * @private
		 * @type {PreparsedAst | null}
		 */
		this._ast = null;
		/**
		 * @private
		 * @type {Map<undefined | SourceType, number> | undefined}
		 */
		this._sourceSizes = undefined;
		/**
		 * @private
		 * @type {undefined | SourceTypes}
		 */
		this._sourceTypes = undefined;
		// Cache
		/**
		 * @private
		 * @type {BuildMeta}
		 */
		this._lastSuccessfulBuildMeta = {};
		/**
		 * @private
		 * @type {boolean}
		 */
		this._forceBuild = true;
		/**
		 * @type {boolean}
		 */
		this._isEvaluatingSideEffects = false;
		/**
		 * @type {WeakSet<ModuleGraph> | undefined}
		 */
		this._addedSideEffectsBailout = undefined;
		/**
		 * Memoizes the result of `getSideEffectsConnectionState`. The
		 * graph slot keys the cached value to the `ModuleGraph` it was
		 * computed against so stale values never leak across compilations
		 * - a walk that targets a different graph just overwrites both
		 * slots. Populated only for context-independent results (cycle-free
		 * or SCC-root modules; see `walkSideEffects`).
		 * @type {ModuleGraph | undefined}
		 */
		this._sideEffectsStateGraph = undefined;
		/** @type {ConnectionState | undefined} */
		this._sideEffectsStateValue = undefined;
	}

	/**
	 * Returns the unique identifier used to reference this module.
	 * @returns {string} a unique identifier of the module
	 */
	identifier() {
		const { type, request, layer } = this;
		if (layer === null && type === JAVASCRIPT_MODULE_TYPE_AUTO) return request;
		// WHY: sorts and cache keys call this per comparison; a fresh concatenation
		// each time allocates, and a new string object loses V8's cached hash.
		const cache = this._identifierCache;
		if (
			cache !== undefined &&
			cache.request === request &&
			cache.type === type &&
			cache.layer === layer
		) {
			return cache.identifier;
		}
		const identifier =
			layer === null ? `${type}|${request}` : `${type}|${request}|${layer}`;
		this._identifierCache = { request, type, layer, identifier };
		return identifier;
	}

	/**
	 * Returns a human-readable identifier for this module.
	 * @param {RequestShortener} requestShortener the request shortener
	 * @returns {string} a user readable identifier of the module
	 */
	readableIdentifier(requestShortener) {
		return /** @type {string} */ (requestShortener.shorten(this.userRequest));
	}

	/**
	 * @returns {string | null} return the resource path
	 */
	getResource() {
		return this.matchResource || this.resource;
	}

	/**
	 * Gets the library identifier.
	 * @param {LibIdentOptions} options options
	 * @returns {LibIdent | null} an identifier for library inclusion
	 */
	libIdent(options) {
		const { context } = options;
		const { userRequest, layer } = this;
		// WHY: module ids and chunk names ask for it every build; the shared cache
		// behind `contextify` costs three map lookups, this two comparisons.
		const cache = this._libIdentCache;
		if (
			cache !== undefined &&
			cache.context === context &&
			cache.userRequest === userRequest &&
			cache.layer === layer
		) {
			return cache.ident;
		}
		let ident = contextify(
			context,
			userRequest,
			options.associatedObjectForCache
		);
		if (layer) ident = `(${layer})/${ident}`;
		this._libIdentCache = { context, userRequest, layer, ident };
		return ident;
	}

	/**
	 * Returns the path used when matching this module against rule conditions.
	 * @returns {NameForCondition | null} absolute path which should be used for condition matching (usually the resource path)
	 */
	nameForCondition() {
		const resource = /** @type {string} */ (this.getResource());
		const idx = resource.indexOf("?");
		if (idx >= 0) return resource.slice(0, idx);
		return resource;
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
		const m = /** @type {NormalModule} */ (module);
		this.binary = m.binary;
		this.request = m.request;
		this.userRequest = m.userRequest;
		this.rawRequest = m.rawRequest;
		this.parser = m.parser;
		this.parserOptions = m.parserOptions;
		this.generator = m.generator;
		this.generatorOptions = m.generatorOptions;
		this.resource = m.resource;
		this.resourceResolveData = m.resourceResolveData;
		this.context = m.context;
		this.matchResource = m.matchResource;
		this.loaders = m.loaders;
		this.extractSourceMap = m.extractSourceMap;
		this.threads = m.threads;
		// Only an HMR build parses `module.hot` into dependencies, so a module cached
		// by a build of the other kind has to be parsed again.
		if (this.hot !== m.hot) {
			this.hot = m.hot;
			this.invalidateBuild();
		}
	}

	/**
	 * Assuming this module is in the cache. Remove internal references to allow freeing some memory.
	 */
	cleanupForCache() {
		// Make sure to cache types and sizes before cleanup when this module has been built
		// They are accessed by the stats and we don't want them to crash after cleanup
		// TODO in the next major release: reconsider this
		if (this.buildInfo) {
			if (this._sourceTypes === undefined) this.getSourceTypes();
			for (const type of /** @type {SourceTypes} */ (this._sourceTypes)) {
				this.size(type);
			}
			// the total size, which stats read without a source type
			this.size();
		}
		super.cleanupForCache();
		this.parser = undefined;
		this.parserOptions = undefined;
		this.generator = undefined;
		this.generatorOptions = undefined;
		// Drop the side-effects memoization so a long-lived module doesn't
		// strong-reference a stale `ModuleGraph`/`Compilation` for graphs
		// that never get re-queried with a fresh one.
		this._sideEffectsStateGraph = undefined;
		this._sideEffectsStateValue = undefined;
	}

	/**
	 * Releases the cached parser between incremental rebuilds so it doesn't keep
	 * the previous compilation alive.
	 * @param {boolean=} releaseGenerator release the generator too, which a reused graph restores
	 * @returns {void}
	 */
	_cleanupParserForCache(releaseGenerator) {
		this.parser = undefined;
		if (!releaseGenerator) return;
		// a held Stats of the previous build still reads the sizes, which only
		// a generator can tell
		if (this.buildInfo && this.generator) {
			if (this._sourceTypes === undefined) this.getSourceTypes();
			for (const type of /** @type {SourceTypes} */ (this._sourceTypes)) {
				this.size(type);
			}
			this.size();
		}
		this.generator = undefined;
		this._sideEffectsStateGraph = undefined;
		this._sideEffectsStateValue = undefined;
	}

	/**
	 * Re-acquire factory-derived helpers (parser/generator) for an incremental
	 * rebuild so this compilation's plugin hooks apply.
	 * @param {NormalModuleFactory} normalModuleFactory the normal module factory
	 * @returns {void}
	 */
	_restoreParserAndGenerator(normalModuleFactory) {
		this.parser = normalModuleFactory.getParser(this.type, this.parserOptions);
		this.generator = normalModuleFactory.getGenerator(
			this.type,
			this.generatorOptions
		);
	}

	/**
	 * Module should be unsafe cached. Get data that's needed for that.
	 * This data will be passed to restoreFromUnsafeCache later.
	 * @returns {UnsafeCacheData} cached data
	 */
	getUnsafeCacheData() {
		/** @type {UnsafeCacheData & { threads?: boolean }} */
		const data = super.getUnsafeCacheData();
		data.parserOptions = this.parserOptions;
		data.generatorOptions = this.generatorOptions;
		data.threads = this.threads;
		return data;
	}

	/**
	 * restore unsafe cache data
	 * @param {UnsafeCacheData} unsafeCacheData data from getUnsafeCacheData
	 * @param {NormalModuleFactory} normalModuleFactory the normal module factory handling the unsafe caching
	 */
	restoreFromUnsafeCache(unsafeCacheData, normalModuleFactory) {
		this._restoreFromUnsafeCache(unsafeCacheData, normalModuleFactory);
	}

	/**
	 * restore unsafe cache data
	 * @param {UnsafeCacheData} unsafeCacheData data from getUnsafeCacheData
	 * @param {NormalModuleFactory} normalModuleFactory the normal module factory handling the unsafe caching
	 */
	_restoreFromUnsafeCache(unsafeCacheData, normalModuleFactory) {
		/** @type {UnsafeCacheData & { threads?: boolean }} */
		const cacheData = unsafeCacheData;
		super._restoreFromUnsafeCache(cacheData, normalModuleFactory);
		this.parserOptions = cacheData.parserOptions;
		this.parser = normalModuleFactory.getParser(this.type, this.parserOptions);
		this.generatorOptions = cacheData.generatorOptions;
		this.generator = normalModuleFactory.getGenerator(
			this.type,
			this.generatorOptions
		);
		this.threads = Boolean(cacheData.threads);
		// we assume the generator behaves identically and keep cached sourceTypes/Sizes
	}

	/**
	 * @param {string} context the compilation context
	 * @param {string} name the asset name
	 * @param {string | Buffer} content the content
	 * @param {(string | RawSourceMap)=} sourceMap an optional source map
	 * @param {AssociatedObjectForCache=} associatedObjectForCache object for caching
	 * @returns {Source} the created source
	 */
	createSourceForAsset(
		context,
		name,
		content,
		sourceMap,
		associatedObjectForCache
	) {
		if (sourceMap) {
			if (
				typeof sourceMap === "string" &&
				(this.useSourceMap || this.useSimpleSourceMap)
			) {
				return new OriginalSource(
					content,
					contextifySourceUrl(context, sourceMap, associatedObjectForCache)
				);
			}

			if (this.useSourceMap) {
				return new SourceMapSource(
					content,
					name,
					contextifySourceMap(
						context,
						/** @type {RawSourceMap} */
						(sourceMap),
						associatedObjectForCache
					)
				);
			}
		}

		return new RawSource(content);
	}

	/**
	 * @private
	 * @template T
	 * @param {ResolverWithOptions} resolver a resolver
	 * @param {WebpackOptions} options webpack options
	 * @param {Compilation} compilation the compilation
	 * @param {InputFileSystem} fs file system from reading
	 * @param {NormalModuleCompilationHooks} hooks the hooks
	 * @returns {LoaderContext<T>} loader context
	 */
	_createLoaderContext(resolver, options, compilation, fs, hooks) {
		const { requestShortener } = compilation.runtimeTemplate;
		const getCurrentLoaderName = () => {
			const currentLoader = this.getCurrentLoader(
				/** @type {AnyLoaderContext} */
				(loaderContext)
			);
			if (!currentLoader) return "(not in loader scope)";
			return requestShortener.shorten(currentLoader.loader);
		};
		/**
		 * @returns {ResolveContext} resolve context
		 */
		const getResolveContext = () => ({
			fileDependencies: {
				add: (d) =>
					/** @type {AnyLoaderContext} */
					(loaderContext).addDependency(d)
			},
			contextDependencies: {
				add: (d) =>
					/** @type {AnyLoaderContext} */
					(loaderContext).addContextDependency(d)
			},
			missingDependencies: {
				add: (d) =>
					/** @type {AnyLoaderContext} */
					(loaderContext).addMissingDependency(d)
			}
		});
		const getAbsolutify = memoize(() =>
			absolutify.bindCache(compilation.compiler.root)
		);
		const getAbsolutifyInContext = memoize(() =>
			absolutify.bindContextCache(
				/** @type {string} */
				(this.context),
				compilation.compiler.root
			)
		);
		const getContextify = memoize(() =>
			contextify.bindCache(compilation.compiler.root)
		);
		const getContextifyInContext = memoize(() =>
			contextify.bindContextCache(
				/** @type {string} */
				(this.context),
				compilation.compiler.root
			)
		);
		const utils = {
			/**
			 * @param {string} context context
			 * @param {string} request request
			 * @returns {string} result
			 */
			absolutify: (context, request) =>
				context === this.context
					? getAbsolutifyInContext()(request)
					: getAbsolutify()(context, request),
			/**
			 * @param {string} context context
			 * @param {string} request request
			 * @returns {string} result
			 */
			contextify: (context, request) =>
				context === this.context
					? getContextifyInContext()(request)
					: getContextify()(context, request),
			/**
			 * @param {HashFunction=} type type
			 * @returns {Hash} hash
			 */
			createHash: (type) =>
				createHash(type || compilation.options.output.hashFunction)
		};
		/** @type {NormalModuleLoaderContext<T>} */
		const loaderContext = {
			version: 2,
			/** @type {LoaderContext<T>["getOptions"]} */
			getOptions: (
				/** @type {(Schema | (() => Schema))=} */ schema = undefined,
				/** @type {(ValidationErrorConfiguration | PrecompiledCheck<T>)=} */ configuration = undefined,
				/** @type {PrecompiledCheck<T>=} */ check = undefined
			) => {
				const loader = this.getCurrentLoader(
					/** @type {AnyLoaderContext} */
					(loaderContext)
				);

				// What the loader was given, then what a string of it parses to,
				// unchecked until validated as `T` below.
				/** @type {T | string | null | undefined | JsonValue | ParsedUrlQuery} */
				let options = /** @type {T | string | null | undefined} */ (
					/** @type {LoaderItem} */ (loader).options
				);

				if (typeof options === "string") {
					if (options.startsWith("{") && options.endsWith("}")) {
						try {
							options = parseJson(options);
						} catch (err) {
							throw new Error(
								`Cannot parse string options: ${
									/** @type {Error} */ (err).message
								}`,
								{ cause: err }
							);
						}
					} else {
						options = querystring.parse(options, "&", "=", {
							maxKeys: 0
						});
					}
				}

				if (options === null || options === undefined) {
					options = {};
				}

				if (schema && compilation.options.validate) {
					const parsed = options;
					/**
					 * @param {Schema | (() => Schema)} schema schema
					 * @returns {void}
					 */
					const validate = (schema) =>
						getValidateSchema()(
							schema,
							/** @type {T & ValidatedValue} */ (parsed),
							configuration,
							check,
							{
								name: "Loader",
								baseDataPath: "options"
							}
						);
					// a precompiled check is fast already and trusted by the loader,
					// so what it passes is not remembered as valid for the schema
					if (
						typeof configuration === "function" ||
						typeof check === "function"
					) {
						validate(schema);
					} else {
						getValidatedLoaderOptions().validateLoaderOptions(
							compilation,
							schema,
							parsed,
							validate
						);
					}
				}

				return /** @type {T} */ (options);
			},
			/** @type {LoaderContext<T>["emitWarning"]} */
			emitWarning: (warning) => {
				this.addWarning(
					new (getModuleWarning())(toError(warning), {
						from: getCurrentLoaderName()
					})
				);
			},
			/** @type {LoaderContext<T>["emitError"]} */
			emitError: (error) => {
				this.addError(
					new (getModuleError())(toError(error), {
						from: getCurrentLoaderName()
					})
				);
			},
			/** @type {LoaderContext<T>["getLogger"]} */
			getLogger: (name) => {
				const currentLoader = this.getCurrentLoader(
					/** @type {AnyLoaderContext} */
					(loaderContext)
				);
				return compilation.getLogger(() =>
					[currentLoader && currentLoader.loader, name, this.identifier()]
						.filter(Boolean)
						.join("|")
				);
			},
			/** @type {LoaderContext<T>["resolve"]} */
			resolve(context, request, callback) {
				resolver.resolve({}, context, request, getResolveContext(), callback);
			},
			/** @type {LoaderContext<T>["getResolve"]} */
			getResolve(options) {
				const child = options ? resolver.withOptions(options) : resolver;
				return /** @type {ReturnType<NormalModuleLoaderContext<T>["getResolve"]>} */ (
					(context, request, callback) => {
						if (callback) {
							child.resolve(
								{},
								context,
								request,
								getResolveContext(),
								callback
							);
						} else {
							return new Promise((resolve, reject) => {
								child.resolve(
									{},
									context,
									request,
									getResolveContext(),
									(err, result) => {
										if (err) reject(err);
										else resolve(result);
									}
								);
							});
						}
					}
				);
			},
			/** @type {LoaderContext<T>["emitFile"]} */
			emitFile: (name, content, sourceMap, assetInfo) => {
				const buildInfo = /** @type {NormalModuleBuildInfo} */ (this.buildInfo);

				if (!buildInfo.assets) {
					buildInfo.assets = Object.create(null);
					buildInfo.assetsInfo = new Map();
				}

				const assets =
					/** @type {NonNullable<KnownBuildInfo["assets"]>} */
					(buildInfo.assets);
				const assetsInfo =
					/** @type {NonNullable<KnownBuildInfo["assetsInfo"]>} */
					(buildInfo.assetsInfo);

				assets[name] = this.createSourceForAsset(
					options.context,
					name,
					content,
					sourceMap,
					compilation.compiler.root
				);
				assetsInfo.set(name, assetInfo);
			},
			addBuildDependency: (dep) => {
				const buildInfo = /** @type {NormalModuleBuildInfo} */ (this.buildInfo);

				if (buildInfo.buildDependencies === undefined) {
					buildInfo.buildDependencies = new LazySet();
				}
				buildInfo.buildDependencies.add(dep);
			},
			utils,
			rootContext: options.context,
			webpack: true,
			sourceMap: Boolean(this.useSourceMap),
			mode: options.mode || "production",
			hashFunction: options.output.hashFunction,
			hashDigest: options.output.hashDigest,
			hashDigestLength: options.output.hashDigestLength,
			hashSalt: options.output.hashSalt,
			_module: this,
			_compilation: compilation,
			_compiler: compilation.compiler,
			fs
		};

		Object.assign(loaderContext, options.loader);
		createLoaderContext(loaderContext);

		hooks.loader.call(
			/** @type {AnyLoaderContext} */
			(loaderContext),
			this
		);

		return /** @type {AnyLoaderContext} */ (loaderContext);
	}

	/**
	 * @param {AnyLoaderContext} loaderContext loader context
	 * @param {number} index index
	 * @returns {LoaderItem | null} loader
	 */
	getCurrentLoader(loaderContext, index = loaderContext.loaderIndex) {
		if (
			this.loaders &&
			this.loaders.length &&
			index < this.loaders.length &&
			index >= 0 &&
			this.loaders[index]
		) {
			return this.loaders[index];
		}
		return null;
	}

	/**
	 * @param {string} context the compilation context
	 * @param {string | Buffer} content the content
	 * @param {(string | RawSourceMap | null)=} sourceMap an optional source map
	 * @param {AssociatedObjectForCache=} associatedObjectForCache object for caching
	 * @returns {Source} the created source
	 */
	createSource(context, content, sourceMap, associatedObjectForCache) {
		if (Buffer.isBuffer(content)) {
			return new RawSource(content);
		}

		// if there is no identifier return raw source
		if (!this.identifier) {
			return new RawSource(content);
		}

		// from here on we assume we have an identifier
		const identifier = this.identifier();

		if (this.useSourceMap && sourceMap) {
			return new SourceMapSource(
				content,
				contextifySourceUrl(context, identifier, associatedObjectForCache),
				contextifySourceMap(context, sourceMap, associatedObjectForCache)
			);
		}

		if (this.useSourceMap || this.useSimpleSourceMap) {
			return new OriginalSource(
				content,
				contextifySourceUrl(context, identifier, associatedObjectForCache)
			);
		}

		return new RawSource(content);
	}

	/**
	 * @param {WebpackOptions} options webpack options
	 * @param {Compilation} compilation the compilation
	 * @param {ResolverWithOptions} resolver the resolver
	 * @param {InputFileSystem} fs the file system
	 * @param {NormalModuleCompilationHooks} hooks the hooks
	 * @param {BuildCallback} callback callback function
	 * @returns {void}
	 */
	_doBuild(options, compilation, resolver, fs, hooks, callback) {
		/** @type {AnyLoaderContext} */
		const loaderContext = this._createLoaderContext(
			resolver,
			options,
			compilation,
			fs,
			hooks
		);

		/**
		 * @param {Error | null} err err
		 * @param {(LoaderResultArgs | null)=} result_ result
		 * @returns {void}
		 */
		const processResult = (err, result_) => {
			if (err) {
				const currentLoader = this.getCurrentLoader(loaderContext);
				const error = new (getModuleBuildError())(toError(err), {
					from:
						currentLoader &&
						compilation.runtimeTemplate.requestShortener.shorten(
							currentLoader.loader
						)
				});
				return callback(error);
			}
			hooks.processResult.callAsync(
				/** @type {Result} */
				(result_),
				this,
				(hookErr, hookResult) => {
					if (hookErr) {
						// Named, so a tap's failure is not read as a loader's.
						return callback(
							new (getModuleBuildError())(toError(hookErr), {
								from: "processResult hook"
							})
						);
					}

					finishResult(/** @type {Result} */ (hookResult));
				}
			);
		};

		/**
		 * @param {Result} result the result the hook settled on
		 * @returns {void}
		 */
		const finishResult = (result) => {
			const source = result[0];
			const sourceMap = result.length >= 1 ? result[1] : null;
			const extraInfo = result.length >= 2 ? result[2] : null;

			if (!Buffer.isBuffer(source) && typeof source !== "string") {
				const currentLoader = this.getCurrentLoader(loaderContext, 0);
				const err = new Error(
					`Final loader (${
						currentLoader
							? compilation.runtimeTemplate.requestShortener.shorten(
									currentLoader.loader
								)
							: "unknown"
					}) didn't return a Buffer or String`
				);
				const error = new (getModuleBuildError())(err);
				return callback(error);
			}

			this._source = this.createSource(
				options.context,
				this.binary ? asBuffer(source) : asString(source),
				sourceMap,
				compilation.compiler.root
			);
			if (this._sourceSizes !== undefined) this._sourceSizes.clear();
			/** @type {PreparsedAst | null} */
			this._ast =
				typeof extraInfo === "object" &&
				extraInfo !== null &&
				extraInfo.webpackAST !== undefined
					? extraInfo.webpackAST
					: null;
			return callback();
		};

		const buildInfo = /** @type {NormalModuleBuildInfo} */ (this.buildInfo);

		buildInfo.fileDependencies = new LazySet();
		buildInfo.contextDependencies = new LazySet();
		buildInfo.missingDependencies = new LazySet();
		buildInfo.cacheable = true;

		try {
			hooks.beforeLoaders.call(this.loaders, this, loaderContext);
		} catch (err) {
			processResult(/** @type {Error} */ (err));
			return;
		}

		if (this.loaders.length > 0) {
			/** @type {NormalModuleBuildInfo} */
			(this.buildInfo).buildDependencies = new LazySet();
		}

		/**
		 * @param {Error | LoaderError | null | undefined} err error
		 * @param {LoaderResult | null | undefined} result loader-runner result
		 * @returns {void}
		 */
		const finishLoaders = (err, result) => {
			const buildInfo = /** @type {NormalModuleBuildInfo} */ (this.buildInfo);
			const fileDependencies =
				/** @type {NonNullable<KnownNormalModuleBuildInfo["fileDependencies"]>} */
				(buildInfo.fileDependencies);
			const contextDependencies =
				/** @type {NonNullable<KnownNormalModuleBuildInfo["contextDependencies"]>} */
				(buildInfo.contextDependencies);
			const missingDependencies =
				/** @type {NonNullable<KnownNormalModuleBuildInfo["missingDependencies"]>} */
				(buildInfo.missingDependencies);
			const loaderState = getLoaderState(loaderContext);
			/** @type {LoaderError | undefined} */
			const loaderError = err || undefined;

			// Cleanup loaderContext to avoid leaking memory in ICs
			loaderContext._compilation =
				loaderContext._compiler =
				loaderContext._module =
				loaderContext.fs =
					/** @type {never} */
					(undefined);

			if (!result) {
				buildInfo.cacheable = false;
				if (loaderState !== undefined) {
					fileDependencies.addAll(loaderState.fileDependencies);
					contextDependencies.addAll(loaderState.contextDependencies);
					missingDependencies.addAll(loaderState.missingDependencies);
				}
				if (loaderError !== undefined) {
					fileDependencies.addAll(loaderError.fileDependencies || []);
					contextDependencies.addAll(loaderError.contextDependencies || []);
					missingDependencies.addAll(loaderError.missingDependencies || []);
					if (
						loaderError.buildDependencies !== undefined &&
						buildInfo.buildDependencies !== undefined
					) {
						buildInfo.buildDependencies.addAll(loaderError.buildDependencies);
					}
					const reasons = [
						...(loaderState === undefined
							? []
							: loaderState.notCacheableReasons),
						...(loaderError.notCacheableReasons || [])
					];
					if (reasons.length > 0) {
						getBuildDiagnostics(buildInfo).notCacheableReasons = [
							...new Set(reasons)
						];
					}
				}
				if (
					loaderError !== undefined &&
					typeof loaderError.loaderIndex === "number"
				) {
					loaderContext.loaderIndex = loaderError.loaderIndex;
				}
				return processResult(
					err || new Error("No result from loader-runner processing"),
					null
				);
			}

			fileDependencies.addAll(result.fileDependencies);
			contextDependencies.addAll(result.contextDependencies);
			missingDependencies.addAll(result.missingDependencies);
			if (loaderState !== undefined) {
				fileDependencies.addAll(loaderState.fileDependencies);
				contextDependencies.addAll(loaderState.contextDependencies);
				missingDependencies.addAll(loaderState.missingDependencies);
			}
			for (const loader of this.loaders) {
				const buildDependencies =
					/** @type {NonNullable<KnownNormalModuleBuildInfo["buildDependencies"]>} */
					(buildInfo.buildDependencies);

				buildDependencies.add(loader.loader);
			}
			if (result.buildDependencies) {
				const buildDependencies = buildInfo.buildDependencies;
				if (buildDependencies) {
					buildDependencies.addAll(result.buildDependencies);
				}
			}
			buildInfo.cacheable =
				buildInfo.cacheable &&
				(loaderState === undefined || loaderState.cacheable) &&
				result.cacheable;
			const notCacheableReasons = [
				...new Set([
					...(loaderState === undefined ? [] : loaderState.notCacheableReasons),
					...(result.notCacheableReasons || [])
				])
			];
			if (notCacheableReasons.length > 0) {
				getBuildDiagnostics(buildInfo).notCacheableReasons =
					notCacheableReasons;
			}
			processResult(err || null, result.result || null);
		};

		/** @type {LoaderJobArgs} */
		const args = {
			compilation,
			options,
			fs,
			hooks,
			loaderContext,
			resolver,
			runLocal: runLoaderJobLocally,
			finishLoaders
		};

		// A plugin may run the chain elsewhere (`LoaderThreadsPlugin` on a
		// thread) and finish the build through `args.finishLoaders`
		if (hooks.runLoaders.call(this, args) === true) return;

		runLoaderJobLocally(this, args);
	}

	/**
	 * Marks the module as failed, so what it generates says so. A tap or a
	 * loader may fail with anything, and what reads the failure expects an error.
	 * @param {ThrownValue=} error what the module failed with
	 * @returns {void}
	 */
	markModuleAsErrored(error) {
		// Restore build meta from successful build to keep importing state
		this.buildMeta = { ...this._lastSuccessfulBuildMeta };
		this.error = toError(error);
		this.addError(this.error);
	}

	/**
	 * An absolute path string is a prefix of `content`; a relative one is a glob
	 * matched against the resource path, without loaders and query.
	 * @param {string | RegExp | NoParseFn} rule rule
	 * @param {string} content content
	 * @returns {boolean} result
	 */
	applyNoParseRule(rule, content) {
		if (typeof rule === "string") {
			if (ABSOLUTE_PATH_REGEXP.test(rule)) return content.startsWith(rule);
			let match = noParseGlobMatchers.get(rule);
			if (match === undefined) {
				const matcher = getCreatePathGlobMatcher()(rule);
				if (matcher === null) {
					throw new Error(`Invalid glob pattern in module.noParse: ${rule}`);
				}
				match = matcher;
				noParseGlobMatchers.set(rule, match);
			}
			return match(parseResource(this.resource).path);
		}

		if (typeof rule === "function") {
			return rule(content);
		}
		// we assume rule is a regexp
		return testRegExp(rule, content);
	}

	/**
	 * @param {undefined | NoParse} noParseRule no parse rule
	 * @param {string} request request
	 * @returns {boolean} check if module should not be parsed, returns "true" if the module should !not! be parsed, returns "false" if the module !must! be parsed
	 */
	shouldPreventParsing(noParseRule, request) {
		// if no noParseRule exists, return false
		// the module !must! be parsed.
		if (!noParseRule) {
			return false;
		}

		// we only have one rule to check
		if (!Array.isArray(noParseRule)) {
			// returns "true" if the module is !not! to be parsed
			return this.applyNoParseRule(noParseRule, request);
		}

		for (let i = 0; i < noParseRule.length; i++) {
			const rule = noParseRule[i];
			// early exit on first truthy match
			// this module is !not! to be parsed
			if (this.applyNoParseRule(rule, request)) {
				return true;
			}
		}
		// no match found, so this module !should! be parsed
		return false;
	}

	/**
	 * @param {Compilation} compilation compilation
	 * @private
	 */
	_initBuildHash(compilation) {
		const hash = createHash(compilation.options.output.hashFunction);
		if (this._source) {
			hash.update("source");
			this._source.updateHash(hash);
			// WHY: hashing reads the bytes, so the source now holds its content
			// as a string and as a buffer. Dropping one is only a win where the
			// buffer is the copy: a map-carrying source keeps the buffer and
			// drops the string, which the generator then rebuilds.
			// Feature-detected, since `clearCache` landed in webpack-sources 3.5.
			if (
				!this.useSourceMap &&
				!this.useSimpleSourceMap &&
				typeof this._source.clearCache === "function"
			) {
				this._source.clearCache(CLEAR_SOURCE_COPIES);
			}
		}
		hash.update("meta");
		hash.update(JSON.stringify(this.buildMeta));
		/** @type {NormalModuleBuildInfo} */
		(this.buildInfo).hash = hash.digest("hex");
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
		this._forceBuild = false;
		this._source = null;
		if (this._sourceSizes !== undefined) this._sourceSizes.clear();
		this._sourceTypes = undefined;
		this._ast = null;
		this.error = null;
		this.clearWarningsAndErrors();
		this.clearDependenciesAndBlocks();
		this.buildMeta = {
			exportsType: undefined,
			defaultObject: undefined,
			strictHarmonyModule: undefined,
			async: undefined
		};
		this.buildInfo = {
			cacheable: false,
			parsed: true,
			fileDependencies: undefined,
			contextDependencies: undefined,
			missingDependencies: undefined,
			buildDependencies: undefined,
			valueDependencies: undefined,
			hash: undefined,
			assets: undefined,
			assetsInfo: undefined,
			snapshot: undefined,
			strict: undefined,
			exportsArgument: undefined,
			moduleArgument: undefined,
			topLevelDeclarations: undefined,
			pureFunctions: undefined,
			inlineExports: undefined,
			moduleConcatenationBailout: undefined,
			moduleConcatenationRootBailout: undefined,
			diagnostics: undefined,
			needCreateRequire: undefined
		};

		const startTime = compilation.compiler.fsStartTime || Date.now();

		const hooks = NormalModule.getCompilationHooks(compilation);

		return this._doBuild(options, compilation, resolver, fs, hooks, (err) => {
			// if we have an error mark module as failed and exit
			if (err) {
				this.markModuleAsErrored(err);
				this._initBuildHash(compilation);
				return callback();
			}

			/**
			 * @param {Error} e error
			 * @returns {void}
			 */
			const handleParseError = (e) => {
				const source = /** @type {Source} */ (this._source).source();
				const loaders = this.loaders.map((item) =>
					contextify(options.context, item.loader, compilation.compiler.root)
				);
				const error = new (getModuleParseError())(
					source,
					e,
					loaders,
					this.type
				);
				this.markModuleAsErrored(error);
				this._initBuildHash(compilation);
				return callback();
			};

			const handleParseResult = () => {
				this.dependencies.sort(
					concatComparators(
						Dependency.compareLocations,
						keepOriginalOrder(this.dependencies)
					)
				);
				sortWithSourceOrder(this.dependencies, new WeakMap());
				this._initBuildHash(compilation);
				this._lastSuccessfulBuildMeta =
					/** @type {BuildMeta} */
					(this.buildMeta);
				return handleBuildDone();
			};

			const handleBuildDone = () => {
				try {
					hooks.beforeSnapshot.call(this);
				} catch (err) {
					this.markModuleAsErrored(err);
					return callback();
				}

				const snapshotOptions = compilation.options.snapshot.module;
				const { cacheable } = /** @type {NormalModuleBuildInfo} */ (
					this.buildInfo
				);
				if (!cacheable || !snapshotOptions) {
					return callback();
				}
				// add warning for all non-absolute paths in fileDependencies, etc
				// This makes it easier to find problems with watching and/or caching
				/** @type {undefined | Set<string>} */
				let nonAbsoluteDependencies;
				/**
				 * @param {FileSystemDependencies} deps deps
				 */
				const checkDependencies = (deps) => {
					for (const dep of deps) {
						if (!ABSOLUTE_PATH_REGEXP.test(dep)) {
							if (nonAbsoluteDependencies === undefined) {
								nonAbsoluteDependencies = new Set();
							}
							nonAbsoluteDependencies.add(dep);
							deps.delete(dep);
							try {
								const depWithoutGlob = dep.replace(/[\\/]?\*.*$/, "");
								const absolute = join(
									compilation.fileSystemInfo.fs,
									/** @type {string} */
									(this.context),
									depWithoutGlob
								);
								if (absolute !== dep && ABSOLUTE_PATH_REGEXP.test(absolute)) {
									(depWithoutGlob !== dep
										? /** @type {NonNullable<KnownNormalModuleBuildInfo["contextDependencies"]>} */
											(
												/** @type {NormalModuleBuildInfo} */
												(this.buildInfo).contextDependencies
											)
										: deps
									).add(absolute);
								}
							} catch (_err) {
								// ignore
							}
						}
					}
				};
				const buildInfo = /** @type {NormalModuleBuildInfo} */ (this.buildInfo);
				const fileDependencies =
					/** @type {NonNullable<KnownNormalModuleBuildInfo["fileDependencies"]>} */
					(buildInfo.fileDependencies);
				const contextDependencies =
					/** @type {NonNullable<KnownNormalModuleBuildInfo["contextDependencies"]>} */
					(buildInfo.contextDependencies);
				const missingDependencies =
					/** @type {NonNullable<KnownNormalModuleBuildInfo["missingDependencies"]>} */
					(buildInfo.missingDependencies);
				checkDependencies(fileDependencies);
				checkDependencies(missingDependencies);
				checkDependencies(contextDependencies);
				if (nonAbsoluteDependencies !== undefined) {
					const InvalidDependenciesModuleWarning =
						getInvalidDependenciesModuleWarning();
					this.addWarning(
						new InvalidDependenciesModuleWarning(this, nonAbsoluteDependencies)
					);
				}
				// convert file/context/missingDependencies into filesystem snapshot
				compilation.fileSystemInfo.createSnapshot(
					startTime,
					fileDependencies,
					contextDependencies,
					missingDependencies,
					snapshotOptions,
					(err, snapshot) => {
						if (err) {
							this.markModuleAsErrored(err);
							return;
						}
						buildInfo.fileDependencies = undefined;
						buildInfo.contextDependencies = undefined;
						buildInfo.missingDependencies = undefined;
						buildInfo.snapshot = snapshot;
						return callback();
					}
				);
			};

			hooks.beforeParse.callAsync(this, (err) => {
				if (err) {
					this.markModuleAsErrored(err);
					this._initBuildHash(compilation);
					return callback();
				}

				// check if this module should !not! be parsed.
				// if so, exit here;
				const noParseRule = options.module && options.module.noParse;
				/** @type {boolean} */
				let preventParsing;
				try {
					preventParsing = this.shouldPreventParsing(noParseRule, this.request);
				} catch (err_) {
					this.markModuleAsErrored(err_);
					this._initBuildHash(compilation);
					return callback();
				}
				if (preventParsing) {
					// We assume that we need module and exports
					/** @type {NormalModuleBuildInfo} */
					(this.buildInfo).parsed = false;
					this._initBuildHash(compilation);
					return handleBuildDone();
				}

				/** @type {ReturnType<Parser["parse"]>} */
				let result;
				try {
					const source = /** @type {Source} */ (this._source).source();
					result = /** @type {Parser} */ (this.parser).parse(
						this._ast || source,
						{
							// TODO in the next major release: remove the prototype, it only
							// carries the deprecated spellings of three of these
							__proto__: DEPRECATED_PARSER_STATE_ALIASES,
							source,
							current: this,
							// build info and build meta are set at the start of build()
							module: /** @type {Built<NormalModule>} */ (this),
							compilation,
							options,
							esmNamedExports: undefined,
							esmStarExports: undefined,
							lastESMImportOrder: undefined,
							localModules: undefined
						}
					);
				} catch (parseErr) {
					handleParseError(/** @type {Error} */ (parseErr));
					return;
				}
				// A sync parser returns its state (some custom ones return nothing);
				// only an async one pays for a promise.
				if (result && typeof result.then === "function") {
					/** @type {Promise<ParserState>} */
					(result).then(handleParseResult, handleParseError);
					return;
				}
				handleParseResult();
			});
		});
	}

	/**
	 * Returns the reason this module cannot be concatenated, when one exists.
	 * @this {Built<NormalModule>}
	 * @param {ConcatenationBailoutReasonContext} context context
	 * @returns {string | undefined} reason why this module can't be concatenated, undefined when it can be concatenated
	 */
	getConcatenationBailoutReason(context) {
		return /** @type {Generator} */ (
			this.generator
		).getConcatenationBailoutReason(this, context);
	}

	/**
	 * Gets side effects connection state.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ConnectionState} how this module should be connected to referencing modules when consumed for side-effects only
	 */
	getSideEffectsConnectionState(moduleGraph) {
		const state = getSideEffectsState(this, moduleGraph);
		if (state !== undefined) return state;
		// Each call owns its Tarjan bookkeeping; re-entrant calls (e.g.
		// `ConcatenatedModule.getSideEffectsConnectionState` delegating back
		// through here) can't clobber the outer walk.
		return walkSideEffects(this, moduleGraph);
	}

	/**
	 * Returns the source types this module can generate.
	 * @returns {SourceTypes} types available (do not mutate)
	 */
	getSourceTypes() {
		if (this._sourceTypes === undefined) {
			this._sourceTypes = /** @type {Generator} */ (this.generator).getTypes(
				this
			);
		}
		return this._sourceTypes;
	}

	/**
	 * Freshly recomputed source types when they depend on incoming connections, for chunk-graph cache invalidation; undefined otherwise. #20800
	 * @returns {SourceTypes | undefined} source types or undefined
	 */
	getReferencedSourceTypes() {
		const generator = /** @type {Generator} */ (this.generator);
		// Bypass the _sourceTypes cache: it may be stale when the module is not rebuilt.
		return generator.getTypesDependOnIncomingConnections()
			? generator.getTypes(this)
			: undefined;
	}

	/**
	 * Keys the ids of the other modules the generated code is written with, for chunk-graph cache invalidation: one it reaches only through others can change while its references stay.
	 * @param {ChunkGraph} chunkGraph chunk graph
	 * @returns {string | undefined} the key, or undefined when only the direct references matter
	 */
	getReferencedModuleIdsKey(chunkGraph) {
		return /** @type {Generator} */ (this.generator).getReferencedModuleIdsKey(
			this,
			chunkGraph
		);
	}

	/**
	 * Generates code and runtime requirements for this module.
	 * @this {Built<NormalModule>}
	 * @param {CodeGenerationContext} context context for code generation
	 * @returns {CodeGenerationResult} result
	 */
	codeGeneration(context) {
		return /** @type {CodeGenerationResult} */ (this._generate(context, false));
	}

	/**
	 * Generates code like `codeGeneration`, or returns a promise of a function
	 * that finishes the result when a generator answers with a promise.
	 * @this {Built<NormalModule>}
	 * @param {CodeGenerationContext} context context for code generation
	 * @returns {CodeGenerationResult | Promise<() => CodeGenerationResult>} the result, or a promise of a function that finishes it
	 */
	deferrableCodeGeneration(context) {
		// A subclass or plugin that replaced `codeGeneration` keeps being called.
		if (this.codeGeneration !== NormalModule.prototype.codeGeneration) {
			return this.codeGeneration(context);
		}
		return this._generate(context, true);
	}

	/**
	 * Generates the sources of every source type, waiting for those a generator answers with a promise when `deferrable`.
	 * @this {Built<NormalModule>}
	 * @param {CodeGenerationContext} context context for code generation
	 * @param {boolean} deferrable whether a generator may answer with a promise
	 * @returns {CodeGenerationResult | Promise<() => CodeGenerationResult>} the result, or a promise of a function that finishes it
	 */
	_generate(context, deferrable) {
		const {
			dependencyTemplates,
			runtimeTemplate,
			moduleGraph,
			chunkGraph,
			runtime,
			concatenationScope,
			codeGenerationResults,
			sourceTypes
		} = context;
		/** @type {RuntimeRequirements} */
		const runtimeRequirements = new Set();

		const { parsed } = this.buildInfo;

		if (!parsed) {
			runtimeRequirements.add(RuntimeGlobals.module);
			runtimeRequirements.add(RuntimeGlobals.exports);
			runtimeRequirements.add(RuntimeGlobals.thisAsExports);
		}

		/** @type {CodeGenerationResult} */
		const resultEntry = {
			sources: new Map(),
			runtimeRequirements,
			data: undefined,
			hash: undefined
		};

		const getData = () => {
			if (resultEntry.data === undefined) resultEntry.data = new Map();
			return resultEntry.data;
		};

		/** @type {Map<SourceType, Promise<Source | null>> | undefined} */
		let pending;

		for (const type of sourceTypes || chunkGraph.getModuleSourceTypes(this)) {
			// TODO in the next major release: make generateError required
			const generator =
				/** @type {Generator & { generateError?: GenerateErrorFn }} */
				(this.generator);
			const source = this.error
				? generator.generateError
					? generator.generateError(this.error, this, {
							dependencyTemplates,
							runtimeTemplate,
							moduleGraph,
							chunkGraph,
							runtimeRequirements,
							runtime,
							concatenationScope,
							codeGenerationResults,
							getData,
							type
						})
					: new RawSource(
							getGenerator().throwBuildErrorCode(
								this.error,
								undefined,
								runtimeTemplate.requestShortener
							)
						)
				: generator.generate(this, {
						dependencyTemplates,
						runtimeTemplate,
						moduleGraph,
						chunkGraph,
						runtimeRequirements,
						runtime,
						concatenationScope,
						codeGenerationResults,
						getData,
						type
					});

			if (source instanceof Promise) {
				// Handled at once: a throw before `Promise.all` below, or the refusal
				// next, would otherwise leave its rejection unhandled.
				source.catch(ignoreRejection);
				if (!deferrable) {
					throw new Error(
						`The generator of ${this.type} module answered the "${type}" source type with a promise, where code generation is synchronous (e.g. inside a concatenated module).`
					);
				}
				if (pending === undefined) pending = new Map();
				pending.set(type, source);
			} else if (source) {
				resultEntry.sources.set(type, new CachedSource(source));
			}
		}

		if (pending === undefined) return resultEntry;
		const pendingTypes = [...pending.keys()];
		return Promise.all(pending.values()).then((sources) => () => {
			for (let i = 0; i < pendingTypes.length; i++) {
				const source = sources[i];
				if (source) {
					const cached = new CachedSource(source);
					runtimeTemplate.recordAnalyzableDemandOf(cached);
					resultEntry.sources.set(pendingTypes[i], cached);
				}
			}
			return resultEntry;
		});
	}

	/**
	 * Gets the original source.
	 * @returns {Source | null} the original source for the module before webpack transformation
	 */
	originalSource() {
		return this._source;
	}

	/**
	 * Replaces the original source with content a parser transformed before parsing
	 * it, so the generator renders what the dependency ranges index.
	 * @param {string | Buffer} content the transformed content
	 * @param {Compilation} compilation the compilation
	 * @returns {void}
	 */
	replaceOriginalSource(content, compilation) {
		this._source = this.createSource(
			compilation.options.context,
			content,
			null,
			compilation.compiler.root
		);
		if (this._sourceSizes !== undefined) this._sourceSizes.clear();
	}

	/**
	 * Invalidates the cached state associated with this value.
	 * @returns {void}
	 */
	invalidateBuild() {
		this._forceBuild = true;
	}

	/**
	 * Checks whether the module needs to be rebuilt for the current build state.
	 * @param {NeedBuildContext} context context info
	 * @param {NeedBuildCallback} callback callback function, returns true, if the module needs a rebuild
	 * @returns {void}
	 */
	needBuild(context, callback) {
		const { fileSystemInfo, compilation, valueCacheVersions } = context;
		// build if enforced
		if (this._forceBuild) return callback(null, true);

		// always try to build in case of an error
		if (this.error) return callback(null, true);

		const { cacheable, snapshot, valueDependencies } =
			/** @type {NormalModuleBuildInfo} */ (this.buildInfo);

		// always build when module is not cacheable
		if (!cacheable) return callback(null, true);

		// build when there is no snapshot to check
		if (!snapshot) return callback(null, true);

		// build when valueDependencies have changed
		if (valueDependencies) {
			if (!valueCacheVersions) return callback(null, true);
			for (const [key, value] of valueDependencies) {
				if (value === undefined) return callback(null, true);
				const current = valueCacheVersions.get(key);
				if (
					value !== current &&
					(typeof value === "string" ||
						typeof current === "string" ||
						current === undefined ||
						!isSubset(value, current))
				) {
					return callback(null, true);
				}
			}
		}

		// check snapshot for validity
		fileSystemInfo.checkSnapshotValid(snapshot, (err, valid) => {
			if (err) return callback(err);
			if (!valid) return callback(null, true);
			const hooks = NormalModule.getCompilationHooks(compilation);
			hooks.needBuild.callAsync(this, context, (err, needBuild) => {
				if (err) {
					return callback(
						HookWebpackError.makeWebpackError(
							err,
							"NormalModule.getCompilationHooks().needBuild"
						)
					);
				}
				callback(null, Boolean(needBuild));
			});
		});
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {string=} type the source type for which the size should be estimated
	 * @returns {number} the estimated size of the module (must be non-zero)
	 */
	size(type) {
		const cachedSize =
			this._sourceSizes === undefined ? undefined : this._sourceSizes.get(type);
		if (cachedSize !== undefined) {
			return cachedSize;
		}
		const size = Math.max(
			1,
			/** @type {Generator} */ (this.generator).getSize(this, type)
		);
		if (this._sourceSizes === undefined) {
			this._sourceSizes = new Map();
		}
		this._sourceSizes.set(type, size);
		return size;
	}

	/**
	 * Adds the provided file dependencies to the module.
	 * @param {FileSystemDependencies} fileDependencies set where file dependencies are added to
	 * @param {FileSystemDependencies} contextDependencies set where context dependencies are added to
	 * @param {FileSystemDependencies} missingDependencies set where missing dependencies are added to
	 * @param {FileSystemDependencies} buildDependencies set where build dependencies are added to
	 */
	addCacheDependencies(
		fileDependencies,
		contextDependencies,
		missingDependencies,
		buildDependencies
	) {
		const { snapshot, buildDependencies: buildDeps } =
			/** @type {NormalModuleBuildInfo} */ (this.buildInfo);
		if (snapshot) {
			fileDependencies.addAll(snapshot.getFileIterable());
			contextDependencies.addAll(snapshot.getContextIterable());
			missingDependencies.addAll(snapshot.getMissingIterable());
		} else {
			const {
				fileDependencies: fileDeps,
				contextDependencies: contextDeps,
				missingDependencies: missingDeps
			} = /** @type {NormalModuleBuildInfo} */ (this.buildInfo);
			if (fileDeps !== undefined) fileDependencies.addAll(fileDeps);
			if (contextDeps !== undefined) contextDependencies.addAll(contextDeps);
			if (missingDeps !== undefined) missingDependencies.addAll(missingDeps);
		}
		if (buildDeps !== undefined) {
			buildDependencies.addAll(buildDeps);
		}
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash the hash used to track dependencies
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		const buildInfo = /** @type {NormalModuleBuildInfo} */ (this.buildInfo);
		hash.update(
			/** @type {string} */
			(buildInfo.hash)
		);
		// Recompute the source types, so a change in the incoming connections reaches
		// the hash and invalidates the code-generation cache.
		// https://github.com/webpack/webpack/issues/20800
		this._sourceTypes = undefined;
		for (const type of this.getSourceTypes()) {
			hash.update(type);
		}
		// HMR changes the emitted `import()` form, and the persistent cache is shared
		// between builds with and without it.
		if (this.hot) hash.update("hot");
		/** @type {Generator} */
		(this.generator).updateHash(hash, {
			module: this,
			...context
		});
		super.updateHash(hash, context);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		const { write } = context;
		// deserialize
		write(this._source);
		write(this.error);
		write(this._lastSuccessfulBuildMeta);
		write(this._forceBuild);
		write(this.hot);
		write(this.threads);
		super.serialize(context);
	}

	/**
	 * @param {ObjectDeserializerContext} context context
	 * @returns {NormalModule} module
	 */
	static deserialize(context) {
		// `new this` so subclasses without extra constructor options inherit this method
		const obj = new this(
			// the rest is restored by `deserialize` and `updateCacheModule`
			/** @type {NormalModuleCreateData} */ ({
				type: "",
				resource: "",
				context: ""
			})
		);
		obj.deserialize(context);
		return obj;
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		// This class reads its fields before its base class does.
		const c0 =
			/** @type {ObjectDeserializerContext<[NormalModule["_source"], NormalModule["error"], NormalModule["_lastSuccessfulBuildMeta"], NormalModule["_forceBuild"], NormalModule["hot"], ...ComplexSerializableType[]]>} */
			(context);
		this._source = c0.read();
		const c1 = c0.rest;
		this.error = c1.read();
		const c2 = c1.rest;
		this._lastSuccessfulBuildMeta = c2.read();
		const c3 = c2.rest;
		this._forceBuild = c3.read();
		const c4 = c3.rest;
		this.hot = c4.read();
		const c5 = c4.rest;
		this.threads = /** @type {boolean} */ (c5.read());
		const c6 = c5.rest;
		super.deserialize(c6);
	}
}

makeSerializable(NormalModule, [
	"webpack/lib/module/NormalModule",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/NormalModule"
]);

/** @type {Set<keyof ModuleKinds>} */
NormalModule.KINDS = new Set([...Module.KINDS, "normal"]);

module.exports = NormalModule;
