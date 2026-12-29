/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { SyncBailHook } = require("tapable");
const {
	CachedSource,
	ConcatSource,
	ReplaceSource
} = require("webpack-sources");
const { ImportPhaseUtils } = require("../dependencies/core/ImportPhase");
const {
	callsReceiverFree
} = require("../dependencies/helpers/referencedExports");
const Dependency = require("../graph/Dependency");
const { UsageState } = require("../graph/ExportsInfo");
const isDependencyKind = require("../graph/isDependencyKind");
const JavascriptParser = require("../javascript/JavascriptParser");
const {
	analyzeScope,
	analyzeScopeLog
} = require("../javascript/ScopeAnalyzer");
const { isIdentifierChar } = require("../javascript/syntax-tokenizer");
const Module = require("../module/Module");
const {
	JAVASCRIPT_TYPE,
	JAVASCRIPT_TYPES
} = require("../module/ModuleSourceTypeConstants");
const { JAVASCRIPT_MODULE_TYPE_ESM } = require("../module/ModuleTypeConstants");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const Template = require("../template/Template");
const { equals } = require("../util/ArrayHelpers");
const { someInIterable } = require("../util/IterableHelpers");
const LazySet = require("../util/LazySet");
const { getBuildDiagnostics } = require("../util/buildDiagnostics");
const {
	compareModulesByFullName,
	concatComparators
} = require("../util/comparators");
const {
	RESERVED_NAMES,
	addScopeSymbols,
	findNewName,
	getAllReferences,
	getUsedNamesInScopeInfo,
	isCommonJsConcatenationEnabled
} = require("../util/concatenate");
const createHash = require("../util/createHash");
const createHooksRegistry = require("../util/createHooksRegistry");
const { makePathsRelative } = require("../util/identifier");
const makeSerializable = require("../util/makeSerializable");
const memoize = require("../util/memoize");
const {
	defineOwnProtoProperty,
	expandShorthandProperty,
	propertyAccess,
	propertyName
} = require("../util/property");
const {
	filterRuntime,
	getRuntimeKey,
	intersectRuntime,
	mergeRuntimeCondition,
	mergeRuntimeConditionNonFalse,
	runtimeConditionToString,
	subtractRuntimeCondition
} = require("../util/runtime");
const ConcatenationScope = require("./ConcatenationScope");
const { isExportInlined, isInlinedUsedName } = require("./InlineExports");

const getDeferredRuntime = memoize(() =>
	require("../runtime/MakeDeferredNamespaceObjectRuntime")
);
const getLinkedImportInitFragment = memoize(() =>
	require("../esm/LinkedImportInitFragment")
);
const getLinkedBindings = memoize(() => require("../esm/linkedBindings"));
const getPackedScopeLog = memoize(() =>
	require("../javascript/PackedScopeLog")
);
const getAsCloneable = memoize(() => require("../worker/protocol").asCloneable);
const getScopeLog = memoize(
	() => require("../javascript/syntax-parser").ScopeLog
);
const getJavascriptParserPath = memoize(() =>
	require.resolve("../javascript/JavascriptParser")
);

/**
 * @typedef {object} ScopeBatch
 * @property {(code: string, options: ScopeParseOptions) => Promise<ScopeLogData | null>} add queues a scope parse
 * @property {() => void} flush sends what is queued
 */

/** Generated code a scope-parse job carries at most, in characters */
const SCOPE_BATCH_SIZE = 256 * 1024;

/**
 * Queues scope parses and sends them to threads in batches: one message per
 * module would cost the main thread more than the parse it saves.
 * @param {WorkerPool} workerPool the pool
 * @returns {ScopeBatch} the batch
 */
const createScopeBatch = (workerPool) => {
	/** @type {[string, ScopeParseOptions][]} */
	let items = [];
	/** @type {((value: ScopeLogData | null) => void)[]} */
	let resolvers = [];
	/** @type {((err: Error) => void)[]} */
	let rejecters = [];
	let size = 0;
	const flush = () => {
		if (items.length === 0) return;
		const sent = resolvers;
		const failed = rejecters;
		workerPool
			.run(getJavascriptParserPath(), "parseScopesBatch", [
				getAsCloneable()(items)
			])
			.then(
				(replies) => {
					const list = /** @type {(ScopeLogData | null)[]} */ (replies);
					for (let i = 0; i < sent.length; i++) sent[i](list[i]);
				},
				(err) => {
					for (const reject of failed) reject(err);
				}
			);
		items = [];
		resolvers = [];
		rejecters = [];
		size = 0;
	};
	return {
		add: (code, options) =>
			new Promise((resolve, reject) => {
				items.push([code, options]);
				resolvers.push(resolve);
				rejecters.push(reject);
				size += code.length;
				if (size >= SCOPE_BATCH_SIZE) flush();
			}),
		flush
	};
};
const getSyntaxParser = memoize(() => require("../javascript/syntax").parser);

/** @import { OutputNormalized } from "../../declarations/WebpackOptions.js" */
/** @import { ScopeLogData, ScopeParseOptions } from "../javascript/JavascriptParser.js" */
/** @import WorkerPool from "../worker/WorkerPool.js" */
/** @import { Source } from "webpack-sources" */
/** @import ESMExportImportedSpecifierDependency from "../dependencies/esm/ESMExportImportedSpecifierDependency.js" */
/**
 * @import {
 * 	WebpackOptionsNormalizedWithDefaults as WebpackOptions
 * } from "../config/defaults.js"
 */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import { ChunkId } from "../graph/Chunk.js" */
/** @import CodeGenerationResults from "../module/CodeGenerationResults.js" */
/** @import Compilation, { DependencyConstructor, FileSystemDependencies } from "../Compilation.js" */
/** @import { UpdateHashContext } from "../graph/Dependency.js" */
/** @import ESMImportDependency from "../dependencies/esm/ESMImportDependency.js" */
/** @import DependencyTemplates from "../template/DependencyTemplates.js" */
/** @typedef {InstanceType<typeof import("../graph/ExportsInfo.js").ExportInfo>} ExportInfo */
/**
 * @import {
 * 	BuildCallback,
 * 	BuildInfo,
 * 	ModuleState,
 * 	BuildMeta,
 * 	ExportsType,
 * 	CodeGenerationContext,
 * 	CodeGenerationResultData,
 * 	CodeGenerationResult,
 * 	LibIdentOptions,
 * 	Built,
 * 	LibIdent,
 * 	NameForCondition,
 * 	ReadOnlyRuntimeRequirements,
 * 	RuntimeRequirements,
 * 	SourceTypes,
 * 	ModuleKinds
 * } from "../module/Module.js"
 */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/**
 * @import ModuleGraphConnection, {
 * 	ConnectionState
 * } from "../graph/ModuleGraphConnection.js"
 */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import { ResolverWithOptions } from "../resolve/ResolverFactory.js" */
/** @import RuntimeTemplate from "../template/RuntimeTemplate.js" */
/**
 * @import {
 * 	JavascriptModuleBuildInfo,
 * 	JavascriptModuleBuildMeta
 * } from "../javascript/JavascriptModule.js"
 */
/** @import { ChunkRenderContext } from "../javascript/JavascriptModulesPlugin.js" */
/** @import { Scope, Reference, ScopeAnalysis, ScopeIdentifier } from "../javascript/ScopeAnalyzer.js" */
/**
 * @import {
 * 	ObjectDeserializerContext
 * } from "../serialization/ObjectMiddleware.js"
 */
/** @import Hash, { HashFunction } from "../util/Hash.js" */
/** @import { UsedNames, UsedNamesInScopeInfo } from "../util/concatenate.js" */
/** @import { InputFileSystem } from "../fs/fs.js" */
/** @import { AssociatedObjectForCache } from "../util/identifier.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */
/** @import { LinkedBinding } from "../esm/linkedBindings.js" */
/** @import InitFragment from "../template/InitFragment.js" */
/** @import { Comparator } from "../util/comparators.js" */
/** @import ESMImportSpecifierDependency from "../dependencies/esm/ESMImportSpecifierDependency.js" */

/**
 * What modules outside a linked scope read of one of its members.
 * @typedef {object} LinkedDemand
 * @property {boolean} namespace whether one reads the namespace object
 * @property {Set<string> | true} names the exports read by name, or true for any
 */

const IDENTIFIER_SCAN_REGEXP = /[$A-Za-z_][\w$]*/g;
const IDENTIFIER_SCAN_WHITESPACE = new Set([" ", "\t", "\n", "\r"]);

/**
 * Whether the `.` at `index` may end a line comment, as in `// docs.`, rather
 * than start a property access on the next line.
 * @param {string} code generated code
 * @param {number} index position of the `.`
 * @returns {boolean} whether a `//` comes before it on its line
 */
const endsLineComment = (code, index) => {
	const lineStart =
		Math.max(code.lastIndexOf("\n", index), code.lastIndexOf("\r", index)) + 1;
	const slash = code.indexOf("//", lineStart);
	return slash !== -1 && slash < index;
};

/**
 * Finds every identifier a generated source could resolve against the enclosing
 * concatenation scope. Property names are skipped; string and comment contents
 * are not, which only over-reserves.
 * @param {Source} source generated source
 * @returns {ReadonlySet<string>} identifier names
 */
const findIdentifiers = (source) => {
	const code = source.source().toString();
	/** @type {Set<string>} */
	const result = new Set();
	IDENTIFIER_SCAN_REGEXP.lastIndex = 0;
	let match = IDENTIFIER_SCAN_REGEXP.exec(code);
	while (match !== null) {
		let i = match.index - 1;
		let newline = false;
		while (i >= 0 && IDENTIFIER_SCAN_WHITESPACE.has(code[i])) {
			if (code[i] === "\n" || code[i] === "\r") newline = true;
			i--;
		}
		// `a.b` can't bind to the outer scope, but the `b` of `...b` can
		if (
			!(i >= 0 && code[i] === ".") ||
			code[i - 1] === "." ||
			(newline && endsLineComment(code, i))
		) {
			result.add(match[0]);
		}
		match = IDENTIFIER_SCAN_REGEXP.exec(code);
	}
	return result;
};

/**
 * Finds the module reference identifiers not followed by the "._" that
 * `createModuleReference` appends, so linking replaces only their name.
 * @param {string} code generated code the references were parsed from
 * @param {Reference[]} references free references of the code
 * @returns {Set<number> | undefined} where each such identifier starts, undefined when there is none
 */
const findBareReferenceStarts = (code, references) => {
	/** @type {Set<number> | undefined} */
	let result;
	for (const reference of references) {
		const { name, start, end } = reference.identifier;
		if (!ConcatenationScope.isModuleReference(name)) continue;
		// a source `._in` is a longer property name, not the appended "._"
		if (code.startsWith("._", end)) {
			const next = code.codePointAt(end + 2);
			if (
				next === undefined ||
				(next !== 92 && !isIdentifierChar(next, true))
			) {
				continue;
			}
		}
		if (result === undefined) result = new Set();
		result.add(start);
	}
	return result;
};

/**
 * Returns the inclusive end of the text a module reference identifier replaces:
 * the identifier plus the appended "._", or the identifier alone without it.
 * @param {ConcatenatedModuleInfo} info module info holding the identifier
 * @param {ScopeIdentifier} identifier the identifier
 * @returns {number} inclusive end of the replaced text
 */
const replacedReferenceEnd = (info, identifier) =>
	info.bareReferenceStarts !== undefined &&
	info.bareReferenceStarts.has(identifier.start)
		? identifier.end - 1
		: identifier.end + 1;

/** @typedef {RawBinding | SymbolBinding} Binding */

/** @typedef {string[]} ExportName */

/**
 * @typedef {object} RawBinding
 * @property {ModuleInfo} info
 * @property {string} rawName
 * @property {string=} comment
 * @property {ExportName} ids
 * @property {ExportName} exportName
 * @property {boolean=} accessorCall the raw name is the wrapper accessor call itself, so it binds looser than the identifier it replaces
 */

/**
 * @typedef {object} SymbolBinding
 * @property {ConcatenatedModuleInfo} info
 * @property {string} name
 * @property {string=} comment
 * @property {ExportName} ids
 * @property {ExportName} exportName
 */

/** @typedef {ConcatenatedModuleInfo | ExternalModuleInfo} ModuleInfo */
/** @typedef {ConcatenatedModuleInfo | ExternalModuleInfo | ReferenceToModuleInfo} ModuleInfoOrReference */

/** @typedef {Map<string, string>} ExportMap */

/**
 * @typedef {object} ConcatenatedModuleInfo
 * @property {"concatenated"} type
 * @property {boolean} wrapped the body renders inside the lazy CJS wrapper with real module/exports instead of being scope-hoisted into the shared scope
 * @property {boolean} eager a wrapped body reached by an eager import edge, so its accessor is called at its own slot in evaluation order
 * @property {Module} module
 * @property {number} index
 * @property {Set<number> | undefined} shorthandIdentifierStarts where each shorthand property's identifier starts
 * @property {Set<number> | undefined} bareReferenceStarts where each module reference identifier that lacks the appended "._" starts
 * @property {Source | undefined} internalSource
 * @property {ReplaceSource | undefined} source
 * @property {InitFragment<ChunkRenderContext>[]=} chunkInitFragments
 * @property {ReadOnlyRuntimeRequirements | undefined} runtimeRequirements
 * @property {Scope | undefined} globalScope
 * @property {Reference[] | undefined} unresolvedReferences the module's free references
 * @property {Scope | undefined} moduleScope
 * @property {Map<string, string>} internalNames
 * @property {ExportMap | undefined} exportMap
 * @property {ExportMap | undefined} rawExportMap
 * @property {string=} namespaceExportSymbol
 * @property {string | undefined} namespaceFnName name of the lazy wrapper accessor function (calling it evaluates the module and returns its exports)
 * @property {string | undefined} namespaceObjectName
 * @property {string | undefined} escapeNamespaceObjectName decoupled namespace object that keeps original export names when the exports are mangled
 * @property {ConcatenationScope | undefined} concatenationScope
 * @property {boolean} interopNamespaceObjectUsed "default-with-named" namespace
 * @property {string | undefined} interopNamespaceObjectName "default-with-named" namespace
 * @property {boolean} interopNamespaceObject2Used "default-only" namespace
 * @property {string | undefined} interopNamespaceObject2Name "default-only" namespace
 * @property {boolean} interopDefaultAccessUsed runtime namespace object that detects "__esModule"
 * @property {string | undefined} interopDefaultAccessName runtime namespace object that detects "__esModule"
 * @property {ExportsType=} exportsTypeStrict memoized getExportsType(strict=true)
 * @property {ExportsType=} exportsTypeNonStrict memoized getExportsType(strict=false)
 * @property {InitLayout | undefined} initLayout where a member of a linked scope run in an init function moves its code
 * @property {string | undefined} initName the init function of a member of a linked scope, which each importer calls where its import stands
 */

/**
 * @typedef {object} ExternalModuleInfo
 * @property {"external"} type
 * @property {boolean} wrapped the module's `require()` call is deferred behind an accessor instead of running at its own slot; unlike a wrapped concatenated member there is no body and no CJS wrapper, so any external may be wrapped
 * @property {boolean} eager a wrapped module reached by an eager import edge, so its accessor is called at its own slot in evaluation order
 * @property {Module} module
 * @property {RuntimeSpec | boolean} runtimeCondition
 * @property {NonDeferAccess} nonDeferAccess
 * @property {number} index
 * @property {string | undefined} name module.exports / harmony namespace object
 * @property {string | undefined} namespaceFnName lazy module accessor
 * @property {string | undefined} escapeNamespaceObjectName decoupled namespace object that keeps original export names when the exports are mangled
 * @property {string | undefined} deferredName deferred module.exports / harmony namespace object
 * @property {boolean} deferred the module is deferred at least once
 * @property {boolean} deferredNamespaceObjectUsed deferred namespace object that being used in a not-analyzable way so it must be materialized
 * @property {string | undefined} deferredNamespaceObjectName deferred namespace object that being used in a not-analyzable way so it must be materialized
 * @property {boolean} specNamespaceObjectUsed an import reads the spec namespace object the module hands out
 * @property {boolean} uncachedAccessUsed a `require()` call reaches the wrapped accessor, which then skips its cache
 * @property {boolean} cachedAccessUsed any other reference reaches the wrapped accessor, which then caches the module's exports
 * @property {boolean} interopNamespaceObjectUsed "default-with-named" namespace
 * @property {string | undefined} interopNamespaceObjectName "default-with-named" namespace
 * @property {boolean} interopNamespaceObject2Used "default-only" namespace
 * @property {string | undefined} interopNamespaceObject2Name "default-only" namespace
 * @property {boolean} interopDefaultAccessUsed runtime namespace object that detects "__esModule"
 * @property {string | undefined} interopDefaultAccessName runtime namespace object that detects "__esModule"
 * @property {ExportsType=} exportsTypeStrict memoized getExportsType(strict=true)
 * @property {ExportsType=} exportsTypeNonStrict memoized getExportsType(strict=false)
 * @property {Map<string, string> | undefined} linkedImports the exported name of each binding referenced from a module linked across chunks, which the chunk imports natively
 */

/**
 * @typedef {object} ReferenceToModuleInfo
 * @property {"reference"} type
 * @property {RuntimeSpec | boolean} runtimeCondition
 * @property {NonDeferAccess} nonDeferAccess
 * @property {ModuleInfo} target
 */

/**
 * @template T
 * @template {keyof T} K
 * @param {K} property property
 * @param {(a: T[K], b: T[K]) => 0 | 1 | -1} comparator comparator
 * @returns {Comparator<T>} comparator
 */

const createComparator = (property, comparator) => (a, b) =>
	comparator(a[property], b[property]);

/**
 * @param {number} a a
 * @param {number} b b
 * @returns {0 | 1 | -1} result
 */
const compareNumbers = (a, b) => {
	if (Number.isNaN(a)) {
		if (!Number.isNaN(b)) {
			return 1;
		}
	} else {
		if (Number.isNaN(b)) {
			return -1;
		}
		if (a !== b) {
			return a < b ? -1 : 1;
		}
	}
	return 0;
};

/** @typedef {{ connection: ModuleGraphConnection, sourceOrder: number, rangeStart: number | undefined, dependencyIndex: number, defer?: boolean }} OrderedReference */

/** @type {Comparator<OrderedReference>} */
const bySourceOrder = createComparator("sourceOrder", compareNumbers);
/** @type {Comparator<OrderedReference>} */
const byRangeStart = createComparator(
	"rangeStart",
	// a reference without a range compares as equal to any other
	/** @type {(a: number | undefined, b: number | undefined) => 0 | 1 | -1} */ (
		compareNumbers
	)
);
/** @type {Comparator<OrderedReference>} */
const byDependencyIndex = createComparator("dependencyIndex", compareNumbers);

/**
 * @param {Iterable<string>} iterable iterable object
 * @returns {string} joined iterable object
 */
const joinIterableWithComma = (iterable) => {
	// This is more performant than Array.from().join(", ")
	// as it doesn't create an array
	let str = "";
	let first = true;
	for (const item of iterable) {
		if (first) {
			first = false;
		} else {
			str += ", ";
		}
		str += item;
	}
	return str;
};

/**
 * Where a module run in an init function moves its code: function declarations stay at the top level, the rest runs in the init function.
 * @typedef {object} InitLayout
 * @property {number} length the length of the module's generated code
 * @property {[number, number][]} functions where each top-level function declaration starts and ends, in source order
 * @property {Set<string>} functionNames the names those declare, which need no hoisted `var`
 * @property {[number, number, string][]} edits the start, inclusive end and replacement of each edit turning a declaration the init function would scope into an assignment
 * @property {[number, number, string][]} classes where each top-level class declaration starts and ends, and the name it declares
 */

/**
 * Returns where a module run in an init function moves its code, read from the module's freshly parsed program.
 * @param {number} program the program node
 * @param {number} length the length of the generated code
 * @returns {InitLayout} the layout
 */
