/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const ChunkGraph = require("../graph/ChunkGraph");
const DependenciesBlock = require("../graph/DependenciesBlock");
const ModuleGraph = require("../graph/ModuleGraph");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const { first } = require("../util/SetHelpers");
const { compareChunksById } = require("../util/comparators");
const { deprecate } = require("../util/deprecation");
const { makePathsRelative } = require("../util/identifier");
const makeSerializable = require("../util/makeSerializable");
const { JAVASCRIPT_TYPES } = require("./ModuleSourceTypeConstants");
const {
	JAVASCRIPT_TYPE,
	UNKNOWN_TYPE
} = require("./ModuleSourceTypeConstants");

/** @import { Source } from "webpack-sources" */
/** @import { ResolveOptions } from "../../declarations/WebpackOptions.js" */
/**
 * @import {
 * 	WebpackOptionsNormalizedWithDefaults as WebpackOptions
 * } from "../config/defaults.js"
 */
/** @import Chunk from "../graph/Chunk.js" */
/** @import { ModuleId } from "../graph/ChunkGraph.js" */
/** @import ChunkGroup from "../graph/ChunkGroup.js" */
/** @import CodeGenerationResults from "./CodeGenerationResults.js" */
/**
 * @import Compilation, {
 * 	AssetInfo,
 * 	FileSystemDependencies,
 * 	UnsafeCacheData
 * } from "../Compilation.js"
 */
/** @import ConcatenationScope from "../optimize/ConcatenationScope.js" */
/** @import Dependency, { UpdateHashContext } from "../graph/Dependency.js" */
/** @import DependencyTemplates from "../template/DependencyTemplates.js" */
/** @import { TargetItemWithConnection } from "../graph/ExportsInfo.js" */
/** @import { AllTypes } from "./ModuleSourceTypeConstants.js" */
/** @import FileSystemInfo from "../fs/FileSystemInfo.js" */
/** @import { ConnectionState } from "../graph/ModuleGraphConnection.js" */
/** @import { ModuleTypes } from "./ModuleTypeConstants.js" */
/** @import { OptimizationBailouts } from "../graph/ModuleGraph.js" */
/** @import ModuleProfile from "./ModuleProfile.js" */
/** @import RemoteModule from "../container/RemoteModule.js" */
/** @import ContainerEntryModule from "../container/ContainerEntryModule.js" */
/** @import FallbackModule from "../container/FallbackModule.js" */
/** @import RawDataUrlModule from "../asset/RawDataUrlModule.js" */
/** @import ConsumeSharedModule from "../sharing/ConsumeSharedModule.js" */
/** @import ProvideSharedModule from "../sharing/ProvideSharedModule.js" */
/** @import CssModule from "../css/CssModule.js" */
/** @import HtmlModule from "../html/HtmlModule.js" */
/** @import ConcatenatedModule from "../optimize/ConcatenatedModule.js" */
/** @import ExternalModule from "../externals/ExternalModule.js" */
/** @import NormalModule from "./NormalModule.js" */
/** @import RuntimeModule from "../runtime/RuntimeModule.js" */
/** @import ContextModule from "../context/ContextModule.js" */
/** @import RawModule from "./RawModule.js" */
/** @import DllModule from "../dll/DllModule.js" */
/** @import DelegatedModule from "../dll/DelegatedModule.js" */
/** @import NormalModuleFactory from "./NormalModuleFactory.js" */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import { ResolverWithOptions } from "../resolve/ResolverFactory.js" */
/** @import RuntimeTemplate from "../template/RuntimeTemplate.js" */
/** @import WebpackError from "../errors/WebpackError.js" */
/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../serialization/ObjectMiddleware.js"
 */
/** @import Hash from "../util/Hash.js" */
/** @import { InputFileSystem } from "../fs/fs.js" */
/** @import { AssociatedObjectForCache } from "../util/identifier.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */
/** @import { ComplexSerializableType } from "../serialization/types.js" */
/** @import InitFragment from "../template/InitFragment.js" */
/** @import SortableSet from "../util/SortableSet.js" */
/** @import { ChunkRenderContext } from "../javascript/JavascriptModulesPlugin.js" */
/** @typedef {"namespace" | "default-only" | "default-with-named" | "dynamic"} ExportsType */

/**
 * Defines the source context type used by this module.
 * @typedef {object} SourceContext
 * @property {DependencyTemplates} dependencyTemplates the dependency templates
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {ModuleGraph} moduleGraph the module graph
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {RuntimeSpec} runtime the runtimes code should be generated for
 * @property {string=} type the type of source that should be generated
 */

/** @typedef {AllTypes} KnownSourceType */
/** @typedef {KnownSourceType | string} SourceType */
/** @typedef {ReadonlySet<SourceType>} SourceTypes */

/** @typedef {ReadonlySet<typeof JAVASCRIPT_TYPE | string>} BasicSourceTypes */

// TODO in the next major release: compilation will be required in CodeGenerationContext
/**
 * Defines the code generation context type used by this module.
 * @typedef {object} CodeGenerationContext
 * @property {DependencyTemplates} dependencyTemplates the dependency templates
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {ModuleGraph} moduleGraph the module graph
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {RuntimeSpec} runtime the runtimes code should be generated for
 * @property {RuntimeSpec[]} runtimes all runtimes code should be generated for
 * @property {ConcatenationScope=} concatenationScope when in concatenated module, information about other concatenated modules
 * @property {CodeGenerationResults | undefined} codeGenerationResults code generation results of other modules (need to have a codeGenerationDependency to use that)
 * @property {Compilation=} compilation the compilation
 * @property {SourceTypes=} sourceTypes source types
 */

/**
 * Defines the concatenation bailout reason context type used by this module.
 * @typedef {object} ConcatenationBailoutReasonContext
 * @property {ModuleGraph} moduleGraph the module graph
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {boolean=} concatenateCommonJsModules whether eligible CommonJS modules may be concatenated
 */

/** @typedef {Set<string>} RuntimeRequirements */
/** @typedef {ReadonlySet<string>} ReadOnlyRuntimeRequirements */

