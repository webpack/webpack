/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { CachedSource, ReplaceSource } = require("webpack-sources");

const {
	getOutgoingAsyncModules
} = require("../async-modules/AsyncModuleHelpers");
const { ImportPhaseUtils } = require("../dependencies/core/ImportPhase");
const {
	callsReceiverFree
} = require("../dependencies/helpers/referencedExports");
const isDependencyKind = require("../graph/isDependencyKind");
const {
	getLoadedChunks,
	getStandInChunk
} = require("../hmr/chunkGroupStandIn");
const APIPlugin = require("../javascript/APIPlugin");
const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const {
	CSS_TYPE,
	JAVASCRIPT_TYPE
} = require("../module/ModuleSourceTypeConstants");
const {
	WEBASSEMBLY_MODULE_TYPE_ASYNC,
	WEBPACK_MODULE_TYPE_RUNTIME
} = require("../module/ModuleTypeConstants");
const { isInlinedUsedName } = require("../optimize/InlineExports");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const {
	isAbsoluteBaseUri,
	isChunkRelativeBaseUri,
	resolvesByConcatenation
} = require("../runtime/baseUri");
const { equals } = require("../util/ArrayHelpers");
const { getScheme } = require("../util/URLAbsoluteSpecifier");
const compileBooleanMatcher = require("../util/compileBooleanMatcher");
const { isCrossChunkImportsEnabled } = require("../util/concatenate");
const {
	RESOLVABLE_SPECIFIER_REGEXP,
	URL_SCHEME_REGEXP,
	getUndoPath,
	toFileUrl,
	toJsStringLiteral,
	toScriptSafeJsStringLiteral
} = require("../util/identifier");
const memoize = require("../util/memoize");
const {
	defineOwnProtoProperty,
	propertyAccess,
	propertyName
} = require("../util/property");
const { escapeReservedNames } = require("../util/publicPathPlaceholder");
const {
	forEachRuntime,
	getRuntimeKey,
	intersectRuntime,
	subtractRuntime
} = require("../util/runtime");
const InitFragment = require("./InitFragment");
const Template = require("./Template");

const getCssModulesPlugin = memoize(() => require("../css/CssModulesPlugin"));
const getLinkedImportInitFragment = memoize(() =>
	require("../esm/LinkedImportInitFragment")
);
const getLinkedBindings = memoize(() => require("../esm/linkedBindings"));
// `Compilation` requires this module, so its stage constants are read lazily.
const getCompilation = memoize(() => require("../Compilation"));

/**
 * @typedef {object} ChunkAssetNaming
 * @property {(chunk: Chunk, outputOptions: OutputOptions) => ChunkFilenameTemplate} template what names the asset
 * @property {SpecifierPartKind} standIn the stand-in kind that spells it once the hashes exist
 */

/**
 * What names the asset a chunk emits for one source type. Keyed rather than branched
 * on, so a type nothing here answers for keeps the runtime form instead of silently
 * taking another type's name and hash. A plugin emitting a new kind of chunk asset
 * registers it here to have its urls baked.
 * @type {Map<string, ChunkAssetNaming>}
 */
const CHUNK_ASSET_NAMING = new Map([
	[
		JAVASCRIPT_TYPE,
		{
			template: (chunk, outputOptions) =>
				JavascriptModulesPlugin.getChunkFilenameTemplate(chunk, outputOptions),
			standIn: "chunk"
		}
	],
	[
		CSS_TYPE,
		{
			template: (chunk, outputOptions) =>
				getCssModulesPlugin().getChunkFilenameTemplate(chunk, outputOptions),
			standIn: "cssChunk"
		}
	]
]);
const getTemplatedPathPlugin = memoize(() => require("./TemplatedPathPlugin"));
const getDeferredRuntime = memoize(() =>
	require("../runtime/MakeDeferredNamespaceObjectRuntime")
);
const getConcatenatedModule = memoize(() =>
	require("../optimize/ConcatenatedModule")
);
/**
 * Whether a hot update can re-run the module a reference is emitted into: the HMR
 * plugin marks every normal module, and a concatenated one is read through its root.
 * @param {Module | undefined} module the module a reference is emitted into
 * @returns {boolean} true under HMR
 */
const isHotModule = (module) => {
	if (module === undefined) return false;
	const normal = module.getRootModule();
	return normal.is("normal") && normal.hot;
};

// Any `[hash]`/`[fullhash]`/`[chunkhash]`/`[contenthash]` token, incl. a `:<length>`
// or `:<digest>[:<length>]` suffix (e.g. `[contenthash:base64:8]`). Its value is only
// resolved after code generation, so a filename using one can't be an inline literal.
const HASH_IN_FILENAME = /\[(?:full|chunk|content)?hash(?::[^\]]+)?\]/;
// Two stand-ins for every hash a filename function might read: a name built from one
// is hash-dependent exactly when the two calls disagree.
const HASH_PROBE = "0123456789abcdef0123";
// Reversed, so the two differ at every position and no slice of one equals the other.
const HASH_PROBE_ALTERNATE = "3210fedcba9876543210";
const HASH_IN_FILENAME_GLOBAL = /\[(?:full|chunk|content)?hash(?::[^\]]+)?\]/g;

// What a recorded reason is prefixed with in `stats.optimizationBailout`.
const ANALYZABLE_BAILOUT_PREFIX = "Analyzable ESM bailout: ";

/**
 * @param {SpecifierPart} part one piece of a reserved name
 * @returns {boolean} true when it is text the deferred pass adds nothing to
 */
const isLiteralPart = (part) => part[0] === "literal";

/**
 * The text these parts spell, or `null` when one of them is a stand-in that only
 * the deferred pass can fill in.
 * @param {SpecifierPart[] | null} parts pieces of a name
 * @returns {string | null} the text, or `null` when they are not all literal
 */
const literalText = (parts) => {
	if (parts === null) return null;
	// Built in one pass rather than tested and then joined: every specifier asks, and
	// a stand-in in the first part answers without reading the rest.
	let text = "";
	for (const part of parts) {
		if (!isLiteralPart(part)) return null;
		text += part[1];
	}
	return text;
};

/**
 * Whether a public path reaches the same place from any base. A relative one does
 * not, and is equivalent only behind the `../` path back to the output root.
 * @param {string} publicPath the resolved public path, or the shape of one
 * @returns {boolean} true when no base is needed
 */
const isBaseIndependent = (publicPath) =>
	publicPath.startsWith("/") || getScheme(publicPath) !== undefined;

/**
 * Drops the `./` a public path may open with: what follows it is already walked back
 * to the output root, so it would only lengthen the name.
 * @param {SpecifierPart[]} parts a public path's pieces
 * @returns {SpecifierPart[]} them, without that `./`
 */
const rootedParts = (parts) =>
	parts.length > 0 &&
	isLiteralPart(parts[0]) &&
	/** @type {string} */ (parts[0][1]).startsWith("./")
		? [
				/** @type {SpecifierPart} */ ([
					"literal",
					/** @type {string} */ (parts[0][1]).slice(2)
				]),
				...parts.slice(1)
			]
		: parts;

/**
 * Where a literal is read from - the `../` path back to the output root, and whether
 * the chunk loader fetched the chunk it sits in through `output.publicPath`.
 * @typedef {object} Placement
 * @property {string | null} undo the path back to the output root
 * @property {boolean | null} loaded whether the chunk loader fetched the chunk
 */

/**
 * @typedef {object} WasmGroups
 * @property {(key: string) => string} groupOf the group a runtime key answers with
 * @property {Set<string>} fetching groups an entry of which reads binaries with `fetch`
 * @property {Map<string, boolean>} onlyFetching groups every entry of which fetches
 */

/**
 * What the stand-ins one module's code generation wrote ask of the hashing, stored
 * beside its result so a restored module answers without its code being read.
 * @typedef {object} AnalyzableDemand
 * @property {boolean} carriesFullHash whether one is spelled out of the compilation hash
 * @property {string[]} names the ids of the chunks they name
 */

/**
 * The demand recorded while one module generates, before it is stored.
 * @typedef {object} AnalyzableDemandSink
 * @property {boolean} carriesFullHash whether one is spelled out of the compilation hash
 * @property {Set<string>} names the ids of the chunks they name
 */

// A reference in no chunk at all: nothing is known about where it is read from.
/** @type {Placement} */
const NO_PLACEMENT = { undo: null, loaded: null };

// Why a public path needing a base could not be spelled from the chunk holding it.
const SERVED_BAILOUT =
	'this module is in a chunk webpack loads through output.publicPath and in one it does not, so no one path back to the output root fits both (a root-absolute or absolute output.publicPath, or "auto", is read the same from both)';

// Why a runtime's url map kept the runtime form under HMR: an update brings a module
// the chunk's own file name and the depth it is read from, and nothing else.
const HOT_NAME_BAILOUT =
	"under hot module replacement this name is written out of more than the chunk's own file name, which no update brings to a running runtime";

/**
 * @import {
 * 	OutputNormalizedWithDefaults as OutputOptions
 * } from "../config/defaults.js"
 */
/** @import { PublicPath, WasmLoading } from "../../declarations/WebpackOptions.d.ts" */
/** @import ModuleDependency from "../dependencies/core/ModuleDependency.js" */
/** @import { JavascriptModuleBuildMeta } from "../javascript/JavascriptModule.js" */
/**
 * @import Module, {
 * 	ReadOnlyRuntimeRequirements,
 * 	BuildMeta,
 * 	RuntimeRequirements
 * } from "../module/Module.js"
 */
/** @typedef {"import" | "url" | "url-runtime" | "url-inline" | "wasm" | "wasm-relative"} AnalyzableForm */
/**
 * One piece of a name only the deferred pass can spell: text as it stands, the `../`
 * path from the asset it sits in to the output root, a template or `output.publicPath`
 * resolved once the hashes exist, one of the assets the chunk with this id emits, or
 * the base everything else is resolved against once it is spelled. A `repair` part
 * spells nothing: it marks a name the repair pass has to bring back in line.
 * @typedef {"literal" | "file" | "undo" | "template" | "publicPath" | "unserved" | "chunk" | "cssChunk" | "base" | "repair"} SpecifierPartKind
 */
/** @typedef {[SpecifierPartKind, string | number]} SpecifierPart */

const SPECIFIER_PART_KINDS = new Set([
	"literal",
	"file",
	"undo",
	"template",
	"publicPath",
	"unserved",
	"base",
	"chunk",
	"cssChunk",
	"repair"
]);

// Only these carry a chunk id, which is the one part value that may be a number.
const CHUNK_SPECIFIER_PART_KINDS = new Set(["chunk", "cssChunk"]);

// Only these are spelled out of the compilation hash, so a stand-in holding one moves
// the chunk it lands in into the round after that hash settles.
const FULL_HASH_PART_KINDS = new Set(["publicPath", "template", "unserved"]);

// Forms whose specifier spells a public path, so a settled `__webpack_public_path__`
// can take the place of the configured one.
const FOLDABLE_FORMS = new Set(["import", "url", "url-runtime", "wasm"]);

// What the deferred pass scans for - the other half of what the class spells.
const ANALYZABLE_TOKEN_PREFIX = "./@@webpackAnalyzableChunk:";
const ANALYZABLE_TOKEN_REGEXP = /\.\/@@webpackAnalyzableChunk:([\w-]+)@@/g;
// The same token read back out of one quoted specifier.
const ANALYZABLE_TOKEN_PAYLOAD = /@@webpackAnalyzableChunk:([\w-]+)@@/;

// Stands in for the compilation hash inside an otherwise resolved filename, with the
// requested length when the placeholder asked for one. `[fullhash:0]` asks for the
// whole hash, so a length is never 0 and one spelled with a leading 0 is text.
const FULL_HASH_TOKEN_REGEXP = /@@webpackFullHash(?:-([1-9]\d*))?@@/g;

const RESERVED_NAME_START = "@@webpack";

/**
 * Whether a reserved name starts in `head` and ends in `tail`, so only the two
 * joined spell it.
 * @param {string} head the text before the join
 * @param {string} tail the text after it
 * @returns {boolean} true when the join completes one
 */
const spansReservedName = (head, tail) => {
	for (let i = 1; i < RESERVED_NAME_START.length; i++) {
		if (
			head.endsWith(RESERVED_NAME_START.slice(0, i)) &&
			tail.startsWith(RESERVED_NAME_START.slice(i))
		) {
			return true;
		}
	}
	return false;
};