const collectInitLayout = (program, length) => {
	const { A, Field, NodeType, Part } = getSyntaxParser();
	/** @type {InitLayout} */
	const layout = {
		length,
		functions: [],
		functionNames: new Set(),
		edits: [],
		classes: []
	};
	/** @type {Set<number>} */
	const topLevel = new Set();
	const count = A.fieldCount(Field.body, program);
	for (let i = 0; i < count; i++) topLevel.add(A.field(i, Field.body, program));
	// a `var` in a loop head stays an assignment there, without parentheses
	/** @type {Set<number>} */
	const heads = new Set();
	A.findNode(program, (node) => {
		const type = A.type(node);
		switch (type) {
			case NodeType.FunctionDeclaration: {
				if (topLevel.has(node)) {
					layout.functions.push([A.start(node), A.end(node)]);
					// generated code names a default export's function
					layout.functionNames.add(A.name(A.field(0, Field.id, node)));
				}
				return false;
			}
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
			case NodeType.StaticBlock:
				return false;
			case NodeType.ForStatement:
			case NodeType.ForInStatement:
			case NodeType.ForOfStatement: {
				const head = A.field(
					0,
					type === NodeType.ForStatement ? Field.init : Field.left,
					node
				);
				if (head !== 0) heads.add(head);
				return undefined;
			}
			case NodeType.VariableDeclaration: {
				const kind = /** @type {string} */ (A.textOf(Part.kind, node));
				// only `var` reaches the module scope from a block or loop head;
				// concatenation keeps a module with a top-level `using` out
				if (kind !== "var" && !topLevel.has(node)) return undefined;
				const start = A.start(node);
				if (heads.has(node)) {
					layout.edits.push([start, start + kind.length - 1, ""]);
					return undefined;
				}
				layout.edits.push([start, start + kind.length - 1, "void ("]);
				const last = A.field(
					A.fieldCount(Field.declarations, node) - 1,
					Field.declarations,
					node
				);
				const end = A.end(last);
				// a declaration ended by ASI gets a `;`, so a following `[` or `(`
				// doesn't continue the expression; one with its own `;` keeps it
				layout.edits.push([end, end - 1, A.end(node) > end ? ")" : ");"]);
				return undefined;
			}
			case NodeType.ClassDeclaration: {
				if (topLevel.has(node)) {
					layout.classes.push([
						A.start(node),
						A.end(node),
						A.name(A.field(0, Field.id, node))
					]);
				}
				return undefined;
			}
		}
		return undefined;
	});
	return layout;
};

/**
 * Renders the getter definitions object, adding a `__proto__` getter as an own property.
 * @param {string[]} definitions rendered `\n  key: getter` entries
 * @param {string | undefined} protoGetter getter of a `__proto__` export left out of the literal
 * @returns {string} object expression
 */
const renderGetterDefinitions = (definitions, protoGetter) => {
	const literal = `{${definitions.join(",")}\n}`;
	return protoGetter === undefined
		? literal
		: defineOwnProtoProperty(literal, protoGetter);
};

/**
 * Returns the local name a concatenation binds an export of a module linked across chunks to, and records the native import its chunk needs.
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @param {ExternalModuleInfo} info the linked module's info
 * @param {LinkedBinding} linkedBinding where the module is linked
 * @param {string} usedName the export's used name, or "" for the namespace object
 * @returns {string} the local name
 */
const getLinkedReference = (runtimeTemplate, info, linkedBinding, usedName) => {
	const { getLinkedBindingName, getLinkedExportName } = getLinkedBindings();
	const name = getLinkedBindingName(
		runtimeTemplate.compilation.chunkGraph,
		linkedBinding,
		usedName
	);
	if (info.linkedImports === undefined) info.linkedImports = new Map();
	info.linkedImports.set(
		name,
		getLinkedExportName(linkedBinding.index, usedName)
	);
	return name;
};

/**
 * Tells whether the output is an ESM library, which another bundler may consume and tree-shake.
 * @param {OutputNormalized} outputOptions the output options
 * @returns {boolean} true when the output is ESM and a `module` library type is enabled
 */
const isEsmLibraryOutput = (outputOptions) => {
	if (!outputOptions.module) return false;
	const types = outputOptions.enabledLibraryTypes;
	return (
		types !== undefined &&
		(types.includes("module") || types.includes("modern-module"))
	);
};

/**
 * Returns the property descriptor a linked scope's namespace object defines an export with, as `.d` would.
 * @param {string} key the property key
 * @param {string} getter the getter function
 * @returns {string} the descriptor property, led by a newline
 */
const renderLinkedNamespaceProperty = (key, getter) =>
	// a computed `__proto__` key defines a property instead of setting the prototype
	`\n  ${
		key === "__proto__" ? '["__proto__"]' : propertyName(key)
	}: { enumerable: true, get: ${getter} }`;

/**
 * Returns the declaration of a namespace object with what `.r` and `.d` would define inlined, for a linked scope or an ESM library.
 * @param {string} name the namespace object's name
 * @param {string[]} properties the descriptor properties
 * @param {boolean | undefined} symbol whether the environment supports `Symbol`
 * @param {boolean=} pure whether to mark it pure, so a bundler consuming the output drops it when unread
 * @returns {string} the declaration
 */
const renderLinkedNamespaceObject = (name, properties, symbol, pure) =>
	`var ${name} = ${pure ? "/*#__PURE__*/ " : ""}Object.defineProperties({}, {${[
		...properties,
		// `.r` sets the tag only where `Symbol` exists
		...(symbol ? ['\n  [Symbol.toStringTag]: { value: "Module" }'] : []),
		"\n  __esModule: { value: true }"
	].join(",")}
});
`;

/** @typedef {boolean} NonDeferAccess */

/**
 * @param {NonDeferAccess} a a
 * @param {NonDeferAccess} b b
 * @returns {NonDeferAccess} merged
 */
const mergeNonDeferAccess = (a, b) => a || b;

/**
 * @param {NonDeferAccess} a first
 * @param {NonDeferAccess} b second
 * @returns {NonDeferAccess} first - second
 */
const subtractNonDeferAccess = (a, b) => a && !b;

/**
 * @typedef {object} ImportSlot
 * @property {number} sourceOrder the source order of the import
 * @property {number} slot the slot in the concatenation list the import starts at
 */

/**
 * @typedef {object} ConcatenationEntry
 * @property {"concatenated" | "external"} type
 * @property {boolean} wrapped evaluation is deferred behind an accessor: a "concatenated" entry renders its body inside the lazy CJS wrapper instead of being scope-hoisted, an "external" entry only defers its `require()` call
 * @property {Module} module
 * @property {RuntimeSpec | boolean} runtimeCondition
 * @property {NonDeferAccess} nonDeferAccess
 * @property {ImportSlot[]=} importSlots where each import of a module with exports only the runtime knows starts, in source order
 */

/**
 * Whether a member runs inside the lazy CJS wrapper or is scope-hoisted. Only a
 * NormalModule can carry a CJS body; an ESM member starts out hoisted and is
 * downgraded by {@link ConcatenatedModule._createConcatenationList}.
 * @param {Module} module a module taking part in the concatenation
 * @returns {boolean} true, when the module renders wrapped
 */
const needWrapped = (module) =>
	module.is("normal") &&
	module.type.startsWith("javascript/") &&
	module.buildMeta !== undefined &&
	module.buildMeta.exportsType !== "namespace";

/**
 * Whether a hoisted member can move into the lazy wrapper instead.
 * @param {Module} module a member of the concatenation
 * @returns {boolean} true, when it may be wrapped
 */
const canBeWrapped = (module) => {
	// TODO in the next major release: call it directly. A module built against an older webpack
	// extends a base class without it, so fall back to the check this replaced.
	if (typeof module.canBeWrappedInConcatenation !== "function") {
		return !module.type.startsWith("css/");
	}
	return module.canBeWrappedInConcatenation();
};

/** @typedef {Set<ConcatenatedModuleInfo>} NeededNamespaceObjects */

/** @typedef {Map<Module, ModuleInfo>} ModuleToInfoMap */

/**
 * getExportsType memoized on the info, which lives for one codeGeneration.
 * The "dynamic" case walks the module graph, and is queried once per reference.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {ModuleInfo} info module info
 * @param {boolean | undefined} strict strict harmony module (undefined is treated as non-strict)
 * @returns {ExportsType} the exports type
 */
const getExportsType = (moduleGraph, info, strict) => {
	if (strict) {
		if (info.exportsTypeStrict === undefined) {
			info.exportsTypeStrict = info.module.getExportsType(moduleGraph, true);
		}
		return info.exportsTypeStrict;
	}
	if (info.exportsTypeNonStrict === undefined) {
		info.exportsTypeNonStrict = info.module.getExportsType(moduleGraph, false);
	}
	return info.exportsTypeNonStrict;
};

/**
 * A `require()` call asks the wrapped accessor to skip its cache, so a module
 * that deleted its cache entry runs again, as it does without concatenation.
 * @param {ExternalModuleInfo} info module info
 * @param {boolean=} uncached the reference is a `require()` call
 * @returns {string} module exports expression
 */
const getExternalModuleExpr = (info, uncached) => {
	if (!info.wrapped) {
		return /** @type {NonNullable<ExternalModuleInfo["name"]>} */ (info.name);
	}
	if (uncached) info.uncachedAccessUsed = true;
	else info.cachedAccessUsed = true;
	return `${
		/** @type {NonNullable<ExternalModuleInfo["namespaceFnName"]>} */
		(info.namespaceFnName)
	}(${uncached ? "1" : ""})`;
};

/**
 * A wrapped module's interop object is declared as a lazy accessor, so reading
 * it is a call. See `declareInterop`.
 * @param {ModuleInfo} info module info
 * @param {string | undefined} interopName interop variable name
 * @returns {string} interop object expression
 */
const getInteropExpr = (info, interopName) =>
	info.wrapped ? `${interopName}()` : /** @type {string} */ (interopName);

/**
 * Expression for an export that is not used. A hoisted body runs at its own
 * slot, but a wrapped one only runs when its accessor is called, so dropping
 * the reference would drop the module's side effects with it.
 * @param {ConcatenatedModuleInfo | ExternalModuleInfo} info module info
 * @param {boolean | undefined} asiSafe asiSafe
 * @returns {string} expression evaluating to undefined
 */
const getUnusedExportExpr = (info, asiSafe) =>
	info.wrapped
		? `${asiSafe === false ? ";" : ""}/* unused export */ (${
				info.type === "external"
					? getExternalModuleExpr(info)
					: info.namespaceObjectName
			}, undefined)`
		: "undefined /* unused export */";

/**
 * Parenthesizes a reference that may already carry an ASI guard of its own,
 * keeping that guard outside the new parentheses - nested it would not parse.
 * @param {string} reference the reference
 * @param {boolean | undefined} asiSafe asiSafe
 * @returns {string} the parenthesized reference
 */
const parenthesizeReference = (reference, asiSafe) =>
	asiSafe === false
		? `;(${reference.startsWith(";") ? reference.slice(1) : reference})`
		: `(${reference})`;

/**
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {ModuleInfo} info module info
 * @param {ExportName} exportName exportName
 * @param {ModuleToInfoMap} moduleToInfoMap moduleToInfoMap
 * @param {RuntimeSpec} runtime for which runtime
 * @param {RequestShortener} requestShortener the request shortener
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @param {NeededNamespaceObjects} neededNamespaceObjects modules for which a namespace object should be generated
 * @param {boolean} asCall asCall
 * @param {boolean} depDeferred the dependency is deferred
 * @param {boolean | undefined} strictHarmonyModule strictHarmonyModule
 * @param {boolean | undefined} asiSafe asiSafe
 * @param {boolean=} moduleExportsAccess resolve to the module's own exports value with plain property access, skipping ESM interop
 * @param {boolean=} requireCall the reference is a `require()` call, which skips a wrapped accessor's cache
 * @param {Set<ExportInfo>=} alreadyVisited alreadyVisited
 * @returns {Binding} the final variable
 */
const getFinalBinding = (
	moduleGraph,
	info,
	exportName,
	moduleToInfoMap,
	runtime,
	requestShortener,
	runtimeTemplate,
	neededNamespaceObjects,
	asCall,
	depDeferred,
	strictHarmonyModule,
	asiSafe,
	moduleExportsAccess,
	requireCall,
	alreadyVisited
) => {
	const exportsType = getExportsType(moduleGraph, info, strictHarmonyModule);
	const moduleDeferred =
		info.type === "external" &&
		info.deferred &&
		!(/** @type {BuildMeta} */ (info.module.buildMeta).async);
	const deferred = depDeferred && moduleDeferred;

	if (moduleExportsAccess && info.type === "concatenated") {
		neededNamespaceObjects.add(info);
		// ids arrive as declared names and the rendered exports object is keyed by
		// used ones, so resolve here - the same way `case "external"` does below.
		// Resolving in the caller instead would mangle twice.
		const usedName =
			exportName.length === 0
				? exportName
				: moduleGraph
						.getExportsInfo(info.module)
						.getUsedName(exportName, runtime);
		if (usedName === false) {
			return {
				info,
				rawName: getUnusedExportExpr(info, asiSafe),
				ids: [],
				exportName
			};
		}
		return {
			info,
			rawName:
				/** @type {NonNullable<ConcatenatedModuleInfo["namespaceObjectName"]>} */
				(info.namespaceObjectName),
			ids: /** @type {ExportName} */ (usedName),
			exportName,
			accessorCall: info.wrapped
		};
	}

	if (moduleExportsAccess) {
		// Skip ESM interop when require() targets a module outside the concatenation
	} else if (exportName.length === 0) {
		switch (exportsType) {
			case "default-only":
				if (deferred) info.deferredNamespaceObjectUsed = true;
				else info.interopNamespaceObject2Used = true;
				return {
					info,
					rawName: deferred
						? /** @type {string} */ (info.deferredNamespaceObjectName)
						: getInteropExpr(info, info.interopNamespaceObject2Name),
					ids: exportName,
					exportName,
					accessorCall: !deferred && info.wrapped
				};
			case "default-with-named":
				if (deferred) info.deferredNamespaceObjectUsed = true;
				else info.interopNamespaceObjectUsed = true;
				return {
					info,
					rawName: deferred
						? /** @type {string} */ (info.deferredNamespaceObjectName)
						: getInteropExpr(info, info.interopNamespaceObjectName),
					ids: exportName,
					exportName,
					accessorCall: !deferred && info.wrapped
				};
			case "namespace":
			case "dynamic":
				break;
			default:
				throw new Error(`Unexpected exportsType ${exportsType}`);
		}
	} else {
		switch (exportsType) {
			case "namespace":
				break;
			case "default-with-named":
				switch (exportName[0]) {
					case "default":
						exportName = exportName.slice(1);
						if (deferred) {
							// WHY: `ns.default` for a deferred default-with-named external
							// module must read through the optimized `.a` getter, which
							// evaluates the
							// module lazily and returns its exports, rather than through the
							// proxy namespace - otherwise `typeof ns.default` and
							// `ns.default instanceof X` observe the proxy, not the actual
							// default.
							return {
								info,
								rawName: `${info.deferredName}.a`,
								ids: exportName,
								exportName
							};
						}
						break;
					case "__esModule":
						return {
							info,
							rawName: "true /* __esModule */",
							ids: exportName.slice(1),
							exportName
						};
				}
				break;
			case "default-only": {
				const exportId = exportName[0];
				if (exportId === "__esModule") {
					return {
						info,
						rawName: "true /* __esModule */",
						ids: exportName.slice(1),
						exportName
					};
				}
				exportName = exportName.slice(1);
				if (exportId !== "default") {
					return {
						info,
						rawName:
							"undefined /* non-default import from default-exporting module */",
						ids: exportName,
						exportName
					};
				}
				if (deferred) {
					// As with default-with-named above, a deferred default-only
					// external reads through the `.a` getter, so `typeof` and
					// `instanceof` see the value rather than the proxy.
					return {
						info,
						rawName: `${info.deferredName}.a`,
						ids: exportName,
						exportName
					};
				}
				break;
			}
			case "dynamic":
				switch (exportName[0]) {
					case "default": {
						exportName = exportName.slice(1);
						if (deferred) {
							return {
								info,
								rawName: `${info.deferredName}.a`,
								ids: exportName,
								exportName
							};
						}
						if (moduleDeferred) {
							return {
								info,
								rawName: getExternalModuleExpr(info),
								ids: exportName,
								exportName,
								accessorCall: info.wrapped
							};
						}
						info.interopDefaultAccessUsed = true;
						const accessor = getInteropExpr(
							info,
							info.interopDefaultAccessName
						);
						const defaultExport = asCall
							? `${accessor}()`
							: asiSafe
								? `(${accessor}())`
								: asiSafe === false
									? `;(${accessor}())`
									: `${accessor}.a`;
						return {
							info,
							rawName: defaultExport,
							ids: exportName,
							exportName
						};
					}
					case "__esModule":
						return {
							info,
							rawName: "true /* __esModule */",
							ids: exportName.slice(1),
							exportName
						};
				}
				break;
			default:
				throw new Error(`Unexpected exportsType ${exportsType}`);
		}
	}

	if (exportName.length === 0) {
		switch (info.type) {
			case "concatenated":
				neededNamespaceObjects.add(info);
				return {
					info,
					rawName:
						/** @type {NonNullable<ConcatenatedModuleInfo["namespaceObjectName"]>} */
						(info.namespaceObjectName),
					ids: exportName,
					exportName,
					accessorCall: info.wrapped
				};
			case "external": {
				if (deferred) {
					info.deferredNamespaceObjectUsed = true;
					return {
						info,
						rawName: /** @type {string} */ (info.deferredNamespaceObjectName),
						ids: exportName,
						exportName
					};
				}

				// `require()` reads the exports object rather than a namespace, so
				// only an import gets the spec object and interop keeps working.
				const spec =
					!moduleExportsAccess &&
					exportsType === "namespace" &&
					Boolean(
						/** @type {BuildInfo} */
						(info.module.buildInfo).specNamespaceObject
					);
				const linkedBinding = runtimeTemplate._crossChunkImports
					? getLinkedBindings().getLinkedBinding(moduleGraph, info.module)
					: undefined;
				// the namespace object is linked under the empty used name
				const rawName =
					linkedBinding !== undefined
						? getLinkedReference(runtimeTemplate, info, linkedBinding, "")
						: getExternalModuleExpr(info, requireCall);

				if (spec) info.specNamespaceObjectUsed = true;

				return {
					info,
					rawName: spec
						? `${RuntimeGlobals.specNamespaceObject}(${rawName})`
						: rawName,
					ids: exportName,
					exportName,
					accessorCall: spec || info.wrapped
				};
			}
		}
	}
	const exportsInfo = moduleGraph.getExportsInfo(info.module);
	const exportInfo = exportsInfo.getExportInfo(exportName[0]);
	// Only the reexport-following recursion below adds to it, so a call reaching
	// here without one has no reexport chain to be circular in.
	if (alreadyVisited !== undefined && alreadyVisited.has(exportInfo)) {
		return {
			info,
			rawName: "/* circular reexport */ Object(function x() { x() }())",
			ids: [],
			exportName
		};
	}
	switch (info.type) {
		case "concatenated": {
			const exportId = exportName[0];
			if (exportInfo.provided === false) {
				// It's not provided, but it could be on the prototype
				neededNamespaceObjects.add(info);
				return {
					info,
					rawName: /** @type {string} */ (info.namespaceObjectName),
					ids: exportName,
					exportName
				};
			}
			const directExport = info.exportMap && info.exportMap.get(exportId);
			if (directExport) {
				const usedName = exportsInfo.getUsedName(exportName, runtime);
				if (usedName === false) {
					return {
						info,
						rawName: "undefined /* unused export */",
						ids: exportName.slice(1),
						exportName
					};
				}
				if (isInlinedUsedName(usedName)) {
					return {
						info,
						// Render the inlined literal only, not its property suffix: that
						// comes back in `ids` and getFinalName appends it once, so emitting
						// it here too would duplicate the access.
						rawName: usedName.value.render(
							Template.toNormalComment(
								`inlined export ${propertyAccess(exportName)}`
							)
						),
						ids: usedName.suffix,
						exportName
					};
				}
				return {
					info,
					name: directExport,
					ids: /** @type {ExportName} */ (usedName).slice(1),
					exportName
				};
			}
			const rawExport = info.rawExportMap && info.rawExportMap.get(exportId);
			if (rawExport) {
				return {
					info,
					rawName: rawExport,
					ids: exportName.slice(1),
					exportName
				};
			}
			const reexport = exportInfo.findTarget(moduleGraph, (module) =>
				moduleToInfoMap.has(module)
			);
			if (reexport === false) {
				// Source module was removed because all its exports were inlined;
				// we render the inlined value here instead of binding to the now-absent module.
				const target = exportInfo.getTarget(moduleGraph);
				if (target && target.export) {
					const usedName = moduleGraph
						.getExportsInfo(target.module)
						.getUsedName([...target.export, ...exportName.slice(1)], runtime);
					if (isInlinedUsedName(usedName)) {
						return {
							info,
							// Literal only; suffix is appended once via `ids` (see directExport branch).
							rawName: usedName.value.render(
								Template.toNormalComment(
									`inlined export ${propertyAccess(exportName)}`
								)
							),
							ids: usedName.suffix,
							exportName
						};
					}
				}
				throw new Error(
					`Target module of reexport from '${info.module.readableIdentifier(
						requestShortener
					)}' is not part of the concatenation (export '${exportId}')\nModules in the concatenation:\n${Array.from(
						moduleToInfoMap,
						([m, info]) =>
							` * ${info.type} ${m.readableIdentifier(requestShortener)}`
					).join("\n")}`
				);
			} else if (reexport) {
				if (alreadyVisited === undefined) alreadyVisited = new Set();
				alreadyVisited.add(exportInfo);
				const refInfo = moduleToInfoMap.get(reexport.module);
				// a CommonJS `exports.x = require()` re-export keeps raw exports semantics
				const moduleExportsAccess =
					reexport.connection.dependency !== null &&
					isDependencyKind(
						reexport.connection.dependency,
						"commonjs-export-require"
					);

				return getFinalBinding(
					moduleGraph,
					/** @type {ModuleInfo} */ (refInfo),
					reexport.export
						? [...reexport.export, ...exportName.slice(1)]
						: exportName.slice(1),
					moduleToInfoMap,
					runtime,
					requestShortener,
					runtimeTemplate,
					neededNamespaceObjects,
					asCall,
					reexport.deferred,
					/** @type {JavascriptModuleBuildMeta} */
					(info.module.buildMeta).strictHarmonyModule,
					asiSafe,
					moduleExportsAccess,
					// reading a re-exported value doesn't run its `require()` again
					false,
					alreadyVisited
				);
			}
			// A wrapped module resolves every export through its live exports
			// alias (namespaceObjectName), same as namespaceExportSymbol modules.
			if (info.namespaceExportSymbol || info.wrapped) {
				const usedName = exportsInfo.getUsedName(exportName, runtime);
				if (usedName === false) {
					return {
						info,
						rawName: getUnusedExportExpr(info, asiSafe),
						ids: exportName.slice(1),
						exportName
					};
				}
				// an inlined export never reaches the exports object, so render the
				// literal instead of reading the namespace
				if (isInlinedUsedName(usedName)) {
					return {
						info,
						// Literal only; suffix is appended once via `ids` (see directExport branch).
						rawName: usedName.value.render(
							Template.toNormalComment(
								`inlined export ${propertyAccess(exportName)}`
							)
						),
						ids: usedName.suffix,
						exportName
					};
				}
				return {
					info,
					rawName: /** @type {string} */ (info.namespaceObjectName),
					ids: /** @type {ExportName} */ (usedName),
					exportName
				};
			}
			throw new Error(
				`Cannot get final name for export '${exportName.join(
					"."
				)}' of ${info.module.readableIdentifier(requestShortener)}`
			);
		}

		case "external": {
			const used = exportsInfo.getUsedName(exportName, runtime);
			if (used === false) {
				return {
					info,
					rawName: getUnusedExportExpr(info, asiSafe),
					ids: exportName.slice(1),
					exportName
				};
			}
			if (isInlinedUsedName(used)) {
				return {
					info,
					// Literal only; suffix is appended once via `ids` (see directExport branch).
					rawName: used.value.render(
						Template.toNormalComment(
							`inlined export ${propertyAccess(exportName)}`
						)
					),
					ids: used.suffix,
					exportName
				};
			}
			const usedName = /** @type {ExportName} */ (used);
			const linkedBinding = runtimeTemplate._crossChunkImports
				? getLinkedBindings().getLinkedBinding(moduleGraph, info.module)
				: undefined;
			if (linkedBinding !== undefined) {
				return {
					info,
					rawName: getLinkedReference(
						runtimeTemplate,
						info,
						linkedBinding,
						usedName[0]
					),
					ids: usedName.slice(1),
					exportName
				};
			}
			const comment = equals(usedName, exportName)
				? ""
				: Template.toNormalComment(`${exportName.join(".")}`);
			return {
				info,
				rawName:
					(deferred
						? `${info.deferredName}.a`
						: getExternalModuleExpr(info, requireCall)) + comment,
				ids: usedName,
				exportName
			};
		}
	}
};

