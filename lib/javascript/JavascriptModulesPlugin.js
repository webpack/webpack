/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const vm = require("vm");
const { SyncBailHook, SyncHook, SyncWaterfallHook } = require("tapable");
const {
	CachedSource,
	ConcatSource,
	OriginalSource,
	PrefixSource,
	RawSource,
	ReplaceSource
} = require("webpack-sources");
/**
 * @import Compilation, {
 * 	ChunkHashContext,
 * 	ExecuteModuleObject,
 * 	WebpackRequire
 * } from "../Compilation.js"
 */
const ConflictingEntryExportsWarning = require("../errors/ConflictingEntryExportsWarning");
const { tryRunOrWebpackError } = require("../errors/HookWebpackError");
const UnmergeableEntryExportsError = require("../errors/UnmergeableEntryExportsError");
const isDependencyKind = require("../graph/isDependencyKind");
const { JAVASCRIPT_TYPE } = require("../module/ModuleSourceTypeConstants");
const {
	JAVASCRIPT_MODULE_TYPE_AUTO,
	JAVASCRIPT_MODULE_TYPE_DYNAMIC,
	JAVASCRIPT_MODULE_TYPE_ESM,
	WEBPACK_MODULE_TYPE_RUNTIME
} = require("../module/ModuleTypeConstants");
const NormalModule = require("../module/NormalModule");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const InitFragment = require("../template/InitFragment");
const Template = require("../template/Template");
const { usesFullHash } = require("../template/TemplatedPathPlugin");
const { last, someInIterable } = require("../util/IterableHelpers");
const StringXor = require("../util/StringXor");
const { compareModulesByFullName } = require("../util/comparators");
const {
	CHUNK_RUNTIME_DECLARATIONS,
	RESERVED_NAMES,
	addScopeSymbols,
	findNewName,
	getAllReferences,
	getUsedNamesInScopeInfo
} = require("../util/concatenate");
const createHash = require("../util/createHash");
const createHooksRegistry = require("../util/createHooksRegistry");
const { toJsStringLiteral } = require("../util/identifier");
const memoize = require("../util/memoize");
const { digestNonNumericOnlyWithFull } = require("../util/nonNumericOnlyHash");
const { propertyAccess } = require("../util/property");
const { removeBOMFromResult } = require("../util/removeBOM");
const { intersectRuntime } = require("../util/runtime");
const { getAllChunks } = require("./ChunkHelpers");
const JavascriptGenerator = require("./JavascriptGenerator");
const JavascriptModule = require("./JavascriptModule");
const JavascriptParser = require("./JavascriptParser");
const {
	compilationMergesEntryExports,
	getMergedExports,
	mergedEntryModules,
	mergedEntryModulesOfLibrary
} = require("./MergedEntryExports");
const { analyzeScope } = require("./ScopeAnalyzer");
const {
	entryStartupAwaitsChunks,
	renderAwaitedEntries
} = require("./StartupHelpers");
const { releaseParserCaches } = require("./syntax").parser;

const getLinkedBindings = memoize(() => require("../esm/linkedBindings"));
const getModuleExternalInitFragment = memoize(
	() => require("../externals/ExternalModule").ModuleExternalInitFragment
);

/**
 * Returns whether a chunk declares a linked scope at its top level, where an inlined entry would share its names.
 * @param {Chunk} chunk the chunk
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @returns {boolean} true when the chunk holds a linked scope
 */
const hasLinkedScope = (chunk, chunkGraph, runtimeTemplate) => {
	if (!runtimeTemplate._crossChunkImports) return false;
	const { isLinkedScope } = getLinkedBindings();
	return someInIterable(chunkGraph.getChunkModulesIterable(chunk), (module) =>
		isLinkedScope(chunkGraph.moduleGraph, module)
	);
};

/** @import { ParseFunction } from "./JavascriptParser.js" */
/** @import { Source } from "webpack-sources" */
/**
 * @import {
 * 	OutputNormalizedWithDefaults as OutputOptions
 * } from "../config/defaults.js"
 */
/** @import Chunk, { ChunkFilenameTemplate } from "../graph/Chunk.js" */
/** @import ChunkGraph, { EntryModuleWithChunkGroup } from "../graph/ChunkGraph.js" */
/** @import ChunkGroup from "../graph/ChunkGroup.js" */
/** @import CodeGenerationResults from "../module/CodeGenerationResults.js" */
/** @import Compiler from "../Compiler.js" */
/** @import DependencyTemplates from "../template/DependencyTemplates.js" */
/** @import Entrypoint from "../graph/Entrypoint.js" */
/** @import Module, { Built, BuildInfo, CodeGenerationResultData } from "../module/Module.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import RuntimeTemplate from "../template/RuntimeTemplate.js" */
/** @import WebpackError from "../errors/WebpackError.js" */
/** @import Hash from "../util/Hash.js" */
/** @import { ScopeSet, UsedNamesInScopeInfo } from "../util/concatenate.js" */
/** @import { Scope, Variable, Reference } from "./ScopeAnalyzer.js" */

/** @type {WeakMap<ChunkGraph, WeakMap<Chunk, boolean>>} */
const chunkHasJsCache = new WeakMap();

/**
 * Returns true, when a JS file is needed for this chunk.
 * @param {Chunk} chunk a chunk
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @returns {boolean} true, when a JS file is needed for this chunk
 */
const _chunkHasJs = (chunk, chunkGraph) => {
	if (chunkGraph.getNumberOfEntryModules(chunk) > 0) {
		for (const module of chunkGraph.getChunkEntryModulesIterable(chunk)) {
			if (
				chunkGraph.getChunkModuleSourceTypes(chunk, module).has(JAVASCRIPT_TYPE)
			) {
				return true;
			}
		}
	}

	return Boolean(
		chunkGraph.getChunkModulesIterableBySourceType(chunk, JAVASCRIPT_TYPE)
	);
};

/**
 * Returns true, when a JS file is needed for this chunk.
 * @param {Chunk} chunk a chunk
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @returns {boolean} true, when a JS file is needed for this chunk
 */
const chunkHasJs = (chunk, chunkGraph) => {
	let innerCache = chunkHasJsCache.get(chunkGraph);
	if (innerCache === undefined) {
		innerCache = new WeakMap();
		chunkHasJsCache.set(chunkGraph, innerCache);
	}

	const cachedResult = innerCache.get(chunk);
	if (cachedResult !== undefined) {
		return cachedResult;
	}

	const result = _chunkHasJs(chunk, chunkGraph);
	innerCache.set(chunk, result);
	return result;
};

/**
 * Chunk has runtime or js.
 * @param {Chunk} chunk a chunk
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @returns {boolean} true, when a JS file is needed for this chunk
 */
const chunkHasRuntimeOrJs = (chunk, chunkGraph) => {
	if (chunkHasJs(chunk, chunkGraph)) {
		return true;
	}

	if (
		chunkGraph.getChunkModulesIterableBySourceType(
			chunk,
			WEBPACK_MODULE_TYPE_RUNTIME
		)
	) {
		// Its own groups, and the entry points depending on them (`dependOn`)
		// that run on its runtime: a stylesheet or a page can hold the runtime
		// of a script, and that script needs it emitted.
		/** @type {ChunkGroup[]} */
		const queue = [...chunk.groupsIterable];
		const seen = new Set(queue);
		for (const chunkGroup of queue) {
			for (const c of chunkGroup.chunks) {
				if (chunkHasJs(c, chunkGraph)) return true;
			}
			for (const child of chunkGroup.childrenIterable) {
				if (
					!seen.has(child) &&
					child.isInitial() &&
					/** @type {Entrypoint} */ (child).getRuntimeChunk() === chunk
				) {
					seen.add(child);
					queue.push(child);
				}
			}
		}
		return false;
	}

	return false;
};

/**
 * Print generated code for stack.
 * @param {Module} module a module
 * @param {string} code the code
 * @returns {string} generated code for the stack
 */
const printGeneratedCodeForStack = (module, code) => {
	const lines = code.split("\n");
	const n = String(lines.length).length;
	return `\n\nGenerated code for ${module.identifier()}\n${lines
		.map(
			/**
			 * Handles the callback logic for this hook.
			 * @param {string} line the line
			 * @param {number} i the index
			 * @param {string[]} _lines the lines
			 * @returns {string} the line with line number
			 */
			(line, i, _lines) => {
				const iStr = String(i + 1);
				return `${" ".repeat(n - iStr.length)}${iStr} | ${line}`;
			}
		)
		.join("\n")}`;
};

/**
 * Defines the render context type used by this module.
 * @typedef {object} RenderContext
 * @property {Chunk} chunk the chunk
 * @property {DependencyTemplates} dependencyTemplates the dependency templates
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {ModuleGraph} moduleGraph the module graph
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {CodeGenerationResults} codeGenerationResults results of code generation
 * @property {boolean | undefined} strictMode rendering in strict context
 */

/**
 * Defines the main render context type used by this module.
 * @typedef {object} MainRenderContext
 * @property {Chunk} chunk the chunk
 * @property {DependencyTemplates} dependencyTemplates the dependency templates
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {ModuleGraph} moduleGraph the module graph
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {CodeGenerationResults} codeGenerationResults results of code generation
 * @property {string} hash hash to be used for render call
 * @property {boolean | undefined} strictMode rendering in strict context
 */

/**
 * Defines the chunk render context type used by this module.
 * @typedef {object} ChunkRenderContext
 * @property {Chunk} chunk the chunk
 * @property {DependencyTemplates} dependencyTemplates the dependency templates
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {ModuleGraph} moduleGraph the module graph
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {CodeGenerationResults} codeGenerationResults results of code generation
 * @property {InitFragment<ChunkRenderContext>[]} chunkInitFragments init fragments for the chunk
 * @property {boolean | undefined} strictMode rendering in strict context
 * @property {Module=} inlinedEntryModule entry module inlined at the chunk top level instead of the registry
 * @property {Source=} inlinedEntrySource rendered body of the inlined entry module
 * @property {Source[]=} linkedScopeSources rendered bodies of the linked scopes, which an ESM chunk declares at its top level with native exports
 */

/**
 * Defines the render bootstrap context type used by this module.
 * @typedef {object} RenderBootstrapContext
 * @property {Chunk} chunk the chunk
 * @property {CodeGenerationResults} codeGenerationResults results of code generation
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {ModuleGraph} moduleGraph the module graph
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {string} hash hash to be used for render call
 */

/**
 * Defines the startup render context type used by this module.
 * @typedef {object} StartupRenderContext
 * @property {Chunk} chunk the chunk
 * @property {DependencyTemplates} dependencyTemplates the dependency templates
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {ModuleGraph} moduleGraph the module graph
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {CodeGenerationResults} codeGenerationResults results of code generation
 * @property {boolean | undefined} strictMode rendering in strict context
 * @property {boolean=} inlined inlined
 * @property {boolean=} inlinedInIIFE the inlined entry module is wrapped in an IIFE
 * @property {boolean=} needExportsDeclaration whether the top-level exports declaration needs to be generated
 * @property {Map<string, string>=} renamedDeclarations the inlined entry's top-level declarations renamed to avoid a collision, original to new name
 * @property {boolean=} exportsAwaited the startup already awaited the last entry, so `__webpack_exports__` holds its settled exports
 */

/**
 * Defines the module render context type used by this module.
 * @typedef {object} ModuleRenderContext
 * @property {Chunk} chunk the chunk
 * @property {DependencyTemplates} dependencyTemplates the dependency templates
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {ModuleGraph} moduleGraph the module graph
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {CodeGenerationResults} codeGenerationResults results of code generation
 * @property {InitFragment<ChunkRenderContext>[]} chunkInitFragments init fragments for the chunk
 * @property {boolean | undefined} strictMode rendering in strict context
 * @property {boolean} factory true: renders as factory method, false: pure module content
 * @property {boolean=} inlinedInIIFE the inlined entry module is wrapped in an IIFE, existing only when `factory` is set to false
 * @property {boolean=} renderInObject render module in object container
 */