/**
 * Defines the all code generation schemas type used by this module.
 * A plugin types its own code generation data by declaration merging: `declare module "webpack" { interface AllCodeGenerationSchemas { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} AllCodeGenerationSchemas
 * @property {Set<string>} topLevelDeclarations top level declarations for javascript modules
 * @property {Set<string>} freeNames free identifier names in the rendered source for javascript modules
 * @property {InitFragment<ChunkRenderContext>[]} chunkInitFragments chunk init fragments for javascript modules
 * @property {string} externalReexport native external reexport source and attributes
 * @property {RuntimeRequirements} exportsRuntimeRequirements what the export definitions left out on demand ask for, held apart only while their module generates
 * @property {boolean} bodyRuntimeHelpers whether a javascript module's code without the export definitions left out on demand calls a `__webpack_require__.` helper
 * @property {string} exportsSource export definitions left out of a javascript module's source on demand (see `KnownMeta.onDemandExports`), to be placed before its body where it is wrapped
 * @property {string} exportsBindingSource export definitions left out on demand that read the module's own declarations, to be placed after its body where it is wrapped
 * @property {Record<string, string>} exportsFinalName final name of each used export of a concatenated module whose definitions were left out on demand
 * @property {{ javascript?: string, ['asset-url']?: string }} url url for asset modules
 * @property {string} filename a filename for asset modules
 * @property {AssetInfo} assetInfo an asset info for asset modules
 * @property {string} fullContentHash a full content hash for asset modules
 * @property {[{ shareScope: string, initStage: number, init: string }]} share-init share-init for modules federation
 * @property {string[]} analyzableBailouts the reasons a module's code is not analyzable, kept beside a cached result so they are reapplied when it is restored
 * @property {{ carriesFullHash: boolean, names: string[] }} analyzableDemand what the stand-ins a module's code wrote ask of the hashing, kept beside a cached result so its code is never read for them
 * @property {string} contentHash a content hash for asset modules
 * @property {true} rulePublicPath set when an asset module's url comes from its rule's own public path
 * @property {Map<string, string>} cssLocals what each class or id name of a CSS module becomes, for an HTML page that names them
 * @property {boolean} cssPublicPathPlaceholders whether a CSS module's generated CSS holds a public path placeholder, so rendering it reads the text only then
 * @property {boolean} cssRelativeUrls whether a CSS module's generated CSS holds a url webpack wrote that resolves against the CSS file, so a page inlining it rebases the text only then
 * @property {number} htmlSentinels the sentinel kinds an HTML module's generated code holds, as `HtmlGenerator.SENTINELS` bits, so passes that resolve one kind read the text only then
 * @property {string} htmlMarkerText the stand-in for marker text an HTML module spells itself, put back once its page resolves the markers
 * @property {Map<string, string>} importBindings the name each import binding prints as, for source map scopes
 */

/** @typedef {keyof AllCodeGenerationSchemas} CodeGenKey a key of code generation data, as `AllCodeGenerationSchemas` declares it */

/**
 * Defines the code gen value type used by this module.
 * @template {CodeGenKey} K
 * @typedef {K extends CodeGenKey ? AllCodeGenerationSchemas[K] : never} CodeGenValue
 */

/**
 * Defines the code gen map overloads type used by this module.
 * @typedef {object} CodeGenMapOverloads
 * @property {<K extends CodeGenKey>(key: K) => CodeGenValue<K> | undefined} get
 * @property {<K extends CodeGenKey>(key: K, value: CodeGenValue<K>) => CodeGenerationResultData} set
 * @property {(key: CodeGenKey) => boolean} has
 * @property {(key: CodeGenKey) => boolean} delete
 */

/**
 * Defines the code generation result data type used by this module: per key the
 * type `AllCodeGenerationSchemas` declares, and iterated, any of them.
 * @typedef {Omit<Map<CodeGenKey, CodeGenValue<CodeGenKey>>, "get" | "set" | "has" | "delete"> & CodeGenMapOverloads} CodeGenerationResultData
 */

/** @typedef {Map<SourceType, Source>} Sources */

/**
 * Defines the code generation result type used by this module.
 * @typedef {object} CodeGenerationResult
 * @property {Sources} sources the resulting sources for all source types
 * @property {CodeGenerationResultData=} data the resulting data for all source types
 * @property {ReadOnlyRuntimeRequirements | null} runtimeRequirements the runtime requirements
 * @property {string=} hash a hash of the code generation result (will be automatically calculated from sources and runtimeRequirements if not provided)
 */

/**
 * Defines the lib ident options type used by this module.
 * @typedef {object} LibIdentOptions
 * @property {string} context absolute context path to which lib ident is relative to
 * @property {AssociatedObjectForCache=} associatedObjectForCache object for caching
 */

/**
 * Defines the build meta properties common to all module types.
 * Module type specific properties live in the `Known*BuildMeta` typedef of the dedicated module class.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownBuildMeta { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownBuildMeta
 * @property {("default" | "namespace" | "flagged" | "dynamic")=} exportsType
 * @property {(false | "redirect" | "redirect-warn")=} defaultObject
 * @property {boolean=} async
 * @property {boolean=} sideEffectFree
 * @property {boolean=} needIdInConcatenation true when the module keeps its own id after concatenation into another module, so id assignment and hot module replacement records still track it
 */

/**
 * What a build recorded for stats and the performance hints to report, kept on the build info so a module restored from the cache still has it.
 * @typedef {object} BuildDiagnostics
 * @property {string[]=} optimizationBailouts what parser plugins reported as optimization bailouts, replayed into the module graph of every compilation that reuses the module
 * @property {string=} sideEffectStatement the statement whose side effect keeps the module in the bundle, as `type at location`
 * @property {number=} ineffectivePureAnnotations how many `#__PURE__` annotations sit where the parser does not read them
 * @property {number=} topLevelThis how many times the module reads `this` at its top level
 * @property {boolean=} usesEval true when the module calls `eval` directly
 * @property {string[]=} notCacheableReasons reasons why the module is not cacheable (e.g. paths of loaders that marked it)
 */

/**
 * Defines the build info properties common to all module types.
 * Module type specific properties live in the `Known*BuildInfo` typedef of the dedicated module class.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownBuildInfo { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownBuildInfo
 * @property {boolean=} specNamespaceObject the module hands out a spec Module Namespace Exotic Object
 * @property {boolean=} cacheable
 * @property {boolean=} strict
 * @property {string=} moduleArgument
 * @property {string=} exportsArgument
 * @property {Record<string, Source>=} assets assets added by loaders or plugins
 * @property {Map<string, AssetInfo | undefined>=} assetsInfo
 * @property {Set<string>=} topLevelDeclarations top level declaration names
 * @property {Set<string>=} receiverFreeExports the exports bound once to a function that never reads its own `this`, so it ignores the receiver it is called with
 * @property {Set<string>=} receiverReadingExports the CommonJS exports bound to a local function reading its own `this`, the exports object when called as its method
 * @property {boolean=} isCircular true when the module is in a synchronous circular dependency chain
 * @property {number=} circularKind CircularKind bit flags from CircularModulesPlugin; unset when the plugin did not run
 * @property {boolean=} usesTopLevelAwaitForOf module uses top-level `for await...of` or `await using`, which can't be lowered to a generator
 * @property {boolean=} nativeImportMeta module keeps an `import.meta` access as written, which only parses in a module
 * @property {BuildDiagnostics=} diagnostics what the build recorded for stats and the performance hints to report
 * @property {string=} charset the charset the source declares, lowercase (`utf-8`, `iso-8859-1`): a byte order mark, `@charset`, `<meta charset>`
 */

/** @typedef {string | Set<string>} ValueCacheVersion */
/** @typedef {Map<string, ValueCacheVersion>} ValueCacheVersions */

/**
 * Defines the need build context type used by this module.
 * @typedef {object} NeedBuildContext
 * @property {Compilation} compilation
 * @property {FileSystemInfo} fileSystemInfo
 * @property {ValueCacheVersions} valueCacheVersions
 */

