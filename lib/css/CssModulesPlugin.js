/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { SyncBailHook, SyncHook, SyncWaterfallHook } = require("tapable");
const {
	CachedSource,
	ConcatSource,
	PrefixSource,
	RawSource,
	ReplaceSource
} = require("webpack-sources");
/** @import Compilation, { ChunkHashContext } from "../Compilation.js" */
const StaticExportsDependency = require("../dependencies/core/StaticExportsDependency");
const { tryRunOrWebpackError } = require("../errors/HookWebpackError");
const WebpackError = require("../errors/WebpackError");
const isDependencyKind = require("../graph/isDependencyKind");
const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const {
	CSS_IMPORT_TYPE,
	CSS_TYPE
} = require("../module/ModuleSourceTypeConstants");
const {
	CSS_MODULE_TYPE,
	CSS_MODULE_TYPE_AUTO,
	CSS_MODULE_TYPE_GLOBAL,
	CSS_MODULE_TYPE_MODULE
} = require("../module/ModuleTypeConstants");
const NormalModule = require("../module/NormalModule");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const Template = require("../template/Template");
const { getPresentKinds } = require("../template/TemplatedPathPlugin");
const {
	compareModulesByFullName,
	compareNumbers,
	compareSelect,
	compareStrings,
	concatComparators
} = require("../util/comparators");
const createHash = require("../util/createHash");
const createHooksRegistry = require("../util/createHooksRegistry");
const { getUndoPath, toJsStringLiteral } = require("../util/identifier");
const implicitTypeLoaderFallback = require("../util/implicitTypeLoaderFallback");
const lazyModule = require("../util/lazyModule");
const memoize = require("../util/memoize");
const { digestNonNumericOnlyWithFull } = require("../util/nonNumericOnlyHash");
const preloadModuleType = require("../util/preloadModuleType");
const {
	PUBLIC_PATH_AUTO,
	escapeReservedNames,
	walkFullHashPlaceholders
} = require("../util/publicPathPlaceholder");
const { removeBOMFromResult } = require("../util/removeBOM");
const CssModule = require("./CssModule");
const getImportCycles = require("./getImportCycles");

// Most extra copies conditional `@import` chains may make of stylesheets in one
// compilation: a file importing the next twice doubles them with each file.
const MAX_CSS_IMPORT_COPIES = 1000;

// Past ASCII, or an ESC, which switches an ISO-2022-JP page's decoding.
// eslint-disable-next-line no-control-regex
const NON_ASCII_REGEXP = /[^\u0000-\u001A\u001C-\u007F]/;

/** @import { Source } from "webpack-sources" */
/**
 * @import {
 * 	OutputNormalizedWithDefaults as OutputOptions
 * } from "../config/defaults.js"
 */
/** @import Chunk, { ChunkFilenameTemplate, ChunkId } from "../graph/Chunk.js" */
/** @import { HotUpdateCssManifest, HotUpdateManifest, HotUpdateManifestContext } from "../hmr/HotModuleReplacementPlugin.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import ChunkGroup from "../graph/ChunkGroup.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import CodeGenerationResults from "../module/CodeGenerationResults.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { JSONSchema7 } from "json-schema" */
/** @import { Schema } from "schema-utils" */
/** @import RuntimeTemplate from "../template/RuntimeTemplate.js" */
/** @import CssGenerator from "./CssGenerator.js" */
/** @import CssParser from "./CssParser.js" */
/**
 * @import {
 * 	Inheritance,
 * 	CssModuleCreateData,
 * 	CssModuleBuildInfo
 * } from "./CssModule.js"
 */
/** @import Module, { RuntimeRequirements } from "../module/Module.js" */
/** @import Hash from "../util/Hash.js" */

/**
 * Defines the render context type used by this module.
 * @typedef {object} RenderContext
 * @property {Chunk} chunk the chunk
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {CodeGenerationResults} codeGenerationResults results of code generation
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {string} uniqueName the unique name
 * @property {string} undoPath undo path to css file
 * @property {string=} hash compilation hash
 * @property {CssModule[]} modules modules
 * @property {NonUtf8Page=} nonUtf8Page the encoding of a page not in UTF-8 loading the chunk, where one does
 */

/**
 * Defines the chunk render context type used by this module.
 * @typedef {object} ChunkRenderContext
 * @property {Chunk=} chunk the chunk
 * @property {ChunkGraph=} chunkGraph the chunk graph
 * @property {CodeGenerationResults=} codeGenerationResults results of code generation
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {string} undoPath undo path to css file
 * @property {string=} hash compilation hash
 * @property {WeakMap<Source, ModuleFactoryCacheEntry>} moduleFactoryCache moduleFactoryCache
 * @property {Source} moduleSourceContent content
 * @property {boolean=} followed another module of the chunk comes after this one
 */

/**
 * Defines the module factory cache entry type used by this module.
 * @typedef {object} ModuleFactoryCacheEntry
 * @property {string} undoPath - The undo path to the CSS file
 * @property {string | undefined} hash - The compilation hash
 * @property {boolean} closed - whether an end left open was closed
 * @property {Inheritance} inheritance - The inheritance chain
 * @property {CachedSource} source - The cached source
 */

// Lazy: this plugin is applied on every build (`experiments.css` defaults on),
// but the parser and generator are only reached once CSS is in the graph - and
// the parser pulls in the CSS tokenizer.
const getCssParser = lazyModule(() => require("./CssParser"));
const getCssGenerator = lazyModule(() => require("./CssGenerator"));
const CSS_MODULE_TYPES = [
	CSS_MODULE_TYPE,
	CSS_MODULE_TYPE_GLOBAL,
	CSS_MODULE_TYPE_MODULE,
	CSS_MODULE_TYPE_AUTO
];
const getCssLoadingRuntimeModule = lazyModule(() =>
	require("./CssLoadingRuntimeModule")
);
const getCssInjectStyleRuntimeModule = lazyModule(() =>
	require("./CssInjectStyleRuntimeModule")
);

/**
 * @typedef {object} PublicPathPlaceholderPlan
 * @property {number[]} autos start offsets of each `PUBLIC_PATH_AUTO` placeholder
 * @property {{ start: number, end: number, length: number }[]} hashes `[start, end)` ranges of each `PUBLIC_PATH_FULL_HASH` placeholder and its requested hash length
 */

/**
 * Public-path placeholder offsets are invariant for a given module source -
 * they don't depend on `undoPath`/`hash`/`inheritance`/runtime - so scan once
 * and reuse across renders instead of re-materializing and re-scanning the
 * source on every cache miss. Weakly keyed so entries release with the source.
 * @type {WeakMap<Source, PublicPathPlaceholderPlan>}
 */
const publicPathPlaceholderPlans = new WeakMap();

/**
 * Memoized inheritance chain per module, revalidated against its source
 * fields - `updateCacheModule` reassigns them on watch rebuilds.
 * @type {WeakMap<CssModule, { cssLayer: CssModule["cssLayer"], supports: CssModule["supports"], media: CssModule["media"], inheritance: CssModule["inheritance"], chain: Inheritance }>}
 */
const moduleInheritanceCache = new WeakMap();

/** @typedef {"utf-16" | "other"} NonUtf8Page */

const UTF8_CHARSET_RULE = '@charset "UTF-8";';

/**
 * Entrypoints a page not in UTF-8 loads, and whether one such page is in
 * UTF-16, which reads not even ASCII the same as UTF-8.
 * @type {WeakMap<Compilation, Map<string, boolean>>}
 */
const nonUtf8Entrypoints = new WeakMap();

/**
 * What `getNonUtf8Page` found for each chunk, as the graph is settled by then.
 * @type {WeakMap<Compilation, WeakMap<Chunk, NonUtf8Page | undefined>>}
 */
const nonUtf8PageCache = new WeakMap();

/**
 * Stylesheets a UTF-16 page loads, whose `@charset` a minifier would drop
 * from ASCII output although that page reads even ASCII as UTF-16.
 * @type {WeakMap<Compilation, Set<string>>}
 */
const utf16PageFiles = new WeakMap();

/**
 * Finds the encoding of a page not in UTF-8 that loads the chunk, directly or
 * on demand; UTF-16 wins over any other.
 * @param {Chunk} chunk the chunk
 * @param {Compilation} compilation the compilation
 * @returns {NonUtf8Page | undefined} the encoding, undefined where no such page loads it
 */
const getNonUtf8Page = (chunk, compilation) => {
	const names = nonUtf8Entrypoints.get(compilation);
	if (names === undefined) return;
	let cache = nonUtf8PageCache.get(compilation);
	if (cache === undefined) {
		cache = new WeakMap();
		nonUtf8PageCache.set(compilation, cache);
	} else if (cache.has(chunk)) {
		return cache.get(chunk);
	}
	/** @type {NonUtf8Page | undefined} */
	let result;
	/** @type {Set<ChunkGroup>} */
	const visited = new Set();
	/** @type {ChunkGroup[]} */
	const queue = [...chunk.groupsIterable];
	while (queue.length > 0 && result !== "utf-16") {
		const group = /** @type {ChunkGroup} */ (queue.pop());
		if (visited.has(group)) continue;
		visited.add(group);
		const utf16 =
			group.name && group.isInitial() ? names.get(group.name) : undefined;
		if (utf16 !== undefined) result = utf16 ? "utf-16" : "other";
		for (const parent of group.parentsIterable) queue.push(parent);
	}
	cache.set(chunk, result);
	return result;
};

/**
 * Gets the memoized inheritance chain of a css module.
 * @param {CssModule} module css module
 * @returns {Inheritance} inheritance chain including the module's own entry
 */