const createCompilationHooks = () => ({
	/**
	 * @type {SyncWaterfallHook<[Source, Module, ModuleRenderContext]>}
	 */
	renderModuleContent: new SyncWaterfallHook([
		"source",
		"module",
		"moduleRenderContext"
	]),
	/**
	 * @type {SyncWaterfallHook<[Source, Module, ModuleRenderContext]>}
	 */
	renderModuleContainer: new SyncWaterfallHook([
		"source",
		"module",
		"moduleRenderContext"
	]),
	/**
	 * @type {SyncWaterfallHook<[Source, Module, ModuleRenderContext]>}
	 */
	renderModulePackage: new SyncWaterfallHook([
		"source",
		"module",
		"moduleRenderContext"
	]),
	/**
	 * @type {SyncWaterfallHook<[Source, RenderContext]>}
	 */
	render: new SyncWaterfallHook(["source", "renderContext"]),
	/**
	 * @type {SyncWaterfallHook<[Source, RenderContext]>}
	 * @since 5.41.0
	 */
	renderContent: new SyncWaterfallHook(["source", "renderContext"]),
	/**
	 * @type {SyncWaterfallHook<[Source, Module, StartupRenderContext]>}
	 * @since 5.22.0
	 */
	renderStartup: new SyncWaterfallHook([
		"source",
		"module",
		"startupRenderContext"
	]),
	/**
	 * @type {SyncWaterfallHook<[Source, RenderContext]>}
	 */
	renderChunk: new SyncWaterfallHook(["source", "renderContext"]),
	/**
	 * @type {SyncWaterfallHook<[Source, RenderContext]>}
	 */
	renderMain: new SyncWaterfallHook(["source", "renderContext"]),
	/**
	 * @type {SyncWaterfallHook<[string, RenderBootstrapContext]>}
	 */
	renderRequire: new SyncWaterfallHook(["code", "renderContext"]),
	/**
	 * @type {SyncBailHook<[Module, Partial<RenderBootstrapContext>], string | void>}
	 * @since 5.22.0
	 */
	inlineInRuntimeBailout: new SyncBailHook(["module", "renderContext"]),
	/**
	 * @type {SyncBailHook<[Module, RenderContext], string | void>}
	 * @since 5.22.0
	 */
	embedInRuntimeBailout: new SyncBailHook(["module", "renderContext"]),
	/**
	 * @type {SyncBailHook<[RenderContext], string | void>}
	 * @since 5.26.1
	 */
	strictRuntimeBailout: new SyncBailHook(["renderContext"]),
	/**
	 * @type {SyncHook<[Chunk, Hash, ChunkHashContext]>}
	 */
	chunkHash: new SyncHook(["chunk", "hash", "context"]),
	/**
	 * @type {SyncBailHook<[Chunk, RenderContext], boolean | void>}
	 * @since 5.2.1
	 */
	useSourceMap: new SyncBailHook(["chunk", "renderContext"])
});

/**
 * @typedef {ReturnType<typeof createCompilationHooks>} CompilationHooks
 */

/**
 * Renames an inlined module's top-level declaration (and all its references) when
 * its name is already taken in the shared startup scope, recording the chosen name
 * in `allUsedNames`. Lets inlined modules be emitted without a per-entry/per-chunk
 * IIFE by resolving name collisions instead of isolating each module.
 * @param {InstanceType<typeof ReplaceSource>} source the module source to edit
 * @param {Set<number>} shorthandIdentifierStarts where each shorthand property's identifier starts
 * @param {Variable} variable the top-level variable to check/rename
 * @param {string} moduleIdentifier the module identifier (for scope caching)
 * @param {string} readableIdentifier the readable module identifier (for new names)
 * @param {Set<string>} allUsedNames names already used in the shared scope (mutated)
 * @param {Map<string, string>} renamedDeclarations the declarations renamed so far, original to new name (mutated)
 * @returns {void}
 */
const renameInlinedModuleVariable = (
	source,
	shorthandIdentifierStarts,
	variable,
	moduleIdentifier,
	readableIdentifier,
	allUsedNames,
	renamedDeclarations
) => {
	/** @type {UsedNamesInScopeInfo} */
	const usedNamesInScopeInfo = new Map();
	/** @type {ScopeSet} */
	const ignoredScopes = new Set();

	const name = variable.name;
	const { usedNames, alreadyCheckedScopes } = getUsedNamesInScopeInfo(
		usedNamesInScopeInfo,
		moduleIdentifier,
		name
	);

	if (allUsedNames.has(name) || usedNames.has(name)) {
		const references = getAllReferences(variable);
		const allIdentifiers = new Set([
			...references.map((r) => r.identifier),
			...variable.identifiers
		]);
		for (const ref of references) {
			addScopeSymbols(ref.from, usedNames, alreadyCheckedScopes, ignoredScopes);
		}

		const newName = findNewName(
			name,
			allUsedNames,
			usedNames,
			readableIdentifier
		);
		allUsedNames.add(newName);
		renamedDeclarations.set(name, newName);
		for (const identifier of allIdentifiers) {
			if (shorthandIdentifierStarts.has(identifier.start)) {
				source.insert(identifier.end, `: ${newName}`);
				continue;
			}
			source.replace(identifier.start, identifier.end - 1, newName);
		}
	}
	allUsedNames.add(name);
};

/**
 * Parses generated code for the names it reads from an outer scope.
 * @param {Compilation} compilation the compilation
 * @param {string} code the generated code
 * @param {ParseFunction=} parse the parse function of the module it comes from
 * @returns {Set<string> | null} the free names, or null when it can't be analysed
 */
const parseFreeNames = (compilation, code, parse) => {
	try {
		const { experiments } = compilation.options;
		const program = JavascriptParser._parseScopes(
			code,
			{
				sourceType: "auto",
				ranges: true,
				importPhases: Boolean(
					experiments.deferImport || experiments.sourceImport
				)
			},
			parse
		);
		/** @type {Set<string>} */
		const freeNames = new Set();
		for (const ref of analyzeScope(program).unresolvedReferences) {
			freeNames.add(ref.identifier.name);
		}
		return freeNames;
	} catch (_err) {
		return null;
	}
};

/** @type {WeakMap<Source, Set<string> | null>} */
const sourceFreeNamesCache = new WeakMap();

/**
 * Returns the names a generated module source reads from an outer scope, or
 * `null` when the source can't be analysed.
 * @param {Compilation} compilation the compilation
 * @param {Module} module the module
 * @param {Source} source its generated source
 * @returns {Set<string> | null} the free names
 */
const getSourceFreeNames = (compilation, module, source) => {
	const cached = sourceFreeNamesCache.get(source);
	if (cached !== undefined) return cached;
	const freeNames = parseFreeNames(
		compilation,
		/** @type {string} */ (source.source()).toString(),
		JavascriptParser._getModuleParseFunction(compilation, module)
	);
	sourceFreeNamesCache.set(source, freeNames);
	return freeNames;
};

/**
 * Whether the compilation hash is part of the name of a chunk's JavaScript file.
 * @param {Chunk} chunk the chunk
 * @param {OutputOptions} outputOptions the output options
 * @returns {boolean} true when the file is renamed with every compilation hash
 */
const isNamedByFullHash = (chunk, outputOptions) => {
	const template = JavascriptModulesPlugin.getChunkFilenameTemplate(
		chunk,
		outputOptions
	);
	if (typeof template !== "function") return usesFullHash(template);
	let readsHash = false;
	const filename = template({
		chunk,
		runtime: chunk.runtime,
		contentHashType: "javascript",
		// Not known yet, so a stand-in only notes that the function asks for it.
		get hash() {
			readsHash = true;
			return "0".repeat(outputOptions.hashDigestLength);
		}
	});
	return readsHash || usesFullHash(filename);
};

const PLUGIN_NAME = "JavascriptModulesPlugin";

const IDENTIFIERS_REGEXP = /[\w$\u0080-\uFFFF]+/g;

// Names that may be a global: an entry declaring none of them, as nearly all
// do, needs no look at the runtime.
const getGlobalNames = memoize(
	() => new Set([...RESERVED_NAMES, ...require("./data").globalNames()])
);

// Drops the redundant string/buffer copy of a source, keeping its map: a
// parsed map is far more expensive to rebuild than a `toString`.
const CLEAR_SOURCE_COPIES = { maps: false, source: true };

/** @typedef {{ header: string[], beforeStartup: string[], startup: string[], afterStartup: string[], allowInlineStartup: boolean, exportsAwaited: boolean }} Bootstrap */
/** @typedef {{ source: Source, needModule: boolean, needExports: boolean, needRequire: boolean, needThisAsExports: boolean, needStrict: boolean | undefined, renderShorthand: boolean, next: ModuleFactoryCacheEntry | undefined }} ModuleFactoryCacheEntry */

/**
 * @typedef {object} RuntimeReads
 * @property {string[]} header the chunk's bootstrap header
 * @property {(Set<string> | null)[] | undefined} freeNames the names the header and each runtime module read from outside, once asked for
 */

/**
 * @typedef {object} RenamedInlinedModules
 * @property {Map<Module, Source>} sources each inlined module's rendered source, renamed where it collided
 * @property {Map<Module, Map<string, string>>} renamedDeclarations each renamed module's declarations, original to new name
 */

/**
 * Where a module external's import goes among its chunk's: the external's place
 * in the order the chunk's group evaluates its modules.
 * @param {InitFragment<ChunkRenderContext>} fragment a chunk init fragment
 * @param {Chunk} chunk the chunk it is rendered into
 * @param {Compilation} compilation the compilation
 * @returns {number | undefined} the position, or undefined for any other fragment
 */
const moduleExternalPosition = (fragment, chunk, compilation) => {
	if (!(fragment instanceof getModuleExternalInitFragment())) return;
	// A fragment a plugin built without the identifier keeps its own place.
	const identifier = fragment.getModuleIdentifier();
	const module = identifier && compilation.findModule(identifier);
	if (!module) return;
	for (const group of chunk.groupsIterable) {
		const index = group.getModulePostOrderIndex(module);
		if (index !== undefined) return index;
	}
};

/**
 * Places a module external's import by `moduleExternalPosition`. Code generation
 * caches the fragment itself, so the place goes on a copy.
 * @param {InitFragment<ChunkRenderContext>} fragment a chunk init fragment
 * @param {Chunk} chunk the chunk it is rendered into
 * @param {Compilation} compilation the compilation
 * @returns {InitFragment<ChunkRenderContext>} the fragment to render
 */
const placeModuleExternalImport = (fragment, chunk, compilation) => {
	const position = moduleExternalPosition(fragment, chunk, compilation);
	if (position === undefined || position === fragment.position) return fragment;
	/** @type {InitFragment<ChunkRenderContext>} */
	const placed = Object.create(fragment);
	placed.position = position;
	return placed;
};

/**
 * The order a chunk imports its module externals in, which its modules' hashes
 * leave out: the identifiers, not the positions, so a bundled module added
 * ahead of them changes nothing.
 * @param {Chunk} chunk the chunk
 * @param {Compilation} compilation the compilation
 * @param {CodeGenerationResults} codeGenerationResults the code generation results
 * @returns {string} the identifiers in import order, empty without module externals
 */
const getModuleExternalOrder = (chunk, compilation, codeGenerationResults) => {
	const modules = compilation.chunkGraph.getChunkModulesIterableBySourceType(
		chunk,
		JAVASCRIPT_TYPE
	);
	if (modules === undefined) return "";
	const ModuleExternalInitFragment = getModuleExternalInitFragment();
	/** @type {[number, string][]} */
	const imports = [];
	for (const module of modules) {
		const fragments = codeGenerationResults.getData(
			module,
			chunk.runtime,
			"chunkInitFragments"
		);
		if (fragments === undefined) continue;
		for (const fragment of fragments) {
			if (!(fragment instanceof ModuleExternalInitFragment)) continue;
			const position = moduleExternalPosition(fragment, chunk, compilation);
			if (position === undefined) continue;
			imports.push([
				position,
				/** @type {string} */ (fragment.getModuleIdentifier())
			]);
		}
	}
	imports.sort(
		(a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0)
	);
	return imports.map(([, identifier]) => `|${identifier}`).join("");
};