/** @typedef {(err?: WebpackError | null, needBuild?: boolean) => void} NeedBuildCallback */

/** @typedef {(err?: WebpackError) => void} BuildCallback */

// TODO in the next major release: drop the `Record<string, EXPECTED_ANY>` fallback; fields go in `KnownBuildMeta`
// types-coverage-ignore any: a plugin may set a field `KnownBuildMeta` does not declare until then
/** @typedef {KnownBuildMeta & Record<string, EXPECTED_ANY>} BuildMeta */
// TODO in the next major release: drop the `Record<string, EXPECTED_ANY>` fallback; fields go in `KnownBuildInfo`
// types-coverage-ignore any: a plugin may set a field `KnownBuildInfo` does not declare until then
/** @typedef {KnownBuildInfo & Record<string, EXPECTED_ANY>} BuildInfo */

/**
 * Defines the factory meta type used by this module.
 * @typedef {object} FactoryMeta
 * @property {boolean=} sideEffectFree
 */

const EMPTY_RESOLVE_OPTIONS = {};

let debugId = 1000;

/** @type {SourceTypes} */
const DEFAULT_TYPES_UNKNOWN = new Set([UNKNOWN_TYPE]);

const deprecatedNeedRebuild = deprecate(
	/**
	 * Handles the callback logic for this hook.
	 * @param {Module} module the module
	 * @param {NeedBuildContext} context context info
	 * @returns {boolean} true, when rebuild is needed
	 */
	(module, context) =>
		module.needRebuild(
			context.fileSystemInfo.getDeprecatedFileTimestamps(),
			context.fileSystemInfo.getDeprecatedContextTimestamps()
		),
	"Module.needRebuild is deprecated in favor of Module.needBuild",
	"DEP_WEBPACK_MODULE_NEED_REBUILD"
);

/** @typedef {string} LibIdent */
/** @typedef {string} NameForCondition */

/** @typedef {(requestShortener: RequestShortener) => string} OptimizationBailoutFunction */

/**
 * The kinds a module can be, each naming the class `is(kind)` narrows to.
 * @typedef {{
 * external: ExternalModule,
 * normal: NormalModule,
 * raw: RawModule,
 * dll: DllModule,
 * delegated: DelegatedModule,
 * runtime: RuntimeModule,
 * context: ContextModule,
 * remote: RemoteModule,
 * "consume-shared": ConsumeSharedModule,
 * "provide-shared": ProvideSharedModule,
 * css: CssModule,
 * html: HtmlModule,
 * concatenated: ConcatenatedModule,
 * "container-entry": ContainerEntryModule,
 * fallback: FallbackModule,
 * "raw-data-url": RawDataUrlModule,
 * "lazy-compilation-proxy": Module,
 * }} ModuleKinds
 */

/**
 * Returns the namespace shape for a dynamic module without an ES module flag.
 * @param {BuildMeta} buildMeta module build metadata
 * @returns {"default-only" | "default-with-named"} export type
 */
const getDefaultExportType = (buildMeta) => {
	switch (buildMeta.defaultObject) {
		case "redirect":
		case "redirect-warn":
			return "default-with-named";
		default:
			return "default-only";
	}
};

/**
 * Stops following the flag when the target defines its own ES module namespace.
 * @param {TargetItemWithConnection} item reexport target
 * @returns {boolean} whether to follow the target
 */
const canFollowEsModuleFlag = (item) =>
	!item.module.buildMeta ||
	(item.module.buildMeta.exportsType !== "namespace" &&
		item.module.buildMeta.exportsType !== "flagged");

/**
 * Formats the stacks of a diagnostic a module keeps and of the errors it wraps:
 * until read, V8 keeps the call frames, whose closures keep this build after a rebuild reuses the module.
 * @param {Error & { error?: ThrownValue }} diagnostic the warning or error
 * @returns {void}
 */
const releaseStackFrames = (diagnostic) => {
	/** @type {(Error & { error?: ThrownValue }) | undefined} */
	let current = diagnostic;
	/** @type {Set<Error>} */
	const seen = new Set();
	// an error may wrap itself, directly or through others
	while (current !== undefined && !seen.has(current)) {
		seen.add(current);
		try {
			// eslint-disable-next-line no-unused-expressions
			current.stack;
		} catch (_err) {
			// a `stack` getter may throw; the diagnostic is stored all the same
		}
		current = current.error instanceof Error ? current.error : undefined;
	}
};

/**
 * The property types a module subclass can specialize.
 * @typedef {object} ModuleState
 * @property {BuildInfo} buildInfo
 * @property {BuildMeta} buildMeta
 */

/**
 * A module whose `build()` has run, so its build info and build meta are set; methods that run only after the build take it as `this`.
 * @template {Module} [T=Module]
 * @typedef {T & { buildInfo: Exclude<T["buildInfo"], undefined>, buildMeta: Exclude<T["buildMeta"], undefined> }} Built
 */

/**
 * @template {ModuleState} [TState=ModuleState]
 */
class Module extends DependenciesBlock {
	/**
	 * Creates an instance of Module.
	 * @param {ModuleTypes | ""} type the module type, when deserializing the type is not known and is an empty string
	 * @param {(string | null)=} context an optional context
	 * @param {(string | null)=} layer an optional layer in which the module is
	 */
	constructor(type, context = null, layer = null) {
		super();

		/** @type {ModuleTypes} */
		this.type = type;
		/** @type {string | null} */
		this.context = context;
		/** @type {string | null} */
		this.layer = layer;
		/** @type {boolean} */
		this.needId = true;

		// Unique Id
		/** @type {number} */
		this.debugId = debugId++;

		// Info from Factory
		/** @type {ResolveOptions | undefined} */
		this.resolveOptions = EMPTY_RESOLVE_OPTIONS;
		/** @type {FactoryMeta | undefined} */
		this.factoryMeta = undefined;
		// TODO refactor this -> options object filled from Factory
		// TODO in the next major release: use an enum
		/** @type {boolean} */
		this.useSourceMap = false;
		/** @type {boolean} */
		this.useSimpleSourceMap = false;

		// Info from Build
		/** @type {Error[] | undefined} */
		this._warnings = undefined;
		/** @type {Error[] | undefined} */
		this._errors = undefined;
		/** @type {TState["buildMeta"] | undefined} */
		this.buildMeta = undefined;
		/** @type {TState["buildInfo"] | undefined} */
		this.buildInfo = undefined;
		/** @type {Dependency[] | undefined} */
		this.presentationalDependencies = undefined;
		/** @type {Dependency[] | undefined} */
		this.codeGenerationDependencies = undefined;
	}

	// TODO in the next major release: remove
	// BACKWARD-COMPAT START
	/**
	 * Returns the module id assigned by the chunk graph.
	 * @deprecated
	 * @returns {ModuleId | null} module id
	 */
	get id() {
		return ChunkGraph.getChunkGraphForModule(
			this,
			"Module.id",
			"DEP_WEBPACK_MODULE_ID"
		).getModuleId(this);
	}