const getModuleInheritance = (module) => {
	const entry = moduleInheritanceCache.get(module);
	if (
		entry !== undefined &&
		entry.cssLayer === module.cssLayer &&
		entry.supports === module.supports &&
		entry.media === module.media &&
		entry.inheritance === module.inheritance
	) {
		return entry.chain;
	}
	/** @type {Inheritance} */
	const chain = [[module.cssLayer, module.supports, module.media]];
	if (module.inheritance) chain.push(...module.inheritance);
	moduleInheritanceCache.set(module, {
		cssLayer: module.cssLayer,
		supports: module.supports,
		media: module.media,
		inheritance: module.inheritance,
		chain
	});
	return chain;
};

/**
 * Locate the public-path placeholders in a materialized module source.
 * @param {string} content materialized module source
 * @returns {PublicPathPlaceholderPlan} placeholder offsets
 */
const computePublicPathPlaceholderPlan = (content) => {
	/** @type {number[]} */
	const autos = [];
	const autoLen = PUBLIC_PATH_AUTO.length;
	for (
		let idx = content.indexOf(PUBLIC_PATH_AUTO);
		idx !== -1;
		idx = content.indexOf(PUBLIC_PATH_AUTO, idx + autoLen)
	) {
		autos.push(idx);
	}
	/** @type {{ start: number, end: number, length: number }[]} */
	const hashes = [];
	walkFullHashPlaceholders(content, (start, end, length) => {
		hashes.push({ start, end, length });
	});
	return { autos, hashes };
};

/**
 * Returns a schema referencing `#/definitions/<name>`.
 * @param {string} name name
 * @returns {Schema} schema
 */
const getSchema = (name) => {
	const { definitions } = /** @type {JSONSchema7} */ (
		require("../../schemas/WebpackOptions.json")
	);

	return {
		definitions,
		oneOf: [{ $ref: `#/definitions/${name}` }]
	};
};

/**
 * Whether the CSS runtimes emit their no-DOM branch, which collects styles for a
 * server render: a node platform always, the neutral one behind a runtime check.
 * Other document-less platforms (`target: "webworker"`) keep the DOM branch.
 * @param {Compilation} compilation the compilation
 * @returns {boolean} true when styles may be collected instead of applied
 */
const collectsServerStyles = (compilation) =>
	!compilation.options.output.environment.document &&
	(compilation.runtimeTemplate.isNeutralPlatform() ||
		compilation.compiler.platform.node === true);

/**
 * Smallest post-order index among a chunk's css modules, taken from the group's
 * view of the dependency graph - where its rules belong in the cascade.
 * `group.chunks` alone does not give that: `splitChunks` inserts each new chunk
 * before the one it split from, so split css siblings come out reversed.
 * @param {Chunk} chunk the chunk
 * @param {ChunkGroup} group the group whose module order decides the cascade
 * @param {ChunkGraph} chunkGraph chunk graph
 * @returns {number} the index, `Infinity` when the group's walk reaches none
 */
const firstCssModulePostOrderIndex = (chunk, group, chunkGraph) => {
	let min = Number.POSITIVE_INFINITY;
	for (const sourceType of [CSS_TYPE, CSS_IMPORT_TYPE]) {
		const modules = chunkGraph.getChunkModulesIterableBySourceType(
			chunk,
			sourceType
		);
		if (!modules) continue;
		for (const module of modules) {
			const index = group.getModulePostOrderIndex(module);
			if (index !== undefined && index < min) min = index;
		}
	}
	return min;
};

/**
 * The modules of a chunk reached only through `@import`s that are cycles on
 * every path to them in the chunk: those a browser skips, as an import of a
 * stylesheet whose copy every path into the importer already passes through.
 * @param {Chunk} chunk the chunk
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module[]} modules the chunk's css and css import modules
 * @returns {{ left: Set<Module>, roots: Module[], bases: Map<Module, string> } | undefined} the modules to leave out, with the roots and bases to order the rest by, `undefined` when no route reaches a stylesheet again
 */
const getCssModulesOnlyInCycles = (chunk, chunkGraph, moduleGraph, modules) => {
	/** @type {Map<Module, string>} */
	const bases = new Map();
	/** @type {Map<string, number>} */
	const copies = new Map();
	let hasCopies = false;
	for (const module of modules) {
		if (!module.is("css")) continue;
		const base = NormalModule.prototype.identifier.call(module);
		bases.set(module, base);
		const count = (copies.get(base) || 0) + 1;
		copies.set(base, count);
		if (count > 1) hasCopies = true;
	}
	// Only an import of a stylesheet with another copy here can be a cycle
	// that changes what the chunk holds.
	if (!hasCopies) return;
	/** @type {Set<ChunkGroup> | undefined} */
	let groups;
	/**
	 * Whether a stylesheet outside the chunk imports into it on a path of a page
	 * the chunk is loaded for: one in its groups or the groups they load.
	 * @param {Module} origin the importing stylesheet
	 * @returns {boolean} true when the import is a path into the chunk
	 */
	const isPathFromOutside = (origin) => {
		if (groups === undefined) {
			groups = new Set(chunk.groupsIterable);
			for (const group of groups) {
				for (const child of group.childrenIterable) groups.add(child);
			}
		}
		for (const originChunk of chunkGraph.getModuleChunksIterable(origin)) {
			for (const group of originChunk.groupsIterable) {
				if (groups.has(group)) return true;
			}
		}
		return false;
	};
	/** @type {Module[]} */
	const roots = [];
	/** @type {Map<Module, Set<Module>>} */
	const imports = new Map();
	for (const module of modules) {
		let isRoot = false;
		for (const connection of moduleGraph.getIncomingConnections(module)) {
			if (!connection.isTargetActive(chunk.runtime)) continue;
			const origin = connection.originModule;
			if (
				!origin ||
				!connection.dependency ||
				!isDependencyKind(connection.dependency, "css-import")
			) {
				isRoot = true;
			} else if (bases.has(origin)) {
				let set = imports.get(origin);
				if (set === undefined) imports.set(origin, (set = new Set()));
				set.add(module);
			} else if (!isRoot && isPathFromOutside(origin)) {
				isRoot = true;
			}
		}
		if (isRoot) roots.push(module);
	}
	const { cycles, all, reached, repeats } = getImportCycles(
		roots,
		imports,
		bases
	);
	// A route that reaches a stylesheet again can place a copy elsewhere even
	// where no import is skipped on every route.
	if (cycles.size === 0 && !repeats) return;
	/** @type {Set<Module>} */
	const left = new Set();
	for (const module of all) {
		if (!reached.has(module)) left.add(module);
	}
	return { left, roots, bases };
};

/**
 * @typedef {object} CssRootRequest
 * @property {Module | null} origin the module asking for the stylesheet, `null` for an entry
 * @property {number} index the request's place among the origin's dependencies
 * @property {Module} event the module whose entry or exit the request follows or precedes
 * @property {boolean} exit whether `event` is the module's exit
 * @property {number} bias -1 just before `event`, 1 just after it
 */

/**
 * @typedef {object} CssOriginExits
 * @property {number[]} indexes the dependency places of the imports the origin's walk enters, ascending
 * @property {Module[]} lasts per place, the import that exits last among those up to that place
 */

/**
 * Lists, in one pass, the imports a chunk group's walk enters from an origin,
 * so each request looks up the one exiting last before it.
 * @param {Module} origin the module asking for stylesheets
 * @param {number} pre the origin's pre-order index in the group
 * @param {number} post the origin's post-order index in the group
 * @param {ChunkGroup} group the chunk group
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {CssOriginExits} the origin's exits by dependency place
 */
const getCssOriginExits = (origin, pre, post, group, moduleGraph) => {
	/** @type {[number, Module, number][]} */
	const exits = [];
	for (const outgoing of moduleGraph.getOutgoingConnections(origin)) {
		const target = outgoing.module;
		if (
			!target ||
			!outgoing.dependency ||
			outgoing.weak ||
			moduleGraph.getParentBlock(outgoing.dependency) !== origin
		) {
			continue;
		}
		const targetPre = group.getModulePreOrderIndex(target);
		const targetPost = group.getModulePostOrderIndex(target);
		if (
			targetPre !== undefined &&
			targetPost !== undefined &&
			targetPre > pre &&
			targetPost < post
		) {
			exits.push([
				moduleGraph.getParentBlockIndex(outgoing.dependency),
				target,
				targetPost
			]);
		}
	}
	exits.sort((a, b) => a[0] - b[0]);
	/** @type {number[]} */
	const indexes = [];
	/** @type {Module[]} */
	const lasts = [];
	/** @type {Module | undefined} */
	let last;
	let lastPost = -1;
	for (const [index, target, targetPost] of exits) {
		if (targetPost > lastPost) {
			last = target;
			lastPost = targetPost;
		}
		indexes.push(index);
		lasts.push(/** @type {Module} */ (last));
	}
	return { indexes, lasts };
};

/**
 * When a chunk group's walk first asks for a stylesheet: entering a module the
 * walk asks for it right before, and a module entered earlier right after the
 * last import the origin entered before that request.
 * @param {Module} root the stylesheet
 * @param {ChunkGroup} group the chunk group
 * @param {Chunk} chunk the chunk
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Map<Module, string>} bases the chunk's stylesheets, by identifier without conditions
 * @param {Map<Module, CssOriginExits>} originExits the exits of each origin in this group found so far
 * @returns {CssRootRequest | undefined} the first request, `undefined` when the group's order does not give one
 */