/**
 * Returns the names a module re-exports from a target that is known to have them.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the re-exporting module
 * @param {RuntimeSpec} runtime the runtime
 * @returns {Set<string>} the names, without those only the runtime can tell
 */
const getKnownReexports = (moduleGraph, module, runtime) => {
	/** @type {Set<string>} */
	const names = new Set();
	for (const dependency of module.dependencies) {
		if (!isDependencyKind(dependency, "esm-reexport")) continue;
		const mode = dependency.getMode(moduleGraph, runtime);
		if (mode.type === "dynamic-reexport") {
			const ignored = /** @type {Set<string>} */ (mode.ignored);
			const target = /** @type {Module} */ (moduleGraph.getModule(dependency));
			for (const { name, provided } of moduleGraph.getExportsInfo(target)
				.orderedExports) {
				if (provided === true && !ignored.has(name)) names.add(name);
			}
		}
		for (const item of mode.items || []) {
			if (!item.checked) names.add(item.name);
		}
	}
	return names;
};

/**
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {ModuleInfo} info module info
 * @param {ExportName} exportName exportName
 * @param {ModuleToInfoMap} moduleToInfoMap moduleToInfoMap
 * @param {RuntimeSpec} runtime for which runtime
 * @param {RequestShortener} requestShortener the request shortener
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @param {NeededNamespaceObjects} neededNamespaceObjects modules for which a namespace object should be generated
 * @param {boolean} asCall asCall
 * @param {boolean} depDeferred the dependency is deferred
 * @param {boolean | undefined} callContext callContext
 * @param {boolean | undefined} strictHarmonyModule strictHarmonyModule
 * @param {boolean | undefined} asiSafe asiSafe
 * @param {boolean=} moduleExportsAccess resolve to the module's own exports value with plain property access, skipping ESM interop
 * @param {boolean=} requireCall the reference is a `require()` call, which skips a wrapped accessor's cache
 * @returns {string} the final name
 */
const getFinalName = (
	moduleGraph,
	info,
	exportName,
	moduleToInfoMap,
	runtime,
	requestShortener,
	runtimeTemplate,
	neededNamespaceObjects,
	asCall,
	depDeferred,
	callContext,
	strictHarmonyModule,
	asiSafe,
	moduleExportsAccess,
	requireCall
) => {
	const binding = getFinalBinding(
		moduleGraph,
		info,
		exportName,
		moduleToInfoMap,
		runtime,
		requestShortener,
		runtimeTemplate,
		neededNamespaceObjects,
		asCall,
		depDeferred,
		strictHarmonyModule,
		asiSafe,
		moduleExportsAccess,
		requireCall
	);
	{
		const { ids, comment = "" } = binding;
		/** @type {string} */
		let reference;
		/** @type {boolean} */
		let isPropertyAccess;
		// the raw name is the wrapper accessor call itself, so the reference binds
		// looser than the identifier it stands in for
		let accessorCall = false;
		if ("rawName" in binding) {
			reference = `${binding.rawName}${comment}${propertyAccess(ids)}`;
			isPropertyAccess = ids.length > 0;
			accessorCall = binding.accessorCall === true;
		} else {
			const { info, name: exportId } = binding;
			const name = info.internalNames.get(exportId);
			if (!name) {
				throw new Error(
					`The export "${exportId}" in "${info.module.readableIdentifier(
						requestShortener
					)}" has no internal name (existing names: ${
						Array.from(
							info.internalNames,
							([name, symbol]) => `${name}: ${symbol}`
						).join(", ") || "none"
					})`
				);
			}
			reference = `${name}${comment || ""}${propertyAccess(ids)}`;
			isPropertyAccess = ids.length > 1;
		}

		if (isPropertyAccess) {
			if (
				asCall &&
				callContext === false &&
				!(
					"rawName" in binding &&
					binding.info.type === "external" &&
					!depDeferred &&
					!accessorCall &&
					binding.exportName.length === 1 &&
					callsReceiverFree(
						moduleGraph,
						binding.info.module,
						binding.exportName[0]
					)
				)
			) {
				return asiSafe
					? `(0,${reference})`
					: asiSafe === false
						? `;(0,${reference})`
						: `/*#__PURE__*/Object(${reference})`;
			} else if (binding.info.wrapped) {
				return parenthesizeReference(reference, asiSafe);
			}
		} else if (accessorCall && !asCall) {
			// without parentheses `new X()` would construct the accessor rather
			// than what it returns
			return parenthesizeReference(reference, asiSafe);
		}

		// an inlined export renders as a parenthesized literal
		return asiSafe === false && reference.startsWith("(")
			? `;${reference}`
			: reference;
	}
};

/**
 * @typedef {object} ConcatenateModuleHooks
 * @property {SyncBailHook<[Partial<ConcatenatedModuleInfo>, ConcatenatedModuleInfo], boolean | void>} concatenatedModuleInfo
 */

/** @typedef {BuildInfo["topLevelDeclarations"]} TopLevelDeclarations */

/**
 * Defines the build info properties specific to concatenated modules.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownConcatenatedModuleBuildInfo { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownConcatenatedModuleBuildInfo
 * @property {FileSystemDependencies=} fileDependencies
 * @property {FileSystemDependencies=} contextDependencies
 * @property {FileSystemDependencies=} missingDependencies
 * @property {boolean=} needCreateRequire collected from the inner modules
 * @property {boolean=} inlineExports taken over from the root module
 */

/** @typedef {BuildInfo & KnownConcatenatedModuleBuildInfo} ConcatenatedModuleBuildInfo */

/** @typedef {ModuleState & { buildInfo: ConcatenatedModuleBuildInfo, buildMeta: JavascriptModuleBuildMeta }} ConcatenatedModuleState */

/** @extends {Module<ConcatenatedModuleState>} */
class ConcatenatedModule extends Module {
	/**
	 * @param {Module} rootModule the root module of the concatenation
	 * @param {Set<Module>} modules all modules in the concatenation (including the root module)
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {Compilation} compilation the compilation
	 * @param {AssociatedObjectForCache | undefined} associatedObjectForCache object for caching
	 * @param {HashFunction} hashFunction hash function to use
	 * @param {Module[]=} linkedModules the modules other chunks import, for a linked scope
	 * @returns {ConcatenatedModule} the module
	 */
	static create(
		rootModule,
		modules,
		runtime,
		compilation,
		associatedObjectForCache,
		hashFunction,
		linkedModules
	) {
		const identifier = ConcatenatedModule._createIdentifier(
			rootModule,
			modules,
			associatedObjectForCache,
			hashFunction
		);
		return new ConcatenatedModule({
			identifier: linkedModules ? `${identifier}|linked` : identifier,
			rootModule,
			modules,
			runtime,
			compilation,
			linkedModules
		});
	}

	/**
	 * @param {object} options options
	 * @param {string} options.identifier the identifier of the module
	 * @param {Module} options.rootModule the root module of the concatenation
	 * @param {RuntimeSpec} options.runtime the selected runtime
	 * @param {Set<Module>} options.modules all concatenated modules
	 * @param {Compilation} options.compilation the compilation
	 * @param {Module[]=} options.linkedModules the modules other chunks import, when the concatenation is a linked scope rendered at its chunk's top level with native exports
	 */
	constructor({
		identifier,
		rootModule,
		modules,
		runtime,
		compilation,
		linkedModules
	}) {
		super(JAVASCRIPT_MODULE_TYPE_ESM, null, rootModule && rootModule.layer);

		// Info from Factory
		/** @type {string} */
		this._identifier = identifier;
		/** @type {Module} */
		this.rootModule = rootModule;
		/** @type {Set<Module>} */
		this._modules = modules;
		/** @type {RuntimeSpec} */
		this._runtime = runtime;
		this.factoryMeta = rootModule && rootModule.factoryMeta;
		/** @type {Compilation} */
		this.compilation = compilation;
		/** @type {Module[] | undefined} */
		this.linkedModules = linkedModules;
		/** @type {{ chunkGraph: ChunkGraph, lists: Map<string, ConcatenationEntry[]> } | undefined} */
		this._concatenationLists = undefined;
		/**
		 * The last generation's module infos, kept only while it waits to be
		 * generated again for resolved embedded source.
		 * @type {ModuleToInfoMap | undefined}
		 */
		this._previousModuleInfos = undefined;
		/**
		 * What a deferred code generation analysed, for the generation that
		 * finishes it once the scope parses it sent to threads are back.
		 * @type {{ modules: [ModuleInfoOrReference[], ModuleToInfoMap], allUsedNames: Set<string> } | undefined}
		 */
		this._preparedGeneration = undefined;
	}

	/**
	 * Assuming this module is in the cache. Update the (cached) module with
	 * the fresh module from the factory. Usually updates internal references
	 * and properties.
	 * @param {Module} module fresh module
	 * @returns {void}
	 */
	updateCacheModule(module) {
		throw new Error("Must not be called");
	}

	/**
	 * Cleans up the root module too: concatenation took it out of the
	 * compilation's modules, and its parser keeps the compilation that built it.
	 */
	cleanupForCache() {
		super.cleanupForCache();
		this.rootModule.cleanupForCache();
	}

	/**
	 * Returns the source types this module can generate.
	 * @returns {SourceTypes} types available (do not mutate)
	 */
	getSourceTypes() {
		return JAVASCRIPT_TYPES;
	}

	get modules() {
		return [...this._modules];
	}

	/**
	 * Returns the module this one was built around: itself, or the root of a scope-hoisted concatenation.
	 * @returns {Module} the root module
	 */
	getRootModule() {
		return this.rootModule;
	}

	/**
	 * Returns the modules this one was built from: itself, or every module merged by scope hoisting.
	 * @returns {Iterable<Module>} the source modules (do not mutate)
	 */
	getSourceModules() {
		return this._modules;
	}

	/**
	 * Returns the unique identifier used to reference this module.
	 * @returns {string} a unique identifier of the module
	 */
	identifier() {
		return this._identifier;
	}

	/**
	 * Returns a human-readable identifier for this module.
	 * @param {RequestShortener} requestShortener the request shortener
	 * @returns {string} a user readable identifier of the module
	 */
	readableIdentifier(requestShortener) {
		return `${this.rootModule.readableIdentifier(requestShortener)} + ${
			this._modules.size - 1
		} modules`;
	}

	/**
	 * Gets the library identifier.
	 * @param {LibIdentOptions} options options
	 * @returns {LibIdent | null} an identifier for library inclusion
	 */
	libIdent(options) {
		return this.rootModule.libIdent(options);
	}

	/**
	 * Returns the path used when matching this module against rule conditions.
	 * @returns {NameForCondition | null} absolute path which should be used for condition matching (usually the resource path)
	 */
	nameForCondition() {
		return this.rootModule.nameForCondition();
	}