	/**
	 * Updates the module id using the provided value.
	 * @deprecated
	 * @param {ModuleId} value value
	 */
	set id(value) {
		if (value === "") {
			this.needId = false;
			return;
		}
		ChunkGraph.getChunkGraphForModule(
			this,
			"Module.id",
			"DEP_WEBPACK_MODULE_ID"
		).setModuleId(this, value);
	}

	/**
	 * Returns the hash of the module.
	 * @deprecated
	 * @returns {string} the hash of the module
	 */
	get hash() {
		return ChunkGraph.getChunkGraphForModule(
			this,
			"Module.hash",
			"DEP_WEBPACK_MODULE_HASH"
		).getModuleHash(this, undefined);
	}

	/**
	 * Returns the rendered hash of the module.
	 * @deprecated
	 * @returns {string} the shortened hash of the module
	 */
	get renderedHash() {
		return ChunkGraph.getChunkGraphForModule(
			this,
			"Module.renderedHash",
			"DEP_WEBPACK_MODULE_RENDERED_HASH"
		).getRenderedModuleHash(this, undefined);
	}

	/**
	 * @deprecated
	 * @returns {ModuleProfile | undefined} module profile
	 */
	get profile() {
		return ModuleGraph.getModuleGraphForModule(
			this,
			"Module.profile",
			"DEP_WEBPACK_MODULE_PROFILE"
		).getProfile(this);
	}

	/**
	 * @deprecated
	 * @param {ModuleProfile | undefined} value module profile
	 */
	set profile(value) {
		ModuleGraph.getModuleGraphForModule(
			this,
			"Module.profile",
			"DEP_WEBPACK_MODULE_PROFILE"
		).setProfile(this, value);
	}

	/**
	 * Returns the pre-order index.
	 * @deprecated
	 * @returns {number | null} the pre order index
	 */
	get index() {
		return ModuleGraph.getModuleGraphForModule(
			this,
			"Module.index",
			"DEP_WEBPACK_MODULE_INDEX"
		).getPreOrderIndex(this);
	}

	/**
	 * Updates the pre-order index using the provided value.
	 * @deprecated
	 * @param {number} value the pre order index
	 */
	set index(value) {
		ModuleGraph.getModuleGraphForModule(
			this,
			"Module.index",
			"DEP_WEBPACK_MODULE_INDEX"
		).setPreOrderIndex(this, value);
	}

	/**
	 * Returns the post-order index.
	 * @deprecated
	 * @returns {number | null} the post order index
	 */
	get index2() {
		return ModuleGraph.getModuleGraphForModule(
			this,
			"Module.index2",
			"DEP_WEBPACK_MODULE_INDEX2"
		).getPostOrderIndex(this);
	}

	/**
	 * Updates the post-order index using the provided value.
	 * @deprecated
	 * @param {number} value the post order index
	 */
	set index2(value) {
		ModuleGraph.getModuleGraphForModule(
			this,
			"Module.index2",
			"DEP_WEBPACK_MODULE_INDEX2"
		).setPostOrderIndex(this, value);
	}

	/**
	 * Returns the depth.
	 * @deprecated
	 * @returns {number | null} the depth
	 */
	get depth() {
		return ModuleGraph.getModuleGraphForModule(
			this,
			"Module.depth",
			"DEP_WEBPACK_MODULE_DEPTH"
		).getDepth(this);
	}

	/**
	 * Updates the depth using the provided value.
	 * @deprecated
	 * @param {number} value the depth
	 */
	set depth(value) {
		ModuleGraph.getModuleGraphForModule(
			this,
			"Module.depth",
			"DEP_WEBPACK_MODULE_DEPTH"
		).setDepth(this, value);
	}

	/**
	 * Returns the issuer.
	 * @deprecated
	 * @returns {Module | null | undefined} issuer
	 */
	get issuer() {
		return ModuleGraph.getModuleGraphForModule(
			this,
			"Module.issuer",
			"DEP_WEBPACK_MODULE_ISSUER"
		).getIssuer(this);
	}

	/**
	 * Updates the issuer using the provided value.
	 * @deprecated
	 * @param {Module | null} value issuer
	 */
	set issuer(value) {
		ModuleGraph.getModuleGraphForModule(
			this,
			"Module.issuer",
			"DEP_WEBPACK_MODULE_ISSUER"
		).setIssuer(this, value);
	}

	/**
	 * @deprecated
	 * @returns {boolean | SortableSet<string, never> | null} used exports
	 */
	get usedExports() {
		return ModuleGraph.getModuleGraphForModule(
			this,
			"Module.usedExports",
			"DEP_WEBPACK_MODULE_USED_EXPORTS"
		).getUsedExports(this, undefined);
	}

	/**
	 * Gets optimization bailout.
	 * @deprecated
	 * @returns {OptimizationBailouts} list
	 */
	get optimizationBailout() {
		return ModuleGraph.getModuleGraphForModule(
			this,
			"Module.optimizationBailout",
			"DEP_WEBPACK_MODULE_OPTIMIZATION_BAILOUT"
		).getOptimizationBailout(this);
	}

	/**
	 * @deprecated
	 * @returns {boolean} true when optional, otherwise false
	 */
	get optional() {
		return this.isOptional(
			ModuleGraph.getModuleGraphForModule(
				this,
				"Module.optional",
				"DEP_WEBPACK_MODULE_OPTIONAL"
			)
		);
	}

	/**
	 * Adds the provided chunk to the module.
	 * @deprecated
	 * @param {Chunk} chunk the chunk
	 * @returns {boolean} true, when the module was added
	 */
	addChunk(chunk) {
		const chunkGraph = ChunkGraph.getChunkGraphForModule(
			this,
			"Module.addChunk",
			"DEP_WEBPACK_MODULE_ADD_CHUNK"
		);
		if (chunkGraph.isModuleInChunk(this, chunk)) return false;
		chunkGraph.connectChunkAndModule(chunk, this);
		return true;
	}

	/**
	 * Removes the provided chunk from the module.
	 * @deprecated
	 * @param {Chunk} chunk the chunk
	 * @returns {void}
	 */
	removeChunk(chunk) {
		return ChunkGraph.getChunkGraphForModule(
			this,
			"Module.removeChunk",
			"DEP_WEBPACK_MODULE_REMOVE_CHUNK"
		).disconnectChunkAndModule(chunk, this);
	}

	/**
	 * Checks whether this module is in the provided chunk.
	 * @deprecated
	 * @param {Chunk} chunk the chunk
	 * @returns {boolean} true, when the module is in the chunk
	 */
	isInChunk(chunk) {
		return ChunkGraph.getChunkGraphForModule(
			this,
			"Module.isInChunk",
			"DEP_WEBPACK_MODULE_IS_IN_CHUNK"
		).isModuleInChunk(this, chunk);
	}

	/**
	 * @deprecated
	 * @returns {boolean} true when is entry module, otherwise false
	 */
	isEntryModule() {
		return ChunkGraph.getChunkGraphForModule(
			this,
			"Module.isEntryModule",
			"DEP_WEBPACK_MODULE_IS_ENTRY_MODULE"
		).isEntryModule(this);
	}