const getCssRootRequest = (
	root,
	group,
	chunk,
	moduleGraph,
	bases,
	originExits
) => {
	if (group.getModulePreOrderIndex(root) === undefined) return;
	/** @type {CssRootRequest | undefined} */
	let first;
	for (const connection of moduleGraph.getIncomingConnections(root)) {
		// a weak reference loads nothing, as the chunk graph's walk ignores it
		if (connection.weak || !connection.isTargetActive(chunk.runtime)) continue;
		const origin = connection.originModule;
		const dependency = connection.dependency;
		// an import from a stylesheet of the chunk is a route, not a request
		if (
			origin &&
			dependency &&
			bases.has(origin) &&
			isDependencyKind(dependency, "css-import")
		) {
			continue;
		}
		/** @type {CssRootRequest} */
		let request;
		if (!origin || !dependency) {
			request = { origin, index: 0, event: root, exit: false, bias: -1 };
		} else {
			const pre = group.getModulePreOrderIndex(origin);
			const post = group.getModulePostOrderIndex(origin);
			if (
				pre === undefined ||
				post === undefined ||
				moduleGraph.getParentBlock(dependency) !== origin
			) {
				continue;
			}
			const index = moduleGraph.getParentBlockIndex(dependency);
			let exits = originExits.get(origin);
			if (exits === undefined) {
				exits = getCssOriginExits(origin, pre, post, group, moduleGraph);
				originExits.set(origin, exits);
			}
			// The import of the origin's walk that exits last before the request
			const { indexes, lasts } = exits;
			let low = 0;
			let high = indexes.length;
			while (low < high) {
				const middle = (low + high) >>> 1;
				if (indexes[middle] < index) low = middle + 1;
				else high = middle;
			}
			const last = low === 0 ? undefined : lasts[low - 1];
			request =
				last === undefined
					? { origin, index, event: origin, exit: false, bias: 1 }
					: { origin, index, event: last, exit: true, bias: 1 };
		}
		if (
			first === undefined ||
			compareCssRootRequests(request, first, group) < 0
		) {
			first = request;
		}
	}
	return first;
};

/**
 * Compares two requests by when the chunk group's walk makes them.
 * @param {CssRootRequest} a a request
 * @param {CssRootRequest} b another request
 * @param {ChunkGroup} group the chunk group whose walk made them
 * @returns {number} negative when `a` comes first
 */
const compareCssRootRequests = (a, b, group) => {
	if (a.origin !== null && a.origin === b.origin) return a.index - b.index;
	const aPre = /** @type {number} */ (group.getModulePreOrderIndex(a.event));
	const aPost = /** @type {number} */ (group.getModulePostOrderIndex(a.event));
	const bPre = /** @type {number} */ (group.getModulePreOrderIndex(b.event));
	const bPost = /** @type {number} */ (group.getModulePostOrderIndex(b.event));
	/** @type {number} */
	let order;
	if (a.exit === b.exit) {
		order = a.exit ? aPost - bPost : aPre - bPre;
	} else {
		// One module exits before another enters only when both indices are smaller
		const exitFirst = a.exit
			? aPre < bPre && aPost < bPost
			: bPre < aPre && bPost < aPost;
		order = exitFirst === a.exit ? -1 : 1;
	}
	return order || a.bias - b.bias;
};

/**
 * Sorts a chunk's roots by when one chunk group's walk first asks for each.
 * @param {Module[]} roots the roots in the chunk graph's order
 * @param {Map<Module, number>} index each stylesheet's place in the chunk graph's order
 * @param {ChunkGroup} group the chunk group
 * @param {Chunk} chunk the chunk
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Map<Module, string>} bases the chunk's stylesheets, by identifier without conditions
 * @returns {Module[] | undefined} the roots in that order, `undefined` when the group does not ask for each
 */
const getCssRootOrder = (roots, index, group, chunk, moduleGraph, bases) => {
	/** @type {Map<Module, CssRootRequest>} */
	const requests = new Map();
	/** @type {Map<Module, CssOriginExits>} */
	const originExits = new Map();
	for (const root of roots) {
		const request = getCssRootRequest(
			root,
			group,
			chunk,
			moduleGraph,
			bases,
			originExits
		);
		if (request === undefined) return;
		requests.set(root, request);
	}
	return [...roots].sort(
		(a, b) =>
			compareCssRootRequests(
				/** @type {CssRootRequest} */ (requests.get(a)),
				/** @type {CssRootRequest} */ (requests.get(b)),
				group
			) ||
			/** @type {number} */ (index.get(a)) -
				/** @type {number} */ (index.get(b))
	);
};

/**
 * Merges the orders the chunk groups ask for a chunk's roots in, keeping each
 * order all of them agree on and the chunk graph's order elsewhere.
 * @param {Module[][]} orders each group's order of the roots
 * @param {Module[]} sorted the roots in the chunk graph's order
 * @param {(a: Module, b: Module) => void} onConflict called with the first two roots the groups ask for in different orders
 * @returns {Module[]} the roots in the merged order
 */
const mergeCssRootOrders = (orders, sorted, onConflict) => {
	const first = orders[0];
	if (orders.every((order) => order.every((root, i) => root === first[i]))) {
		return first;
	}
	const places = orders.map(
		(order) => new Map(order.map((root, i) => [root, i]))
	);
	/**
	 * @param {Module} a a root
	 * @param {Module} b another root
	 * @returns {boolean} true when every group asks for `a` before `b`
	 */
	const isBefore = (a, b) =>
		places.every(
			(place) =>
				/** @type {number} */ (place.get(a)) <
				/** @type {number} */ (place.get(b))
		);
	// Each root's count of roots left that every group asks for first
	/** @type {Map<Module, number>} */
	const before = new Map();
	/** @type {[Module, Module] | undefined} */
	let conflict;
	for (const root of sorted) {
		let count = 0;
		for (const other of sorted) {
			if (isBefore(other, root)) {
				count++;
			} else if (
				conflict === undefined &&
				other !== root &&
				!isBefore(root, other)
			) {
				conflict = [root, other];
			}
		}
		before.set(root, count);
	}
	if (conflict !== undefined) onConflict(conflict[0], conflict[1]);
	/** @type {Module[]} */
	const merged = [];
	const left = new Set(sorted);
	while (left.size > 0) {
		// orders that all agree on never form a cycle, so one root is free
		/** @type {Module | undefined} */
		let next;
		for (const root of left) {
			if (before.get(root) === 0) {
				next = root;
				break;
			}
		}
		const root = /** @type {Module} */ (next);
		left.delete(root);
		merged.push(root);
		for (const other of left) {
			if (isBefore(root, other)) {
				before.set(other, /** @type {number} */ (before.get(other)) - 1);
			}
		}
	}
	return merged;
};

/**
 * Orders a chunk's stylesheets as the routes that are no cycle reach them:
 * the post-order of the chunk graph also counts the routes a cycle ends.
 * @param {Module[]} ordered the stylesheets in the chunk graph's order
 * @param {{ left: Set<Module>, roots: Module[], bases: Map<Module, string> }} cycles the cycles of the chunk
 * @param {Chunk} chunk the chunk
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {(a: Module, b: Module) => void} onConflict called with two roots the chunk's groups ask for in different orders
 * @returns {Map<Module, number> | undefined} each stylesheet's place, `undefined` when there are too many routes
 */
const getCssRouteOrder = (ordered, cycles, chunk, moduleGraph, onConflict) => {
	const { left, roots, bases } = cycles;
	/** @type {Map<Module, number>} */
	const index = new Map();
	for (const module of ordered) index.set(module, index.size);
	const sorted = roots
		.filter((root) => index.has(root))
		.sort(
			(a, b) =>
				/** @type {number} */ (index.get(a)) -
				/** @type {number} */ (index.get(b))
		);
	// The chunk graph's order finishes a root another one imports first, so
	// the roots go in the order the groups' walks ask for them, where all agree
	/** @type {Module[][] | undefined} */
	let orders = [];
	for (const group of chunk.groupsIterable) {
		const order = getCssRootOrder(
			sorted,
			index,
			group,
			chunk,
			moduleGraph,
			bases
		);
		if (order === undefined) {
			orders = undefined;
			break;
		}
		orders.push(order);
	}
	return getImportCycles.getRouteOrder(
		orders !== undefined && orders.length > 0
			? mergeCssRootOrders(orders, sorted, onConflict)
			: sorted,
		(module) => {
			/** @type {Module[]} */
			const targets = [];
			for (const dependency of module.dependencies) {
				if (!isDependencyKind(dependency, "css-import")) continue;
				const connection = moduleGraph.getConnection(dependency);
				if (!connection || !connection.isTargetActive(chunk.runtime)) continue;
				const target = connection.module;
				if (bases.has(target) && !left.has(target)) targets.push(target);
			}
			return targets;
		},
		bases
	);
};

/**
 * Creates the warning for two stylesheets a chunk's groups load in different orders.
 * @param {Chunk} chunk the chunk
 * @param {Module} a a stylesheet
 * @param {Module} b another stylesheet
 * @param {Compilation} compilation the compilation
 * @returns {WebpackError} the warning
 */
const createConflictingOrderWarning = (chunk, a, b, compilation) => {
	const { moduleGraph, requestShortener } = compilation;
	const aIssuers = [
		...moduleGraph.getIncomingConnectionsByOriginModule(a).keys()
	].filter(Boolean);
	const bIssuers = [
		...moduleGraph.getIncomingConnectionsByOriginModule(b).keys()
	].filter(Boolean);
	const allIssuers = [...new Set([...aIssuers, ...bIssuers])]
		.map((m) => /** @type {Module} */ (m).readableIdentifier(requestShortener))
		.sort();
	return new WebpackError(
		`chunk ${chunk.name || chunk.id}\nConflicting order between ${a.readableIdentifier(
			requestShortener
		)} and ${b.readableIdentifier(
			requestShortener
		)}\nCSS modules are imported in:\n  - ${allIssuers.join("\n  - ")}`
	);
};

/**
 * Sorts stylesheets by their place on the routes, keeping the given order
 * for those the routes do not place.
 * @param {Module[]} list the stylesheets
 * @param {Map<Module, number>} order each placed stylesheet's place
 * @returns {Module[]} the sorted stylesheets
 */
const sortByRouteOrder = (list, order) =>
	list
		.map((module, i) => {
			const at = order.get(module);
			return { module, at: at === undefined ? order.size + i : at, i };
		})
		.sort((a, b) => a.at - b.at || a.i - b.i)
		.map(({ module }) => module);