	/**
	 * Gets side effects connection state.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ConnectionState} how this module should be connected to referencing modules when consumed for side-effects only
	 */
	getSideEffectsConnectionState(moduleGraph) {
		return this.rootModule.getSideEffectsConnectionState(moduleGraph);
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
		const { rootModule } = this;
		const concatenateCommonJsModules = isCommonJsConcatenationEnabled(
			options.optimization.concatenateModules
		);
		const { moduleArgument, exportsArgument } =
			/** @type {BuildInfo} */
			(rootModule.buildInfo);
		/** @type {ConcatenatedModuleBuildInfo} */
		this.buildInfo = {
			strict: true,
			cacheable: true,
			moduleArgument,
			exportsArgument,
			fileDependencies: new LazySet(),
			contextDependencies: new LazySet(),
			missingDependencies: new LazySet(),
			topLevelDeclarations: new Set(),
			assets: undefined,
			inlineExports: /** @type {JavascriptModuleBuildInfo} */ (
				rootModule.buildInfo
			).inlineExports
		};
		this.buildMeta = rootModule.buildMeta;
		this.clearDependenciesAndBlocks();
		this.clearWarningsAndErrors();

		for (const m of this._modules) {
			// populate cacheable
			const { cacheable, diagnostics } = /** @type {BuildInfo} */ (m.buildInfo);
			if (!cacheable) {
				this.buildInfo.cacheable = false;
				const notCacheableReasons =
					diagnostics === undefined
						? undefined
						: diagnostics.notCacheableReasons;
				if (notCacheableReasons) {
					const own = getBuildDiagnostics(this.buildInfo);
					const reasons =
						own.notCacheableReasons || (own.notCacheableReasons = []);
					for (const reason of notCacheableReasons) {
						if (!reasons.includes(reason)) reasons.push(reason);
					}
				}
			}

			// populate dependencies - keep only deps that leave the concat set
			for (const d of m.dependencies) {
				const target = compilation.moduleGraph.getModule(d);
				if (
					!Dependency.canConcatenate(d, concatenateCommonJsModules, target) ||
					!this._modules.has(/** @type {Module} */ (target))
				) {
					this.dependencies.push(d);
				}
			}
			// populate codeGenerationDependencies: the inner templates are applied
			// during this module's own codeGeneration, so what they reference must be
			// generated by then. References back into the concat set are skipped.
			if (m.codeGenerationDependencies !== undefined) {
				for (const d of m.codeGenerationDependencies) {
					const referenced =
						/** @type {Module} */
						(compilation.moduleGraph.getModule(d));
					if (!this._modules.has(referenced)) {
						this.addCodeGenerationDependency(d);
					}
				}
			}
			// populate blocks
			for (const d of m.blocks) {
				this.blocks.push(d);
			}

			// populate warnings
			const warnings = m.getWarnings();
			if (warnings !== undefined) {
				for (const warning of warnings) {
					this.addWarning(warning);
				}
			}

			// populate errors
			const errors = m.getErrors();
			if (errors !== undefined) {
				for (const error of errors) {
					this.addError(error);
				}
			}

			const { assets, assetsInfo, topLevelDeclarations, needCreateRequire } =
				/** @type {JavascriptModuleBuildInfo} */ (m.buildInfo);

			const buildInfo = this.buildInfo;

			// populate topLevelDeclarations
			if (topLevelDeclarations) {
				const mergedTopLevelDeclarations = buildInfo.topLevelDeclarations;
				if (mergedTopLevelDeclarations !== undefined) {
					for (const decl of topLevelDeclarations) {
						mergedTopLevelDeclarations.add(decl);
					}
				}
			} else {
				buildInfo.topLevelDeclarations = undefined;
			}

			// populate needCreateRequire
			if (needCreateRequire) {
				/** @type {ConcatenatedModuleBuildInfo} */
				(this.buildInfo).needCreateRequire = true;
			}

			// populate assets
			if (assets) {
				if (buildInfo.assets === undefined) {
					buildInfo.assets = Object.create(null);
				}
				Object.assign(
					/** @type {NonNullable<BuildInfo["assets"]>} */
					(buildInfo.assets),
					assets
				);
			}
			if (assetsInfo) {
				if (buildInfo.assetsInfo === undefined) {
					buildInfo.assetsInfo = new Map();
				}
				for (const [key, value] of assetsInfo) {
					buildInfo.assetsInfo.set(key, value);
				}
			}
		}
		callback();
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {string=} type the source type for which the size should be estimated
	 * @returns {number} the estimated size of the module (must be non-zero)
	 */
	size(type) {
		// Guess size from embedded modules
		let size = 0;
		for (const module of this._modules) {
			size += module.size(type);
		}
		return size;
	}

	/**
	 * Tells whether an inner module offered embedded source to the
	 * `renderEmbeddedSource` hook, after which this module is generated again.
	 * @private
	 * @param {ModuleToInfoMap} moduleToInfoMap the inner modules
	 * @returns {boolean} true, when this module will be generated again
	 */
	_isGeneratedAgain(moduleToInfoMap) {
		for (const module of moduleToInfoMap.keys()) {
			if (this.compilation._isEmbeddedSourcePending(module)) return true;
		}
		return false;
	}

	/**
	 * Returns the concatenation list for a runtime, built once per seal: hashing and both code generation passes read the same list.
	 * @private
	 * @param {RuntimeSpec} runtime for this runtime
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ConcatenationEntry[]} concatenation list (do not mutate)
	 */
	_getConcatenationList(runtime, moduleGraph) {
		const { chunkGraph } = this.compilation;
		let cache = this._concatenationLists;
		// a new seal builds a new chunk graph and may change which connections are active
		if (cache === undefined || cache.chunkGraph !== chunkGraph) {
			cache = { chunkGraph, lists: new Map() };
			this._concatenationLists = cache;
		}
		const key = getRuntimeKey(runtime);
		let list = cache.lists.get(key);
		if (list === undefined) {
			list = this._createConcatenationList(
				this.rootModule,
				this._modules,
				runtime,
				moduleGraph
			);
			cache.lists.set(key, list);
		}
		return list;
	}

	/**
	 * @private
	 * @param {Module} rootModule the root of the concatenation
	 * @param {Set<Module>} modulesSet a set of modules which should be concatenated
	 * @param {RuntimeSpec} runtime for this runtime
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ConcatenationEntry[]} concatenation list
	 */
	_createConcatenationList(rootModule, modulesSet, runtime, moduleGraph) {
		const concatenateCommonJsModules = isCommonJsConcatenationEnabled(
			this.compilation.options.optimization.concatenateModules
		);
		/** @type {ConcatenationEntry[]} */
		const list = [];
		/** @type {Map<Module, { runtimeCondition: RuntimeSpec | true, nonDeferAccess: NonDeferAccess }>} */
		const existingEntries = new Map();

		/** @type {Map<Module, Module[]>} */
		const importConnections = new Map();
		/** @type {Set<Module>} */
		const wrappedModules = new Set();

		/**
		 * @param {Module} module a module
		 * @returns {Iterable<{ connection: ModuleGraphConnection, runtimeCondition: RuntimeSpec | true, nonDeferAccess: NonDeferAccess }>} imported modules in order
		 */
		const getConcatenatedImports = (module) => {
			/** @type {OrderedReference[]} */
			const references = [];
			/**
			 * @param {ModuleGraphConnection} connection an outgoing connection
			 */
			const addReference = (connection) => {
				const dep =
					/** @type {ESMImportDependency} */
					(connection.dependency);
				if (
					!dep ||
					!Dependency.canConcatenate(
						dep,
						concatenateCommonJsModules,
						connection.module
					) ||
					!Module.getSourceBasicTypes(connection.module).has(JAVASCRIPT_TYPE) ||
					connection.resolvedOriginModule !== module ||
					!connection.module ||
					!connection.isTargetActive(runtime)
				) {
					return;
				}
				references.push({
					connection,
					// A require() edge carries no sourceOrder, and Infinity sorts it
					// last. Not NaN: `compareNumbers` returns 0 against every number,
					// which makes the comparator non-transitive.
					sourceOrder:
						typeof dep.sourceOrder === "number" ? dep.sourceOrder : Infinity,
					rangeStart: dep.range && dep.range[0],
					dependencyIndex: Infinity,
					defer: ImportPhaseUtils.isDefer(dep.phase)
				});
			};
			for (const connection of moduleGraph.getOutgoingConnections(module)) {
				addReference(connection);
			}
			if (module === rootModule) {
				for (const connection of moduleGraph.getOutgoingConnections(this)) {
					addReference(connection);
				}
			}
			// Indexes only the referenced dependencies, not every one the module has.
			if (references.length > 1) {
				/** @type {Map<Dependency, number>} */
				const dependencyIndices = new Map();
				for (const { connection } of references) {
					dependencyIndices.set(
						/** @type {Dependency} */ (connection.dependency),
						Infinity
					);
				}
				const { dependencies } = module;
				for (let i = 0; i < dependencies.length; i++) {
					if (dependencyIndices.has(dependencies[i])) {
						dependencyIndices.set(dependencies[i], i);
					}
				}
				for (const reference of references) {
					reference.dependencyIndex = /** @type {number} */ (
						dependencyIndices.get(
							/** @type {Dependency} */ (reference.connection.dependency)
						)
					);
				}
			}
			/**
			 * bySourceOrder
			 * @example
			 * import a from "a"; // sourceOrder=1
			 * import b from "b"; // sourceOrder=2
			 *
			 * byRangeStart
			 * @example
			 * import {a, b} from "a"; // sourceOrder=1
			 * a.a(); // first range
			 * b.b(); // second range
			 *
			 * If there is no reexport, we have the same source.
			 * If there is reexport, but module has side effects, this will lead to reexport module only.
			 * If there is side-effects-free reexport, we can get simple deterministic result with range start comparison.
			 * Re-exports of one statement share sourceOrder and have no range, so the dependency index breaks the tie.
			 */
			references.sort(
				concatComparators(bySourceOrder, byRangeStart, byDependencyIndex)
			);
			/** @type {Map<Module, { connection: ModuleGraphConnection, runtimeCondition: RuntimeSpec | true, nonDeferAccess: NonDeferAccess }>} */
			const referencesMap = new Map();
			/** @type {Module[] | undefined} */
			let targets;
			for (const { connection, defer } of references) {
				const runtimeCondition = filterRuntime(runtime, (r) =>
					connection.isTargetActive(r)
				);
				if (runtimeCondition === false) continue;
				const nonDeferAccess = !defer;
				const module = connection.module;
				const dependency = connection.dependency;
				if (
					dependency !== null &&
					(isDependencyKind(dependency, "commonjs-require") ||
						isDependencyKind(dependency, "commonjs-export-require"))
				) {
					wrappedModules.add(module);
				}
				const entry = referencesMap.get(module);
				if (entry === undefined) {
					if (targets === undefined) targets = [module];
					else targets.push(module);
					referencesMap.set(module, {
						connection,
						runtimeCondition,
						nonDeferAccess
					});
					continue;
				}
				entry.runtimeCondition = mergeRuntimeConditionNonFalse(
					entry.runtimeCondition,
					runtimeCondition,
					runtime
				);
				const wasDeferredOnly = !entry.nonDeferAccess;
				entry.nonDeferAccess = mergeNonDeferAccess(
					entry.nonDeferAccess,
					nonDeferAccess
				);
				// A deferred import does not evaluate, so the first eager reference
				// fixes the position; insertion order is emit order.
				if (wasDeferredOnly && nonDeferAccess) {
					entry.connection = connection;
					referencesMap.delete(module);
					referencesMap.set(module, entry);
				}
			}
			if (targets !== undefined) importConnections.set(module, targets);
			return referencesMap.values();
		};

		/** @type {Set<Module>} */
		const listedLazily = new Set();
		/**
		 * @param {ModuleGraphConnection} connection graph connection
		 * @returns {boolean} true, when it is a `require()` call
		 */
		const isRequire = (connection) =>
			connection.dependency !== null &&
			isDependencyKind(connection.dependency, "commonjs-require");
		/** @type {ImportSlot[][]} */
		const allImportSlots = [];
		/**
		 * @param {Module} module a module about to enter its imports
		 * @returns {ImportSlot[] | undefined} the list to record its imports in, when a re-export needs it
		 */
		const createImportSlots = (module) => {
			const { otherExportsInfo } = moduleGraph.getExportsInfo(module);
			if (otherExportsInfo.provided === false) return;
			/** @type {ImportSlot[]} */
			const importSlots = [];
			allImportSlots.push(importSlots);
			return importSlots;
		};
		/**
		 * @param {ImportSlot[] | undefined} importSlots the list to record in
		 * @param {ModuleGraphConnection} connection the import about to be entered
		 */
		const recordImportSlot = (importSlots, connection) => {
			if (importSlots === undefined) return;
			const { sourceOrder } = /** @type {ESMImportDependency} */ (
				connection.dependency
			);
			importSlots.push({
				// a `require()` runs in the body, after every import
				sourceOrder: typeof sourceOrder === "number" ? sourceOrder : Infinity,
				slot: list.length
			});
		};
		/**
		 * A module first reached through `require()`, or from a module that only
		 * runs when required, is listed there but runs where it is called. An eager
		 * import reached later moves it there, so it is evaluated in import order.
		 * @param {Module} module a module listed lazily
		 */
		const moveToImport = (module) => {
			listedLazily.delete(module);
			let index = -1;
			for (let i = 0; i < list.length; i++) {
				if (list[i].module !== module) continue;
				// several runtime-conditional entries keep their places
				if (index !== -1) return;
				index = i;
			}
			if (index === -1) return;
			list.push(list.splice(index, 1)[0]);
			for (const importSlots of allImportSlots) {
				for (const importSlot of importSlots) {
					if (importSlot.slot > index) importSlot.slot--;
				}
			}
		};

		/**
		 * Lists a module reached by a connection, except a concatenated module's own entry, which follows its imports.
		 * @param {ModuleGraphConnection} connection graph connection
		 * @param {RuntimeSpec | true} runtimeCondition runtime condition
		 * @param {NonDeferAccess} nonDeferAccess non-defer access
		 * @param {boolean} lazy reached from code that runs only when required or deferred
		 * @returns {Iterator<{ connection: ModuleGraphConnection, runtimeCondition: RuntimeSpec | true, nonDeferAccess: NonDeferAccess }> | undefined} the imports still to enter for a concatenated module
		 */
		const enterModuleOnce = (
			connection,
			runtimeCondition,
			nonDeferAccess,
			lazy
		) => {
			const module = connection.module;
			if (!module) return;
			const existingEntry = existingEntries.get(module);
			if (
				existingEntry &&
				existingEntry.runtimeCondition === true &&
				existingEntry.nonDeferAccess === true
			) {
				if (!lazy && nonDeferAccess && listedLazily.has(module)) {
					moveToImport(module);
				}
				return;
			}
			// a hoisted body has to stay before the code that requires it
			if (existingEntry === undefined && lazy && canBeWrapped(module)) {
				listedLazily.add(module);
			}
			if (modulesSet.has(module)) {
				existingEntries.set(module, {
					runtimeCondition: true,
					nonDeferAccess: true
				});
				if (runtimeCondition !== true) {
					throw new Error(
						`Cannot runtime-conditional concatenate a module (${module.identifier()} in ${this.rootModule.identifier()}, ${runtimeConditionToString(
							runtimeCondition
						)}). This should not happen.`
					);
				}
				if (!nonDeferAccess) {
					throw new Error(
						`Cannot deferred concatenate a module (${module.identifier()} in ${this.rootModule.identifier()}. This should not happen.`
					);
				}
				return getConcatenatedImports(module)[Symbol.iterator]();
			}
			/** @type {RuntimeSpec | boolean} */
			let reducedRuntimeCondition;
			/** @type {NonDeferAccess} */
			let reducedNonDeferAccess;
			if (existingEntry !== undefined) {
				reducedRuntimeCondition = subtractRuntimeCondition(
					runtimeCondition,
					existingEntry.runtimeCondition,
					runtime
				);
				reducedNonDeferAccess = subtractNonDeferAccess(
					nonDeferAccess,
					existingEntry.nonDeferAccess
				);
				if (reducedRuntimeCondition === false && !reducedNonDeferAccess) {
					return;
				}
				if (reducedRuntimeCondition !== false) {
					existingEntry.runtimeCondition = mergeRuntimeConditionNonFalse(
						existingEntry.runtimeCondition,
						reducedRuntimeCondition,
						runtime
					);
				}
				if (reducedNonDeferAccess) {
					existingEntry.nonDeferAccess = mergeNonDeferAccess(
						existingEntry.nonDeferAccess,
						reducedNonDeferAccess
					);
				}
			} else {
				reducedRuntimeCondition = runtimeCondition;
				reducedNonDeferAccess = nonDeferAccess;
				existingEntries.set(connection.module, {
					runtimeCondition,
					nonDeferAccess
				});
			}
			if (list.length > 0) {
				const lastItem = list[list.length - 1];
				if (
					lastItem.type === "external" &&
					lastItem.module === connection.module
				) {
					lastItem.runtimeCondition = mergeRuntimeCondition(
						lastItem.runtimeCondition,
						reducedRuntimeCondition,
						runtime
					);
					lastItem.nonDeferAccess = mergeNonDeferAccess(
						lastItem.nonDeferAccess,
						reducedNonDeferAccess
					);
					return;
				}
			}
			list.push({
				type: "external",
				wrapped: wrappedModules.has(connection.module),
				get module() {
					// We need to use a getter here, because the module in the dependency
					// could be replaced by some other process (i. e. also replaced with a
					// concatenated module)
					return connection.module;
				},
				runtimeCondition: reducedRuntimeCondition,
				nonDeferAccess: reducedNonDeferAccess
			});
		};

		/**
		 * Lists a module and, depth first, everything it concatenates, each after its imports.
		 * An explicit stack keeps a long import cycle from overflowing the call stack.
		 * @param {ModuleGraphConnection} connection graph connection
		 * @param {RuntimeSpec | true} runtimeCondition runtime condition
		 * @param {NonDeferAccess} nonDeferAccess non-defer access
		 * @returns {void}
		 */
		const enterModule = (connection, runtimeCondition, nonDeferAccess) => {
			/** @type {{ connection: ModuleGraphConnection, module: Module, runtimeCondition: RuntimeSpec | true, nonDeferAccess: NonDeferAccess, lazy: boolean, imports: Iterator<{ connection: ModuleGraphConnection, runtimeCondition: RuntimeSpec | true, nonDeferAccess: NonDeferAccess }>, importSlots: ImportSlot[] | undefined }[]} */
			const stack = [];
			/**
			 * @param {{ connection: ModuleGraphConnection, nonDeferAccess: NonDeferAccess }} reference reference
			 * @param {boolean} fromLazy whether the importing module runs lazily
			 * @returns {boolean} whether the reached module runs lazily from here
			 */
			const isLazy = (reference, fromLazy) =>
				fromLazy ||
				!reference.nonDeferAccess ||
				isRequire(reference.connection);
			/** @type {{ connection: ModuleGraphConnection, runtimeCondition: RuntimeSpec | true, nonDeferAccess: NonDeferAccess, lazy: boolean } | undefined} */
			let next = {
				connection,
				runtimeCondition,
				nonDeferAccess,
				lazy: isLazy({ connection, nonDeferAccess }, false)
			};
			for (;;) {
				if (next !== undefined) {
					const module = next.connection.module;
					const imports = enterModuleOnce(
						next.connection,
						next.runtimeCondition,
						next.nonDeferAccess,
						next.lazy
					);
					if (imports !== undefined) {
						// a hoisted body runs at load time, however it was reached
						const lazy = next.lazy && canBeWrapped(module);
						stack.push({
							...next,
							lazy,
							module,
							imports,
							importSlots: createImportSlots(module)
						});
					}
					next = undefined;
				}
				if (stack.length === 0) return;
				const frame = stack[stack.length - 1];
				const step = frame.imports.next();
				if (!step.done) {
					recordImportSlot(frame.importSlots, step.value.connection);
					next = { ...step.value, lazy: isLazy(step.value, frame.lazy) };
					continue;
				}
				stack.pop();
				list.push({
					type: "concatenated",
					wrapped: needWrapped(frame.module),
					module: frame.connection.module,
					runtimeCondition: frame.runtimeCondition,
					nonDeferAccess: frame.nonDeferAccess,
					importSlots: frame.importSlots
				});
			}
		};

		/**
		 * Lists a root after its imports, unless an earlier root already reached it.
		 * @param {Module} root the root module
		 * @returns {void}
		 */
		const enterRoot = (root) => {
			if (existingEntries.has(root)) return;
			existingEntries.set(root, {
				runtimeCondition: true,
				nonDeferAccess: true
			});
			const imports = getConcatenatedImports(root);
			const importSlots = createImportSlots(root);
			for (const { connection, runtimeCondition, nonDeferAccess } of imports) {
				recordImportSlot(importSlots, connection);
				enterModule(connection, runtimeCondition, nonDeferAccess);
			}
			list.push({
				type: "concatenated",
				wrapped: needWrapped(root),
				module: root,
				runtimeCondition: true,
				nonDeferAccess: true,
				importSlots
			});
		};
		const { linkedModules } = this;
		if (linkedModules === undefined) {
			enterRoot(rootModule);
		} else {
			// a linked scope has a root per module other chunks import
			for (const root of linkedModules) enterRoot(root);
		}

		// A lazily evaluated member may only depend on lazily evaluated members,
		// so wrapping propagates forward from every `require()` target along all
		// import edges, ESM included.
		/** @type {Set<Module>} */
		const modules = new Set(wrappedModules);
		for (const entry of list) {
			if (entry.wrapped) modules.add(entry.module);
		}
		const queue = [...modules];
		for (let i = 0; i < queue.length; i++) {
			const targets = importConnections.get(queue[i]);
			if (targets === undefined) continue;
			for (const target of targets) {
				if (modules.has(target)) continue;
				modules.add(target);
				queue.push(target);
			}
		}
		for (const entry of list) {
			if (
				!entry.wrapped &&
				modules.has(entry.module) &&
				canBeWrapped(entry.module)
			) {
				entry.wrapped = true;
			}
		}
		return list;
	}

	/**
	 * @param {Module} rootModule the root module of the concatenation
	 * @param {Set<Module>} modules all modules in the concatenation (including the root module)
	 * @param {AssociatedObjectForCache | undefined} associatedObjectForCache object for caching
	 * @param {HashFunction} hashFunction hash function to use
	 * @returns {string} the identifier
	 */
	static _createIdentifier(
		rootModule,
		modules,
		associatedObjectForCache,
		hashFunction
	) {
		const cachedMakePathsRelative = makePathsRelative.bindContextCache(
			/** @type {string} */ (rootModule.context),
			associatedObjectForCache
		);
		/** @type {string[]} */
		const identifiers = Array.from(modules, (module) =>
			cachedMakePathsRelative(module.identifier())
		);
		identifiers.sort();
		const hash = createHash(hashFunction);
		hash.update(identifiers.join(" "));
		return `${rootModule.identifier()}|${hash.digest("hex")}`;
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
		for (const module of this._modules) {
			module.addCacheDependencies(
				fileDependencies,
				contextDependencies,
				missingDependencies,
				buildDependencies
			);
		}
	}

	// WHY: how the inner modules become one flat source. Stages [1]-[5] only mutate
	// the per-module info records (names, ReplaceSource patches); stages [6]-[9]
	// append to the single output ConcatSource, in exactly the order shown.
	//
	//  _getModulesWithInfo() - ordered concatenation list + one info per module
	//  |     (concatenated [+wrapped] | external | reference)
	//  v
	//  [1] ANALYSE - inner codeGeneration() per module, into a ConcatenationScope
	//  |     plain    -> ReplaceSource + scope analysis
	//  |     wrapped  -> ReplaceSource only, body kept verbatim
	//  |     external -> nothing yet, rendered as a require() below
	//  [2] RESERVE - free globals of the analysed bodies enter allUsedNames, so
	//  |     renaming in [3] can't shadow them (a wrapped body is not analysed;
	//  |     the reserved `__webpack_` prefix protects it)
	//  [3] RENAME - module-scope variables renamed inside the ReplaceSource, then
	//  |     the generated names allocated: wrapper accessor, namespace object,
	//  |     interop helpers, external import variable
	//  [4] LINK - __WEBPACK_MODULE_REFERENCE__ tokens replaced by their final
	//  |     binding; through the scopes for analysed bodies, by name for wrapped
	//  [5] COLLECT EXPORTS - root exports split into used / unused / inlined
	//  v
	//  ---- from here on everything is appended to the result ConcatSource ----
	//  |
	//  [6] EMIT EXPORTS - __esModule flag + exports getters, UNUSED/INLINED lists
	//  [7] BUILD NS - namespace object sources built as strings (not emitted yet)
	//  [8] DEFINE - everything that must exist before any body runs: namespace
	//  |     objects, wrapper accessors (wrapped modules and wrapped externals),
	//  |     deferred external loaders
	//  [9] EVALUATE - bodies in concatenation order: plain bodies inline, externals
	//  |     as require(); a wrapped body stays behind its accessor
	//  v
	//  [10] RESULT - CodeGenerationResult { sources, data, runtimeRequirements }
	/**
	 * Generates code and runtime requirements for this module.
	 * @param {CodeGenerationContext} context context for code generation
	 * @returns {CodeGenerationResult} result
	 */
	codeGeneration(context) {
		return /** @type {CodeGenerationResult} */ (this._generate(context, false));
	}

	/**
	 * Generates code, sending the inner modules' scope parses to threads with
	 * `experiments.threads`: the result is then a promise of a function that
	 * finishes it once they are back.
	 * @param {CodeGenerationContext} context context for code generation
	 * @returns {CodeGenerationResult | Promise<() => CodeGenerationResult>} the result, or a promise of a function that finishes it
	 */
	deferrableCodeGeneration(context) {
		return this._generate(context, true);
	}

	/**
	 * @param {CodeGenerationContext} context context for code generation
	 * @param {boolean} deferrable whether scope parses may go to threads
	 * @returns {CodeGenerationResult | Promise<() => CodeGenerationResult>} the result, or a promise of a function that finishes it
	 */
	_generate(context, deferrable) {
		const {
			dependencyTemplates,
			runtimeTemplate,
			moduleGraph,
			chunkGraph,
			runtime: generationRuntime,
			runtimes,
			codeGenerationResults
		} = context;
		// What a deferred generation analysed before its scope parses came back
		const prepared = this._preparedGeneration;
		this._preparedGeneration = undefined;
		const { concatenatedModuleInfo } = ConcatenatedModule.getCompilationHooks(
			this.compilation
		);

		/** @type {Map<string, ReturnType<typeof ConcatenationScope.matchModuleReference>>} */
		const moduleReferences = new Map();
		/**
		 * Parses each reference once during this generation.
		 * @param {string} name reference identifier
		 * @returns {ReturnType<typeof ConcatenationScope.matchModuleReference>} parsed reference
		 */
		const matchModuleReference = (name) => {
			let match = moduleReferences.get(name);
			if (match === undefined) {
				match = ConcatenationScope.matchModuleReference(name);
				moduleReferences.set(name, match);
			}
			return match;
		};

		/** @type {RuntimeRequirements} */
		const runtimeRequirements = new Set();
		const runtime = intersectRuntime(generationRuntime, this._runtime);

		const requestShortener = runtimeTemplate.requestShortener;
		// Meta info for each module, in evaluation order (repeats become references)
		const [modulesWithInfo, moduleToInfoMap] =
			prepared !== undefined
				? prepared.modules
				: this._getModulesWithInfo(moduleGraph, runtime);

		// This module's body is the root's body, so a wrapped root still evaluates
		// at its slot. No import edge inside the concatenation expresses that.
		const rootModuleInfo = moduleToInfoMap.get(this.rootModule);
		if (rootModuleInfo !== undefined) rootModuleInfo.eager = true;

		// State shared by all stages below, in the order they are filled

		// List of all used names to avoid conflicts
		const allUsedNames =
			prepared !== undefined ? prepared.allUsedNames : new Set(RESERVED_NAMES);
		// a hoisted namespace object's dynamic re-export declares these at the top level
		allUsedNames.add("__WEBPACK_REEXPORT_OBJECT__");
		allUsedNames.add("__WEBPACK_IMPORT_KEY__");

		// a linked scope whose init functions take the runtime declares it at the top level
		const linkedRuntime =
			this.linkedModules !== undefined &&
			this.linkedModules.some((member) => {
				const binding = getLinkedBindings().getLinkedBinding(
					moduleGraph,
					member
				);
				return binding !== undefined && binding.runtime;
			});
		// a linked scope shares its chunk's top level, where the runtime and the entry startup bind these
		if (this.linkedModules !== undefined) {
			allUsedNames.add(RuntimeGlobals.require);
			allUsedNames.add(RuntimeGlobals.exports);
			allUsedNames.add("__webpack_exec__");
		}

		// Updated Top level declarations are created by renaming
		/** @type {TopLevelDeclarations} */
		const topLevelDeclarations = new Set();

		// Free names remaining in the rendered source (runtime globals are
		// tracked by runtimeRequirements instead)
		/** @type {Set<string>} */
		const freeNames = new Set();

		// List of additional names in scope for module references
		/** @type {UsedNamesInScopeInfo} */
		const usedNamesInScopeInfo = new Map();

		// Set of already checked scopes
		/** @type {Set<Scope>} */
		const ignoredScopes = new Set();

		// Set with modules that need a generated namespace object
		/** @type {NeededNamespaceObjects} */
		const neededNamespaceObjects = new Set();

		// Set with modules whose mangled namespace escapes as a whole value and
		// therefore needs a decoupled namespace object keyed by the original names
		/** @type {Set<ConcatenatedModuleInfo | ExternalModuleInfo>} */
		const neededEscapeNamespaceObjects = new Set();

		// #region [1] ANALYSE: run each inner module's own codeGeneration and
		// scope-analyse the body; a non-wrapped one keeps its scopes for [3]
		if (prepared === undefined) {
			// With webpack's threads and a caller that takes a deferred result, the
			// scope parses run on threads while the inner modules generate here
			const workerPool =
				deferrable && this.compilation.options.experiments.threads
					? this.compilation.compiler.getWorkerPool()
					: undefined;
			const batch =
				workerPool !== undefined ? createScopeBatch(workerPool) : undefined;
			/** @type {Promise<void>[]} */
			const pending = [];
			try {
				for (const info of moduleToInfoMap.values()) {
					const analysis = this._analyseModule(
						moduleToInfoMap,
						info,
						dependencyTemplates,
						runtimeTemplate,
						moduleGraph,
						chunkGraph,
						runtime,
						runtimes,
						/** @type {CodeGenerationResults} */
						(codeGenerationResults),
						allUsedNames,
						batch
					);
					if (analysis !== undefined) pending.push(analysis);
				}
			} catch (err) {
				// the parses already sent may still fail: handled, as this error wins
				for (const analysis of pending) analysis.catch(() => {});
				throw err;
			}
			if (batch !== undefined) batch.flush();
			if (pending.length > 0) {
				// Generated again once the parses are back, from what [1] analysed
				return Promise.all(pending).then(() => () => {
					this._preparedGeneration = {
						modules: [modulesWithInfo, moduleToInfoMap],
						allUsedNames
					};
					return this.codeGeneration(context);
				});
			}
		}
		this._previousModuleInfos = this._isGeneratedAgain(moduleToInfoMap)
			? moduleToInfoMap
			: undefined;
		// #endregion

		/**
		 * Lazily allocates a decoupled namespace object for a concatenated module
		 * whose exports are mangled, so an escaping whole-namespace value still
		 * exposes the original export names. Returns undefined when no export is
		 * mangled (the regular namespace object can be used as-is).
		 * @param {ConcatenatedModuleInfo | ExternalModuleInfo} info module info
		 * @returns {string | undefined} the escape namespace object name
		 */
		const getEscapeNamespaceObjectName = (info) => {
			// Only a hoisted member's namespaceExportSymbol is a real variable
			// holding the original names; a wrapped one reuses the field for its
			// `X_namespaceFn()` call, which exposes the mangled keys
			if (
				info.type === "concatenated" &&
				!info.wrapped &&
				info.namespaceExportSymbol
			) {
				return undefined;
			}

			// Deferred external modules keep their special deferred namespace object
			// and are rendered through a different path that wouldn't emit ours.
			if (info.type === "external" && info.deferred) {
				return undefined;
			}
			// Only real ES module namespaces are decoupled; non-harmony modules use
			// their interop/fake namespace object as before.
			const buildMeta = /** @type {BuildMeta} */ (info.module.buildMeta);
			if (!buildMeta || buildMeta.exportsType !== "namespace") return undefined;
			if (info.escapeNamespaceObjectName !== undefined) {
				return info.escapeNamespaceObjectName;
			}
			const exportsInfo = moduleGraph.getExportsInfo(info.module);
			// Its names are not mangled, and the wrapped binding is already the
			// namespace, so a decoupled object would only shadow it.
			if (
				/** @type {BuildInfo} */
				(info.module.buildInfo).specNamespaceObject
			) {
				return undefined;
			}

			let mangled = false;
			for (const exportInfo of exportsInfo.orderedExports) {
				if (exportInfo.provided === false) continue;
				const usedName = exportInfo.getUsedName(undefined, runtime);
				if (usedName === false || isInlinedUsedName(usedName)) continue;
				if (usedName !== exportInfo.name) {
					mangled = true;
					break;
				}
			}
			if (!mangled) return undefined;
			const name = findNewName(
				"namespaceObject",
				allUsedNames,
				/** @type {UsedNames} */ (new Set()),
				info.module.readableIdentifier(requestShortener)
			);
			allUsedNames.add(name);
			topLevelDeclarations.add(name);
			info.escapeNamespaceObjectName = name;
			neededEscapeNamespaceObjects.add(info);
			return name;
		};

		// #region [2] RESERVE: the free globals of every analysed body. Claiming
		// them up front is what lets [3] rename without shadowing any of them
		for (const info of modulesWithInfo) {
			if (info.type === "concatenated") {
				if (info.wrapped) {
					// The body is emitted verbatim and never renamed, so every identifier
					// in it is claimed: its declarations must not shadow a name [3]
					// generates, and its free globals must not be captured by one.
					for (const name of findIdentifiers(
						/** @type {Source} */ (info.internalSource)
					)) {
						allUsedNames.add(name);
					}
					// Only free identifiers are reference tokens: text spelled like one
					// in a string, regexp or comment is data. Binding a token here flags
					// the interop objects it needs, and [3] allocates their names.
					/** @type {Set<string>} */
					const visitedReferences = new Set();
					for (const reference of /** @type {Reference[]} */ (
						info.unresolvedReferences
					)) {
						const name = reference.identifier.name;
						if (!ConcatenationScope.isModuleReference(name)) {
							if (ConcatenationScope.isLeakedModuleReference(name)) {
								throw new Error(
									`Unsubstituted module reference "${name}" in ${info.module.readableIdentifier(
										requestShortener
									)}`
								);
							}
							freeNames.add(name);
							continue;
						}
						if (visitedReferences.has(name)) continue;
						visitedReferences.add(name);
						const match = matchModuleReference(name);
						if (!match) continue;
						const referencedInfo = modulesWithInfo[match.index];
						if (referencedInfo.type === "reference") {
							throw new Error("Module reference can't point to a reference");
						}
						if (
							match.mangleableNamespace &&
							match.ids.length === 0 &&
							getEscapeNamespaceObjectName(referencedInfo) !== undefined
						) {
							continue;
						}
						getFinalBinding(
							moduleGraph,
							referencedInfo,
							match.ids,
							moduleToInfoMap,
							runtime,
							requestShortener,
							runtimeTemplate,
							neededNamespaceObjects,
							match.call,
							match.deferredImport,
							/** @type {JavascriptModuleBuildMeta} */
							(info.module.buildMeta).strictHarmonyModule,
							match.asiSafe,
							match.moduleExportsAccess,
							match.requireCall
						);
					}
				} else {
					// ignore symbols from moduleScope
					if (info.moduleScope) {
						ignoredScopes.add(info.moduleScope);
					}

					// add global symbols
					if (info.unresolvedReferences) {
						for (const reference of info.unresolvedReferences) {
							const name = reference.identifier.name;
							if (ConcatenationScope.isModuleReference(name)) {
								const match = matchModuleReference(name);
								if (!match) continue;
								const referencedInfo = modulesWithInfo[match.index];
								if (referencedInfo.type === "reference") {
									throw new Error(
										"Module reference can't point to a reference"
									);
								}
								// An escaping mangled namespace resolves to its own decoupled
								// namespace object (a unique top-level name), so it neither needs
								// the regular namespace object nor super-class scope handling.
								if (
									match.mangleableNamespace &&
									match.ids.length === 0 &&
									getEscapeNamespaceObjectName(referencedInfo) !== undefined
								) {
									continue;
								}
								const binding = getFinalBinding(
									moduleGraph,
									referencedInfo,
									match.ids,
									moduleToInfoMap,
									runtime,
									requestShortener,
									runtimeTemplate,
									neededNamespaceObjects,
									false,
									match.deferredImport,
									/** @type {JavascriptModuleBuildMeta} */
									(info.module.buildMeta).strictHarmonyModule,
									true,
									match.moduleExportsAccess,
									match.requireCall
								);
								if (!binding.ids) continue;
								const { usedNames, alreadyCheckedScopes } =
									getUsedNamesInScopeInfo(
										usedNamesInScopeInfo,
										binding.info.module.identifier(),
										"name" in binding ? binding.name : ""
									);
								addScopeSymbols(
									reference.from,
									usedNames,
									alreadyCheckedScopes,
									ignoredScopes
								);
							} else {
								if (ConcatenationScope.isLeakedModuleReference(name)) {
									throw new Error(
										`Unsubstituted module reference "${name}" in ${info.module.readableIdentifier(
											requestShortener
										)}`
									);
								}
								allUsedNames.add(name);
								freeNames.add(name);
							}
						}
					}
				}
			}
		}
		// #endregion

		/**
		 * @param {string} name the name to find a new name for
		 * @param {ConcatenatedModuleInfo} info the info of the module
		 * @param {Reference[]} references the references to the name
		 * @returns {string | undefined} the new name or undefined if the name is not found
		 */
		const _findNewName = (name, info, references) => {
			const { usedNames, alreadyCheckedScopes } = getUsedNamesInScopeInfo(
				usedNamesInScopeInfo,
				info.module.identifier(),
				name
			);
			if (allUsedNames.has(name) || usedNames.has(name)) {
				for (const ref of references) {
					addScopeSymbols(
						ref.from,
						usedNames,
						alreadyCheckedScopes,
						ignoredScopes
					);
				}
				const newName = findNewName(
					name,
					allUsedNames,
					usedNames,
					info.module.readableIdentifier(requestShortener)
				);
				allUsedNames.add(newName);
				info.internalNames.set(name, newName);
				topLevelDeclarations.add(newName);
				return newName;
			}
		};

		/**
		 * @param {string} name the name to find a new name for
		 * @param {ConcatenatedModuleInfo} info the info of the module
		 * @param {Reference[]} references the references to the name
		 * @returns {string | undefined} the new name or undefined if the name is not found
		 */
		const _findNewNameForSpecifier = (name, info, references) => {
			const { usedNames: moduleUsedNames, alreadyCheckedScopes } =
				getUsedNamesInScopeInfo(
					usedNamesInScopeInfo,
					info.module.identifier(),
					name
				);
			/** @type {UsedNames} */
			const referencesUsedNames = new Set();
			for (const ref of references) {
				addScopeSymbols(
					ref.from,
					referencesUsedNames,
					alreadyCheckedScopes,
					ignoredScopes
				);
			}
			if (moduleUsedNames.has(name) || referencesUsedNames.has(name)) {
				const newName = findNewName(
					name,
					allUsedNames,
					new Set([...moduleUsedNames, ...referencesUsedNames]),
					info.module.readableIdentifier(requestShortener)
				);
				allUsedNames.add(newName);
				topLevelDeclarations.add(newName);
				return newName;
			}
		};

		// #region [3] RENAME: rename every module-scope variable inside its
		// ReplaceSource, then allocate the generated names (wrapper accessor,
		// namespace object, interop helpers, external import variable)
		for (const info of moduleToInfoMap.values()) {
			const { usedNames: namespaceObjectUsedNames } = getUsedNamesInScopeInfo(
				usedNamesInScopeInfo,
				info.module.identifier(),
				""
			);
			switch (info.type) {
				case "concatenated": {
					if (info.wrapped) {
						// A wrapped module declares one shared-scope name, the lazy accessor
						// holding its body. Stage 2 claimed that body's identifiers, so
						// findNewName avoids the ones that would shadow it from inside.
						const namespaceFnName = findNewName(
							"namespaceFn",
							allUsedNames,
							namespaceObjectUsedNames,
							info.module.readableIdentifier(requestShortener)
						);
						allUsedNames.add(namespaceFnName);
						topLevelDeclarations.add(namespaceFnName);
						info.namespaceFnName = namespaceFnName;
						// Every reference - `require()` and ESM import alike - reads the
						// live exports object through the accessor, so the namespace is
						// the call itself, not a variable. Not a declared name.
						info.namespaceObjectName = `${namespaceFnName}()`;
					} else {
						const variables = /** @type {Scope} */ (info.moduleScope).variables;
						for (const variable of variables) {
							const name = variable.name;
							const references = getAllReferences(variable);
							const newName = _findNewName(name, info, references);
							if (newName) {
								const source = /** @type {ReplaceSource} */ (info.source);
								/** @type {Set<ScopeIdentifier>} */
								const allIdentifiers = new Set();
								for (const r of references) allIdentifiers.add(r.identifier);
								for (const identifier of variable.identifiers) {
									allIdentifiers.add(identifier);
								}
								const shorthandStarts =
									/** @type {NonNullable<ConcatenatedModuleInfo["shorthandIdentifierStarts"]>} */
									(info.shorthandIdentifierStarts);
								for (const identifier of allIdentifiers) {
									if (shorthandStarts.has(identifier.start)) {
										source.replace(
											identifier.start,
											identifier.end - 1,
											expandShorthandProperty(name, newName)
										);
										continue;
									}
									source.replace(identifier.start, identifier.end - 1, newName);
								}
							} else {
								allUsedNames.add(name);
								info.internalNames.set(name, name);
								topLevelDeclarations.add(name);
							}
						}
						/** @type {string} */
						let namespaceObjectName;
						if (info.namespaceExportSymbol) {
							namespaceObjectName =
								/** @type {string} */
								(info.internalNames.get(info.namespaceExportSymbol));
						} else {
							namespaceObjectName = findNewName(
								"namespaceObject",
								allUsedNames,
								namespaceObjectUsedNames,
								info.module.readableIdentifier(requestShortener)
							);
							allUsedNames.add(namespaceObjectName);
						}
						info.namespaceObjectName = namespaceObjectName;
						topLevelDeclarations.add(namespaceObjectName);
						if (info.initLayout !== undefined) {
							const initName = findNewName(
								"init",
								allUsedNames,
								namespaceObjectUsedNames,
								info.module.readableIdentifier(requestShortener)
							);
							allUsedNames.add(initName);
							topLevelDeclarations.add(initName);
							info.initName = initName;
						}
					}
					break;
				}
				case "external": {
					const externalName = findNewName(
						"",
						allUsedNames,
						namespaceObjectUsedNames,
						info.module.readableIdentifier(requestShortener)
					);
					allUsedNames.add(externalName);
					info.name = externalName;
					topLevelDeclarations.add(externalName);

					if (info.wrapped) {
						const namespaceFnName = findNewName(
							"namespaceFn",
							allUsedNames,
							namespaceObjectUsedNames,
							info.module.readableIdentifier(requestShortener)
						);
						allUsedNames.add(namespaceFnName);
						info.namespaceFnName = namespaceFnName;
						topLevelDeclarations.add(namespaceFnName);
					}

					if (info.deferred) {
						const externalName = findNewName(
							"deferred",
							allUsedNames,
							namespaceObjectUsedNames,
							info.module.readableIdentifier(requestShortener)
						);
						allUsedNames.add(externalName);
						info.deferredName = externalName;
						topLevelDeclarations.add(externalName);

						const externalNameInterop = findNewName(
							"deferredNamespaceObject",
							allUsedNames,
							namespaceObjectUsedNames,
							info.module.readableIdentifier(requestShortener)
						);
						allUsedNames.add(externalNameInterop);
						info.deferredNamespaceObjectName = externalNameInterop;
						topLevelDeclarations.add(externalNameInterop);
					}
					break;
				}
			}
			const buildMeta = /** @type {BuildMeta} */ (info.module.buildMeta);
			if (buildMeta.exportsType !== "namespace") {
				const externalNameInterop = findNewName(
					"namespaceObject",
					allUsedNames,
					namespaceObjectUsedNames,
					info.module.readableIdentifier(requestShortener)
				);
				allUsedNames.add(externalNameInterop);
				info.interopNamespaceObjectName = externalNameInterop;
				topLevelDeclarations.add(externalNameInterop);
			}
			// Allocated even while unused: the namespace object pass below can be
			// the first to request this "default-only" namespace.
			if (
				buildMeta.exportsType === "default" &&
				buildMeta.defaultObject !== "redirect"
			) {
				const externalNameInterop = findNewName(
					"namespaceObject2",
					allUsedNames,
					namespaceObjectUsedNames,
					info.module.readableIdentifier(requestShortener)
				);
				allUsedNames.add(externalNameInterop);
				info.interopNamespaceObject2Name = externalNameInterop;
				topLevelDeclarations.add(externalNameInterop);
			}
			if (buildMeta.exportsType === "dynamic" || !buildMeta.exportsType) {
				const externalNameInterop = findNewName(
					"default",
					allUsedNames,
					namespaceObjectUsedNames,
					info.module.readableIdentifier(requestShortener)
				);
				allUsedNames.add(externalNameInterop);
				info.interopDefaultAccessName = externalNameInterop;
				topLevelDeclarations.add(externalNameInterop);
			}
		}
		// #endregion

		// #region [4] LINK: resolve each cross-module reference token to the final
		// name picked in [3] and patch it in. Must run after [3] - a reference can
		// only be resolved once its target has been named
		for (const info of moduleToInfoMap.values()) {
			if (info.type !== "concatenated") continue;
			if (!info.wrapped) {
				// group references by name
				/** @type {Map<string, Reference[]>} */
				const referencesByName = new Map();
				for (const reference of /** @type {Reference[]} */ (
					info.unresolvedReferences
				)) {
					const name = reference.identifier.name;
					// a free global has nothing to link, so it gets no group
					if (matchModuleReference(name) === null) continue;
					let references = referencesByName.get(name);
					if (references === undefined) {
						referencesByName.set(name, (references = []));
					}
					references.push(reference);
				}
				for (const [name, references] of referencesByName) {
					const match = matchModuleReference(name);
					if (match) {
						const referencedInfo = modulesWithInfo[match.index];
						if (referencedInfo.type === "reference") {
							throw new Error("Module reference can't point to a reference");
						}
						const concatenationScope = /** @type {ConcatenatedModuleInfo} */ (
							referencedInfo
						).concatenationScope;
						const exportId = match.ids[0];
						const specifier =
							concatenationScope && concatenationScope.getRawExport(exportId);
						if (specifier) {
							const newName = _findNewNameForSpecifier(
								specifier,
								info,
								references
							);
							const initFragmentChanged =
								newName &&
								concatenatedModuleInfo.call(
									{
										rawExportMap: new Map([[exportId, newName]])
									},
									/** @type {ConcatenatedModuleInfo} */ (referencedInfo)
								);
							if (initFragmentChanged) {
								concatenationScope.setRawExportMap(exportId, newName);
							}
						}
						// A whole-namespace value that escapes: when the module's exports
						// are mangled, point it at a decoupled namespace object that keeps
						// the original names so untracked access keeps working.
						const escapeName =
							match.mangleableNamespace && match.ids.length === 0
								? getEscapeNamespaceObjectName(referencedInfo)
								: undefined;
						const finalName =
							escapeName !== undefined
								? escapeName
								: getFinalName(
										moduleGraph,
										referencedInfo,
										match.ids,
										moduleToInfoMap,
										runtime,
										requestShortener,
										runtimeTemplate,
										neededNamespaceObjects,
										match.call,
										match.deferredImport,
										!match.directImport,
										/** @type {JavascriptModuleBuildMeta} */
										(info.module.buildMeta).strictHarmonyModule,
										match.asiSafe,
										match.moduleExportsAccess,
										match.requireCall
									);

						for (const reference of references) {
							const { identifier } = reference;
							const source = /** @type {ReplaceSource} */ (info.source);
							source.replace(
								identifier.start,
								replacedReferenceEnd(info, identifier),
								finalName
							);
						}
					}
				}
			} else {
				// The same free identifiers [2] resolved; the body is not renamed, so
				// there is no scope to consult, only each token's final name.
				/** @type {Map<string, string>} */
				const finalNames = new Map();
				const source = /** @type {ReplaceSource} */ (info.source);
				for (const reference of /** @type {Reference[]} */ (
					info.unresolvedReferences
				)) {
					const name = reference.identifier.name;
					let finalName = finalNames.get(name);
					if (finalName === undefined) {
						const match = matchModuleReference(name);
						if (!match) continue;
						const referencedInfo = modulesWithInfo[match.index];
						if (referencedInfo.type === "reference") {
							throw new Error("Module reference can't point to a reference");
						}
						// Same escaping whole-namespace rule as the hoisted branch above: a
						// wrapped target resolves to its `X_namespaceFn()` exports object,
						// whose keys are the mangled ones.
						const escapeName =
							match.mangleableNamespace && match.ids.length === 0
								? getEscapeNamespaceObjectName(referencedInfo)
								: undefined;
						finalName =
							escapeName !== undefined
								? escapeName
								: getFinalName(
										moduleGraph,
										referencedInfo,
										match.ids,
										moduleToInfoMap,
										runtime,
										requestShortener,
										runtimeTemplate,
										neededNamespaceObjects,
										match.call,
										match.deferredImport,
										!match.directImport,
										/** @type {JavascriptModuleBuildMeta} */
										(info.module.buildMeta).strictHarmonyModule,
										match.asiSafe,
										match.moduleExportsAccess,
										match.requireCall
									);
						finalNames.set(name, finalName);
					}
					const { identifier } = reference;
					source.replace(
						identifier.start,
						replacedReferenceEnd(info, identifier),
						finalName
					);
				}
			}
		}
		// #endregion

		// #region [5] COLLECT EXPORTS: split the root module's exports into used,
		// unused and inlined. Used ones stay thunks, since resolving one can still
		// register a namespace object that stage 7 must see.
		/** @type {Map<string, (requestShortener: RequestShortener) => string>} */
		const exportsMap = new Map();

		// Set with all root exposed unused exports
		/** @type {Set<string>} */
		const unusedExports = new Set();
		// Set with all root exposed exports that were substituted with inlined literals
		/** @type {Set<string>} */
		const inlinedExports = new Set();

		const rootInfo =
			/** @type {ConcatenatedModuleInfo} */
			(moduleToInfoMap.get(this.rootModule));
		const strictHarmonyModule =
			/** @type {JavascriptModuleBuildMeta} */
			(rootInfo.module.buildMeta).strictHarmonyModule;
		const exportsInfo = moduleGraph.getExportsInfo(rootInfo.module);
		// null prototype, so an export named `__proto__` is an own property
		/** @type {Record<string, string>} */
		const exportsFinalName = Object.create(null);
		// a linked scope exports natively, every root alike (see stage [9])
		for (const exportInfo of this.linkedModules
			? []
			: exportsInfo.orderedExports) {
			const name = exportInfo.name;
			if (exportInfo.provided === false) continue;
			const used = exportInfo.getUsedName(undefined, runtime);
			if (used === false) {
				unusedExports.add(name);
				continue;
			}
			if (isInlinedUsedName(used)) {
				inlinedExports.add(name);
				continue;
			}
			exportsMap.set(used, (requestShortener) => {
				try {
					const finalName = getFinalName(
						moduleGraph,
						rootInfo,
						[name],
						moduleToInfoMap,
						runtime,
						requestShortener,
						runtimeTemplate,
						neededNamespaceObjects,
						false,
						false,
						false,
						strictHarmonyModule,
						true
					);
					exportsFinalName[used] = finalName;
					return `/* ${
						exportInfo.isReexport() ? "reexport" : "binding"
					} */ ${finalName}`;
				} catch (err) {
					/** @type {Error} */
					(err).message +=
						`\nwhile generating the root export '${name}' (used name: '${used}')`;
					throw err;
				}
			});
		}
		// #endregion

		// before [7], as an exported namespace object needs building there
		const linkedExportsSource = this.linkedModules
			? this._renderLinkedExports(
					moduleToInfoMap,
					runtime,
					requestShortener,
					runtimeTemplate,
					neededNamespaceObjects
				)
			: undefined;

		// #region [6] EMIT EXPORTS: first thing in the output - the exports getters
		// must exist before any body runs, so circular importers see them
		const result = new ConcatSource();

		// add harmony compatibility flag (must be first because of possible circular dependencies)
		let shouldAddHarmonyFlag = false;
		const rootExportsInfo = moduleGraph.getExportsInfo(this);
		if (
			rootExportsInfo.otherExportsInfo.getUsed(runtime) !== UsageState.Unused ||
			rootExportsInfo.getReadOnlyExportInfo("__esModule").getUsed(runtime) !==
				UsageState.Unused
		) {
			shouldAddHarmonyFlag = true;
		}

		/** @type {string | undefined} */
		let onDemandExportsSource;
		const meta = moduleGraph.getMetaIfExisting(this);
		const onDemandExports = meta !== undefined && meta.onDemandExports === true;
		// Definitions left out on demand ask apart, so the rest's needs stay known.
		/** @type {RuntimeRequirements} */
		const exportsRequirements = onDemandExports
			? new Set()
			: runtimeRequirements;
		// Without computed keys a `__proto__` getter is defined outside the literal.
		const computedKeys = runtimeTemplate.supportsComputedPropertyKey();
		// define exports
		if (exportsMap.size > 0) {
			/** @type {string[]} */
			const definitions = [];
			/** @type {string | undefined} */
			let protoGetter;
			for (const [key, value] of exportsMap) {
				const getter = runtimeTemplate.returningFunction(
					value(requestShortener)
				);
				if (key === "__proto__" && !computedKeys) {
					protoGetter = getter;
				} else {
					definitions.push(`\n  ${propertyName(key)}: ${getter}`);
				}
			}

			exportsRequirements.add(RuntimeGlobals.exports);
			exportsRequirements.add(RuntimeGlobals.definePropertyGetters);

			// Goes with the definitions below: whoever takes those over emits both,
			// and the marker has to stay in front of them.
			const harmonyFlagSource = shouldAddHarmonyFlag
				? `// ESM COMPAT FLAG\n${runtimeTemplate.defineEsModuleFlagStatement({
						exportsArgument: this.exportsArgument,
						runtimeRequirements: exportsRequirements
					})}`
				: "";

			const exportsSource =
				"\n// EXPORTS\n" +
				`${RuntimeGlobals.definePropertyGetters}(${
					this.exportsArgument
				}, ${renderGetterDefinitions(definitions, protoGetter)});\n`;

			if (onDemandExports) {
				onDemandExportsSource = `${harmonyFlagSource}${exportsSource}`;
			} else {
				result.add(harmonyFlagSource);
				result.add(exportsSource);
			}
		}

		// list unused exports
		if (unusedExports.size > 0) {
			result.add(
				`\n${Template.toLineComment(
					`UNUSED EXPORTS: ${joinIterableWithComma(unusedExports)}`
				)}\n`
			);
		}

		// list inlined exports
		if (inlinedExports.size > 0) {
			result.add(
				`\n${Template.toLineComment(
					`INLINED EXPORTS: ${joinIterableWithComma(inlinedExports)}`
				)}\n`
			);
		}
		// #endregion

		// #region [7] BUILD NS: namespace object sources are built as strings here
		// and emitted by stage 8; an external's goes next to its import variable or
		// accessor instead, defined later.

		// a linked scope runs where no `__webpack_require__` is bound
		const linked = this.linkedModules !== undefined;
		// WHY: a bundler consuming an ESM library can't drop `.r`/`.d` calls, so
		// each namespace object is one pure expression it removes when unread. It
		// needs computed keys and `Symbol`, which `.r` checks for at runtime.
		const pure =
			!linked &&
			computedKeys &&
			runtimeTemplate.supportsSymbol() &&
			isEsmLibraryOutput(runtimeTemplate.compilation.options.output);
		const inline = linked || pure;
		// Decoupled namespace objects for escaping mangled namespaces carry the same
		// getters keyed by the original export names, so untracked access by name
		// keeps working. Built first, so any nested namespace they pull in exists.
		/** @type {Map<ConcatenatedModuleInfo | ExternalModuleInfo, string>} */
		const escapeNamespaceObjectSources = new Map();
		for (const info of neededEscapeNamespaceObjects) {
			/** @type {string[]} */
			const nsObj = [];
			/** @type {string | undefined} */
			let protoGetter;
			const exportsInfo = moduleGraph.getExportsInfo(info.module);
			for (const exportInfo of exportsInfo.orderedExports) {
				if (exportInfo.provided === false) continue;
				const usedName = exportInfo.getUsedName(undefined, runtime);
				if (usedName === false) continue;
				/** @type {string} */
				let getter;
				if (isInlinedUsedName(usedName)) {
					getter = runtimeTemplate.returningFunction(
						usedName.render(
							Template.toNormalComment(
								`inlined export ${propertyAccess([exportInfo.name])}`
							)
						)
					);
				} else {
					// External (non-concatenated) modules are accessed through their
					// import variable; concatenated ones resolve to an internal binding.
					const linkedBinding =
						info.type === "external" && runtimeTemplate._crossChunkImports
							? getLinkedBindings().getLinkedBinding(moduleGraph, info.module)
							: undefined;
					// a linked module's exports are read through the namespace object its scope exports
					const finalName =
						linkedBinding !== undefined
							? `${getLinkedReference(
									runtimeTemplate,
									/** @type {ExternalModuleInfo} */ (info),
									linkedBinding,
									""
								)}${propertyAccess([usedName])}`
							: info.type === "external"
								? `${getExternalModuleExpr(info)}${propertyAccess([usedName])}`
								: getFinalName(
										moduleGraph,
										info,
										[exportInfo.name],
										moduleToInfoMap,
										runtime,
										requestShortener,
										runtimeTemplate,
										neededNamespaceObjects,
										false,
										false,
										undefined,
										/** @type {JavascriptModuleBuildMeta} */
										(info.module.buildMeta).strictHarmonyModule,
										true
									);
					getter = runtimeTemplate.returningFunction(finalName);
				}
				if (inline) {
					nsObj.push(renderLinkedNamespaceProperty(exportInfo.name, getter));
				} else if (exportInfo.name === "__proto__" && !computedKeys) {
					protoGetter = getter;
				} else {
					nsObj.push(`\n  ${propertyName(exportInfo.name)}: ${getter}`);
				}
			}
			const name = /** @type {string} */ (info.escapeNamespaceObjectName);
			if (inline) {
				escapeNamespaceObjectSources.set(
					info,
					`
${Template.toLineComment(
	`NAMESPACE OBJECT (decoupled): ${info.module.readableIdentifier(
		requestShortener
	)}`
)}
${renderLinkedNamespaceObject(name, nsObj, runtimeTemplate.supportsSymbol(), pure)}`
				);
				continue;
			}
			const hasGetters = nsObj.length > 0 || protoGetter !== undefined;
			const defineGetters = hasGetters
				? `${
						RuntimeGlobals.definePropertyGetters
					}(${name}, ${renderGetterDefinitions(nsObj, protoGetter)});\n`
				: "";
			if (hasGetters) {
				runtimeRequirements.add(RuntimeGlobals.definePropertyGetters);
			}
			escapeNamespaceObjectSources.set(
				info,
				`
${Template.toLineComment(
	`NAMESPACE OBJECT (decoupled): ${info.module.readableIdentifier(
		requestShortener
	)}`
)}
var ${name} = {};
${RuntimeGlobals.makeNamespaceObject}(${name});
${defineGetters}`
			);
			runtimeRequirements.add(RuntimeGlobals.makeNamespaceObject);
		}

		// generate namespace objects
		/** @type {Map<ConcatenatedModuleInfo, string>} */
		const namespaceObjectSources = new Map();
		// The exports an `export *` target only has at runtime, copied in where the
		// re-exporting module's import returns.
		/** @type {{ slot: number, index: number, order: number, source: string }[]} */
		const dynamicReexports = [];
		const concatenationList = this._getConcatenationList(runtime, moduleGraph);
		for (const info of neededNamespaceObjects) {
			if (
				info.namespaceExportSymbol ||
				// Skip constructing namespace object generated for wrapped module
				info.wrapped
			) {
				continue;
			}
			/** @type {string[]} */
			const nsObj = [];
			/** @type {string | undefined} */
			let protoGetter;
			const exportsInfo = moduleGraph.getExportsInfo(info.module);
			/** @type {Set<string> | undefined} */
			let knownReexports;
			for (const exportInfo of exportsInfo.orderedExports) {
				if (exportInfo.provided === false) continue;
				if (exportInfo.provided === null && exportInfo.isReexport()) {
					if (knownReexports === undefined) {
						knownReexports = getKnownReexports(
							moduleGraph,
							info.module,
							runtime
						);
					}
					// `dynamicReexports` adds it when the target has it at runtime
					if (!knownReexports.has(exportInfo.name)) continue;
				}
				const usedName = exportInfo.getUsedName(undefined, runtime);
				if (usedName !== false && !isInlinedUsedName(usedName)) {
					const finalName = getFinalName(
						moduleGraph,
						info,
						[exportInfo.name],
						moduleToInfoMap,
						runtime,
						requestShortener,
						runtimeTemplate,
						neededNamespaceObjects,
						false,
						false,
						undefined,
						/** @type {JavascriptModuleBuildMeta} */
						(info.module.buildMeta).strictHarmonyModule,
						true
					);
					const getter = runtimeTemplate.returningFunction(finalName);
					if (inline) {
						nsObj.push(renderLinkedNamespaceProperty(usedName, getter));
					} else if (usedName === "__proto__" && !computedKeys) {
						protoGetter = getter;
					} else {
						nsObj.push(`\n  ${propertyName(usedName)}: ${getter}`);
					}
				}
			}
			const name = /** @type {string} */ (info.namespaceObjectName);
			if (linked) {
				namespaceObjectSources.set(
					info,
					`
${Template.toLineComment(
	`NAMESPACE OBJECT: ${info.module.readableIdentifier(requestShortener)}`
)}
${renderLinkedNamespaceObject(name, nsObj, runtimeTemplate.supportsSymbol())}`
				);
				continue;
			}
			const { importSlots = [] } = concatenationList[info.index];
			for (const dependency of info.module.dependencies) {
				if (!isDependencyKind(dependency, "esm-reexport")) continue;
				const mode = dependency.getMode(moduleGraph, runtime);
				const checkedItems = (mode.items || []).filter((item) => item.checked);
				if (mode.type !== "dynamic-reexport" && checkedItems.length === 0) {
					continue;
				}
				const target = getFinalName(
					moduleGraph,
					/** @type {ModuleInfo} */
					(
						moduleToInfoMap.get(
							/** @type {Module} */ (moduleGraph.getModule(dependency))
						)
					),
					[],
					moduleToInfoMap,
					runtime,
					requestShortener,
					runtimeTemplate,
					neededNamespaceObjects,
					false,
					false,
					undefined,
					/** @type {JavascriptModuleBuildMeta} */
					(info.module.buildMeta).strictHarmonyModule,
					true,
					true
				);
				const template =
					/** @type {InstanceType<typeof ESMExportImportedSpecifierDependency.Template>} */
					(
						dependencyTemplates.get(
							/** @type {DependencyConstructor} */ (dependency.constructor)
						)
					);
				/** @type {string} */
				let source;
				if (mode.type === "dynamic-reexport") {
					source = template.getDynamicReexportStatement(
						mode,
						target,
						name,
						runtimeTemplate,
						runtimeRequirements
					);
				} else {
					const connection =
						/** @type {ModuleGraphConnection} */
						(moduleGraph.getConnection(dependency));
					// A runtime reading none of these names may not have loaded the target
					const condition = runtimeTemplate.runtimeConditionExpression({
						chunkGraph,
						runtimeCondition: filterRuntime(runtime, (r) =>
							connection.isTargetActive(r)
						),
						runtime,
						runtimeRequirements
					});
					source = checkedItems
						.map((item) =>
							template.getConditionalReexportStatement(
								name,
								item.name,
								target,
								item.ids,
								runtimeRequirements,
								runtimeTemplate
							)
						)
						.join("");
					if (condition !== "true") {
						source = `if (${condition}) {\n${source}}\n`;
					}
				}
				const sourceOrder = /** @type {number} */ (dependency.sourceOrder);
				const nextImport = importSlots.find(
					(item) => item.sourceOrder > sourceOrder
				);
				dynamicReexports.push({
					slot: nextImport === undefined ? info.index : nextImport.slot,
					index: info.index,
					order: dynamicReexports.length,
					source
				});
			}
			if (pure) {
				namespaceObjectSources.set(
					info,
					`
${Template.toLineComment(
	`NAMESPACE OBJECT: ${info.module.readableIdentifier(requestShortener)}`
)}
${renderLinkedNamespaceObject(name, nsObj, runtimeTemplate.supportsSymbol(), true)}`
				);
				continue;
			}
			const hasGetters = nsObj.length > 0 || protoGetter !== undefined;
			const defineGetters = hasGetters
				? `${
						RuntimeGlobals.definePropertyGetters
					}(${name}, ${renderGetterDefinitions(nsObj, protoGetter)});\n`
				: "";
			if (hasGetters) {
				runtimeRequirements.add(RuntimeGlobals.definePropertyGetters);
			}
			namespaceObjectSources.set(
				info,
				`
${Template.toLineComment(
	`NAMESPACE OBJECT: ${info.module.readableIdentifier(requestShortener)}`
)}
var ${name} = {};
${RuntimeGlobals.makeNamespaceObject}(${name});
${defineGetters}`
			);
			runtimeRequirements.add(RuntimeGlobals.makeNamespaceObject);
		}
		// #endregion

		// #region [8] DEFINE: define required namespace objects and wrapper
		// (must be before evaluation modules - a cycle member calls another's
		// accessor before that module's own position in the order)

		// wrapper accessors are only called later, so their definitions may be
		// emitted in a stable order of their own instead of concatenation order
		/** @type {(ConcatenatedModuleInfo | ExternalModuleInfo)[]} */
		const wrappedInfos = [];
		for (const info of modulesWithInfo) {
			if (
				(info.type === "concatenated" || info.type === "external") &&
				info.wrapped
			) {
				wrappedInfos.push(info);
			}
		}
		const compareWrappedModules = compareModulesByFullName(
			runtimeTemplate.compilation.compiler
		);
		wrappedInfos.sort((a, b) => compareWrappedModules(a.module, b.module));

		for (const info of wrappedInfos) {
			if (info.type === "concatenated") {
				runtimeRequirements.add(RuntimeGlobals.concatenationWrap);
				const bodyRuntimeRequirements =
					/** @type {ReadOnlyRuntimeRequirements} */
					(info.runtimeRequirements);
				result.add(
					`\n${Template.toLineComment(
						`MODULE: ${info.module.readableIdentifier(requestShortener)}`
					)}\nvar ${info.namespaceFnName} = /*#__PURE__*/${
						RuntimeGlobals.concatenationWrap
					}(${runtimeTemplate.moduleFactoryFnHeader({
						module: info.module,
						// the trailing `module.exports` assignment below reads it
						needModule:
							Boolean(info.namespaceExportSymbol) ||
							bodyRuntimeRequirements.has(RuntimeGlobals.module),
						needExports: bodyRuntimeRequirements.has(RuntimeGlobals.exports),
						needRequire: false,
						needThisAsExports: bodyRuntimeRequirements.has(
							RuntimeGlobals.thisAsExports
						)
					})}\n`
				);
				result.add(/** @type {ReplaceSource} */ (info.source));
				// A generated body binds its value to a local rather than writing
				// exports, so hand that local to the accessor. The name is verbatim: a
				// wrapped body is not scope-analysed and keeps the reserved symbol.
				result.add(
					info.namespaceExportSymbol
						? `\n${info.module.moduleArgument}.exports = ${info.namespaceExportSymbol};\n});\n`
						: "\n});\n"
				);
				// its getters call the accessor lazily, so this may sit right after it
				const escapeSource = escapeNamespaceObjectSources.get(info);
				if (escapeSource) result.add(escapeSource);
			} else if (info.type === "external") {
				runtimeRequirements.add(RuntimeGlobals.require);
				const { runtimeCondition } = info;
				const condition = runtimeTemplate.runtimeConditionExpression({
					chunkGraph,
					runtimeCondition,
					runtime,
					runtimeRequirements
				});
				const moduleId = JSON.stringify(chunkGraph.getModuleId(info.module));
				const required = `${RuntimeGlobals.require}(${moduleId})`;

				// The wrapping happens per reference, so only the helper has to be
				// declared here.
				if (info.specNamespaceObjectUsed) {
					runtimeRequirements.add(RuntimeGlobals.specNamespaceObject);
				}

				// Memoized like an unwrapped binding: a module that drops its cache
				// entry (a Module Federation eager consume) would rerun on every use.
				// The interop objects and the eager call are rendered after this.
				const cached =
					info.cachedAccessUsed ||
					info.eager ||
					info.interopNamespaceObjectUsed ||
					info.interopNamespaceObject2Used ||
					info.interopDefaultAccessUsed;
				const name = /** @type {string} */ (info.name);
				// the body reads no other local, so this name can't shadow one
				const uncached = `${name}_uncached`;
				let value = required;
				if (cached) {
					value = `${name} || (${name} = ${required})`;
					if (info.uncachedAccessUsed) {
						value = `${uncached} ? ${required} : ${value}`;
					}
				}
				const body =
					condition === "true"
						? `return ${value};`
						: `if (${condition}) return ${value};`;
				result.add(
					`\n${Template.toLineComment(
						`EXTERNAL MODULE: ${info.module.readableIdentifier(
							requestShortener
						)}`
					)}\n${
						cached ? `${runtimeTemplate.renderLet()} ${name};\n` : ""
					}${runtimeTemplate.renderConst()} ${
						info.namespaceFnName
					} = ${runtimeTemplate.basicFunction(
						cached && info.uncachedAccessUsed ? uncached : "",
						body
					)};\n`
				);
				const escapeSource = escapeNamespaceObjectSources.get(info);
				if (escapeSource) result.add(escapeSource);
			}
		}

		for (const info of modulesWithInfo) {
			if (info.type === "concatenated") {
				if (!info.wrapped) {
					const source = namespaceObjectSources.get(info);
					if (source) result.add(source);
					const escapeSource = escapeNamespaceObjectSources.get(info);
					if (escapeSource) result.add(escapeSource);
				}
			} else if (info.type === "external" && info.deferred) {
				const {
					getDeferredCycleModuleIds,
					getDeferredCycleModules,
					getKnownExportNames,
					getMakeDeferredNamespaceModeFromExportsType,
					getOptimizedDeferredModule
				} = getDeferredRuntime();
				const moduleId = JSON.stringify(chunkGraph.getModuleId(info.module));
				const loader = getOptimizedDeferredModule(
					moduleId,
					getExportsType(
						moduleGraph,
						info,
						/** @type {JavascriptModuleBuildMeta} */
						(this.rootModule.buildMeta).strictHarmonyModule
					),
					// an async module will opt-out of the concat module optimization.
					[],
					// A closure member absorbed into this concatenation shares this
					// module's runtime id (and thus its `evaluating` flag); resolve it
					// to that id instead of the member's now-absent standalone id.
					getDeferredCycleModuleIds(
						getDeferredCycleModules(moduleGraph, info.module),
						(mod) =>
							chunkGraph.getModuleId(moduleToInfoMap.has(mod) ? this : mod)
					),
					runtimeRequirements
				);
				runtimeRequirements.add(RuntimeGlobals.require);
				result.add(
					`\n${Template.toLineComment(
						`DEFERRED EXTERNAL MODULE: ${info.module.readableIdentifier(
							requestShortener
						)}`
					)}\nvar ${
						info.deferredName
					} = ${runtimeTemplate.sideEffectsAnnotation()}${loader};`
				);
				if (info.deferredNamespaceObjectUsed) {
					runtimeRequirements.add(RuntimeGlobals.makeDeferredNamespaceObject);
					// Every call site for a module must agree on the shape, since the
					// runtime caches one namespace object per module and mode.
					const deferredExportsType = getExportsType(
						moduleGraph,
						info,
						strictHarmonyModule
					);
					const names = getKnownExportNames(
						moduleGraph,
						info.module,
						deferredExportsType
					);
					runtimeRequirements.add(
						names
							? RuntimeGlobals.hasSealedDeferredNamespace
							: RuntimeGlobals.hasSynthesizedDeferredNamespace
					);
					result.add(
						`\nvar ${info.deferredNamespaceObjectName} = /*#__PURE__*/${
							RuntimeGlobals.makeDeferredNamespaceObject
						}(${JSON.stringify(
							chunkGraph.getModuleId(info.module)
						)}, ${getMakeDeferredNamespaceModeFromExportsType(
							deferredExportsType
						)}${names ? `, ${JSON.stringify(names)}` : ""});`
					);
				}
			}
		}

		// #endregion

		// #region [9] EVALUATE: emit the bodies in concatenation order and collect
		// what they need - runtime requirements, chunk init fragments, interop
		/** @type {InitFragment<ChunkRenderContext>[]} */
		const chunkInitFragments = [];

		/** @type {string | undefined} */
		let runtimeParameter;
		if (linkedRuntime) {
			// every name is taken by now, so the parameter shadows none an init body reads
			runtimeParameter = findNewName(
				"runtime",
				allUsedNames,
				freeNames,
				"webpack"
			);
			result.add(`var ${RuntimeGlobals.require};\n`);
		}

		// At one slot, a module comes before those its imports enter, which are
		// listed ahead of it.
		dynamicReexports.sort(
			(a, b) => a.slot - b.slot || b.index - a.index || a.order - b.order
		);
		let nextReexport = 0;
		for (const [slot, rawInfo] of modulesWithInfo.entries()) {
			while (
				nextReexport < dynamicReexports.length &&
				dynamicReexports[nextReexport].slot === slot
			) {
				result.add(`\n${dynamicReexports[nextReexport++].source}`);
			}
			/** @type {undefined | string} */
			let name;
			let isConditional = false;
			const info = rawInfo.type === "reference" ? rawInfo.target : rawInfo;
			switch (info.type) {
				case "concatenated": {
					name = info.namespaceObjectName;
					// wrapped bodies are emitted above, evaluated at their call sites
					if (info.wrapped && info.eager) {
						// This slot is the module's place in evaluation order; calling from
						// the importing body would run it too late.
						result.add(
							`\n;${Template.toLineComment(
								info.module.readableIdentifier(requestShortener)
							)}\n${info.namespaceFnName}();\n`
						);
					} else if (!info.wrapped) {
						result.add(
							`\n;${Template.toLineComment(
								info.module.readableIdentifier(requestShortener)
							)}\n`
						);
						if (info.initLayout === undefined) {
							result.add(/** @type {ReplaceSource} */ (info.source));
						} else {
							this._renderInitModule(
								result,
								info,
								moduleToInfoMap,
								runtime,
								runtimeTemplate,
								runtimeParameter,
								chunkInitFragments
							);
						}
					}

					if (info.chunkInitFragments) {
						for (const f of info.chunkInitFragments) chunkInitFragments.push(f);
					}
					if (info.runtimeRequirements) {
						for (const r of info.runtimeRequirements) {
							// Wrapped module supplies module/exports/this itself
							if (
								info.wrapped &&
								(r === RuntimeGlobals.module ||
									r === RuntimeGlobals.exports ||
									r === RuntimeGlobals.thisAsExports)
							) {
								continue;
							}
							runtimeRequirements.add(r);
						}
					}

					break;
				}
				case "external": {
					name = getExternalModuleExpr(info);
					const linkedBinding = runtimeTemplate._crossChunkImports
						? getLinkedBindings().getLinkedBinding(moduleGraph, info.module)
						: undefined;
					if (linkedBinding !== undefined) {
						const escapeSource = escapeNamespaceObjectSources.get(info);
						if (escapeSource) result.add(escapeSource);
						// a registry body runs the init function in the import's place
						if (linkedBinding.init && !linked) {
							if (linkedBinding.runtime) {
								runtimeRequirements.add(RuntimeGlobals.require);
							}
							result.add(
								`\n${runtimeTemplate._linkedInit(
									chunkGraph,
									linkedBinding,
									chunkInitFragments
								)}(${linkedBinding.runtime ? RuntimeGlobals.require : ""});\n`
							);
						}
						// read through the chunk's native imports, not the registry
						if (info.linkedImports !== undefined) {
							for (const chunk of chunkGraph.getModuleChunksIterable(
								linkedBinding.scope
							)) {
								const LinkedImportInitFragment = getLinkedImportInitFragment();
								chunkInitFragments.push(
									new LinkedImportInitFragment(
										/** @type {ChunkId} */ (chunk.id),
										info.linkedImports
									)
								);
							}
						}
					}
					// deferred and wrapped cases are handled in the "const info of modulesWithInfo" loop above
					else if (!info.deferred && !info.wrapped) {
						result.add(
							`\n${Template.toLineComment(
								`EXTERNAL MODULE: ${info.module.readableIdentifier(
									requestShortener
								)}`
							)}\n`
						);
						runtimeRequirements.add(RuntimeGlobals.require);
						const { runtimeCondition } =
							/** @type {ExternalModuleInfo | ReferenceToModuleInfo} */
							(rawInfo);
						const condition = runtimeTemplate.runtimeConditionExpression({
							chunkGraph,
							runtimeCondition,
							runtime,
							runtimeRequirements
						});
						if (condition !== "true") {
							isConditional = true;
							result.add(`if (${condition}) {\n`);
						}
						const moduleId = JSON.stringify(
							chunkGraph.getModuleId(info.module)
						);
						// External module bindings may be wrapped in
						// runtime-condition `if` blocks but referenced outside,
						// so they must remain function-scoped (`var`).
						const required = `${runtimeTemplate.moduleSideEffectsAnnotation(
							info.module,
							moduleGraph
						)}__webpack_require__(${moduleId})`;

						// The wrapping happens per reference, so only the helper has
						// to be declared here.
						if (info.specNamespaceObjectUsed) {
							runtimeRequirements.add(RuntimeGlobals.specNamespaceObject);
						}

						result.add(`var ${info.name} = ${required};`);

						// Decoupled namespace object for an escaping mangled external
						// module must come after its import variable is defined.
						const escapeSource = escapeNamespaceObjectSources.get(info);
						if (escapeSource) result.add(escapeSource);
					} else if (info.wrapped && info.eager) {
						result.add(
							`\n;${Template.toLineComment(
								`EXTERNAL MODULE: ${info.module.readableIdentifier(
									requestShortener
								)}`
							)}\n${info.namespaceFnName}();\n`
						);
					}
					// If a module is deferred in other places, but used as non-deferred here,
					// the module itself will be emitted as mod_deferred (in the case "external"),
					// we need to emit an extra import declaration to evaluate it in order.
					const { nonDeferAccess } =
						/** @type {ExternalModuleInfo | ReferenceToModuleInfo} */
						(rawInfo);
					if (info.deferred && nonDeferAccess && !info.wrapped) {
						result.add(
							`\n${Template.toLineComment(
								`non-deferred import to a deferred module (${info.module.readableIdentifier(
									requestShortener
								)})`
							)}\nvar ${info.name} = ${info.deferredName}.a;`
						);
					}
					break;
				}
				default:
					// Every entry type is handled above, so `info` is `never` here.
					throw new Error(
						`Unsupported concatenation entry type ${
							/** @type {{ type: string }} */ (info).type
						}`
					);
			}
			// Building a wrapped module's interop object here would evaluate its body
			// at the top level and break require() cycles, so it is deferred behind a
			// hoisted function, memoized on the function object itself.
			/**
			 * @param {string} interopName interop variable name
			 * @param {string} expr interop object expression
			 * @returns {string} the declaration
			 */
			const declareInterop = (interopName, expr) =>
				info.wrapped
					? `\nfunction ${interopName}() { return ${interopName}.c || (${interopName}.c = ${expr}); }`
					: `\nvar ${interopName} = /*#__PURE__*/${expr};`;
			if (info.interopNamespaceObjectUsed) {
				runtimeRequirements.add(RuntimeGlobals.createFakeNamespaceObject);
				result.add(
					declareInterop(
						/** @type {string} */ (info.interopNamespaceObjectName),
						`${RuntimeGlobals.createFakeNamespaceObject}(${name}, 2)`
					)
				);
			}
			if (info.interopNamespaceObject2Used) {
				runtimeRequirements.add(RuntimeGlobals.createFakeNamespaceObject);
				result.add(
					declareInterop(
						/** @type {string} */ (info.interopNamespaceObject2Name),
						`${RuntimeGlobals.createFakeNamespaceObject}(${name})`
					)
				);
			}
			if (info.interopDefaultAccessUsed) {
				runtimeRequirements.add(RuntimeGlobals.compatGetDefaultExport);
				result.add(
					declareInterop(
						/** @type {string} */ (info.interopDefaultAccessName),
						`${RuntimeGlobals.compatGetDefaultExport}(${name})`
					)
				);
			}
			if (isConditional) {
				result.add("\n}");
			}
		}
		// #endregion

		if (linkedExportsSource !== undefined) result.add(linkedExportsSource);

		// #region [10] RESULT: topLevelDeclarations and freeNames let consumers
		// (mangling, an outer concatenation) reason about this source unparsed
		/** @type {CodeGenerationResultData} */
		const data = new Map();
		if (chunkInitFragments.length > 0) {
			data.set("chunkInitFragments", chunkInitFragments);
		}
		data.set("topLevelDeclarations", topLevelDeclarations);
		data.set("freeNames", freeNames);
		if (onDemandExportsSource !== undefined) {
			data.set("exportsSource", onDemandExportsSource);
			data.set("exportsFinalName", exportsFinalName);
		}
		if (onDemandExports) {
			data.set(
				"bodyRuntimeHelpers",
				someInIterable(this._modules, (module) =>
					Boolean(module.buildInfo && module.buildInfo.usingWebpackRequire)
				) ||
					someInIterable(runtimeRequirements, (requirement) =>
						requirement.startsWith(`${RuntimeGlobals.require}.`)
					)
			);
			for (const requirement of exportsRequirements) {
				runtimeRequirements.add(requirement);
			}
		}

		/** @type {CodeGenerationResult} */
		const resultEntry = {
			sources: new Map([[JAVASCRIPT_TYPE, new CachedSource(result)]]),
			data,
			runtimeRequirements
		};
		// #endregion

		return resultEntry;
	}

	/**
	 * Returns whether a module is linked across chunks, so it ran when its chunk loaded.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {Module} module the module
	 * @returns {boolean} true for a linked module
	 */
	_isLinked(moduleGraph, module) {
		return (
			this.compilation.runtimeTemplate._crossChunkImports &&
			getLinkedBindings().getLinkedBinding(moduleGraph, module) !== undefined
		);
	}

	/**
	 * Returns what modules outside the scope read of a member: its namespace object, and which exports by name.
	 * @param {Module} module the member
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {LinkedDemand} the demand
	 */
	_getLinkedDemand(module, runtime) {
		const { moduleGraph } = this.compilation;
		/** @type {LinkedDemand} */
		const demand = { namespace: false, names: new Set() };
		for (const connection of moduleGraph.getIncomingConnections(module)) {
			const { originModule, dependency } = connection;
			if (
				originModule === null ||
				this._modules.has(originModule) ||
				dependency === null ||
				!connection.isTargetActive(runtime)
			) {
				continue;
			}
			if (isDependencyKind(dependency, "esm-import-specifier")) {
				/** @type {ESMImportSpecifierDependency} */
				const specifier = dependency;
				const ids = specifier.getIds(moduleGraph);
				if (specifier.namespaceObjectAsContext || ids.length === 0) {
					demand.namespace = true;
				} else if (demand.names !== true) {
					demand.names.add(ids[0]);
				}
			} else if (isDependencyKind(dependency, "esm-reexport")) {
				const mode = dependency.getMode(moduleGraph, runtime);
				if (mode.type === "reexport-namespace-object") {
					// a concatenated importer resolves `ns.x` through it to the binding itself
					demand.namespace = true;
					demand.names = true;
				} else if (mode.type === "normal-reexport") {
					for (const item of /** @type {NonNullable<typeof mode.items>} */ (
						mode.items
					)) {
						if (item.hidden) continue;
						if (item.ids.length === 0) {
							demand.namespace = true;
						} else if (demand.names !== true) {
							demand.names.add(item.ids[0]);
						}
					}
				} else {
					demand.names = true;
				}
			} else if (!isDependencyKind(dependency, "esm-side-effect-import")) {
				// an importer this doesn't know may read any export
				demand.names = true;
			}
		}
		return demand;
	}

	/**
	 * Renders the native `export` a linked scope declares each root's used exports with, under their linked binding names.
	 * @param {ModuleToInfoMap} moduleToInfoMap module to info map
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {RequestShortener} requestShortener the request shortener
	 * @param {RuntimeTemplate} runtimeTemplate the runtime template
	 * @param {NeededNamespaceObjects} neededNamespaceObjects modules for which a namespace object should be generated
	 * @returns {string} the export statement
	 */
	_renderLinkedExports(
		moduleToInfoMap,
		runtime,
		requestShortener,
		runtimeTemplate,
		neededNamespaceObjects
	) {
		const { moduleGraph } = this.compilation;
		/** @type {string[]} */
		const specifiers = [];
		const linkedModules = /** @type {Module[]} */ (this.linkedModules);
		for (let index = 0; index < linkedModules.length; index++) {
			const info =
				/** @type {ConcatenatedModuleInfo} */
				(moduleToInfoMap.get(linkedModules[index]));
			// the scope exports only what modules outside it read
			const demand = this._getLinkedDemand(info.module, runtime);
			if (demand.namespace) {
				neededNamespaceObjects.add(info);
				specifiers.push(
					`${
						info.namespaceObjectName
					} as ${getLinkedBindings().getLinkedExportName(index, "")}`
				);
			}
			if (info.initName !== undefined) {
				specifiers.push(
					`${info.initName} as ${getLinkedBindings().getLinkedInitExportName(
						index
					)}`
				);
			}
			const { names } = demand;
			if (names !== true && names.size === 0) continue;
			const exportsInfo = moduleGraph.getExportsInfo(info.module);
			for (const exportInfo of exportsInfo.orderedExports) {
				if (
					exportInfo.provided === false ||
					(names !== true && !names.has(exportInfo.name))
				) {
					continue;
				}
				const used = exportInfo.getUsedName(undefined, runtime);
				// an inlined export is a literal at every importer
				if (used === false || isInlinedUsedName(used)) continue;
				// a re-export of an inlined export is a literal at every importer too
				const target = exportInfo.getTarget(moduleGraph);
				if (
					target &&
					target.export &&
					isExportInlined(moduleGraph, target.module, target.export, runtime)
				) {
					continue;
				}
				const finalName = getFinalName(
					moduleGraph,
					info,
					[exportInfo.name],
					moduleToInfoMap,
					runtime,
					requestShortener,
					runtimeTemplate,
					neededNamespaceObjects,
					false,
					false,
					false,
					/** @type {JavascriptModuleBuildMeta} */
					(info.module.buildMeta).strictHarmonyModule,
					true
				);
				specifiers.push(
					`${finalName} as ${getLinkedBindings().getLinkedExportName(
						index,
						used
					)}`
				);
			}
		}
		return specifiers.length > 0
			? `\nexport { ${specifiers.join(", ")} };\n`
			: "";
	}

	/**
	 * Renders a member of a linked scope as an init function: hoisted declarations and functions at the top level, the rest in a function that first calls its imports' init functions.
	 * @param {ConcatSource} result the scope's source receiving the member
	 * @param {ConcatenatedModuleInfo} info the member's info
	 * @param {ModuleToInfoMap} moduleToInfoMap the scope's module infos
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {RuntimeTemplate} runtimeTemplate the runtime template
	 * @param {string | undefined} runtimeParameter the parameter receiving `__webpack_require__`, when the scope reads the runtime
	 * @param {InitFragment<ChunkRenderContext>[]} chunkInitFragments chunk init fragments receiving the imports of other chunks' init functions
	 * @returns {void}
	 */
	_renderInitModule(
		result,
		info,
		moduleToInfoMap,
		runtime,
		runtimeTemplate,
		runtimeParameter,
		chunkInitFragments
	) {
		const { chunkGraph, moduleGraph } = this.compilation;
		const layout = /** @type {InitLayout} */ (info.initLayout);
		const initName = /** @type {string} */ (info.initName);
		const original = /** @type {Source} */ (info.internalSource);
		const { functions } = layout;
		const outside = new ReplaceSource(original);
		const inside = new ReplaceSource(original);
		let next = 0;
		for (const replacement of /** @type {ReplaceSource} */ (
			info.source
		).getReplacements()) {
			const { start } = replacement;
			while (next < functions.length && functions[next][1] <= start) next++;
			const target =
				next < functions.length && functions[next][0] <= start
					? outside
					: inside;
			target.replace(start, replacement.end, replacement.content);
		}
		let position = 0;
		for (const [start, end] of functions) {
			if (start > position) outside.replace(position, start - 1, "\n");
			// an empty statement keeps the statements around it apart
			inside.replace(start, end - 1, ";");
			position = end;
		}
		if (layout.length > position) {
			outside.replace(position, layout.length - 1, "\n");
		}
		for (const [start, end, content] of layout.edits) {
			inside.replace(start, end, content);
		}
		for (const [start, end, name] of layout.classes) {
			inside.insert(start, `void (${info.internalNames.get(name) || name} = `);
			inside.insert(end, ");");
		}
		/** @type {string[]} */
		const hoisted = [];
		for (const variable of /** @type {Scope} */ (info.moduleScope).variables) {
			if (layout.functionNames.has(variable.name)) continue;
			hoisted.push(info.internalNames.get(variable.name) || variable.name);
		}
		// ES module order: the imports' init functions run before the body,
		// those of other chunks' scopes through their native imports
		let calls = "";
		for (const imported of getLinkedBindings().getEvaluatedDependencies(
			moduleGraph,
			info.module,
			runtime
		).imports) {
			const importedInfo = /** @type {ModuleInfo} */ (
				moduleToInfoMap.get(imported)
			);
			/** @type {string | undefined} */
			let initName;
			let passesRuntime = runtimeParameter !== undefined;
			if (importedInfo.type === "concatenated") {
				initName = importedInfo.initName;
			} else {
				const binding = /** @type {LinkedBinding} */ (
					getLinkedBindings().getLinkedBinding(moduleGraph, imported)
				);
				if (binding.init) {
					initName = runtimeTemplate._linkedInit(
						chunkGraph,
						binding,
						chunkInitFragments
					);
					passesRuntime = binding.runtime;
				}
			}
			if (initName !== undefined) {
				calls += `${initName}(${
					passesRuntime ? RuntimeGlobals.require : ""
				});\n`;
			}
		}
		if (hoisted.length > 0) result.add(`var ${hoisted.join(", ")};\n`);
		if (functions.length > 0) result.add(outside);
		// replaced first, so a cycle back into the module doesn't run it again
		result.add(
			runtimeParameter === undefined
				? `function ${initName}() {\n${initName} = ${runtimeTemplate.emptyFunction()};\n`
				: `function ${initName}(${runtimeParameter}) {\n${initName} = ${runtimeTemplate.emptyFunction()};\n${
						RuntimeGlobals.require
					} = ${runtimeParameter};\n`
		);
		if (this.compilation.options.output.strictModuleErrorHandling) {
			// as the registry does, every later import rethrows the first error
			result.add(`try {\n${calls}`);
			result.add(inside);
			result.add(
				`\n} catch (e) {\n${initName} = ${runtimeTemplate.basicFunction(
					"",
					"throw e;"
				)};\nthrow e;\n}\n}\n`
			);
			return;
		}
		result.add(calls);
		result.add(inside);
		result.add("\n}\n");
	}

	/**
	 * @param {ModuleToInfoMap} modulesMap modulesMap
	 * @param {ModuleInfo} info info
	 * @param {DependencyTemplates} dependencyTemplates dependencyTemplates
	 * @param {RuntimeTemplate} runtimeTemplate runtimeTemplate
	 * @param {ModuleGraph} moduleGraph moduleGraph
	 * @param {ChunkGraph} chunkGraph chunkGraph
	 * @param {RuntimeSpec} runtime runtime
	 * @param {RuntimeSpec[]} runtimes runtimes
	 * @param {CodeGenerationResults} codeGenerationResults codeGenerationResults
	 * @param {UsedNames} usedNames used names
	 * @param {ScopeBatch=} batch where scope parses go, when the caller takes a deferred result
	 * @returns {Promise<void> | undefined} the scope analysis, when a thread does it
	 */
	_analyseModule(
		modulesMap,
		info,
		dependencyTemplates,
		runtimeTemplate,
		moduleGraph,
		chunkGraph,
		runtime,
		runtimes,
		codeGenerationResults,
		usedNames,
		batch
	) {
		if (info.type !== "concatenated") return;
		const m = info.module;
		try {
			// Create a concatenation scope to track and capture information
			const concatenationScope = new ConcatenationScope(
				modulesMap,
				info,
				usedNames
			);

			// Not cached: Compilation memoizes the outer codeGeneration per
			// (module, runtime), so inner generation never recomputes usefully.
			const codeGenResult = /** @type {Built} */ (m).codeGeneration({
				dependencyTemplates,
				runtimeTemplate,
				moduleGraph,
				chunkGraph,
				runtime,
				runtimes,
				concatenationScope,
				codeGenerationResults,
				sourceTypes: JAVASCRIPT_TYPES
			});
			const source =
				/** @type {Source} */
				(codeGenResult.sources.get(JAVASCRIPT_TYPE));
			const data = codeGenResult.data;
			const chunkInitFragments = data && data.get("chunkInitFragments");
			const code = source.source().toString();
			info.runtimeRequirements =
				/** @type {ReadOnlyRuntimeRequirements} */
				(codeGenResult.runtimeRequirements);
			info.internalSource = source;
			info.source = new ReplaceSource(source);
			info.chunkInitFragments = chunkInitFragments;
			info.concatenationScope = concatenationScope;

			// Generated again for resolved embedded source: an inner module whose code
			// is unchanged keeps the scopes it had, which [3] only reads.
			const previous =
				this._previousModuleInfos !== undefined
					? this._previousModuleInfos.get(m)
					: undefined;
			if (
				previous !== undefined &&
				previous.type === "concatenated" &&
				/** @type {Source} */ (previous.internalSource).source().toString() ===
					code
			) {
				info.initLayout = previous.initLayout;
				info.unresolvedReferences = previous.unresolvedReferences;
				info.bareReferenceStarts = previous.bareReferenceStarts;
				info.shorthandIdentifierStarts = previous.shorthandIdentifierStarts;
				info.globalScope = previous.globalScope;
				info.moduleScope = previous.moduleScope;
				return;
			}

			if (this._analyseScopesFromBuild(info, source, code, moduleGraph)) {
				return;
			}

			if (batch !== undefined) {
				const deferred = this._analyseScopesInThread(
					batch,
					info,
					code,
					moduleGraph
				);
				if (deferred !== undefined) {
					return deferred.catch((err) => {
						/** @type {Error} */
						(err).message +=
							`\nwhile analyzing module ${m.identifier()} for concatenation`;
						throw err;
					});
				}
			}
			this._analyseScopes(info, code, moduleGraph);
		} catch (err) {
			/** @type {Error} */
			(err).message +=
				`\nwhile analyzing module ${m.identifier()} for concatenation`;
			throw err;
		}
	}

	/**
	 * Reads an inner module's scopes from the log its build parse kept, moved
	 * through the edits code generation made, instead of parsing it again.
	 * @param {ConcatenatedModuleInfo} info the module's info
	 * @param {Source} source its generated source
	 * @param {string} code its generated code
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {boolean} whether the log served, else a parse has to
	 */
	_analyseScopesFromBuild(info, source, code, moduleGraph) {
		const m = info.module;
		const packed = /** @type {JavascriptModuleBuildInfo} */ (m.buildInfo)
			.scopeLog;
		if (this.linkedModules) {
			const binding = getLinkedBindings().getLinkedBinding(moduleGraph, m);
			// the init layout reads the tree
			if (binding !== undefined && binding.init) return false;
		}
		const parsed = m.originalSource();
		if (packed === undefined || parsed === null) return false;
		const log = getPackedScopeLog().scopeLogOfSource(
			packed,
			source,
			code,
			parsed
		);
		if (log === undefined) return false;
		this._applyScopeAnalysis(info, code, analyzeScopeLog(log, 0));
		return true;
	}

	/**
	 * Parses an inner module's generated code for its scopes, here.
	 * @param {ConcatenatedModuleInfo} info the module's info
	 * @param {string} code its generated code
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {void}
	 */
	_analyseScopes(info, code, moduleGraph) {
		const m = info.module;
		/** @type {number} */
		let program;

		try {
			const { experiments } = this.compilation.options;

			program = JavascriptParser._parseScopes(
				code,
				{
					// a wrapped CommonJS body may `return` at its top level
					sourceType: info.wrapped ? "auto" : "module",
					ranges: true,
					// generated code contains phase imports when the experiments are on
					importPhases: Boolean(
						experiments.deferImport || experiments.sourceImport
					)
				},
				JavascriptParser._getModuleParseFunction(this.compilation, m)
			);
		} catch (_err) {
			const err =
				/** @type {Error & { loc?: { line: number, column: number } }} */
				(_err);
			if (
				err.loc &&
				typeof err.loc === "object" &&
				typeof err.loc.line === "number"
			) {
				const lineNumber = err.loc.line;
				const lines = code.split("\n");
				err.message += `\n| ${lines
					.slice(Math.max(0, lineNumber - 3), lineNumber + 2)
					.join("\n| ")}`;
			}
			throw err;
		}
		const binding = this.linkedModules
			? getLinkedBindings().getLinkedBinding(moduleGraph, m)
			: undefined;
		// read before the next parse reuses the tree
		if (binding !== undefined && binding.init) {
			info.initLayout = collectInitLayout(program, code.length);
		}
		this._applyScopeAnalysis(info, code, analyzeScope(program));
	}

	/**
	 * Parses an inner module's generated code for its scopes on a worker
	 * thread, which sends back the scope log; the scope tree is made here.
	 * @param {ScopeBatch} batch where the parse goes
	 * @param {ConcatenatedModuleInfo} info the module's info
	 * @param {string} code its generated code
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {Promise<void> | undefined} the analysis, or undefined when it must happen here
	 */
	_analyseScopesInThread(batch, info, code, moduleGraph) {
		const m = info.module;
		if (
			typeof JavascriptParser._getModuleParseFunction(this.compilation, m) ===
			"function"
		) {
			return;
		}
		if (this.linkedModules) {
			const binding = getLinkedBindings().getLinkedBinding(moduleGraph, m);
			// the init layout reads the tree, which stays in the thread
			if (binding !== undefined && binding.init) return;
		}
		const { experiments } = this.compilation.options;
		return batch
			.add(code, {
				sourceType: info.wrapped ? "auto" : "module",
				importPhases: Boolean(
					experiments.deferImport || experiments.sourceImport
				)
			})
			.then((reply) => {
				// a failed parse throws its error here, as it always did
				if (reply === null) return this._analyseScopes(info, code, moduleGraph);
				const log = Object.assign(new (getScopeLog())(), reply);
				this._applyScopeAnalysis(
					info,
					code,
					analyzeScopeLog(log, reply.programStart)
				);
			});
	}

	/**
	 * @param {ConcatenatedModuleInfo} info the module's info
	 * @param {string} code its generated code
	 * @param {ScopeAnalysis} analysis the scope analysis
	 * @returns {void}
	 */
	_applyScopeAnalysis(info, code, analysis) {
		info.unresolvedReferences = analysis.unresolvedReferences;
		info.bareReferenceStarts = findBareReferenceStarts(
			code,
			analysis.unresolvedReferences
		);
		// the wrapper isolates the body's declarations, so [3] renames nothing in
		// it and its scopes are not kept; [2] claims its identifiers textually
		if (info.wrapped) return;
		info.shorthandIdentifierStarts = analysis.shorthandIdentifierStarts;
		info.globalScope = analysis.globalScope;
		info.moduleScope = analysis.moduleScope;
	}

	/**
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {[ModuleInfoOrReference[], ModuleToInfoMap]} module info items
	 */
	_getModulesWithInfo(moduleGraph, runtime) {
		const orderedConcatenationList = this._getConcatenationList(
			runtime,
			moduleGraph
		);
		/** @type {ModuleToInfoMap} */
		const map = new Map();
		const list = orderedConcatenationList.map((info, index) => {
			let item = map.get(info.module);
			if (item === undefined) {
				switch (info.type) {
					case "concatenated": {
						/** @type {ConcatenatedModuleInfo["internalNames"]} */
						const internalNames = new Map();
						item = {
							type: "concatenated",
							wrapped: info.wrapped,
							eager: false,
							module: info.module,
							index,
							namespaceFnName: undefined,
							shorthandIdentifierStarts: undefined,
							bareReferenceStarts: undefined,
							chunkInitFragments: undefined,
							internalSource: undefined,
							runtimeRequirements: undefined,
							source: undefined,
							globalScope: undefined,
							unresolvedReferences: undefined,
							moduleScope: undefined,
							internalNames,
							exportMap: undefined,
							rawExportMap: undefined,
							namespaceExportSymbol: undefined,
							namespaceObjectName: undefined,
							escapeNamespaceObjectName: undefined,
							interopNamespaceObjectUsed: false,
							interopNamespaceObjectName: undefined,
							interopNamespaceObject2Used: false,
							interopNamespaceObject2Name: undefined,
							interopDefaultAccessUsed: false,
							interopDefaultAccessName: undefined,
							concatenationScope: undefined,
							exportsTypeStrict: undefined,
							exportsTypeNonStrict: undefined,
							initLayout: undefined,
							initName: undefined
						};
						break;
					}
					case "external":
						item = {
							type: "external",
							// a linked module ran at its chunk's load, so there is nothing to defer
							wrapped:
								info.wrapped && !this._isLinked(moduleGraph, info.module),
							eager: false,
							module: info.module,
							runtimeCondition: info.runtimeCondition,
							nonDeferAccess: info.nonDeferAccess,
							index,
							name: undefined,
							namespaceFnName: undefined,
							escapeNamespaceObjectName: undefined,
							deferredName: undefined,
							specNamespaceObjectUsed: false,
							uncachedAccessUsed: false,
							cachedAccessUsed: false,
							interopNamespaceObjectUsed: false,
							interopNamespaceObjectName: undefined,
							interopNamespaceObject2Used: false,
							interopNamespaceObject2Name: undefined,
							interopDefaultAccessUsed: false,
							interopDefaultAccessName: undefined,
							deferred: this.compilation.options.experiments.deferImport
								? moduleGraph.isDeferred(info.module)
								: false,
							deferredNamespaceObjectName: undefined,
							deferredNamespaceObjectUsed: false,
							exportsTypeStrict: undefined,
							exportsTypeNonStrict: undefined,
							linkedImports: undefined
						};
						break;
					default:
						throw new Error(
							`Unsupported concatenation entry type ${info.type}`
						);
				}
				map.set(
					/** @type {ModuleInfo} */ (item).module,
					/** @type {ModuleInfo} */ (item)
				);
				return /** @type {ModuleInfo} */ (item);
			}
			/** @type {ReferenceToModuleInfo} */
			const ref = {
				type: "reference",
				runtimeCondition: info.runtimeCondition,
				nonDeferAccess: info.nonDeferAccess,
				target: item
			};
			return ref;
		});
		return [list, map];
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash the hash used to track dependencies
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		const { chunkGraph, runtime } = context;
		for (const info of this._getConcatenationList(
			intersectRuntime(runtime, this._runtime),
			chunkGraph.moduleGraph
		)) {
			switch (info.type) {
				case "concatenated":
					info.module.updateHash(hash, context);
					break;
				case "external":
					if (this.compilation.runtimeTemplate._crossChunkImports) {
						getLinkedBindings().updateLinkedHash(hash, chunkGraph, info.module);
					}
					hash.update(
						`${chunkGraph.getModuleId(info.module)}|${runtimeConditionToString(
							info.runtimeCondition
						)}|${info.nonDeferAccess ? "1" : "0"}|${
							this.compilation.options.experiments.deferImport &&
							chunkGraph.moduleGraph.isDeferred(info.module)
								? "1"
								: "0"
						}`
					);
					break;
			}
		}
		// the scope exports only what other modules read, so that decides its source
		if (this.linkedModules !== undefined) {
			for (const member of this.linkedModules) {
				const { namespace, names } = this._getLinkedDemand(member, runtime);
				const binding = getLinkedBindings().getLinkedBinding(
					chunkGraph.moduleGraph,
					member
				);
				hash.update(
					`|${binding !== undefined && binding.init ? "init" : ""}|${
						binding !== undefined && binding.runtime ? "runtime" : ""
					}|${namespace ? "ns" : ""}|${
						names === true ? "*" : JSON.stringify([...names].sort())
					}`
				);
			}
		}
		super.updateHash(hash, context);
	}

	/**
	 * @param {ObjectDeserializerContext} context context
	 * @returns {ConcatenatedModule} ConcatenatedModule
	 */
	static deserialize(context) {
		const obj = new ConcatenatedModule(
			// every field is restored by `deserialize` and `updateCacheModule`
			/** @type {ConstructorParameters<typeof ConcatenatedModule>[0]} */ ({})
		);
		obj.deserialize(context);
		return obj;
	}
}

ConcatenatedModule.getCompilationHooks = createHooksRegistry(
	() =>
		/** @type {ConcatenateModuleHooks} */ ({
			concatenatedModuleInfo: new SyncBailHook([
				"updatedInfo",
				"concatenatedModuleInfo"
			])
		})
);

makeSerializable(ConcatenatedModule, "webpack/lib/optimize/ConcatenatedModule");

/** @type {Set<keyof ModuleKinds>} */
ConcatenatedModule.KINDS = new Set([...Module.KINDS, "concatenated"]);

/** @type {WeakMap<Compilation, WeakMap<Module, ConcatenatedModule>>} */
const absorbedBy = new WeakMap();

/**
 * The module the chunk graph holds for `module`: concatenation replaces every module
 * it absorbs with one `ConcatenatedModule`, so an absorbed module is itself in no
 * chunk and no runtime, and asking the chunk graph about it answers about nothing.
 * @param {Compilation} compilation the compilation
 * @param {Module} module a module, possibly absorbed by concatenation
 * @returns {Module} the module the chunk graph holds, or `module` itself
 */
ConcatenatedModule.getChunkGraphModule = (compilation, module) => {
	let map = absorbedBy.get(compilation);
	if (map === undefined) {
		map = new WeakMap();
		for (const candidate of compilation.modules) {
			if (candidate.is("concatenated")) {
				for (const inner of candidate._modules) {
					map.set(inner, candidate);
				}
			}
		}
		absorbedBy.set(compilation, map);
	}
	const outer = map.get(module);
	return outer === undefined ? module : outer;
};

module.exports = ConcatenatedModule;