	/**
	 * @deprecated
	 * @returns {Chunk[]} chunks
	 */
	getChunks() {
		return ChunkGraph.getChunkGraphForModule(
			this,
			"Module.getChunks",
			"DEP_WEBPACK_MODULE_GET_CHUNKS"
		).getModuleChunks(this);
	}

	/**
	 * @deprecated
	 * @returns {number} number of chunks
	 */
	getNumberOfChunks() {
		return ChunkGraph.getChunkGraphForModule(
			this,
			"Module.getNumberOfChunks",
			"DEP_WEBPACK_MODULE_GET_NUMBER_OF_CHUNKS"
		).getNumberOfModuleChunks(this);
	}

	/**
	 * @deprecated
	 * @returns {Iterable<Chunk>} chunks
	 */
	get chunksIterable() {
		return ChunkGraph.getChunkGraphForModule(
			this,
			"Module.chunksIterable",
			"DEP_WEBPACK_MODULE_CHUNKS_ITERABLE"
		).getOrderedModuleChunksIterable(this, compareChunksById);
	}

	/**
	 * Checks whether this module provides the specified export.
	 * @deprecated
	 * @param {string} exportName a name of an export
	 * @returns {boolean | null} true, if the export is provided why the module.
	 * null, if it's unknown.
	 * false, if it's not provided.
	 */
	isProvided(exportName) {
		return ModuleGraph.getModuleGraphForModule(
			this,
			"Module.usedExports",
			"DEP_WEBPACK_MODULE_USED_EXPORTS"
		).isExportProvided(this, exportName);
	}
	// BACKWARD-COMPAT END

	/**
	 * Gets exports argument.
	 * @returns {string} name of the exports argument
	 */
	get exportsArgument() {
		return (this.buildInfo && this.buildInfo.exportsArgument) || "exports";
	}

	/**
	 * Gets module argument.
	 * @returns {string} name of the module argument
	 */
	get moduleArgument() {
		return (this.buildInfo && this.buildInfo.moduleArgument) || "module";
	}

	/**
	 * Returns export type.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {boolean | undefined} strict the importing module is strict
	 * @returns {ExportsType} export type
	 * "namespace": Exports is already a namespace object. namespace = exports.
	 * "dynamic": Check at runtime if __esModule is set. When set: namespace = { ...exports, default: exports }. When not set: namespace = { default: exports }.
	 * "default-only": Provide a namespace object with only default export. namespace = { default: exports }
	 * "default-with-named": Provide a namespace object with named and default export. namespace = { ...exports, default: exports }
	 */
	getExportsType(moduleGraph, strict) {
		switch (this.buildMeta && this.buildMeta.exportsType) {
			case "flagged":
				return strict ? "default-with-named" : "namespace";
			case "namespace":
				return "namespace";
			case "default":
				switch (/** @type {BuildMeta} */ (this.buildMeta).defaultObject) {
					case "redirect":
						return "default-with-named";
					case "redirect-warn":
						return strict ? "default-only" : "default-with-named";
					default:
						return "default-only";
				}
			case "dynamic": {
				if (strict) return "default-with-named";
				// Try to figure out value of __esModule by following reexports
				const exportInfo = moduleGraph.getReadOnlyExportInfo(
					this,
					"__esModule"
				);
				if (exportInfo.provided === false) {
					return getDefaultExportType(
						/** @type {BuildMeta} */ (this.buildMeta)
					);
				}
				// An ES module sets its own `__esModule` flag, so following the chain
				// stops there instead of reaching e.g. a JSON key it re-exports.
				const target = exportInfo.getTarget(moduleGraph, canFollowEsModuleFlag);
				if (
					!target ||
					!target.export ||
					target.export.length !== 1 ||
					target.export[0] !== "__esModule"
				) {
					return "dynamic";
				}
				switch (
					target.module.buildMeta &&
					target.module.buildMeta.exportsType
				) {
					case "flagged":
					case "namespace":
						return "namespace";
					case "default":
						return getDefaultExportType(
							/** @type {BuildMeta} */ (this.buildMeta)
						);
					default:
						return "dynamic";
				}
			}
			default:
				return strict ? "default-with-named" : "dynamic";
		}
	}

	/**
	 * Adds presentational dependency.
	 * @param {Dependency} presentationalDependency dependency being tied to module.
	 * This is a Dependency without edge in the module graph. It's only for presentation.
	 * @returns {void}
	 */
	addPresentationalDependency(presentationalDependency) {
		if (this.presentationalDependencies === undefined) {
			this.presentationalDependencies = [];
		}
		this.presentationalDependencies.push(presentationalDependency);
	}

	/**
	 * Adds code generation dependency.
	 * @param {Dependency} codeGenerationDependency dependency being tied to module.
	 * This is a Dependency where the code generation result of the referenced module is needed during code generation.
	 * The Dependency should also be added to normal dependencies via addDependency.
	 * @returns {void}
	 */
	addCodeGenerationDependency(codeGenerationDependency) {
		if (this.codeGenerationDependencies === undefined) {
			this.codeGenerationDependencies = [];
		}
		this.codeGenerationDependencies.push(codeGenerationDependency);
	}

	/**
	 * Clear dependencies and blocks.
	 * @returns {void}
	 */
	clearDependenciesAndBlocks() {
		if (this.presentationalDependencies !== undefined) {
			this.presentationalDependencies.length = 0;
		}
		if (this.codeGenerationDependencies !== undefined) {
			this.codeGenerationDependencies.length = 0;
		}
		super.clearDependenciesAndBlocks();
	}

	/**
	 * Adds the provided warning to the module.
	 * @param {Error} warning the warning
	 * @returns {void}
	 */
	addWarning(warning) {
		if (this._warnings === undefined) {
			this._warnings = [];
		}
		releaseStackFrames(warning);
		this._warnings.push(warning);
	}

	/**
	 * Returns list of warnings if any.
	 * @returns {Error[] | undefined} list of warnings if any
	 */
	getWarnings() {
		return this._warnings;
	}

	/**
	 * Gets number of warnings.
	 * @returns {number} number of warnings
	 */
	getNumberOfWarnings() {
		return this._warnings !== undefined ? this._warnings.length : 0;
	}

	/**
	 * Adds the provided error to the module.
	 * @param {Error} error the error
	 * @returns {void}
	 */
	addError(error) {
		if (this._errors === undefined) {
			this._errors = [];
		}
		releaseStackFrames(error);
		this._errors.push(error);
	}

	/**
	 * Returns list of errors if any.
	 * @returns {Error[] | undefined} list of errors if any
	 */
	getErrors() {
		return this._errors;
	}

	/**
	 * Gets number of errors.
	 * @returns {number} number of errors
	 */
	getNumberOfErrors() {
		return this._errors !== undefined ? this._errors.length : 0;
	}

	/**
	 * removes all warnings and errors
	 * @returns {void}
	 */
	clearWarningsAndErrors() {
		if (this._warnings !== undefined) {
			this._warnings.length = 0;
		}
		if (this._errors !== undefined) {
			this._errors.length = 0;
		}
	}