// The cascade order, with the key breaking ties: `Array#sort` is not stable on
// the legacy node versions this repo supports, so the order must be total.
const compareCssChunkOrder = concatComparators(
	compareSelect(
		/** @type {(entry: { index: number, key: string }) => number} */
		((entry) => entry.index),
		compareNumbers
	),
	compareSelect(
		/** @type {(entry: { index: number, key: string }) => string} */
		((entry) => entry.key),
		compareStrings
	)
);

const parserValidationOptions = {
	name: "Css Modules Plugin",
	baseDataPath: "parser"
};

const generatorValidationOptions = {
	name: "Css Modules Plugin",
	baseDataPath: "generator"
};

/**
 * Whether a filename template reads any hash, so the name it gives a chunk can move
 * between two builds.
 * @param {string} template the filename template
 * @returns {boolean} true when a hash is part of the name
 */
const templateReadsHash = (template) => {
	const kinds = getPresentKinds(template);
	return (
		kinds.has("hash") ||
		kinds.has("fullhash") ||
		kinds.has("chunkhash") ||
		kinds.has("contenthash")
	);
};

/**
 * Adds stylesheet changes as `css`: `r` lists chunks without a stylesheet, `l` is the
 * complete list to download when it differs from `c`, and `n` supplies names the runtime
 * can't compute.
 * @param {HotUpdateManifest} manifest the hot update manifest
 * @param {HotUpdateManifestContext} context the update's chunks
 */
const addCssHotUpdate = (manifest, { compilation, chunks, joinedSiblings }) => {
	const { chunkGraph } = compilation;
	/** @type {ChunkId[]} */
	const removedChunkIds = [];
	/** @type {Set<ChunkId>} */
	const loadedChunkIds = new Set();
	/** @type {Record<ChunkId, string> | undefined} */
	let chunkNames;
	/**
	 * Sends the name of a chunk's stylesheet along when the runtime can't compute it.
	 * @param {Chunk} chunk the chunk
	 * @param {boolean} known true, when the runtime was built with the chunk
	 */
	const addChunkName = (chunk, known) => {
		// The runtime's name map is refreshed only by the update chunk
		// itself, so a name that moved with the content travels here.
		const template = CssModulesPlugin.getChunkFilenameTemplate(
			chunk,
			compilation.options.output
		);
		if (!known || typeof template !== "string" || templateReadsHash(template)) {
			if (chunkNames === undefined) chunkNames = {};
			chunkNames[/** @type {ChunkId} */ (chunk.id)] = compilation.getPath(
				template,
				{
					hash: compilation.hash,
					runtime: chunk.runtime,
					chunk,
					contentHashType: "css"
				}
			);
		}
	};
	if (manifest.r.length > 0) {
		/** @type {Map<string, ChunkId>} */
		const removedChunks = new Map();
		for (const chunkId of manifest.r) removedChunks.set(`${chunkId}`, chunkId);
		// A chunk removed only from this runtime may still supply another entry, so the
		// runtime removes its stylesheet only once no other runtime marked the link.
		for (const chunk of compilation.chunks) removedChunks.delete(`${chunk.id}`);
		for (const chunkId of removedChunks.values()) removedChunkIds.push(chunkId);
	}
	for (const chunk of chunks) {
		if (CssModulesPlugin.chunkHasCss(chunk, chunkGraph)) {
			addChunkName(chunk, true);
		} else {
			removedChunkIds.push(/** @type {ChunkId} */ (chunk.id));
		}
		for (const sibling of joinedSiblings(chunk)) {
			const id = /** @type {ChunkId} */ (sibling.id);
			if (
				loadedChunkIds.has(id) ||
				!CssModulesPlugin.chunkHasCss(sibling, chunkGraph)
			) {
				continue;
			}
			loadedChunkIds.add(id);
			addChunkName(sibling, false);
		}
	}
	if (
		manifest.r.length === 0 &&
		removedChunkIds.length === 0 &&
		loadedChunkIds.size === 0 &&
		chunkNames === undefined
	) {
		return;
	}
	/** @type {HotUpdateCssManifest} */
	const css = { r: removedChunkIds };
	if (
		manifest.r.length > 0 ||
		removedChunkIds.length > 0 ||
		loadedChunkIds.size > 0
	) {
		const updatedChunkIds = new Set(manifest.c);
		for (const chunkId of manifest.r) updatedChunkIds.delete(chunkId);
		for (const chunkId of removedChunkIds) updatedChunkIds.delete(chunkId);
		for (const chunkId of loadedChunkIds) updatedChunkIds.add(chunkId);
		css.l = [...updatedChunkIds];
	}
	if (chunkNames !== undefined) css.n = chunkNames;
	manifest.css = css;
};

const getCloseAtEof = memoize(() => require("./syntax").parser._closeAtEof);
const getClosePreludeAtEof = memoize(
	() => require("./syntax").parser._closePreludeAtEof
);
const getHotModuleReplacementPlugin = memoize(() =>
	require("../hmr/HotModuleReplacementPlugin")
);

const PLUGIN_NAME = "CssModulesPlugin";

const createCompilationHooks = () => ({
	/**
	 * @type {SyncWaterfallHook<[Source, Module, ChunkRenderContext]>}
	 * @since 5.94.0
	 */
	renderModulePackage: new SyncWaterfallHook([
		"source",
		"module",
		"renderContext"
	]),
	/**
	 * @type {SyncHook<[Chunk, Hash, ChunkHashContext]>}
	 * @since 5.94.0
	 */
	chunkHash: new SyncHook(["chunk", "hash", "context"]),
	/**
	 * Called for each CSS source type (CSS_IMPORT_TYPE, CSS_TYPE) with the chunk's modules pre-sorted by full module name; return an ordered `Module[]` to override the default import-order topological sort, or return `undefined` to keep the default.
	 * @type {SyncBailHook<[Chunk, Module[], Compilation], Module[] | undefined | void>}
	 * @since 5.107.0
	 */
	orderModules: new SyncBailHook(["chunk", "modules", "compilation"])
});

/**
 * Defines the compilation hooks type used by this module.
 * @typedef {ReturnType<typeof createCompilationHooks>} CompilationHooks
 */

/**
 * Finds the first external `@import` an importer writes after a stylesheet of only `@layer` statements.
 * @param {Module} module the stylesheet
 * @param {Module[]} importModules the external `@import` modules, in order
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {number} the index of that external, or -1
 */
const getExternalAfter = (module, importModules, moduleGraph) => {
	let first = -1;
	for (const connection of moduleGraph.getIncomingConnections(module)) {
		const origin = connection.originModule;
		if (!origin) continue;
		let seen = false;
		for (const dependency of origin.dependencies) {
			if (!isDependencyKind(dependency, "css-import")) continue;
			const imported = moduleGraph.getModule(dependency);
			if (imported === module) {
				seen = true;
				continue;
			}
			const index = seen && imported ? importModules.indexOf(imported) : -1;
			if (index === -1) continue;
			if (first === -1 || index < first) first = index;
			break;
		}
	}
	return first;
};

/**
 * Moves each stylesheet of only `@layer` statements ahead of the first external `@import` written after it, with the statements before it, while no other stylesheet before it declares a layer.
 * @param {Module[]} importModules the chunk's external `@import` modules, in order
 * @param {Module[]} cssModules the chunk's stylesheets, in order
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {Module[]} all modules, in emit order
 */
const hoistLayerStatements = (importModules, cssModules, moduleGraph) => {
	/** @type {Module[]} */
	const statements = [];
	// pairs of how many statements go ahead of which external
	/** @type {number[]} */
	const targets = [];
	for (const module of cssModules) {
		const buildInfo = /** @type {CssModuleBuildInfo} */ (module.buildInfo);
		if (!buildInfo.layerStatementsOnly) {
			// moving a statement ahead of a declared layer reorders them
			if (buildInfo.declaresLayers) break;
			continue;
		}
		statements.push(module);
		const index = getExternalAfter(module, importModules, moduleGraph);
		if (index !== -1) targets.push(statements.length, index);
	}
	if (targets.length === 0) return [...importModules, ...cssModules];
	/** @type {Map<number, Module[]>} */
	const ahead = new Map();
	const hoisted = targets[targets.length - 2];
	let target = importModules.length;
	// from the last, so an earlier statement goes no later than a later one
	for (let i = targets.length - 2, end = hoisted; i >= 0; i -= 2) {
		target = Math.min(target, targets[i + 1]);
		const start = i >= 2 ? targets[i - 2] : 0;
		const list = ahead.get(target);
		const group = statements.slice(start, end);
		ahead.set(target, list === undefined ? group : [...group, ...list]);
		end = start;
	}
	const moved = new Set(statements.slice(0, hoisted));
	/** @type {Module[]} */
	const result = [];
	for (let i = 0; i < importModules.length; i++) {
		const list = ahead.get(i);
		if (list !== undefined) result.push(...list);
		result.push(importModules[i]);
	}
	for (const module of cssModules) {
		if (!moved.has(module)) result.push(module);
	}
	return result;
};