class JavascriptModulesPlugin {
	/**
	 * Creates the plugin, which takes no options.
	 * @param {Record<string, never>=} options unused, kept for compatibility
	 */
	constructor(options = {}) {
		this.options = options;
		/** @type {WeakMap<Source, ModuleFactoryCacheEntry>} */
		this._moduleFactoryCache = new WeakMap();
		/** @type {WeakMap<Source, Set<string>>} */
		this._renderedFreeNamesCache = new WeakMap();
		/** @type {WeakMap<CodeGenerationResults, Set<Source>>} */
		this._renderedModuleFactorySources = new WeakMap();
		/** @type {WeakMap<RenderContext, RuntimeReads>} */
		this._runtimeReads = new WeakMap();
		/** @type {WeakMap<Compilation, Map<string, Set<string> | null>>} */
		this._runtimeFreeNamesCache = new WeakMap();
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		// the parser's shared string caches only pay off while modules parse -
		// drop them when the build ends so an idle process retains no parser state
		compiler.hooks.done.tap(PLUGIN_NAME, releaseParserCaches);
		compiler.hooks.failed.tap(PLUGIN_NAME, releaseParserCaches);
		compiler.hooks.afterEmit.tap(PLUGIN_NAME, (compilation) => {
			this._releaseRenderedModuleFactorySources(compilation);
		});
		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				const hooks = JavascriptModulesPlugin.getCompilationHooks(compilation);
				for (const type of [
					JAVASCRIPT_MODULE_TYPE_AUTO,
					JAVASCRIPT_MODULE_TYPE_DYNAMIC,
					JAVASCRIPT_MODULE_TYPE_ESM
				]) {
					normalModuleFactory.hooks.createModuleClass
						.for(type)
						.tap(
							PLUGIN_NAME,
							(createData, _resolveData) => new JavascriptModule(createData)
						);
					normalModuleFactory.hooks.createParser
						.for(type)
						.tap(PLUGIN_NAME, (options) => {
							switch (type) {
								case JAVASCRIPT_MODULE_TYPE_AUTO: {
									return new JavascriptParser("auto", {
										parse: options.parse,
										typescript: options.typescript,
										importPhases: Boolean(
											options.deferImport || options.sourceImport
										),
										strictModeViolations: options.strictModeViolations
									});
								}
								case JAVASCRIPT_MODULE_TYPE_DYNAMIC: {
									return new JavascriptParser("script", {
										parse: options.parse,
										typescript: options.typescript,
										importPhases: Boolean(
											options.deferImport || options.sourceImport
										),
										strictModeViolations: options.strictModeViolations
									});
								}
								case JAVASCRIPT_MODULE_TYPE_ESM: {
									return new JavascriptParser("module", {
										parse: options.parse,
										typescript: options.typescript,
										importPhases: Boolean(
											options.deferImport || options.sourceImport
										),
										strictModeViolations: options.strictModeViolations
									});
								}
							}
						});
					normalModuleFactory.hooks.createGenerator
						.for(type)
						.tap(PLUGIN_NAME, () => new JavascriptGenerator());

					NormalModule.getCompilationHooks(compilation).processResult.tap(
						PLUGIN_NAME,
						(result, module) => {
							if (module.type !== type) return result;
							const withoutBOM = removeBOMFromResult(result);
							// a UTF-8 byte order mark is the file's charset declaration
							if (withoutBOM !== result) {
								// eslint-disable-next-line unicorn/text-encoding-identifier-case
								/** @type {BuildInfo} */ (module.buildInfo).charset = "utf-8";
							}
							return withoutBOM;
						}
					);
				}

				hooks.embedInRuntimeBailout.tap(PLUGIN_NAME, (module, renderContext) =>
					this._getRuntimeShadowingReason(module, renderContext, compilation)
				);
				compilation.hooks.renderManifest.tap(PLUGIN_NAME, (result, options) => {
					const {
						hash,
						chunk,
						chunkGraph,
						moduleGraph,
						runtimeTemplate,
						dependencyTemplates,
						outputOptions,
						codeGenerationResults
					} = options;

					const hotUpdateChunk = chunk.isHotUpdate() ? chunk : null;
					const filenameTemplate =
						JavascriptModulesPlugin.getChunkFilenameTemplate(
							chunk,
							outputOptions
						);

					/** @type {() => Source} */
					let render;

					if (hotUpdateChunk) {
						render = () =>
							this.renderChunk(
								{
									chunk,
									dependencyTemplates,
									runtimeTemplate,
									moduleGraph,
									chunkGraph,
									codeGenerationResults,
									strictMode: runtimeTemplate.isModule()
								},
								hooks
							);
					} else if (chunk.hasRuntime()) {
						if (!chunkHasRuntimeOrJs(chunk, chunkGraph)) {
							return result;
						}

						render = () =>
							this.renderMain(
								{
									hash,
									chunk,
									dependencyTemplates,
									runtimeTemplate,
									moduleGraph,
									chunkGraph,
									codeGenerationResults,
									strictMode: runtimeTemplate.isModule()
								},
								hooks,
								compilation
							);
					} else {
						if (!chunkHasJs(chunk, chunkGraph)) {
							return result;
						}

						render = () =>
							this.renderChunk(
								{
									chunk,
									dependencyTemplates,
									runtimeTemplate,
									moduleGraph,
									chunkGraph,
									codeGenerationResults,
									strictMode: runtimeTemplate.isModule()
								},
								hooks
							);
					}

					result.push({
						render,
						filenameTemplate,
						pathOptions: {
							hash,
							runtime: chunk.runtime,
							chunk,
							contentHashType: "javascript"
						},
						info: {
							javascriptModule: compilation.runtimeTemplate.isModule()
						},
						identifier: hotUpdateChunk
							? `hotupdatechunk${chunk.id}`
							: `chunk${chunk.id}`,
						hash: chunk.contentHash.javascript
					});

					return result;
				});
				/**
				 * Whether a chunk's output names a file whose name holds the compilation hash.
				 * @param {Chunk} chunk the chunk
				 * @returns {boolean} true when its output is only final after that hash
				 */
				const namesFullHashFile = (chunk) =>
					someInIterable(
						compilation.getChunkHashDependencies(chunk),
						(dependency) =>
							isNamedByFullHash(dependency, compilation.outputOptions)
					);
				// Read once per chunk for `chunk.hash`, then reused for its content hash.
				/** @type {WeakMap<Chunk, string>} */
				const moduleExternalOrders = new WeakMap();
				// Reaches `chunk.hash` and `chunk.contentHash.javascript`, which `createHash`
				// takes after the hashes of the chunks this one's output reads.
				hooks.chunkHash.tap(PLUGIN_NAME, (chunk, hash) => {
					for (const dependency of compilation.getChunkHashDependencies(
						chunk
					)) {
						if (dependency.hash) hash.update(dependency.hash);
					}
					const order = moduleExternalOrders.get(chunk);
					if (order) hash.update(order);
				});
				compilation.hooks.chunkHash.tap(PLUGIN_NAME, (chunk, hash, context) => {
					if (namesFullHashFile(chunk)) {
						// Delays the content hash until the compilation hash is known.
						context.chunkGraph.attachFullHashModules(chunk, []);
					}
					if (compilation.outputOptions.module) {
						moduleExternalOrders.set(
							chunk,
							getModuleExternalOrder(
								chunk,
								compilation,
								context.codeGenerationResults
							)
						);
					}
					hooks.chunkHash.call(chunk, hash, context);
					if (chunk.hasRuntime()) {
						this.updateHashWithBootstrap(
							hash,
							{
								hash: "0000",
								chunk,
								codeGenerationResults: context.codeGenerationResults,
								chunkGraph: context.chunkGraph,
								moduleGraph: context.moduleGraph,
								runtimeTemplate: context.runtimeTemplate
							},
							hooks
						);
					}
				});
				compilation.hooks.contentHash.tap(PLUGIN_NAME, (chunk) => {
					const {
						chunkGraph,
						moduleGraph,
						runtimeTemplate,
						options: {
							output: { hashSalt, hashDigest, hashDigestLength, hashFunction }
						}
					} = compilation;
					const codeGenerationResults =
						/** @type {CodeGenerationResults} */
						(compilation.codeGenerationResults);
					const hash = createHash(hashFunction);
					if (hashSalt) hash.update(hashSalt);
					if (chunk.hasRuntime()) {
						this.updateHashWithBootstrap(
							hash,
							{
								hash: "0000",
								chunk,
								codeGenerationResults,
								chunkGraph: compilation.chunkGraph,
								moduleGraph: compilation.moduleGraph,
								runtimeTemplate: compilation.runtimeTemplate
							},
							hooks
						);
					} else {
						hash.update(`${chunk.id} `);
						hash.update(chunk.ids ? chunk.ids.join(",") : "");
					}
					hooks.chunkHash.call(chunk, hash, {
						chunkGraph,
						codeGenerationResults,
						moduleGraph,
						runtimeTemplate
					});
					const modules = chunkGraph.getChunkModulesIterableBySourceType(
						chunk,
						JAVASCRIPT_TYPE
					);
					if (modules) {
						const xor = new StringXor();
						for (const m of modules) {
							xor.add(chunkGraph.getModuleHash(m, chunk.runtime));
						}
						xor.updateHash(hash);
					}
					const runtimeModules = chunkGraph.getChunkModulesIterableBySourceType(
						chunk,
						WEBPACK_MODULE_TYPE_RUNTIME
					);
					if (runtimeModules) {
						const xor = new StringXor();
						for (const m of runtimeModules) {
							xor.add(chunkGraph.getModuleHash(m, chunk.runtime));
						}
						xor.updateHash(hash);
					}
					if (namesFullHashFile(chunk)) {
						hash.update(/** @type {string} */ (compilation.fullHash));
					}
					[chunk.contentHash.javascript, chunk.contentHashFull.javascript] =
						digestNonNumericOnlyWithFull(hash, hashDigest, hashDigestLength);
				});
				compilation.hooks.additionalTreeRuntimeRequirements.tap(
					PLUGIN_NAME,
					(chunk, set, { chunkGraph }) => {
						if (set.has(RuntimeGlobals.startupNoDefault)) return;
						if (chunkGraph.hasChunkEntryDependentChunks(chunk)) {
							set.add(RuntimeGlobals.onChunksLoaded);
							set.add(RuntimeGlobals.exports);
							set.add(RuntimeGlobals.require);
							return;
						}
						const merged = mergedEntryModules(chunk, chunkGraph, compilation);
						if (merged === undefined) return;
						const { exports, namespace } = getMergedExports(
							merged,
							compilation.moduleGraph,
							chunk.runtime
						);
						set.add(RuntimeGlobals.exports);
						if (namespace) set.add(RuntimeGlobals.makeNamespaceObject);
						if (exports.length > 0) {
							set.add(RuntimeGlobals.definePropertyGetters);
							set.add(RuntimeGlobals.definePropertyGettersFromArray);
						}
					}
				);
				compilation.hooks.afterChunks.tap(PLUGIN_NAME, (chunks) => {
					if (!compilationMergesEntryExports(compilation)) return;
					const { chunkGraph, moduleGraph, runtimeTemplate } = compilation;
					for (const chunk of chunks) {
						const merged = mergedEntryModules(chunk, chunkGraph, compilation);
						if (merged === undefined) continue;
						// Merging reads each entry back right after it ran, which
						// only the bootstrap of the runtime-carrying chunk can do.
						if (
							!chunk.hasRuntime() ||
							chunkGraph.hasChunkEntryDependentChunks(chunk) ||
							entryStartupAwaitsChunks(chunkGraph, chunk)
						) {
							compilation.errors.push(
								new UnmergeableEntryExportsError(
									chunk,
									"they don't all run when this chunk starts up"
								)
							);
							continue;
						}
						// An async entry hands back a promise the merged object would
						// read names off, so it has to be awaited before the merge.
						if (
							!(
								runtimeTemplate.isModule() &&
								runtimeTemplate.supportsTopLevelAwait()
							) &&
							merged.some((module) => moduleGraph.isAsync(module))
						) {
							compilation.errors.push(
								new UnmergeableEntryExportsError(
									chunk,
									"one of them is async and this output can't await it at the top level (see 'output.environment.topLevelAwait')"
								)
							);
							continue;
						}
						const { conflicting, unknownExports } = getMergedExports(
							merged,
							moduleGraph,
							chunk.runtime
						);
						if (unknownExports.length > 0) {
							compilation.errors.push(
								new UnmergeableEntryExportsError(
									chunk,
									`webpack can't tell what ${unknownExports
										.map((module) =>
											module.readableIdentifier(
												runtimeTemplate.requestShortener
											)
										)
										.join(", ")} exports`
								)
							);
							continue;
						}
						if (conflicting.length > 0) {
							compilation.warnings.push(
								new ConflictingEntryExportsWarning(chunk, conflicting)
							);
						}
					}
				});
				compilation.hooks.executeModule.tap(PLUGIN_NAME, (options, context) => {
					const source =
						options.codeGenerationResult.sources.get(JAVASCRIPT_TYPE);
					if (source === undefined) return;
					const { module } = options;
					const code = source.source();

					/** @type {(this: ExecuteModuleObject["exports"], moduleObject: ExecuteModuleObject, exports: ExecuteModuleObject["exports"], webpackRequire: WebpackRequire) => void} */
					const fn = vm.runInThisContext(
						`(function(${module.moduleArgument}, ${module.exportsArgument}, ${RuntimeGlobals.require}) {\n${code}\n/**/})`,
						{
							filename: module.identifier(),
							lineOffset: -1
						}
					);

					const moduleObject =
						/** @type {ExecuteModuleObject} */
						(options.moduleObject);

					try {
						fn.call(
							moduleObject.exports,
							moduleObject,
							moduleObject.exports,
							/** @type {WebpackRequire} */
							(context.__webpack_require__)
						);
					} catch (err) {
						/** @type {Error} */
						(err).stack += printGeneratedCodeForStack(
							options.module,
							/** @type {string} */ (code)
						);
						throw err;
					}
				});
				compilation.hooks.executeModule.tap(PLUGIN_NAME, (options, context) => {
					const source = options.codeGenerationResult.sources.get("runtime");
					if (source === undefined) return;
					let code = source.source();
					if (typeof code !== "string") code = code.toString();

					/** @type {(this: null, webpackRequire: WebpackRequire) => void} */
					const fn = vm.runInThisContext(
						`(function(${RuntimeGlobals.require}) {\n${code}\n/**/})`,
						{
							filename: options.module.identifier(),
							lineOffset: -1
						}
					);
					try {
						// eslint-disable-next-line no-useless-call
						fn.call(
							null,
							/** @type {WebpackRequire} */
							(context.__webpack_require__)
						);
					} catch (err) {
						/** @type {Error} */
						(err).stack += printGeneratedCodeForStack(options.module, code);
						throw err;
					}
				});
			}
		);
	}

	/**
	 * Gets chunk filename template.
	 * @param {Chunk} chunk chunk
	 * @param {OutputOptions} outputOptions output options
	 * @returns {ChunkFilenameTemplate} used filename template
	 */
	static getChunkFilenameTemplate(chunk, outputOptions) {
		if (chunk.filenameTemplate) {
			return chunk.filenameTemplate;
		} else if (chunk.isHotUpdate()) {
			return outputOptions.hotUpdateChunkFilename;
		}
		const entryOptions = chunk.getEntryOptions();
		// A worker entry (`new Worker` or `entry.worker`) uses workerChunkFilename;
		// chunks it loads internally keep `chunkFilename`
		if (entryOptions !== undefined && entryOptions.worker) {
			return outputOptions.workerChunkFilename;
		} else if (chunk.canBeInitial()) {
			return outputOptions.filename;
		}
		return outputOptions.chunkFilename;
	}

	/**
	 * Releases the flattened text the module factory sources memoized while the
	 * chunk assets were read. Clearing is only a hint, so a later read re-renders.
	 * @param {Compilation} compilation the compilation that emitted its assets
	 * @returns {void}
	 */
	_releaseRenderedModuleFactorySources(compilation) {
		// A child compiler never inherits `afterEmit` and its assets are copied
		// into this compilation, which keeps the child reachable through
		// `children`, so the parent's emit is where its sources are released too.
		for (const child of compilation.children) {
			this._releaseRenderedModuleFactorySources(child);
		}
		const { codeGenerationResults } = compilation;
		if (codeGenerationResults === undefined) return;
		const renderedSources = this._renderedModuleFactorySources.get(
			codeGenerationResults
		);
		if (renderedSources === undefined) return;
		this._renderedModuleFactorySources.delete(codeGenerationResults);
		// WHY: the factory sources wrap the code generation ones, so one walk with
		// a shared `visited` clears both layers and reaches a source shared by
		// several chunks once. Feature-detected, since `clearCache` landed in
		// webpack-sources 3.5 and a plugin may hand us an older `Source`.
		/** @type {WeakSet<Source>} */
		const visited = new WeakSet();
		for (const source of renderedSources) {
			if (typeof source.clearCache === "function") {
				source.clearCache(CLEAR_SOURCE_COPIES, visited);
			}
		}
	}

	/**
	 * Renders the newly generated source from rendering.
	 * @param {Module} module the rendered module
	 * @param {ModuleRenderContext} renderContext options object
	 * @param {CompilationHooks} hooks hooks
	 * @returns {Source | null} the newly generated source from rendering
	 */
	renderModule(module, renderContext, hooks) {
		const {
			chunk,
			chunkGraph,
			runtimeTemplate,
			codeGenerationResults,
			strictMode,
			factory,
			renderInObject
		} = renderContext;
		try {
			const codeGenResult = codeGenerationResults.get(module, chunk.runtime);
			const moduleSource = codeGenResult.sources.get(JAVASCRIPT_TYPE);
			if (!moduleSource) return null;
			if (codeGenResult.data !== undefined) {
				const chunkInitFragments = codeGenResult.data.get("chunkInitFragments");
				// Only ESM output imports module externals.
				const isModule = runtimeTemplate.isModule();
				for (const i of chunkInitFragments || []) {
					renderContext.chunkInitFragments.push(
						isModule
							? placeModuleExternalImport(i, chunk, runtimeTemplate.compilation)
							: i
					);
				}
			}
			const moduleSourcePostContent = tryRunOrWebpackError(
				() =>
					hooks.renderModuleContent.call(moduleSource, module, renderContext),
				"JavascriptModulesPlugin.getCompilationHooks().renderModuleContent"
			);
			/** @type {Source} */
			let moduleSourcePostContainer;
			if (factory) {
				const runtimeRequirements = chunkGraph.getModuleRuntimeRequirements(
					module,
					chunk.runtime
				);
				const needModule = runtimeRequirements.has(RuntimeGlobals.module);
				const needExports = runtimeRequirements.has(RuntimeGlobals.exports);
				const needRequire =
					runtimeRequirements.has(RuntimeGlobals.require) ||
					runtimeRequirements.has(RuntimeGlobals.requireScope);
				const needThisAsExports = runtimeRequirements.has(
					RuntimeGlobals.thisAsExports
				);
				const needStrict =
					/** @type {BuildInfo} */
					(module.buildInfo).strict && !strictMode;
				const renderShorthand =
					renderInObject === true && runtimeTemplate.supportsMethodShorthand();
				const cacheEntry = this._moduleFactoryCache.get(
					moduleSourcePostContent
				);
				/** @type {Source | undefined} */
				let source;
				// The chunk renders a method shorthand where the entry-IIFE rename
				// needs a standalone function, so a source can have both shapes.
				for (let entry = cacheEntry; entry; entry = entry.next) {
					if (
						entry.needModule === needModule &&
						entry.needExports === needExports &&
						entry.needRequire === needRequire &&
						entry.needThisAsExports === needThisAsExports &&
						entry.needStrict === needStrict &&
						entry.renderShorthand === renderShorthand
					) {
						source = entry.source;
						break;
					}
				}
				if (source === undefined) {
					const factorySource = new ConcatSource();
					const header = runtimeTemplate.moduleFactoryFnHeader({
						module,
						needModule,
						needExports,
						needRequire,
						needThisAsExports,
						shorthand: renderShorthand
					});
					factorySource.add(
						renderShorthand ? `${header}\n\n` : `/***/ (${header}\n\n`
					);

					if (needStrict) {
						factorySource.add('"use strict";\n');
					}
					factorySource.add(moduleSourcePostContent);
					factorySource.add(`\n\n/***/ }${renderShorthand ? "" : ")"}`);
					source = new CachedSource(factorySource);
					this._moduleFactoryCache.set(moduleSourcePostContent, {
						source,
						needModule,
						needExports,
						needRequire,
						needThisAsExports,
						needStrict,
						renderShorthand,
						next: cacheEntry
					});
				}
				// Also on a cache hit: this compilation reads the assets again, so it
				// memoizes into a source an earlier one already released.
				let renderedSources = this._renderedModuleFactorySources.get(
					codeGenerationResults
				);
				if (renderedSources === undefined) {
					renderedSources = new Set();
					this._renderedModuleFactorySources.set(
						codeGenerationResults,
						renderedSources
					);
				}
				renderedSources.add(source);
				moduleSourcePostContainer = tryRunOrWebpackError(
					() => hooks.renderModuleContainer.call(source, module, renderContext),
					"JavascriptModulesPlugin.getCompilationHooks().renderModuleContainer"
				);
			} else {
				moduleSourcePostContainer = moduleSourcePostContent;
			}
			return tryRunOrWebpackError(
				() =>
					hooks.renderModulePackage.call(
						moduleSourcePostContainer,
						module,
						renderContext
					),
				"JavascriptModulesPlugin.getCompilationHooks().renderModulePackage"
			);
		} catch (err) {
			/** @type {WebpackError} */
			(err).module = module;
			throw err;
		}
	}

	/**
	 * Renders the rendered source.
	 * @param {RenderContext} renderContext the render context
	 * @param {CompilationHooks} hooks hooks
	 * @returns {Source} the rendered source
	 */
	renderChunk(renderContext, hooks) {
		const { chunk, chunkGraph, runtimeTemplate } = renderContext;
		const modules = chunkGraph.getOrderedChunkModulesIterableBySourceType(
			chunk,
			JAVASCRIPT_TYPE,
			compareModulesByFullName(runtimeTemplate.compilation.compiler)
		);
		const allModules = modules ? [...modules] : [];
		/** @type {undefined | string} */
		let strictHeader;
		let allStrict = renderContext.strictMode;
		if (!allStrict && allModules.every((m) => m.buildInfo.strict)) {
			const strictBailout = hooks.strictRuntimeBailout.call(renderContext);
			strictHeader = strictBailout
				? `${Template.toLineComment(
						`runtime can't be in strict mode because ${strictBailout}.`
					)}\n`
				: '"use strict";\n';
			if (!strictBailout) allStrict = true;
		}
		/** @type {ChunkRenderContext} */
		const chunkRenderContext = {
			...renderContext,
			chunkInitFragments: [],
			strictMode: allStrict
		};
		// ESM entry chunk whose runtime lives in a separate chunk: inline the
		// single entry module at the top level (instead of the module registry)
		// so its own top-level declarations stay live ESM bindings for consumers.
		const inlinedEntryModule =
			JavascriptModulesPlugin._getEsmEntryModuleToInline(renderContext);
		let registryModules = allModules;
		const { moduleGraph } = renderContext;
		const isLinkedScope = runtimeTemplate._crossChunkImports
			? getLinkedBindings().isLinkedScope
			: undefined;
		if (
			isLinkedScope !== undefined &&
			allModules.some((m) => isLinkedScope(moduleGraph, m))
		) {
			registryModules = [];
			/** @type {Source[]} */
			const linkedScopeSources = [];
			for (const m of allModules) {
				if (!isLinkedScope(moduleGraph, m)) {
					registryModules.push(m);
					continue;
				}
				const source = this.renderModule(
					m,
					{ ...chunkRenderContext, factory: false },
					hooks
				);
				if (source) linkedScopeSources.push(source);
			}
			chunkRenderContext.linkedScopeSources = linkedScopeSources;
		}
		if (inlinedEntryModule) {
			const inlinedEntrySource = this.renderModule(
				inlinedEntryModule,
				{ ...chunkRenderContext, factory: false },
				hooks
			);
			if (inlinedEntrySource) {
				registryModules = registryModules.filter(
					(m) => m !== inlinedEntryModule
				);
				chunkRenderContext.inlinedEntryModule = inlinedEntryModule;
				chunkRenderContext.inlinedEntrySource = inlinedEntrySource;
			}
		}
		const moduleSources =
			Template.renderChunkModules(
				chunkRenderContext,
				registryModules,
				(module, renderInObject) =>
					this.renderModule(
						module,
						{ ...chunkRenderContext, factory: true, renderInObject },
						hooks
					)
			) || new RawSource("{}");
		let source = tryRunOrWebpackError(
			() => hooks.renderChunk.call(moduleSources, chunkRenderContext),
			"JavascriptModulesPlugin.getCompilationHooks().renderChunk"
		);
		source = tryRunOrWebpackError(
			() => hooks.renderContent.call(source, chunkRenderContext),
			"JavascriptModulesPlugin.getCompilationHooks().renderContent"
		);
		if (!source) {
			throw new Error(
				"JavascriptModulesPlugin error: JavascriptModulesPlugin.getCompilationHooks().renderContent plugins should return something"
			);
		}
		source = InitFragment.addToSource(
			source,
			chunkRenderContext.chunkInitFragments,
			chunkRenderContext
		);
		source = tryRunOrWebpackError(
			() => hooks.render.call(source, chunkRenderContext),
			"JavascriptModulesPlugin.getCompilationHooks().render"
		);
		if (!source) {
			throw new Error(
				"JavascriptModulesPlugin error: JavascriptModulesPlugin.getCompilationHooks().render plugins should return something"
			);
		}
		chunk.rendered = true;
		return strictHeader
			? new ConcatSource(strictHeader, source, ";")
			: renderContext.runtimeTemplate.isModule()
				? source
				: new ConcatSource(source, ";");
	}

	/**
	 * Returns the chunk's single entry module when it can be inlined at the top
	 * level of an ESM output chunk (instead of the module registry), which keeps
	 * its exports as live ESM bindings. Only a self-contained ESM entry whose
	 * top-level declarations can be lifted into the chunk scope qualifies;
	 * otherwise `undefined` is returned and the registry path is used.
	 *
	 * Static so that a plugin can decide before the chunk is rendered what it may
	 * leave out of the inlined entry's source and put back in the registry.
	 * @param {Pick<RenderContext, "chunk" | "chunkGraph" | "moduleGraph" | "runtimeTemplate" | "codeGenerationResults">} context chunk, graphs and code generation results
	 * @returns {Module | undefined} the entry module to inline, if any
	 */
	static _getEsmEntryModuleToInline(context) {
		const {
			chunk,
			chunkGraph,
			moduleGraph,
			runtimeTemplate,
			codeGenerationResults
		} = context;

		// Only a single ESM entry whose runtime lives in a separate chunk, and
		// whose top level no linked scope shares.
		if (
			!runtimeTemplate.isModule() ||
			chunk.hasRuntime() ||
			chunkGraph.getNumberOfEntryModules(chunk) !== 1 ||
			hasLinkedScope(chunk, chunkGraph, runtimeTemplate)
		) {
			return undefined;
		}
		const [entryEntry] =
			chunkGraph.getChunkEntryModulesWithChunkGroupIterable(chunk);
		const [entryModule, entrypoint] = /** @type {[Built, Entrypoint]} */ (
			entryEntry
		);

		// Module-local safety: the body is lifted verbatim, so it must use the
		// standard exports binding (not `module`/`this`) and expose top-level
		// declarations whose names can't collide with runtime/startup identifiers.
		const runtimeRequirements = chunkGraph.getModuleRuntimeRequirements(
			entryModule,
			chunk.runtime
		);
		if (
			entryModule.exportsArgument !== RuntimeGlobals.exports ||
			runtimeRequirements.has(RuntimeGlobals.module) ||
			runtimeRequirements.has(RuntimeGlobals.thisAsExports)
		) {
			return undefined;
		}
		const topLevelDeclarations =
			codeGenerationResults.getData(
				entryModule,
				chunk.runtime,
				"topLevelDeclarations"
			) ||
			(entryModule.buildInfo && entryModule.buildInfo.topLevelDeclarations);
		if (!topLevelDeclarations || topLevelDeclarations.size === 0) {
			return undefined;
		}
		for (const name of topLevelDeclarations) {
			if (RESERVED_NAMES.has(name) || name.startsWith("__webpack_")) {
				return undefined;
			}
		}

		// Self-contained: no module may import the entry, itself included (that
		// needs it in the registry), and it must not require other chunks or
		// `dependOn` parents to execute first.
		if (
			entrypoint.getParents().length > 0 ||
			getAllChunks(entrypoint, chunk, entrypoint.getRuntimeChunk()).size > 0
		) {
			return undefined;
		}
		const referenced = someInIterable(
			moduleGraph.getIncomingConnectionsByOriginModule(entryModule),
			([originModule, connections]) =>
				originModule &&
				connections.some((c) => c.isTargetActive(chunk.runtime)) &&
				someInIterable(
					chunkGraph.getModuleRuntimes(originModule),
					(runtime) => intersectRuntime(runtime, chunk.runtime) !== undefined
				)
		);
		if (referenced) return undefined;

		// The chunk's other modules share the top-level scope the entry is lifted
		// into, so its declarations must not shadow a name they read from outside.
		const compilation = runtimeTemplate.compilation;
		for (const m of chunkGraph.getChunkModulesIterableBySourceType(
			chunk,
			JAVASCRIPT_TYPE
		) || []) {
			if (m === entryModule) continue;
			if (!codeGenerationResults.has(m, chunk.runtime)) return undefined;
			const source = codeGenerationResults.getSource(
				m,
				chunk.runtime,
				JAVASCRIPT_TYPE
			);
			if (!source) continue;
			const freeNames = getSourceFreeNames(compilation, m, source);
			if (
				freeNames === null ||
				someInIterable(topLevelDeclarations, (name) => freeNames.has(name))
			) {
				return undefined;
			}
		}
		return entryModule;
	}

	/**
	 * Renders the newly generated source from rendering.
	 * @param {MainRenderContext} renderContext options object
	 * @param {CompilationHooks} hooks hooks
	 * @param {Compilation} compilation the compilation
	 * @returns {Source} the newly generated source from rendering
	 */
	renderMain(renderContext, hooks, compilation) {
		const { chunk, chunkGraph, runtimeTemplate } = renderContext;

		const runtimeRequirements = chunkGraph.getTreeRuntimeRequirements(chunk);
		const iife = runtimeTemplate.isIIFE();

		const bootstrap = this.renderBootstrap(renderContext, hooks);
		this._runtimeReads.set(renderContext, {
			header: bootstrap.header,
			freeNames: undefined
		});
		const useSourceMap = hooks.useSourceMap.call(chunk, renderContext);

		/** @type {Built[]} */
		const allModules = [
			...(chunkGraph.getOrderedChunkModulesIterableBySourceType(
				chunk,
				JAVASCRIPT_TYPE,
				compareModulesByFullName(runtimeTemplate.compilation.compiler)
			) || [])
		];

		// a linked scope is declared at the top level, after the runtime it may read
		let registryModules = allModules;
		/** @type {Module[] | undefined} */
		let linkedScopes;
		if (runtimeTemplate._crossChunkImports) {
			const { isLinkedScope } = getLinkedBindings();
			const { moduleGraph } = renderContext;
			if (allModules.some((m) => isLinkedScope(moduleGraph, m))) {
				registryModules = allModules.filter(
					(m) => !isLinkedScope(moduleGraph, m)
				);
				linkedScopes = allModules.filter((m) => isLinkedScope(moduleGraph, m));
			}
		}

		const hasEntryModules = chunkGraph.getNumberOfEntryModules(chunk) > 0;
		/** @type {Set<Built> | undefined} */
		let inlinedModules;
		if (bootstrap.allowInlineStartup && hasEntryModules) {
			inlinedModules = new Set(chunkGraph.getChunkEntryModulesIterable(chunk));
		}

		const source = new ConcatSource();
		/** @type {string} */
		let prefix;
		if (iife) {
			if (runtimeTemplate.supportsArrowFunction()) {
				source.add("/******/ (() => { // webpackBootstrap\n");
			} else {
				source.add("/******/ (function() { // webpackBootstrap\n");
			}
			prefix = "/******/ \t";
		} else {
			prefix = "/******/ ";
		}
		let allStrict = renderContext.strictMode;
		if (!allStrict && allModules.every((m) => m.buildInfo.strict)) {
			// a non-arrow bootstrap IIFE is called without a receiver, so in strict
			// mode the `this` that `output.globalObject` reads would be undefined
			const globalObjectNeedsThis =
				iife &&
				!runtimeTemplate.supportsArrowFunction() &&
				runtimeTemplate.globalObjectUsesThis();
			const strictBailout =
				hooks.strictRuntimeBailout.call(renderContext) ||
				(globalObjectNeedsThis
					? "'output.globalObject' reads 'this'"
					: undefined);
			if (strictBailout) {
				source.add(
					`${prefix}${Template.toLineComment(
						`runtime can't be in strict mode because ${strictBailout}.`
					)}\n`
				);
			} else {
				allStrict = true;
				source.add(`${prefix}"use strict";\n`);
			}
		}

		/** @type {ChunkRenderContext} */
		const chunkRenderContext = {
			...renderContext,
			chunkInitFragments: [],
			strictMode: allStrict
		};

		const chunkModules = Template.renderChunkModules(
			chunkRenderContext,
			inlinedModules
				? registryModules.filter((m) => !inlinedModules.has(m))
				: registryModules,
			(module, renderInObject) =>
				this.renderModule(
					module,
					{ ...chunkRenderContext, factory: true, renderInObject },
					hooks
				),
			prefix
		);
		if (
			chunkModules ||
			runtimeRequirements.has(RuntimeGlobals.moduleFactories) ||
			runtimeRequirements.has(RuntimeGlobals.moduleFactoriesAddOnly) ||
			runtimeRequirements.has(RuntimeGlobals.require)
		) {
			source.add(`${prefix}var __webpack_modules__ = (`);
			source.add(chunkModules || "{}");
			source.add(");\n");
			source.add(
				"/************************************************************************/\n"
			);
		}

		if (bootstrap.header.length > 0) {
			const header = `${Template.asString(bootstrap.header)}\n`;
			source.add(
				new PrefixSource(
					prefix,
					useSourceMap
						? new OriginalSource(header, "webpack/bootstrap")
						: new RawSource(header)
				)
			);
			source.add(
				"/************************************************************************/\n"
			);
		}

		const runtimeModules =
			renderContext.chunkGraph.getChunkRuntimeModulesInOrder(chunk);

		if (runtimeModules.length > 0) {
			source.add(
				new PrefixSource(
					prefix,
					Template.renderRuntimeModules(runtimeModules, chunkRenderContext)
				)
			);
			source.add(
				"/************************************************************************/\n"
			);
			// runtimeRuntimeModules calls codeGeneration
			for (const module of runtimeModules) {
				compilation.codeGeneratedModules.add(module);
			}
		}
		if (linkedScopes !== undefined) {
			for (const m of linkedScopes) {
				const scopeSource = this.renderModule(
					m,
					{ ...chunkRenderContext, factory: false },
					hooks
				);
				if (scopeSource) source.add(scopeSource);
			}
		}
		if (inlinedModules) {
			if (bootstrap.beforeStartup.length > 0) {
				const beforeStartup = `${Template.asString(bootstrap.beforeStartup)}\n`;
				source.add(
					new PrefixSource(
						prefix,
						useSourceMap
							? new OriginalSource(beforeStartup, "webpack/before-startup")
							: new RawSource(beforeStartup)
					)
				);
			}
			const lastInlinedModule = /** @type {Module} */ (last(inlinedModules));
			const startupSource = new ConcatSource();

			const avoidEntryIife = compilation.options.optimization.avoidEntryIife;
			/** @type {RenamedInlinedModules | false} */
			let renamedInlinedModule = false;
			let inlinedInIIFE = false;
			// the startup reads the exports the way the last entry was rendered
			let lastInlinedInIIFE = false;
			// an unwrapped module may end in an expression the next one would continue
			let needsSeparator = false;

			if (avoidEntryIife) {
				renamedInlinedModule = this._getRenamedInlineModule(
					compilation,
					allModules,
					renderContext,
					inlinedModules,
					chunkRenderContext,
					hooks,
					allStrict,
					Boolean(chunkModules)
				);
			}

			for (const m of inlinedModules) {
				const runtimeRequirements = chunkGraph.getModuleRuntimeRequirements(
					m,
					chunk.runtime
				);
				const exports = runtimeRequirements.has(RuntimeGlobals.exports);
				const webpackExports =
					exports && m.exportsArgument === RuntimeGlobals.exports;

				const innerStrict = !allStrict && m.buildInfo.strict;

				let iife = innerStrict
					? "it needs to be in strict mode."
					: inlinedModules.size > 1 && !renamedInlinedModule
						? "it needs to be isolated against other entry modules."
						: chunkModules && !renamedInlinedModule
							? "it needs to be isolated against other modules in the chunk."
							: exports && !webpackExports
								? `it uses a non-standard name for the exports (${m.exportsArgument}).`
								: exports && m !== lastInlinedModule
									? "it needs its own exports object."
									: hooks.embedInRuntimeBailout.call(m, renderContext);
				// a top-level `return` would skip the code after it
				if (!iife && m.buildInfo.topLevelReturn) {
					iife = "it has a top-level return.";
				}

				if (iife) {
					inlinedInIIFE = true;
				}
				if (m === lastInlinedModule) {
					lastInlinedInIIFE = Boolean(iife);
				}

				const renderedModule = renamedInlinedModule
					? renamedInlinedModule.sources.get(m)
					: this.renderModule(
							m,
							{
								...chunkRenderContext,
								factory: false,
								inlinedInIIFE
							},
							hooks
						);

				if (renderedModule) {
					if (needsSeparator) startupSource.add(";\n");
					/** @type {string} */
					let footer;
					if (iife !== undefined) {
						startupSource.add(
							`${Template.toLineComment(
								`This entry needs to be wrapped in an IIFE because ${iife}`
							)}\n`
						);
						const arrow = runtimeTemplate.supportsArrowFunction();
						if (arrow) {
							startupSource.add("(() => {\n");
							footer = "\n})();\n\n";
						} else {
							startupSource.add("!function() {\n");
							footer = "\n}();\n";
						}
						if (innerStrict) startupSource.add('"use strict";\n');
					} else {
						footer = "\n";
					}
					if (exports) {
						if (m !== lastInlinedModule) {
							startupSource.add(
								`${runtimeTemplate.renderLet()} ${m.exportsArgument} = {};\n`
							);
						} else if (m.exportsArgument !== RuntimeGlobals.exports) {
							startupSource.add(
								`${runtimeTemplate.renderLet()} ${m.exportsArgument} = ${
									RuntimeGlobals.exports
								};\n`
							);
						}
					}
					startupSource.add(renderedModule);
					startupSource.add(footer);
					needsSeparator = iife === undefined;
				}
			}
			if (runtimeRequirements.has(RuntimeGlobals.onChunksLoaded)) {
				startupSource.add(
					`${RuntimeGlobals.exports} = ${RuntimeGlobals.onChunksLoaded}(${RuntimeGlobals.exports});\n`
				);
			}
			/** @type {StartupRenderContext} */
			const startupRenderContext = {
				...renderContext,
				inlined: true,
				inlinedInIIFE: lastInlinedInIIFE,
				needExportsDeclaration: runtimeRequirements.has(RuntimeGlobals.exports),
				renamedDeclarations: renamedInlinedModule
					? renamedInlinedModule.renamedDeclarations.get(lastInlinedModule)
					: undefined
			};
			let renderedStartup = hooks.renderStartup.call(
				startupSource,
				lastInlinedModule,
				startupRenderContext
			);
			const lastInlinedModuleRequirements =
				chunkGraph.getModuleRuntimeRequirements(
					lastInlinedModule,
					chunk.runtime
				);
			if (
				// `onChunksLoaded` reads and reassigns `__webpack_exports__`
				runtimeRequirements.has(RuntimeGlobals.onChunksLoaded) ||
				// Top-level `__webpack_exports__` will be returned
				runtimeRequirements.has(RuntimeGlobals.returnExportsFromRuntime) ||
				// Custom exports argument aliases from `__webpack_exports__`
				(lastInlinedModuleRequirements.has(RuntimeGlobals.exports) &&
					lastInlinedModule.exportsArgument !== RuntimeGlobals.exports)
			) {
				startupRenderContext.needExportsDeclaration = true;
			}
			if (startupRenderContext.needExportsDeclaration) {
				renderedStartup = new ConcatSource(
					`${runtimeTemplate.renderLet()} ${RuntimeGlobals.exports} = {};\n`,
					renderedStartup
				);
			}
			source.add(renderedStartup);
			if (bootstrap.afterStartup.length > 0) {
				const afterStartup = `${Template.asString(bootstrap.afterStartup)}\n`;
				source.add(
					new PrefixSource(
						prefix,
						useSourceMap
							? new OriginalSource(afterStartup, "webpack/after-startup")
							: new RawSource(afterStartup)
					)
				);
			}
		} else {
			const lastEntryModule =
				/** @type {Module} */
				(last(chunkGraph.getChunkEntryModulesIterable(chunk)));
			/** @type {(content: string[], name: string) => Source} */
			const toSource = useSourceMap
				? (content, name) =>
						new OriginalSource(Template.asString(content), name)
				: (content) => new RawSource(Template.asString(content));
			source.add(
				new PrefixSource(
					prefix,
					new ConcatSource(
						toSource(bootstrap.beforeStartup, "webpack/before-startup"),
						"\n",
						hooks.renderStartup.call(
							toSource([...bootstrap.startup, ""], "webpack/startup"),
							lastEntryModule,
							{
								...renderContext,
								inlined: false,
								needExportsDeclaration: true,
								exportsAwaited: bootstrap.exportsAwaited
							}
						),
						toSource(bootstrap.afterStartup, "webpack/after-startup"),
						"\n"
					)
				)
			);
		}
		if (
			hasEntryModules &&
			runtimeRequirements.has(RuntimeGlobals.returnExportsFromRuntime)
		) {
			source.add(`${prefix}return ${RuntimeGlobals.exports};\n`);
		}
		if (iife) {
			source.add("/******/ })()\n");
		}

		/** @type {Source} */
		let finalSource = tryRunOrWebpackError(
			() => hooks.renderMain.call(source, renderContext),
			"JavascriptModulesPlugin.getCompilationHooks().renderMain"
		);
		if (!finalSource) {
			throw new Error(
				"JavascriptModulesPlugin error: JavascriptModulesPlugin.getCompilationHooks().renderMain plugins should return something"
			);
		}
		finalSource = tryRunOrWebpackError(
			() => hooks.renderContent.call(finalSource, renderContext),
			"JavascriptModulesPlugin.getCompilationHooks().renderContent"
		);
		if (!finalSource) {
			throw new Error(
				"JavascriptModulesPlugin error: JavascriptModulesPlugin.getCompilationHooks().renderContent plugins should return something"
			);
		}

		finalSource = InitFragment.addToSource(
			finalSource,
			chunkRenderContext.chunkInitFragments,
			chunkRenderContext
		);
		finalSource = tryRunOrWebpackError(
			() => hooks.render.call(finalSource, renderContext),
			"JavascriptModulesPlugin.getCompilationHooks().render"
		);
		if (!finalSource) {
			throw new Error(
				"JavascriptModulesPlugin error: JavascriptModulesPlugin.getCompilationHooks().render plugins should return something"
			);
		}
		chunk.rendered = true;
		return iife ? new ConcatSource(finalSource, ";") : finalSource;
	}

	/**
	 * Updates hash with bootstrap.
	 * @param {Hash} hash the hash to be updated
	 * @param {RenderBootstrapContext} renderContext options object
	 * @param {CompilationHooks} hooks hooks
	 */
	updateHashWithBootstrap(hash, renderContext, hooks) {
		const bootstrap = this.renderBootstrap(renderContext, hooks);
		for (const _k of Object.keys(bootstrap)) {
			const key = /** @type {keyof Bootstrap} */ (_k);
			hash.update(key);
			if (Array.isArray(bootstrap[key])) {
				for (const line of /** @type {string[]} */ (bootstrap[key])) {
					hash.update(line);
				}
			} else {
				hash.update(JSON.stringify(bootstrap[key]));
			}
		}
	}

	/**
	 * Renders the generated source of the bootstrap code.
	 * @param {RenderBootstrapContext} renderContext options object
	 * @param {CompilationHooks} hooks hooks
	 * @returns {Bootstrap} the generated source of the bootstrap code
	 */
	renderBootstrap(renderContext, hooks) {
		const {
			chunkGraph,
			codeGenerationResults,
			moduleGraph,
			chunk,
			runtimeTemplate
		} = renderContext;

		const runtimeRequirements = chunkGraph.getTreeRuntimeRequirements(chunk);

		const requireFunction = runtimeRequirements.has(RuntimeGlobals.require);
		const moduleCache = runtimeRequirements.has(RuntimeGlobals.moduleCache);
		const moduleFactories = runtimeRequirements.has(
			RuntimeGlobals.moduleFactories
		);
		const moduleUsed = runtimeRequirements.has(RuntimeGlobals.module);
		const requireScopeUsed = runtimeRequirements.has(
			RuntimeGlobals.requireScope
		);
		const interceptModuleExecution = runtimeRequirements.has(
			RuntimeGlobals.interceptModuleExecution
		);

		// an entry called past `__webpack_require__` never enters the module
		// cache, so `require.main` and `require.cache` would miss it
		const useRequire =
			requireFunction || interceptModuleExecution || moduleUsed || moduleCache;

		/**
		 * @type {Bootstrap}
		 */
		const result = {
			header: [],
			beforeStartup: [],
			startup: [],
			afterStartup: [],
			allowInlineStartup: true,
			exportsAwaited: false
		};

		const { header: buf, startup, beforeStartup, afterStartup } = result;

		if (result.allowInlineStartup && moduleFactories) {
			startup.push(
				"// module factories are used so entry inlining is disabled"
			);
			result.allowInlineStartup = false;
		}
		if (result.allowInlineStartup && moduleCache) {
			startup.push("// module cache are used so entry inlining is disabled");
			result.allowInlineStartup = false;
		}
		if (result.allowInlineStartup && interceptModuleExecution) {
			startup.push(
				"// module execution is intercepted so entry inlining is disabled"
			);
			result.allowInlineStartup = false;
		}
		if (
			result.allowInlineStartup &&
			hasLinkedScope(chunk, chunkGraph, runtimeTemplate)
		) {
			startup.push(
				"// a linked scope shares the top level so entry inlining is disabled"
			);
			result.allowInlineStartup = false;
		}

		const bootstrapCst = runtimeTemplate.renderRuntimeDeclaration();
		if (useRequire) {
			buf.push("// The module cache");
			buf.push(`${bootstrapCst} __webpack_module_cache__ = {};`);
			buf.push("");
		}

		if (runtimeRequirements.has(RuntimeGlobals.makeDeferredNamespaceObject)) {
			// The deferred namespace drops its proxy handlers once the module has
			// initialized, which needs every deferred import of it to reach the exports
			// object before evaluation.
			buf.push("// The deferred module cache");
			buf.push(`${bootstrapCst} __webpack_module_deferred_exports__ = {};`);
			// Every defer-import site for one module must yield the same Deferred
			// Module Namespace, distinct from any eager one, so the proxy is cached
			// here for call sites in different files to share.
			buf.push("// The deferred namespace cache");
			buf.push(
				`${bootstrapCst} __webpack_module_deferred_namespace_cache__ = {};`
			);
			buf.push("");
		}

		if (useRequire) {
			buf.push("// The require function");
			buf.push(`function ${RuntimeGlobals.require}(moduleId) {`);
			buf.push(Template.indent(this.renderRequire(renderContext, hooks)));
			buf.push("}");
			buf.push("");
		} else if (runtimeRequirements.has(RuntimeGlobals.requireScope)) {
			buf.push("// The require scope");
			buf.push(`${bootstrapCst} ${RuntimeGlobals.require} = {};`);
			buf.push("");
		}

		if (
			moduleFactories ||
			runtimeRequirements.has(RuntimeGlobals.moduleFactoriesAddOnly)
		) {
			buf.push("// expose the modules object (__webpack_modules__)");
			buf.push(`${RuntimeGlobals.moduleFactories} = __webpack_modules__;`);
			buf.push("");
		}

		if (moduleCache) {
			buf.push("// expose the module cache");
			buf.push(`${RuntimeGlobals.moduleCache} = __webpack_module_cache__;`);
			buf.push("");
		}

		if (interceptModuleExecution) {
			buf.push("// expose the module execution interceptor");
			buf.push(`${RuntimeGlobals.interceptModuleExecution} = [];`);
			buf.push("");
		}

		if (!runtimeRequirements.has(RuntimeGlobals.startupNoDefault)) {
			if (chunkGraph.getNumberOfEntryModules(chunk) > 0) {
				/** @type {string[]} */
				const buf2 = [];
				const runtimeRequirements =
					chunkGraph.getTreeRuntimeRequirements(chunk);
				buf2.push("// Load entry module and return exports");

				/** @type {EntryModuleWithChunkGroup[]} */
				const jsEntries = [];
				for (const [
					entryModule,
					entrypoint
				] of chunkGraph.getChunkEntryModulesWithChunkGroupIterable(chunk)) {
					if (
						chunkGraph.getModuleSourceTypes(entryModule).has(JAVASCRIPT_TYPE)
					) {
						jsEntries.push([entryModule, entrypoint]);
					}
				}
				const entryOptions = chunk.getEntryOptions();
				const library =
					entryOptions && entryOptions.library !== undefined
						? entryOptions.library
						: runtimeTemplate.compilation.options.output.library;
				const mergedModules = mergedEntryModulesOfLibrary(
					library,
					chunk,
					chunkGraph
				);
				const merge = mergedModules !== undefined;
				// `await` is legal only at an ESM chunk's top level, never in the
				// startup function below, and only where the target parses it. A
				// classic worker's chunk is a script.
				const canAwaitEntry =
					runtimeTemplate.isModule() &&
					runtimeTemplate.supportsTopLevelAwait() &&
					!(entryOptions && entryOptions.classicWorker) &&
					!runtimeRequirements.has(RuntimeGlobals.startup) &&
					!(
						runtimeRequirements.has(RuntimeGlobals.startupOnlyBefore) &&
						runtimeRequirements.has(RuntimeGlobals.startupOnlyAfter)
					);
				if (merge && result.allowInlineStartup) {
					buf2.push(
						"// The exports of the entry modules are merged so they can't be inlined"
					);
					result.allowInlineStartup = false;
				}
				/** @type {string[]} */
				const awaitedEntries = [];
				/** @type {Map<Module, string>} */
				const mergedTargets = new Map();
				let i = jsEntries.length;
				for (const [entryModule, entrypoint] of jsEntries) {
					const chunks =
						/** @type {Entrypoint} */
						(entrypoint).chunks.filter((c) => c !== chunk);
					if (result.allowInlineStartup && chunks.length > 0) {
						buf2.push(
							"// This entry module depends on other loaded chunks and execution need to be delayed"
						);
						result.allowInlineStartup = false;
					}
					if (
						result.allowInlineStartup &&
						someInIterable(
							moduleGraph.getIncomingConnectionsByOriginModule(entryModule),
							([originModule, connections]) =>
								originModule &&
								connections.some((c) => c.isTargetActive(chunk.runtime)) &&
								someInIterable(
									chunkGraph.getModuleRuntimes(originModule),
									(runtime) =>
										intersectRuntime(runtime, chunk.runtime) !== undefined
								)
						)
					) {
						buf2.push(
							"// This entry module is referenced by other modules so it can't be inlined"
						);
						// Its exports are then read off the exports object, and a property
						// read is not something a consumer of the bundle can drop.
						runtimeTemplate.analyzableBailout(
							entryModule,
							"the entry is referenced by other modules, so its exports are read off the exports object and a consumer cannot drop them"
						);
						result.allowInlineStartup = false;
					}

					/** @type {undefined | CodeGenerationResultData} */
					let data;
					if (codeGenerationResults.has(entryModule, chunk.runtime)) {
						const result = codeGenerationResults.get(
							entryModule,
							chunk.runtime
						);
						data = result.data;
					}
					if (
						result.allowInlineStartup &&
						(!data || !data.get("topLevelDeclarations")) &&
						(!entryModule.buildInfo ||
							!entryModule.buildInfo.topLevelDeclarations)
					) {
						buf2.push(
							"// This entry module doesn't tell about it's top-level declarations so it can't be inlined"
						);
						result.allowInlineStartup = false;
					}
					if (result.allowInlineStartup) {
						// the bail-out above already established that one of the two
						// sources carries them
						const topLevelDeclarations =
							(data && data.get("topLevelDeclarations")) ||
							/** @type {BuildInfo} */ (entryModule.buildInfo)
								.topLevelDeclarations;
						for (const name of CHUNK_RUNTIME_DECLARATIONS) {
							if (/** @type {Set<string>} */ (topLevelDeclarations).has(name)) {
								buf2.push(
									`// This entry module declares '${name}' on top-level, which the runtime also declares, so it can't be inlined`
								);
								result.allowInlineStartup = false;
								break;
							}
						}
					}
					if (result.allowInlineStartup) {
						const bailout = hooks.inlineInRuntimeBailout.call(
							entryModule,
							renderContext
						);
						if (bailout !== undefined) {
							buf2.push(
								Template.toLineComment(
									`This entry module can't be inlined because ${bailout}`
								)
							);
							result.allowInlineStartup = false;
						}
					}
					i--;
					const moduleId = chunkGraph.getModuleId(entryModule);
					const entryRuntimeRequirements =
						chunkGraph.getModuleRuntimeRequirements(entryModule, chunk.runtime);
					let moduleIdExpr = JSON.stringify(moduleId);
					if (runtimeRequirements.has(RuntimeGlobals.entryModuleId)) {
						moduleIdExpr = `${RuntimeGlobals.entryModuleId} = ${moduleIdExpr}`;
					}
					if (
						result.allowInlineStartup &&
						entryRuntimeRequirements.has(RuntimeGlobals.module)
					) {
						result.allowInlineStartup = false;
						buf2.push(
							"// This entry module used 'module' so it can't be inlined"
						);
					}
					if (
						result.allowInlineStartup &&
						entryRuntimeRequirements.has(RuntimeGlobals.thisAsExports)
					) {
						buf2.push(
							"// This entry module used `this` as exports so it can't be inlined"
						);
						result.allowInlineStartup = false;
					}

					// `__webpack_exports__` may be reassigned later, by the
					// `onChunksLoaded` wrapper, a top-level `await` bridge or other
					// codegen, so it is never declared as a constant.
					const exportsDecl = runtimeTemplate.renderLet();
					// Merging reads every entry back, so each one needs a variable of
					// its own; without it only the last entry (`i === 0`) is exported.
					const target =
						i === 0 && !merge
							? RuntimeGlobals.exports
							: `${RuntimeGlobals.exports}_${i}`;
					if (merge) mergedTargets.set(entryModule, target);
					if (chunks.length > 0) {
						const awaitEntry =
							canAwaitEntry && moduleGraph.isAsync(entryModule);
						// The wrapper hands back nothing until the flush below runs the
						// entry, so a captured one is caught by the entry call itself.
						const capture = awaitEntry || merge;
						if (capture && target !== RuntimeGlobals.exports) {
							buf2.push(`${exportsDecl} ${target};`);
						}
						const entryCall = `${RuntimeGlobals.require}(${moduleIdExpr})`;
						buf2.push(
							`${
								i === 0 && !merge
									? `${exportsDecl} ${RuntimeGlobals.exports} = `
									: ""
							}${RuntimeGlobals.onChunksLoaded}(undefined, ${toJsStringLiteral(
								chunks.map((c) => c.id)
							)}, ${runtimeTemplate.returningFunction(
								capture ? `(${target} = ${entryCall})` : entryCall
							)})`
						);
						if (awaitEntry) awaitedEntries.push(target);
					} else if (useRequire) {
						// An async entry nobody awaits settles after the bundle did,
						// which orphans its rejection.
						const awaitEntry =
							canAwaitEntry && moduleGraph.isAsync(entryModule);
						const needsDecl = i === 0 || awaitEntry || merge;
						buf2.push(
							`${needsDecl ? `${exportsDecl} ${target} = ` : ""}${
								RuntimeGlobals.require
							}(${moduleIdExpr});`
						);
						if (awaitEntry) awaitedEntries.push(target);
					} else {
						if (i === 0 || merge) {
							buf2.push(`${exportsDecl} ${target} = {};`);
						}
						const needThisAsExports = entryRuntimeRequirements.has(
							RuntimeGlobals.thisAsExports
						);

						/** @type {string[]} */
						const args = [];
						if (
							requireScopeUsed ||
							entryRuntimeRequirements.has(RuntimeGlobals.exports)
						) {
							const exportsArg = i === 0 || merge ? target : "{}";
							args.push("0", exportsArg);
							if (requireScopeUsed) {
								args.push(RuntimeGlobals.require);
							}
						}
						buf2.push(
							Template.asString(
								(() => {
									if (needThisAsExports) {
										const comma = args.length ? "," : "";
										return `__webpack_modules__[${moduleIdExpr}].call(${
											merge ? target : RuntimeGlobals.exports
										}${comma}${args.join(",")});`;
									}
									return `__webpack_modules__[${moduleIdExpr}](${args.join(
										","
									)});`;
								})()
							)
						);
					}
				}
				if (runtimeRequirements.has(RuntimeGlobals.onChunksLoaded)) {
					buf2.push(
						merge
							? `${RuntimeGlobals.onChunksLoaded}();`
							: `${RuntimeGlobals.exports} = ${RuntimeGlobals.onChunksLoaded}(${RuntimeGlobals.exports});`
					);
				}
				buf2.push(...renderAwaitedEntries(awaitedEntries));
				result.exportsAwaited = awaitedEntries.includes(RuntimeGlobals.exports);
				// Every entry has run by now, and the getters below read through to
				// whichever one provides each name.
				if (merge) {
					const { exports, namespace } = getMergedExports(
						mergedModules,
						moduleGraph,
						chunk.runtime
					);
					buf2.push(
						`${runtimeTemplate.renderLet()} ${RuntimeGlobals.exports} = {};`
					);
					if (namespace) {
						buf2.push(
							`${RuntimeGlobals.makeNamespaceObject}(${RuntimeGlobals.exports});`
						);
					}
					if (exports.length > 0) {
						const bindings = exports.map(
							({ name, module, usedName }) =>
								`${JSON.stringify(name)}, ${runtimeTemplate.returningFunction(
									`${mergedTargets.get(module)}${propertyAccess([usedName])}`
								)}`
						);
						buf2.push(
							`${RuntimeGlobals.definePropertyGetters}(${
								RuntimeGlobals.exports
							}, [${bindings.join(", ")}]);`
						);
					}
				}
				if (
					runtimeRequirements.has(RuntimeGlobals.startup) ||
					(runtimeRequirements.has(RuntimeGlobals.startupOnlyBefore) &&
						runtimeRequirements.has(RuntimeGlobals.startupOnlyAfter))
				) {
					result.allowInlineStartup = false;
					buf.push("// the startup function");
					buf.push(
						`${RuntimeGlobals.startup} = ${runtimeTemplate.basicFunction("", [
							...buf2,
							`return ${RuntimeGlobals.exports};`
						])};`
					);
					buf.push("");
					startup.push("// run startup");
					startup.push(
						`var ${RuntimeGlobals.exports} = ${RuntimeGlobals.startup}();`
					);
				} else if (runtimeRequirements.has(RuntimeGlobals.startupOnlyBefore)) {
					buf.push("// the startup function");
					buf.push(
						`${RuntimeGlobals.startup} = ${runtimeTemplate.emptyFunction()};`
					);
					beforeStartup.push("// run runtime startup");
					beforeStartup.push(`${RuntimeGlobals.startup}();`);
					startup.push("// startup");
					startup.push(Template.asString(buf2));
				} else if (runtimeRequirements.has(RuntimeGlobals.startupOnlyAfter)) {
					buf.push("// the startup function");
					buf.push(
						`${RuntimeGlobals.startup} = ${runtimeTemplate.emptyFunction()};`
					);
					startup.push("// startup");
					startup.push(Template.asString(buf2));
					afterStartup.push("// run runtime startup");
					afterStartup.push(`${RuntimeGlobals.startup}();`);
				} else {
					startup.push("// startup");
					startup.push(Template.asString(buf2));
				}
			} else if (
				runtimeRequirements.has(RuntimeGlobals.startup) ||
				runtimeRequirements.has(RuntimeGlobals.startupOnlyBefore) ||
				runtimeRequirements.has(RuntimeGlobals.startupOnlyAfter)
			) {
				buf.push(
					"// the startup function",
					"// It's empty as no entry modules are in this chunk",
					`${RuntimeGlobals.startup} = ${runtimeTemplate.emptyFunction()};`,
					""
				);
			}
		} else if (
			runtimeRequirements.has(RuntimeGlobals.startup) ||
			runtimeRequirements.has(RuntimeGlobals.startupOnlyBefore) ||
			runtimeRequirements.has(RuntimeGlobals.startupOnlyAfter)
		) {
			result.allowInlineStartup = false;
			buf.push(
				"// the startup function",
				"// It's empty as some runtime module handles the default behavior",
				`${RuntimeGlobals.startup} = ${runtimeTemplate.emptyFunction()};`
			);
			startup.push("// run startup");
			startup.push(
				`var ${RuntimeGlobals.exports} = ${RuntimeGlobals.startup}();`
			);
		}
		return result;
	}

	/**
	 * Renders the generated source of the require function.
	 * @param {RenderBootstrapContext} renderContext options object
	 * @param {CompilationHooks} hooks hooks
	 * @returns {string} the generated source of the require function
	 */
	renderRequire(renderContext, hooks) {
		const { chunk, chunkGraph, runtimeTemplate } = renderContext;
		const outputOptions = runtimeTemplate.compilation.options.output;
		const cst = runtimeTemplate.renderRuntimeDeclaration();
		const lt = cst;
		const runtimeRequirements = chunkGraph.getTreeRuntimeRequirements(chunk);

		/**
		 * Renders missing module error.
		 * @param {string} condition guard expression
		 * @returns {string[]} source
		 */
		const renderMissingModuleError = (condition) =>
			outputOptions.strictModuleResolution
				? [
						`if (${condition}) {`,
						Template.indent([
							"delete __webpack_module_cache__[moduleId];",
							`${cst} e = new Error("Cannot find module '" + moduleId + "'");`,
							"e.code = 'MODULE_NOT_FOUND';",
							"throw e;"
						]),
						"}"
					]
				: [];

		const moduleExecution = runtimeRequirements.has(
			RuntimeGlobals.interceptModuleExecution
		)
			? Template.asString([
					`${cst} execOptions = { id: moduleId, module: module, factory: __webpack_modules__[moduleId], require: ${RuntimeGlobals.require} };`,
					`${RuntimeGlobals.interceptModuleExecution}.forEach(function(handler) { handler(execOptions); });`,
					...renderMissingModuleError("!execOptions.factory"),
					"module = execOptions.module;",
					"execOptions.factory.call(module.exports, module, module.exports, execOptions.require);"
				])
			: Template.asString(
					runtimeRequirements.has(RuntimeGlobals.thisAsExports)
						? [
								...renderMissingModuleError(
									"!(moduleId in __webpack_modules__)"
								),
								`__webpack_modules__[moduleId].call(module.exports, module, module.exports, ${RuntimeGlobals.require});`
							]
						: [
								...renderMissingModuleError(
									"!(moduleId in __webpack_modules__)"
								),
								`__webpack_modules__[moduleId](module, module.exports, ${RuntimeGlobals.require});`
							]
				);
		const needModuleId = runtimeRequirements.has(RuntimeGlobals.moduleId);
		const needModuleLoaded = runtimeRequirements.has(
			RuntimeGlobals.moduleLoaded
		);
		const needModuleDefer = runtimeRequirements.has(
			RuntimeGlobals.makeDeferredNamespaceObject
		);
		// Both deferred-namespace runtimes re-invoke `__webpack_require__` on access,
		// so an evaluation error must be retained and re-thrown. The optimized one
		// skips the deferred exports object, hence the separate flag.
		const needModuleDeferAny =
			needModuleDefer ||
			runtimeRequirements.has(
				RuntimeGlobals.makeOptimizedDeferredNamespaceObject
			);
		const needModuleErrorCaching =
			outputOptions.strictModuleErrorHandling || needModuleDeferAny;
		// `module` is reassigned by the interceptModuleExecution path; use `let`.
		const moduleDecl = runtimeRequirements.has(
			RuntimeGlobals.interceptModuleExecution
		)
			? lt
			: cst;
		const content = Template.asString([
			"// Check if module is in cache",
			`${cst} cachedModule = __webpack_module_cache__[moduleId];`,
			"if (cachedModule !== undefined) {",
			Template.indent(
				needModuleErrorCaching
					? [
							"if (cachedModule.error !== undefined) throw cachedModule.error;",
							"return cachedModule.exports;"
						]
					: "return cachedModule.exports;"
			),
			"}",
			"// Create a new module (and put it into the cache)",
			`${moduleDecl} module = __webpack_module_cache__[moduleId] = {`,
			Template.indent([
				needModuleId ? "id: moduleId," : "// no module.id needed",
				needModuleLoaded ? "loaded: false," : "// no module.loaded needed",
				needModuleDefer
					? "exports: __webpack_module_deferred_exports__[moduleId] || {}"
					: "exports: {}"
			]),
			"};",
			"",
			outputOptions.strictModuleExceptionHandling && !needModuleErrorCaching
				? Template.asString([
						"// Execute the module function",
						`${lt} threw = true;`,
						"try {",
						Template.indent([
							moduleExecution,
							"threw = false;",
							...(needModuleDefer
								? ["delete __webpack_module_deferred_exports__[moduleId];"]
								: [])
						]),
						"} finally {",
						Template.indent([
							"if(threw) delete __webpack_module_cache__[moduleId];"
						]),
						"}"
					])
				: // eslint-disable-next-line unicorn/prefer-minimal-ternary
					needModuleErrorCaching
					? Template.asString([
							"// Execute the module function",
							// Mark the module as evaluating so a deferred namespace that
							// forces evaluation of an already-evaluating module can throw
							// instead of exposing its partial exports.
							...(needModuleDeferAny ? ["module.evaluating = true;"] : []),
							"try {",
							Template.indent([
								moduleExecution,
								...(needModuleDefer
									? ["delete __webpack_module_deferred_exports__[moduleId];"]
									: []),
								...(needModuleDeferAny ? ["module.evaluating = false;"] : [])
							]),
							"} catch(e) {",
							Template.indent([
								...(needModuleDeferAny ? ["module.evaluating = false;"] : []),
								"module.error = e;",
								"throw e;"
							]),
							"}"
						])
					: Template.asString([
							"// Execute the module function",
							moduleExecution,
							...(needModuleDefer
								? ["delete __webpack_module_deferred_exports__[moduleId];"]
								: [])
						]),
			needModuleLoaded
				? Template.asString([
						"",
						"// Flag the module as loaded",
						`${RuntimeGlobals.moduleLoaded} = true;`,
						""
					])
				: "",
			"// Return the exports of the module",
			"return module.exports;"
		]);
		return tryRunOrWebpackError(
			() => hooks.renderRequire.call(content, renderContext),
			"JavascriptModulesPlugin.getCompilationHooks().renderRequire"
		);
	}

	/**
	 * Returns the names the runtime around an inlined entry reads from outside, per
	 * part of it; chunks share the parts their runtimes have in common.
	 * @param {RenderContext} renderContext render context
	 * @param {Compilation} compilation the compilation
	 * @returns {(Set<string> | null)[]} free names, null for a part that can't be analysed
	 */
	_getRuntimeFreeNames(renderContext, compilation) {
		const reads = this._runtimeReads.get(renderContext);
		if (reads === undefined) return [];
		if (reads.freeNames !== undefined) return reads.freeNames;
		let cache = this._runtimeFreeNamesCache.get(compilation);
		if (cache === undefined) {
			cache = new Map();
			this._runtimeFreeNamesCache.set(compilation, cache);
		}
		const { chunk, chunkGraph, codeGenerationResults } = renderContext;
		const codes = [Template.asString(reads.header)];
		for (const module of chunkGraph.getChunkRuntimeModulesInOrder(chunk)) {
			const source = codeGenerationResults.getSource(
				module,
				chunk.runtime,
				WEBPACK_MODULE_TYPE_RUNTIME
			);
			if (source) codes.push(/** @type {string} */ (source.source()));
		}
		reads.freeNames = [];
		for (const code of codes) {
			if (code === "") continue;
			let freeNames = cache.get(code);
			if (freeNames === undefined) {
				freeNames = parseFreeNames(compilation, code);
				cache.set(code, freeNames);
			}
			reads.freeNames.push(freeNames);
		}
		return reads.freeNames;
	}

	/**
	 * Returns why the runtime would read an inlined entry's binding in place of a
	 * name from outside.
	 * @param {Module} module the inlined entry
	 * @param {RenderContext} renderContext render context
	 * @param {Compilation} compilation the compilation
	 * @returns {string | undefined} the reason, undefined when it reads none
	 */
	_getRuntimeShadowingReason(module, renderContext, compilation) {
		const { chunk, chunkGraph, codeGenerationResults } = renderContext;
		const declarations =
			codeGenerationResults.getData(
				module,
				chunk.runtime,
				"topLevelDeclarations"
			) ||
			(module.buildInfo && module.buildInfo.topLevelDeclarations);
		if (!declarations) return;
		const globalNames = getGlobalNames();
		if (
			!someInIterable(declarations, (name) => globalNames.has(name)) &&
			/** @type {string[]} */ (
				renderContext.runtimeTemplate.outputOptions.globalObject.match(
					IDENTIFIERS_REGEXP
				) || []
			).every((name) => !declarations.has(name))
		) {
			return;
		}
		// A library entry whose export helpers were dropped can only export its
		// bindings directly, which an IIFE would hide.
		const needed = chunkGraph.getModuleRuntimeRequirements(
			module,
			chunk.runtime
		);
		const available = chunkGraph.getTreeRuntimeRequirements(chunk);
		if (
			(needed.has(RuntimeGlobals.definePropertyGetters) &&
				!available.has(RuntimeGlobals.definePropertyGetters)) ||
			(needed.has(RuntimeGlobals.makeNamespaceObject) &&
				!available.has(RuntimeGlobals.makeNamespaceObject))
		) {
			return;
		}
		// A concatenated library exports its bindings directly, where the exports
		// object an IIFE fills would give a copy of one reassigned later.
		const meta = compilation.moduleGraph.getMetaIfExisting(module);
		if (
			meta !== undefined &&
			meta.onDemandExports &&
			module.is("concatenated") &&
			someInIterable(module.getSourceModules(), (source) =>
				source.dependencies.some((dependency) =>
					isDependencyKind(dependency, "esm-live-export")
				)
			)
		) {
			return;
		}
		// The runtime reads a few names where an entry may declare thousands.
		for (const freeNames of this._getRuntimeFreeNames(
			renderContext,
			compilation
		)) {
			if (freeNames === null) return "the runtime can't be analyzed.";
			for (const name of freeNames) {
				if (declarations.has(name)) {
					return `it declares '${name}' on top-level, which the runtime reads.`;
				}
			}
		}
	}

	/**
	 * Get renamed inline module.
	 * @param {Compilation} compilation compilation
	 * @param {Built[]} allModules allModules
	 * @param {MainRenderContext} renderContext renderContext
	 * @param {Set<Built>} inlinedModules inlinedModules
	 * @param {ChunkRenderContext} chunkRenderContext chunkRenderContext
	 * @param {CompilationHooks} hooks hooks
	 * @param {boolean | undefined} allStrict allStrict
	 * @param {boolean} hasChunkModules hasChunkModules
	 * @returns {RenamedInlinedModules | false} renamed inlined modules
	 */
	_getRenamedInlineModule(
		compilation,
		allModules,
		renderContext,
		inlinedModules,
		chunkRenderContext,
		hooks,
		allStrict,
		hasChunkModules
	) {
		const innerStrict =
			!allStrict && allModules.every((m) => m.buildInfo.strict);
		const isMultipleEntries = inlinedModules.size > 1;
		const singleEntryWithModules = inlinedModules.size === 1 && hasChunkModules;
		// Runs before the IIFE reason is calculated, and only for the cases whose
		// reason it can remove: several inlined entries, or one beside other chunk
		// modules. A non-standard exports name is not handled here.
		if (innerStrict || (!isMultipleEntries && !singleEntryWithModules)) {
			return false;
		}
		// Such an entry is wrapped in an IIFE, which keeps its names as written.
		for (const m of inlinedModules) {
			if (
				this._getRuntimeShadowingReason(m, renderContext, compilation) !==
				undefined
			) {
				return false;
			}
		}

		/** @type {Map<Module, Source>} */
		const renamedInlinedModules = new Map();
		/** @type {Map<Module, Map<string, string>>} */
		const renamedDeclarations = new Map();
		const { runtimeTemplate } = renderContext;

		/** @typedef {{ source: Source, module: Module, shorthandIdentifierStarts: Set<number>, variables: Set<Variable>, through: Set<Reference>, usedInNonInlined: Set<Variable>, moduleScope: Scope }} Info */
		/** @type {Map<Module, Info>} */
		const inlinedModulesToInfo = new Map();
		/** @type {Set<string>} */
		const nonInlinedModuleThroughIdentifiers = new Set();
		/** @type {Map<Module, Source>} */
		const inlinedModuleSources = new Map();
		const { codeGenerationResults, chunk } = renderContext;

		for (const m of allModules) {
			const isInlinedModule = inlinedModules && inlinedModules.has(m);

			const moduleSource = this.renderModule(
				m,
				{
					...chunkRenderContext,
					factory: !isInlinedModule,
					inlinedInIIFE: false
				},
				hooks
			);

			if (!moduleSource) continue;
			if (isInlinedModule) {
				// Parsing the inlined entry (often the whole concatenated app) is
				// expensive; defer it until we know renaming is actually needed.
				inlinedModuleSources.set(m, moduleSource);
				continue;
			}
			// The render hooks add free names, so only the source they left behind
			// can be analysed; keying on it lets a rebuild skip the parse.
			let freeNames = this._renderedFreeNamesCache.get(moduleSource);

			if (freeNames === undefined) {
				const code = /** @type {string} */ (moduleSource.source());

				const { experiments } = compilation.options;
				const program = JavascriptParser._parseScopes(
					code,
					{
						sourceType: "auto",
						ranges: true,
						// generated code contains phase imports when the experiments are on
						importPhases: Boolean(
							experiments.deferImport || experiments.sourceImport
						)
					},
					JavascriptParser._getModuleParseFunction(compilation, m)
				);

				const analysis = analyzeScope(program);

				freeNames = new Set();
				for (const ref of analysis.unresolvedReferences) {
					freeNames.add(ref.identifier.name);
				}
				this._renderedFreeNamesCache.set(moduleSource, freeNames);
			}

			for (const name of freeNames) {
				nonInlinedModuleThroughIdentifiers.add(name);
			}
		}

		/**
		 * @param {Module} module the inlined entry
		 * @param {Source} moduleSource its rendered source
		 * @returns {Info} scope information for renaming
		 */
		const getModuleInfo = (module, moduleSource) => {
			const code = /** @type {string} */ (moduleSource.source());

			const { experiments } = compilation.options;
			const program = JavascriptParser._parseScopes(
				code,
				{
					sourceType: "auto",
					ranges: true,
					// generated code contains phase imports when the experiments are on
					importPhases: Boolean(
						experiments.deferImport || experiments.sourceImport
					)
				},
				JavascriptParser._getModuleParseFunction(compilation, module)
			);

			const analysis = analyzeScope(program);

			const moduleScope = analysis.moduleScope;
			return {
				source: moduleSource,
				shorthandIdentifierStarts: analysis.shorthandIdentifierStarts,
				module,
				variables: new Set(moduleScope.variables),
				through: new Set(analysis.unresolvedReferences),
				usedInNonInlined: new Set(),
				moduleScope
			};
		};

		/**
		 * @param {Info} info scope information for the entry
		 * @param {Set<string>} usedNames names unavailable to its declarations
		 * @returns {void}
		 */
		const renameModule = (info, usedNames) => {
			const source = new ReplaceSource(info.source);
			/** @type {Map<string, string>} */
			const renamed = new Map();
			for (const variable of info.variables) {
				renameInlinedModuleVariable(
					source,
					info.shorthandIdentifierStarts,
					variable,
					info.module.identifier(),
					info.module.readableIdentifier(runtimeTemplate.requestShortener),
					usedNames,
					renamed
				);
			}
			renamedInlinedModules.set(info.module, source);
			if (renamed.size > 0) renamedDeclarations.set(info.module, renamed);
		};

		// Codegen reports declarations and free names; only entries whose names
		// collide need parsing to locate their declarations and references.
		fastPath: {
			/** @type {Set<string>} */
			const usedNames = new Set(nonInlinedModuleThroughIdentifiers);
			for (const name of RESERVED_NAMES) usedNames.add(name);
			/** @type {Map<Module, Set<string>>} */
			const declarationsByModule = new Map();
			let canRenameSelectively = isMultipleEntries;
			for (const [m, moduleSource] of inlinedModuleSources) {
				if (!codeGenerationResults.has(m, chunk.runtime)) break fastPath;
				const result = codeGenerationResults.get(m, chunk.runtime);
				const data = result.data;
				if (!data) break fastPath;
				const declarations = data.get("topLevelDeclarations");
				if (!declarations) break fastPath;
				declarationsByModule.set(m, declarations);
				if (!isMultipleEntries) continue;
				// Mixing cached names with fresh scope analysis requires unchanged
				// sources and the same parser that produced the cached names.
				canRenameSelectively =
					canRenameSelectively &&
					result.sources.get(JAVASCRIPT_TYPE) === moduleSource &&
					!JavascriptParser._getModuleParseFunction(compilation, m);
				// Entries share the startup scope: an entry's free names and runtime
				// globals must not be shadowed by another entry's declarations.
				const freeNames = data.get("freeNames");
				if (!freeNames) break fastPath;
				for (const name of freeNames) usedNames.add(name);
				for (const req of result.runtimeRequirements || []) {
					const dot = req.indexOf(".");
					usedNames.add(dot === -1 ? req : req.slice(0, dot));
				}
			}
			for (const [m, declarations] of declarationsByModule) {
				const moduleSource = /** @type {Source} */ (
					inlinedModuleSources.get(m)
				);
				if (someInIterable(declarations, (name) => usedNames.has(name))) {
					if (!canRenameSelectively) break fastPath;
					renameModule(getModuleInfo(m, moduleSource), usedNames);
				} else {
					for (const name of declarations) usedNames.add(name);
					renamedInlinedModules.set(m, moduleSource);
				}
			}
			return {
				sources: renamedInlinedModules,
				renamedDeclarations
			};
		}

		for (const [m, moduleSource] of inlinedModuleSources) {
			inlinedModulesToInfo.set(m, getModuleInfo(m, moduleSource));
		}

		for (const [, { variables, usedInNonInlined }] of inlinedModulesToInfo) {
			for (const variable of variables) {
				if (
					nonInlinedModuleThroughIdentifiers.has(variable.name) ||
					RESERVED_NAMES.has(variable.name)
				) {
					usedInNonInlined.add(variable);
				}
			}
		}

		// Several inlined entries share the chunk's startup scope, so any top-level
		// declaration colliding with another's declaration, any module's free
		// reference or a reserved name is renamed, sparing them a per-entry IIFE.
		if (isMultipleEntries) {
			/** @type {Set<string>} */
			const allUsedNames = new Set(nonInlinedModuleThroughIdentifiers);
			for (const name of RESERVED_NAMES) allUsedNames.add(name);
			for (const { through } of inlinedModulesToInfo.values()) {
				for (const ref of through) allUsedNames.add(ref.identifier.name);
			}
			for (const moduleInfo of inlinedModulesToInfo.values()) {
				renameModule(moduleInfo, allUsedNames);
			}
			return {
				sources: renamedInlinedModules,
				renamedDeclarations
			};
		}

		for (const [m, moduleInfo] of inlinedModulesToInfo) {
			const { usedInNonInlined } = moduleInfo;
			if (usedInNonInlined.size === 0) {
				renamedInlinedModules.set(m, new ReplaceSource(moduleInfo.source));
				continue;
			}

			/** @type {Set<string>} */
			const allUsedNames = new Set(
				Array.from(moduleInfo.through, (v) => v.identifier.name)
			);

			for (const variable of usedInNonInlined) {
				allUsedNames.add(variable.name);
			}

			renameModule(moduleInfo, allUsedNames);
		}

		return {
			sources: renamedInlinedModules,
			renamedDeclarations
		};
	}
}

JavascriptModulesPlugin.getCompilationHooks = createHooksRegistry(
	createCompilationHooks
);

JavascriptModulesPlugin.chunkHasJs = chunkHasJs;

module.exports = JavascriptModulesPlugin;