	/**
	 * Checks whether this module is optional.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {boolean} true, if the module is optional
	 */
	isOptional(moduleGraph) {
		let hasConnections = false;
		for (const r of moduleGraph.getIncomingConnections(this)) {
			if (
				!r.dependency ||
				!r.dependency.optional ||
				!r.isTargetActive(undefined)
			) {
				return false;
			}
			hasConnections = true;
		}
		return hasConnections;
	}

	/**
	 * Checks whether this module is accessible in chunk.
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {Chunk} chunk a chunk
	 * @param {Chunk=} ignoreChunk chunk to be ignored
	 * @returns {boolean} true, if the module is accessible from "chunk" when ignoring "ignoreChunk"
	 */
	isAccessibleInChunk(chunkGraph, chunk, ignoreChunk) {
		// Check if module is accessible in ALL chunk groups
		for (const chunkGroup of chunk.groupsIterable) {
			if (!this.isAccessibleInChunkGroup(chunkGraph, chunkGroup, ignoreChunk)) {
				return false;
			}
		}
		return true;
	}

	/**
	 * Checks whether this module is accessible in chunk group.
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {ChunkGroup} chunkGroup a chunk group
	 * @param {Chunk=} ignoreChunk chunk to be ignored
	 * @returns {boolean} true, if the module is accessible from "chunkGroup" when ignoring "ignoreChunk"
	 */
	isAccessibleInChunkGroup(chunkGraph, chunkGroup, ignoreChunk) {
		const queue = new Set([chunkGroup]);

		// Check if module is accessible from all items of the queue
		queueFor: for (const cg of queue) {
			// 1. If module is in one of the chunks of the group we can continue checking the next items
			//    because it's accessible.
			for (const chunk of cg.chunks) {
				if (chunk !== ignoreChunk && chunkGraph.isModuleInChunk(this, chunk)) {
					continue queueFor;
				}
			}
			// 2. If the chunk group is initial, we can break here because it's not accessible.
			if (cg.isInitial()) return false;
			// 3. Enqueue all parents because it must be accessible from ALL parents
			for (const parent of cg.parentsIterable) queue.add(parent);
		}
		// When we processed through the whole list and we didn't bailout, the module is accessible
		return true;
	}

	/**
	 * Checks whether this module contains the chunk.
	 * @param {Chunk} chunk a chunk
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {boolean} true, if the module has any reason why "chunk" should be included
	 */
	hasReasonForChunk(chunk, moduleGraph, chunkGraph) {
		// check for each reason if we need the chunk
		for (const [
			fromModule,
			connections
		] of moduleGraph.getIncomingConnectionsByOriginModule(this)) {
			if (connections.every((c) => !c.isTargetActive(chunk.runtime))) continue;
			for (const originChunk of chunkGraph.getModuleChunksIterable(
				/** @type {Module} */ (fromModule)
			)) {
				// return true if module this is not reachable from originChunk when ignoring chunk
				if (!this.isAccessibleInChunk(chunkGraph, originChunk, chunk)) {
					return true;
				}
			}
		}
		return false;
	}

	/**
	 * Checks whether this module contains the module graph.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {boolean} true if at least one other module depends on this module
	 */
	hasReasons(moduleGraph, runtime) {
		for (const c of moduleGraph.getIncomingConnections(this)) {
			if (c.isTargetActive(runtime)) return true;
		}
		return false;
	}