class CssModulesPlugin {
	constructor() {
		/** @type {WeakMap<Source, ModuleFactoryCacheEntry>} */
		this._moduleFactoryCache = new WeakMap();
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		// `"auto"` marks implicit enablement (no user rule for CSS files) - see
		// `applyExperimentsDefaults`. Only then loaders win over the built-in type.
		// TODO in the next major release: css defaults to `true`, drop this implicit-only fallback.
		const implicitlyEnabled = compiler.options.experiments.css === "auto";
		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				if (implicitlyEnabled) {
					implicitTypeLoaderFallback(
						normalModuleFactory,
						PLUGIN_NAME,
						/\.css$/i,
						CSS_MODULE_TYPE_AUTO
					);
				}
				const hooks = CssModulesPlugin.getCompilationHooks(compilation);
				// `HotModuleReplacementPlugin` emits a manifest only from the records
				// of an earlier build of its own, so a build without HMR never loads it
				const records = compilation.records;
				if (records && records.chunkModuleHashes) {
					getHotModuleReplacementPlugin()
						.getCompilationHooks(compilation)
						.updateManifest.tap(PLUGIN_NAME, addCssHotUpdate);
				}
				let dependenciesRegistered = false;
				// runs when the first css module is prepared, so a build without
				// css never loads these dependency classes
				const registerDependencies = () => {
					// every css type taps this - the registration is shared
					if (dependenciesRegistered) return;
					dependenciesRegistered = true;

					const CssImportDependency = require("../dependencies/css/CssImportDependency");
					const CssUrlDependency = require("../dependencies/css/CssUrlDependency");
					const CssIcssImportDependency = require("../dependencies/css/CssIcssImportDependency");
					const CssIcssExportDependency = require("../dependencies/css/CssIcssExportDependency");
					const CssIcssSymbolDependency = require("../dependencies/css/CssIcssSymbolDependency");

					compilation.dependencyFactories.set(
						CssImportDependency,
						normalModuleFactory
					);
					compilation.dependencyTemplates.set(
						CssImportDependency,
						new CssImportDependency.Template()
					);
					compilation.dependencyFactories.set(
						CssUrlDependency,
						normalModuleFactory
					);
					compilation.dependencyTemplates.set(
						CssUrlDependency,
						new CssUrlDependency.Template()
					);
					compilation.dependencyFactories.set(
						CssIcssImportDependency,
						normalModuleFactory
					);
					compilation.dependencyTemplates.set(
						CssIcssImportDependency,
						new CssIcssImportDependency.Template()
					);
					compilation.dependencyTemplates.set(
						CssIcssExportDependency,
						new CssIcssExportDependency.Template()
					);
					compilation.dependencyTemplates.set(
						CssIcssSymbolDependency,
						new CssIcssSymbolDependency.Template()
					);
				};
				for (const type of CSS_MODULE_TYPES) {
					normalModuleFactory.hooks.prepareModuleType
						.for(type)
						.tap(PLUGIN_NAME, registerDependencies);
				}
				compilation.dependencyTemplates.set(
					StaticExportsDependency,
					new StaticExportsDependency.Template()
				);
				preloadModuleType(
					normalModuleFactory,
					PLUGIN_NAME,
					CSS_MODULE_TYPES.map((type) => [
						type,
						[getCssParser, getCssGenerator]
					])
				);

				/** @type {Map<string, CssModule>} */
				const firstImportedCopies = new Map();
				const importedCopies = {
					/** @type {Set<string>} */
					identifiers: new Set(),
					left: MAX_CSS_IMPORT_COPIES
				};
				for (const type of CSS_MODULE_TYPES) {
					normalModuleFactory.hooks.createParser
						.for(type)
						.tap(PLUGIN_NAME, (parserOptions) => {
							/** @type {undefined | "global" | "local" | "auto"} */
							let defaultMode;

							switch (type) {
								case CSS_MODULE_TYPE: {
									compiler.validate(
										() => getSchema("CssParserOptions"),
										parserOptions,
										parserValidationOptions,
										(options) =>
											require("../../schemas/plugins/css/CssParserOptions.check")(
												options
											)
									);

									break;
								}
								case CSS_MODULE_TYPE_GLOBAL: {
									defaultMode = "global";
									compiler.validate(
										() => getSchema("CssModuleParserOptions"),
										parserOptions,
										parserValidationOptions,
										(options) =>
											require("../../schemas/plugins/css/CssModuleParserOptions.check")(
												options
											)
									);
									break;
								}
								case CSS_MODULE_TYPE_MODULE: {
									defaultMode = "local";
									compiler.validate(
										() => getSchema("CssAutoOrModuleParserOptions"),
										parserOptions,
										parserValidationOptions,
										(options) =>
											require("../../schemas/plugins/css/CssAutoOrModuleParserOptions.check")(
												options
											)
									);
									break;
								}
								case CSS_MODULE_TYPE_AUTO: {
									defaultMode = "auto";
									compiler.validate(
										() => getSchema("CssAutoOrModuleParserOptions"),
										parserOptions,
										parserValidationOptions,
										(options) =>
											require("../../schemas/plugins/css/CssAutoOrModuleParserOptions.check")(
												options
											)
									);
									break;
								}
							}

							return new (getCssParser.loaded())({
								defaultMode,
								selectorNames: Boolean(compiler.options.experiments.html),
								...parserOptions
							});
						});
					normalModuleFactory.hooks.createGenerator
						.for(type)
						.tap(PLUGIN_NAME, (generatorOptions) => {
							switch (type) {
								case CSS_MODULE_TYPE: {
									compiler.validate(
										() => getSchema("CssGeneratorOptions"),
										generatorOptions,
										generatorValidationOptions,
										(options) =>
											require("../../schemas/plugins/css/CssGeneratorOptions.check")(
												options
											)
									);

									break;
								}
								case CSS_MODULE_TYPE_GLOBAL: {
									compiler.validate(
										() => getSchema("CssModuleGeneratorOptions"),
										generatorOptions,
										generatorValidationOptions,
										(options) =>
											require("../../schemas/plugins/css/CssModuleGeneratorOptions.check")(
												options
											)
									);

									break;
								}
								case CSS_MODULE_TYPE_MODULE: {
									compiler.validate(
										() => getSchema("CssModuleGeneratorOptions"),
										generatorOptions,
										generatorValidationOptions,
										(options) =>
											require("../../schemas/plugins/css/CssModuleGeneratorOptions.check")(
												options
											)
									);

									break;
								}
								case CSS_MODULE_TYPE_AUTO: {
									compiler.validate(
										() => getSchema("CssModuleGeneratorOptions"),
										generatorOptions,
										generatorValidationOptions,
										(options) =>
											require("../../schemas/plugins/css/CssModuleGeneratorOptions.check")(
												options
											)
									);

									break;
								}
							}

							return new (getCssGenerator.loaded())(
								generatorOptions,
								compilation.moduleGraph
							);
						});
					normalModuleFactory.hooks.createModuleClass
						.for(type)
						.tap(PLUGIN_NAME, (createData, resolveData) => {
							const exportType =
								/** @type {CssParser} */
								(createData.parser).options.exportType;
							// When CSS is imported from CSS there is only one dependency
							const dependency =
								resolveData.dependencies.length > 0
									? resolveData.dependencies[0]
									: undefined;

							if (
								dependency !== undefined &&
								isDependencyKind(dependency, "css-import")
							) {
								/**
								 * The stylesheet under the given conditions.
								 * @param {Pick<CssModule, "cssLayer" | "supports" | "media" | "inheritance" | "exportType">} conditions the conditions
								 * @returns {CssModule} the module
								 */
								const create = (conditions) =>
									new CssModule(
										/** @type {CssModuleCreateData} */
										({
											...createData,
											cssLayer: conditions.cssLayer,
											supports: conditions.supports,
											media: conditions.media,
											inheritance: conditions.inheritance,
											exportType: conditions.exportType
										})
									);
								const module = create({
									cssLayer: dependency.layer,
									supports: dependency.supports,
									media: dependency.media,
									inheritance: dependency.inheritance,
									exportType: dependency.exportType || exportType
								});
								const { moduleGraph } = compilation;
								const base = NormalModule.prototype.identifier.call(module);
								// A browser skips an import of a stylesheet it is already inside, so
								// a conditional import cycle ends at the importer it reached again.
								// Only the importer and its chain decide: the graph depends on timing.
								const importer = /** @type {CssModule} */ (
									moduleGraph.getParentModule(dependency)
								);
								if (NormalModule.prototype.identifier.call(importer) === base) {
									return create(importer);
								}
								// Copies under equal conditions merge, so a chain names the importers of
								// the first one made: a later path under those conditions folds the same.
								const chain = dependency.inheritance;
								if (chain !== undefined) {
									for (let i = 0; i < chain.length; i++) {
										const [cssLayer, supports, media, from] = chain[i];
										if (from !== base) continue;
										return create({
											cssLayer,
											supports,
											media,
											inheritance:
												i + 1 < chain.length ? chain.slice(i + 1) : undefined,
											exportType: module.exportType
										});
									}
								}
								// A cycle through an unconditional importer is not in the chain: its
								// copy is made and left out per chunk, merged stylesheet or run.
								// Each chain of conditions is a copy of its own, so cap them in total.
								const first = firstImportedCopies.get(base);
								const identifier = module.identifier();
								if (first === undefined) {
									firstImportedCopies.set(base, module);
									importedCopies.identifiers.add(identifier);
									return module;
								}
								if (importedCopies.identifiers.has(identifier)) return module;
								if (importedCopies.left > 0) {
									importedCopies.left--;
									importedCopies.identifiers.add(identifier);
									return module;
								}
								if (importedCopies.left === 0) {
									importedCopies.left--;
									const error = new WebpackError(
										`Conditional CSS @import rules reach stylesheets under more than ${MAX_CSS_IMPORT_COPIES} extra chains of conditions; the remaining imports were merged into the first copy of their stylesheet`
									);
									error.module = moduleGraph.getParentModule(dependency);
									error.loc = dependency.loc;
									compilation.errors.push(error);
								}
								return create(first);
							}

							return new CssModule(
								/** @type {CssModuleCreateData} */
								(
									/** @type {Partial<CssModuleCreateData>} */ ({
										...createData,
										exportType
									})
								)
							);
						});

					NormalModule.getCompilationHooks(compilation).processResult.tap(
						PLUGIN_NAME,
						(result, module) =>
							module.type === type ? removeBOMFromResult(result) : result
					);
				}

				JavascriptModulesPlugin.getCompilationHooks(
					compilation
				).renderModuleContent.tap(PLUGIN_NAME, (source, module, ctx) => {
					const rootModule = module.getRootModule();
					let injectCssStylesVar = false;
					if (rootModule !== module) {
						for (const m of module.getSourceModules()) {
							if (
								m.is("css") &&
								m.exportType === "style" &&
								!(/** @type {CssGenerator} */ (m.generator)._exportsOnly)
							) {
								injectCssStylesVar = true;
								break;
							}
						}
					}
					const injectHMRCode = rootModule.is("css") && rootModule.hot;

					if (injectCssStylesVar) {
						source = new ConcatSource(
							"var __webpack_css_styles__ = [];",
							"\n",
							source
						);
					}
					if (injectHMRCode) {
						const currentModule = rootModule;
						const exportType = currentModule.exportType || "link";
						// When exportType !== "link", modules behave like JavaScript modules
						if (["link", "style"].includes(exportType)) {
							// For exportType === "link", we can optimize with self-acceptance
							const cssData = /** @type {CssModuleBuildInfo} */ (
								module.buildInfo
							).cssData;
							if (!cssData) {
								return source;
							}
							const exports = cssData.exports;
							/** @type {Record<string, string>} */
							const exportsObj = {};
							for (const [key, value] of exports) {
								exportsObj[key] = value;
							}
							// a reserved name it spells stays data, as in the exports themselves
							const stringifiedExports = escapeReservedNames(
								toJsStringLiteral(JSON.stringify(exportsObj)),
								"\\u0040"
							);

							const hmrCode = Template.asString([
								"",
								`var __webpack_css_exports__ = ${stringifiedExports};`,
								"// only invalidate when locals change",
								`if (${ctx.runtimeTemplate.optionalChaining(
									"module.hot.data",
									"__webpack_css_exports__"
								)} && module.hot.data.__webpack_css_exports__ != __webpack_css_exports__) {`,
								Template.indent("module.hot.invalidate();"),
								"} else {",
								Template.indent("module.hot.accept();"),
								"}",
								"module.hot.dispose(function(data) {",
								Template.indent([
									"data.__webpack_css_exports__ = __webpack_css_exports__;"
								]),
								"});"
							]);

							source = new ConcatSource(source, "\n", new RawSource(hmrCode));
						}
					}
					if (injectCssStylesVar) {
						/** @type {ConcatSource} */
						(source).add(
							"for (let i = 0; i < __webpack_css_styles__.length; i++) {\n" +
								`${RuntimeGlobals.cssInjectStyle}(__webpack_css_styles__[i][0], __webpack_css_styles__[i][1]);\n` +
								"}"
						);
					}

					return source;
				});
				/** @type {WeakMap<Chunk, CssModule[]>} */
				const orderedCssModulesPerChunk = new WeakMap();
				compilation.hooks.afterCodeGeneration.tap(PLUGIN_NAME, () => {
					const { chunkGraph } = compilation;
					for (const chunk of compilation.chunks) {
						if (CssModulesPlugin.chunkHasCss(chunk, chunkGraph)) {
							orderedCssModulesPerChunk.set(
								chunk,
								this.getOrderedChunkCssModules(chunk, chunkGraph, compilation)
							);
						}
					}
				});
				compilation.hooks.chunkHash.tap(PLUGIN_NAME, (chunk, hash, context) => {
					hooks.chunkHash.call(chunk, hash, context);
					// `[chunkhash]` names a stylesheet, so it changes with the mark too
					if (CssModulesPlugin.chunkHasCss(chunk, context.chunkGraph)) {
						const nonUtf8Page = getNonUtf8Page(chunk, compilation);
						if (nonUtf8Page) hash.update(`non-utf8-page:${nonUtf8Page}`);
					}
				});
				compilation.hooks.contentHash.tap(PLUGIN_NAME, (chunk) => {
					const {
						chunkGraph,
						moduleGraph,
						runtimeTemplate,
						outputOptions: {
							hashSalt,
							hashDigest,
							hashDigestLength,
							hashFunction
						}
					} = compilation;
					const hash = createHash(hashFunction);
					if (hashSalt) hash.update(hashSalt);
					const codeGenerationResults =
						/** @type {CodeGenerationResults} */
						(compilation.codeGenerationResults);
					hooks.chunkHash.call(chunk, hash, {
						chunkGraph,
						codeGenerationResults,
						moduleGraph,
						runtimeTemplate
					});
					const modules = orderedCssModulesPerChunk.get(chunk);
					for (const module of modules || []) {
						hash.update(chunkGraph.getModuleHash(module, chunk.runtime));
					}
					if (modules) {
						const nonUtf8Page = getNonUtf8Page(chunk, compilation);
						if (nonUtf8Page) hash.update(`non-utf8-page:${nonUtf8Page}`);
					}
					[chunk.contentHash.css, chunk.contentHashFull.css] =
						digestNonNumericOnlyWithFull(hash, hashDigest, hashDigestLength);
				});
				compilation.hooks.renderManifest.tap(PLUGIN_NAME, (result, options) => {
					const { chunkGraph } = compilation;
					const { hash, chunk, codeGenerationResults, runtimeTemplate } =
						options;

					if (chunk.isHotUpdate()) return result;

					/** @type {CssModule[] | undefined} */
					const modules = orderedCssModulesPerChunk.get(chunk);
					if (modules !== undefined) {
						const nonUtf8Page = getNonUtf8Page(chunk, compilation);
						const { path: filename, info } = compilation.getPathWithInfo(
							CssModulesPlugin.getChunkFilenameTemplate(
								chunk,
								compilation.options.output
							),
							{
								hash,
								runtime: chunk.runtime,
								chunk,
								contentHashType: "css"
							}
						);
						const undoPath = getUndoPath(
							filename,
							compilation.options.output.path,
							false
						);
						result.push({
							render: () =>
								this.renderChunk(
									{
										chunk,
										chunkGraph,
										codeGenerationResults,
										uniqueName: compilation.options.output.uniqueName,
										undoPath,
										hash,
										modules,
										runtimeTemplate,
										nonUtf8Page
									},
									hooks
								),
							filename,
							info,
							identifier: `css${chunk.id}`,
							hash: chunk.contentHash.css
						});
						if (nonUtf8Page === "utf-16") {
							let files = utf16PageFiles.get(compilation);
							if (files === undefined) {
								files = new Set();
								utf16PageFiles.set(compilation, files);
							}
							files.add(filename);
						}
					}
					return result;
				});
				// Put back the `@charset` a minifier dropped from an ASCII stylesheet
				// a UTF-16 page loads, which that page would otherwise read as UTF-16.
				compilation.hooks.processAssets.tap(
					{
						name: PLUGIN_NAME,
						stage:
							compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE +
							1
					},
					() => {
						const files = utf16PageFiles.get(compilation);
						if (files === undefined) return;
						for (const file of files) {
							const asset = compilation.getAsset(file);
							if (asset === undefined) continue;
							const content = asset.source.source();
							if (
								(typeof content === "string"
									? content
									: content.toString("utf8", 0, UTF8_CHARSET_RULE.length)
								).startsWith(UTF8_CHARSET_RULE)
							) {
								continue;
							}
							compilation.updateAsset(
								file,
								new ConcatSource(UTF8_CHARSET_RULE, asset.source)
							);
						}
					}
				);
				const globalChunkLoading = compilation.options.output.chunkLoading;
				/**
				 * Checks whether this css modules plugin is enabled for chunk.
				 * @param {Chunk} chunk the chunk
				 * @returns {boolean} true, when enabled
				 */
				const isEnabledForChunk = (chunk) => {
					const options = chunk.getEntryOptions();
					const chunkLoading =
						options && options.chunkLoading !== undefined
							? options.chunkLoading
							: globalChunkLoading;
					return chunkLoading === "jsonp" || chunkLoading === "import";
				};
				/**
				 * The neutral platform's no-DOM branch stores styles on the global.
				 * @param {RuntimeRequirements} set runtime requirements
				 */
				const addNoDomStyleRegistry = (set) => {
					if (
						collectsServerStyles(compilation) &&
						!compilation.options.output.environment.globalThis
					) {
						set.add(RuntimeGlobals.global);
					}
				};
				/**
				 * Whether a reachable chunk carries css, which is what the loading branch is
				 * rendered from - a css module in the graph is not enough.
				 * @param {Chunk} chunk the chunk
				 * @param {ChunkGraph} chunkGraph the chunk graph
				 * @returns {boolean} true, when there is a stylesheet to load
				 */
				const hasCssToLoad = (chunk, chunkGraph) => {
					for (const referenced of chunk.getAllReferencedChunks()) {
						if (CssModulesPlugin.chunkHasCss(referenced, chunkGraph)) {
							return true;
						}
					}
					return false;
				};
				/** @type {WeakSet<Chunk>} */
				const onceForChunkSet = new WeakSet();
				/**
				 * Handles the hook callback for this code path.
				 * @param {Chunk} chunk chunk to check
				 * @param {RuntimeRequirements} set runtime requirements
				 */
				const handler = (chunk, set) => {
					if (onceForChunkSet.has(chunk)) return;
					onceForChunkSet.add(chunk);
					if (!isEnabledForChunk(chunk)) return;

					compilation.addLazyRuntimeModule(
						chunk,
						getCssLoadingRuntimeModule,
						(CssLoadingRuntimeModule) => new CssLoadingRuntimeModule(set)
					);
				};
				compilation.hooks.runtimeRequirementInTree
					.for(RuntimeGlobals.hasCssModules)
					.tap(PLUGIN_NAME, handler);
				compilation.hooks.runtimeRequirementInTree
					.for(RuntimeGlobals.ensureChunkHandlers)
					.tap(PLUGIN_NAME, (chunk, set, { chunkGraph }) => {
						if (!isEnabledForChunk(chunk)) return;
						if (!hasCssToLoad(chunk, chunkGraph)) return;

						set.add(RuntimeGlobals.hasOwnProperty);
						// A baked url carries where the stylesheet is, so neither the public
						// path nor the name lookup is read for it. Asked exactly as the
						// loading runtime module asks, so the two always agree.
						if (
							compilation.runtimeTemplate.analyzableCssChunkUrls(
								chunk,
								chunkGraph,
								set
							) === null
						) {
							set.add(RuntimeGlobals.publicPath);
							set.add(RuntimeGlobals.getChunkCssFilename);
						}
						// Asked here rather than for `hasCssModules`: the loading runtime
						// module renders nothing without loading or hmr, so declaring it
						// there ships the polyfill to a build that never reads it.
						addNoDomStyleRegistry(set);
						// A chunk whose only stylesheet is an `@import` external has no css
						// module, so `hasCssModules` never asks for the loading runtime.
						handler(chunk, set);
					});
				compilation.hooks.runtimeRequirementInTree
					.for(RuntimeGlobals.hmrDownloadUpdateHandlers)
					.tap(PLUGIN_NAME, (chunk, set, { chunkGraph }) => {
						if (!isEnabledForChunk(chunk)) return;
						if (
							!chunkGraph.hasModuleInGraph(
								chunk,
								(m) =>
									m.type === CSS_MODULE_TYPE ||
									m.type === CSS_MODULE_TYPE_GLOBAL ||
									m.type === CSS_MODULE_TYPE_MODULE ||
									m.type === CSS_MODULE_TYPE_AUTO
							)
						) {
							return;
						}
						set.add(RuntimeGlobals.publicPath);
						set.add(RuntimeGlobals.getChunkCssFilename);
						addNoDomStyleRegistry(set);
					});

				compilation.hooks.runtimeRequirementInTree
					.for(RuntimeGlobals.cssInjectStyle)
					.tap(PLUGIN_NAME, (chunk, set) => {
						// Same as above: namespace stub is enough.
						set.add(RuntimeGlobals.requireScope);
						addNoDomStyleRegistry(set);
						compilation.addLazyRuntimeModule(
							chunk,
							getCssInjectStyleRuntimeModule,
							(CssInjectStyleRuntimeModule) =>
								new CssInjectStyleRuntimeModule(set)
						);
					});
			}
		);
	}

	/**
	 * Gets modules in order.
	 * @param {Chunk} chunk chunk
	 * @param {Iterable<Module> | undefined} modules unordered modules
	 * @param {Compilation} compilation compilation
	 * @returns {Module[]} ordered modules
	 */
	getModulesInOrder(chunk, modules, compilation) {
		if (!modules) return [];

		/** @type {Module[]} */
		const modulesList = [...modules];

		// Get ordered list of modules per chunk group
		// Lists are in reverse order to allow to use Array.pop()
		const numberOfGroups = chunk.getNumberOfGroups();
		const modulesByChunkGroup = Array.from(
			chunk.groupsIterable,
			(chunkGroup) => {
				const sortedModules = modulesList
					.map((module) => ({
						module,
						index: chunkGroup.getModulePostOrderIndex(module)
					}))
					.filter((item) => item.index !== undefined)
					.sort(
						(a, b) =>
							/** @type {number} */ (b.index) - /** @type {number} */ (a.index)
					)
					.map((item) => item.module);

				return {
					list: sortedModules,
					set: numberOfGroups > 1 ? new Set(sortedModules) : undefined
				};
			}
		);

		if (numberOfGroups === 1) {
			return modulesByChunkGroup[0].list.reverse();
		}

		const boundCompareModulesByFullName = compareModulesByFullName(
			compilation.compiler
		);

		/**
		 * Compares module lists.
		 * @param {{ list: Module[] }} a a
		 * @param {{ list: Module[] }} b b
		 * @returns {-1 | 0 | 1} result
		 */
		const compareModuleLists = ({ list: a }, { list: b }) => {
			if (a.length === 0) {
				return b.length === 0 ? 0 : 1;
			}
			if (b.length === 0) return -1;
			return boundCompareModulesByFullName(a[a.length - 1], b[b.length - 1]);
		};

		modulesByChunkGroup.sort(compareModuleLists);

		/** @type {Module[]} */
		const finalModules = [];

		for (;;) {
			/** @type {Set<Module>} */
			const failedModules = new Set();
			const list = modulesByChunkGroup[0].list;
			if (list.length === 0) {
				// done, everything empty
				break;
			}
			/** @type {Module} */
			let selectedModule = list[list.length - 1];
			/** @type {undefined | false | Module} */
			let hasFailed;
			outer: for (;;) {
				for (const { list, set } of modulesByChunkGroup) {
					if (list.length === 0) continue;
					const lastModule = list[list.length - 1];
					if (lastModule === selectedModule) continue;
					if (!(/** @type {Set<Module>} */ (set).has(selectedModule))) continue;
					failedModules.add(selectedModule);
					if (failedModules.has(lastModule)) {
						// There is a conflict, try other alternatives
						hasFailed = lastModule;
						continue;
					}
					selectedModule = lastModule;
					hasFailed = false;
					continue outer; // restart
				}
				break;
			}
			if (hasFailed) {
				const fallbackModule = /** @type {Module} */ (hasFailed);

				// There is a not resolve-able conflict with the selectedModule
				compilation.warnings.push(
					createConflictingOrderWarning(
						chunk,
						fallbackModule,
						selectedModule,
						compilation
					)
				);
				selectedModule = fallbackModule;
			}
			// Insert the selected module into the final modules list
			finalModules.push(selectedModule);
			// Remove the selected module from all lists
			for (const { list, set } of modulesByChunkGroup) {
				const lastModule = list[list.length - 1];
				if (lastModule === selectedModule) {
					list.pop();
				} else if (
					hasFailed &&
					/** @type {Set<Module>} */ (set).has(selectedModule)
				) {
					const idx = list.indexOf(selectedModule);
					if (idx >= 0) list.splice(idx, 1);
				}
			}
			modulesByChunkGroup.sort(compareModuleLists);
		}
		return finalModules;
	}

	/**
	 * Gets ordered chunk css modules.
	 * @param {Chunk} chunk chunk
	 * @param {ChunkGraph} chunkGraph chunk graph
	 * @param {Compilation} compilation compilation
	 * @returns {CssModule[]} ordered css modules
	 */
	getOrderedChunkCssModules(chunk, chunkGraph, compilation) {
		/** @type {string | undefined} */
		let charset;

		const hooks = CssModulesPlugin.getCompilationHooks(compilation);

		// The orders a plugin gave through the hook
		/** @type {Set<Module[]>} */
		const ordered = new Set();
		/**
		 * @param {Iterable<Module> | undefined} iter modules pre-sorted by full module name
		 * @returns {Module[]} ordered modules
		 */
		const orderModules = (iter) => {
			const modules = iter ? [...iter] : [];
			const result = hooks.orderModules.call(chunk, modules, compilation);
			if (result !== undefined) {
				ordered.add(result);
				return result;
			}
			return this.getModulesInOrder(chunk, modules, compilation);
		};

		const comparator = compareModulesByFullName(compilation.compiler);
		const chunkImportModules =
			chunkGraph.getOrderedChunkModulesIterableBySourceType(
				chunk,
				CSS_IMPORT_TYPE,
				comparator
			);
		const chunkCssModules =
			chunkGraph.getOrderedChunkModulesIterableBySourceType(
				chunk,
				CSS_TYPE,
				comparator
			);
		const cycles = getCssModulesOnlyInCycles(
			chunk,
			chunkGraph,
			compilation.moduleGraph,
			[...(chunkImportModules || []), ...(chunkCssModules || [])]
		);
		const left = cycles && cycles.left;
		/**
		 * Leaves out the modules only reached through import cycles.
		 * @param {Iterable<Module> | undefined} iter the chunk's modules of a source type
		 * @returns {Iterable<Module> | undefined} those not only reached through cycles
		 */
		const withoutCycles = (iter) =>
			iter && left !== undefined
				? [...iter].filter((module) => !left.has(module))
				: iter;
		const warnings = compilation.warnings.length;
		let importModules = orderModules(withoutCycles(chunkImportModules));
		let cssModules = orderModules(withoutCycles(chunkCssModules));
		if (cycles !== undefined) {
			const order = getCssRouteOrder(
				[...importModules, ...cssModules],
				cycles,
				chunk,
				compilation.moduleGraph,
				(a, b) => {
					// the chunk graph's order may already have reported a conflict
					if (compilation.warnings.length !== warnings) return;
					compilation.warnings.push(
						createConflictingOrderWarning(chunk, a, b, compilation)
					);
				}
			);
			if (order !== undefined) {
				// an order a plugin gave is kept as given
				if (!ordered.has(importModules)) {
					importModules = sortByRouteOrder(importModules, order);
				}
				if (!ordered.has(cssModules)) {
					cssModules = sortByRouteOrder(cssModules, order);
				}
			}
		}
		for (const module of cssModules) {
			if (
				typeof (
					/** @type {CssModuleBuildInfo} */ (module.buildInfo).charset
				) !== "undefined"
			) {
				if (
					typeof charset !== "undefined" &&
					charset !==
						/** @type {CssModuleBuildInfo} */ (module.buildInfo).charset
				) {
					const err = new WebpackError(
						`Conflicting @charset at-rules detected: the module ${module.readableIdentifier(
							compilation.requestShortener
						)} (in chunk ${chunk.name || chunk.id}) specifies "${
							/** @type {CssModuleBuildInfo} */ (module.buildInfo).charset
						}", but "${charset}" was expected, all modules must use the same character set`
					);

					err.chunk = chunk;
					err.module = module;
					err.hideStack = true;

					compilation.warnings.push(err);
				}

				if (typeof charset === "undefined") {
					charset = /** @type {CssModuleBuildInfo} */ (module.buildInfo)
						.charset;
				}
			}
		}

		return /** @type {CssModule[]} */ (
			hoistLayerStatements(importModules, cssModules, compilation.moduleGraph)
		);
	}

	/**
	 * Renders css module source.
	 * @param {CssModule} module css module
	 * @param {ChunkRenderContext} renderContext options object
	 * @param {CompilationHooks} hooks hooks
	 * @returns {Source | null} css module source
	 */
	static renderModule(module, renderContext, hooks) {
		const { undoPath, hash, moduleFactoryCache, moduleSourceContent } =
			renderContext;
		const cacheEntry = moduleFactoryCache.get(moduleSourceContent);

		const inheritance = getModuleInheritance(module);
		// An end left open only matters where something is written after it.
		const closeOpenEnd =
			/** @type {CssModuleBuildInfo} */ (module.buildInfo).openAtEnd === true &&
			(renderContext.followed === true ||
				inheritance.some(
					([layer, supports, media]) =>
						Boolean(media) ||
						Boolean(supports) ||
						(layer !== undefined && layer !== null)
				));

		/** @type {CachedSource} */
		let source;
		if (
			cacheEntry &&
			cacheEntry.undoPath === undoPath &&
			cacheEntry.hash === hash &&
			cacheEntry.closed === closeOpenEnd &&
			// Memoized per module, so identity implies equal entries.
			cacheEntry.inheritance === inheritance
		) {
			source = cacheEntry.source;
		} else {
			if (!moduleSourceContent) return null;
			let plan = publicPathPlaceholderPlans.get(moduleSourceContent);
			if (plan === undefined) {
				plan = computePublicPathPlaceholderPlan(
					/** @type {string} */ (moduleSourceContent.source())
				);
				publicPathPlaceholderPlans.set(moduleSourceContent, plan);
			}

			/** @type {Source} */
			let moduleSource = moduleSourceContent;

			// Close the comment, string, blocks or rule prelude the module ends in,
			// as the end of its own file would, so the next module is not read as
			// part of it.
			/** @type {{ start: number, end: number, text: string } | undefined} */
			let close;
			if (closeOpenEnd) {
				const content = /** @type {string} */ (moduleSourceContent.source());
				let closed = getCloseAtEof()(content);
				closed += getClosePreludeAtEof()(closed);
				let start = 0;
				while (
					start < content.length &&
					content.charCodeAt(start) === closed.charCodeAt(start)
				) {
					start++;
				}
				if (start < closed.length) {
					close = { start, end: content.length, text: closed.slice(start) };
				}
			}

			// Apply placeholder substitutions only when present; the common
			// (no-placeholder) case skips the ReplaceSource wrapper entirely.
			if (
				plan.autos.length > 0 ||
				(hash && plan.hashes.length > 0) ||
				close !== undefined
			) {
				const replaceSource = new ReplaceSource(moduleSourceContent);
				if (close !== undefined) {
					if (close.start === close.end) {
						replaceSource.insert(close.end, close.text);
					} else {
						replaceSource.replace(close.start, close.end - 1, close.text);
					}
				}
				const autoLen = PUBLIC_PATH_AUTO.length;
				for (let i = 0; i < plan.autos.length; i++) {
					const start = plan.autos[i];
					replaceSource.replace(start, start + autoLen - 1, undoPath);
				}
				if (hash) {
					for (let i = 0; i < plan.hashes.length; i++) {
						const { start, end, length } = plan.hashes[i];
						// `end` is exclusive; ReplaceSource.replace takes an inclusive end.
						replaceSource.replace(
							start,
							end - 1,
							length === 0 ? hash : hash.slice(0, length)
						);
					}
				}
				moduleSource = replaceSource;
			}

			for (let i = 0; i < inheritance.length; i++) {
				const layer = inheritance[i][0];
				const supports = inheritance[i][1];
				const media = inheritance[i][2];

				if (media) {
					moduleSource = new ConcatSource(
						`@media ${media} {\n`,
						new PrefixSource("\t", moduleSource),
						"}\n"
					);
				}

				if (supports) {
					moduleSource = new ConcatSource(
						`@supports (${supports}) {\n`,
						new PrefixSource("\t", moduleSource),
						"}\n"
					);
				}

				// Layer can be anonymous
				if (layer !== undefined && layer !== null) {
					moduleSource = new ConcatSource(
						`@layer${layer ? ` ${layer}` : ""} {\n`,
						new PrefixSource("\t", moduleSource),
						"}\n"
					);
				}
			}

			if (moduleSource) {
				moduleSource = new ConcatSource(moduleSource, "\n");
			}

			source = new CachedSource(moduleSource);
			moduleFactoryCache.set(moduleSourceContent, {
				inheritance,
				undoPath,
				hash,
				closed: closeOpenEnd,
				source
			});
		}

		return tryRunOrWebpackError(
			() => hooks.renderModulePackage.call(source, module, renderContext),
			"CssModulesPlugin.getCompilationHooks().renderModulePackage"
		);
	}

	/**
	 * Renders generated source.
	 * @param {RenderContext} renderContext the render context
	 * @param {CompilationHooks} hooks hooks
	 * @returns {Source} generated source
	 */
	renderChunk(
		{
			undoPath,
			chunk,
			codeGenerationResults,
			modules,
			runtimeTemplate,
			chunkGraph,
			hash,
			nonUtf8Page
		},
		hooks
	) {
		const source = new ConcatSource();

		/** @type {string | undefined} */
		let charset;

		for (let index = 0; index < modules.length; index++) {
			const module = modules[index];
			if (
				typeof (
					/** @type {CssModuleBuildInfo} */ (module.buildInfo).charset
				) !== "undefined" &&
				typeof charset === "undefined"
			) {
				charset = /** @type {CssModuleBuildInfo} */ (module.buildInfo).charset;
			}

			try {
				const codeGenResult = codeGenerationResults.get(module, chunk.runtime);
				const moduleSourceContent =
					/** @type {Source} */
					(
						codeGenResult.sources.get(CSS_TYPE) ||
							codeGenResult.sources.get(CSS_IMPORT_TYPE)
					);
				const moduleSource = CssModulesPlugin.renderModule(
					module,
					{
						undoPath,
						hash,
						chunk,
						chunkGraph,
						codeGenerationResults,
						moduleSourceContent,
						moduleFactoryCache: this._moduleFactoryCache,
						runtimeTemplate,
						followed: index < modules.length - 1
					},
					hooks
				);
				if (moduleSource) {
					source.add(moduleSource);
				}
			} catch (err) {
				/** @type {Error} */
				(err).message += `\nduring rendering of css ${module.identifier()}`;
				throw err;
			}
		}

		chunk.rendered = true;

		// The chunk is written as UTF-8, whatever label the modules declared or
		// the page loading it is in; one in UTF-16 does not even read ASCII so.
		if (
			charset ||
			nonUtf8Page === "utf-16" ||
			(nonUtf8Page === "other" &&
				NON_ASCII_REGEXP.test(/** @type {string} */ (source.source())))
		) {
			return new ConcatSource(`${UTF8_CHARSET_RULE}\n`, source);
		}

		return source;
	}

	/**
	 * Marks an entrypoint as loaded by a page not in UTF-8, so its stylesheets
	 * say they are UTF-8 where that page would read them otherwise.
	 * @param {Compilation} compilation the compilation
	 * @param {string} name the entrypoint name
	 * @param {boolean} utf16 whether the page is in UTF-16
	 */
	static markNonUtf8PageEntrypoint(compilation, name, utf16) {
		let names = nonUtf8Entrypoints.get(compilation);
		if (names === undefined) {
			names = new Map();
			nonUtf8Entrypoints.set(compilation, names);
		}
		names.set(name, utf16 || names.get(name) === true);
	}

	/**
	 * Gets chunk filename template.
	 * @param {Chunk} chunk chunk
	 * @param {OutputOptions} outputOptions output options
	 * @returns {ChunkFilenameTemplate} used filename template
	 */
	static getChunkFilenameTemplate(chunk, outputOptions) {
		if (chunk.cssFilenameTemplate) {
			return chunk.cssFilenameTemplate;
		} else if (chunk.canBeInitial()) {
			return outputOptions.cssFilename;
		}
		return outputOptions.cssChunkFilename;
	}

	/**
	 * Returns true, when the chunk has css.
	 * @param {Chunk} chunk chunk
	 * @param {ChunkGraph} chunkGraph chunk graph
	 * @returns {boolean} true, when the chunk has css
	 */
	static chunkHasCss(chunk, chunkGraph) {
		return (
			Boolean(
				chunkGraph.getChunkModulesIterableBySourceType(chunk, CSS_TYPE)
			) ||
			Boolean(
				chunkGraph.getChunkModulesIterableBySourceType(chunk, CSS_IMPORT_TYPE)
			)
		);
	}

	/**
	 * The css-carrying chunks of `chunks`, in the order their rules cascade -
	 * the order a `<link rel="stylesheet">` per chunk has to be written in.
	 * @param {Iterable<Chunk>} chunks candidate chunks, a group's own or a narrower load order
	 * @param {ChunkGroup} group the group whose module order decides the cascade
	 * @param {ChunkGraph} chunkGraph chunk graph
	 * @returns {Chunk[]} the css chunks, in cascade order
	 */
	static getCssChunksInCascadeOrder(chunks, group, chunkGraph) {
		/** @type {{ chunk: Chunk, index: number, key: string }[]} */
		const ordered = [];
		for (const chunk of chunks) {
			if (!CssModulesPlugin.chunkHasCss(chunk, chunkGraph)) continue;
			ordered.push({
				chunk,
				index: firstCssModulePostOrderIndex(chunk, group, chunkGraph),
				key: `${chunk.name || ""} ${
					chunk.id === null || chunk.id === undefined ? "" : chunk.id
				}`
			});
		}
		ordered.sort(compareCssChunkOrder);
		return ordered.map(({ chunk }) => chunk);
	}
}

CssModulesPlugin.getCompilationHooks = createHooksRegistry(
	createCompilationHooks
);

module.exports = CssModulesPlugin;