// What JSON leaves bare that another quote or a template would read.
const STRING_LITERAL_QUOTE_REGEXP = /['`]|\$(?=\{)/g;

// What ends a template literal, starts an escape or opens a substitution; a
// trailing `$` too, as the next string argument may start with `{`.
const TEMPLATE_LITERAL_UNSAFE_REGEXP = /[`\\]|\$(?=\{|$)/g;

const FULL_HASH_TOKEN_PREFIX = "@@webpackFullHash";

/**
 * @param {number=} length how many characters the placeholder asked for
 * @returns {string} the stand-in to emit
 */
const reserveFullHash = (length) =>
	`${FULL_HASH_TOKEN_PREFIX}${length === undefined ? "" : `-${length}`}@@`;

// `getPath` data that leaves every compilation-hash placeholder as a stand-in while the
// rest of the name resolves - a module's own hash and id are settled during code
// generation, the compilation's is not. Shared: it closes over nothing.
const DEFERRED_FULL_HASH_PATH_DATA = {
	hash: reserveFullHash(),
	hashWithLength: reserveFullHash
};

// The same table read by stand-in, for the pass that spells one: a chunk's content hash
// is keyed by source type, so the type it is keyed under here is the hash to read.
const CHUNK_ASSET_NAMING_BY_STAND_IN = new Map(
	[...CHUNK_ASSET_NAMING].map(([contentHashType, naming]) => [
		naming.standIn,
		{ template: naming.template, contentHashType }
	])
);

/**
 * first character, last character, replacement.
 * @typedef {[number, number, string]} Replacement
 */

const PASS_NAME = "analyzableChunkNaming";

/**
 * Encodes a stand-in's payload as unpadded base64url, the alphabet its pattern reads.
 * @param {string} text the JSON text of the parts
 * @returns {string} the payload
 */
const encodeAnalyzablePayload = (text) =>
	Buffer.from(text)
		.toString("base64")
		.replace(/\+/g, "-")
		.replace(/\//g, "_")
		.replace(/[=]/g, "");

/**
 * Whether a stand-in spans a whole string literal, as `toJsStringLiteral` writes it.
 * Text that only spells one inside a longer string or a comment is not a stand-in.
 * @param {string} content the asset's text
 * @param {number} start where the stand-in starts
 * @param {number} end where it ends, exclusive
 * @returns {boolean} true when it is a whole string literal
 */
const isWholeStringLiteral = (content, start, end) =>
	content.charCodeAt(start - 1) === 34 && content.charCodeAt(end) === 34;

/** @import AsyncDependenciesBlock from "../graph/AsyncDependenciesBlock.js" */
/** @import { Source } from "webpack-sources" */
/** @import Compiler from "../Compiler.js" */
/** @import Chunk, { ChunkFilenameTemplate, ChunkId } from "../graph/Chunk.js" */
/** @import ChunkGraph, { ModuleId } from "../graph/ChunkGraph.js" */
/** @import Compilation from "../Compilation.js" */
/** @import Dependency from "../graph/Dependency.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import Hash from "../util/Hash.js" */
/** @import CodeGenerationResults from "../module/CodeGenerationResults.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */
/** @import { JsonValue } from "../fs/fs.js" */
/** @import { LinkedBinding } from "../esm/linkedBindings.js" */
/** @import ESMImportSpecifierDependency from "../dependencies/esm/ESMImportSpecifierDependency.js" */
/** @import { ChunkRenderContext } from "../javascript/JavascriptModulesPlugin.js" */
/** @import { TemplatePathFn } from "./TemplatedPathPlugin.js" */

/**
 * A stand-in whose every hash reads back as `hash`. Which content hashes a chunk
 * carries is settled after code generation, so `present` makes the two probes disagree
 * about that too - a name built by enumerating them then reads as hash-dependent.
 * Shadows the chunk rather than mutating it, so a filename function still reads every
 * other field and method straight off it.
 * @param {Chunk} chunk the chunk being referenced
 * @param {string} hash the stand-in hash
 * @param {boolean} present whether the chunk is claimed to carry content hashes
 * @returns {Chunk} the stand-in chunk
 */
const createHashProbeChunk = (chunk, hash, present) => {
	/** @type {Chunk} */
	const probeChunk = Object.create(chunk);
	probeChunk.hash = hash;
	probeChunk.renderedHash = hash;
	probeChunk.contentHash = new Proxy(
		/** @type {Record<string, string>} */
		(present ? { [JAVASCRIPT_TYPE]: hash } : {}),
		{
			// Any content-hash type, not only the ones this chunk happens to carry.
			get: (target, key) => (typeof key === "string" ? hash : undefined),
			has: () => present,
			getOwnPropertyDescriptor: () =>
				present
					? {
							value: hash,
							writable: true,
							enumerable: true,
							configurable: true
						}
					: undefined
		}
	);
	return probeChunk;
};

/**
 * A filename function's answer to the stand-in hash, which says what shape the name
 * has before any real hash exists.
 * @param {Exclude<ChunkFilenameTemplate, string>} template the filename function
 * @param {Chunk} chunk the chunk being referenced
 * @param {string} contentHashType which of the chunk's hashes the name reads
 * @param {string} hash the stand-in hash
 * @param {boolean} present whether the chunk is claimed to carry content hashes
 * @returns {string} what the function names it
 */
const probeTemplateName = (template, chunk, contentHashType, hash, present) =>
	template({
		chunk: createHashProbeChunk(chunk, hash, present),
		runtime: chunk.runtime,
		contentHashType,
		hash,
		contentHash: hash
	});

/**
 * No module id error message.
 * @param {Module} module the module
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @returns {string} error message
 */
const noModuleIdErrorMessage = (
	module,
	chunkGraph
) => `Module ${module.identifier()} has no id assigned.
This should not happen.
It's in these chunks: ${
	Array.from(
		chunkGraph.getModuleChunksIterable(module),
		(c) => c.name || c.id || c.debugId
	).join(", ") || "none"
} (If module is in no chunk this indicates a bug in some chunk/module optimization logic)
Module has these incoming connections: ${Array.from(
	chunkGraph.moduleGraph.getIncomingConnections(module),
	(connection) =>
		`\n - ${connection.originModule && connection.originModule.identifier()} ${
			connection.dependency && connection.dependency.type
		} ${
			(connection.explanations && [...connection.explanations].join(", ")) || ""
		}`
).join("")}`;

// `this` as a value, not as a property name or part of a longer identifier
// (identifier characters per `getGlobalObject` below, so `globalThis` is not one)
const THIS_REFERENCE_REGEXP = /(?:^|[^\p{L}\p{N}_$.])this(?![\p{L}\p{N}_$])/u;

/**
 * Gets global object.
 * @param {string | undefined} definition global object definition
 * @returns {string | undefined} save to use global object
 */
function getGlobalObject(definition) {
	if (!definition) return definition;
	const trimmed = definition.trim();

	if (
		// identifier, we do not need real identifier regarding ECMAScript/Unicode
		/^[_\p{L}][_0-9\p{L}]*$/u.test(trimmed) ||
		// iife
		// call expression
		// expression in parentheses
		/^(?:[_\p{L}][_0-9\p{L}]*)?\(.*\)$/u.test(trimmed)
	) {
		return trimmed;
	}

	return `Object(${trimmed})`;
}

// An async external is a promise, not a module record with an evaluating state.
const isAsyncExternal = (/** @type {Module} */ module) =>
	Boolean(/** @type {BuildMeta} */ (module.buildMeta).async) &&
	module.is("external");

// `createFakeNamespaceObject`'s "merge all properties" bit, the only one that
// changes which names the namespace it builds carries.
const MERGE_PROPERTIES_MODE = 2;

/**
 * The imported module decides, never the importer: two importers of one
 * module have to be handed the same namespace object.
 * @param {Module} module the imported module
 * @returns {boolean} true when its namespace has to be a spec exotic object
 */
const usesSpecNamespaceObject = (module) =>
	Boolean(module.buildInfo && module.buildInfo.specNamespaceObject);

/**
 * Whether the origin module may read the `default` export of a dynamic module,
 * which is the only access that goes through the `_default` interop getter.
 * @param {Module} originModule the module the import is emitted into
 * @param {Module} module the imported module
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {boolean} false only when no dependency can read `default`
 */
const mayReadDefaultExport = (originModule, module, moduleGraph) => {
	for (const dependency of originModule.dependencies) {
		if (moduleGraph.getModule(dependency) !== module) continue;
		if (isDependencyKind(dependency, "esm-side-effect-import")) continue;
		if (isDependencyKind(dependency, "esm-import-specifier")) {
			const ids = dependency.getIds(moduleGraph);
			// A namespace read (no ids) uses the fake namespace object instead.
			if (ids.length === 0 || ids[0] !== "default") continue;
		} else if (isDependencyKind(dependency, "esm-reexport")) {
			const ids = dependency.getIds(moduleGraph);
			if (ids.length > 0 && ids[0] !== "default") continue;
		}
		return true;
	}
	return false;
};

/**
 * A module with no ESM namespace of its own - JSON, text, CommonJS - has one
 * synthesized at each import site, so there the importer decides.
 * @param {Module=} originModule the module the import is emitted into
 * @returns {boolean} true when a namespace synthesized here has to be a spec object
 */
const synthesizesSpecNamespaceObject = (originModule) =>
	originModule !== undefined && usesSpecNamespaceObject(originModule);

/**
 * Names the record a synthesized namespace belongs to and the shape it is built in,
 * so every importer of one module reaches the same object and a reloaded module is
 * not handed the namespace of the exports it replaced.
 * @param {ModuleId | null} moduleId id of the imported module
 * @param {number} mode the createFakeNamespaceObject mode the namespace is built with
 * @returns {string} the arguments identifying it, ready to append to the call
 */
const synthesizedNamespaceOwner = (moduleId, mode) =>
	moduleId === null
		? ""
		: `, ${RuntimeGlobals.moduleCache}[${toJsStringLiteral(moduleId)}], ${
				mode & MERGE_PROPERTIES_MODE
			}`;

class RuntimeTemplate {
	/**
	 * Creates an instance of RuntimeTemplate.
	 * @param {Compilation} compilation the compilation
	 * @param {OutputOptions} outputOptions deprecated, `compilation.options.output` is read instead
	 * @param {RequestShortener} requestShortener the request shortener
	 */
	constructor(compilation, outputOptions, requestShortener) {
		/** @type {Compilation} */
		this.compilation = compilation;
		// TODO in the next major release: remove `outputOptions` and its constructor parameter
		/**
		 * @deprecated use `runtimeTemplate.compilation.options.output` instead
		 * @type {OutputOptions}
		 */
		this.outputOptions = outputOptions || {};
		/** @type {RequestShortener} */
		this.requestShortener = requestShortener;
		/** @type {string} */
		this.globalObject =
			/** @type {string} */
			(getGlobalObject(compilation.options.output.globalObject));
		const { hashDigest, hashDigestLength } = compilation.options.output;
		const contentHashPlaceholderChar =
			hashDigest === "base26" || hashDigest === "base36" ? "x" : "X";
		/** @type {string} */
		this.contentHashReplacement =
			contentHashPlaceholderChar.repeat(hashDigestLength);
		/** @type {Set<string>} */
		this._analyzableRepairedAssets = new Set();
		/** @type {WeakMap<Chunk, boolean>} */
		this._chunkNamedWithoutContent = new WeakMap();
		/** @type {WeakMap<Chunk, string>} */
		this._foldedAnalyzableNames = new WeakMap();
		/** @type {WeakMap<Chunk, Map<string, string>>} */
		this._analyzableAssetNames = new WeakMap();
		/** @type {Map<Chunk, Set<string>> | undefined} */
		this._namesBakedInto = undefined;
		/** @type {Map<string, Chunk> | undefined} */
		this._chunksByIdForFold = undefined;
		/** @type {Set<Chunk> | undefined} */
		this._chunksBakingFullHash = undefined;
		/** @type {string | false | undefined} */
		this._publicPathShapeText = undefined;
		/** @type {string | null | undefined} */
		this._publicPathClimbText = undefined;
		/** @type {WeakMap<Chunk, Placement>} */
		this._placementByChunk = new WeakMap();
		/** @type {WeakMap<Chunk, string>} */
		this._hotUpdateUndoByChunk = new WeakMap();
		// only with `crossChunkImports` can a module carry a linked binding
		/** @type {boolean} */
		this._crossChunkImports =
			compilation !== undefined &&
			isCrossChunkImportsEnabled(
				compilation.options.optimization.concatenateModules
			);
		/** @type {string | undefined} */
		this._hotUpdateShapeText = undefined;
		/** @type {Map<string, string | null | undefined>} */
		this._entryBaseUriByRuntime = new Map();
		/** @type {Map<string, boolean>} */
		this._classicWorkerByRuntime = new Map();
		/** @type {WasmGroups | undefined} */
		this._wasmGroupsValue = undefined;
		/** @type {string[] | undefined} */
		this._analyzableBailoutSink = undefined;
		/** @type {Module | undefined} */
		this._analyzableGeneratingModule = undefined;
		// `null` while a code generation collects and has recorded nothing yet.
		/** @type {AnalyzableDemandSink | null | undefined} */
		this._analyzableDemandSink = undefined;
		// Whether anything in this compilation may carry a stand-in, so the fill pass
		// reads no asset when nothing does.
		this._hasAnalyzableDemand = false;
		this._analyzableProbeDepth = 0;
		/** @type {Map<string, boolean> | undefined} */
		this._wasmAnchorKnownByGroup = undefined;
	}

	isIIFE() {
		return this.compilation.options.output.iife;
	}

	/**
	 * Whether the global object expression reads the `this` binding, which only
	 * refers to the global object outside of strict mode.
	 * @returns {boolean} true, when it reads `this`
	 */
	globalObjectUsesThis() {
		return THIS_REFERENCE_REGEXP.test(this.globalObject);
	}

	isModule() {
		return this.compilation.options.output.module;
	}

	isNeutralPlatform() {
		return (
			!this.compilation.compiler.platform.web &&
			!this.compilation.compiler.platform.node
		);
	}

	/**
	 * Whether the bundle targets node and web at once (universal `["node", "web"]` + `output.module`), like `isUniversalTarget` in `WebpackOptionsApply`.
	 * @returns {boolean} true for a universal target
	 */
	isUniversalTarget() {
		const { platform } = this.compilation.compiler;
		return (
			Boolean(this.compilation.options.output.module) &&
			platform.node === null &&
			platform.web === null
		);
	}

	/**
	 * Runtime expression that is truthy in browser-like environments (a DOM
	 * `document` or a worker `self`) and falsy in Node.js. Single source of
	 * truth for branching a universal ("node-or-web") target at runtime.
	 * @returns {string} runtime condition expression
	 */
	isWebLikePlatformExpression() {
		return "typeof document !== 'undefined' || typeof self !== 'undefined'";
	}

	/**
	 * Expression for the global registry that collects CSS server-side when there
	 * is no DOM (SSR). Read it with `__webpack_css_server_styles__`; it is keyed
	 * by the style/chunk identifier and namespaced by `output.uniqueName`.
	 * Targets without `globalThis` go through the `__webpack_require__.g`
	 * polyfill, so consumers must also require `RuntimeGlobals.global`.
	 * @returns {string} runtime expression evaluating to the registry object
	 */
	cssServerStyleRegistry() {
		const name = this.compilation.options.output.uniqueName;
		const key = JSON.stringify(
			name ? `__webpack_css__${name}` : "__webpack_css__"
		);
		const global = this.compilation.options.output.environment.globalThis
			? "globalThis"
			: RuntimeGlobals.global;
		return `(${this.assignOr(`${global}[${key}]`, "{}")})`;
	}

	supportsConst() {
		return this.compilation.options.output.environment.const;
	}

	supportsLet() {
		return this.compilation.options.output.environment.let;
	}

	supportsMethodShorthand() {
		return this.compilation.options.output.environment.methodShorthand;
	}

	supportsLogicalAssignment() {
		return this.compilation.options.output.environment.logicalAssignment;
	}

	/**
	 * Computed property keys came with method shorthand (ES2015).
	 * @returns {boolean | undefined} true, when `{ ["key"]: value }` is supported
	 */
	supportsComputedPropertyKey() {
		return this.compilation.options.output.environment.methodShorthand;
	}

	supportsArrowFunction() {
		return this.compilation.options.output.environment.arrowFunction;
	}

	supportsAsyncFunction() {
		return this.compilation.options.output.environment.asyncFunction;
	}

	supportsGenerator() {
		return this.compilation.options.output.environment.generator;
	}

	supportsTopLevelAwait() {
		return this.compilation.options.output.environment.topLevelAwait;
	}

	supportsOptionalChaining() {
		return this.compilation.options.output.environment.optionalChaining;
	}

	supportsSpread() {
		return this.compilation.options.output.environment.spread;
	}

	supportsObjectHasOwn() {
		return this.compilation.options.output.environment.hasOwn;
	}

	supportsSymbol() {
		return this.compilation.options.output.environment.symbol;
	}

	supportsObjectAssign() {
		return this.compilation.options.output.environment.objectAssign;
	}

	/**
	 * @returns {boolean | undefined} whether native Base64 decoding is available
	 */
	supportsUint8ArrayFromBase64() {
		return this.compilation.options.output.environment.uint8ArrayFromBase64;
	}

	supportsDomIterable() {
		return this.compilation.options.output.environment.domIterable;
	}

	supportsDomAppendRemove() {
		return this.compilation.options.output.environment.domAppendRemove;
	}

	supportsForOf() {
		return this.compilation.options.output.environment.forOf;
	}

	supportsDestructuring() {
		return this.compilation.options.output.environment.destructuring;
	}

	supportsBigIntLiteral() {
		return this.compilation.options.output.environment.bigIntLiteral;
	}

	supportsDynamicImport() {
		return this.compilation.options.output.environment.dynamicImport;
	}

	supportsEcmaScriptModuleSyntax() {
		return this.compilation.options.output.environment.module;
	}

	supportsDeferImport() {
		return this.compilation.options.output.environment.deferImport;
	}

	supportsSourceImport() {
		return this.compilation.options.output.environment.sourceImport;
	}

	supportsModulePreload() {
		return this.compilation.options.output.environment.modulePreload;
	}

	/**
	 * Whether the deferred fill rewrote a chunk whose hashed name would otherwise go
	 * stale, which `RealContentHashPlugin` reads to run - and to repair `[chunkhash]`
	 * names - where `optimization.realContentHash` did not ask for it.
	 * @returns {boolean} true once the fill has marked such a chunk
	 */
	needsAnalyzableRepair() {
		return this._analyzableRepairedAssets.size > 0;
	}

	/**
	 * The assets the deferred fill rewrote under a name that has to be repaired: an
	 * on-demand repair renames only these and whatever names them.
	 * @returns {ReadonlySet<string>} their names
	 */
	analyzableRepairedAssets() {
		return this._analyzableRepairedAssets;
	}

	/**
	 * The `devtool` value wrapping a javascript module in `eval(...)`, read through both
	 * spellings - a plain string, and the per-asset-type array.
	 * @returns {string | undefined} the value, or undefined when no devtool wraps modules
	 */
	_evalWrappingDevtool() {
		const { devtool } = this.compilation.options;
		const items = Array.isArray(devtool)
			? devtool
			: [{ type: "all", use: devtool }];
		for (const { type, use } of items) {
			if (type !== "all" && type !== "javascript") continue;
			if (typeof use === "string" && use.includes("eval")) return use;
		}
	}

	/**
	 * Whether a reference a foreign bundler can follow without running webpack's runtime
	 * may be emitted - the one question every caller asks, in the form it is asking for:
	 *
	 * - `"import"` - a literal `import("./chunk.js")` in place of `ensureChunk(id)`
	 * - `"url"` - a literal `new URL(<file>, import.meta.url)`
	 * - `"url-runtime"` - the same, written into a runtime module rather than a module
	 * - `"url-inline"` - whether such a reference names the file at the call site
	 * - `"wasm"` - the same, fully baked for a wasm binary the runtime would name
	 * - `"wasm-relative"` - a wasm path built at runtime under an `import.meta.url` base
	 *
	 * `"url-inline"` differs from `"url"` only in taking the `.p + <file>` fallback as
	 * an answer too - both name the file where it is used rather than through the
	 * asset's javascript wrapper, which is what decides whether that wrapper is emitted.
	 *
	 * A name code generation cannot settle may still be baked, through a stand-in the
	 * deferred pass fills in. Not covered here, because only the reference can tell: a
	 * chunk with no id, and one this compilation emits no javascript for.
	 * @param {AnalyzableForm} form which reference is being emitted
	 * @param {ChunkGraph=} chunkGraph the chunk graph, to place `module` in its runtimes
	 * @param {Module=} module the module the reference is emitted into
	 * @param {RuntimeSpec=} runtime the runtime the reference is emitted for; the wasm forms answer for the loader it shares rather than for every loader in the compilation
	 * @returns {boolean} true when the literal form may be emitted
	 */
	supportsAnalyzable(form, chunkGraph, module, runtime) {
		// Analyzable output is ESM output - anything else is a different feature.
		if (!this.isModule()) return false;
		// Build-time execution keeps the runtime form - `import.meta` does not parse in its
		// vm wrapper. Unreported on purpose: its chunk graph shares the real module graph.
		if (chunkGraph && chunkGraph.buildTimeExecution) return false;
		const outputOptions = this.compilation.options.output;
		// One loader per runtime serves every wasm module in it, so the answer has to
		// hold compilation-wide - else a baked url reaches the id-and-hash signature.
		const scoped = form !== "wasm" && form !== "wasm-relative";
		// Resolved once: concatenation may have absorbed the module that wrote the
		// reference, and both the scope below and the worker loop ask about the same one.
		const placedModule =
			scoped && module !== undefined
				? getConcatenatedModule().getChunkGraphModule(this.compilation, module)
				: undefined;
		// A reassigned `__webpack_public_path__` cannot reach a baked literal, and `.p`
		// belongs to a runtime, so only the runtimes it reaches keep the runtime form.
		// `url-inline` is unaffected: it reads the value at the call site.
		if (
			form !== "url-inline" &&
			APIPlugin.runtimeUsesPublicPathOverride(
				this.compilation,
				scoped ? chunkGraph : undefined,
				placedModule,
				runtime
			) &&
			// A specifier spells a public path, so the one value every reassignment in
			// the runtime agrees on can take its place. The wasm forms answer for a
			// loader every runtime shares, where no one value settles the slot.
			(!FOLDABLE_FORMS.has(form) ||
				// A binary some runtime sharing it reads with `readFile` is addressed
				// against its chunk, which no value a program assigns spells.
				(form === "wasm" && !this._wasmRuntimeFetches(runtime)) ||
				this.settledPublicPath(form, chunkGraph, placedModule, runtime) ===
					undefined)
		) {
			return this._analyzableBailout(
				module,
				"__webpack_public_path__ is reassigned in a runtime this module belongs to",
				false
			);
		}

		if (form === "import") {
			// Read through a native `import()`, or it is not this feature at all.
			const outputReason = this._chunkImportOutputReason();
			if (outputReason !== null) {
				return this._analyzableBailout(module, outputReason, false);
			}
			// A worker loading its own chunks some other way needs no answer here: it gets
			// a chunk loader of its own, and only the ESM one asks this.
			return true;
		}

		// `url-inline` asks only whether the file can be named at the call site, and
		// its `.p + <file>` fallback spells that without `import.meta`, so the gate
		// below does not rule it out.

		// `environment.module` is deliberately not consulted: ESM output writes
		// `import.meta` regardless, so the url forms match what the rest of the
		// bundle already assumes the target reads.
		if (form === "url-inline") return true;
		// The forms asked with a runtime answer for that runtime alone.
		if (this.classicWorkerBailout(module, runtime)) return false;
		// `eval` devtool wraps each module in `eval(...)`, where `import.meta` is a
		// syntax error. Runtime modules are emitted beside them, never wrapped.
		const evalDevtool =
			form === "url-runtime" ? undefined : this._evalWrappingDevtool();
		if (evalDevtool !== undefined) {
			return this._analyzableBailout(
				module,
				`devtool ${JSON.stringify(
					evalDevtool
				)} wraps the module in eval(), where import.meta does not parse`,
				false
			);
		}
		if (form === "url" || form === "url-runtime") return true;
		// A bare relative URL is what `__webpack_require__.p + path` means only under an
		// `auto` public path; anything else has to be baked, which is the "wasm" form.
		if (form === "wasm-relative") {
			if (outputOptions.publicPath === "auto") return true;
			return this._analyzableBailout(
				module,
				"output.publicPath is set, so a bare relative url no longer means what the public path would have resolved to",
				false
			);
		}

		// The rest is the `"wasm"` form: whether the whole binary url can be spelled
		// here, rather than built at runtime under an `import.meta.url` base.
		const { publicPath } = outputOptions;
		if (publicPath !== "auto") {
			// A public path that needs no base names the same place from the chunk as from
			// the document, so a literal spells what `fetch` would have reached.
			if (this._publicPathNeedsNoBase()) {
				// Settled no earlier than the hash it reads or is called with, so it is
				// baked only where the deferred pass may finish it.
				if (this._resolvePublicPathPrefix(publicPath) === null) {
					return false;
				}
			} else if (
				this._anyWasmChunkFetches(runtime) &&
				!this._wasmFetchAnchorIsKnown(runtime)
			) {
				return this._analyzableBailout(
					module,
					"output.publicPath needs a base, and no one path back to the document fits every chunk `fetch` reads it from",
					false
				);
			}
		}
		return true;
	}

	/**
	 * Reports an analyzable-ESM bailout from outside this class.
	 * @param {Module | undefined} module the module the reference is emitted into
	 * @param {string} reason why no literal could be baked
	 * @returns {void}
	 */
	analyzableBailout(module, reason) {
		this._analyzableBailout(module, reason, null);
	}

	/**
	 * Records why a reference kept the runtime form, on the module that wrote it -
	 * the channel `ModuleConcatenationPlugin` already reports through, so it reaches
	 * `stats.optimizationBailout`. Silent unless the build asked for ESM output, where
	 * alone the answer is actionable; deduplicated because a module may write many.
	 * Answers with `answer` so a caller states the refusal and its reason at once -
	 * `false` where it answers a question, `null` where it was building a specifier.
	 * @template {false | null} T
	 * @param {Module | undefined} module the module the reference is emitted into
	 * @param {string} reason why no literal could be baked
	 * @param {T} answer what the caller hands back
	 * @returns {T} that answer
	 */
	_analyzableBailout(module, reason, answer) {
		if (module !== undefined && this.compilation.options.output.module) {
			// Recorded on the module whose code is being generated, which is the one a
			// cached result is restored for - an inner module of a concatenation is not.
			const target = this._analyzableGeneratingModule || module;
			const text = `${ANALYZABLE_BAILOUT_PREFIX}${reason}`;
			const bailouts =
				this.compilation.moduleGraph.getOptimizationBailout(target);
			if (!bailouts.includes(text)) bailouts.push(text);
			// Each generation records its own: another runtime's result may be all the
			// cache restores later, so what the graph holds must not hide a reason.
			if (this._analyzableGeneratingModule !== undefined) {
				// The sink exists only once a reason is recorded, so a module that
				// bakes every reference - nearly all of them - allocates nothing here.
				const sink =
					this._analyzableBailoutSink || (this._analyzableBailoutSink = []);
				if (!sink.includes(reason)) sink.push(reason);
			}
		}
		return answer;
	}

	/**
	 * Names the module whose code generation starts, so the reasons its references
	 * record are handed back by `finishAnalyzableBailouts` and attributed to it.
	 * @param {Module} module the module being generated
	 * @returns {void}
	 */
	beginAnalyzableBailouts(module) {
		this._analyzableGeneratingModule = module;
	}

	/**
	 * Starts collecting the stand-ins a code generation writes, for
	 * `finishAnalyzableDemand` to hand back with what `earlier` already holds.
	 * @param {AnalyzableDemand=} earlier what an earlier part of the same generation wrote
	 * @returns {void}
	 */
	beginAnalyzableDemand(earlier) {
		this._analyzableDemandSink =
			earlier === undefined
				? null
				: {
						carriesFullHash: earlier.carriesFullHash,
						names: new Set(earlier.names)
					};
	}

	/**
	 * Ends the collection `beginAnalyzableBailouts` started, so the reasons can be
	 * stored beside the result and reapplied when the cache restores it.
	 * @returns {string[] | undefined} the reasons recorded since, or undefined for none
	 */
	finishAnalyzableBailouts() {
		const sink = this._analyzableBailoutSink;
		this._analyzableGeneratingModule = undefined;
		this._analyzableBailoutSink = undefined;
		this._analyzableDemandSink = undefined;
		return sink;
	}

	/**
	 * Hands back the stand-ins written since `beginAnalyzableDemand`, to be stored
	 * beside the result; call it before `finishAnalyzableBailouts`, which drops them.
	 * @returns {AnalyzableDemand | undefined} what they ask of the hashing, or undefined for none
	 */
	finishAnalyzableDemand() {
		const sink = this._analyzableDemandSink;
		this._analyzableDemandSink = undefined;
		if (!sink) return undefined;
		return { carriesFullHash: sink.carriesFullHash, names: [...sink.names] };
	}

	/**
	 * Asks a question the runtime module that writes the answer asks again when it is
	 * generated, so the stand-ins it reserves here count only once they are written.
	 * Its answer may only decide what to write, never be written itself.
	 * @template T
	 * @param {() => T} question the question
	 * @returns {T} its answer
	 */
	probeAnalyzable(question) {
		this._analyzableProbeDepth++;
		try {
			return question();
		} finally {
			this._analyzableProbeDepth--;
		}
	}

	/**
	 * Notes that a cached code generation result was stored with stand-ins, so the fill
	 * pass reads the assets it lands in although nothing generated it again.
	 * @returns {void}
	 */
	restoreAnalyzableDemand() {
		this._hasAnalyzableDemand = true;
	}

	/**
	 * Records the stand-ins a generated source carries. A generator that answered with a
	 * promise wrote them while no collection was open, so they are read back from its code.
	 * @param {Source} source the source a generator produced
	 * @returns {void}
	 */
	recordAnalyzableDemandOf(source) {
		// Nothing wrote a stand-in yet, so this source carries none.
		if (!this._hasAnalyzableDemand) return;
		const raw = source.source();
		// Only the ASCII stand-ins are searched for, so decoding changes no emitted byte.
		const content = typeof raw === "string" ? raw : raw.toString("utf8");
		if (this._hasReservedFullHash(content)) {
			this._recordAnalyzableDemand(undefined, true);
		}
		if (!content.includes(ANALYZABLE_TOKEN_PREFIX)) return;
		ANALYZABLE_TOKEN_REGEXP.lastIndex = 0;
		/** @type {RegExpExecArray | null} */
		let match;
		while ((match = ANALYZABLE_TOKEN_REGEXP.exec(content)) !== null) {
			const parts = RuntimeTemplate._readAnalyzableSpecifier(match[1]);
			if (parts !== null) this._recordAnalyzableDemand(parts, false);
		}
	}

	/**
	 * Records a stand-in as it is written. Every one passes through here, either as
	 * reserved parts or as text carrying a compilation-hash stand-in, so a new kind of
	 * stand-in has to be recorded here too, or the fill pass never reads it.
	 * @param {SpecifierPart[] | undefined} parts the parts a reserved specifier carries
	 * @param {boolean} carriesFullHash whether it is spelled out of the compilation hash
	 * @returns {void}
	 */
	_recordAnalyzableDemand(parts, carriesFullHash) {
		if (this._analyzableProbeDepth > 0) return;
		this._hasAnalyzableDemand = true;
		if (this._analyzableDemandSink === undefined) return;
		const sink =
			this._analyzableDemandSink ||
			(this._analyzableDemandSink = {
				carriesFullHash: false,
				names: new Set()
			});
		if (carriesFullHash) sink.carriesFullHash = true;
		if (parts === undefined) return;
		for (const [kind, value] of parts) {
			if (
				FULL_HASH_PART_KINDS.has(kind) ||
				(kind === "literal" && this._hasReservedFullHash(String(value)))
			) {
				sink.carriesFullHash = true;
			} else if (CHUNK_SPECIFIER_PART_KINDS.has(kind)) {
				sink.names.add(String(value));
			}
		}
	}

	/**
	 * Whether a hot update has to carry this runtime module again for the names it
	 * writes to be the ones this build gave them. A stand-in still in its code is
	 * filled in from the asset after hashing, so the name it ends up spelling moves
	 * without the code a rebuild compares moving with it.
	 * @param {Module} module a runtime module a chunk's hot update may carry
	 * @param {RuntimeSpec} runtime the runtime its code was generated for
	 * @returns {boolean} true when the update has to carry it again
	 */
	analyzableNamesNeedHotUpdate(module, runtime) {
		const results = this.compilation.codeGenerationResults;
		if (results === undefined || !results.has(module, runtime)) return false;
		const source = results.getSource(
			module,
			runtime,
			WEBPACK_MODULE_TYPE_RUNTIME
		);
		if (source === undefined) return false;
		const code = source.source();
		return (
			typeof code === "string" &&
			(code.includes(ANALYZABLE_TOKEN_PREFIX) ||
				this._hasReservedFullHash(code))
		);
	}

	/**
	 * Quotes text written as it is, recording the compilation-hash stand-in it may carry.
	 * @param {string} text the text
	 * @returns {string} it quoted
	 */
	_quoteRecorded(text) {
		if (this._hasReservedFullHash(text)) {
			this._recordAnalyzableDemand(undefined, true);
		}
		return toJsStringLiteral(text);
	}

	/**
	 * Reapplies the bailouts a cached code generation result was stored with, so a
	 * restored module reports the same reasons a generated one does.
	 * @param {Module} module the module the result was restored for
	 * @param {string[]} reasons the reasons stored beside it
	 * @returns {void}
	 */
	restoreAnalyzableBailouts(module, reasons) {
		const bailouts =
			this.compilation.moduleGraph.getOptimizationBailout(module);
		for (const reason of reasons) {
			const text = `${ANALYZABLE_BAILOUT_PREFIX}${reason}`;
			if (!bailouts.includes(text)) bailouts.push(text);
		}
	}

	/**
	 * The reasons a module's references keep the runtime form, as recorded while its
	 * code was generated.
	 * @param {Module} module the module, a runtime module included
	 * @returns {string[]} the reasons, none where every reference bakes
	 */
	analyzableBailoutsOf(module) {
		/** @type {string[]} */
		const reasons = [];
		for (const text of this.compilation.moduleGraph.getOptimizationBailout(
			module
		)) {
			if (
				typeof text === "string" &&
				text.startsWith(ANALYZABLE_BAILOUT_PREFIX)
			) {
				reasons.push(text.slice(ANALYZABLE_BAILOUT_PREFIX.length));
			}
		}
		return reasons;
	}

	/**
	 * Whether a name that code generation cannot settle may be reserved as a stand-in
	 * and filled in once the hashes exist without a repair behind it. Substituting
	 * rewrites a chunk after its own content hash was taken, so either no emitted
	 * javascript may be named by its content - with a name like `[name].js` there is
	 * nothing to go stale - or `RealContentHashPlugin` has to bring the two back in
	 * line, which is what a name this says no to gets: see `_needsRepair`.
	 * @param {Iterable<Chunk>} chunks the chunks the stand-in is written into
	 * @returns {boolean} true when no name moves with the bytes the fill leaves
	 */
	_canDeferAnalyzableName(chunks) {
		let found = false;
		for (const chunk of chunks) {
			found = true;
			if (!this._chunkNameIndependentOfContent(chunk)) return false;
		}
		// None at all names nothing to reason about - the asset is unknown, not safe.
		return found;
	}

	/**
	 * Whether a stand-in written into `chunks` needs the repair pass behind it: their
	 * hashed names would otherwise go stale once the fill moves their bytes. The pass
	 * is `RealContentHashPlugin`, run on demand where `optimization.realContentHash`
	 * did not ask for it, and repairing `[chunkhash]` names too while it is at it.
	 * @param {Iterable<Chunk>} chunks the chunks the stand-in is written into
	 * @returns {boolean} true when the fill has to mark the name for repair
	 */
	_needsRepair(chunks) {
		return !this._canDeferAnalyzableName(chunks);
	}

	/**
	 * These parts as a quoted specifier: the text itself where they spell one already,
	 * and a stand-in for the deferred pass where they do not.
	 * @param {SpecifierPart[]} parts the whole specifier
	 * @param {Iterable<Chunk>} chunks the chunks it is written into
	 * @returns {string} it already quoted
	 */
	_specifierOf(parts, chunks) {
		const text = literalText(parts);
		if (text !== null) return this._quoteRecorded(text);
		// One built out of the compilation hash moves its chunk into the round after
		// that hash, where the name is taken from the filled bytes anyway.
		const repair = !this._partsBakeFullHash(parts) && this._needsRepair(chunks);
		return toJsStringLiteral(
			this._reserveAnalyzableSpecifier(this._markedForRepair(repair, parts))
		);
	}

	/**
	 * The parts a stand-in is reserved with, marked where the name it lands in has to
	 * be repaired after the fill.
	 * @param {boolean} repair what `_needsRepair` answered
	 * @param {SpecifierPart[]} parts what the stand-in resolves to
	 * @returns {SpecifierPart[]} the parts, marked where the repair is needed
	 */
	_markedForRepair(repair, parts) {
		return repair ? [["repair", ""], ...parts] : parts;
	}

	/**
	 * Whether the fill will build these parts out of the compilation hash - the same
	 * question `_markChunksBakingFullHash` asks of what was generated, so a stand-in this
	 * says yes to is one that moves its chunk into the round after that hash.
	 * @param {SpecifierPart[]} parts what the stand-in resolves to
	 * @returns {boolean} true when that hash reaches the text
	 */
	_partsBakeFullHash(parts) {
		for (const [kind, value] of parts) {
			if (FULL_HASH_PART_KINDS.has(kind)) return true;
			if (kind === "literal" && this._hasReservedFullHash(String(value))) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Whether the name this chunk is emitted under is settled before its own content
	 * is, which is what leaves it right after a later rewrite. A filename function is
	 * asked rather than assumed to read a hash - the same two probes the chunk
	 * specifier is resolved with. Memoized per chunk: answering calls that function
	 * twice, and a reference asks once for every chunk it is written into.
	 * @param {Chunk} chunk a chunk the stand-in is written into
	 * @returns {boolean} true when the name does not move with the content
	 */
	_chunkNameIndependentOfContent(chunk) {
		const cached = this._chunkNamedWithoutContent.get(chunk);
		if (cached !== undefined) return cached;
		const template = this._resolveChunkFilenameTemplate(
			JavascriptModulesPlugin.getChunkFilenameTemplate(
				chunk,
				this.compilation.options.output
			),
			chunk,
			JAVASCRIPT_TYPE
		);
		let independent = false;
		if (typeof template === "string") {
			const kinds = getTemplatedPathPlugin().getPresentKinds(template);
			// `[chunkhash]` is taken from this chunk's own modules and nothing repairs it
			// afterwards, so such a name stays put while the reference it holds moves.
			independent =
				!kinds.has("chunkhash") &&
				(!kinds.has("contenthash") ||
					Boolean(this.compilation.options.optimization.realContentHash));
		}
		this._chunkNamedWithoutContent.set(chunk, independent);
		return independent;
	}

	/**
	 * Builds the analyzable `new URL(specifier, import.meta.url)` expression the ESM
	 * wasm/asset loader backends use to reference an emitted binary relative to the
	 * current module (via `output.importMetaName`) instead of the runtime public-path
	 * global - the form other bundlers and webpack itself can statically follow.
	 * @param {string} specifier already-rendered URL argument (a literal or expression)
	 * @returns {string} the `new URL(...)` expression
	 */
	importMetaUrl(specifier) {
		return `new URL(${specifier}, ${this.compilation.options.output.importMetaName}.url)`;
	}

	/**
	 * Whether a baked asset url resolves against the entry `baseUri` at all. A public
	 * path that reaches the same place from any base never reads `.b` - and `auto`
	 * resolves to an absolute url too - while output with no baked form has nothing to
	 * resolve. Where this is false, what `baseUri` is set to cannot reach the generated
	 * code, so it must not reach the module hash either: `URLDependency.updateHash`
	 * asks this before contributing one.
	 * @returns {boolean} true when the base can change what is generated
	 */
	analyzableUrlReadsBaseUri() {
		if (!this.isModule()) return false;
		const { publicPath } = this.compilation.options.output;
		if (publicPath === "auto") return false;
		return !this._publicPathNeedsNoBase();
	}

	/**
	 * Records that a `baseUri` names nothing a url can be resolved against, for the url
	 * that had to be resolved against it.
	 * @param {Module} module the module the reference is emitted into
	 * @param {string} base the base an entry set
	 * @returns {null} always `null`, to keep the runtime form
	 */
	_unresolvableBaseBailout(module, base) {
		return this._analyzableBailout(
			module,
			`an entry sets a baseUri of ${JSON.stringify(
				base
			)}, whose scheme names no base anything can be resolved against`,
			null
		);
	}

	/**
	 * Whether the runtime form would name the same url as a baked one. It writes the
	 * public path as it was configured, and reads the chunk name from a helper that has
	 * no runtime of its own, so a template resolved on either side is lost: the one
	 * difference it survives is the leading `./` a url resolves away.
	 * @param {string} overridePublicPath a `publicPath` set on the worker itself
	 * @param {string | null} spelled what the resolved prefix spells, `null` where the deferred pass still fills it in
	 * @param {Chunk} chunk the chunk the url names
	 * @returns {boolean} true when both forms name the same file
	 */
	_workerFallbackNamesSameUrl(overridePublicPath, spelled, chunk) {
		if (
			spelled !== overridePublicPath &&
			`./${spelled}` !== overridePublicPath
		) {
			return false;
		}
		const template =
			chunk.filenameTemplate || this.outputOptions.workerChunkFilename;
		return typeof template !== "string" || !template.includes("[runtime]");
	}

	/**
	 * What goes in front of a worker chunk's name, for a `publicPath` set on the worker
	 * itself: the runtime reads that path against `.b`, so an entry `baseUri` has to be
	 * resolved here exactly as the runtime would have read it.
	 * @param {string} overridePublicPath a `publicPath` set on the worker itself
	 * @param {SpecifierPart[]} resolved what that path resolved to
	 * @param {Module} module the module the reference is emitted into
	 * @param {RuntimeSpec} runtime the runtime the code is generated for
	 * @param {Chunk} chunk the chunk the url names
	 * @returns {SpecifierPart[] | null} the prefix, or `null` to keep the runtime form
	 */
	_workerPrefixAgainstBase(
		overridePublicPath,
		resolved,
		module,
		runtime,
		chunk
	) {
		// One that reaches the same place from any base never reads `.b`, so what the
		// entries set cannot move it.
		if (!this.analyzableWorkerUrlReadsBaseUri(overridePublicPath)) {
			return resolved;
		}
		const base = this.entryBaseUri(runtime);
		// An empty base names none of its own, as `renderBaseUri` reads it, so the path
		// is read against this module's own url - which is what a literal resolves against.
		if (base === undefined || base === "") return resolved;
		const spelled = literalText(resolved);
		/**
		 * What a base this cannot resolve falls back to: the runtime form where it names
		 * the same file, and otherwise a baked url that ignores the base, which names it.
		 * @param {string} reason why no url resolved here reaches the file
		 * @returns {SpecifierPart[] | null} the prefix, or `null` to keep the runtime form
		 */
		const fallback = (reason) =>
			this._workerFallbackNamesSameUrl(overridePublicPath, spelled, chunk)
				? this._analyzableBailout(module, reason, null)
				: resolved;
		if (base === null) {
			return fallback(
				"the entries this worker url is generated for set different baseUri values, so no one url resolves for all of them"
			);
		}
		// A relative base is read against the chunk that carries the runtime, which is
		// not the one this literal is read against, and whose own place in the output
		// this cannot know: only the runtime resolves it.
		if (isChunkRelativeBaseUri(base)) {
			return fallback(
				`an entry sets a baseUri of ${JSON.stringify(
					base
				)}, which is read against the chunk carrying the runtime rather than this one`
			);
		}
		if (base.startsWith("//")) {
			// Only a url says whether writing the path behind this base reaches where the
			// runtime reads it: the `./` dropped here is dropped by the parser too.
			if (spelled === null || !resolvesByConcatenation(base, spelled)) {
				return fallback(
					`an entry sets a baseUri of ${JSON.stringify(
						base
					)}, which a worker publicPath of ${JSON.stringify(
						overridePublicPath
					)} written behind it does not resolve against`
				);
			}
			// A protocol-relative base names a host but no scheme, which it takes from
			// the url this literal is read against, as the runtime's base would.
			return [["literal", base], ...rootedParts(resolved)];
		}
		if (!isAbsoluteBaseUri(base)) {
			return this._workerFallbackNamesSameUrl(
				overridePublicPath,
				spelled,
				chunk
			)
				? this._unresolvableBaseBailout(module, base)
				: resolved;
		}
		// Resolved by the deferred pass, which reads the whole name against this base,
		// as `getAnalyzableAssetUrl` has it do. A path keeps the `./` it opens with, or
		// a first segment holding `:` would read as a scheme and drop the base.
		return [["base", base], ...resolved];
	}

	/**
	 * Whether a baked worker url resolves against the entry `baseUri` at all. A worker's
	 * own public path that reaches the same place from any base never reads `.b`, and an
	 * empty one reads as none set. Where this is false, what `baseUri` is set to cannot
	 * reach the generated code, so it must not reach the module hash either:
	 * `WorkerDependency.updateHash` asks this before contributing one.
	 * @param {string | undefined} overridePublicPath a `publicPath` set on the worker itself
	 * @returns {boolean} true when the base can change what is generated
	 */
	analyzableWorkerUrlReadsBaseUri(overridePublicPath) {
		return (
			this.isModule() &&
			Boolean(overridePublicPath) &&
			!isBaseIndependent(/** @type {string} */ (overridePublicPath))
		);
	}

	/**
	 * Whether `output.publicPath` reaches the same place from any base, so a literal may
	 * carry it without walking back to the output root first. One whose shape nothing
	 * answers needs a base as far as anything here can tell. Never asked of `auto`,
	 * which is no path of its own.
	 * @returns {boolean} true when no base is needed
	 */
	_publicPathNeedsNoBase() {
		const shape = this._publicPathShape();
		return shape !== undefined && isBaseIndependent(shape);
	}

	/**
	 * Static literal specifier (already quoted) for the `new URL(<here>, import.meta.url)`
	 * an asset reference bakes to, or `null` to keep the runtime form. Unlike a wasm
	 * binary, the runtime resolves an asset url against `__webpack_require__.b` - the
	 * output root, or an entry `baseUri` where one is set - so that base is settled here
	 * before the rest of the name is.
	 * @param {Module} module the module the reference is emitted into
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {string} filename the asset's name, relative to the output root
	 * @param {RuntimeSpec} runtime the runtime the code is generated for
	 * @returns {string | null} a quoted literal, or `null` to fall back
	 */
	getAnalyzableAssetUrl(module, chunkGraph, filename, runtime) {
		const { publicPath } = this.compilation.options.output;
		const folded = this.settledPublicPath("url", chunkGraph, module, runtime);
		// A settled override carries a scheme, so it is the whole url: neither a base
		// nor the path back to the output root goes in front of it.
		if (folded !== undefined) {
			return this._specifierOf(
				[
					["literal", folded],
					["literal", filename]
				],
				this._moduleChunks(module, chunkGraph)
			);
		}
		const base = this.analyzableUrlReadsBaseUri()
			? this.entryBaseUri(runtime)
			: undefined;
		// No base of its own: the name is spelled against the output root, as a chunk is.
		if (base === undefined) {
			return this._getAnalyzableFileSpecifier(
				module,
				chunkGraph,
				[["literal", filename]],
				true
			);
		}
		if (base === null) {
			return this._analyzableBailout(
				module,
				"the entries this module is generated for set different baseUri values, so no one url resolves for all of them",
				null
			);
		}
		// A relative one is no base of its own: the runtime reads it against the
		// chunk, so the literal spells it there rather than resolving against it.
		if (isChunkRelativeBaseUri(base)) {
			return this._getAnalyzableFileSpecifier(
				module,
				chunkGraph,
				[["literal", filename]],
				true,
				base
			);
		}
		const chunks = this._moduleChunks(module, chunkGraph);
		const parts = this._resolvePublicPathPrefix(publicPath);
		if (parts === null) return null;
		// A protocol-relative base names a host but no scheme, and the runtime reads
		// it against the very url this literal resolves against, so it may stay that
		// way. Nothing walks back to the output root: the base replaces it.
		if (base.startsWith("//")) {
			return this._specifierOf(
				[["literal", base], ...rootedParts(parts), ["literal", filename]],
				chunks
			);
		}
		if (!isAbsoluteBaseUri(base)) {
			return this._unresolvableBaseBailout(module, base);
		}
		// Resolved here rather than against the output root, and only an absolute base
		// settles it - a relative one has no base of its own to be read against.
		const spelled = literalText(parts);
		// A hash the deferred pass still has to fill in cannot be resolved against the
		// base here: the fill would land inside an already-resolved url, where a hash
		// opening with a letter reads as a scheme and drops the base entirely.
		const text =
			spelled !== null && !this._hasReservedFullHash(spelled) ? spelled : null;
		/** @type {URL} */
		let resolved;
		try {
			// Empty where only the deferred pass can spell the rest, which still settles
			// whether the base itself is one anything may be resolved against.
			resolved = new URL(text === null ? "" : text + filename, base);
		} catch (_error) {
			return this._analyzableBailout(
				module,
				`an entry sets a baseUri of ${JSON.stringify(
					base
				)}, which is not absolute, so no url can be resolved against it here`,
				null
			);
		}
		if (text !== null) return this._quoteRecorded(resolved.href);
		return toJsStringLiteral(
			this._reserveAnalyzableSpecifier(
				this._markedForRepair(this._needsRepair(chunks), [
					["base", base],
					...parts,
					["literal", filename]
				])
			)
		);
	}

	/**
	 * The `baseUri` the entries this code runs under agree on, which replaces the output
	 * root an asset url resolves against. Asked per runtime, because that is what the
	 * module is generated for: two entries with different bases each get their own
	 * source. `undefined` when none of them sets one, `null` when they disagree - an
	 * entry that omits it disagrees with one that sets it.
	 * @param {RuntimeSpec} runtime the runtime the code is generated for
	 * @returns {string | null | undefined} the base those entries agree on
	 */
	entryBaseUri(runtime) {
		const key = getRuntimeKey(runtime);
		if (this._entryBaseUriByRuntime.has(key)) {
			return this._entryBaseUriByRuntime.get(key);
		}
		/** @type {string | null | undefined} */
		let base;
		let found = false;
		for (const chunk of this.compilation.chunks) {
			// A literal must agree with the one value `BaseUriRuntimeModule` writes, and
			// that reads the entry options off the chunk it is emitted into, so only a
			// chunk carrying a runtime has a say.
			if (!chunk.hasRuntime()) continue;
			const entryOptions = chunk.getEntryOptions();
			// An entry this code cannot run under has no say in the base it resolves to.
			if (
				!entryOptions ||
				intersectRuntime(chunk.runtime, runtime) === undefined
			) {
				continue;
			}
			if (found && base !== entryOptions.baseUri) {
				base = null;
				break;
			}
			base = entryOptions.baseUri;
			found = true;
		}
		this._entryBaseUriByRuntime.set(key, base);
		return base;
	}

	/**
	 * Whether a `type: "classic"` worker runs code generated for this runtime. Its chunk
	 * is a script, where `import.meta` does not parse, so no analyzable form may reach it.
	 * @param {RuntimeSpec=} runtime the runtime the code is generated for
	 * @returns {boolean} true when a classic worker's runtime is among them
	 */
	isClassicWorkerRuntime(runtime) {
		// no runtime stands for every runtime, which no one classic worker is
		if (runtime === undefined) return false;
		const key = getRuntimeKey(runtime);
		const cached = this._classicWorkerByRuntime.get(key);
		if (cached !== undefined) return cached;
		let classic = false;
		for (const entrypoint of this.compilation.asyncEntrypoints) {
			if (
				entrypoint.options.classicWorker &&
				intersectRuntime(entrypoint.getEntrypointChunk().runtime, runtime) !==
					undefined
			) {
				classic = true;
				break;
			}
		}
		this._classicWorkerByRuntime.set(key, classic);
		return classic;
	}

	/**
	 * Keeps the runtime form in code a classic worker runs, recording why on the module.
	 * Asked beside `supportsAnalyzable`, whose other answers don't vary by runtime.
	 * @param {Module | undefined} module the module the reference is emitted into
	 * @param {RuntimeSpec=} runtime the runtime the code is generated for
	 * @returns {boolean} true when the analyzable form must not be emitted
	 */
	classicWorkerBailout(module, runtime) {
		if (!this.isModule() || !this.isClassicWorkerRuntime(runtime)) return false;
		this._analyzableBailout(
			module,
			'a worker with `type: "classic"` runs this code, and import.meta does not parse in a script',
			false
		);
		return true;
	}

	/**
	 * The one value `__webpack_public_path__` is reassigned to in every runtime the
	 * reference belongs to, which a baked specifier of `form` can spell in its place.
	 * Code generation bakes it, so whatever hashes a generated result reads it too.
	 * @param {AnalyzableForm} form which specifier the value would be spelled into
	 * @param {ChunkGraph=} chunkGraph the chunk graph, to place `module` in its runtimes
	 * @param {Module=} module the module the reference is emitted into
	 * @param {RuntimeSpec=} runtime the runtime it is emitted for, where no module names it
	 * @returns {string | undefined} the value, or nothing when none is settled
	 */
	settledPublicPath(form, chunkGraph, module, runtime) {
		const value = APIPlugin.runtimePublicPathOverrideValue(
			this.compilation,
			chunkGraph,
			module === undefined
				? undefined
				: getConcatenatedModule().getChunkGraphModule(this.compilation, module),
			runtime
		);
		if (value === undefined || form === "import") return value;
		// A url is read against the bundle's own address and `.p` against the document,
		// so only a value carrying a scheme names the same file either way.
		return URL_SCHEME_REGEXP.test(value) ? value : undefined;
	}

	/**
	 * A settled `__webpack_public_path__` as what goes in front of a filename. The
	 * program assigns a string, never a template, so it is spelled as it stands.
	 * @param {AnalyzableForm} form which specifier the value would be spelled into
	 * @param {ChunkGraph=} chunkGraph the chunk graph, to place `module` in its runtimes
	 * @param {Module=} module the module the reference is emitted into
	 * @param {RuntimeSpec=} runtime the runtime it is emitted for, where no module names it
	 * @returns {SpecifierPart[] | undefined} the parts, or nothing when none is settled
	 */
	_foldedPublicPathPrefix(form, chunkGraph, module, runtime) {
		const value = this.settledPublicPath(form, chunkGraph, module, runtime);
		return value === undefined ? undefined : [["literal", value]];
	}

	/**
	 * `output.publicPath` as the constant it will be, for code that would otherwise read
	 * `__webpack_require__.p` for a value that never changes. `undefined` when only the
	 * hash could say, or when a runtime reassigns `__webpack_public_path__` to no one
	 * value - then the global is the only thing that knows.
	 * @param {ChunkGraph=} chunkGraph the chunk graph, to place `module` in its runtimes
	 * @param {Module=} module the module the value is read in, where one reads it
	 * @param {RuntimeSpec=} runtime the runtime it is read in, where no module names it
	 * @returns {string | undefined} the settled public path
	 */
	constantPublicPath(chunkGraph, module, runtime) {
		const { publicPath } = this.compilation.options.output;
		// A reassignment the module's own runtimes settled on outranks the configured
		// value, which nothing reads once that assignment has run.
		const folded = this.settledPublicPath("url", chunkGraph, module, runtime);
		if (folded !== undefined) return folded;
		if (
			publicPath === "auto" ||
			APIPlugin.usesRuntimePublicPathOverride(this.compilation)
		) {
			return undefined;
		}
		if (typeof publicPath === "function") {
			const resolved = this._resolveHashIndependent(
				publicPath,
				this._publicPathShape()
			);
			return resolved === null ? undefined : resolved;
		}
		return publicPath.includes("[") ? undefined : publicPath;
	}

	/**
	 * Runtime keys grouped by the binaries they share, with what the entries of each
	 * group asked for. Code generation runs once for runtimes a module hashes alike in,
	 * and nothing in a binary's hash knows which loader will read it - so a binary two
	 * runtimes reach carries one shape into both, and a third runtime sharing another
	 * binary with either is pulled in after them. Only an entry names a loader; every
	 * other chunk of the runtime is served by the one its entry asked for. Asked of the
	 * same modules the loaders are created for, and only once per compilation.
	 * @returns {WasmGroups} the grouping, and which groups fetch
	 */
	_wasmGroups() {
		if (this._wasmGroupsValue === undefined) {
			const { chunkGraph, chunks, modules } = this.compilation;
			/** @type {Map<string, string>} */
			const parent = new Map();
			/**
			 * @param {string} key runtime key
			 * @returns {string} the key naming its group
			 */
			const find = (key) => {
				let root = key;
				let seen = parent.get(root);
				while (seen !== undefined && seen !== root) {
					root = seen;
					seen = parent.get(root);
				}
				// Path compression keeps a long share chain from costing more than once.
				let walk = key;
				let next = parent.get(walk);
				while (next !== undefined && next !== root) {
					parent.set(walk, root);
					walk = next;
					next = parent.get(walk);
				}
				return root;
			};
			/** @type {string[]} */
			const keys = [];
			for (const module of modules) {
				if (module.type !== WEBASSEMBLY_MODULE_TYPE_ASYNC) continue;
				keys.length = 0;
				for (const runtime of chunkGraph.getModuleRuntimes(module)) {
					forEachRuntime(runtime, (key) => {
						keys.push(/** @type {string} */ (key));
					});
				}
				for (const key of keys) if (!parent.has(key)) parent.set(key, key);
				// Every runtime this binary reaches answers with the first one.
				for (let i = 1; i < keys.length; i++) {
					parent.set(find(keys[i]), find(keys[0]));
				}
			}
			// Flattened once, so a lookup is a single `get` rather than a chain walk.
			for (const key of parent.keys()) parent.set(key, find(key));
			/**
			 * @param {string} key a runtime key
			 * @returns {string} the group it answers with, or itself when it shares nothing
			 */
			const groupOf = (key) => {
				const group = parent.get(key);
				// An entry named "" makes "" a runtime key, so test absence, not a falsy value.
				return group === undefined ? key : group;
			};
			/** @type {Set<string>} */
			const fetching = new Set();
			/** @type {Map<string, boolean>} */
			const onlyFetching = new Map();
			for (const chunk of chunks) {
				if (!chunk.getEntryOptions()) continue;
				const fetches = this._chunkWasmLoading(chunk) === "fetch";
				forEachRuntime(chunk.runtime, (key) => {
					const group = groupOf(/** @type {string} */ (key));
					if (fetches) fetching.add(group);
					onlyFetching.set(group, onlyFetching.get(group) !== false && fetches);
				});
			}
			this._wasmGroupsValue = { groupOf, fetching, onlyFetching };
		}
		return this._wasmGroupsValue;
	}

	/**
	 * @param {RuntimeSpec} runtime the runtime being asked about
	 * @returns {string[]} the wasm runtime groups it reaches
	 */
	_wasmGroupsOf(runtime) {
		const { groupOf } = this._wasmGroups();
		/** @type {string[]} */
		const reached = [];
		forEachRuntime(runtime, (key) => {
			reached.push(groupOf(/** @type {string} */ (key)));
		});
		return reached;
	}

	/**
	 * Whether a chunk loads WebAssembly through `fetch`, which is the only loader the
	 * public path reaches: `readFile` resolves the binary's name against the chunk it is
	 * read from, exactly as a baked literal does, so a public path is irrelevant to it.
	 * Answered per group rather than per chunk on purpose - a module's generated source
	 * and the runtime module of every chunk holding it have to agree on the shape, and
	 * they ask from opposite ends; one loader serves a whole group, so that is the finest
	 * scope on which they can. Without a runtime the answer covers the compilation.
	 * @param {RuntimeSpec=} runtime the runtime being asked about
	 * @returns {boolean} true when a chunk of that runtime fetches its binaries
	 */
	_anyWasmChunkFetches(runtime) {
		const { fetching } = this._wasmGroups();
		if (fetching.size === 0) return false;
		// Without a runtime to place it in there is nothing to narrow by, so any chunk
		// answers for all of them.
		if (runtime === undefined) return true;
		return this._wasmGroupsOf(runtime).some((group) => fetching.has(group));
	}

	/**
	 * Whether a public path needing a base can be spelled from the chunk every binary of
	 * a runtime sits in - `fetch` reads it against the document, so a literal climbs back
	 * there first. Per group, as `_anyWasmChunkFetches` is, since the two ends must agree.
	 * @param {RuntimeSpec=} runtime the runtime being asked about
	 * @returns {boolean} true when every binary of that group can be spelled
	 */
	_wasmFetchAnchorIsKnown(runtime) {
		if (this._wasmAnchorKnownByGroup === undefined) {
			const { chunkGraph, modules } = this.compilation;
			const { groupOf, onlyFetching } = this._wasmGroups();
			/** @type {Map<string, boolean>} */
			const known = new Map();
			for (const module of modules) {
				if (module.type !== WEBASSEMBLY_MODULE_TYPE_ASYNC) continue;
				// Probed through the very builder the generator runs, so the gate is
				// exact: a prefix it can spell - the per-asset deferrals included - is
				// one the group may bake. The probe name stands in for the binary's.
				const spellable =
					this._getAnalyzableFileSpecifier(
						module,
						chunkGraph,
						[["literal", "x"]],
						true
					) !== null;
				for (const moduleRuntime of chunkGraph.getModuleRuntimes(module)) {
					forEachRuntime(moduleRuntime, (key) => {
						const group = groupOf(/** @type {string} */ (key));
						known.set(group, known.get(group) !== false && spellable);
					});
				}
			}
			// A group one entry reads with `readFile` cannot take a prefix meant for the
			// document, and only an entry names its loader.
			for (const [group, only] of onlyFetching) {
				if (!only) known.set(group, false);
			}
			this._wasmAnchorKnownByGroup = known;
		}
		const known = this._wasmAnchorKnownByGroup;
		// No runtime to place it in leaves every group answering, so one that cannot be
		// spelled speaks for all of them.
		if (runtime === undefined) {
			for (const value of known.values()) if (!value) return false;
			return known.size > 0;
		}
		return this._wasmGroupsOf(runtime).every(
			(group) => known.get(group) === true
		);
	}

	supportTemplateLiteral() {
		return this.compilation.options.output.environment.templateLiteral;
	}

	supportNodePrefixForCoreModules() {
		return this.compilation.options.output.environment.nodePrefixForCoreModules;
	}

	/**
	 * The keyword the runtime declares its variables with: always `var`, which
	 * ES5 targets show the runtime is correct with, and which lets a minifier
	 * hoist them and drop the function each runtime module is wrapped in.
	 * @returns {"var"} the keyword
	 */
	renderRuntimeDeclaration() {
		return "var";
	}

	/**
	 * Renders node prefix for core module.
	 * @param {string} mod a module
	 * @returns {string} a module with `node:` prefix when supported, otherwise an original name
	 */
	renderNodePrefixForCoreModule(mod) {
		return this.compilation.options.output.environment.nodePrefixForCoreModules
			? `"node:${mod}"`
			: `"${mod}"`;
	}

	/**
	 * Renders return const when it is supported, otherwise let when supported, otherwise var.
	 * @returns {"const" | "let" | "var"} return `const` when it is supported, otherwise `let` when supported, otherwise `var`
	 */
	renderConst() {
		return this.supportsConst() ? "const" : this.supportsLet() ? "let" : "var";
	}

	/**
	 * Renders return let when it is supported, otherwise var.
	 * @returns {"let" | "var"} return `let` when it is supported, otherwise `var`
	 */
	renderLet() {
		return this.supportsLet() ? "let" : "var";
	}

	/**
	 * Returning function.
	 * @param {string} returnValue return value
	 * @param {string} args arguments
	 * @returns {string} returning function
	 */
	returningFunction(returnValue, args = "") {
		return this.supportsArrowFunction()
			? `(${args}) => (${returnValue})`
			: `function(${args}) { return ${returnValue}; }`;
	}

	/**
	 * Returns basic function.
	 * @param {string} args arguments
	 * @param {string | string[]} body body
	 * @returns {string} basic function
	 */
	basicFunction(args, body) {
		return this.supportsArrowFunction()
			? `(${args}) => {\n${Template.indent(body)}\n}`
			: `function(${args}) {\n${Template.indent(body)}\n}`;
	}

	/**
	 * Returns result expression.
	 * @param {(string | { expr: string })[]} args args
	 * @returns {string} result expression
	 */
	concatenation(...args) {
		const len = args.length;

		if (len === 2) return this._es5Concatenation(args);
		if (len === 0) return '""';
		if (len === 1) {
			return typeof args[0] === "string"
				? toJsStringLiteral(args[0])
				: `"" + ${args[0].expr}`;
		}
		if (!this.supportTemplateLiteral()) return this._es5Concatenation(args);

		// WHY: cost comparison between a template literal and a concatenation, both
		// needing equal surroundings (`xxx` against "xxx"). A template literal costs
		// a constant 3 chars per expression; an es5 concatenation costs 3 + n chars
		// for n expressions in a row, and reduces by 3 where it ends with an
		// expression or starts with a single one. So `${a}${b}${c}` (3*3 = 9) is
		// longer than ""+a+b+c ((3+3)-3 = 3), while `x${a}x${b}x${c}x` (3*3 = 9) is
		// shorter than "x"+a+"x"+b+"x"+c+"x" (4+4+4 = 12).

		let templateCost = 0;
		let concatenationCost = 0;

		let lastWasExpr = false;
		for (const arg of args) {
			const isExpr = typeof arg !== "string";
			if (isExpr) {
				templateCost += 3;
				concatenationCost += lastWasExpr ? 1 : 4;
			}
			lastWasExpr = isExpr;
		}
		if (lastWasExpr) concatenationCost -= 3;
		if (typeof args[0] !== "string" && typeof args[1] === "string") {
			concatenationCost -= 3;
		}

		if (concatenationCost <= templateCost) return this._es5Concatenation(args);

		return `\`${args
			.map((arg) =>
				typeof arg === "string"
					? arg.replace(TEMPLATE_LITERAL_UNSAFE_REGEXP, "\\$&")
					: `\${${arg.expr}}`
			)
			.join("")}\``;
	}

	/**
	 * Returns result expression.
	 * @param {(string | { expr: string })[]} args args (len >= 2)
	 * @returns {string} result expression
	 * @private
	 */
	_es5Concatenation(args) {
		const str = args
			.map((arg) =>
				typeof arg === "string" ? toJsStringLiteral(arg) : arg.expr
			)
			.join(" + ");

		// when the first two args are expression, we need to prepend "" + to force string
		// concatenation instead of number addition.
		return typeof args[0] !== "string" && typeof args[1] !== "string"
			? `"" + ${str}`
			: str;
	}

	/**
	 * Expression function.
	 * @param {string} expression expression
	 * @param {string} args arguments
	 * @returns {string} expression function code
	 */
	expressionFunction(expression, args = "") {
		return this.supportsArrowFunction()
			? `(${args}) => (${expression})`
			: `function(${args}) { ${expression}; }`;
	}

	/**
	 * Returns empty function code.
	 * @returns {string} empty function code
	 */
	emptyFunction() {
		// `x => {}` over `() => {}`: a minifier keeps the parameter, so the named
		// one is a byte shorter.
		return this.supportsArrowFunction() ? "x => {}" : "function() {}";
	}

	/**
	 * Guards an access/call on `object` with optional chaining when supported,
	 * otherwise an equivalent `&&` short-circuit. `object` is evaluated twice in
	 * the fallback, so it must be side-effect free.
	 * @param {string} object base expression (side-effect free)
	 * @param {string} access continuation after the optional point, e.g. `()`, `prop`, `method(arg)` or `[key]`
	 * @returns {string} guarded access expression
	 */
	optionalChaining(object, access) {
		if (this.supportsOptionalChaining()) {
			return `${object}?.${access}`;
		}
		const sep = access[0] === "(" || access[0] === "[" ? "" : ".";
		return `${object} && ${object}${sep}${access}`;
	}

	/**
	 * Reads a node builtin via `process.getBuiltinModule()`, guarded to stay falsy off node so universal `["node", "web"]` bundles don't crash (also falsy on node <22.3).
	 * Both guards are dropped only on a node platform with the getter; off it a browser `process` shim may lack the getter.
	 * @param {string} request builtin module request as a JS string expression, e.g. from `renderNodePrefixForCoreModule`
	 * @param {string=} access member/call chain appended to the module, e.g. `.Worker` or `.createRequire(url)`
	 * @returns {string} guarded expression
	 */
	getBuiltinModule(request, access = "") {
		const getter = `process.getBuiltinModule(${request})${access}`;
		const getterGuard = `typeof process.getBuiltinModule === "function" && ${getter}`;
		if (this.compilation.compiler.platform.node !== true) {
			// a named frame can shadow `process`: reads of a cross-origin one throw,
			// but its allowed `window` property points back to the frame itself
			return `typeof process !== "undefined" && process.window !== process && ${getterGuard}`;
		}
		return this.compilation.options.output.environment.nodeBuiltinModuleGetter
			? getter
			: getterGuard;
	}

	/**
	 * Pieces of a `Promise` with node's `fs.readFile` in reach, for ESM output that has no `require`.
	 * The getter reads `fs` synchronously where the target has it; otherwise `import()` loads it.
	 * @returns {{ open: string, readFile: string, close: string }} the executor opening (`resolve`, `reject` in scope), the `readFile` callee and the closing
	 */
	nodeReadFilePromise() {
		if (this.compilation.options.output.environment.nodeBuiltinModuleGetter) {
			return {
				open: "new Promise((resolve, reject) => {",
				readFile: `process.getBuiltinModule(${this.renderNodePrefixForCoreModule(
					"fs"
				)}).readFile`,
				close: "})"
			};
		}
		return {
			open: "Promise.all([import('fs'), import('url')]).then(([{ readFile }, { URL }]) => new Promise((resolve, reject) => {",
			readFile: "readFile",
			close: "}))"
		};
	}

	/**
	 * Renders a `then` callback calling `fn` with `args`. An arrow keeps the `this`
	 * a method call gives; the bound form is shorter without arrows.
	 * @param {string} fn callee, a member of `__webpack_require__` or itself
	 * @param {string} args arguments
	 * @returns {string} callback expression
	 */
	deferredCall(fn, args) {
		return this.supportsArrowFunction()
			? this.returningFunction(`${fn}(${args})`)
			: `${fn}.bind(${RuntimeGlobals.require}, ${args})`;
	}

	/**
	 * Renders an object-literal method, using method shorthand when supported
	 * and falling back to a `prop: function/arrow` property otherwise.
	 * @param {string} prop property name (or computed key like `[x]`)
	 * @param {string} args arguments
	 * @param {string | string[]} body body
	 * @returns {string} method code
	 */
	method(prop, args, body) {
		return this.supportsMethodShorthand()
			? `${prop}(${args}) {\n${Template.indent(body)}\n}`
			: `${prop}: ${this.basicFunction(args, body)}`;
	}

	/**
	 * Returns an own-property check, using `Object.hasOwn` when supported and
	 * falling back to `Object.prototype.hasOwnProperty.call` otherwise.
	 * @param {string} object object expression
	 * @param {string} property property expression
	 * @returns {string} own-property check expression
	 */
	objectHasOwn(object, property) {
		return this.supportsObjectHasOwn()
			? `Object.hasOwn(${object}, ${property})`
			: `Object.prototype.hasOwnProperty.call(${object}, ${property})`;
	}

	/**
	 * Returns a self-defaulting assignment, using the `||=` logical assignment
	 * operator when supported and falling back to `target = target || value`
	 * otherwise. `target` is evaluated twice in the fallback, so it must be
	 * side-effect free. The expression evaluates to the resulting value.
	 * Models `||` only, so `target` must never hold a legitimate falsy value
	 * (`0`, `""`, `false`) - it would be overwritten; use it for object/array defaults.
	 * @param {string} target assignment target (side-effect free)
	 * @param {string} value default value expression
	 * @returns {string} assignment expression
	 */
	assignOr(target, value) {
		return this.supportsLogicalAssignment()
			? `${target} ||= ${value}`
			: `${target} = ${target} || ${value}`;
	}

	/**
	 * Returns destructure array code.
	 * @param {string[]} items items
	 * @param {string} value value
	 * @returns {string} destructure array code
	 */
	destructureArray(items, value) {
		const decl = this.renderLet();
		return this.supportsDestructuring()
			? `${decl} [${items.join(", ")}] = ${value};`
			: Template.asString(
					items.map((item, i) => `${decl} ${item} = ${value}[${i}];`)
				);
	}

	/**
	 * Destructure object.
	 * @param {string[]} items items
	 * @param {string} value value
	 * @returns {string} destructure object code
	 */
	destructureObject(items, value) {
		const decl = this.renderLet();
		return this.supportsDestructuring()
			? `${decl} {${items.join(", ")}} = ${value};`
			: Template.asString(
					items.map(
						(item) => `${decl} ${item} = ${value}${propertyAccess([item])};`
					)
				);
	}

	/**
	 * Returns iIFE code.
	 * @param {string} args arguments
	 * @param {string} body body
	 * @returns {string} IIFE code
	 */
	iife(args, body) {
		return `(${this.basicFunction(args, body)})()`;
	}

	/**
	 * Returns for each code.
	 * @param {string} variable variable
	 * @param {string} array array
	 * @param {string | string[]} body body
	 * @returns {string} for each code
	 */
	forEach(variable, array, body) {
		return this.supportsForOf()
			? `for(const ${variable} of ${array}) {\n${Template.indent(body)}\n}`
			: `${array}.forEach(function(${variable}) {\n${Template.indent(
					body
				)}\n});`;
	}

	/**
	 * Returns comment.
	 * @param {object} options Information content of the comment
	 * @param {string=} options.request request string used originally
	 * @param {(string | null)=} options.chunkName name of the chunk referenced
	 * @param {string=} options.chunkReason reason information of the chunk
	 * @param {string=} options.message additional message
	 * @param {string=} options.exportName name of the export
	 * @returns {string} comment
	 */
	comment({ request, chunkName, chunkReason, message, exportName }) {
		/** @type {string} */
		let content;
		if (this.compilation.options.output.pathinfo) {
			content = [message, request, chunkName, chunkReason]
				.filter(Boolean)
				.map((item) => this.requestShortener.shorten(item))
				.join(" | ");
		} else {
			content = [message, chunkName, chunkReason]
				.filter(Boolean)
				.map((item) => this.requestShortener.shorten(item))
				.join(" | ");
		}
		if (!content) return "";
		if (this.compilation.options.output.pathinfo) {
			return `${Template.toComment(content)} `;
		}
		return `${Template.toNormalComment(content)} `;
	}

	/**
	 * Throw missing module error block.
	 * @param {object} options generation options
	 * @param {string=} options.request request string used originally
	 * @returns {string} generated error block
	 */
	throwMissingModuleErrorBlock({ request }) {
		const err = `Cannot find module '${request}'`;
		const message = toScriptSafeJsStringLiteral(err);
		return `${this.renderConst()} e = new Error(${message}); e.code = 'MODULE_NOT_FOUND'; throw e;`;
	}

	/**
	 * Throw missing module error function.
	 * @param {object} options generation options
	 * @param {string=} options.request request string used originally
	 * @returns {string} generated error function
	 */
	throwMissingModuleErrorFunction({ request }) {
		return `function webpackMissingModule() { ${this.throwMissingModuleErrorBlock(
			{ request }
		)} }`;
	}

	/**
	 * Returns generated error IIFE.
	 * @param {object} options generation options
	 * @param {string=} options.request request string used originally
	 * @returns {string} generated error IIFE
	 */
	missingModule({ request }) {
		return `Object(${this.throwMissingModuleErrorFunction({ request })}())`;
	}

	/**
	 * Missing module statement.
	 * @param {object} options generation options
	 * @param {string=} options.request request string used originally
	 * @returns {string} generated error statement
	 */
	missingModuleStatement({ request }) {
		return `${this.missingModule({ request })};\n`;
	}

	/**
	 * Missing module promise.
	 * @param {object} options generation options
	 * @param {string=} options.request request string used originally
	 * @returns {string} generated error code
	 */
	missingModulePromise({ request }) {
		return `Promise.resolve().then(${this.throwMissingModuleErrorFunction({
			request
		})})`;
	}

	/**
	 * Returns the code.
	 * @param {object} options options object
	 * @param {ChunkGraph} options.chunkGraph the chunk graph
	 * @param {Module} options.module the module
	 * @param {string=} options.request the request that should be printed as comment
	 * @param {string=} options.idExpr expression to use as id expression
	 * @param {"expression" | "promise" | "statements"} options.type which kind of code should be returned
	 * @returns {string} the code
	 */
	weakError({ module, chunkGraph, request, idExpr, type }) {
		const moduleId = chunkGraph.getModuleId(module);
		const errorMessage =
			moduleId === null
				? JSON.stringify("Module is not available (weak dependency)")
				: idExpr
					? `"Module '" + ${idExpr} + "' is not available (weak dependency)"`
					: JSON.stringify(
							`Module '${moduleId}' is not available (weak dependency)`
						);
		const comment = request ? `${Template.toNormalComment(request)} ` : "";
		const errorStatements = `${this.renderConst()} e = new Error(${errorMessage}); ${comment}e.code = 'MODULE_NOT_FOUND'; throw e;`;
		switch (type) {
			case "statements":
				return errorStatements;
			case "promise":
				return `Promise.resolve().then(${this.basicFunction(
					"",
					errorStatements
				)})`;
			case "expression":
				return this.iife("", errorStatements);
		}
	}

	/**
	 * Returns the expression.
	 * @param {object} options options object
	 * @param {Module} options.module the module
	 * @param {ChunkGraph} options.chunkGraph the chunk graph
	 * @param {string=} options.request the request that should be printed as comment
	 * @param {boolean=} options.weak if the dependency is weak (will create a nice error message)
	 * @returns {string} the expression
	 */
	moduleId({ module, chunkGraph, request, weak }) {
		if (!module) {
			return this.missingModule({
				request
			});
		}
		const moduleId = chunkGraph.getModuleId(module);
		if (moduleId === null) {
			if (weak) {
				return "null /* weak dependency, without id */";
			}
			throw new Error(
				`RuntimeTemplate.moduleId(): ${noModuleIdErrorMessage(
					module,
					chunkGraph
				)}`
			);
		}
		return `${this.comment({ request })}${toJsStringLiteral(moduleId)}`;
	}

	/**
	 * The side-effect annotation for output another build reads back, which is the
	 * only output it can pay for - elsewhere it is bytes with no consumer.
	 * @returns {string} the annotation, or an empty string
	 */
	sideEffectsAnnotation() {
		return this.compilation.options.output.module ? "/*#__PURE__*/" : "";
	}

	/**
	 * A module instantiation's side-effect annotation. Write it only where the
	 * statement ends the call: a minifier reads `f(id)(x)` as one and drops it.
	 * @param {Module} module the instantiated module
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {string} the annotation, or an empty string when it may have side effects
	 */
	moduleSideEffectsAnnotation(module, moduleGraph) {
		return module.getSideEffectsConnectionState(moduleGraph) === false
			? this.sideEffectsAnnotation()
			: "";
	}

	/**
	 * Returns the expression.
	 * @param {object} options options object
	 * @param {Module | null} options.module the module
	 * @param {ChunkGraph} options.chunkGraph the chunk graph
	 * @param {string=} options.request the request that should be printed as comment
	 * @param {boolean=} options.weak if the dependency is weak (will create a nice error message)
	 * @param {RuntimeRequirements} options.runtimeRequirements if set, will be filled with runtime requirements
	 * @returns {string} the expression
	 */
	moduleRaw({ module, chunkGraph, request, weak, runtimeRequirements }) {
		if (!module) {
			return this.missingModule({
				request
			});
		}
		const moduleId = chunkGraph.getModuleId(module);
		if (moduleId === null) {
			if (weak) {
				// only weak referenced modules don't get an id
				// we can always emit an error emitting code here
				return this.weakError({
					module,
					chunkGraph,
					request,
					type: "expression"
				});
			}
			throw new Error(
				`RuntimeTemplate.moduleId(): ${noModuleIdErrorMessage(
					module,
					chunkGraph
				)}`
			);
		}
		runtimeRequirements.add(RuntimeGlobals.require);
		return `${RuntimeGlobals.require}(${this.moduleId({
			module,
			chunkGraph,
			request,
			weak
		})})`;
	}

	/**
	 * Returns the expression.
	 * @param {object} options options object
	 * @param {Module | null} options.module the module
	 * @param {ChunkGraph} options.chunkGraph the chunk graph
	 * @param {string} options.request the request that should be printed as comment
	 * @param {boolean=} options.weak if the dependency is weak (will create a nice error message)
	 * @param {RuntimeRequirements} options.runtimeRequirements if set, will be filled with runtime requirements
	 * @returns {string} the expression
	 */
	moduleExports({ module, chunkGraph, request, weak, runtimeRequirements }) {
		return this.moduleRaw({
			module,
			chunkGraph,
			request,
			weak,
			runtimeRequirements
		});
	}

	/**
	 * Returns the expression.
	 * @param {object} options options object
	 * @param {Module} options.module the module
	 * @param {ChunkGraph} options.chunkGraph the chunk graph
	 * @param {string} options.request the request that should be printed as comment
	 * @param {boolean=} options.strict if the current module is in strict esm mode
	 * @param {boolean=} options.weak if the dependency is weak (will create a nice error message)
	 * @param {RuntimeRequirements} options.runtimeRequirements if set, will be filled with runtime requirements
	 * @returns {string} the expression
	 */
	moduleNamespace({
		module,
		chunkGraph,
		request,
		strict,
		weak,
		runtimeRequirements
	}) {
		if (!module) {
			return this.missingModule({
				request
			});
		}
		if (chunkGraph.getModuleId(module) === null) {
			if (weak) {
				// only weak referenced modules don't get an id
				// we can always emit an error emitting code here
				return this.weakError({
					module,
					chunkGraph,
					request,
					type: "expression"
				});
			}
			throw new Error(
				`RuntimeTemplate.moduleNamespace(): ${noModuleIdErrorMessage(
					module,
					chunkGraph
				)}`
			);
		}
		const moduleId = this.moduleId({
			module,
			chunkGraph,
			request,
			weak
		});
		const exportsType = module.getExportsType(chunkGraph.moduleGraph, strict);
		switch (exportsType) {
			case "namespace": {
				const raw = this.moduleRaw({
					module,
					chunkGraph,
					request,
					weak,
					runtimeRequirements
				});

				if (!usesSpecNamespaceObject(module)) return raw;

				runtimeRequirements.add(RuntimeGlobals.specNamespaceObject);

				return `${RuntimeGlobals.specNamespaceObject}(${raw})`;
			}
			case "default-with-named":
				runtimeRequirements.add(RuntimeGlobals.createFakeNamespaceObject);
				return `${RuntimeGlobals.createFakeNamespaceObject}(${moduleId}, 3)`;
			case "default-only":
				runtimeRequirements.add(RuntimeGlobals.createFakeNamespaceObject);
				return `${RuntimeGlobals.createFakeNamespaceObject}(${moduleId}, 1)`;
			case "dynamic":
				runtimeRequirements.add(RuntimeGlobals.createFakeNamespaceObject);
				return `${RuntimeGlobals.createFakeNamespaceObject}(${moduleId}, 7)`;
		}
	}

	/**
	 * Module namespace promise.
	 * @param {object} options options object
	 * @param {ChunkGraph} options.chunkGraph the chunk graph
	 * @param {AsyncDependenciesBlock=} options.block the current dependencies block
	 * @param {Module} options.module the module
	 * @param {string} options.request the request that should be printed as comment
	 * @param {string} options.message a message for the comment
	 * @param {boolean=} options.strict if the current module is in strict esm mode
	 * @param {boolean=} options.weak if the dependency is weak (will create a nice error message)
	 * @param {Dependency} options.dependency dependency
	 * @param {RuntimeRequirements} options.runtimeRequirements if set, will be filled with runtime requirements
	 * @param {Module=} options.originModule the module the `import()` is emitted into
	 * @returns {string} the promise expression
	 */
	moduleNamespacePromise({
		chunkGraph,
		block,
		module,
		request,
		message,
		strict,
		weak,
		dependency,
		runtimeRequirements,
		originModule
	}) {
		if (!module) {
			return this.missingModulePromise({
				request
			});
		}
		const moduleId = chunkGraph.getModuleId(module);
		if (moduleId === null) {
			if (weak) {
				// only weak referenced modules don't get an id
				// we can always emit an error emitting code here
				return this.weakError({
					module,
					chunkGraph,
					request,
					type: "promise"
				});
			}
			throw new Error(
				`RuntimeTemplate.moduleNamespacePromise(): ${noModuleIdErrorMessage(
					module,
					chunkGraph
				)}`
			);
		}
		const promise = this.blockPromise({
			chunkGraph,
			block,
			message,
			runtimeRequirements,
			originModule
		});

		/** @type {string} */
		let appending;
		let idExpr = toJsStringLiteral(chunkGraph.getModuleId(module));
		const comment = this.comment({
			request
		});
		let header = "";
		if (weak) {
			if (idExpr.length > 8) {
				// 'var x="nnnnnn";x,"+x+",x' vs '"nnnnnn",nnnnnn,"nnnnnn"'
				header += `${this.renderConst()} id = ${idExpr}; `;
				idExpr = "id";
			}
			runtimeRequirements.add(RuntimeGlobals.moduleFactories);
			header += `if(!${
				RuntimeGlobals.moduleFactories
			}[${idExpr}]) { ${this.weakError({
				module,
				chunkGraph,
				request,
				idExpr,
				type: "statements"
			})} } `;
		}
		const exportsType = module.getExportsType(chunkGraph.moduleGraph, strict);

		const isModuleDeferred =
			(isDependencyKind(dependency, "esm-import") ||
				isDependencyKind(dependency, "dynamic-import")) &&
			ImportPhaseUtils.isDefer(dependency.phase) &&
			!(/** @type {BuildMeta} */ (module.buildMeta).async);

		if (isModuleDeferred) {
			const {
				getKnownExportNames,
				getMakeDeferredNamespaceModeFromExportsType
			} = getDeferredRuntime();
			runtimeRequirements.add(RuntimeGlobals.makeDeferredNamespaceObject);

			let mode = getMakeDeferredNamespaceModeFromExportsType(exportsType);
			if (mode) mode = `${mode} | 16`;
			// The spec's namespace keys are the sorted exports, so hand them over
			// when they are fully known; otherwise the runtime stays permissive.
			const deferredExportNames = getKnownExportNames(
				chunkGraph.moduleGraph,
				module,
				exportsType
			);
			runtimeRequirements.add(
				deferredExportNames
					? RuntimeGlobals.hasSealedDeferredNamespace
					: RuntimeGlobals.hasSynthesizedDeferredNamespace
			);
			mode += deferredExportNames
				? `, ${JSON.stringify(deferredExportNames)}`
				: "";

			const asyncDeps = Array.from(
				getOutgoingAsyncModules(chunkGraph.moduleGraph, module),
				(m) => chunkGraph.getModuleId(m)
			).filter((id) => id !== null);
			if (asyncDeps.length) {
				runtimeRequirements.add(
					RuntimeGlobals.deferredModuleAsyncTransitiveDependencies
				);
				if (header) {
					appending = `.then(${this.basicFunction(
						"",
						`${header}return ${
							RuntimeGlobals.deferredModuleAsyncTransitiveDependencies
						}(${JSON.stringify(asyncDeps)});`
					)})`;
				} else {
					runtimeRequirements.add(RuntimeGlobals.require);
					appending = `.then(${this.returningFunction(
						`${
							RuntimeGlobals.deferredModuleAsyncTransitiveDependencies
						}(${JSON.stringify(asyncDeps)})`
					)})`;
				}
				appending += `.then(${this.deferredCall(
					RuntimeGlobals.makeDeferredNamespaceObject,
					`${comment}${idExpr}, ${mode}`
				)})`;
			} else if (header) {
				appending = `.then(${this.basicFunction(
					"",
					`${header}return ${RuntimeGlobals.makeDeferredNamespaceObject}(${comment}${idExpr}, ${mode});`
				)})`;
			} else {
				runtimeRequirements.add(RuntimeGlobals.require);
				appending = `.then(${this.deferredCall(
					RuntimeGlobals.makeDeferredNamespaceObject,
					`${comment}${idExpr}, ${mode}`
				)})`;
			}
		} else {
			let fakeType = 16;
			switch (exportsType) {
				case "namespace": {
					const specNamespace = usesSpecNamespaceObject(module);
					const asyncModule = chunkGraph.moduleGraph.isAsync(module);
					if (header || (specNamespace && !asyncModule)) {
						let rawModule = this.moduleRaw({
							module,
							chunkGraph,
							request,
							weak,
							runtimeRequirements
						});
						if (specNamespace && !asyncModule) {
							runtimeRequirements.add(RuntimeGlobals.specNamespaceObject);
							// Wrap before promise resolution assimilates an exported `then`.
							rawModule = `${RuntimeGlobals.specNamespaceObject}(${rawModule})`;
						}
						appending = `.then(${this.basicFunction(
							"",
							`${header}return ${rawModule};`
						)})`;
					} else {
						runtimeRequirements.add(RuntimeGlobals.require);
						appending = `.then(${this.deferredCall(
							RuntimeGlobals.require,
							`${comment}${idExpr}`
						)})`;
					}

					if (specNamespace && asyncModule) {
						runtimeRequirements.add(RuntimeGlobals.specNamespaceObject);
						appending += `.then(${RuntimeGlobals.specNamespaceObject})`;
					}

					break;
				}
				case "dynamic":
					fakeType |= 4;
				/* fall through */
				case "default-with-named":
					fakeType |= 2;
				/* fall through */
				case "default-only":
					runtimeRequirements.add(RuntimeGlobals.createFakeNamespaceObject);
					if (chunkGraph.moduleGraph.isAsync(module)) {
						if (header) {
							const rawModule = this.moduleRaw({
								module,
								chunkGraph,
								request,
								weak,
								runtimeRequirements
							});
							appending = `.then(${this.basicFunction(
								"",
								`${header}return ${rawModule};`
							)})`;
						} else {
							runtimeRequirements.add(RuntimeGlobals.require);
							appending = `.then(${this.deferredCall(
								RuntimeGlobals.require,
								`${comment}${idExpr}`
							)})`;
						}
						appending += `.then(${this.returningFunction(
							`${RuntimeGlobals.createFakeNamespaceObject}(m, ${fakeType})`,
							"m"
						)})`;
					} else {
						fakeType |= 1;
						if (header) {
							const moduleIdExpr = this.moduleId({
								module,
								chunkGraph,
								request,
								weak
							});
							const returnExpression = `${RuntimeGlobals.createFakeNamespaceObject}(${moduleIdExpr}, ${fakeType})`;
							appending = `.then(${this.basicFunction(
								"",
								`${header}return ${returnExpression};`
							)})`;
						} else {
							appending = `.then(${this.deferredCall(
								RuntimeGlobals.createFakeNamespaceObject,
								`${comment}${idExpr}, ${fakeType}`
							)})`;
						}
					}
					if (synthesizesSpecNamespaceObject(originModule)) {
						runtimeRequirements.add(RuntimeGlobals.specNamespaceObject);
						runtimeRequirements.add(RuntimeGlobals.moduleCache);
						const owner = synthesizedNamespaceOwner(moduleId, fakeType);
						appending += `.then(${this.returningFunction(
							`${RuntimeGlobals.specNamespaceObject}(m${owner})`,
							"m"
						)})`;
					}
					break;
			}
		}

		return `${promise || "Promise.resolve()"}${appending}`;
	}

	/**
	 * Runtime condition expression.
	 * @param {object} options options object
	 * @param {ChunkGraph} options.chunkGraph the chunk graph
	 * @param {RuntimeSpec=} options.runtime runtime for which this code will be generated
	 * @param {RuntimeSpec | boolean=} options.runtimeCondition only execute the statement in some runtimes
	 * @param {RuntimeRequirements} options.runtimeRequirements if set, will be filled with runtime requirements
	 * @returns {string} expression
	 */
	runtimeConditionExpression({
		chunkGraph,
		runtimeCondition,
		runtime,
		runtimeRequirements
	}) {
		if (runtimeCondition === undefined) return "true";
		if (typeof runtimeCondition === "boolean") return String(runtimeCondition);
		/** @type {Set<string>} */
		const positiveRuntimeIds = new Set();
		forEachRuntime(runtimeCondition, (runtime) =>
			positiveRuntimeIds.add(
				String(chunkGraph.getRuntimeId(/** @type {string} */ (runtime)))
			)
		);
		/** @type {Set<string>} */
		const negativeRuntimeIds = new Set();
		forEachRuntime(subtractRuntime(runtime, runtimeCondition), (runtime) =>
			negativeRuntimeIds.add(
				String(chunkGraph.getRuntimeId(/** @type {string} */ (runtime)))
			)
		);
		runtimeRequirements.add(RuntimeGlobals.runtimeId);
		return compileBooleanMatcher.fromLists(
			[...positiveRuntimeIds],
			[...negativeRuntimeIds]
		)(RuntimeGlobals.runtimeId);
	}

	/**
	 * Returns the import statement and the compat statement.
	 * @param {object} options options object
	 * @param {boolean=} options.update whether a new variable should be created or the existing one updated
	 * @param {Module} options.module the module
	 * @param {Module} options.originModule module in which the statement is emitted
	 * @param {ModuleGraph} options.moduleGraph the module graph
	 * @param {ChunkGraph} options.chunkGraph the chunk graph
	 * @param {RuntimeRequirements} options.runtimeRequirements if set, will be filled with runtime requirements
	 * @param {string} options.importVar name of the import variable
	 * @param {string=} options.request the request that should be printed as comment
	 * @param {boolean=} options.weak true, if this is a weak dependency
	 * @param {ModuleDependency=} options.dependency module dependency
	 * @param {InitFragment<ChunkRenderContext>[]=} options.chunkInitFragments chunk init fragments receiving the native import of a linked module's init function
	 * @returns {[string, string]} the import statement and the compat statement
	 */
	importStatement({
		update,
		module,
		moduleGraph,
		chunkGraph,
		request,
		importVar,
		originModule,
		weak,
		dependency,
		runtimeRequirements,
		chunkInitFragments
	}) {
		if (!module) {
			return [
				this.missingModuleStatement({
					request
				}),
				""
			];
		}

		// a linked module is read through its chunk's native exports
		const linkedBinding = this._crossChunkImports
			? getLinkedBindings().getLinkedBinding(moduleGraph, module)
			: undefined;
		if (linkedBinding !== undefined) {
			if (!linkedBinding.init) return ["", ""];
			if (linkedBinding.runtime) {
				runtimeRequirements.add(RuntimeGlobals.require);
			}
			return [
				`${this._linkedInit(
					chunkGraph,
					linkedBinding,
					/** @type {InitFragment<ChunkRenderContext>[]} */ (chunkInitFragments)
				)}(${linkedBinding.runtime ? RuntimeGlobals.require : ""});\n`,
				""
			];
		}

		if (chunkGraph.getModuleId(module) === null) {
			if (weak) {
				// only weak referenced modules don't get an id
				// we can always emit an error emitting code here
				return [
					this.weakError({
						module,
						chunkGraph,
						request,
						type: "statements"
					}),
					""
				];
			}
			throw new Error(
				`RuntimeTemplate.importStatement(): ${noModuleIdErrorMessage(
					module,
					chunkGraph
				)}`
			);
		}
		const moduleId = this.moduleId({
			module,
			chunkGraph,
			request,
			weak
		});
		// A harmony import may sit inside a runtime-condition `if` block yet be
		// referenced outside it, so it stays function-scoped with `var` rather than
		// block-scoped.
		const optDeclaration = update ? "" : "var ";

		const exportsType = module.getExportsType(
			chunkGraph.moduleGraph,
			/** @type {JavascriptModuleBuildMeta} */
			(originModule.buildMeta).strictHarmonyModule
		);
		runtimeRequirements.add(RuntimeGlobals.require);

		/** @type {string} */
		let importContent;

		const isModuleDeferred =
			dependency !== undefined &&
			(isDependencyKind(dependency, "esm-import") ||
				isDependencyKind(dependency, "dynamic-import")) &&
			ImportPhaseUtils.isDefer(dependency.phase) &&
			!isAsyncExternal(module);

		if (isModuleDeferred) {
			const {
				getDeferredCycleModuleIds,
				getDeferredCycleModules,
				getOptimizedDeferredModule
			} = getDeferredRuntime();
			/** @type {Set<Module>} */
			const outgoingAsyncModules = getOutgoingAsyncModules(moduleGraph, module);
			// A module deferring itself is already evaluating, so awaiting it here
			// would deadlock; forcing the namespace throws instead.
			outgoingAsyncModules.delete(originModule);

			importContent = `/* deferred harmony import */ ${optDeclaration}${importVar} = ${this.sideEffectsAnnotation()}${getOptimizedDeferredModule(
				moduleId,
				exportsType,
				Array.from(outgoingAsyncModules, (mod) => chunkGraph.getModuleId(mod)),
				getDeferredCycleModuleIds(
					getDeferredCycleModules(moduleGraph, module),
					(mod) => chunkGraph.getModuleId(mod)
				),
				runtimeRequirements
			)};\n`;

			return [importContent, ""];
		}
		importContent = `/* harmony import */ ${optDeclaration}${importVar} = ${this.moduleSideEffectsAnnotation(
			module,
			moduleGraph
		)}${RuntimeGlobals.require}(${moduleId});\n`;

		if (
			exportsType === "dynamic" &&
			(!originModule || mayReadDefaultExport(originModule, module, moduleGraph))
		) {
			runtimeRequirements.add(RuntimeGlobals.compatGetDefaultExport);
			return [
				importContent,
				`/* harmony import */ ${optDeclaration}${importVar}_default = /*#__PURE__*/${RuntimeGlobals.compatGetDefaultExport}(${importVar});\n`
			];
		}
		return [importContent, ""];
	}

	/**
	 * Export from import.
	 * @template GenerateContext
	 * @param {object} options options
	 * @param {ModuleGraph} options.moduleGraph the module graph
	 * @param {ChunkGraph} options.chunkGraph the chunk graph
	 * @param {Module} options.module the module
	 * @param {string} options.request the request
	 * @param {string | string[]} options.exportName the export name
	 * @param {Module} options.originModule the origin module
	 * @param {boolean | undefined} options.asiSafe true, if location is safe for ASI, a bracket can be emitted
	 * @param {boolean | undefined} options.isCall true, if expression will be called
	 * @param {boolean | null} options.callContext when false, call context will not be preserved
	 * @param {boolean} options.defaultInterop when true and accessing the default exports, interop code will be generated
	 * @param {string} options.importVar the identifier name of the import variable
	 * @param {InitFragment<GenerateContext>[]} options.initFragments init fragments will be added here
	 * @param {RuntimeSpec} options.runtime runtime for which this code will be generated
	 * @param {RuntimeRequirements} options.runtimeRequirements if set, will be filled with runtime requirements
	 * @param {ModuleDependency} options.dependency module dependency
	 * @param {boolean=} options.mangleableNamespace true, when a whole-namespace value may use a decoupled namespace object that keeps the original export names
	 * @param {InitFragment<ChunkRenderContext>[]=} options.chunkInitFragments chunk init fragments, which import the export of a module linked across chunks
	 * @returns {string} expression
	 */
	exportFromImport({
		moduleGraph,
		chunkGraph,
		module,
		request,
		exportName,
		originModule,
		asiSafe,
		isCall,
		callContext,
		defaultInterop,
		importVar,
		initFragments,
		runtime,
		runtimeRequirements,
		dependency,
		mangleableNamespace = false,
		chunkInitFragments
	}) {
		if (!module) {
			return this.missingModule({
				request
			});
		}
		if (!Array.isArray(exportName)) {
			exportName = exportName ? [exportName] : [];
		}
		const exportsType = module.getExportsType(
			moduleGraph,
			/** @type {JavascriptModuleBuildMeta} */
			(originModule.buildMeta).strictHarmonyModule
		);

		const isModuleDeferred =
			(isDependencyKind(dependency, "esm-import") ||
				isDependencyKind(dependency, "dynamic-import")) &&
			ImportPhaseUtils.isDefer(dependency.phase) &&
			!isAsyncExternal(module);

		if (defaultInterop) {
			// when the defaultInterop is used (when a ESM imports a CJS module),
			if (exportName.length > 0 && exportName[0] === "default") {
				if (isModuleDeferred && exportsType !== "namespace") {
					const exportsInfo = moduleGraph.getExportsInfo(module);
					const name = exportName.slice(1);
					const used = exportsInfo.getUsedName(name, runtime);
					if (used === false) {
						const comment = Template.toNormalComment(
							`unused export ${propertyAccess(exportName)}`
						);
						return `undefined ${comment}`;
					}
					if (isInlinedUsedName(used)) {
						throw new Error(
							"Can't inline the exports of defer imported module"
						);
					}
					const access = `${importVar}.a${propertyAccess(
						Array.isArray(used) ? used : [used]
					)}`;
					if (isCall || asiSafe === undefined) {
						return access;
					}
					return asiSafe ? `(${access})` : `;(${access})`;
				}
				// accessing the .default property is same thing as `require()` the module.

				// So `import mod from "cjs"; mod.default.x` translates to
				// `var mod = require("cjs"); mod.x`.
				switch (exportsType) {
					case "dynamic":
						if (isCall) {
							return `${importVar}_default()${propertyAccess(exportName, 1)}`;
						}
						return asiSafe
							? `(${importVar}_default()${propertyAccess(exportName, 1)})`
							: asiSafe === false
								? `;(${importVar}_default()${propertyAccess(exportName, 1)})`
								: `${importVar}_default.a${propertyAccess(exportName, 1)}`;

					case "default-only":
					case "default-with-named":
						exportName = exportName.slice(1);
						break;
				}
			} else if (exportName.length > 0) {
				// the property used is not .default.
				// For example:
				// import * as ns from "cjs"; cjs.prop;
				if (exportsType === "default-only") {
					// in the strictest case, it is a runtime error (e.g. NodeJS behavior of CJS-ESM interop).
					return `undefined${propertyAccess(
						exportName,
						1
					)} /* non-default import from non-esm module */`;
				} else if (
					exportsType !== "namespace" &&
					exportName[0] === "__esModule"
				) {
					// The value comes before its comment, so a preceding `/` can't open
					// a line comment and a following `in` can't merge with a word.
					return "true /* __esModule */";
				}
			} else if (isModuleDeferred) {
				// now exportName.length is 0
				// fall through to the end of this function, create the namespace there.
			} else if (
				exportsType === "default-only" ||
				exportsType === "default-with-named"
			) {
				// `exportName.length` is 0, so the namespace object is used in an unknown
				// way - `import * as ns from "cjs"; console.log(ns)` - and needs
				// `createFakeNamespaceObject` to simulate an ES module namespace.
				runtimeRequirements.add(RuntimeGlobals.createFakeNamespaceObject);
				initFragments.push(
					new InitFragment(
						`${this.renderLet()} ${importVar}_namespace_cache;\n`,
						InitFragment.STAGE_CONSTANTS,
						-1,
						`${importVar}_namespace_cache`
					)
				);
				const fakeMode = exportsType === "default-only" ? 0 : 2;
				const fakeArguments = fakeMode === 0 ? "" : ", 2";
				let fakeNamespace = `${RuntimeGlobals.createFakeNamespaceObject}(${importVar}${fakeArguments})`;
				if (synthesizesSpecNamespaceObject(originModule)) {
					runtimeRequirements.add(RuntimeGlobals.specNamespaceObject);
					runtimeRequirements.add(RuntimeGlobals.moduleCache);
					const owner = synthesizedNamespaceOwner(
						chunkGraph.getModuleId(module),
						fakeMode
					);
					fakeNamespace = `${RuntimeGlobals.specNamespaceObject}(${fakeNamespace}${owner})`;
				}
				// The leading space keeps a preceding `/` from opening a line comment.
				return ` /*#__PURE__*/ ${
					asiSafe ? "" : asiSafe === false ? ";" : "Object"
				}(${importVar}_namespace_cache || (${importVar}_namespace_cache = ${fakeNamespace}))`;
			}
		}

		if (exportName.length > 0) {
			const exportsInfo = moduleGraph.getExportsInfo(module);
			// A name the module does not export is the namespace's to answer - reading
			// it is undefined and writing it fails - not the exports object's.
			if (
				!isModuleDeferred &&
				usesSpecNamespaceObject(module) &&
				exportsInfo.isExportProvided(exportName) === false
			) {
				runtimeRequirements.add(RuntimeGlobals.specNamespaceObject);
				const ns = `${RuntimeGlobals.specNamespaceObject}(${importVar})`;

				return `${ns}${propertyAccess(exportName)}`;
			}
			// in some case the exported item is renamed (get this by getUsedName). for example,
			// x.default might be emitted as x.Z (default is renamed to Z)
			const used = exportsInfo.getUsedName(exportName, runtime);
			if (used === false) {
				const comment = Template.toNormalComment(
					`unused export ${propertyAccess(exportName)}`
				);
				return `undefined ${comment}`;
			}
			if (isInlinedUsedName(used)) {
				// the rendered value starts with `(`
				return `${asiSafe === false ? ";" : ""}${used.render(
					Template.toNormalComment(
						`inlined export ${propertyAccess(exportName)}`
					)
				)}`;
			}
			const linkedBinding = this._crossChunkImports
				? getLinkedBindings().getLinkedBinding(moduleGraph, module)
				: undefined;
			if (linkedBinding !== undefined) {
				const usedPath = Array.isArray(used) ? used : [used];
				// only an ESM import specifier reaches a linked module, and it passes them
				const fragments = /** @type {InitFragment<ChunkRenderContext>[]} */ (
					chunkInitFragments
				);
				// `ns.f()` keeps the namespace object as `this`
				if (
					/** @type {ESMImportSpecifierDependency} */ (dependency)
						.namespaceObjectAsContext
				) {
					return `${this._linkedExport(
						chunkGraph,
						linkedBinding,
						[""],
						fragments
					)}${propertyAccess(usedPath)}`;
				}
				return this._linkedExport(
					chunkGraph,
					linkedBinding,
					usedPath,
					fragments
				);
			}
			const comment = equals(used, exportName)
				? ""
				: `${Template.toNormalComment(propertyAccess(exportName))} `;
			const access = `${importVar}${
				isModuleDeferred ? ".a" : ""
			}${comment}${propertyAccess(Array.isArray(used) ? used : [used])}`;
			if (
				isCall &&
				callContext === false &&
				!(
					exportName.length === 1 &&
					!isModuleDeferred &&
					callsReceiverFree(moduleGraph, module, exportName[0])
				)
			) {
				return asiSafe
					? `(0,${access})`
					: asiSafe === false
						? `;(0,${access})`
						: ` /*#__PURE__*/Object(${access})`;
			}
			return access;
		}
		if (this._crossChunkImports) {
			const linkedBinding = getLinkedBindings().getLinkedBinding(
				moduleGraph,
				module
			);
			// the scope exports the namespace object under the empty used name
			if (linkedBinding !== undefined) {
				importVar = this._linkedExport(
					chunkGraph,
					linkedBinding,
					[""],
					/** @type {InitFragment<ChunkRenderContext>[]} */ (chunkInitFragments)
				);
			}
		}
		if (isModuleDeferred) {
			initFragments.push(
				new InitFragment(
					`${this.renderLet()} ${importVar}_deferred_namespace_cache;\n`,
					InitFragment.STAGE_CONSTANTS,
					-1,
					`${importVar}_deferred_namespace_cache`
				)
			);

			const {
				getKnownExportNames,
				getMakeDeferredNamespaceModeFromExportsType
			} = getDeferredRuntime();
			runtimeRequirements.add(RuntimeGlobals.makeDeferredNamespaceObject);
			const id = chunkGraph.getModuleId(module);
			const type = getMakeDeferredNamespaceModeFromExportsType(exportsType);
			const names = getKnownExportNames(
				chunkGraph.moduleGraph,
				module,
				exportsType
			);
			runtimeRequirements.add(
				names
					? RuntimeGlobals.hasSealedDeferredNamespace
					: RuntimeGlobals.hasSynthesizedDeferredNamespace
			);
			const init = `${
				RuntimeGlobals.makeDeferredNamespaceObject
			}(${JSON.stringify(id)}, ${type}${
				names ? `, ${JSON.stringify(names)}` : ""
			})`;

			return ` /*#__PURE__*/ ${
				asiSafe ? "" : asiSafe === false ? ";" : "Object"
			}(${importVar}_deferred_namespace_cache || (${importVar}_deferred_namespace_cache = ${init}))`;
		}
		// The whole namespace object is used as a value. If the module's exports
		// were mangled, importVar's keys are the mangled names, so we materialize
		// a decoupled namespace object that exposes the original names.
		if (
			exportsType === "namespace" &&
			mangleableNamespace &&
			this.compilation.options.optimization.mangleExports
		) {
			const materialized = this._materializedNamespaceObject({
				moduleGraph,
				module,
				importVar,
				initFragments,
				runtime,
				runtimeRequirements
			});
			if (materialized !== undefined) return materialized;
		}
		// if we hit here, the importVar is either
		// - already a ES module namespace object
		// - or imported by a way that does not need interop.
		if (
			exportsType === "namespace" &&
			exportName.length === 0 &&
			usesSpecNamespaceObject(module)
		) {
			runtimeRequirements.add(RuntimeGlobals.specNamespaceObject);

			return `${RuntimeGlobals.specNamespaceObject}(${importVar})`;
		}

		return importVar;
	}

	/**
	 * Returns the native binding a module linked across chunks exports an export under, and imports it into the chunk.
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {LinkedBinding} linkedBinding where the imported module is linked
	 * @param {string[]} used the used name path of the export
	 * @param {InitFragment<ChunkRenderContext>[]} chunkInitFragments chunk init fragments receiving the import
	 * @returns {string} expression
	 */
	_linkedExport(chunkGraph, linkedBinding, used, chunkInitFragments) {
		const { getLinkedBindingName, getLinkedExportName } = getLinkedBindings();
		const name = getLinkedBindingName(chunkGraph, linkedBinding, used[0]);
		for (const chunk of chunkGraph.getModuleChunksIterable(
			linkedBinding.scope
		)) {
			const LinkedImportInitFragment = getLinkedImportInitFragment();
			chunkInitFragments.push(
				new LinkedImportInitFragment(
					/** @type {ChunkId} */ (chunk.id),
					new Map([[name, getLinkedExportName(linkedBinding.index, used[0])]])
				)
			);
		}
		return `${name}${propertyAccess(used, 1)}`;
	}

	/**
	 * Returns the native binding of a linked module's init function, and imports it into the chunk.
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {LinkedBinding} linkedBinding where the imported module is linked
	 * @param {InitFragment<ChunkRenderContext>[]} chunkInitFragments chunk init fragments receiving the import
	 * @returns {string} the binding name
	 */
	_linkedInit(chunkGraph, linkedBinding, chunkInitFragments) {
		const { getLinkedInitBindingName, getLinkedInitExportName } =
			getLinkedBindings();
		const name = getLinkedInitBindingName(chunkGraph, linkedBinding);
		for (const chunk of chunkGraph.getModuleChunksIterable(
			linkedBinding.scope
		)) {
			const LinkedImportInitFragment = getLinkedImportInitFragment();
			chunkInitFragments.push(
				new LinkedImportInitFragment(
					/** @type {ChunkId} */ (chunk.id),
					new Map([[name, getLinkedInitExportName(linkedBinding.index)]])
				)
			);
		}
		return name;
	}

	/**
	 * Materializes a namespace object that keeps the original export names while
	 * the module's own exports are mangled. Returns undefined when no export was
	 * mangled (then the raw namespace object can be used as-is).
	 * @template GenerateContext
	 * @param {object} options options
	 * @param {ModuleGraph} options.moduleGraph the module graph
	 * @param {Module} options.module the imported module
	 * @param {string} options.importVar the import variable referencing the module
	 * @param {InitFragment<GenerateContext>[]} options.initFragments target array for init fragments
	 * @param {RuntimeSpec} options.runtime the runtime
	 * @param {RuntimeRequirements} options.runtimeRequirements runtime requirements
	 * @returns {string | undefined} expression of the materialized namespace object, or undefined
	 */
	_materializedNamespaceObject({
		moduleGraph,
		module,
		importVar,
		initFragments,
		runtime,
		runtimeRequirements
	}) {
		const exportsInfo = moduleGraph.getExportsInfo(module);
		/** @type {string[]} */
		const definitions = [];
		/** @type {string | undefined} */
		let protoGetter;
		const computedKeys = this.supportsComputedPropertyKey();
		let mangled = false;
		for (const exportInfo of exportsInfo.orderedExports) {
			if (exportInfo.provided === false) continue;
			const used = exportsInfo.getUsedName([exportInfo.name], runtime);
			if (used === false) continue;
			/** @type {string} */
			let getter;
			if (isInlinedUsedName(used)) {
				// An inlined export isn't reachable by name on the raw exports object,
				// so the decoupled object must expose the inlined value directly.
				mangled = true;
				getter = this.returningFunction(
					used.render(
						Template.toNormalComment(
							`inlined export ${propertyAccess([exportInfo.name])}`
						)
					)
				);
			} else {
				if (used[used.length - 1] !== exportInfo.name) mangled = true;
				getter = this.returningFunction(
					`${importVar}${propertyAccess(/** @type {string[]} */ (used))}`
				);
			}
			if (exportInfo.name === "__proto__" && !computedKeys) {
				protoGetter = getter;
			} else {
				definitions.push(`${propertyName(exportInfo.name)}: ${getter}`);
			}
		}
		if (!mangled) return;
		const name = `${importVar}_namespace_object`;
		runtimeRequirements.add(RuntimeGlobals.exports);
		runtimeRequirements.add(RuntimeGlobals.makeNamespaceObject);
		runtimeRequirements.add(RuntimeGlobals.definePropertyGetters);
		initFragments.push(
			new InitFragment(
				`var ${name} = {};\n${RuntimeGlobals.makeNamespaceObject}(${name});\n${
					RuntimeGlobals.definePropertyGetters
				}(${name}, ${
					protoGetter === undefined
						? `{\n\t${definitions.join(",\n\t")}\n}`
						: defineOwnProtoProperty(
								`{\n\t${definitions.join(",\n\t")}\n}`,
								protoGetter
							)
				});\n`,
				InitFragment.STAGE_PROVIDES,
				0,
				name
			)
		);
		return name;
	}

	/**
	 * Returns expression.
	 * @param {object} options options
	 * @param {AsyncDependenciesBlock | undefined} options.block the async block
	 * @param {string} options.message the message
	 * @param {ChunkGraph} options.chunkGraph the chunk graph
	 * @param {RuntimeRequirements} options.runtimeRequirements if set, will be filled with runtime requirements
	 * @param {Module=} options.originModule the module the `import()` is emitted into, to report against
	 * @returns {string} expression
	 */
	blockPromise({
		block,
		message,
		chunkGraph,
		runtimeRequirements,
		originModule
	}) {
		if (!block) {
			const comment = this.comment({
				message
			});
			return `Promise.resolve(${comment.trim()})`;
		}
		const chunkGroup = chunkGraph.getBlockChunkGroup(block);
		if (!chunkGroup || chunkGroup.chunks.length === 0) {
			const comment = this.comment({
				message
			});
			return `Promise.resolve(${comment.trim()})`;
		}
		const chunks = getLoadedChunks(chunkGroup);
		const comment = this.comment({
			message,
			chunkName: block.chunkName
		});
		// An output that cannot use a native `import()` gets no ESM chunk loader to ask,
		// so the reason is recorded here, where any build generates its imports.
		if (this.compilation.options.output.module && originModule !== undefined) {
			const outputReason = this._chunkImportOutputReason();
			if (outputReason !== null) {
				this._analyzableBailout(originModule, outputReason, false);
			}
		}
		const fetchPriority = chunkGroup.options.fetchPriority;
		const priorityArg = fetchPriority
			? `, ${JSON.stringify(fetchPriority)}`
			: "";
		if (chunks.length === 0) return `Promise.resolve(${comment.trim()})`;
		runtimeRequirements.add(RuntimeGlobals.ensureChunk);
		if (fetchPriority) {
			runtimeRequirements.add(RuntimeGlobals.hasFetchPriority);
		}
		// Under HMR one chunk stands for the group and the runtime loads the rest, so a
		// change to the group's chunks doesn't change this module's code.
		const standIn =
			chunks.length === 1
				? chunks[0]
				: isHotModule(originModule)
					? getStandInChunk(chunkGroup)
					: undefined;
		if (standIn !== undefined) {
			const chunkId = toJsStringLiteral(standIn.id);
			return `${RuntimeGlobals.ensureChunk}(${comment}${chunkId}${priorityArg})`;
		}
		const items = chunks.map(
			(chunk) =>
				`${RuntimeGlobals.ensureChunk}(${toJsStringLiteral(
					chunk.id
				)}${priorityArg})`
		);
		return `Promise.all(${comment.trim()}[${items.join(", ")}])`;
	}

	/**
	 * Whether this chunk's hash settles before every chunk a stand-in would land in.
	 * That is what makes a baked name readable from the consuming chunk's own hash, and
	 * it is the tie-break that lets one direction of a cycle bake - `createHash` fixes a
	 * total order, so the answer is the same in every build.
	 * @param {Chunk} chunk the referenced chunk
	 * @param {Iterable<Chunk>} targets the chunks the stand-in is written into
	 * @returns {boolean} true when this one may bake and the others may not
	 */
	_namesBeforeAll(chunk, targets) {
		if (chunk.id === null) return false;
		for (const target of targets) {
			if (!this._hashesBefore(chunk, target)) return false;
		}
		return true;
	}

	/**
	 * Whether `createHash` settles `chunk`'s hash before `target`'s: rounds first, then
	 * its order inside a round. The runtime round is ordered by references between its chunks
	 * rather than by id, which the guard below sidesteps by reading no hash from one.
	 * @param {Chunk} chunk the chunk whose hash would be read
	 * @param {Chunk} target the chunk reading it
	 * @returns {boolean} true when the hash exists by the time the target is hashed
	 */
	_hashesBefore(chunk, target) {
		if (chunk === target || target.id === null) return false;
		// One settling after the compilation hash is read only by one settling later.
		// Before the marks exist, the answer is the one the marking will bring about.
		if (this._chunksBakingFullHash !== undefined) {
			const late = this._settlesLate(chunk);
			if (late !== this._settlesLate(target)) return !late;
		}
		return this._hashRoundBefore(chunk, target);
	}

	/**
	 * Whether `createHash`'s order settles `chunk` before `target`, leaving out what the
	 * full-hash marks move: the order a runtime module generated in its chunk's round sees.
	 * @param {Chunk} chunk the chunk whose hash would be read
	 * @param {Chunk} target the chunk reading it
	 * @returns {boolean} true when the hash exists by the time the target is hashed
	 */
	_hashRoundBefore(chunk, target) {
		// The runtime round is ordered by references between its chunks rather than by
		// id: an async entrypoint the target reaches is settled before it, which is the
		// only order that round fixes - a worker's chunk against the one spawning it.
		if (chunk.hasRuntime() && target.hasRuntime()) {
			for (const entrypoint of target.getAllReferencedAsyncEntrypoints()) {
				const { chunks } = entrypoint;
				if (chunks[chunks.length - 1] === chunk) return true;
			}
			return false;
		}
		const { position } = this.compilation._getChunkHashOrder();
		return (
			/** @type {number} */ (position.get(chunk)) <
			/** @type {number} */ (position.get(target))
		);
	}

	/**
	 * The path back to the output root from the asset this code lands in, quoted. A hot
	 * update carries a runtime module's code to a file at its own depth, which is not
	 * the one its chunk sits at, so the path is left to the fill where it may move.
	 * @param {Chunk} chunk the chunk the code is generated for
	 * @param {boolean} perAsset whether the code reaches an asset other than the chunk's
	 * @returns {string} the path already quoted
	 */
	analyzableRootOutputDir(chunk, perAsset) {
		// Only module output installs the pass that fills a stand-in.
		if (!perAsset || !this.isModule()) {
			return toJsStringLiteral(this.chunkRootOutputDir(chunk, true));
		}
		return this._specifierOf([["undo", ""]], [chunk]);
	}

	/**
	 * Whether the hashes a name reads are on the chunk now, which they are only once its
	 * round of `createHash` has run - never while modules are being generated.
	 * @param {Chunk} chunk the chunk named
	 * @param {string} template what names it
	 * @param {string} sourceType which asset of the chunk it names
	 * @returns {boolean} true when the name can be resolved here
	 */
	_hashedNamePresent(chunk, template, sourceType) {
		const kinds = getTemplatedPathPlugin().getPresentKinds(template);
		return (
			!kinds.has("fullhash") &&
			!kinds.has("hash") &&
			(!kinds.has("chunkhash") || chunk.hash !== undefined) &&
			(!kinds.has("contenthash") || chunk.contentHash[sourceType] !== undefined)
		);
	}

	/**
	 * Whether `createHash` settles this chunk's hash in the round that runs after the
	 * compilation hash rather than in one of the four before it. Asked of the chunk
	 * graph, which by then says so exactly: a chunk reaches that round by carrying a
	 * full-hash runtime module, or by being put there by `_markChunksSettlingLate`.
	 * @param {Chunk} chunk the chunk
	 * @returns {boolean} true when its hash is taken last
	 */
	_settlesLate(chunk) {
		return (
			this.compilation.chunkGraph.getChunkFullHashModulesIterable(chunk) !==
			undefined
		);
	}

	/**
	 * Whether this chunk's name is settled only once the compilation hash exists, because
	 * the deferred pass writes that hash into its bytes. Marking it puts it in
	 * `createHash`'s full-hash round, where the name is taken again afterwards - which is
	 * what a chunk needing `__webpack_require__.p` gets for free, and what one that bakes
	 * the same text instead has to be given.
	 * @param {Chunk} chunk the chunk
	 * @returns {boolean} true when it was marked
	 */
	_bakesFullHash(chunk) {
		return (
			this._chunksBakingFullHash !== undefined &&
			this._chunksBakingFullHash.has(chunk)
		);
	}

	/**
	 * Finds the chunks whose bytes will carry the compilation hash and puts each in
	 * `createHash`'s full-hash round, so its name is taken after that hash exists rather
	 * than before. Read off what was generated rather than off what asked for it: a
	 * module restored from the persistent cache carries a stand-in without being
	 * generated again, and the token it carries is the whole question.
	 * @returns {void}
	 */
	_markChunksSettlingLate() {
		this._chunksBakingFullHash = new Set();
		const { compilation } = this;
		const chunkGraph = compilation.chunkGraph;
		const results = compilation.codeGenerationResults;
		if (results === undefined) return;
		/** @type {Map<Chunk, Set<string>>} */
		const namesBaked = new Map();
		this._namesBakedInto = namesBaked;
		/** @type {Map<string, Chunk>} */
		const chunksById = new Map();
		this._chunksByIdForFold = chunksById;
		for (const chunk of compilation.chunks) {
			if (chunk.id !== null) chunksById.set(String(chunk.id), chunk);
		}
		for (const chunk of compilation.chunks) {
			// One whose name does not move with its content has nothing to settle late.
			if (this._chunkNameIndependentOfContent(chunk)) continue;
			const demand = this._analyzableDemandOf(chunk, results, chunkGraph);
			if (demand === null) continue;
			if (demand.carriesFullHash) {
				this._chunksBakingFullHash.add(chunk);
				chunkGraph.attachFullHashModules(chunk, []);
			}
			if (demand.names.size > 0) namesBaked.set(chunk, demand.names);
		}
		// A late name makes the name it is baked into late too, and that one may be
		// baked further up - so this runs to a fixed point.
		let changed = true;
		while (changed) {
			changed = false;
			for (const [chunk, names] of namesBaked) {
				if (this._settlesLate(chunk)) continue;
				for (const id of names) {
					const other = chunksById.get(id);
					if (other === undefined || !this._settlesLate(other)) continue;
					chunkGraph.attachFullHashModules(chunk, []);
					changed = true;
					break;
				}
			}
		}
	}

	/**
	 * What the deferred pass will write into this chunk: whether any of it is built from
	 * the compilation hash, and which chunks it names. Read off what each module's code
	 * generation recorded beside its result, which the cache restores with it.
	 * @param {Chunk} chunk the chunk
	 * @param {CodeGenerationResults} results this compilation's generated code
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {{ carriesFullHash: boolean, names: Set<string> } | null} what it writes,
	 * or `null` where nothing is written
	 */
	_analyzableDemandOf(chunk, results, chunkGraph) {
		const modules = chunkGraph.getChunkModulesIterableBySourceType(
			chunk,
			JAVASCRIPT_TYPE
		);
		if (modules === undefined) return null;
		let carriesFullHash = false;
		/** @type {Set<string>} */
		const names = new Set();
		let found = false;
		for (const module of modules) {
			if (!results.has(module, chunk.runtime)) continue;
			const demand = results.getData(module, chunk.runtime, "analyzableDemand");
			if (demand === undefined) continue;
			found = true;
			if (demand.carriesFullHash) carriesFullHash = true;
			for (const name of demand.names) names.add(name);
		}
		return found ? { carriesFullHash, names } : null;
	}

	/**
	 * Whether everything in front of a chunk's filename is text the fold can account for.
	 * `literal` is already in the chunk's modules, and `undo` is the `../` depth of the
	 * asset it lands in, which `_chunkPlacement` reads off the filename template with the
	 * hashes neutralized - so both are known while that chunk is hashed. A public path or
	 * a template is not: it resolves against the compilation hash, which by then is still
	 * being built out of this very hash.
	 * @param {SpecifierPart[]} prefix what goes in front of the filename
	 * @param {Iterable<Chunk>} chunks the chunks the stand-in is written into
	 * @returns {boolean} true when the filename is all that is left to account for
	 */
	_foldsWholeName(prefix, chunks) {
		for (const [kind] of prefix) {
			if (kind === "literal") continue;
			if (kind !== "undo") return false;
			// An `undo` resolves to each asset's own depth, so every chunk it may land in
			// has to have one this can be sure of.
			for (const chunk of chunks) {
				if (this._chunkPlacement(chunk).undo === null) return false;
			}
		}
		return true;
	}

	/**
	 * Folds the names this chunk will have filled in by the deferred pass into its own
	 * hash, so a name taken from that hash already stands for the bytes the fill leaves
	 * behind - what lets a chunk named by `[chunkhash]`, or by `[contenthash]` with
	 * nothing to repair it afterwards, hold a baked reference at all. The same thing
	 * `RuntimeModule.dependentHash` does for the runtime form of the reference.
	 *
	 * Asked of every chunk whose name could move, and answered from the chunk graph
	 * rather than from what was generated: a module restored from the persistent cache
	 * carries a stand-in without being generated again. That over-counts a chunk whose
	 * reference kept the runtime form, which costs a hash that changes when it needn't -
	 * never a name that stays put while the bytes move.
	 * Memoized because `createHash` asks twice - once for `chunk.hash` and once for
	 * `chunk.contentHash` - and nothing an earlier chunk contributes moves between the
	 * two, while the walk behind the answer is over everything the chunk reaches.
	 * @param {Chunk} chunk the chunk being hashed
	 * @param {Hash} hash its hash
	 * @returns {void}
	 */
	_foldAnalyzableNames(chunk, hash) {
		// Nothing to bring back in line where the name does not move with the content,
		// and folding there would move hashes that are settled correctly today.
		if (this._chunkNameIndependentOfContent(chunk)) return;
		// A chunk baking the compilation hash is asked twice with different answers -
		// once before that hash exists and once in the round that follows it - so the
		// memo would hand back the first one.
		const bakesFullHash = this._bakesFullHash(chunk);
		// A chunk settling late is asked once in its normal round and again in that one,
		// where what it reads has moved on, so the memo would hand back the first answer.
		const late = bakesFullHash || this._settlesLate(chunk);
		let folded = late ? undefined : this._foldedAnalyzableNames.get(chunk);
		if (folded === undefined) {
			const { compilation } = this;
			const outputOptions = compilation.options.output;
			// Read back off what was generated: walking the graph would fold in whatever
			// the group reaches, moving a split chunk that references nothing.
			const named = this._namesBakedInto && this._namesBakedInto.get(chunk);
			/** @type {Set<Chunk>} */
			const reachable = new Set();
			for (const id of named || []) {
				const referenced =
					this._chunksByIdForFold && this._chunksByIdForFold.get(id);
				if (referenced !== undefined) reachable.add(referenced);
			}
			// Its own `../` depth, which an `undo` stand-in in it resolves to. Constant per
			// chunk, but the bytes still move with it, so the name has to as well.
			const { undo } = this._chunkPlacement(chunk);
			const names = [undo === null ? "" : undo];
			// What the fill will write in place of every compilation-hash stand-in. Read
			// here rather than folded in as text elsewhere, because this is the one round
			// where it exists before the name is taken.
			if (bakesFullHash && compilation.hash !== undefined) {
				names.push(compilation.hash);
			}
			for (const referenced of reachable) {
				if (!this._hashesBefore(referenced, chunk)) continue;
				let byType = this._analyzableAssetNames.get(referenced);
				if (byType === undefined) {
					byType = new Map();
					this._analyzableAssetNames.set(referenced, byType);
				}
				for (const [contentHashType, naming] of CHUNK_ASSET_NAMING) {
					// No hash of that type is no asset of that type, so nothing names one.
					if (referenced.contentHash[contentHashType] === undefined) continue;
					let name = byType.get(contentHashType);
					if (name === undefined) {
						// The very call the fill makes, so what is folded in is what lands
						// there - a filename function included, which resolves to a name here
						// either way. Settled once: the hash it reads is, by `_hashesBefore`.
						name = compilation.getPath(
							naming.template(referenced, outputOptions),
							{
								chunk: referenced,
								runtime: referenced.runtime,
								contentHashType
							}
						);
						byType.set(contentHashType, name);
					}
					names.push(name);
				}
			}
			folded = names.join("\n");
			if (!late) this._foldedAnalyzableNames.set(chunk, folded);
		}
		if (folded !== "") hash.update(folded);
	}

	/**
	 * Drops what the fold cached, once `createHash` is done and nothing reads it again.
	 * Replaced rather than emptied: a `WeakMap` has no `clear`.
	 * @returns {void}
	 */
	_releaseAnalyzableNameCaches() {
		this._foldedAnalyzableNames = new WeakMap();
		this._analyzableAssetNames = new WeakMap();
		this._namesBakedInto = undefined;
		this._chunksByIdForFold = undefined;
	}

	/**
	 * The chunks a reference emitted into `module` is written into - the assets a
	 * stand-in of ours would land in, and so the only ones a deferred fill could go
	 * stale in. Resolved through concatenation first: it may have absorbed the module
	 * that wrote the reference, and an absorbed one is in no chunk at all.
	 * @param {Module} module the module a reference is emitted into
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {Iterable<Chunk>} the chunks holding it
	 */
	_moduleChunks(module, chunkGraph) {
		return chunkGraph.getModuleChunksIterable(
			getConcatenatedModule().getChunkGraphModule(this.compilation, module)
		);
	}

	/**
	 * The `../` path back out of a public path that needs a base, which is where the
	 * chunk loader puts what it fetches. Reads nothing but `output`, so it is answered
	 * once: `""` where the path adds no depth, `null` where its shape is unknown.
	 * @returns {string | null} the path back out of it
	 */
	_publicPathClimb() {
		if (this._publicPathClimbText === undefined) {
			const shape = this._publicPathShape();
			const undo =
				shape === undefined
					? null
					: getUndoPath(
							`${shape}x`,
							this.compilation.options.output.path,
							true
						);
			this._publicPathClimbText = undo === "./" ? "" : undo;
		}
		return this._publicPathClimbText;
	}

	/**
	 * Where a literal emitted into a chunk is read from: the `../` path back to the
	 * output root, and whether the chunk loader fetched the chunk through
	 * `output.publicPath` - such a chunk sits one public path below the root the runtime
	 * resolves against, where an initial chunk the host fetched does not. Reads only the
	 * chunk, so it is memoized on it and shared by every module in it.
	 * @param {Chunk} chunk a chunk a reference is written into
	 * @returns {Placement} where a literal in it is read from
	 */
	_chunkPlacement(chunk) {
		const cached = this._placementByChunk.get(chunk);
		if (cached !== undefined) return cached;
		const { compilation } = this;
		const outputOptions = compilation.options.output;
		const shape = this._chunkNameShape(chunk);
		const chunkName =
			shape === null
				? null
				: compilation.getPath(shape, {
						chunk,
						runtime: chunk.runtime,
						contentHashType: JAVASCRIPT_TYPE
					});
		const placement = {
			// A name whose shape is unknown has an unknown depth, and the deferred pass
			// reads the real one off the asset it lands in.
			undo:
				chunkName === null
					? null
					: getUndoPath(chunkName, outputOptions.path, true),
			// A chunk in an initial group and an async one both is served at two urls,
			// one public path apart, so no one literal in it is right for both.
			loaded: chunk.isOnlyInitial() ? false : chunk.canBeInitial() ? null : true
		};
		this._placementByChunk.set(chunk, placement);
		return placement;
	}

	/**
	 * The chunk's filename with every hash neutralized, which is all the `../` depth
	 * needs - hashes are not settled when this is asked and sit in the basename anyway.
	 * A function is asked for the template it returns rather than handed to `getPath`,
	 * which would have to resolve a placeholder in it against a hash that does not exist
	 * yet; one that builds the name out of a hash itself gets a stand-in to build from.
	 * @param {Chunk} chunk the chunk
	 * @returns {string | null} the shape, or `null` where it cannot be known
	 */
	_chunkNameShape(chunk) {
		const template = JavascriptModulesPlugin.getChunkFilenameTemplate(
			chunk,
			this.compilation.options.output
		);
		if (typeof template === "string") {
			return template.replace(HASH_IN_FILENAME_GLOBAL, "x");
		}
		try {
			return probeTemplateName(
				template,
				chunk,
				JAVASCRIPT_TYPE,
				HASH_PROBE,
				true
			).replace(HASH_IN_FILENAME_GLOBAL, "x");
		} catch (_error) {
			// Nothing to report: the naming call is given strictly less than this probe, so
			// one that throws here fails the build where the name is actually needed.
			return null;
		}
	}

	/**
	 * The `../` path from a chunk's own asset back to the output root. Hashes are
	 * neutralized first: a runtime module is generated once to be hashed, before any
	 * hash exists, so resolving one there throws - and `RuntimeModule.updateHash`
	 * lets that throw fail the build rather than hashing it.
	 * @param {Chunk} chunk the chunk whose asset holds the reference
	 * @param {boolean} enforceRelative whether the answer keeps a leading `./`
	 * @returns {string} the path back to the output root
	 */
	chunkRootOutputDir(chunk, enforceRelative) {
		const shape = this._chunkNameShape(chunk);
		const name = this.compilation.getPath(
			shape === null
				? JavascriptModulesPlugin.getChunkFilenameTemplate(
						chunk,
						this.compilation.options.output
					)
				: shape,
			{ chunk, contentHashType: JAVASCRIPT_TYPE }
		);
		return getUndoPath(
			name,
			this.compilation.options.output.path,
			enforceRelative
		);
	}

	/**
	 * The one answer every chunk holding a reference agrees on, with either half `null`
	 * where they do not - then no one literal is right for all of them.
	 * @param {Module} module the module the reference is emitted into
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {Placement} where a literal in it is read from
	 */
	_modulePlacement(module, chunkGraph) {
		return this._placementOf(
			this._moduleChunks(module, chunkGraph),
			isHotModule(module)
		);
	}

	/**
	 * Whether each of these chunks is served one way - either the host fetched it or the
	 * loader did, not both. One that is both is at two urls a public path apart with no
	 * answer of its own, which no per-asset stand-in can supply.
	 * @param {Iterable<Chunk>} chunks the chunks a literal is written into
	 * @returns {boolean} true when each has an answer to give
	 */
	_eachChunkServedOneWay(chunks) {
		for (const chunk of chunks) {
			if (this._chunkPlacement(chunk).loaded === null) return false;
		}
		return true;
	}

	/**
	 * The one answer every chunk in `chunks` agrees on, with either half `null` where
	 * they do not - under HMR the update chunk, which re-runs the module, has a say too.
	 * @param {Iterable<Chunk>} chunks the chunks a literal is written into
	 * @param {boolean=} hot whether a hot update can re-run what is written
	 * @returns {Placement} where a literal in them is read from
	 */
	_placementOf(chunks, hot = false) {
		/** @type {Placement | undefined} */
		let first;
		/** @type {string | null} */
		let undo = null;
		/** @type {boolean | null} */
		let loaded = null;
		for (const chunk of chunks) {
			const own = this._chunkPlacement(chunk);
			const ownUndo =
				hot && own.undo !== null && own.undo !== this._hotUpdateUndo(chunk)
					? null
					: own.undo;
			if (first === undefined) {
				first = own;
				undo = ownUndo;
				loaded = own.loaded;
				continue;
			}
			if (undo !== ownUndo) undo = null;
			if (loaded !== own.loaded) loaded = null;
		}
		if (first === undefined) return NO_PLACEMENT;
		// A module in one chunk - nearly all of them - hands back what that chunk said,
		// so the common answer costs no object of its own.
		return undo === first.undo && loaded === first.loaded
			? first
			: { undo, loaded };
	}

	/**
	 * Static literal specifier (already quoted) for the `new URL(<here>, import.meta.url)`
	 * a worker or worklet entry chunk bakes to, or `null` to keep the runtime form. The
	 * gate and the build are asked together so every call site agrees on both - the
	 * `new Worker(...)` emit, and the resource hint `ResourceHintPlugin` spells for it.
	 * @param {string | undefined} overridePublicPath a `publicPath` set on the worker itself
	 * @param {Chunk} chunk the worker's entry chunk
	 * @param {Module} module the module the reference is emitted into
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {RuntimeSpec=} runtime the runtime the reference is emitted for
	 * @returns {string | null} a quoted literal, or `null` to fall back
	 */
	getAnalyzableWorkerUrl(
		overridePublicPath,
		chunk,
		module,
		chunkGraph,
		runtime
	) {
		// Without an id nothing can name the chunk in a stand-in.
		if (
			chunk.id === null ||
			!this.supportsAnalyzable("url", chunkGraph, module) ||
			this.classicWorkerBailout(module, runtime)
		) {
			return null;
		}
		// The worker's own wins; without one, the value the runtime settled on. Only the
		// configured one is a template, so only it is resolved as one, and an empty one
		// reads as none set, which is what `output.workerPublicPath` defaults to.
		let overridePrefix;
		if (overridePublicPath) {
			const resolved = this._resolvePublicPathPrefix(overridePublicPath);
			if (resolved === null) return null;
			const prefix = this._workerPrefixAgainstBase(
				overridePublicPath,
				resolved,
				module,
				runtime,
				chunk
			);
			if (prefix === null) return null;
			overridePrefix = prefix;
		} else {
			overridePrefix = this._foldedPublicPathPrefix(
				"url",
				chunkGraph,
				module,
				runtime
			);
		}
		return this._getAnalyzableChunkSpecifier(
			overridePrefix,
			chunk,
			module,
			chunkGraph
		);
	}

	/**
	 * Static literal specifier (already quoted) for a `new URL(<here>, import.meta.url)`
	 * or `import(<here>)` pointing at `chunk`'s JS file, or `null` when it can't be known
	 * statically - a content hash in the filename, or a dynamic/templated publicPath.
	 * @param {SpecifierPart[] | undefined} overridePrefix what goes in front of the
	 * filename, where it is not `output.publicPath`
	 * @param {Chunk} chunk the chunk to reference
	 * @param {Module | undefined} consumingModule the module the reference is emitted
	 * into, or `undefined` when `consumingChunks` names where it goes instead
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {Chunk[]=} consumingChunks the chunks the reference is written into, where
	 * they are known without a module to read them from
	 * @param {string=} sourceType which half of the chunk is named - its javascript by
	 * default, or its stylesheet
	 * @param {boolean=} hot whether a hot update can re-run what is written
	 * @returns {string | null} a JS string literal or expression, or `null` to fall back to the runtime form
	 */
	_getAnalyzableChunkSpecifier(
		overridePrefix,
		chunk,
		consumingModule,
		chunkGraph,
		consumingChunks,
		sourceType = JAVASCRIPT_TYPE,
		hot = isHotModule(consumingModule)
	) {
		const { compilation } = this;
		const outputOptions = compilation.options.output;
		const naming = CHUNK_ASSET_NAMING.get(sourceType);
		// Nothing here names this type's asset, so nothing can spell where it will be.
		if (naming === undefined) return null;
		const template = this._chunkAssetTemplate(chunk, sourceType);
		if (template === null) return null;
		// A hashed name is settled long after this code is generated, so a stand-in is
		// emitted and filled in once the hash exists.
		const deferred = template === undefined || HASH_IN_FILENAME.test(template);
		// An id names the chunk in the stand-in, and one nothing could resolve would
		// reach the bundle verbatim. The whole name is re-resolved later, so any hash
		// spelling is fine here; one of the two always names the destination.
		const chunks =
			consumingChunks ||
			this._moduleChunks(/** @type {Module} */ (consumingModule), chunkGraph);
		// An id names the chunk in the stand-in; `blockPromise` drops an id-less chunk
		// before asking, so the guard only keeps `null` out of a name.
		if (chunk.id === null) return null;
		// A runtime module is generated in its chunk's round of `createHash`, where a
		// hashed name settled earlier exists: spelled, so a hot update carries the new one.
		const settled =
			deferred &&
			template !== undefined &&
			this._hashedNamePresent(chunk, template, sourceType) &&
			this._namesBeforeAll(chunk, chunks);
		const canReserve = this._canDeferAnalyzableName(chunks);
		// A content-named consumer folds this name into its hash when it settles first;
		// what the fold cannot cover is repaired instead.
		const canFold = !canReserve && this._namesBeforeAll(chunk, chunks);
		// A specifier is read as a URL, so `%` in the name on disk is written `%25`.
		const filename =
			deferred && !settled
				? ""
				: toFileUrl(
						compilation.getPath(template, {
							chunk,
							// Matches what names the asset, or a placeholder resolved here would
							// not be the one on disk.
							runtime: chunk.runtime,
							contentHashType: sourceType
						})
					);
		/**
		 * @param {SpecifierPart[]} prefix what goes in front of the chunk's filename
		 * @returns {string} the specifier already quoted
		 */
		const specifier = (prefix) => {
			if (!deferred || settled) {
				const text = literalText(prefix);
				if (text !== null) {
					// The name is spelled as it is on disk, a reserved name in it included,
					// and so is one the prefix forms with it; the prefix's own are filled.
					const head = this._quoteRecorded(text).slice(0, -1);
					const name = escapeReservedNames(
						toJsStringLiteral(filename).slice(1),
						"\\u0040"
					);
					return spansReservedName(head, name)
						? `${head}\\u${name
								.charCodeAt(0)
								.toString(16)
								.padStart(4, "0")}${name.slice(1)}`
						: `${head}${name}`;
				}
			}
			const repair =
				!canReserve && !(canFold && this._foldsWholeName(prefix, chunks));
			return toJsStringLiteral(
				this._reserveAnalyzableSpecifier(
					this._markedForRepair(repair, [
						...prefix,
						// A settled name is carried as text: the fill would spell the same,
						// but only text of its own moves the runtime module's hash.
						settled
							? ["file", filename]
							: [naming.standIn, /** @type {ChunkId} */ (chunk.id)]
					])
				)
			);
		};
		// Compared against `undefined`: an empty prefix is one a reassignment can settle
		// on, and it puts nothing at all in front of the filename.
		if (overridePrefix !== undefined) return specifier(overridePrefix);
		const { publicPath } = outputOptions;
		if (publicPath === "auto") {
			const { undo } = this._placementOf(chunks, hot);
			if (undo !== null) return specifier([["literal", undo]]);
			// Different depths - no one `../` path is right for every asset the reference
			// lands in, so the deferred pass builds each asset's own.
			return specifier([["undo", ""]]);
		}
		const prefix = this._analyzablePathPrefix(
			consumingModule,
			chunkGraph,
			chunks,
			undefined,
			hot
		);
		return prefix === null ? null : specifier(prefix);
	}

	/**
	 * The template this chunk's asset of `sourceType` is named by: `undefined` where a
	 * function reads a hash, `null` where nothing here names that type or it answers nothing.
	 * @param {Chunk} chunk the chunk
	 * @param {string} sourceType which asset of the chunk
	 * @returns {string | undefined | null} the template
	 */
	_chunkAssetTemplate(chunk, sourceType) {
		const naming = CHUNK_ASSET_NAMING.get(sourceType);
		if (naming === undefined) return null;
		return this._resolveChunkFilenameTemplate(
			naming.template(chunk, this.compilation.options.output),
			chunk,
			sourceType
		);
	}

	/**
	 * The parts that go in front of a name so a literal read from the chunk holding it
	 * reaches what the runtime would. A public path needing no base is the whole answer.
	 * One that needs a base is read from the output root, so the `../` path back there
	 * comes first - and is the whole answer again where the chunk loader fetched this
	 * chunk through that same path, since climbing out of it only to spell it again
	 * names the place it started from. An entry `baseUri` sits between the two, so
	 * there both are written. Never asked of an `auto` public path, which is no path
	 * to walk back over.
	 * @param {Module | undefined} module the module the reference is emitted into
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {Iterable<Chunk>} chunks the chunks a stand-in would be written into
	 * @param {string=} relativeBase an entry `baseUri` read against the output root
	 * @param {boolean=} hot whether a hot update can re-run what is written
	 * @returns {SpecifierPart[] | null} the parts, or `null` having recorded why not
	 */
	_analyzablePathPrefix(
		module,
		chunkGraph,
		chunks,
		relativeBase,
		hot = isHotModule(module)
	) {
		const publicPath = /** @type {PublicPath} */ (
			this.compilation.options.output.publicPath
		);
		const shape = this._publicPathShape();
		if (shape === undefined) return null;
		const resolve = () => this._resolvePublicPathPrefix(publicPath);
		if (isBaseIndependent(shape)) return resolve();
		const { undo, loaded } = this._placementOf(chunks, hot);
		// What a chunk the loader fetched climbs back out of. One of no depth leaves
		// nothing to climb, and then both answers put the same text in front.
		const served = this._publicPathClimb();
		const climb =
			loaded === null ? (served === "" ? "" : null) : loaded ? served : "";
		/** @type {SpecifierPart[]} */
		const head = [undo === null ? ["undo", ""] : ["literal", undo]];
		if (climb === null) {
			// Each knows its own answer, so the fill asks per asset - where each has one,
			// and where nothing else goes between the two shapes.
			if (relativeBase !== undefined || !this._eachChunkServedOneWay(chunks)) {
				return this._analyzableBailout(module, SERVED_BAILOUT, null);
			}
			return [...head, ["unserved", ""]];
		}
		if (climb !== "" && relativeBase === undefined) return head;
		const resolved = resolve();
		if (resolved === null) return null;
		if (climb !== "") head.push(["literal", climb]);
		if (relativeBase !== undefined) head.push(["literal", relativeBase]);
		head.push(...rootedParts(resolved));
		return head;
	}

	/**
	 * What a public path puts in front of a filename, as the parts it is built from.
	 * A plain one is literal text. A templated one is resolved as far as code
	 * generation can, leaving the compilation hash it may carry as a stand-in exactly
	 * as `PublicPathRuntimeModule` resolves the same string once that hash exists - and
	 * a hash re-encoded to another digest, which no stand-in can carry, is handed to
	 * the deferred pass whole instead. A function is called for its value rather than
	 * read as a template, so one whose answer moves with the hash is called again there.
	 * @param {PublicPath} publicPath the configured public path
	 * @returns {SpecifierPart[] | null} the parts, or `null` when it cannot be known
	 */
	_resolvePublicPathPrefix(publicPath) {
		if (typeof publicPath === "function") {
			// One that answers nothing to a probe cannot be placed, absolute or not.
			if (this._publicPathShape() === undefined) return null;
			const resolved = this._resolveHashIndependent(
				publicPath,
				this._publicPathShape()
			);
			if (resolved !== null) return [["literal", resolved]];
			// Called again by the fill against the compilation hash, so what it answers
			// there is that hash by another name.
			return [["publicPath", ""]];
		}
		if (!publicPath.includes("[")) return [["literal", publicPath]];
		// A re-encoded digest cannot be spelled by a stand-in, so it stays a template.
		if (getTemplatedPathPlugin().usesFullHashDigest(publicPath)) {
			return [["template", publicPath]];
		}
		const literal = this.compilation.getPath(
			publicPath,
			this._deferredFullHashPathData()
		);
		return [["literal", literal]];
	}

	/**
	 * `output.publicPath` as the text it will have the shape of - a function's answer to
	 * a stand-in hash, which says whether it is absolute even when its value is not
	 * settled yet. `"auto"` reads as the empty string, which needs a base and so takes
	 * the path that needs no answer; a function that answers nothing says nothing about
	 * its shape either, and nothing may be built on it.
	 * @returns {string | undefined} the shape of the public path
	 */
	_publicPathShape() {
		if (this._publicPathShapeText === undefined) {
			const { publicPath } = this.compilation.options.output;
			if (typeof publicPath !== "function") {
				this._publicPathShapeText = publicPath === "auto" ? "" : publicPath;
			} else {
				try {
					this._publicPathShapeText = this.compilation.getPath(publicPath, {
						hash: HASH_PROBE
					});
				} catch (_error) {
					this._publicPathShapeText = false;
				}
			}
		}
		return this._publicPathShapeText === false
			? undefined
			: this._publicPathShapeText;
	}

	/**
	 * A path built by a function, resolved to the value it will have - or `null` when
	 * it moves with the compilation hash, which code generation does not know.
	 * @param {TemplatePathFn} fn the function
	 * @param {string | undefined} value its answer to the first probe, or `undefined`
	 * when it answered nothing
	 * @returns {string | null} the settled value, or `null` when it is hash-dependent
	 */
	_resolveHashIndependent(fn, value) {
		// The shape is this function's answer to the first probe, already taken and
		// memoized, so only the second one is new here.
		if (value === undefined) return null;
		try {
			return this.compilation.getPath(fn, { hash: HASH_PROBE_ALTERNATE }) ===
				value
				? value
				: null;
		} catch (_error) {
			// One that needs more than a hash can't be resolved here.
			return null;
		}
	}

	/**
	 * Static literal specifier (already quoted) for a `new URL(<here>, import.meta.url)`
	 * pointing at an emitted file - an asset, or a wasm binary. The base is the asset the
	 * reference sits in; the runtime form resolves against the output root instead, so a
	 * public path that needs a base is put behind the `../` path back to that root rather
	 * than baked as the whole prefix.
	 * @param {Module} module the module the reference is emitted into
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {SpecifierPart[]} file the emitted file's name, relative to the output root
	 * @param {boolean} bakePublicPath whether the public path belongs in the literal
	 * @param {string=} relativeBase an entry `baseUri` the runtime reads against the
	 * chunk, so it belongs between the path back to the output root and the public path
	 * @returns {string | null} a quoted literal, or `null` to fall back
	 */
	_getAnalyzableFileSpecifier(
		module,
		chunkGraph,
		file,
		bakePublicPath,
		relativeBase
	) {
		const { publicPath } = this.compilation.options.output;
		const chunks = this._moduleChunks(module, chunkGraph);
		if (bakePublicPath && publicPath !== "auto") {
			const prefix = this._analyzablePathPrefix(
				module,
				chunkGraph,
				chunks,
				relativeBase
			);
			if (prefix === null) return null;
			return this._specifierOf([...prefix, ...file], chunks);
		}
		// No public path to place it against, so the `../` path back to the output root
		// is the whole prefix. Different depths - no one is right for every asset the
		// reference is emitted into, so the deferred pass builds each asset's own.
		const { undo } = this._modulePlacement(module, chunkGraph);
		/** @type {SpecifierPart[]} */
		const parts = [undo === null ? ["undo", ""] : ["literal", undo]];
		if (relativeBase !== undefined) parts.push(["literal", relativeBase]);
		parts.push(...file);
		return this._specifierOf(parts, chunks);
	}

	/**
	 * Static `new URL(<file>, import.meta.url)` for every stylesheet a runtime can load,
	 * keyed by chunk id, or `null` when they have to keep the runtime
	 * `publicPath + getChunkCssFilename(id)` form. Both the runtime module reading them
	 * and the plugin declaring what it needs ask this, so the two always agree. The
	 * runtime hands an absolute url string to `link.href`, and so does this - the browser
	 * resolves the element against the document, which is not where the chunk sits, and
	 * the loader reads the url as text either way.
	 * @param {Chunk} runtimeChunk the chunk holding the stylesheet loader
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {ReadOnlyRuntimeRequirements} runtimeRequirements what that chunk needs
	 * @param {Module=} consumingModule the runtime module, where one exists to report against
	 * @returns {Map<ChunkId, string> | null} the urls, or `null` to keep the runtime form
	 */
	analyzableCssChunkUrls(
		runtimeChunk,
		chunkGraph,
		runtimeRequirements,
		consumingModule
	) {
		const { chunkHasCss } = getCssModulesPlugin();
		// An initial stylesheet is already in the document, but the hot path re-loads it
		// by id like any other, so it needs a url here too.
		const reachable = new Set([
			...runtimeChunk.getAllReferencedChunks(),
			...runtimeChunk.getAllInitialChunks()
		]);
		/** @type {Chunk[]} */
		const chunks = [];
		for (const chunk of reachable) {
			if (chunkHasCss(chunk, chunkGraph)) chunks.push(chunk);
		}
		return this._analyzableChunkUrls(
			chunks,
			chunkGraph,
			consumingModule,
			[runtimeChunk],
			CSS_TYPE,
			runtimeRequirements
		);
	}

	/**
	 * Static `new URL(<file>, import.meta.url).href` for every javascript chunk a
	 * runtime can hint at with `<link rel="prefetch"/"modulepreload">`, keyed by chunk
	 * id, or `null` when they have to keep the runtime
	 * `publicPath + getChunkScriptFilename(id)` form. Both the runtime module reading
	 * them and the plugin declaring what it needs ask this, so the two always agree.
	 * @param {Chunk} runtimeChunk the chunk holding the hint handlers
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {ReadOnlyRuntimeRequirements} runtimeRequirements what that chunk needs
	 * @param {Module=} consumingModule the runtime module, where one exists to report against
	 * @returns {Map<ChunkId, string> | null} the urls, or `null` to keep the runtime form
	 */
	analyzableChunkScriptUrls(
		runtimeChunk,
		chunkGraph,
		runtimeRequirements,
		consumingModule
	) {
		// Only a child some order names reaches a handler. Every order counts, not the
		// two that reach javascript today: an unknown one costs bytes, not a missing url.
		const orders = runtimeChunk.getChildIdsByOrdersMap(
			chunkGraph,
			true,
			JavascriptModulesPlugin.chunkHasJs
		);
		/** @type {Set<ChunkId>} */
		const hinted = new Set();
		for (const byParent of Object.values(orders)) {
			for (const ids of Object.values(byParent)) {
				for (const id of ids) hinted.add(id);
			}
		}
		/** @type {Chunk[]} */
		const chunks = [];
		for (const chunk of runtimeChunk.getAllReferencedChunks()) {
			if (hinted.has(/** @type {ChunkId} */ (chunk.id))) chunks.push(chunk);
		}
		return this._analyzableChunkUrls(
			chunks,
			chunkGraph,
			consumingModule,
			[runtimeChunk],
			JAVASCRIPT_TYPE,
			runtimeRequirements
		);
	}

	/**
	 * Why no chunk import of this build can be a native `import()`, read from the
	 * output configuration alone, or `null` when nothing in it rules one out.
	 * @returns {string | null} the reason
	 */
	_chunkImportOutputReason() {
		const { chunkFormat, importFunctionName } = this.compilation.options.output;
		if (chunkFormat !== "module") {
			return `output.chunkFormat is ${JSON.stringify(
				chunkFormat
			)}, so chunks are not read through a native import()`;
		}
		if (importFunctionName !== "import") {
			return `output.importFunctionName is ${JSON.stringify(
				importFunctionName
			)}, so the call site is not a native import()`;
		}
		return null;
	}

	/**
	 * Records that this runtime reads its chunks some way other than a native
	 * `import()`, so no literal can name what it loads. Recorded on the entries that
	 * chose it, which is where the setting behind it lives.
	 * @param {Chunk} chunk the runtime chunk
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {void}
	 */
	reportChunkImportBailout(chunk, chunkGraph) {
		if (!this.compilation.options.output.module) return;
		const entryOptions = chunk.getEntryOptions();
		const chunkLoading =
			entryOptions && entryOptions.chunkLoading !== undefined
				? entryOptions.chunkLoading
				: this.compilation.options.output.chunkLoading;
		if (chunkLoading === "import") return;
		const subject = entryOptions && entryOptions.worker ? "worker" : "runtime";
		const reason = `this ${subject} loads its chunks with ${JSON.stringify(
			chunkLoading
		)}, not "import"`;
		for (const module of chunkGraph.getChunkEntryModulesIterable(chunk)) {
			this._analyzableBailout(module, reason, false);
		}
	}

	/**
	 * The chunks this loader can be handed an id for: the ones held by a group outside
	 * the initial wave, which is what an `import()` or a context map turns into an id.
	 * @param {Chunk} runtimeChunk the chunk holding the chunk loader
	 * @returns {Set<Chunk>} the chunks reachable from here through a non-initial group
	 */
	_loadableChunks(runtimeChunk) {
		const queue = new Set(runtimeChunk.groupsIterable);
		/** @type {Set<Chunk>} */
		const chunks = new Set();
		for (const group of queue) {
			if (!group.isInitial()) {
				for (const chunk of group.chunks) chunks.add(chunk);
			}
			for (const child of group.childrenIterable) queue.add(child);
		}
		return chunks;
	}

	/**
	 * Whether the loader still needs to build a url from a chunk id, which is the case
	 * for a chunk it can be asked for that `analyzableChunkImports` leaves unnamed: one
	 * carrying a runtime of its own, or one a second entrypoint has at startup.
	 * @param {Chunk} runtimeChunk the chunk holding the chunk loader
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {boolean} true when an id the map does not hold can reach the loader
	 */
	chunkImportsNeedRuntimeUrl(runtimeChunk, chunkGraph) {
		const installed = new Set(runtimeChunk.getAllInitialChunks());
		for (const chunk of this._loadableChunks(runtimeChunk)) {
			if (chunk === runtimeChunk) continue;
			if (!chunk.hasRuntime() && !installed.has(chunk)) continue;
			if (JavascriptModulesPlugin.chunkHasJs(chunk, chunkGraph)) return true;
		}
		return false;
	}

	/**
	 * A literal `import()` specifier for every javascript chunk a runtime loads on
	 * demand, keyed by chunk id, or `null` when one of them cannot be named here. The
	 * map is written into the runtime chunk rather than at each import site, so a
	 * hashed chunk name reaches no module that imports it.
	 * @param {Chunk} runtimeChunk the chunk holding the chunk loader
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {ReadOnlyRuntimeRequirements} runtimeRequirements what that chunk needs
	 * @param {Module=} consumingModule the runtime module, where one exists to report against
	 * @returns {Map<ChunkId, string> | null} the specifiers, or `null` to keep the runtime form
	 */
	analyzableChunkImports(
		runtimeChunk,
		chunkGraph,
		runtimeRequirements,
		consumingModule
	) {
		// The runtime names the scope `__webpack_public_path__` belongs to, so the
		// answer holds whether or not a runtime module is there to ask about.
		if (
			!this.supportsAnalyzable(
				"import",
				chunkGraph,
				consumingModule,
				runtimeChunk.runtime
			)
		) {
			return null;
		}
		// An initial chunk and one carrying a runtime are both reached by a static
		// import, so naming either here would only make two hashes chase each other.
		const installed = new Set(runtimeChunk.getAllInitialChunks());
		/** @type {Chunk[]} */
		const chunks = [];
		for (const chunk of runtimeChunk.getAllReferencedChunks()) {
			if (
				chunk === runtimeChunk ||
				chunk.hasRuntime() ||
				installed.has(chunk) ||
				!JavascriptModulesPlugin.chunkHasJs(chunk, chunkGraph)
			) {
				continue;
			}
			chunks.push(chunk);
		}
		const specifiers = this._analyzableChunkSpecifiers(
			chunks,
			chunkGraph,
			consumingModule,
			[runtimeChunk],
			JAVASCRIPT_TYPE,
			runtimeRequirements,
			// Reassigned in this runtime and settled, so the specifier spells the value
			// the slot holds rather than the one it was configured with.
			this._foldedPublicPathPrefix(
				"import",
				chunkGraph,
				consumingModule,
				runtimeChunk.runtime
			)
		);
		if (specifiers === null) return null;
		for (const [id, specifier] of specifiers) {
			// A bare specifier is a package name, so spell it relative the way the
			// runtime form's `.p + <file>` would have resolved it.
			if (!RESOLVABLE_SPECIFIER_REGEXP.test(specifier.slice(1))) {
				specifiers.set(id, `"./${specifier.slice(1)}`);
			}
		}
		return specifiers;
	}

	/**
	 * The urls of one asset of each of `chunks`, written out so they can be read by
	 * chunk id, or `null` as soon as one of them cannot be named here.
	 * @param {Iterable<Chunk>} chunks the chunks whose asset is wanted
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {Module | undefined} consumingModule the runtime module, where one exists to report against
	 * @param {Chunk[]} consumingChunks the chunks the urls are written into
	 * @param {string} sourceType which asset of each chunk to name
	 * @param {ReadOnlyRuntimeRequirements} runtimeRequirements what the runtime chunk needs
	 * @returns {Map<ChunkId, string> | null} the urls, or `null` to keep the runtime form
	 */
	_analyzableChunkUrls(
		chunks,
		chunkGraph,
		consumingModule,
		consumingChunks,
		sourceType,
		runtimeRequirements
	) {
		if (!this.supportsAnalyzable("url-runtime", chunkGraph, consumingModule)) {
			return null;
		}
		const urls = this._analyzableChunkSpecifiers(
			chunks,
			chunkGraph,
			consumingModule,
			consumingChunks,
			sourceType,
			runtimeRequirements,
			this._foldedPublicPathPrefix("url-runtime", chunkGraph, consumingModule)
		);
		if (urls === null) return null;
		for (const [id, specifier] of urls) {
			urls.set(id, `${this.importMetaUrl(specifier)}.href`);
		}
		return urls;
	}

	/**
	 * The quoted specifier naming one asset of each of `chunks`, keyed by chunk id, or
	 * `null` as soon as one of them cannot be named here. What the name is read against
	 * is the caller's: a url resolves it, an `import()` hands it to the loader.
	 * @param {Iterable<Chunk>} chunks the chunks whose asset is wanted
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {Module | undefined} consumingModule the runtime module, where one exists to report against
	 * @param {Chunk[]} consumingChunks the chunks the specifiers are written into
	 * @param {string} sourceType which asset of each chunk to name
	 * @param {ReadOnlyRuntimeRequirements} runtimeRequirements what the runtime chunk needs
	 * @param {SpecifierPart[]=} overridePrefix what goes in front of each filename,
	 * where it is not `output.publicPath`
	 * @returns {Map<ChunkId, string> | null} the specifiers, or `null` to keep the runtime form
	 */
	_analyzableChunkSpecifiers(
		chunks,
		chunkGraph,
		consumingModule,
		consumingChunks,
		sourceType,
		runtimeRequirements,
		overridePrefix
	) {
		// A hot update re-ships the runtime module only when its own code changes, so
		// each name has to be text nothing but an id joining or leaving the map can move.
		const hot = runtimeRequirements.has(
			RuntimeGlobals.hmrDownloadUpdateHandlers
		);
		/** @type {Map<ChunkId, string>} */
		const specifiers = new Map();
		for (const chunk of chunks) {
			if (chunk.id === null) continue;
			const specifier = this._getAnalyzableChunkSpecifier(
				overridePrefix,
				chunk,
				consumingModule,
				chunkGraph,
				consumingChunks,
				sourceType,
				hot
			);
			if (specifier === null) return null;
			if (hot && !this._carriedUnderHot(specifier, chunk, sourceType)) {
				return this._analyzableBailout(consumingModule, HOT_NAME_BAILOUT, null);
			}
			specifiers.set(chunk.id, specifier);
		}
		return specifiers.size > 0 ? specifiers : null;
	}

	/**
	 * Whether a url written under HMR reaches a runtime already running: spelled here,
	 * or filled in from the chunk's own file name and the depth the asset is read from,
	 * both of which the hot update that follows a rebuild brings with the module.
	 * @param {string} specifier the specifier already quoted
	 * @param {Chunk} chunk the chunk it names
	 * @param {string} sourceType which asset of the chunk it names
	 * @returns {boolean} true when a running runtime is given the name this build gives
	 */
	_carriedUnderHot(specifier, chunk, sourceType) {
		const match = ANALYZABLE_TOKEN_PAYLOAD.exec(specifier);
		if (match === null) return true;
		const parts = RuntimeTemplate._readAnalyzableSpecifier(match[1]);
		if (parts === null) return false;
		for (const [kind, value] of parts) {
			if (kind === "undo" || kind === "file") continue;
			if (kind === "literal" && !this._hasReservedFullHash(String(value))) {
				continue;
			}
			// An update brings the chunk's own file name and the depth it is read from,
			// so a fill reading anything else of this build is lost on the way.
			if (!CHUNK_SPECIFIER_PART_KINDS.has(kind)) return false;
		}
		// Nothing names this type's asset, so the fill has no name to put here either.
		return typeof this._chunkAssetTemplate(chunk, sourceType) === "string";
	}

	/**
	 * The `../` path from a chunk's hot update file, which re-runs its modules, back to
	 * the output root. Hashes are neutralized; the chunk's own id may add a directory.
	 * @param {Chunk} chunk the chunk being updated
	 * @returns {string} the path back to the output root
	 */
	_hotUpdateUndo(chunk) {
		const cached = this._hotUpdateUndoByChunk.get(chunk);
		if (cached !== undefined) return cached;
		const outputOptions = this.compilation.options.output;
		if (this._hotUpdateShapeText === undefined) {
			this._hotUpdateShapeText = outputOptions.hotUpdateChunkFilename.replace(
				HASH_IN_FILENAME_GLOBAL,
				"x"
			);
		}
		const undo = getUndoPath(
			this.compilation.getPath(this._hotUpdateShapeText, { chunk }),
			outputOptions.path,
			true
		);
		this._hotUpdateUndoByChunk.set(chunk, undo);
		return undo;
	}

	/**
	 * Static `new URL(<file>, import.meta.url)` for the binary emitted for an async wasm
	 * module. Only called when `supportsAnalyzable("wasm")` holds.
	 * @param {Module} module the async wasm module
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {RuntimeRequirements} runtimeRequirements runtime requirements
	 * @returns {string} expression evaluating to the binary's URL
	 */
	getAnalyzableWasmUrl(module, chunkGraph, runtime, runtimeRequirements) {
		const { compilation } = this;
		const template = this.compilation.options.output.webassemblyModuleFilename;
		// The module's own hash and id are settled here, the compilation's is not - and
		// a placeholder nothing answers is left in the name, so what comes back is either
		// the final name or a template carrying only `[fullhash]`, with `%` as `%25` for a URL.
		const filename = toFileUrl(
			compilation.getPath(template, {
				module,
				runtime,
				chunkGraph
			})
		);
		const fetches = this._wasmModuleFetches(module, chunkGraph);
		// Asked by the runtime the loader belongs to, as the gate was: every binary in it
		// is addressed the same way, whichever module the reference sits in.
		const folded = fetches
			? this.settledPublicPath("wasm", chunkGraph, undefined, runtime)
			: undefined;
		if (folded !== undefined) {
			return this.importMetaUrl(
				this._specifierOf(
					[
						["literal", folded],
						[filename.includes("[") ? "template" : "literal", filename]
					],
					this._moduleChunks(module, chunkGraph)
				)
			);
		}
		// Only a fetched binary carries the public path: `readFile` addresses it relative
		// to the chunk anyway. One needing a base is spelled as an asset url is.
		const specifier = this._getAnalyzableFileSpecifier(
			module,
			chunkGraph,
			[[filename.includes("[") ? "template" : "literal", filename]],
			fetches
		);
		if (specifier !== null) return this.importMetaUrl(specifier);
		// No bundler follows a concatenation, but this still sheds the module id and
		// hash the runtime form would need.
		runtimeRequirements.add(RuntimeGlobals.publicPath);
		return this.importMetaUrl(
			`${RuntimeGlobals.publicPath} + ${this._quoteRecorded(
				toFileUrl(
					compilation.getPath(template, {
						module,
						runtime,
						chunkGraph,
						...this._deferredFullHashPathData()
					})
				)
			)}`
		);
	}

	/**
	 * The chunk filename template as a plain string. A function is called twice, with
	 * a different stand-in hash each time; disagreeing answers mean the name depends on
	 * a hash, which is not knowable during code generation, so it is left to the
	 * deferred pass to ask again once the hashes are settled.
	 * @param {ChunkFilenameTemplate} filenameTemplate the configured template
	 * @param {Chunk} chunk the chunk being referenced
	 * @param {string} contentHashType which of the chunk's hashes the name reads
	 * @returns {string | undefined | null} the template, `undefined` to defer, or
	 * `null` to fall back
	 */
	_resolveChunkFilenameTemplate(filenameTemplate, chunk, contentHashType) {
		if (typeof filenameTemplate === "string") return filenameTemplate;
		try {
			// Everything the naming call is given except the hashes, so only a hash can
			// make the two answers differ.
			const template = probeTemplateName(
				filenameTemplate,
				chunk,
				contentHashType,
				HASH_PROBE,
				true
			);
			const probe = probeTemplateName(
				filenameTemplate,
				chunk,
				contentHashType,
				HASH_PROBE_ALTERNATE,
				false
			);
			return template === probe ? template : undefined;
		} catch (_error) {
			// Nothing to report: the probe is given strictly more than the naming call,
			// so one that throws here throws there too and fails the build regardless.
			return null;
		}
	}

	/**
	 * Whether `module`'s binary is read through `fetch`, the one loader the public path
	 * reaches. Asked of its runtimes, not its chunks: only an entry names a loader.
	 * @param {Module} module the async wasm module
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {boolean} true when every runtime reaching it fetches
	 */
	_wasmModuleFetches(module, chunkGraph) {
		const { onlyFetching } = this._wasmGroups();
		let placed = false;
		for (const moduleRuntime of chunkGraph.getModuleRuntimes(module)) {
			for (const group of this._wasmGroupsOf(moduleRuntime)) {
				placed = true;
				if (!onlyFetching.get(group)) return false;
			}
		}
		// In no runtime at all nothing named a loader, so `output` answers.
		return placed || this.compilation.options.output.wasmLoading === "fetch";
	}

	/**
	 * Whether every binary `runtime`'s loader serves is read through `fetch`. Asked
	 * where no module is named, and groups already union the runtimes sharing one.
	 * @param {RuntimeSpec=} runtime the runtime the loader belongs to
	 * @returns {boolean} true when nothing it serves is read another way
	 */
	_wasmRuntimeFetches(runtime) {
		const { onlyFetching } = this._wasmGroups();
		let placed = false;
		for (const group of this._wasmGroupsOf(runtime)) {
			placed = true;
			if (!onlyFetching.get(group)) return false;
		}
		return placed || this.compilation.options.output.wasmLoading === "fetch";
	}

	/**
	 * The loader a chunk's WebAssembly is read with. An entry names one, and every
	 * other chunk of the runtime is served by the one its entry asked for - so one
	 * that is no entry answers with what `output` says.
	 * @param {Chunk} chunk the chunk
	 * @returns {WasmLoading} the loader it is served by
	 */
	_chunkWasmLoading(chunk) {
		const entryOptions = chunk.getEntryOptions();
		return entryOptions && entryOptions.wasmLoading !== undefined
			? entryOptions.wasmLoading
			: this.compilation.options.output.wasmLoading;
	}

	/**
	 * Async module factory.
	 * @param {object} options options
	 * @param {AsyncDependenciesBlock} options.block the async block
	 * @param {ChunkGraph} options.chunkGraph the chunk graph
	 * @param {RuntimeRequirements} options.runtimeRequirements if set, will be filled with runtime requirements
	 * @param {string=} options.request request string used originally
	 * @param {Module=} options.originModule the module the factory is emitted into
	 * @returns {string} expression
	 */
	asyncModuleFactory({
		block,
		chunkGraph,
		runtimeRequirements,
		request,
		originModule
	}) {
		const dep = block.dependencies[0];
		const module = chunkGraph.moduleGraph.getModule(dep);
		const ensureChunk = this.blockPromise({
			block,
			message: "",
			chunkGraph,
			runtimeRequirements,
			originModule
		});
		const factory = this.returningFunction(
			this.moduleRaw({
				module,
				chunkGraph,
				request,
				runtimeRequirements
			})
		);
		return this.returningFunction(
			ensureChunk.startsWith("Promise.resolve(")
				? factory
				: `${ensureChunk}.then(${this.returningFunction(factory)})`
		);
	}

	/**
	 * Sync module factory.
	 * @param {object} options options
	 * @param {Dependency} options.dependency the dependency
	 * @param {ChunkGraph} options.chunkGraph the chunk graph
	 * @param {RuntimeRequirements} options.runtimeRequirements if set, will be filled with runtime requirements
	 * @param {string=} options.request request string used originally
	 * @returns {string} expression
	 */
	syncModuleFactory({ dependency, chunkGraph, runtimeRequirements, request }) {
		const module = chunkGraph.moduleGraph.getModule(dependency);
		const factory = this.returningFunction(
			this.moduleRaw({
				module,
				chunkGraph,
				request,
				runtimeRequirements
			})
		);
		return this.returningFunction(factory);
	}

	/**
	 * @param {object} options options
	 * @param {Module} options.module the module the body belongs to
	 * @param {boolean} options.needModule whether the body reads `module`
	 * @param {boolean} options.needExports whether the body reads `exports`
	 * @param {boolean} options.needRequire whether the body reads `__webpack_require__`
	 * @param {boolean} options.needThisAsExports whether the body reads `this` as exports
	 * @param {boolean=} options.shorthand render as a method shorthand, without the `function` keyword
	 * @returns {string} the header, ending with the opening brace
	 */
	moduleFactoryFnHeader({
		module,
		needModule,
		needExports,
		needRequire,
		needThisAsExports,
		shorthand = false
	}) {
		/** @type {string[]} */
		const args = [];
		if (needExports || needRequire || needModule) {
			args.push(
				needModule
					? module.moduleArgument
					: `__unused_webpack_${module.moduleArgument}`
			);
		}
		if (needExports || needRequire) {
			args.push(
				needExports
					? module.exportsArgument
					: `__unused_webpack_${module.exportsArgument}`
			);
		}
		if (needRequire) args.push(RuntimeGlobals.require);
		const parameters = args.join(", ");
		if (shorthand) return `(${parameters}) {`;
		if (!needThisAsExports && this.supportsArrowFunction()) {
			return `(${parameters}) => {`;
		}
		return `function(${parameters}) {`;
	}

	/**
	 * Define es module flag statement.
	 * @param {object} options options
	 * @param {string} options.exportsArgument the name of the exports object
	 * @param {RuntimeRequirements} options.runtimeRequirements if set, will be filled with runtime requirements
	 * @returns {string} statement
	 */
	defineEsModuleFlagStatement({ exportsArgument, runtimeRequirements }) {
		runtimeRequirements.add(RuntimeGlobals.makeNamespaceObject);
		runtimeRequirements.add(RuntimeGlobals.exports);
		return `${RuntimeGlobals.makeNamespaceObject}(${exportsArgument});\n`;
	}

	/**
	 * Reserves a name only the deferred pass can spell, as a stand-in that looks like a
	 * relative specifier so the code around it needs no special case. It carries what it
	 * resolves to rather than an index into per-build state - a module restored from the
	 * persistent cache is never generated again.
	 * @param {SpecifierPart[]} parts what the stand-in resolves to, in order
	 * @returns {string} the stand-in to emit
	 */
	_reserveAnalyzableSpecifier(parts) {
		this._recordAnalyzableDemand(parts, false);
		return `${ANALYZABLE_TOKEN_PREFIX}${encodeAnalyzablePayload(
			JSON.stringify(parts)
		)}@@`;
	}

	/**
	 * Whether text still carries a compilation-hash stand-in, so nothing may be resolved
	 * against it here - the fill would land inside an already-resolved result.
	 * @param {string} value text that may carry one
	 * @returns {boolean} true when one is present
	 */
	_hasReservedFullHash(value) {
		return value.includes(FULL_HASH_TOKEN_PREFIX);
	}

	/**
	 * `getPath` data that leaves every compilation-hash placeholder as a stand-in while
	 * the rest of the name resolves.
	 * @returns {typeof DEFERRED_FULL_HASH_PATH_DATA} the path data
	 */
	_deferredFullHashPathData() {
		return DEFERRED_FULL_HASH_PATH_DATA;
	}

	/**
	 * Fills in the names reserved during code generation, once the hashes they are built
	 * from exist: a chunk's own filename, and the compilation hash inside any other
	 * emitted asset's. Replaces in place so the asset keeps its mappings, and runs before
	 * anything reads it - `RealContentHashPlugin` still repairs each rewritten chunk's own
	 * name later. Registered wherever `output.module` is read, since nothing reserves a
	 * stand-in without it - a reservation cannot arrange this itself, as a module restored
	 * from the cache carries one without being generated again.
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	static fillReservedNames(compiler) {
		compiler.hooks.compilation.tap(PASS_NAME, (compilation) => {
			const cache = compilation.getCache(PASS_NAME);
			// Code generation is over, so what carries the compilation hash is settled and
			// each such chunk can be moved into the round that follows that hash.
			compilation.hooks.beforeHash.tap(PASS_NAME, () => {
				compilation.runtimeTemplate._markChunksSettlingLate();
			});
			// Reaches both `chunk.hash` and `chunk.contentHash.javascript`, the two a
			// filled-in name can leave behind.
			JavascriptModulesPlugin.getCompilationHooks(compilation).chunkHash.tap(
				PASS_NAME,
				(chunk, hash) => {
					compilation.runtimeTemplate._foldAnalyzableNames(chunk, hash);
				}
			);
			// Nothing past hashing reads what the fold cached, and it holds a name per
			// edge between chunks, so it is dropped rather than kept until seal.
			compilation.hooks.afterHash.tap(PASS_NAME, () => {
				compilation.runtimeTemplate._releaseAnalyzableNameCaches();
			});
			compilation.hooks.processAssets.tapPromise(
				{
					name: PASS_NAME,
					// Before source maps are written and before a minifier runs, since both
					// read the asset and a stand-in differs in length from what replaces it.
					// Every hash it reads is settled: `createHash` precedes every stage.
					stage: getCompilation().PROCESS_ASSETS_STAGE_DERIVED
				},
				async () => {
					// Nothing generated, restored or reserved a stand-in, so no asset is read.
					if (!compilation.runtimeTemplate._hasAnalyzableDemand) return;
					const outputOptions = compilation.options.output;
					const fullHash = compilation.hash;
					// The assets a stand-in landed in whose hashed name has to be brought
					// back in line, which `RealContentHashPlugin` then does.
					/** @type {Set<string>} */
					const repairedAssets = new Set();
					/** @type {Map<string, Chunk> | undefined} */
					let chunksById;
					/** @type {Map<string, Chunk> | undefined} */
					let chunkByAsset;
					/** @type {string | undefined} */
					let publicPathText;
					// One value for the whole pass, however many stand-ins read it.
					const resolvedPublicPath = () => {
						if (publicPathText === undefined) {
							publicPathText = compilation.getPath(
								outputOptions.publicPath || "",
								{}
							);
						}
						return publicPathText;
					};
					/**
					 * @param {string} name an emitted asset's name
					 * @returns {Chunk | undefined} the chunk it was emitted for
					 */
					const chunkOf = (name) => {
						if (chunkByAsset === undefined) {
							chunkByAsset = new Map();
							for (const chunk of compilation.chunks) {
								for (const file of chunk.files) chunkByAsset.set(file, chunk);
							}
						}
						return chunkByAsset.get(name);
					};
					/**
					 * @param {string} value text that may carry compilation-hash stand-ins
					 * @returns {string} the text with each of them filled in
					 */
					const fillFullHash = (value) => {
						if (fullHash === undefined) return value;
						FULL_HASH_TOKEN_REGEXP.lastIndex = 0;
						return value.replace(
							FULL_HASH_TOKEN_REGEXP,
							/**
							 * @param {string} _match the whole stand-in
							 * @param {string | undefined} length requested hash length
							 * @returns {string} the compilation hash, sliced to the length
							 */
							(_match, length) =>
								length === undefined
									? fullHash
									: fullHash.slice(0, Number(length))
						);
					};
					/**
					 * @param {string} payload the encoded half of a stand-in
					 * @param {string} assetName name of the asset the stand-in sits in
					 * @returns {string | null} the specifier, or `null` if unresolvable
					 */
					const resolve = (payload, assetName) => {
						const parts = RuntimeTemplate._readAnalyzableSpecifier(payload);
						if (parts === null) return null;
						/** @type {string | undefined} */
						let base;
						let specifier = "";
						for (const [kind, value] of parts) {
							if (kind === "repair") {
								repairedAssets.add(assetName);
							} else if (kind === "base") {
								base = /** @type {string} */ (value);
							} else if (kind === "literal") {
								// a literal part may still carry a stand-in of its own
								specifier += fillFullHash(/** @type {string} */ (value));
							} else if (kind === "file") {
								// a chunk's name as it is on disk, a stand-in it spells kept
								specifier += value;
							} else if (kind === "undo") {
								specifier += getUndoPath(assetName, outputOptions.path, true);
							} else if (kind === "template") {
								specifier += fillFullHash(
									compilation.getPath(/** @type {string} */ (value), {})
								);
							} else if (kind === "publicPath") {
								specifier += fillFullHash(resolvedPublicPath());
							} else if (kind === "unserved") {
								const holder = chunkOf(assetName);
								if (holder === undefined) return null;
								// Only an asset the host fetched needs the public path put in
								// front. One the loader fetched already sits under it, and the
								// `../` ahead of this walked back to exactly there.
								if (
									compilation.runtimeTemplate._chunkPlacement(holder).loaded ===
									false
								) {
									const path = resolvedPublicPath();
									// The `../` already reached the root this is read from.
									specifier += fillFullHash(
										path.startsWith("./") ? path.slice(2) : path
									);
								}
							} else {
								const naming = CHUNK_ASSET_NAMING_BY_STAND_IN.get(kind);
								// Nothing reserves a kind this pass cannot spell, so one arriving
								// here was written by something else and names no asset of ours.
								if (naming === undefined) return null;
								if (chunksById === undefined) {
									chunksById = new Map();
									for (const chunk of compilation.chunks) {
										if (chunk.id !== null) {
											chunksById.set(String(chunk.id), chunk);
										}
									}
								}
								const chunk = chunksById.get(String(value));
								if (chunk === undefined) return null;
								specifier += toFileUrl(
									compilation.getPath(
										naming.template(chunk, outputOptions),
										// Matches what names the asset, or a placeholder resolved here would
										// not be the one on disk.
										{
											chunk,
											runtime: chunk.runtime,
											contentHashType: naming.contentHashType
										}
									)
								);
							}
						}
						if (base !== undefined) {
							// An entry base replaces the output root, so the rest is read against it
							// here exactly as the runtime would have read it against `.b`.
							try {
								return new URL(specifier, base).href;
							} catch (_error) {
								return null;
							}
						}
						// A bare specifier is a package name, so make it explicitly relative the way
						// the chunk loader does. A chunk's file name is used as it is named on
						// disk, so a stand-in its name spells is left as text.
						return RESOLVABLE_SPECIFIER_REGEXP.test(specifier)
							? specifier
							: `./${specifier}`;
					};
					/** @type {{ name: string, source: Source, replacements: Replacement[] }[]} */
					const tasks = [];

					for (const name of Object.keys(compilation.assets)) {
						const source = compilation.assets[name];
						const content = source.source();
						if (typeof content !== "string") continue;
						ANALYZABLE_TOKEN_REGEXP.lastIndex = 0;
						FULL_HASH_TOKEN_REGEXP.lastIndex = 0;
						const hasChunkToken = ANALYZABLE_TOKEN_REGEXP.test(content);
						const hasFullHashToken =
							fullHash !== undefined && FULL_HASH_TOKEN_REGEXP.test(content);
						if (!hasChunkToken && !hasFullHashToken) continue;
						/** @type {Replacement[]} */
						const replacements = [];
						/**
						 * @param {RegExp} pattern what to look for
						 * @param {(match: string, group: string) => string | null} fill what to put there
						 * @param {boolean} wholeLiteral true when only a whole string literal is one
						 * @returns {void}
						 */
						const collect = (pattern, fill, wholeLiteral) => {
							// Its own instance: `fill` may run the shared one over what it
							// returns, and a `replace` there would rewind this scan.
							const regexp = new RegExp(pattern.source, pattern.flags);
							/** @type {RegExpExecArray | null} */
							let match;
							while ((match = regexp.exec(content)) !== null) {
								if (
									wholeLiteral &&
									!isWholeStringLiteral(
										content,
										match.index,
										match.index + match[0].length
									)
								) {
									continue;
								}
								const value = fill(match[0], match[1]);
								if (value === null) continue;
								replacements.push([
									match.index,
									match.index + match[0].length - 1,
									value
								]);
							}
						};
						if (hasChunkToken) {
							collect(
								ANALYZABLE_TOKEN_REGEXP,
								(_match, payload) => {
									const specifier = resolve(payload, name);
									// it sits inside the double quotes of a string literal, so
									// JSON's escapes cover a line terminator there too
									return specifier === null
										? null
										: JSON.stringify(specifier)
												.slice(1, -1)
												.replace(STRING_LITERAL_QUOTE_REGEXP, "\\$&");
								},
								true
							);
						}
						if (hasFullHashToken) {
							collect(
								FULL_HASH_TOKEN_REGEXP,
								(match) => fillFullHash(match),
								false
							);
						}
						if (replacements.length === 0) continue;

						tasks.push({ name, source, replacements });
					}
					compilation.runtimeTemplate._analyzableRepairedAssets =
						repairedAssets;
					if (tasks.length === 0) return;

					await Promise.all(
						tasks.map(async ({ name, source, replacements }) => {
							const replaced = await cache.providePromise(
								name,
								cache.mergeEtags(
									cache.getLazyHashedEtag(source),
									JSON.stringify(replacements)
								),
								() => {
									const replacedSource = new ReplaceSource(source);
									for (const [start, end, value] of replacements) {
										replacedSource.replace(start, end, value);
									}
									return new CachedSource(replacedSource);
								}
							);
							compilation.updateAsset(name, replaced);
						})
					);
				}
			);
		});
	}

	/**
	 * Reads back what `_reserveAnalyzableSpecifier` wrote. Source of our own can spell the
	 * token too, so nothing about a payload is given and every shape it does not produce
	 * is refused rather than reached for.
	 * @param {string} payload the encoded half of a stand-in
	 * @returns {SpecifierPart[] | null} what it resolves to, or `null` if unreadable
	 */
	static _readAnalyzableSpecifier(payload) {
		const text = Buffer.from(
			payload.replace(/-/g, "+").replace(/_/g, "/"),
			"base64"
		).toString();
		// Only the exact encoding `_reserveAnalyzableSpecifier` writes is read, so
		// stray characters or bytes that are not UTF-8 never decode to a payload.
		if (encodeAnalyzablePayload(text) !== payload) return null;
		/** @type {JsonValue} */
		let decoded;
		try {
			decoded = JSON.parse(text);
		} catch (_error) {
			return null;
		}
		if (!Array.isArray(decoded)) return null;
		for (const part of decoded) {
			if (!Array.isArray(part) || part.length !== 2) return null;
			if (!SPECIFIER_PART_KINDS.has(/** @type {string} */ (part[0]))) {
				return null;
			}
			// Only a chunk id may be a number; the rest are read as text.
			if (
				typeof part[1] !== "string" &&
				(!CHUNK_SPECIFIER_PART_KINDS.has(/** @type {string} */ (part[0])) ||
					typeof part[1] !== "number")
			) {
				return null;
			}
		}
		return /** @type {SpecifierPart[]} */ (decoded);
	}
}

module.exports = RuntimeTemplate;