	/**
	 * Returns a string representation.
	 * @returns {string} for debugging
	 */
	toString() {
		return `Module[${this.debugId}: ${this.identifier()}]`;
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
			!this.buildMeta ||
				this.needRebuild === Module.prototype.needRebuild ||
				deprecatedNeedRebuild(this, context)
		);
	}

	/**
	 * Checks whether it needs rebuild.
	 * @deprecated Use needBuild instead
	 * @param {Map<string, number | null>} fileTimestamps timestamps of files
	 * @param {Map<string, number | null>} contextTimestamps timestamps of directories
	 * @returns {boolean} true, if the module needs a rebuild
	 */
	needRebuild(fileTimestamps, contextTimestamps) {
		return true;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash the hash used to track dependencies
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(
		hash,
		context = {
			chunkGraph: ChunkGraph.getChunkGraphForModule(
				this,
				"Module.updateHash",
				"DEP_WEBPACK_MODULE_UPDATE_HASH"
			),
			runtime: undefined
		}
	) {
		const { chunkGraph, runtime } = context;
		hash.update(chunkGraph.getModuleGraphHash(this, runtime));
		if (this.presentationalDependencies !== undefined) {
			for (const dep of this.presentationalDependencies) {
				dep.updateHash(hash, context);
			}
		}
		super.updateHash(hash, context);
	}

	/**
	 * Invalidates the cached state associated with this value.
	 * @returns {void}
	 */
	invalidateBuild() {
		// should be overridden to support this feature
	}

	/* istanbul ignore next */
	/**
	 * Returns the unique identifier used to reference this module.
	 * @abstract
	 * @returns {string} a unique identifier of the module
	 */
	identifier() {
		const AbstractMethodError = require("../errors/AbstractMethodError");

		throw new AbstractMethodError();
	}

	/**
	 * Returns the identifier with absolute paths made relative to the context.
	 * Override it when `identifier()` nests paths that splitting at `|` and `!` can't reach.
	 * @param {string} context directory the paths are relative to
	 * @param {AssociatedObjectForCache=} associatedObjectForCache an object to which the cache will be attached
	 * @returns {string} an identifier that is the same in every build directory
	 */
	getRelativeIdentifier(context, associatedObjectForCache) {
		return makePathsRelative(
			context,
			this.identifier(),
			associatedObjectForCache
		);
	}

	/* istanbul ignore next */
	/**
	 * Returns a human-readable identifier for this module.
	 * @abstract
	 * @param {RequestShortener} requestShortener the request shortener
	 * @returns {string} a user readable identifier of the module
	 */
	readableIdentifier(requestShortener) {
		const AbstractMethodError = require("../errors/AbstractMethodError");

		throw new AbstractMethodError();
	}

	/* istanbul ignore next */
	/**
	 * Builds the module using the provided compilation context.
	 * @abstract
	 * @param {WebpackOptions} options webpack options
	 * @param {Compilation} compilation the compilation
	 * @param {ResolverWithOptions} resolver the resolver
	 * @param {InputFileSystem} fs the file system
	 * @param {BuildCallback} callback callback function
	 * @returns {void}
	 */
	build(options, compilation, resolver, fs, callback) {
		const AbstractMethodError = require("../errors/AbstractMethodError");

		throw new AbstractMethodError();
	}

	/**
	 * Returns the source types this module can generate.
	 * @abstract
	 * @returns {SourceTypes} types available (do not mutate)
	 */
	getSourceTypes() {
		// Better override this method to return the correct types
		if (this.source === Module.prototype.source) {
			return DEFAULT_TYPES_UNKNOWN;
		}
		return JAVASCRIPT_TYPES;
	}

	/**
	 * Freshly recomputed source types when they depend on incoming connections, for chunk-graph cache invalidation; undefined otherwise. #20800
	 * @returns {SourceTypes | undefined} source types or undefined
	 */
	getReferencedSourceTypes() {
		return undefined;
	}

	/**
	 * Keys the ids of the other modules the generated code is written with, for chunk-graph cache invalidation: one it reaches only through others can change while its references stay.
	 * @param {ChunkGraph} chunkGraph chunk graph
	 * @returns {string | undefined} the key, or undefined when only the direct references matter
	 */
	getReferencedModuleIdsKey(chunkGraph) {
		return undefined;
	}

	/**
	 * Returns whether a plugin defines this module's class: each of webpack's own declares a kind.
	 * @returns {boolean} true when the class declares none
	 */
	_isPluginModule() {
		return /** @type {typeof Module} */ (this.constructor).KINDS.size === 0;
	}

	/**
	 * Returns whether this module is of the given kind; a subclass is every kind its parent is.
	 * @template {keyof ModuleKinds} K
	 * @param {K} kind a module kind
	 * @returns {this is ModuleKinds[K]} true when this module is of that kind
	 */
	is(kind) {
		return /** @type {typeof Module} */ (this.constructor).KINDS.has(kind);
	}

	/**
	 * Basic source types are high-level categories like javascript, css, webassembly, etc.
	 * We only have built-in knowledge about the javascript basic type here; other basic types may be
	 * added or changed over time by generators and do not need to be handled or detected here.
	 *
	 * Some modules, e.g. RemoteModule, may return non-basic source types like "remote" and "share-init"
	 * from getSourceTypes(), but their generated output is still JavaScript, i.e. their basic type is JS.
	 * @returns {BasicSourceTypes} types available (do not mutate)
	 */
	getSourceBasicTypes() {
		return this.getSourceTypes();
	}

	/**
	 * Returns generated source.
	 * @abstract
	 * @deprecated Use codeGeneration() instead
	 * @param {DependencyTemplates} dependencyTemplates the dependency templates
	 * @param {RuntimeTemplate} runtimeTemplate the runtime template
	 * @param {SourceType=} type the type of source that should be generated
	 * @returns {Source} generated source
	 */
	source(dependencyTemplates, runtimeTemplate, type = JAVASCRIPT_TYPE) {
		if (this.codeGeneration === Module.prototype.codeGeneration) {
			const AbstractMethodError = require("../errors/AbstractMethodError");

			throw new AbstractMethodError();
		}
		const chunkGraph = ChunkGraph.getChunkGraphForModule(
			this,
			"Module.source() is deprecated. Use Compilation.codeGenerationResults.getSource(module, runtime, type) instead",
			"DEP_WEBPACK_MODULE_SOURCE"
		);
		/** @type {CodeGenerationContext} */
		const codeGenContext = {
			dependencyTemplates,
			runtimeTemplate,
			moduleGraph: chunkGraph.moduleGraph,
			chunkGraph,
			runtime: undefined,
			runtimes: [],
			codeGenerationResults: undefined
		};
		const sources = /** @type {Built} */ (this).codeGeneration(
			codeGenContext
		).sources;

		return /** @type {Source} */ (
			sources.get(
				type || /** @type {SourceType} */ (first(this.getSourceTypes()))
			)
		);
	}

	/* istanbul ignore next */
	/**
	 * Returns the estimated size for the requested source type.
	 * @abstract
	 * @param {string=} type the source type for which the size should be estimated
	 * @returns {number} the estimated size of the module (must be non-zero)
	 */
	size(type) {
		const AbstractMethodError = require("../errors/AbstractMethodError");

		throw new AbstractMethodError();
	}

	/**
	 * Gets the library identifier.
	 * @param {LibIdentOptions} options options
	 * @returns {LibIdent | null} an identifier for library inclusion
	 */
	libIdent(options) {
		return null;
	}

	/**
	 * Returns the path used when matching this module against rule conditions.
	 * @returns {NameForCondition | null} absolute path which should be used for condition matching (usually the resource path)
	 */
	nameForCondition() {
		return null;
	}

	/**
	 * Returns the module this one was built around: itself, or the root of a scope-hoisted concatenation.
	 * @returns {Module} the root module
	 */
	getRootModule() {
		return this;
	}

	/**
	 * Returns the modules this one was built from: itself, or every module merged by scope hoisting.
	 * @returns {Iterable<Module>} the source modules (do not mutate)
	 */
	getSourceModules() {
		return [this];
	}

	/**
	 * Returns the reason this module cannot be concatenated, when one exists.
	 * @this {Built}
	 * @param {ConcatenationBailoutReasonContext} context context
	 * @returns {string | undefined} reason why this module can't be concatenated, undefined when it can be concatenated
	 */
	getConcatenationBailoutReason(context) {
		return `Module Concatenation is not implemented for ${this.constructor.name}`;
	}

	/**
	 * Whether a concatenation may defer this module behind its lazy CommonJS
	 * accessor. A generator ignoring `ConcatenationScope#isWrapped` answers false.
	 * @returns {boolean} true, when it may be wrapped
	 */
	canBeWrappedInConcatenation() {
		return true;
	}

	/**
	 * Gets side effects connection state.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ConnectionState} how this module should be connected to referencing modules when consumed for side-effects only
	 */
	getSideEffectsConnectionState(moduleGraph) {
		return true;
	}

	/**
	 * Generates code and runtime requirements for this module.
	 * @this {Built}
	 * @param {CodeGenerationContext} context context for code generation
	 * @returns {CodeGenerationResult} result
	 */
	codeGeneration(context) {
		// Best override this method
		/** @type {Sources} */
		const sources = new Map();
		for (const type of this.getSourceTypes()) {
			if (type !== UNKNOWN_TYPE) {
				sources.set(
					type,
					this.source(
						context.dependencyTemplates,
						context.runtimeTemplate,
						type
					)
				);
			}
		}
		return {
			sources,
			runtimeRequirements: new Set([
				RuntimeGlobals.module,
				RuntimeGlobals.exports,
				RuntimeGlobals.require
			])
		};
	}

	/**
	 * Generates code like `codeGeneration`, or returns a promise of a function
	 * that finishes the result, for work the module sends to threads.
	 * `Compilation` calls this one.
	 * @this {Built}
	 * @param {CodeGenerationContext} context context for code generation
	 * @returns {CodeGenerationResult | Promise<() => CodeGenerationResult>} the result, or a promise of a function that finishes it
	 */
	deferrableCodeGeneration(context) {
		return this.codeGeneration(context);
	}

	/**
	 * Returns true if the module can be placed in the chunk.
	 * @param {Chunk} chunk the chunk which condition should be checked
	 * @param {Compilation} compilation the compilation
	 * @returns {boolean} true if the module can be placed in the chunk
	 */
	chunkCondition(chunk, compilation) {
		return true;
	}

	hasChunkCondition() {
		return this.chunkCondition !== Module.prototype.chunkCondition;
	}

	/**
	 * Assuming this module is in the cache. Update the (cached) module with
	 * the fresh module from the factory. Usually updates internal references
	 * and properties.
	 * @param {Module} module fresh module
	 * @returns {void}
	 */
	updateCacheModule(module) {
		this.type = module.type;
		this.layer = module.layer;
		this.context = module.context;
		this.factoryMeta = module.factoryMeta;
		this.resolveOptions = module.resolveOptions;
	}

	/**
	 * Module should be unsafe cached. Get data that's needed for that.
	 * This data will be passed to restoreFromUnsafeCache later.
	 * @returns {UnsafeCacheData} cached data
	 */
	getUnsafeCacheData() {
		return {
			factoryMeta: this.factoryMeta,
			resolveOptions: this.resolveOptions
		};
	}

	/**
	 * restore unsafe cache data
	 * @param {UnsafeCacheData} unsafeCacheData data from getUnsafeCacheData
	 * @param {NormalModuleFactory} normalModuleFactory the normal module factory handling the unsafe caching
	 */
	_restoreFromUnsafeCache(unsafeCacheData, normalModuleFactory) {
		this.factoryMeta = unsafeCacheData.factoryMeta;
		this.resolveOptions = unsafeCacheData.resolveOptions;
	}

	/**
	 * Assuming this module is in the cache. Remove internal references to allow freeing some memory.
	 */
	cleanupForCache() {
		this.factoryMeta = undefined;
		this.resolveOptions = undefined;
	}

	/**
	 * Re-acquire factory-derived helpers (parser/generator) for an incremental
	 * rebuild so this compilation's plugin hooks apply.
	 * @param {NormalModuleFactory} normalModuleFactory the normal module factory
	 * @returns {void}
	 */
	_restoreParserAndGenerator(normalModuleFactory) {}

	/**
	 * Releases the cached parser between incremental rebuilds so it doesn't keep
	 * the previous compilation alive.
	 * @param {boolean=} releaseGenerator release the generator too, which a reused graph restores
	 * @returns {void}
	 */
	_cleanupParserForCache(releaseGenerator) {}

	/**
	 * Gets the original source.
	 * @returns {Source | null} the original source for the module before webpack transformation
	 */
	originalSource() {
		return null;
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
	) {}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		const { write } = context;
		write(this.type);
		write(this.layer);
		write(this.context);
		write(this.factoryMeta);
		write(this.useSourceMap);
		write(this.useSimpleSourceMap);
		write(
			this._warnings !== undefined && this._warnings.length === 0
				? undefined
				: this._warnings
		);
		write(
			this._errors !== undefined && this._errors.length === 0
				? undefined
				: this._errors
		);
		write(this.buildMeta);
		write(this.buildInfo);
		write(this.presentationalDependencies);
		write(this.codeGenerationDependencies);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		// This class reads its fields before its base class does.
		const c0 =
			/** @type {ObjectDeserializerContext<[Module["type"], Module["layer"], Module["context"], Module["factoryMeta"], Module["useSourceMap"], Module["useSimpleSourceMap"], Module["_warnings"], Module["_errors"], Module<TState>["buildMeta"], Module<TState>["buildInfo"], Module["presentationalDependencies"], Module["codeGenerationDependencies"], ...ComplexSerializableType[]]>} */
			(context);
		this.type = c0.read();
		const c1 = c0.rest;
		this.layer = c1.read();
		const c2 = c1.rest;
		this.context = c2.read();
		const c3 = c2.rest;
		this.factoryMeta = c3.read();
		const c4 = c3.rest;
		this.useSourceMap = c4.read();
		const c5 = c4.rest;
		this.useSimpleSourceMap = c5.read();
		const c6 = c5.rest;
		this._warnings = c6.read();
		const c7 = c6.rest;
		this._errors = c7.read();
		const c8 = c7.rest;
		this.buildMeta = c8.read();
		const c9 = c8.rest;
		this.buildInfo = c9.read();
		const c10 = c9.rest;
		this.presentationalDependencies = c10.read();
		const c11 = c10.rest;
		this.codeGenerationDependencies = c11.read();
		const c12 = c11.rest;
		super.deserialize(c12);
	}

	// TODO in the next major release: remove
	/**
	 * Gets source basic types.
	 * @deprecated In the next major release, call getSourceBasicTypes() directly on the module instance instead of using this static method.
	 * @param {Module} module the module
	 * @returns {ReturnType<Module["getSourceBasicTypes"]>} the source types of the module
	 */
	static getSourceBasicTypes(module) {
		if (!(module instanceof Module)) {
			// https://github.com/webpack/webpack/issues/20597
			// fallback to javascript
			return JAVASCRIPT_TYPES;
		}
		return module.getSourceBasicTypes();
	}
}

makeSerializable(Module, [
	"webpack/lib/module/Module",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/Module"
]);

// TODO in the next major release: remove
Object.defineProperties(Module.prototype, {
	hasEqualsChunks: {
		/**
		 * Gets has equals chunks.
		 * @deprecated
		 * @returns {void} throw an error
		 */
		get() {
			throw new Error(
				"Module.hasEqualsChunks was renamed (use hasEqualChunks instead)"
			);
		}
	},
	isUsed: {
		/**
		 * Returns throw an error.
		 * @deprecated
		 * @returns {void} throw an error
		 */
		get() {
			throw new Error(
				"Module.isUsed was renamed (use getUsedName, isExportUsed or isModuleUsed instead)"
			);
		}
	},
	errors: {
		/**
		 * Returns errors.
		 * @deprecated
		 * @returns {Error[]} errors
		 */
		get: deprecate(
			/**
			 * Returns errors.
			 * @this {Module}
			 * @returns {Error[]} errors
			 */
			function errors() {
				if (this._errors === undefined) {
					this._errors = [];
				}
				return this._errors;
			},
			"Module.errors was removed (use getErrors instead)",
			"DEP_WEBPACK_MODULE_ERRORS"
		)
	},
	warnings: {
		/**
		 * Returns warnings.
		 * @deprecated
		 * @returns {Error[]} warnings
		 */
		get: deprecate(
			/**
			 * Returns warnings.
			 * @this {Module}
			 * @returns {Error[]} warnings
			 */
			function warnings() {
				if (this._warnings === undefined) {
					this._warnings = [];
				}
				return this._warnings;
			},
			"Module.warnings was removed (use getWarnings instead)",
			"DEP_WEBPACK_MODULE_WARNINGS"
		)
	},
	used: {
		/**
		 * Returns throw an error.
		 * @deprecated
		 * @returns {void} throw an error
		 */
		get() {
			throw new Error(
				"Module.used was refactored (use ModuleGraph.getUsedExports instead)"
			);
		},
		/**
		 * Updates used using the provided value.
		 * @param {never} value value
		 */
		set(value) {
			throw new Error(
				"Module.used was refactored (use ModuleGraph.setUsedExports instead)"
			);
		}
	}
});

/** @type {Set<keyof ModuleKinds>} */
Module.KINDS = new Set();

module.exports = Module;
