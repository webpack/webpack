/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { HookMap, SyncBailHook } = require("tapable");
const { ImportPhaseUtils } = require("../dependencies/core/ImportPhase");
const Parser = require("../module/Parser");
const binarySearchBounds = require("../util/binarySearchBounds");
const {
	CompilerHintNotationRegExp,
	createMagicCommentContext,
	getCommentsInRange,
	parseCommentOptionsInRange
} = require("../util/magicComment");
const memoize = require("../util/memoize");
const { RESERVED_NAME_PREFIX } = require("../util/publicPathPlaceholder");
const BasicEvaluatedExpression = require("./BasicEvaluatedExpression");
const StackedMap = require("./StackedMap");
const { nonASCIIwhitespace } = require("./syntax").parser;
const {
	A,
	Field,
	Flag,
	LEGACY_ASSERT_ATTRIBUTES,
	NodeType,
	Part,
	ScopeLog,
	fromEstreeObject,
	hasOctalEscape,
	isIdentifierChar,
	parseProgram,
	readParsedTree,
	syntaxTreeOfEstree,
	takeParsedTree
} = require("./syntax").parser;

const getHarmonySpecifierTag = memoize(
	() =>
		require("../dependencies/esm/ESMImportDependencyParserPlugin")
			.harmonySpecifierTag
);
const getLocConverter = memoize(() => require("../util/LocConverter"));
const getConcatenate = memoize(() => require("../util/concatenate"));
const getBlankTypeScript = memoize(() =>
	require("../typescript/blankTypeScript")
);

/**
 * The location between two offsets, each position copied off the converter's cursor.
 * @param {LocConverter} converter the source's converter
 * @param {number} start start offset
 * @param {number} end end offset
 * @returns {DependencyLocation} location from start to end
 */
const locationOf = (converter, start, end) => {
	const { line, column } = converter.get(start);
	const after = converter.get(end);
	return {
		start: { line, column },
		end: { line: after.line, column: after.column }
	};
};

/** @import { JavascriptNormalModule } from "./JavascriptModule.js" */
/** @import { CollectedComment, EcmaVersion, SyntaxTree } from "./syntax-parser.js" */

/**
 * @typedef {object} ScopeLogData
 * @property {number} programStart where the program starts
 * @property {number} count events
 * @property {number[]} infos event kinds
 * @property {number[]} starts name starts
 * @property {number[]} ends name ends
 * @property {string[]} names names
 * @property {number} scopeCount scopes
 * @property {string[]} scopeTypes scope types
 * @property {string[]} blockTypes block types
 * @property {number[]} blockStarts block starts
 * @property {number[]} scopeStarts scope starts
 * @property {number[]} scopeEnds scope ends
 * @property {number[]} scopeFlags scope flags
 * @property {number[]} paramBoundaries parameter boundaries
 * @property {number} shorthandCount shorthands
 * @property {number[]} shorthands shorthand starts
 */

/**
 * @typedef {object} ScopeParseOptions
 * @property {"module" | "auto"} sourceType how to parse
 * @property {boolean} importPhases whether import phases parse
 */

/**
 * What a `{ path: true }` tap reads nodes through: the node ids it is handed,
 * read as the CSS and HTML paths read theirs.
 * @experimental the `{ path: true }` tap option; unstable API
 * @typedef {Pick<SyntaxTree, "type" | "start" | "end" | "range" | "name" | "value" | "fieldCount" | "field" | "flag" | "textOf" | "legacyAssert" | "htmlOpensAsOperators" | "pushChildren" | "object">} JavascriptNodeReader
 */
/**
 * A hook's `{ path: true }` tap, reading its nodes through the path as CSS and
 * HTML visitors read theirs: `path.type(node)`, `path.field(i, Field.body, node)`.
 * @experimental the `{ path: true }` tap option; unstable API
 * @template T the arguments, each node as its id
 * @template R the result
 * @typedef {object} PathTaps
 * @property {(options: { name: string, path: true, stage?: number, before?: string }, fn: (path: JavascriptNodeReader, ...args: AsArray<T>) => R) => void} tap registers a tap reading the path
 */
/** @import sideEffectsModule, { PrimitiveKind, SideEffectsContext } from "./side-effects.js" */
/**
 * @import {
 * 	AssignmentExpression,
 * 	BinaryExpression,
 * 	BlockStatement,
 * 	SequenceExpression,
 * 	CallExpression,
 * 	StaticBlock,
 * 	ClassDeclaration,
 * 	ForStatement,
 * 	SwitchStatement,
 * 	ClassExpression,
 * 	SourceLocation,
 * 	ConditionalExpression,
 * 	Declaration,
 * 	PrivateIdentifier,
 * 	PropertyDefinition,
 * 	Expression,
 * 	ImportDeclaration,
 * 	Identifier,
 * 	VariableDeclaration,
 * 	IfStatement,
 * 	LabeledStatement,
 * 	Literal,
 * 	LogicalExpression,
 * 	ChainExpression,
 * 	MemberExpression,
 * 	YieldExpression,
 * 	MetaProperty,
 * 	Property,
 * 	AssignmentPattern,
 * 	Pattern,
 * 	UpdateExpression,
 * 	ObjectExpression,
 * 	UnaryExpression,
 * 	ArrayExpression,
 * 	ArrayPattern,
 * 	AwaitExpression,
 * 	ThisExpression,
 * 	RestElement,
 * 	ObjectPattern,
 * 	SwitchCase,
 * 	CatchClause,
 * 	VariableDeclarator,
 * 	ForInStatement,
 * 	ForOfStatement,
 * 	ReturnStatement,
 * 	WithStatement,
 * 	ThrowStatement,
 * 	MethodDefinition,
 * 	NewExpression,
 * 	SpreadElement,
 * 	FunctionExpression,
 * 	WhileStatement,
 * 	ArrowFunctionExpression,
 * 	ExpressionStatement,
 * 	ExportAllDeclaration,
 * 	ExportNamedDeclaration,
 * 	FunctionDeclaration,
 * 	DoWhileStatement,
 * 	TryStatement,
 * 	Node,
 * 	Program,
 * 	Directive,
 * 	Statement,
 * 	ExportDefaultDeclaration,
 * 	Super,
 * 	TaggedTemplateExpression,
 * 	TemplateElement,
 * 	TemplateLiteral,
 * 	ModuleDeclaration,
 * 	MaybeNamedFunctionDeclaration,
 * 	MaybeNamedClassDeclaration, Comment as GenericComment, ImportExpression as GenericImportExpression
 * } from "estree"
 */
/** @import Dependency, { DependencyLocation } from "../graph/Dependency.js" */
/** @import { MagicCommentOptions } from "../util/magicComment.js" */
/** @typedef {GenericComment & { start: number, end: number, loc?: SourceLocation | null }} Comment */
/** @import { KnownPreparsedAsts, ParserState, PreparsedAst } from "../module/Parser.js" */
/** @import { HookInterceptor, TypedHookMap, AsArray } from "tapable" */
/**
 * A hook a statement's type selects: its taps get the statement, or its id with `{ path: true }`.
 * @typedef {PathTaps<[number], boolean | void> & SyncBailHook<[Statement | ModuleDeclaration | MaybeNamedClassDeclaration | MaybeNamedFunctionDeclaration], boolean | void>} StatementHook
 */

/** @import LocalModule from "../dependencies/amd/LocalModule.js" */
/** @typedef {InstanceType<typeof import("../dependencies/esm/ESMExportImportedSpecifierDependency.js").ESMStarExportsList>} ESMStarExportsList */

/**
 * Defines the known javascript parser state type used by this module.
 * The `harmony*` properties forward to their `esm*` namesake.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownJavascriptParserState { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownJavascriptParserState
 * @property {Set<string>=} esmNamedExports
 * @property {ESMStarExportsList=} esmStarExports
 * @property {number=} lastESMImportOrder
 * @property {LocalModule[]=} localModules
 * @property {Set<string>=} harmonyNamedExports deprecated, use `esmNamedExports`
 * @property {ESMStarExportsList=} harmonyStarExports deprecated, use `esmStarExports`
 * @property {number=} lastHarmonyImportOrder deprecated, use `lastESMImportOrder`
 * @property {GuardFrame[]=} guardStack the guard frames of the branches being walked, innermost last
 */

/** @typedef {ParserState<JavascriptNormalModule> & KnownJavascriptParserState} JavascriptParserState */

/** @import Compilation from "../Compilation.js" */
/** @import Module from "../module/Module.js" */

/** @typedef {{ name: string | VariableInfo, rootInfo: string | VariableInfo, getMembers: () => Members, getMembersOptionals: () => MembersOptionals, getMemberRanges: () => MemberRanges }} GetInfoResult */
/** @typedef {{ consequent?: GuardFrame, alternate?: GuardFrame }} GuardCollection per-branch guard frames pushed onto the parser state guard stack */
/** @typedef {Statement | ModuleDeclaration | Expression | MaybeNamedFunctionDeclaration | MaybeNamedClassDeclaration} StatementPathItem */
/** @typedef {(ident: string) => void} OnIdentString */
/** @typedef {(ident: string, identifier: Identifier) => void} OnIdent */
/** @typedef {StatementPathItem[]} StatementPath */
/** @typedef {(ModuleDeclaration | Statement | undefined)[]} ModuleDeclarations the program's import and re-export declarations in source order, each followed by the statement written before it */

/** @typedef {Set<DestructuringAssignmentProperty>} DestructuringAssignmentProperties */

// TODO remove cast when @types/estree has been updated to import phases
/** @typedef {GenericImportExpression & { phase?: "defer" | "source" }} ImportExpression */

/**
 * @typedef {object} TopLevelBindings
 * @property {Map<string, number>} constants each `const` name's initializer
 * @property {Map<string, number>} readableFrom the offset each name is initialized at
 * @property {Map<number, PrimitiveKind | undefined>} kinds what a constant's value converts as, by its initializer
 * @property {Map<number, boolean>} conversions whether converting a constant to a string may have an effect, by its initializer
 * @property {number} depth how many constants are being looked through, one inside another
 */

// What `typeof` answers for a value converting to a string without an effect.
/** @type {Set<string | undefined>} */
const PRIMITIVE_TYPES = new Set([
	"bigint",
	"boolean",
	"number",
	"string",
	"undefined"
]);

// How many constants, each read by the next one, are looked through.
const MAX_CONSTANT_DEPTH = 100;

/** @type {string[]} */
const EMPTY_ARRAY = [];
// what the module pass reports; `export default` is the block pass's
// what the parser records per scope, and so what the hoisting pass reaches
const RECORDED_STATEMENT_TYPES = new Set([
	"VariableDeclaration",
	"FunctionDeclaration",
	"ClassDeclaration"
]);
// what the parser records per statement list, and so what the block pass
// reaches. An expression statement is recorded only when it assigns to an
// object pattern, so a tap on that type is not served from the list.
const BLOCK_DECLARATION_TYPES = new Set([
	"VariableDeclaration",
	"FunctionDeclaration",
	"ClassDeclaration",
	"ExportNamedDeclaration",
	"ExportDefaultDeclaration"
]);

/** @type {MembersOptionals} */
const EMPTY_MEMBERS_OPTIONALS = [];

const ALLOWED_MEMBER_TYPES_CALL_EXPRESSION = 0b01;
const ALLOWED_MEMBER_TYPES_EXPRESSION = 0b10;
const ALLOWED_MEMBER_TYPES_ALL = 0b11;

// Shared `() => false` so the members-optionals fallback in walkCallExpression
// doesn't allocate a fresh closure per identifier-rooted call.
const RETURN_FALSE = () => false;

// Shared `() => []` for the member-less identifier/this evaluation results,
// replacing three fresh closures per evaluated free variable.
const RETURN_EMPTY_ARRAY = () => [];

// Shared no-result fallback for the identifier evaluators.
const RETURN_UNDEFINED = () => undefined;

/** @type {typeof sideEffectsModule | undefined} */
let sideEffects;

/**
 * @returns {typeof sideEffectsModule} the purity rules `isPure` shares with the minifier, loaded on first use
 */
const getSideEffects = () =>
	sideEffects === undefined
		? (sideEffects = require("./side-effects"))
		: sideEffects;

// What `isPure` judges by the shared rules, beside the operators below; the
// evaluator judges the rest, which it alone may find constant.
/** @type {(keyof typeof NodeType)[]} */
const RULED_PURITY_TYPES = [
	"ArrayExpression",
	"ArrowFunctionExpression",
	"CallExpression",
	"ChainExpression",
	"ClassDeclaration",
	"ClassExpression",
	"ConditionalExpression",
	"FunctionDeclaration",
	"FunctionExpression",
	"Identifier",
	"Literal",
	"LogicalExpression",
	"MetaProperty",
	"NewExpression",
	"ObjectExpression",
	"PrivateIdentifier",
	"SequenceExpression",
	"TaggedTemplateExpression",
	"TemplateLiteral",
	"ThisExpression",
	"VariableDeclaration"
];

/** @type {Uint8Array | undefined} */
let ruledPurityNodeTypes;

/**
 * @param {number} type `NodeType.UnaryExpression` or `NodeType.BinaryExpression`
 * @param {string} operator its operator
 * @returns {boolean} whether the evaluator judges it: an operator that may convert its operands
 */
const isLeftToEvaluatorOperator = (type, operator) =>
	type === NodeType.UnaryExpression
		? operator !== "typeof" && operator !== "void" && operator !== "!"
		: operator !== "===" && operator !== "!==";

/**
 * Whether the evaluator, rather than the rules, judges a node the side-effect
 * rules leave undecided; a unary or binary node goes by its operator instead.
 * @param {number} type its `NodeType`
 * @returns {boolean} whether the evaluator judges it
 */
const isLeftToEvaluator = (type) => {
	if (ruledPurityNodeTypes === undefined) {
		ruledPurityNodeTypes = new Uint8Array(256);
		for (const name of RULED_PURITY_TYPES) {
			ruledPurityNodeTypes[NodeType[name]] = 1;
		}
	}
	return ruledPurityNodeTypes[type] !== 1;
};

// TODO in the next major release: remove the legacy `assert` keyword and `_isLegacyAssert`
/** @typedef {Record<string, string> & { _isLegacyAssert?: boolean }} ImportAttributes */

// Conceptually pairs with ./syntax's LEGACY_ASSERT_ATTRIBUTES marker, but is
// pinned here by its public `JavascriptParser.getImportAttributes` typing.
/**
 * Gets import attributes. With a path, the node is a declaration's id.
 * @param {ImportDeclaration | ExportNamedDeclaration | ExportAllDeclaration | ImportExpression | number} node node with assertions
 * @param {JavascriptNodeReader=} path the reader of the node, when it is an id
 * @returns {ImportAttributes | undefined} import attributes
 */
const getImportAttributes = (node, path) => {
	if (typeof node === "number") {
		const reader = /** @type {JavascriptNodeReader} */ (path);
		const count = reader.fieldCount(Field.attributes, node);
		if (count === 0) return;
		/** @type {ImportAttributes} */
		const result = {};
		for (let i = 0; i < count; i++) {
			const attribute = reader.field(i, Field.attributes, node);
			const key = reader.field(0, Field.key, attribute);
			result[
				reader.type(key) === NodeType.Identifier
					? reader.name(key)
					: /** @type {string} */ (reader.value(key))
			] = /** @type {string} */ (
				reader.value(reader.field(0, Field.value, attribute))
			);
		}
		if (reader.legacyAssert(node)) result._isLegacyAssert = true;
		return result;
	}
	if (node.type === "ImportExpression") {
		if (!node.options || node.options.type !== "ObjectExpression") return;
		// The runtime reads `with` (or legacy `assert`) by name, wherever it
		// sits and however it is quoted; a repeated key keeps its last value.
		/** @type {Property | undefined} */
		let withProperty;
		/** @type {Property | undefined} */
		let assertProperty;
		for (const property of node.options.properties) {
			if (property.type !== "Property" || property.computed) continue;
			const name =
				property.key.type === "Identifier"
					? property.key.name
					: /** @type {Literal} */ (property.key).value;
			if (name === "with") withProperty = property;
			// TODO in the next major release: remove the legacy `assert` key
			else if (name === "assert") assertProperty = property;
		}
		const attributesProperty = withProperty || assertProperty;
		if (
			attributesProperty &&
			attributesProperty.value.type === "ObjectExpression" &&
			attributesProperty.value.properties.length > 0
		) {
			const properties =
				/** @type {Property[]} */
				(attributesProperty.value.properties);
			/** @type {ImportAttributes} */
			const result = {};
			for (const property of properties) {
				const key =
					/** @type {string} */
					(
						property.key.type === "Identifier"
							? property.key.name
							: /** @type {Literal} */ (property.key).value
					);
				result[key] =
					/** @type {string} */
					(/** @type {Literal} */ (property.value).value);
			}

			if (attributesProperty === assertProperty) {
				result._isLegacyAssert = true;
			}

			return result;
		}

		return;
	}

	if (node.attributes === undefined || node.attributes.length === 0) {
		return;
	}

	/** @type {ImportAttributes} */
	const result = {};

	for (const attribute of node.attributes) {
		const key =
			/** @type {string} */
			(
				attribute.key.type === "Identifier"
					? attribute.key.name
					: attribute.key.value
			);

		result[key] = /** @type {string} */ (attribute.value.value);
	}

	if (
		/** @type {typeof node.attributes & { [LEGACY_ASSERT_ATTRIBUTES]?: boolean }} */
		(node.attributes)[LEGACY_ASSERT_ATTRIBUTES]
	) {
		result._isLegacyAssert = true;
	}

	return result;
};

/** @typedef {typeof VariableInfoFlags.Evaluated | typeof VariableInfoFlags.Free | typeof VariableInfoFlags.Normal | typeof VariableInfoFlags.Tagged} VariableInfoFlagsType */

const VariableInfoFlags = Object.freeze({
	Evaluated: 0b000,
	Free: 0b001,
	Normal: 0b010,
	Tagged: 0b100
});

class VariableInfo {
	/**
	 * Creates an instance of VariableInfo.
	 * @param {ScopeInfo} declaredScope scope in which the variable is declared
	 * @param {string | undefined} name which name the variable use, defined name or free name or tagged name
	 * @param {VariableInfoFlagsType} flags how the variable is created
	 * @param {TagInfo | undefined} tagInfo info about tags
	 */
	constructor(declaredScope, name, flags, tagInfo) {
		/** @type {ScopeInfo} */
		this.declaredScope = declaredScope;
		/** @type {string | undefined} */
		this.name = name;
		/** @type {VariableInfoFlagsType} */
		this.flags = flags;
		/** @type {TagInfo | undefined} */
		this.tagInfo = tagInfo;
	}

	/**
	 * Checks whether this variable info is free.
	 * @returns {boolean} the variable is free or not
	 */
	isFree() {
		return (this.flags & VariableInfoFlags.Free) > 0;
	}

	/**
	 * Checks whether this variable info is tagged.
	 * @returns {boolean} the variable is tagged by tagVariable or not
	 */
	isTagged() {
		return (this.flags & VariableInfoFlags.Tagged) > 0;
	}
}

/** @typedef {string | ScopeInfo | VariableInfo} ExportedVariableInfo */
/** @typedef {Literal | string | null | undefined} ImportSource */

/**
 * Defines the internal parse options type used by this module.
 * @typedef {Omit<ParseOptions, "sourceType" | "ecmaVersion"> & { sourceType: "module" | "script" | "auto" }} InternalParseOptions
 */

/**
 * Defines the parse options type used by this module.
 * @typedef {object} ParseOptions
 * @property {"module" | "script"} sourceType
 * @property {EcmaVersion} ecmaVersion
 * @property {boolean=} locations
 * @property {boolean=} comments
 * @property {boolean=} ranges
 * @property {boolean=} allowHashBang
 * @property {boolean=} allowReturnOutsideFunction
 * @property {boolean=} importPhases enable parsing of the import phase proposals (import defer / import source)
 */

/**
 * Defines the parse result type used by this module.
 * @typedef {object} ParseResult
 * @property {Program} ast
 * @property {Comment[]} comments
 */

/**
 * Defines the parse function type used by this module.
 * @typedef {(code: string, options: ParseOptions) => ParseResult} ParseFunction
 */

/**
 * A variable tag, carrying the type of the data a variable is tagged with.
 * @template [T=TagData]
 * @typedef {symbol & { readonly __tagData?: T }} Tag
 */

/**
 * @import {
 * 	ESMSettings
 * } from "../dependencies/esm/ESMImportDependencyParserPlugin.js"
 */
/** @import { ImportSettings } from "../dependencies/import/ImportParserPlugin.js" */
/** @import { GuardFrame } from "../dependencies/esm/ESMImportGuard.js" */
/**
 * @import {
 * 	CommonJsImportSettings,
 * 	RequireBindingData
 * } from "../dependencies/commonjs/CommonJsImportsParserPlugin.js"
 */
/** @import { CompatibilitySettings } from "./CompatibilityPlugin.js" */
/** @import { LiveExportReferences } from "../dependencies/esm/ESMLiveExportParserPlugin.js" */
/** @import { ConstBindingData } from "../optimize/ConstExportsPlugin.js" */
/** @import { TopLevelSymbol } from "../optimize/InnerGraph.js" */
/** @import LocConverter from "../util/LocConverter.js" */

/**
 * The data webpack's own plugins tag variables with, one property per kind of tag.
 * A plugin types its own tag data by declaration merging: `declare module "webpack" { interface KnownTagDataTypes { myTag: MyData } }`.
 * @augmentable
 * @typedef {object} KnownTagDataTypes
 * @property {ESMSettings} esm settings of an ESM import binding
 * @property {ImportSettings} import settings of a binding of a dynamic `import()`
 * @property {CommonJsImportSettings} commonjsImport settings of a CommonJS `require` binding
 * @property {TopLevelSymbol} topLevelSymbol a top level declaration tracked by the inner graph
 * @property {CompatibilitySettings} compatibility a declaration renamed to avoid a clash with webpack's runtime names
 * @property {RequireBindingData} requireBinding a binding of a `require()` call's result
 * @property {LiveExportReferences} liveExport the references of a live ESM export
 * @property {ConstBindingData} constBinding a const binding, with its value when inlined
 * @property {string} topLevelFunction the name of a top-level function declaration, whose writes are recorded
 */

/** @typedef {KnownTagDataTypes[keyof KnownTagDataTypes]} KnownTagData */
/** @typedef {KnownTagData} TagData */

/**
 * Defines the tag info type used by this module.
 * @typedef {object} TagInfo
 * @property {Tag} tag
 * @property {TagData=} data
 * @property {TagInfo | undefined} next
 */

/** @typedef {string[]} CalleeMembers */
/** @typedef {string[]} Members */
/** @typedef {UpdateExpression | ForInStatement | ForOfStatement | AssignmentExpression} WriteStatement a construct that writes to the reference it carries */
/** @typedef {boolean[]} MembersOptionals */
/** @typedef {Range[]} MemberRanges */

const SCOPE_INFO_TERMINATED_RETURN = 1;
const SCOPE_INFO_TERMINATED_THROW = 2;

/**
 * Defines the scope info type used by this module.
 * @typedef {object} ScopeInfo
 * @property {StackedMap<string, VariableInfo | ScopeInfo>} definitions
 * @property {boolean | "arrow"} topLevelScope
 * @property {boolean | string} inShorthand
 * @property {boolean} inTaggedTemplateTag
 * @property {number} deleteOperand the node `delete` is walking as its operand, or 0
 * @property {boolean} inTry
 * @property {boolean} inBranch true inside a loop, or a branch whose condition is unknown at build time
 * @property {boolean} isStrict
 * @property {boolean} isAsmJs
 * @property {undefined | 1 | 2} terminated
 */

/** @typedef {[number, number]} Range */

/**
 * Defines the destructuring assignment property type used by this module.
 * Carries only the range - consumers derive line/column via `getLocation`.
 * @typedef {object} DestructuringAssignmentProperty
 * @property {string} id
 * @property {Range} range
 * @property {Set<DestructuringAssignmentProperty> | undefined=} pattern
 * @property {boolean | string} shorthand
 * @property {boolean=} computed whether the key is a computed `[expression]` other than a literal
 */

/**
 * Helper function used to generate a string representation of a
 * [member expression](https://github.com/estree/estree/blob/master/es5.md#memberexpression).
 * @param {string} object object to name
 * @param {Members} members members in source order
 * @returns {string} member expression as a string
 * @example
 * ```js
 * const members = ["property1", "property2", "property3"]; // Members parsed from the AST
 * const name = objectAndMembersToName("myObject", members);
 *
 * console.log(name); // "myObject.property1.property2.property3"
 * ```
 */
const objectAndMembersToName = (object, members) => {
	let name = object;
	for (let i = 0; i < members.length; i++) {
		name = `${name}.${members[i]}`;
	}
	return name;
};

/**
 * `memberRangesOf` for a node of the tree, by id.
 * @param {SyntaxTree} tree the tree
 * @param {number} id a member expression
 * @param {number} count how many members the chain has
 * @returns {MemberRanges} the ranges
 */
const memberRangesOfNode = (tree, id, count) => {
	/** @type {MemberRanges} */
	const ranges = [];
	let node = id;
	for (let i = 0; i < count; i++) {
		node = tree.field(0, Field.object, node);
		ranges.push(tree.range(node));
	}
	if (count > 1) ranges.reverse();
	return ranges;
};

/**
 * The name a static member's property states.
 * @param {SyntaxTree} tree the tree
 * @param {number} property an identifier, a literal or a template literal without expressions
 * @returns {string} the member's name
 */
const memberNameOf = (tree, property) => {
	switch (tree.type(property)) {
		case NodeType.Identifier:
			return tree.name(property);
		case NodeType.Literal:
			return `${tree.value(property)}`;
		default:
			return /** @type {string} */ (cookedOf(tree, property));
	}
};

/**
 * The cooked text of a template literal without expressions, a static member.
 * @param {SyntaxTree} tree the tree
 * @param {number} id a node
 * @returns {string | undefined} its text, undefined for any other node
 */
const cookedOf = (tree, id) => {
	if (
		tree.type(id) !== NodeType.TemplateLiteral ||
		tree.fieldCount(Field.expressions, id) !== 0
	) {
		return;
	}
	const quasi = /** @type {TemplateElement["value"]} */ (
		tree.value(tree.field(0, Field.quasis, id))
	);
	return typeof quasi.cooked === "string" ? quasi.cooked : undefined;
};

/**
 * `getRootName` for a node of the tree, by id.
 * @param {SyntaxTree} tree the tree
 * @param {number} id a node
 * @returns {string | undefined} its root name
 */
const rootNameOf = (tree, id) => {
	switch (tree.type(id)) {
		case NodeType.Identifier:
			return tree.name(id);
		case NodeType.ThisExpression:
			return "this";
		case NodeType.MetaProperty:
			return `${tree.name(tree.field(0, Field.meta, id))}.${tree.name(
				tree.field(0, Field.property, id)
			)}`;
		default:
			return undefined;
	}
};

/**
 * In simple logical cases, we can use valueAsExpression to assist us in evaluating the expression on
 * either side of a [BinaryExpression](https://github.com/estree/estree/blob/master/es5.md#binaryexpression).
 * This supports scenarios in webpack like conditionally `import()`'ing modules based on some simple evaluation:
 *
 * ```js
 * if (1 === 3) {
 *  import("./moduleA"); // webpack will auto evaluate this and not import the modules
 * }
 * ```
 *
 * Additional scenarios include evaluation of strings inside of dynamic import statements:
 *
 * ```js
 * const foo = "foo";
 * const bar = "bar";
 *
 * import("./" + foo + bar); // webpack will auto evaluate this into import("./foobar")
 * ```
 * @param {boolean | number | bigint | string} value the value to convert to an expression
 * @param {Range} range the range of the expression
 * @param {boolean} sideEffects whether the expression has side effects
 * @returns {BasicEvaluatedExpression | undefined} the evaluated expression
 * @example
 *
 * ```js
 * const binaryExpr = new BinaryExpression("+",
 * 	{ type: "Literal", value: 2 },
 * 	{ type: "Literal", value: 3 }
 * );
 *
 * const leftValue = 2;
 * const rightValue = 3;
 *
 * const leftExpr = valueAsExpression(leftValue, binaryExpr.left, false);
 * const rightExpr = valueAsExpression(rightValue, binaryExpr.right, false);
 * const result = new BasicEvaluatedExpression()
 * 	.setNumber(leftExpr.number + rightExpr.number)
 * 	.setRange(binaryExpr.range);
 *
 * console.log(result.number); // Output: 5
 * ```
 */
const valueAsExpression = (value, range, sideEffects) => {
	switch (typeof value) {
		case "boolean":
			return new BasicEvaluatedExpression()
				.setBoolean(value)
				.setSideEffects(sideEffects)
				.setRange(range);
		case "number":
			return new BasicEvaluatedExpression()
				.setNumber(value)
				.setSideEffects(sideEffects)
				.setRange(range);
		case "bigint":
			return new BasicEvaluatedExpression()
				.setBigInt(value)
				.setSideEffects(sideEffects)
				.setRange(range);
		case "string":
			return new BasicEvaluatedExpression()
				.setString(value)
				.setSideEffects(sideEffects)
				.setRange(range);
	}
};

// The constant operators, shared so evaluating `a - b` allocates no handler.
// JavaScript coerces any operand; each cast only lets TypeScript type the operator.

/** @typedef {ReturnType<BasicEvaluatedExpression["asCompileTimeValue"]>} CompileTimeValue */

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {number | bigint} the result
 */
const SUBTRACT = (l, r) =>
	/** @type {number} */ (l) - /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {number | bigint} the result
 */
const MULTIPLY = (l, r) =>
	/** @type {number} */ (l) * /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {number | bigint} the result
 */
const DIVIDE = (l, r) => /** @type {number} */ (l) / /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {number | bigint} the result
 */
const POWER = (l, r) => /** @type {number} */ (l) ** /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {number | bigint} the result
 */
const BITWISE_AND = (l, r) =>
	/** @type {number} */ (l) & /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {number | bigint} the result
 */
const BITWISE_OR = (l, r) =>
	/** @type {number} */ (l) | /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {number | bigint} the result
 */
const BITWISE_XOR = (l, r) =>
	/** @type {number} */ (l) ^ /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {number} the result
 */
const UNSIGNED_SHIFT_RIGHT = (l, r) =>
	/** @type {number} */ (l) >>> /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {number | bigint} the result
 */
const SHIFT_RIGHT = (l, r) =>
	/** @type {number} */ (l) >> /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {number | bigint} the result
 */
const SHIFT_LEFT = (l, r) =>
	/** @type {number} */ (l) << /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {boolean} the result
 */
const LESS_THAN = (l, r) =>
	/** @type {number} */ (l) < /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {boolean} the result
 */
const GREATER_THAN = (l, r) =>
	/** @type {number} */ (l) > /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {boolean} the result
 */
const LESS_THAN_OR_EQUAL = (l, r) =>
	/** @type {number} */ (l) <= /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} l left operand
 * @param {CompileTimeValue} r right operand
 * @returns {boolean} the result
 */
const GREATER_THAN_OR_EQUAL = (l, r) =>
	/** @type {number} */ (l) >= /** @type {number} */ (r);

/**
 * @param {CompileTimeValue} v operand
 * @returns {number | bigint} the result
 */
const BITWISE_NOT = (v) => ~(/** @type {number} */ (v));

/**
 * @param {CompileTimeValue} v operand
 * @returns {number} the result
 */
// eslint-disable-next-line no-implicit-coercion
const TO_NUMBER = (v) => +(/** @type {number} */ (v));

/**
 * @param {CompileTimeValue} v operand
 * @returns {number | bigint} the result
 */
const NEGATE = (v) => -(/** @type {number} */ (v));

// Past this many bits a folded BigInt costs the build more time and memory
// than leaving the operation to runtime.
const BIGINT_FOLD_BIT_LIMIT = 65536;

/**
 * Returns an upper bound of a BigInt's bit length.
 * @param {bigint} value a BigInt
 * @returns {number} its bit length, rounded up to whole hex digits
 */
const bigIntBits = (value) =>
	!value ? 0 : (value < 0 ? -value : value).toString(16).length * 4;

/**
 * Whether an operation over two BigInts makes one within `BIGINT_FOLD_BIT_LIMIT`
 * bits, judged before running it.
 * @template T
 * @param {(leftOperand: T, rightOperand: T) => boolean | number | bigint | string} operandHandler the operation
 * @param {bigint} left left operand
 * @param {bigint} right right operand
 * @returns {boolean} true when the result is small enough to fold
 */
const isSmallBigIntResult = (operandHandler, left, right) => {
	switch (operandHandler) {
		case POWER:
			return (
				(left >= -1 && left <= 1) ||
				bigIntBits(left) * Number(right) <= BIGINT_FOLD_BIT_LIMIT
			);
		case SHIFT_LEFT:
			return bigIntBits(left) + Number(right) <= BIGINT_FOLD_BIT_LIMIT;
		case SHIFT_RIGHT:
			return bigIntBits(left) - Number(right) <= BIGINT_FOLD_BIT_LIMIT;
		case MULTIPLY:
			return bigIntBits(left) + bigIntBits(right) <= BIGINT_FOLD_BIT_LIMIT;
		default:
			// The other operations grow a result by a bit at most.
			return true;
	}
};

/**
 * Evaluates a binary expression if and only if it is a const operation (e.g. 1 + 2, "a" + "b", etc.).
 * @template T
 * @param {JavascriptParser} parser the parser evaluating the expression
 * @param {BinaryExpression} expr the binary expression
 * @param {(leftOperand: T, rightOperand: T) => boolean | number | bigint | string} operandHandler the handler for the operation (e.g. (a, b) => a + b)
 * @returns {BasicEvaluatedExpression | undefined} the evaluated expression
 */
const handleConstOperation = (parser, expr, operandHandler) => {
	const left = parser.evaluateExpression(
		parser._childOf(expr, Field.left, "left")
	);
	if (!left.isCompileTimeValue()) return;

	const right = parser.evaluateExpression(
		parser._childOf(expr, Field.right, "right")
	);
	if (!right.isCompileTimeValue()) return;

	const leftValue = left.asCompileTimeValue();
	const rightValue = right.asCompileTimeValue();
	if (
		typeof leftValue === "bigint" &&
		typeof rightValue === "bigint" &&
		!isSmallBigIntResult(operandHandler, leftValue, rightValue)
	) {
		return;
	}
	let result;
	try {
		result = operandHandler(
			/** @type {T} */ (leftValue),
			/** @type {T} */ (rightValue)
		);
	} catch (_err) {
		// The operation throws at runtime (`1n - 1`, `1n / 0n`): leave it unfolded.
		return;
	}
	return valueAsExpression(
		result,
		parser._rangeOf(expr),
		left.couldHaveSideEffects() || right.couldHaveSideEffects()
	);
};

/**
 * Helper function to determine if two booleans are always different. This is used in `handleStrictEqualityComparison`
 * to determine if an expressions boolean or nullish conversion is equal or not.
 * @param {boolean | undefined} a first classification to compare
 * @param {boolean | undefined} b second classification to compare
 * @returns {boolean} true if the two booleans are always different, false otherwise
 */
const isAlwaysDifferent = (a, b) =>
	(a === true && b === false) || (a === false && b === true);

/**
 * Handle template string compare.
 * @param {BasicEvaluatedExpression} left left
 * @param {BasicEvaluatedExpression} right right
 * @param {Range} range the comparison's range
 * @param {boolean} eql true for "===" and false for "!=="
 * @returns {BasicEvaluatedExpression | undefined} result
 */
const handleTemplateStringCompare = (left, right, range, eql) => {
	/**
	 * Returns value.
	 * @param {BasicEvaluatedExpression[]} parts parts
	 * @returns {string} value
	 */
	const getPrefix = (parts) => {
		let value = "";
		for (const p of parts) {
			const v = p.asString();
			if (v !== undefined) value += v;
			else break;
		}
		return value;
	};
	/**
	 * Returns value.
	 * @param {BasicEvaluatedExpression[]} parts parts
	 * @returns {string} value
	 */
	const getSuffix = (parts) => {
		let value = "";
		for (let i = parts.length - 1; i >= 0; i--) {
			const v = parts[i].asString();
			if (v !== undefined) value = v + value;
			else break;
		}
		return value;
	};
	const leftPrefix = getPrefix(
		/** @type {BasicEvaluatedExpression[]} */ (left.parts)
	);
	const rightPrefix = getPrefix(
		/** @type {BasicEvaluatedExpression[]} */ (right.parts)
	);
	const leftSuffix = getSuffix(
		/** @type {BasicEvaluatedExpression[]} */ (left.parts)
	);
	const rightSuffix = getSuffix(
		/** @type {BasicEvaluatedExpression[]} */ (right.parts)
	);
	const lenPrefix = Math.min(leftPrefix.length, rightPrefix.length);
	const lenSuffix = Math.min(leftSuffix.length, rightSuffix.length);
	const prefixMismatch =
		lenPrefix > 0 &&
		leftPrefix.slice(0, lenPrefix) !== rightPrefix.slice(0, lenPrefix);
	const suffixMismatch =
		lenSuffix > 0 &&
		leftSuffix.slice(-lenSuffix) !== rightSuffix.slice(-lenSuffix);
	if (prefixMismatch || suffixMismatch) {
		return new BasicEvaluatedExpression()
			.setRange(range)
			.setBoolean(!eql)
			.setSideEffects(
				left.couldHaveSideEffects() || right.couldHaveSideEffects()
			);
	}
};

/**
 * Helper function to handle BinaryExpressions using strict equality comparisons (e.g. "===" and "!==").
 * @param {JavascriptParser} parser the parser evaluating the expression
 * @param {BinaryExpression} expr the binary expression
 * @param {boolean} eql true for "===" and false for "!=="
 * @returns {BasicEvaluatedExpression | undefined} the evaluated expression
 */
const handleStrictEqualityComparison = (parser, expr, eql) => {
	const left = parser.evaluateExpression(
		parser._childOf(expr, Field.left, "left")
	);
	const right = parser.evaluateExpression(
		parser._childOf(expr, Field.right, "right")
	);

	const leftConst = left.isCompileTimeValue();
	const rightConst = right.isCompileTimeValue();

	if (leftConst && rightConst) {
		return new BasicEvaluatedExpression()
			.setRange(parser._rangeOf(expr))
			.setBoolean(
				eql === (left.asCompileTimeValue() === right.asCompileTimeValue())
			)
			.setSideEffects(
				left.couldHaveSideEffects() || right.couldHaveSideEffects()
			);
	}

	if (left.isArray() && right.isArray()) {
		return new BasicEvaluatedExpression()
			.setRange(parser._rangeOf(expr))
			.setBoolean(!eql)
			.setSideEffects(
				left.couldHaveSideEffects() || right.couldHaveSideEffects()
			);
	}
	if (left.isTemplateString() && right.isTemplateString()) {
		return handleTemplateStringCompare(left, right, parser._rangeOf(expr), eql);
	}

	const leftPrimitive = left.isPrimitiveType();
	const rightPrimitive = right.isPrimitiveType();

	if (
		// Primitive !== Object or
		// compile-time object types are never equal to something at runtime
		(leftPrimitive === false && (leftConst || rightPrimitive === true)) ||
		(rightPrimitive === false && (rightConst || leftPrimitive === true)) ||
		// Different nullish or boolish status also means not equal
		isAlwaysDifferent(left.asBool(), right.asBool()) ||
		isAlwaysDifferent(left.asNullish(), right.asNullish())
	) {
		return new BasicEvaluatedExpression()
			.setRange(parser._rangeOf(expr))
			.setBoolean(!eql)
			.setSideEffects(
				left.couldHaveSideEffects() || right.couldHaveSideEffects()
			);
	}
};

/**
 * Helper function to handle BinaryExpressions using abstract equality comparisons (e.g. "==" and "!=").
 * @param {JavascriptParser} parser the parser evaluating the expression
 * @param {BinaryExpression} expr the binary expression
 * @param {boolean} eql true for "==" and false for "!="
 * @returns {BasicEvaluatedExpression | undefined} the evaluated expression
 */
const handleAbstractEqualityComparison = (parser, expr, eql) => {
	const left = parser.evaluateExpression(
		parser._childOf(expr, Field.left, "left")
	);
	const right = parser.evaluateExpression(
		parser._childOf(expr, Field.right, "right")
	);

	const leftConst = left.isCompileTimeValue();
	const rightConst = right.isCompileTimeValue();

	if (leftConst && rightConst) {
		return new BasicEvaluatedExpression()
			.setRange(parser._rangeOf(expr))
			.setBoolean(
				eql ===
					// eslint-disable-next-line eqeqeq
					(left.asCompileTimeValue() == right.asCompileTimeValue())
			)
			.setSideEffects(
				left.couldHaveSideEffects() || right.couldHaveSideEffects()
			);
	}

	if (left.isArray() && right.isArray()) {
		return new BasicEvaluatedExpression()
			.setRange(parser._rangeOf(expr))
			.setBoolean(!eql)
			.setSideEffects(
				left.couldHaveSideEffects() || right.couldHaveSideEffects()
			);
	}
	if (left.isTemplateString() && right.isTemplateString()) {
		return handleTemplateStringCompare(left, right, parser._rangeOf(expr), eql);
	}
};

/**
 * Evaluates a UnaryExpression if and only if it is a basic const operator (e.g. +a, -a, ~a).
 * @template T
 * @param {JavascriptParser} parser the parser evaluating the expression
 * @param {UnaryExpression | number} expr the unary expression, an id in the tree walk
 * @param {(operand: T) => boolean | number | bigint | string} operandHandler handler for the operand
 * @returns {BasicEvaluatedExpression | undefined} evaluated expression
 */
const handleUnaryConstOperation = (parser, expr, operandHandler) => {
	const argument = parser.evaluateExpression(
		parser._childOf(expr, Field.argument, "argument")
	);
	if (!argument.isCompileTimeValue()) return;
	let result;
	try {
		result = operandHandler(/** @type {T} */ (argument.asCompileTimeValue()));
	} catch (_err) {
		// The operation throws at runtime (`+1n`): leave it unfolded.
		return;
	}
	return valueAsExpression(
		result,
		parser._rangeOf(expr),
		argument.couldHaveSideEffects()
	);
};

/**
 * `isSimpleFunction` for a function of the tree, by id.
 * @param {SyntaxTree} tree the tree
 * @param {number} fn the function
 * @returns {boolean} true when all params are plain identifiers
 */
const hasOnlyNameParams = (tree, fn) => {
	const count = tree.fieldCount(Field.params, fn);
	for (let i = 0; i < count; i++) {
		if (tree.type(tree.field(i, Field.params, fn)) !== NodeType.Identifier) {
			return false;
		}
	}
	return true;
};

/** @type {ParseOptions} */
const defaultParserOptions = {
	sourceType: "module",
	ecmaVersion: "latest",
	ranges: false,
	locations: false,
	comments: false,
	// https://github.com/tc39/proposal-hashbang
	allowHashBang: true
};

/** @typedef {{ tree: SyntaxTree, expression: number, source: string }} EvaluatedSource an `evaluate` source in a tree of its own, its expression and the text the tree was parsed from */

// Read-only snippet trees for `evaluate()`, released with the compilation;
// DefinePlugin evaluates the same strings once per usage per module.
/** @type {WeakMap<Compilation, Map<string, EvaluatedSource>>} */
const evaluateAstCaches = new WeakMap();
// The inner map is strong while the compilation lives, so cap it
const EVALUATE_AST_CACHE_LIMIT = 4096;

// A folded `replace` / `split` runs the regexp in the build, so cap its
// backtracking: past this many steps the call is left to runtime.
const REGEXP_FOLD_STEP_LIMIT = 1e6;
const QUANTIFIER_BRACES_REGEXP = /^\{\d+(?:,\d*)?\}/;

/**
 * Whether running `regExp` over a string of `length` characters stays under
 * `REGEXP_FOLD_STEP_LIMIT` backtracking steps, judged from its source alone.
 * @param {RegExp} regExp the regexp a constant `replace` / `split` call runs
 * @param {number} length the length of the string it runs over
 * @returns {boolean} true when the regexp is quick enough to run while parsing
 */
const isQuickRegExpRun = (regExp, length) => {
	const { source } = regExp;
	const unicodeSets = regExp.flags.includes("v");
	// Only in Unicode mode is `\p{...}` / `\u{...}` one escape; otherwise its braces
	// are literals and what they hold is scanned like any other pattern text.
	const unicodeMode = unicodeSets || regExp.flags.includes("u");
	// Each quantifier on a single atom may try every count up to `length`, and
	// each `|` doubles the paths; a repeated group or a backreference has no
	// such bound, so it is never quick.
	let quantifiers = 0;
	let alternatives = 0;
	let classDepth = 0;
	let afterGroup = false;
	for (let i = 0; i < source.length; i++) {
		const char = source[i];
		if (char === "\\") {
			const next = source[i + 1];
			if ((next >= "1" && next <= "9") || next === "k") return false;
			if (unicodeSets && next === "q") return false;
			i++;
			if (
				unicodeMode &&
				(next === "u" || next === "p" || next === "P") &&
				source[i + 1] === "{"
			) {
				const end = source.indexOf("}", i);
				if (end !== -1) i = end;
			}
			afterGroup = false;
			continue;
		}
		if (classDepth > 0) {
			if (char === "]") classDepth--;
			else if (char === "[" && unicodeSets) classDepth++;
			continue;
		}
		let quantifierEnd = -1;
		if (char === "*" || char === "+" || char === "?") {
			quantifierEnd = i;
		} else if (char === "{") {
			const match = QUANTIFIER_BRACES_REGEXP.exec(source.slice(i));
			if (match) quantifierEnd = i + match[0].length - 1;
		}
		if (quantifierEnd !== -1) {
			if (afterGroup && char !== "?") return false;
			quantifiers++;
			i = source[quantifierEnd + 1] === "?" ? quantifierEnd + 1 : quantifierEnd;
			afterGroup = false;
			continue;
		}
		afterGroup = char === ")";
		if (char === "[") {
			classDepth = 1;
		} else if (char === "|") {
			alternatives++;
		} else if (char === "(" && source[i + 1] === "?") {
			// `(?` opens a group kind, not a quantifier; skip a group name too
			i++;
			if (
				source[i + 1] === "<" &&
				source[i + 2] !== "=" &&
				source[i + 2] !== "!"
			) {
				const end = source.indexOf(">", i);
				if (end !== -1) i = end;
			}
		}
	}
	return (
		(quantifiers + 1) * Math.log(length + 1) + alternatives * Math.LN2 <=
		Math.log(REGEXP_FOLD_STEP_LIMIT)
	);
};

/**
 * The one scope log every `_parseScopes` parse refills, made on first use:
 * reused, its arrays grow once instead of on every concatenated module.
 * @type {InstanceType<typeof ScopeLog> | undefined}
 */
let sharedScopeLog;

/**
 * The scope log a build parse records into for concatenation, free while no
 * parse holds it: a parse inside another's walk makes its own.
 * @type {InstanceType<typeof ScopeLog> | undefined}
 */
let freeBuildScopeLog;

const getPackedScopeLog = memoize(() => require("./PackedScopeLog"));

const getScopeAnalyzer = memoize(() => require("./ScopeAnalyzer"));

/**
 * Whether concatenation reads the scopes of generated code, which the build
 * parse then logs.
 * @param {Compilation} compilation the compilation
 * @returns {boolean} whether to log the build parse's scopes
 */
const readsBuildScopes = (compilation) =>
	Boolean(compilation.options.optimization.concatenateModules);

/**
 * Whether a parsed module can still join a concatenation, so its scope log is
 * worth keeping: a CommonJS module joins only in strict mode, when allowed.
 * @param {Compilation} compilation the compilation
 * @param {ParserState["module"]} module the parsed module
 * @returns {boolean} whether concatenation may read its scope log
 */
const canConcatenateParsed = (compilation, module) =>
	module.buildMeta.exportsType === "namespace" ||
	(Boolean(module.buildInfo.strict) &&
		getConcatenate().isCommonJsConcatenationEnabled(
			compilation.options.optimization.concatenateModules
		));

/**
 * `holdsStatement` by id: whether a node's `body` holds a statement directly,
 * or as the declaration of an `export`, found by its start offset.
 * @param {SyntaxTree} tree the tree
 * @param {number} owner the program or block
 * @param {number} statement the statement to find
 * @returns {boolean} whether the body holds it directly
 */
const holdsStatementNode = (tree, owner, statement) => {
	const start = tree.start(statement);
	let low = 0;
	let high = tree.fieldCount(Field.body, owner) - 1;
	while (low <= high) {
		const middle = (low + high) >>> 1;
		const candidate = tree.field(middle, Field.body, owner);
		if (candidate === statement) return true;
		if (tree.start(candidate) < start) low = middle + 1;
		else high = middle - 1;
	}
	// the last statement starting before it is the one that could hold it
	if (high < 0) return false;
	const holder = tree.field(high, Field.body, owner);
	const type = tree.type(holder);
	return (
		(type === NodeType.ExportNamedDeclaration ||
			type === NodeType.ExportDefaultDeclaration) &&
		tree.field(0, Field.declaration, holder) === statement
	);
};

/**
 * Whether a statement of the tree declares into its block scope, as the block
 * pass reads it: a declaration, an `export` of one, or `({ a } = b)`.
 * @param {SyntaxTree} tree the tree
 * @param {number} statement the statement
 * @returns {boolean} whether the block pass walks it
 */
const declaresIntoBlock = (tree, statement) => {
	switch (tree.type(statement)) {
		case NodeType.VariableDeclaration:
		case NodeType.FunctionDeclaration:
		case NodeType.ClassDeclaration:
		case NodeType.ExportNamedDeclaration:
		case NodeType.ExportDefaultDeclaration:
			return true;
		case NodeType.ExpressionStatement: {
			const expression = tree.field(0, Field.expression, statement);
			return (
				tree.type(expression) === NodeType.AssignmentExpression &&
				tree.type(tree.field(0, Field.left, expression)) ===
					NodeType.ObjectPattern
			);
		}
		default:
			return false;
	}
};

/**
 * @param {Comment} comment comment to compare
 * @param {number} position source offset
 * @returns {number} comparison of the comment end with the offset
 */
const compareCommentEnd = (comment, position) =>
	/** @type {Range} */ (comment.range)[1] - position;

/**
 * Whether the source between two offsets is whitespace only.
 * @param {string} source the module source
 * @param {number} start where to start
 * @param {number} end where to stop
 * @returns {boolean} whether nothing but whitespace lies between them
 */
const onlyWhitespaceBetween = (source, start, end) => {
	for (let index = start; index < end; index++) {
		const code = source.charCodeAt(index);
		// the classification `skipSpace` uses: anything else is a token, and a
		// token means the run of comments before the statement has ended
		if (
			code !== 32 &&
			code !== 160 &&
			!(code > 8 && code < 14) &&
			!(code >= 5760 && nonASCIIwhitespace.test(source[index]))
		) {
			return false;
		}
	}
	return true;
};

const CLASS_NAME = "JavascriptParser";

// Reserved words in strict mode, so unusable as binding names there (12.7.2).
const STRICT_MODE_RESERVED_WORDS = new Set([
	"implements",
	"interface",
	"let",
	"package",
	"private",
	"protected",
	"public",
	"static",
	"yield"
]);

const STRICT_MODE_OUTPUT_REASON =
	"The output is an ES module, which runs in strict mode.";
// `await` is reserved by the module goal rather than by strict mode itself.
const MODULE_GOAL_OUTPUT_REASON =
	'The output is an ES module, where "await" is a reserved word.';

/** @typedef {SyncBailHook<[Node], boolean | void>} PathHook a hook of `PATH_HOOK_NODES`, as their table reads them */
/** @typedef {JavascriptParser["hooks"]} PathHooks */
/**
 * The hooks of a hook map by name, as a method calling them reads them: a map
 * whose hooks also take `{ path: true }` taps is one too.
 * @template T the arguments
 * @template R the result
 * @typedef {{ get(key: string | symbol): SyncBailHook<T, R> | undefined }} HooksByName
 */

/**
 * The hooks a `{ path: true }` tap can read through the path, each with a bit
 * for every argument that is a node: bit 0 for the first, bit 1 for the next.
 * @type {Partial<Record<keyof PathHooks, number>>}
 */
const PATH_HOOK_NODES = {
	evaluateTypeof: 1,
	evaluate: 1,
	evaluateIdentifier: 1,
	evaluateDefinedIdentifier: 1,
	evaluateNewExpression: 1,
	evaluateCallExpression: 1,
	evaluateCallExpressionMember: 1,
	isPure: 1,
	preStatement: 1,
	preStatementByType: 1,
	blockPreStatement: 1,
	blockPreStatementByType: 1,
	statement: 1,
	statementIf: 1,
	collectGuards: 1,
	classExtendsExpression: 3,
	classBodyElement: 3,
	classBodyValue: 7,
	label: 1,
	import: 1,
	importSpecifier: 1,
	export: 1,
	exportImport: 1,
	exportDeclaration: 3,
	exportExpression: 3,
	exportSpecifier: 1,
	exportImportSpecifier: 1,
	preDeclarator: 3,
	declarator: 3,
	varDeclaration: 1,
	varDeclarationLet: 1,
	varDeclarationConst: 1,
	varDeclarationUsing: 1,
	varDeclarationVar: 1,
	pattern: 1,
	collectDestructuringAssignmentProperties: 1,
	canRename: 1,
	rename: 1,
	assign: 1,
	write: 1,
	writeMemberChain: 1,
	assignMemberChain: 1,
	typeof: 1,
	importCall: 3,
	topLevelAwait: 1,
	call: 1,
	callMemberChain: 1,
	memberChainOfCallMemberChain: 5,
	callMemberChainOfCallMemberChain: 5,
	optionalChaining: 1,
	new: 1,
	binaryExpression: 1,
	expression: 1,
	expressionMemberChain: 1,
	unhandledExpressionMemberChain: 1,
	expressionConditionalOperator: 1,
	expressionLogicalOperator: 1,
	program: 1,
	terminate: 1,
	finish: 1,
	unusedStatement: 1
};

/**
 * What `parseCalculatedString` returns for an expression only code computes.
 * @returns {CalculatedStringResult} the result
 */
const codeStringResult = () => ({
	range: undefined,
	value: "",
	code: true,
	conditional: false
});

// The ESTree type of each `NodeType`, the key `hooks.evaluate` is read by.
/** @type {string[]} */
const NODE_TYPE_NAMES = [];
for (const name of Object.keys(NodeType)) {
	NODE_TYPE_NAMES[/** @type {Record<string, number>} */ (NodeType)[name]] =
		name;
}

/**
 * A node's id where a hook or a method takes the node: in the tree walk the id
 * stands for the node, and a tap reads it through the path or as its object.
 * @template [T=Node]
 * @param {number} id the node's id
 * @returns {T} the id, typed as the node it stands for
 */
const asNode = (id) => /** @type {T} */ (id);

/**
 * The parser's own `ids` tap of a hook, which reads its nodes by id: a node a
 * caller hands it as an object, as an outside plugin may, becomes an id first.
 * @template {unknown[]} A
 * @template R
 * @param {(...args: A) => R} fn the tap's function
 * @param {number} nodes which of the first three arguments are nodes, as bits
 * @param {JavascriptParser} parser the parser
 * @returns {(...args: A) => R} the function to tap
 */
const idsTapOf = (fn, nodes, parser) => {
	if (nodes === 0) return fn;
	/**
	 * @param {A[number]} arg an argument
	 * @param {number} bit its bit in `nodes`
	 * @returns {boolean} whether it is a node object
	 */
	const isObject = (arg, bit) =>
		(nodes & bit) !== 0 && arg !== null && typeof arg === "object";
	const call = /** @type {(...args: A[number][]) => R} */ (fn);
	return /** @type {(...args: A) => R} */ (
		/** @type {(...args: A[number][]) => R} */ (
			(
				/** @type {A[number]} */ a,
				/** @type {A[number]} */ b,
				/** @type {A[number]} */ c,
				/** @type {A[number]} */ d,
				/** @type {A[number]} */ e
			) =>
				!isObject(a, 1) && !isObject(b, 2) && !isObject(c, 4)
					? call(a, b, c, d, e)
					: parser._withNodeIds(
							nodes,
							/** @type {Node | number | null} */ (a),
							/** @type {Node | number | null} */ (b),
							/** @type {Node | number | null} */ (c),
							(tree, ia, ib, ic) =>
								call(
									(nodes & 1) !== 0 ? ia : a,
									(nodes & 2) !== 0 ? ib : b,
									(nodes & 4) !== 0 ? ic : c,
									d,
									e
								)
						)
		)
	);
};

/**
 * A tap without `path` on a hook the id walk calls: each node argument it
 * passes as an id reaches the tap as the node's object, made on first use.
 * @template {unknown[]} A
 * @template R
 * @param {(...args: A) => R} fn the tap's function
 * @param {number} nodes a bit for each argument that is a node
 * @param {JavascriptParser} parser the parser
 * @returns {(...args: A) => R} the function to tap instead
 */
const objectTapOf = (fn, nodes, parser) => {
	/**
	 * @param {A[number]} arg an argument
	 * @param {number} bit its bit in `nodes`
	 * @returns {A[number]} the argument, a node id as its object
	 */
	const objectOf = (arg, bit) =>
		(nodes & bit) !== 0 && typeof arg === "number" && arg !== 0
			? /** @type {A[number]} */ (
					/** @type {SyntaxTree} */ (parser._tree).estree(arg)
				)
			: arg;
	// a tap declaring no parameter may read them as a rest: it gets exactly
	// the hook's arguments, each tap declaring some gets them without an array
	if (fn.length === 0) {
		return (/** @type {A} */ ...args) => {
			for (let i = 0; i < 3 && i < args.length; i++) {
				args[i] = objectOf(args[i], 1 << i);
			}
			return fn(...args);
		};
	}
	const call = /** @type {(...args: A[number][]) => R} */ (fn);
	return /** @type {(...args: A) => R} */ (
		/** @type {(...args: A[number][]) => R} */ (
			(
				/** @type {A[number]} */ a,
				/** @type {A[number]} */ b,
				/** @type {A[number]} */ c,
				/** @type {A[number]} */ d,
				/** @type {A[number]} */ e
			) => call(objectOf(a, 1), objectOf(b, 2), objectOf(c, 4), d, e)
		)
	);
};

/**
 * Calls a path tap whose node arguments may be objects or outside a parse:
 * through `_withNodeIds`, which makes their ids first.
 * @template T
 * @template R
 * @param {JavascriptParser} parser the parser whose parse the path reads
 * @param {number} nodes a bit for each of the first three arguments that is a node
 * @param {(path: JavascriptNodeReader, ...args: (AsArray<T>[number] | number)[]) => R} pathFn the tap's function
 * @param {AsArray<T>[number]} a the first argument
 * @param {AsArray<T>[number]} b the second argument
 * @param {AsArray<T>[number]} c the third argument
 * @param {AsArray<T>[number]} d the fourth argument
 * @param {AsArray<T>[number]} e the fifth argument
 * @returns {R} what the tap returns
 */
const callPathTap = (parser, nodes, pathFn, a, b, c, d, e) =>
	parser._withNodeIds(
		nodes,
		/** @type {Node | number | null} */ (a),
		/** @type {Node | number | null} */ (b),
		/** @type {Node | number | null} */ (c),
		(tree, ia, ib, ic) =>
			pathFn(
				tree,
				(nodes & 1) !== 0 ? ia : a,
				(nodes & 2) !== 0 ? ib : b,
				(nodes & 4) !== 0 ? ic : c,
				d,
				e
			)
	);

/**
 * A hook's call, or the function one of its taps is called through.
 * @template T
 * @template R
 * @typedef {(...args: AsArray<T>[number][]) => R | undefined} PathHookCall
 */

/**
 * A path tap's function: the path, then the hook's arguments, nodes as ids.
 * @template T
 * @template R
 * @typedef {(path: JavascriptNodeReader, ...args: (AsArray<T>[number] | number)[]) => R} PathTapFn
 */

/**
 * A tap as `takePathTaps`'s hook holds it: a path tap or the parser's own
 * `ids` tap holds its function as written, any other tap a converting one.
 * @template T
 * @template R
 * @typedef {SyncBailHook<T, R>["taps"][number] & { fn: PathHookCall<T, R> | PathTapFn<T, R>, path?: boolean, ids?: boolean }} PathHookTap
 */

/**
 * What tapable hands a hook's `compile`: its argument names as the hook was
 * made with them.
 * @template T
 * @template R
 * @typedef {{ taps: PathHookTap<T, R>[], interceptors: HookInterceptor<T, R>[], args: NonNullable<ConstructorParameters<typeof SyncBailHook<T, R>>[0]>, type: "sync" | "async" | "promise" }} PathHookCompileOptions
 */

/**
 * A hook as `takePathTaps` compiles it: its taps carry `path` and `ids`.
 * @template T
 * @template R
 * @typedef {Omit<SyncBailHook<T, R>, "compile"> & { compile: (options: PathHookCompileOptions<T, R>) => PathHookCall<T, R> }} CompilablePathHook
 */

/**
 * The function a tap of `takePathTaps`'s hook is called through outside the
 * hook's own call: one making the node ids a path or `ids` tap reads.
 * @template T
 * @template R
 * @param {PathHookTap<T, R>} tap the tap
 * @param {number} nodes a bit for each of the first three arguments that is a node
 * @param {JavascriptParser} parser the parser whose parse the path reads
 * @returns {PathHookCall<T, R>} the function
 */
const convertingTapFn = (tap, nodes, parser) => {
	if (tap.path === true) {
		const pathFn = /** @type {PathTapFn<T, R>} */ (tap.fn);
		return (
			/** @type {AsArray<T>[number]} */ a,
			/** @type {AsArray<T>[number]} */ b,
			/** @type {AsArray<T>[number]} */ c,
			/** @type {AsArray<T>[number]} */ d,
			/** @type {AsArray<T>[number]} */ e
		) => callPathTap(parser, nodes, pathFn, a, b, c, d, e);
	}
	const fn = /** @type {PathHookCall<T, R>} */ (tap.fn);
	return tap.ids === true ? idsTapOf(fn, nodes, parser) : fn;
};

// The compiled calls' factories by source: hooks of one shape, in any parser,
// share one instead of each compiling its own.
/** @type {Map<string, ReturnType<FunctionConstructor>>} */
const PATH_HOOK_CALL_FACTORIES = new Map();

/**
 * Compiles the call of `takePathTaps`'s hook. Its taps are called directly: a
 * path tap with the parse's tree and the node ids, as the walk passes them; a
 * node object, or a call outside a parse, takes the converting functions.
 * @template T
 * @template R
 * @param {PathHookCompileOptions<T, R>} options what tapable compiles
 * @param {CompilablePathHook<T, R>["compile"]} compile the hook's own compile
 * @param {CompilablePathHook<T, R>} hook the hook
 * @param {number} nodes a bit for each of the first three arguments that is a node
 * @param {JavascriptParser} parser the parser whose parse the path reads
 * @returns {PathHookCall<T, R>} the hook's call
 */
const compilePathHookCall = (options, compile, hook, nodes, parser) => {
	const { taps } = options;
	if (taps.every((tap) => !(tap.path === true || tap.ids === true))) {
		return compile.call(hook, options);
	}
	if (options.type !== "sync" || options.interceptors.length > 0) {
		// an interceptor sees each tap called through its own function
		return compile.call(hook, {
			...options,
			taps: taps.map((tap) => ({
				...tap,
				fn: convertingTapFn(tap, nodes, parser)
			}))
		});
	}
	const converting = taps.map((tap) => convertingTapFn(tap, nodes, parser));
	/** @type {PathHookCall<T, R>} the call for a node object or outside a parse */
	const slow = (...args) => {
		for (let i = 0; i < converting.length; i++) {
			const result = converting[i](...args);
			if (result !== undefined) return result;
		}
	};
	const args = options.args.map((_, i) => `a${i}`);
	// a path tap gets a node argument absent as `0`, as `_withNodeIds` gives it
	const ids = args.map((arg, i) =>
		i < 3 && (nodes & (1 << i)) !== 0 ? `(${arg} == null ? 0 : ${arg})` : arg
	);
	const objects = args
		.filter((arg, i) => i < 3 && (nodes & (1 << i)) !== 0)
		.map((arg) => ` || (typeof ${arg} === "object" && ${arg} !== null)`)
		.join("");
	const calls = taps
		.map((tap, i) => {
			const call =
				tap.path === true
					? `f${i}(tree${ids.map((id) => `, ${id}`).join("")})`
					: `f${i}(${args.join(", ")})`;
			return `r = ${call};\nif (r !== undefined) return r;\n`;
		})
		.join("");
	const source = `"use strict";\nreturn function (${args.join(
		", "
	)}) {\nvar tree = parser._tree;\nif (tree === undefined${objects}) return slow(${args.join(
		", "
	)});\nvar r;\n${calls}};`;
	let factory = PATH_HOOK_CALL_FACTORIES.get(source);
	if (factory === undefined) {
		// eslint-disable-next-line no-new-func
		factory = new Function(
			"parser",
			"slow",
			...taps.map((_, i) => `f${i}`),
			source
		);
		PATH_HOOK_CALL_FACTORIES.set(source, factory);
	}
	return /** @type {PathHookCall<T, R>} */ (
		factory(parser, slow, ...taps.map((tap) => tap.fn))
	);
};

/**
 * Lets a hook take `{ path: true }` taps: such a tap gets the path, then each
 * node argument as its id. Other taps get the nodes' objects. The hook's call
 * is compiled to call its taps directly (see `compilePathHookCall`).
 * @template T
 * @template R
 * @param {SyncBailHook<T, R>} hook the hook
 * @param {number} nodes a bit for each argument that is a node
 * @param {JavascriptParser} parser the parser whose parse the path reads
 * @returns {SyncBailHook<T, R>["tap"]} the hook's own tap method, which takes a tap as it is
 */
const takePathTaps = (hook, nodes, parser) => {
	const tap = hook.tap;
	const compilable = /** @type {CompilablePathHook<T, R>} */ (hook);
	const compile = compilable.compile;
	compilable.compile = (options) =>
		compilePathHookCall(options, compile, compilable, nodes, parser);
	hook.tap = (options, fn) => {
		const kind =
			/** @type {{ path?: boolean, ids?: boolean } | string | null} */ (
				options
			);
		if (
			typeof kind === "object" &&
			kind !== null &&
			(kind.path === true || kind.ids === true)
		) {
			return tap.call(hook, options, fn);
		}
		// TODO in the next major release: remove ESTree object taps and arguments; plugins call toEstreeObject
		return tap.call(
			hook,
			options,
			parser._idHooks ? objectTapOf(fn, nodes, parser) : fn
		);
	};
	return tap;
};

/**
 * Marks the directive prologue of each body in a tree another parser's AST
 * was written into, which may state no `directive`, as `getDirective` reads it.
 * @param {SyntaxTree} tree the tree
 * @param {number} root its program, the last node written
 * @returns {void}
 */
const markDirectives = (tree, root) => {
	for (let node = 1; node <= root; node++) {
		const type = tree.type(node);
		/** @type {number} */
		let owner;
		if (type === NodeType.Program) {
			owner = node;
		} else if (
			type === NodeType.FunctionDeclaration ||
			type === NodeType.FunctionExpression ||
			type === NodeType.ArrowFunctionExpression
		) {
			owner = tree.field(0, Field.body, node);
			if (tree.type(owner) !== NodeType.BlockStatement) continue;
		} else {
			continue;
		}
		const count = tree.fieldCount(Field.body, owner);
		for (let i = 0; i < count; i++) {
			const statement = tree.field(i, Field.body, owner);
			if (tree.type(statement) !== NodeType.ExpressionStatement) break;
			if (tree.textOf(Part.directive, statement) !== null) continue;
			const expression = tree.field(0, Field.expression, statement);
			// a parenthesized string is an expression, and only the statement says so
			if (
				tree.type(expression) !== NodeType.Literal ||
				typeof tree.value(expression) !== "string" ||
				tree.start(statement) !== tree.start(expression)
			) {
				break;
			}
			const raw = tree.textOf(Part.raw, expression);
			tree.setPart(
				Part.directive,
				statement,
				raw === null
					? /** @type {string} */ (tree.value(expression))
					: raw.slice(1, -1)
			);
		}
	}
};

// The space separators past Latin-1 (U+1680, U+2000-U+200A, U+202F, U+205F, U+3000).
const NON_ASCII_WHITESPACE_REGEXP = /\s/;

/**
 * @extends {Parser<JavascriptNormalModule>}
 */

class JavascriptParser extends Parser {
	/**
	 * Creates an instance of JavascriptParser.
	 * @param {"module" | "script" | "auto"=} sourceType default source type
	 * @param {{ parse?: ParseFunction, typescript?: boolean, importPhases?: boolean, strictModeViolations?: "error" | "warn" | false }=} options parser options
	 */
	constructor(sourceType = "auto", options = {}) {
		super();
		this.hooks = Object.freeze({
			evaluateTypeof: new HookMap(
				() =>
					/** @type {PathTaps<[number], BasicEvaluatedExpression | null | undefined> & SyncBailHook<[UnaryExpression], BasicEvaluatedExpression | null | undefined>} */ (
						new SyncBailHook(["expression"])
					)
			),
			evaluate: new HookMap(
				() =>
					/** @type {PathTaps<[number], BasicEvaluatedExpression | null | undefined> & SyncBailHook<[Expression | SpreadElement | PrivateIdentifier | Super], BasicEvaluatedExpression | null | undefined>} */ (
						new SyncBailHook(["expression"])
					)
			),
			evaluateIdentifier: new HookMap(
				() =>
					/** @type {PathTaps<[number], BasicEvaluatedExpression | null | undefined> & SyncBailHook<[Identifier | ThisExpression | MemberExpression | MetaProperty], BasicEvaluatedExpression | null | undefined>} */ (
						new SyncBailHook(["expression"])
					)
			),
			evaluateDefinedIdentifier: new HookMap(
				() =>
					/** @type {PathTaps<[number], BasicEvaluatedExpression | null | undefined> & SyncBailHook<[Identifier | ThisExpression | MemberExpression], BasicEvaluatedExpression | null | undefined>} */ (
						new SyncBailHook(["expression"])
					)
			),
			/**
			 * @since 5.73.0
			 */
			evaluateNewExpression: new HookMap(
				() =>
					/** @type {PathTaps<[number], BasicEvaluatedExpression | null | undefined> & SyncBailHook<[NewExpression], BasicEvaluatedExpression | null | undefined>} */ (
						new SyncBailHook(["expression"])
					)
			),
			/**
			 * @since 5.73.0
			 */
			evaluateCallExpression: new HookMap(
				() =>
					/** @type {PathTaps<[number], BasicEvaluatedExpression | null | undefined> & SyncBailHook<[CallExpression], BasicEvaluatedExpression | null | undefined>} */ (
						new SyncBailHook(["expression"])
					)
			),
			evaluateCallExpressionMember: new HookMap(
				() =>
					/** @type {PathTaps<[number, BasicEvaluatedExpression], BasicEvaluatedExpression | null | undefined> & SyncBailHook<[CallExpression, BasicEvaluatedExpression], BasicEvaluatedExpression | null | undefined>} */ (
						new SyncBailHook(["expression", "param"])
					)
			),
			isPure: new HookMap(
				() =>
					/** @type {PathTaps<[number, number], boolean | void> & SyncBailHook<[Expression | Declaration | PrivateIdentifier | MaybeNamedFunctionDeclaration | MaybeNamedClassDeclaration, number], boolean | void>} */ (
						new SyncBailHook(["expression", "commentsStartPosition"])
					)
			),
			/**
			 * Every statement the hoisting pass reads, which a tap on this turns
			 * back into a walk of them all. Tap `preStatementByType` instead.
			 * @deprecated TODO in the next major release: remove, with the statement walk it turns on
			 */
			preStatement:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Statement | ModuleDeclaration | MaybeNamedClassDeclaration | MaybeNamedFunctionDeclaration], boolean | void>} */ (
					new SyncBailHook(["statement"])
				),
			/**
			 * Each declaration the parser records: a variable, function or class
			 * one. Any other type turns the pass back into a walk of every
			 * statement, and goes away with that walk in the next major release.
			 * @since 5.109.0
			 * @type {TypedHookMap<Record<string, StatementHook>>}
			 */
			preStatementByType: new HookMap(
				() => /** @type {StatementHook} */ (new SyncBailHook(["statement"]))
			),

			/**
			 * Every statement the block pass reads, which a tap on this turns back
			 * into a walk of them all. Tap `blockPreStatementByType` instead.
			 * @deprecated TODO in the next major release: remove, with the statement walk it turns on
			 */
			blockPreStatement:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Statement | ModuleDeclaration | MaybeNamedClassDeclaration | MaybeNamedFunctionDeclaration], boolean | void>} */ (
					new SyncBailHook(["declaration"])
				),
			/**
			 * Each statement the parser records for the block pass: a variable, class
			 * or export declaration. Any other type turns the pass back into a walk
			 * of every statement, and goes away with that walk in the next major release.
			 * @since 5.109.0
			 * @type {TypedHookMap<Record<string, StatementHook>>}
			 */
			blockPreStatementByType: new HookMap(
				() => /** @type {StatementHook} */ (new SyncBailHook(["declaration"]))
			),
			statement:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Statement | ModuleDeclaration | MaybeNamedFunctionDeclaration | MaybeNamedClassDeclaration], boolean | void>} */ (
					new SyncBailHook(["statement"])
				),
			statementIf:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[IfStatement], boolean | void>} */ (
					new SyncBailHook(["statement"])
				),
			/**
			 * @since 5.105.0
			 */
			collectGuards:
				/** @type {PathTaps<[number], GuardCollection | void> & SyncBailHook<[Expression], GuardCollection | void>} */ (
					new SyncBailHook(["expression"])
				),
			classExtendsExpression:
				/** @type {PathTaps<[number, number], boolean | void> & SyncBailHook<[Expression, ClassExpression | ClassDeclaration | MaybeNamedClassDeclaration], boolean | void>} */ (
					new SyncBailHook(["expression", "classDefinition"])
				),
			classBodyElement:
				/** @type {PathTaps<[number, number], boolean | void> & SyncBailHook<[MethodDefinition | PropertyDefinition | StaticBlock, ClassExpression | ClassDeclaration | MaybeNamedClassDeclaration], boolean | void>} */ (
					new SyncBailHook(["element", "classDefinition"])
				),
			/**
			 * @since 5.36.0
			 */
			classBodyValue:
				/** @type {PathTaps<[number, number, number], boolean | void> & SyncBailHook<[Expression, MethodDefinition | PropertyDefinition, ClassExpression | ClassDeclaration | MaybeNamedClassDeclaration], boolean | void>} */ (
					new SyncBailHook(["expression", "element", "classDefinition"])
				),
			label: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[LabeledStatement], boolean | void>} */ (
						new SyncBailHook(["statement"])
					)
			),
			import:
				/** @type {PathTaps<[number, ImportSource], boolean | void> & SyncBailHook<[ImportDeclaration, ImportSource], boolean | void>} */ (
					new SyncBailHook(["statement", "source"])
				),
			importSpecifier:
				/** @type {PathTaps<[number, ImportSource, string | null, string], boolean | void> & SyncBailHook<[ImportDeclaration, ImportSource, string | null, string], boolean | void>} */ (
					new SyncBailHook([
						"statement",
						"source",
						"exportName",
						"identifierName"
					])
				),
			export:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[ExportDefaultDeclaration | ExportNamedDeclaration], boolean | void>} */ (
					new SyncBailHook(["statement"])
				),
			exportImport:
				/** @type {PathTaps<[number, ImportSource], boolean | void> & SyncBailHook<[ExportNamedDeclaration | ExportAllDeclaration, ImportSource], boolean | void>} */ (
					new SyncBailHook(["statement", "source"])
				),
			exportDeclaration:
				/** @type {PathTaps<[number, number], boolean | void> & SyncBailHook<[ExportDefaultDeclaration | ExportNamedDeclaration | ExportAllDeclaration, Declaration], boolean | void>} */ (
					new SyncBailHook(["statement", "declaration"])
				),
			exportExpression:
				/** @type {PathTaps<[number, number], boolean | void> & SyncBailHook<[ExportDefaultDeclaration, MaybeNamedFunctionDeclaration | MaybeNamedClassDeclaration | Expression], boolean | void>} */ (
					new SyncBailHook(["statement", "node"])
				),
			exportSpecifier:
				/** @type {PathTaps<[number, string, string, number | undefined], boolean | void> & SyncBailHook<[ExportDefaultDeclaration | ExportNamedDeclaration | ExportAllDeclaration, string, string, number | undefined], boolean | void>} */ (
					new SyncBailHook([
						"statement",
						"identifierName",
						"exportName",
						"index"
					])
				),
			exportImportSpecifier:
				/** @type {PathTaps<[number, ImportSource, string | null, string | null, number | undefined], boolean | void> & SyncBailHook<[ExportNamedDeclaration | ExportAllDeclaration, ImportSource, string | null, string | null, number | undefined], boolean | void>} */ (
					new SyncBailHook([
						"statement",
						"source",
						"identifierName",
						"exportName",
						"index"
					])
				),
			preDeclarator:
				/** @type {PathTaps<[number, number], boolean | void> & SyncBailHook<[VariableDeclarator, VariableDeclaration], boolean | void>} */ (
					new SyncBailHook(["declarator", "statement"])
				),
			declarator:
				/** @type {PathTaps<[number, number], boolean | void> & SyncBailHook<[VariableDeclarator, Statement], boolean | void>} */ (
					new SyncBailHook(["declarator", "statement"])
				),
			varDeclaration: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Identifier], boolean | void>} */ (
						new SyncBailHook(["declaration"])
					)
			),
			varDeclarationLet: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Identifier], boolean | void>} */ (
						new SyncBailHook(["declaration"])
					)
			),
			varDeclarationConst: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Identifier], boolean | void>} */ (
						new SyncBailHook(["declaration"])
					)
			),
			/**
			 * @since 5.100.0
			 */
			varDeclarationUsing: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Identifier], boolean | void>} */ (
						new SyncBailHook(["declaration"])
					)
			),
			varDeclarationVar: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Identifier], boolean | void>} */ (
						new SyncBailHook(["declaration"])
					)
			),
			pattern: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Identifier], boolean | void>} */ (
						new SyncBailHook(["pattern"])
					)
			),
			/**
			 * @since 5.101.3
			 */
			collectDestructuringAssignmentProperties:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Expression], boolean | void>} */ (
					new SyncBailHook(["expression"])
				),
			canRename: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Expression], boolean | void>} */ (
						new SyncBailHook(["initExpression"])
					)
			),
			rename: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Expression], boolean | void>} */ (
						new SyncBailHook(["initExpression"])
					)
			),
			assign: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[AssignmentExpression], boolean | void>} */ (
						new SyncBailHook(["expression"])
					)
			),
			write: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[WriteStatement], boolean | void>} */ (
						new SyncBailHook(["node"])
					)
			),
			writeMemberChain: new HookMap(
				() =>
					/** @type {PathTaps<[number, Members], boolean | void> & SyncBailHook<[WriteStatement, Members], boolean | void>} */ (
						new SyncBailHook(["node", "members"])
					)
			),
			assignMemberChain: new HookMap(
				() =>
					/** @type {PathTaps<[number, Members], boolean | void> & SyncBailHook<[AssignmentExpression, Members], boolean | void>} */ (
						new SyncBailHook(["expression", "members"])
					)
			),
			typeof: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Expression], boolean | void>} */ (
						new SyncBailHook(["expression"])
					)
			),
			importCall:
				/** @type {PathTaps<[number, number], boolean | void> & SyncBailHook<[ImportExpression, CallExpression?], boolean | void>} */ (
					new SyncBailHook(["expression", "importThen"])
				),
			topLevelAwait:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Expression | ForOfStatement | VariableDeclaration], boolean | void>} */ (
					new SyncBailHook(["expression"])
				),
			call: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[CallExpression], boolean | void>} */ (
						new SyncBailHook(["expression"])
					)
			),
			/** Something like "a.b()" */
			callMemberChain: new HookMap(
				() =>
					/** @type {PathTaps<[number, Members, MembersOptionals, MemberRanges], boolean | void> & SyncBailHook<[CallExpression, Members, MembersOptionals, MemberRanges], boolean | void>} */ (
						new SyncBailHook([
							"expression",
							"members",
							"membersOptionals",
							"memberRanges"
						])
					)
			),
			/** Something like "a.b().c.d" */
			memberChainOfCallMemberChain: new HookMap(
				() =>
					/** @type {PathTaps<[number, CalleeMembers, number, Members, MemberRanges], boolean | void> & SyncBailHook<[Expression, CalleeMembers, CallExpression, Members, MemberRanges], boolean | void>} */ (
						new SyncBailHook([
							"expression",
							"calleeMembers",
							"callExpression",
							"members",
							"memberRanges"
						])
					)
			),
			/** Something like "a.b().c.d()"" */
			callMemberChainOfCallMemberChain: new HookMap(
				() =>
					/** @type {PathTaps<[number, CalleeMembers, number, Members, MemberRanges], boolean | void> & SyncBailHook<[CallExpression, CalleeMembers, CallExpression, Members, MemberRanges], boolean | void>} */ (
						new SyncBailHook([
							"expression",
							"calleeMembers",
							"innerCallExpression",
							"members",
							"memberRanges"
						])
					)
			),
			optionalChaining:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[ChainExpression], boolean | void>} */ (
					new SyncBailHook(["optionalChaining"])
				),
			new: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[NewExpression], boolean | void>} */ (
						new SyncBailHook(["expression"])
					)
			),
			/**
			 * @since 5.71.0
			 */
			binaryExpression:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[BinaryExpression], boolean | void>} */ (
					new SyncBailHook(["binaryExpression"])
				),
			expression: new HookMap(
				() =>
					/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Expression], boolean | void>} */ (
						new SyncBailHook(["expression"])
					)
			),
			expressionMemberChain: new HookMap(
				() =>
					/** @type {PathTaps<[number, Members, MembersOptionals, MemberRanges], boolean | void> & SyncBailHook<[MemberExpression, Members, MembersOptionals, MemberRanges], boolean | void>} */ (
						new SyncBailHook([
							"expression",
							"members",
							"membersOptionals",
							"memberRanges"
						])
					)
			),
			unhandledExpressionMemberChain: new HookMap(
				() =>
					/** @type {PathTaps<[number, Members], boolean | void> & SyncBailHook<[MemberExpression, Members], boolean | void>} */ (
						new SyncBailHook(["expression", "members"])
					)
			),
			expressionConditionalOperator:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[ConditionalExpression], boolean | void>} */ (
					new SyncBailHook(["expression"])
				),
			expressionLogicalOperator:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[LogicalExpression], boolean | void>} */ (
					new SyncBailHook(["expression"])
				),
			// A tap with `{ name, path: true }` reads the program through the path
			// (experimental); any other tap gets its ESTree object.
			program:
				/** @type {PathTaps<[number, Comment[]], boolean | void> & SyncBailHook<[Program, Comment[]], boolean | void>} */ (
					new SyncBailHook(["ast", "comments"])
				),
			/**
			 * @since 5.99.0
			 */
			terminate:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[ThrowStatement | ReturnStatement], boolean | void>} */ (
					new SyncBailHook(["statement"])
				),
			finish:
				/** @type {PathTaps<[number, Comment[]], boolean | void> & SyncBailHook<[Program, Comment[]], boolean | void>} */ (
					new SyncBailHook(["ast", "comments"])
				),
			/**
			 * @since 5.99.9
			 */
			unusedStatement:
				/** @type {PathTaps<[number], boolean | void> & SyncBailHook<[Statement], boolean | void>} */ (
					new SyncBailHook(["statement"])
				)
		});
		this.sourceType = sourceType;
		this.options = options;

		/** @type {ScopeInfo} */
		this.scope = /** @type {ScopeInfo} */ (
			/** @type {ScopeInfo | undefined} */ (undefined)
		);
		/** @type {JavascriptParserState} */
		this.state = /** @type {JavascriptParserState} */ (
			/** @type {JavascriptParserState | undefined} */ (undefined)
		);
		/** @type {Comment[] | undefined} */
		this.comments = undefined;
		// ASI overrides keyed by statement-end offset: true forces an ASI
		// position, false forces a real semicolon. Absent offsets are derived
		// from the source text. Allocated lazily by set/unsetAsiPosition.
		/** @type {Map<number, boolean> | undefined} */
		this.semicolons = undefined;
		// the statements the walk is in, innermost last: the tree walk keeps a
		// statement as its id, a plugin setting `statementPath` its objects
		/** @type {(StatementPathItem | number)[] | undefined} */
		this._statementPath = undefined;
		/** @type {StatementPathItem | number | undefined} */
		this._prevStatement = undefined;
		/** @type {boolean} */
		this._hasParserRecord = false;
		// the tree the walk reads by id, the parse's own or one written from an AST
		/** @type {SyntaxTree | undefined} */
		this._tree = undefined;
		// the nodes plugins built that this parse wrote into its tree, by object
		/** @type {WeakMap<Node, number> | undefined} */
		this._appendedNodes = undefined;
		// whether the hooks the id walk calls hand a tap without `path` objects
		this._idHooks = false;
		// the hooks that take path taps, each with its node bits and the tap
		// method it had, to wrap the taps it holds once the walk reads ids
		/** @type {{ hook: PathHook, nodes: number, tap: PathHook["tap"] }[]} */
		this._pathHooks = [];
		for (const name of /** @type {(keyof PathHooks)[]} */ (
			Object.keys(PATH_HOOK_NODES)
		)) {
			const hook = /** @type {PathHook | HookMap<PathHook>} */ (
				this.hooks[name]
			);
			const nodes = /** @type {number} */ (PATH_HOOK_NODES[name]);
			if (hook instanceof HookMap) {
				hook.intercept(
					/** @type {{ factory: (key: string, made: PathHook) => PathHook }} */ ({
						factory: (key, made) => {
							const tap = takePathTaps(made, nodes, this);
							this._pathHooks.push({ hook: made, nodes, tap });
							return made;
						}
					})
				);
			} else {
				const tap = takePathTaps(hook, nodes, this);
				this._pathHooks.push({ hook, nodes, tap });
			}
		}
		// the scope last hoisted into, whose statements its block pass reads next,
		// as its node
		/** @type {number | undefined} */
		this._scopeOwner = undefined;
		// BACKWARD-COMPAT START

		// WHY: the hoisting pass reaches declarations alone, so a tap that
		// expects every statement would quietly stop seeing most of them. Such a
		// tap turns the pass back into the walk it used to be, which no build
		// webpack's own plugins drive ever asks for.
		/** @type {boolean} */
		this._needsFullPreWalk = false;
		this.hooks.preStatementByType.intercept({
			factory: (/** @type {string} */ type, hook) => {
				if (!RECORDED_STATEMENT_TYPES.has(type)) {
					this._needsFullPreWalk = true;
				}
				return hook;
			}
		});

		// The same for the block pass, over the types the parser records for it.
		/** @type {boolean} */
		this._needsFullBlockPreWalk = false;
		this.hooks.blockPreStatementByType.intercept({
			factory: (/** @type {string} */ type, hook) => {
				if (!BLOCK_DECLARATION_TYPES.has(type)) {
					this._needsFullBlockPreWalk = true;
				}
				return hook;
			}
		});
		// BACKWARD-COMPAT END
		/** @type {WeakMap<Expression, DestructuringAssignmentProperties> | undefined} */
		this.destructuringAssignmentProperties = undefined;
		/** @type {Map<number, DestructuringAssignmentProperties> | undefined} */
		this._destructuringNodes = undefined;
		/** @type {TagData | undefined} */
		this.currentTagData = undefined;
		// True while parsing a loose module whose code is emitted as strict ESM.
		this._strictInModuleOutput = false;
		// Source text of the current parse, for offset -> line/column mapping.
		/** @type {string | undefined} */
		this._source = undefined;
		// the context an `isPure` query reads the parse's tree in place with
		/** @type {SideEffectsContext | undefined} */
		this._pureTreeContext = undefined;
		// The root of the parse's tree, `0` while other text is evaluated.
		this._programNode = 0;
		// The tree's top-level lexical names, collected on the first query.
		/** @type {TopLevelBindings | undefined} */
		this._topLevelBindings = undefined;
		// Where the innermost `isPure` query's annotation comments may start.
		this._pureCommentsStartPos = 0;
		// Lines and columns of the source, made on first getLocation use.
		/** @type {LocConverter | undefined} */
		this._locConverter = undefined;
		// The scope the last member expression resolved in, kept while the node
		// and the scope stay the same: the walk and an evaluate of one node meet
		/** @type {ScopeInfo | undefined} */
		this._memberScope = undefined;
		/** @type {number} */
		this._memberMask = 0;
		/** @type {0 | 1 | 2} */
		this._memberType = 0;
		/** @type {string} */
		this._memberName = "";
		/** @type {string | VariableInfo | undefined} */
		this._memberRootInfo = undefined;
		/** @type {Members} */
		this._members = EMPTY_ARRAY;
		/** @type {MembersOptionals} */
		this._membersOptionals = EMPTY_MEMBERS_OPTIONALS;
		// the root call's id
		/** @type {number | undefined} */
		this._memberCall = undefined;
		// the node of the tree `_resolveMemberExpressionNode` last resolved
		this._memberNode = 0;
		// the member expression a construct writes while it is walked, else `0`
		this._writeTarget = 0;
		/** @type {string} */
		this._memberCalleeName = "";
		/** @type {CalleeMembers} */
		this._memberCalleeMembers = EMPTY_ARRAY;
		/** @type {CallExpressionInfo | ExpressionExpressionInfo | undefined} */
		this._memberInfo = undefined;
		// True while only the parser's own taps sit on evaluate.for("Identifier");
		// recomputed per parse, gates the defined-identifier fast paths.
		this._evalIdentOwnTaps = false;
		this.magicCommentContext = createMagicCommentContext();
		// Reused for enterPatterns on every scope entry to avoid per-scope closures.
		/** @type {OnIdentString} */
		this._defineVariable = (ident) => this.defineVariable(ident);
		// The expression an identifier evaluator is running for, read by the
		// shared `_evaluateDefinedIdentifier` instead of a closure per evaluation
		/** @type {Identifier | ThisExpression | MemberExpression | undefined} */
		this._evaluatingExpression = undefined;
		/** @type {(name?: string) => BasicEvaluatedExpression | null | undefined} */
		this._evaluateDefinedIdentifier = (name) => {
			const hook = this.hooks.evaluateDefinedIdentifier.get(
				/** @type {string} */ (name)
			);
			if (hook !== undefined) {
				return hook.call(
					/** @type {Identifier | ThisExpression | MemberExpression} */
					(this._evaluatingExpression)
				);
			}
		};
		this._initializeEvaluating();
		// keyed taps are free for every other member chain, and a shadowed
		// `arguments` binding never dispatches the free-variable hooks
		this.hooks.expressionMemberChain
			.for("arguments")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(expression, members) => {
					if (this._strictInModuleOutput) {
						this._checkStrictModeArgumentsMember(members[0], expression);
					}
				}
			);
		this.hooks.callMemberChain
			.for("arguments")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(expression, members) => {
					// longer chains re-enter the member walk, which reports them
					if (this._strictInModuleOutput && members.length === 1) {
						this._checkStrictModeArgumentsMember(members[0], expression);
					}
				}
			);
	}

	_initializeEvaluating() {
		// `ids`: in the tree walk it reads the literal by id
		this.hooks.evaluate
			.for("Literal")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(_expr) => {
					const tree = /** @type {SyntaxTree} */ (this._tree);
					const value = tree.value(this._nodeIdOf(_expr));
					const range = this._rangeOf(_expr);

					switch (typeof value) {
						case "number":
							return new BasicEvaluatedExpression()
								.setNumber(value)
								.setRange(range);
						case "bigint":
							return new BasicEvaluatedExpression()
								.setBigInt(value)
								.setRange(range);
						case "string":
							return new BasicEvaluatedExpression()
								.setString(value)
								.setRange(range);
						case "boolean":
							return new BasicEvaluatedExpression()
								.setBoolean(value)
								.setRange(range);
					}
					if (value === null) {
						return new BasicEvaluatedExpression().setNull().setRange(range);
					}
					if (value instanceof RegExp) {
						return new BasicEvaluatedExpression()
							.setRegExp(value)
							.setRange(range);
					}
				}
			);
		// only `new RegExp(...)` reads the node's object
		this.hooks.evaluate
			.for("NewExpression")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(_node) => {
					const tree = this._tree;

					const calleeNode = /** @type {SyntaxTree} */ (tree).field(
						0,
						Field.callee,
						this._nodeIdOf(_node)
					);
					if (
						/** @type {SyntaxTree} */ (tree).type(calleeNode) !==
						NodeType.Identifier
					) {
						return;
					}
					const calleeName = /** @type {SyntaxTree} */ (tree).name(calleeNode);
					if (calleeName !== "RegExp") {
						return this._callHooksForName1(
							this.hooks.evaluateNewExpression,
							calleeName,
							asNode(this._nodeIdOf(_node))
						);
					}

					const expr = /** @type {NewExpression} */ (_node);

					// the callee is the name `RegExp` here, read by id in the tree walk
					const args = this._childrenOf(expr, Field.arguments, "arguments");
					if (args.length > 2 || this.getVariableInfo("RegExp") !== "RegExp") {
						return;
					}

					// `new RegExp(undefined)` is `new RegExp("")`
					/** @type {string | RegExp} */
					let pattern = "";
					const arg1 = args[0];

					if (arg1) {
						if (this._isSpread(arg1)) return;

						const evaluatedPattern = this.evaluateExpression(arg1);

						if (evaluatedPattern.couldHaveSideEffects()) return;

						if (evaluatedPattern.isRegExp()) {
							pattern = /** @type {RegExp} */ (evaluatedPattern.regExp);
						} else if (!evaluatedPattern.isUndefined()) {
							const source = evaluatedPattern.asString();
							if (source === undefined) return;
							pattern = source;
						}
					}

					/** @type {undefined | string} */
					let flags;
					const arg2 = args[1];

					if (arg2) {
						if (this._isSpread(arg2)) return;

						const evaluatedFlags = this.evaluateExpression(arg2);

						if (evaluatedFlags.couldHaveSideEffects()) return;

						if (!evaluatedFlags.isUndefined()) {
							flags = evaluatedFlags.asString();

							if (
								flags === undefined ||
								!BasicEvaluatedExpression.isValidRegExpFlags(flags)
							) {
								return;
							}
						}
					}

					try {
						return new BasicEvaluatedExpression()
							.setRegExp(new RegExp(pattern, flags))
							.setRange(this._rangeOf(expr));
					} catch (_err) {
						// Invalid patterns still throw when executed at runtime.
					}
				}
			);
		// `ids`: in the tree walk it reads the expression by id
		this.hooks.evaluate
			.for("LogicalExpression")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(_expr) => {
					const expr = /** @type {LogicalExpression} */ (_expr);
					const operator = this._operatorOf(expr);

					const left = this.evaluateExpression(
						this._childOf(expr, Field.left, "left")
					);
					let returnRight = false;
					/** @type {boolean | undefined} */
					let allowedRight;
					if (operator === "&&") {
						const leftAsBool = left.asBool();
						if (leftAsBool === false) {
							return left.setRange(this._rangeOf(expr));
						}
						returnRight = leftAsBool === true;
						allowedRight = false;
					} else if (operator === "||") {
						const leftAsBool = left.asBool();
						if (leftAsBool === true) {
							return left.setRange(this._rangeOf(expr));
						}
						returnRight = leftAsBool === false;
						allowedRight = true;
					} else if (operator === "??") {
						const leftAsNullish = left.asNullish();
						if (leftAsNullish === false) {
							return left.setRange(this._rangeOf(expr));
						}
						if (leftAsNullish !== true) return;
						returnRight = true;
					} else {
						return;
					}
					const right = this.evaluateExpression(
						this._childOf(expr, Field.right, "right")
					);
					if (returnRight) {
						if (left.couldHaveSideEffects()) right.setSideEffects();
						return right.setRange(this._rangeOf(expr));
					}

					const asBool = right.asBool();

					if (allowedRight === true && asBool === true) {
						return new BasicEvaluatedExpression()
							.setRange(this._rangeOf(expr))
							.setTruthy();
					} else if (allowedRight === false && asBool === false) {
						return new BasicEvaluatedExpression()
							.setRange(this._rangeOf(expr))
							.setFalsy();
					}
				}
			);

		// `ids`: in the tree walk it reads the expression by id
		this.hooks.evaluate
			.for("BinaryExpression")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(_expr) => {
					const expr = /** @type {BinaryExpression} */ (_expr);
					const operator = this._operatorOf(expr);

					if (operator === "+") {
						const left = this.evaluateExpression(
							this._childOf(expr, Field.left, "left")
						);
						const right = this.evaluateExpression(
							this._childOf(expr, Field.right, "right")
						);
						const res = new BasicEvaluatedExpression();
						/** @type {Range | undefined} */
						let joinedRange;
						if (left.isString()) {
							if (right.isString()) {
								res.setString(
									/** @type {string} */ (left.string) +
										/** @type {string} */ (right.string)
								);
							} else if (right.isNumber()) {
								res.setString(
									/** @type {string} */ (left.string) + right.number
								);
							} else if (
								right.isWrapped() &&
								right.prefix &&
								right.prefix.isString() &&
								(joinedRange = this._joinAdjacentRanges(
									/** @type {Range} */ (left.range),
									/** @type {Range} */ (right.prefix.range)
								))
							) {
								// "left" + ("prefix" + inner + "postfix")
								// => ("leftPrefix" + inner + "postfix")
								res.setWrapped(
									new BasicEvaluatedExpression()
										.setString(
											/** @type {string} */ (left.string) +
												/** @type {string} */ (right.prefix.string)
										)
										.setRange(joinedRange),
									right.postfix,
									right.wrappedInnerExpressions
								);
							} else if (right.isWrapped()) {
								// "left" + ([null] + inner + "postfix")
								// => ("left" + inner + "postfix"), and a prefix that can not
								// join "left", as in `"left" + ("prefix" + inner)`, stays inner
								res.setWrapped(
									left,
									right.postfix,
									right.prefix
										? right.wrappedInnerExpressions && [
												right.prefix,
												...right.wrappedInnerExpressions
											]
										: right.wrappedInnerExpressions
								);
							} else {
								// "left" + expr
								// => ("left" + expr + "")
								res.setWrapped(left, null, [right]);
							}
						} else if (left.isNumber()) {
							if (right.isString()) {
								res.setString(
									left.number + /** @type {string} */ (right.string)
								);
							} else if (right.isNumber()) {
								res.setNumber(
									/** @type {number} */ (left.number) +
										/** @type {number} */ (right.number)
								);
							} else {
								return;
							}
						} else if (left.isBigInt()) {
							if (right.isBigInt()) {
								res.setBigInt(
									/** @type {bigint} */ (left.bigint) +
										/** @type {bigint} */ (right.bigint)
								);
							}
						} else if (left.isWrapped()) {
							if (
								left.postfix &&
								left.postfix.isString() &&
								(right.isString() || right.isNumber()) &&
								(joinedRange = this._joinAdjacentRanges(
									/** @type {Range} */ (left.postfix.range),
									/** @type {Range} */ (right.range)
								))
							) {
								// ("prefix" + inner + "postfix") + "right" or 123
								// => ("prefix" + inner + "postfixRight") or "postfix123"
								res.setWrapped(
									left.prefix,
									new BasicEvaluatedExpression()
										.setString(
											/** @type {string} */ (left.postfix.string) +
												(right.isString()
													? /** @type {string} */ (right.string)
													: /** @type {number} */ (right.number))
										)
										.setRange(joinedRange),
									left.wrappedInnerExpressions
								);
							} else if (right.isString() || right.isNumber()) {
								// ("prefix" + inner + [null]) + "right" or 123
								// => ("prefix" + inner + "right"), and a postfix that can not
								// join "right", as in `(inner + "postfix") + "right"`, stays inner
								res.setWrapped(
									left.prefix,
									right.isString()
										? right
										: new BasicEvaluatedExpression()
												.setString(String(right.number))
												.setRange(/** @type {Range} */ (right.range)),
									left.postfix
										? left.wrappedInnerExpressions && [
												...left.wrappedInnerExpressions,
												left.postfix
											]
										: left.wrappedInnerExpressions
								);
							} else if (right.isWrapped()) {
								// ("prefix1" + inner1 + "postfix1") + ("prefix2" + inner2 + "postfix2")
								// ("prefix1" + inner1 + "postfix1" + "prefix2" + inner2 + "postfix2")
								res.setWrapped(
									left.prefix,
									right.postfix,
									left.wrappedInnerExpressions &&
										right.wrappedInnerExpressions && [
											...left.wrappedInnerExpressions,
											...(left.postfix ? [left.postfix] : []),
											...(right.prefix ? [right.prefix] : []),
											...right.wrappedInnerExpressions
										]
								);
							} else {
								// ("prefix" + inner + postfix) + expr
								// => ("prefix" + inner + postfix + expr + [null])
								res.setWrapped(
									left.prefix,
									null,
									left.wrappedInnerExpressions && [
										...left.wrappedInnerExpressions,
										...(left.postfix ? [left.postfix, right] : [right])
									]
								);
							}
						} else if (right.isString()) {
							// left + "right"
							// => ([null] + left + "right")
							res.setWrapped(null, right, [left]);
						} else if (right.isWrapped()) {
							// left + (prefix + inner + "postfix")
							// => ([null] + left + prefix + inner + "postfix")
							res.setWrapped(
								null,
								right.postfix,
								right.wrappedInnerExpressions && [
									...(right.prefix ? [left, right.prefix] : [left]),
									...right.wrappedInnerExpressions
								]
							);
						} else {
							return;
						}
						if (left.couldHaveSideEffects() || right.couldHaveSideEffects()) {
							res.setSideEffects();
						}
						res.setRange(this._rangeOf(expr));
						return res;
					} else if (operator === "-") {
						return handleConstOperation(this, expr, SUBTRACT);
					} else if (operator === "*") {
						return handleConstOperation(this, expr, MULTIPLY);
					} else if (operator === "/") {
						return handleConstOperation(this, expr, DIVIDE);
					} else if (operator === "**") {
						return handleConstOperation(this, expr, POWER);
					} else if (operator === "===") {
						return handleStrictEqualityComparison(this, expr, true);
					} else if (operator === "==") {
						return handleAbstractEqualityComparison(this, expr, true);
					} else if (operator === "!==") {
						return handleStrictEqualityComparison(this, expr, false);
					} else if (operator === "!=") {
						return handleAbstractEqualityComparison(this, expr, false);
					} else if (operator === "&") {
						return handleConstOperation(this, expr, BITWISE_AND);
					} else if (operator === "|") {
						return handleConstOperation(this, expr, BITWISE_OR);
					} else if (operator === "^") {
						return handleConstOperation(this, expr, BITWISE_XOR);
					} else if (operator === ">>>") {
						return handleConstOperation(this, expr, UNSIGNED_SHIFT_RIGHT);
					} else if (operator === ">>") {
						return handleConstOperation(this, expr, SHIFT_RIGHT);
					} else if (operator === "<<") {
						return handleConstOperation(this, expr, SHIFT_LEFT);
					} else if (operator === "<") {
						return handleConstOperation(this, expr, LESS_THAN);
					} else if (operator === ">") {
						return handleConstOperation(this, expr, GREATER_THAN);
					} else if (operator === "<=") {
						return handleConstOperation(this, expr, LESS_THAN_OR_EQUAL);
					} else if (operator === ">=") {
						return handleConstOperation(this, expr, GREATER_THAN_OR_EQUAL);
					} else if (operator === "in") {
						// `x in y` always evaluates to a boolean, so it is never nullish
						const left = this.evaluateExpression(
							this._childOf(expr, Field.left, "left")
						);
						const right = this.evaluateExpression(
							this._childOf(expr, Field.right, "right")
						);
						return new BasicEvaluatedExpression()
							.setNullish(false)
							.setSideEffects(
								left.couldHaveSideEffects() ||
									right.couldHaveSideEffects() ||
									// asking a primitive throws
									right.isPrimitiveType() === true
							)
							.setRange(this._rangeOf(expr));
					}
				}
			);
		// only `typeof` reads the node's object
		this.hooks.evaluate
			.for("UnaryExpression")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(expression) => {
					const _node = /** @type {UnaryExpression} */ (expression);
					const operator = this._operatorOf(_node);
					if (operator === "typeof") {
						const tree = /** @type {SyntaxTree} */ (this._tree);
						const argument = this._childOf(_node, Field.argument, "argument");
						const argumentType = NODE_TYPE_NAMES[tree.type(argument)];
						// a name and a function read by id; the rest read the node's object
						switch (argumentType) {
							case "Identifier": {
								const res = this._callHooksForName1(
									this.hooks.evaluateTypeof,
									tree.name(argument),
									asNode(this._nodeIdOf(_node))
								);
								if (res !== undefined) return res;
								break;
							}
							case "FunctionExpression": {
								return new BasicEvaluatedExpression()
									.setString("function")
									.setRange(this._rangeOf(_node));
							}
							case "MetaProperty":
							case "MemberExpression":
							case "ChainExpression": {
								const t = tree;
								const res =
									argumentType === "MetaProperty"
										? this._callHooksForName1(
												this.hooks.evaluateTypeof,
												`${t.name(t.field(0, Field.meta, argument))}.${t.name(
													t.field(0, Field.property, argument)
												)}`,
												_node
											)
										: this.callHooksForExpression(
												this.hooks.evaluateTypeof,
												asNode(
													argumentType === "ChainExpression"
														? t.field(0, Field.expression, argument)
														: argument
												),
												_node
											);
								if (res !== undefined) return res;
								break;
							}
						}
						const arg = this.evaluateExpression(argument);
						if (arg.isUnknown()) return;
						if (arg.isString()) {
							return new BasicEvaluatedExpression()
								.setString("string")
								.setRange(this._rangeOf(_node));
						}
						if (arg.isWrapped()) {
							return new BasicEvaluatedExpression()
								.setString("string")
								.setSideEffects()
								.setRange(this._rangeOf(_node));
						}
						if (arg.isUndefined()) {
							return new BasicEvaluatedExpression()
								.setString("undefined")
								.setRange(this._rangeOf(_node));
						}
						if (arg.isNumber()) {
							return new BasicEvaluatedExpression()
								.setString("number")
								.setRange(this._rangeOf(_node));
						}
						if (arg.isBigInt()) {
							return new BasicEvaluatedExpression()
								.setString("bigint")
								.setRange(this._rangeOf(_node));
						}
						if (arg.isBoolean()) {
							return new BasicEvaluatedExpression()
								.setString("boolean")
								.setRange(this._rangeOf(_node));
						}
						if (arg.isConstArray() || arg.isRegExp() || arg.isNull()) {
							return new BasicEvaluatedExpression()
								.setString("object")
								.setRange(this._rangeOf(_node));
						}
						if (arg.isArray()) {
							return new BasicEvaluatedExpression()
								.setString("object")
								.setSideEffects(arg.couldHaveSideEffects())
								.setRange(this._rangeOf(_node));
						}
					} else if (operator === "void") {
						// `void 0` is how code names `undefined` where a binding may shadow it
						const argument = this._childOf(_node, Field.argument, "argument");
						if (
							/** @type {SyntaxTree} */ (this._tree).type(argument) !==
							NodeType.Literal
						) {
							return;
						}
						return new BasicEvaluatedExpression()
							.setUndefined()
							.setRange(this._rangeOf(_node));
					} else if (operator === "!") {
						const argument = this.evaluateExpression(
							this._childOf(_node, Field.argument, "argument")
						);
						const bool = argument.asBool();
						if (typeof bool !== "boolean") return;
						return new BasicEvaluatedExpression()
							.setBoolean(!bool)
							.setSideEffects(argument.couldHaveSideEffects())
							.setRange(this._rangeOf(_node));
					} else if (operator === "~") {
						return handleUnaryConstOperation(
							this,
							/** @type {UnaryExpression | number} */ (_node),
							BITWISE_NOT
						);
					} else if (operator === "+") {
						return handleUnaryConstOperation(
							this,
							/** @type {UnaryExpression | number} */ (_node),
							TO_NUMBER
						);
					} else if (operator === "-") {
						return handleUnaryConstOperation(
							this,
							/** @type {UnaryExpression | number} */ (_node),
							NEGATE
						);
					}
				}
			);
		this.hooks.evaluateTypeof
			.for("undefined")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(expr) =>
					new BasicEvaluatedExpression()
						.setString("undefined")
						.setRange(this._rangeOf(expr))
			);
		this.hooks.evaluate
			.for("Identifier")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(expr) => {
					const name = /** @type {SyntaxTree} */ (this._tree).name(
						this._nodeIdOf(expr)
					);
					if (name === "undefined") {
						return new BasicEvaluatedExpression()
							.setUndefined()
							.setRange(this._rangeOf(expr));
					}
				}
			);
		/**
		 * Tap evaluate with variable info.
		 * @param {"Identifier" | "ThisExpression" | "MemberExpression"} exprType expression type name
		 * @param {(node: Expression | SpreadElement) => GetInfoResult | undefined} getInfo get info
		 * @returns {void}
		 */
		const tapEvaluateWithVariableInfo = (exprType, getInfo) => {
			/** @type {Expression | undefined} */
			let cachedExpression;
			/** @type {GetInfoResult | undefined} */
			let cachedInfo;
			// `ids`: in the tree walk it gets the node's id, as getInfo reads it
			this.hooks.evaluate
				.for(exprType)
				.tap(
					/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
					(expr) => {
						const expression =
							/** @type {Identifier | ThisExpression | MemberExpression} */ (
								expr
							);

						const info = getInfo(expression);
						// Cache the result (even when undefined) so the stage-100 tap below
						// reuses it instead of recomputing getInfo - getMemberExpressionInfo
						// is expensive and previously ran twice for every rejected member.
						cachedExpression = expression;
						cachedInfo = info;
						if (info !== undefined) {
							// saved around the call: a hook may evaluate another identifier
							const outer = this._evaluatingExpression;
							this._evaluatingExpression = expression;
							const result = this.callHooksForInfoWithFallback(
								this.hooks.evaluateIdentifier,
								info.name,
								RETURN_UNDEFINED,
								this._evaluateDefinedIdentifier,
								expression
							);
							this._evaluatingExpression = outer;
							return result;
						}
					}
				);
			this.hooks.evaluate.for(exprType).tap(
				/** @type {{ name: string, stage: number }} */ ({
					name: CLASS_NAME,
					stage: 100,
					ids: true
				}),
				(expr) => {
					const expression =
						/** @type {Identifier | ThisExpression | MemberExpression} */
						(expr);
					const info =
						cachedExpression === expression ? cachedInfo : getInfo(expression);
					if (info !== undefined) {
						return new BasicEvaluatedExpression()
							.setIdentifier(
								info.name,
								info.rootInfo,
								info.getMembers,
								info.getMembersOptionals,
								info.getMemberRanges
							)
							.setRange(
								/** @type {SyntaxTree} */ (this._tree).range(
									this._nodeIdOf(expression)
								)
							);
					}
				}
			);
			this.hooks.finish.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				() => {
					// Cleanup for GC
					cachedExpression = cachedInfo = undefined;
				}
			);
		};
		tapEvaluateWithVariableInfo("Identifier", (expr) => {
			const info = this.getVariableInfo(
				/** @type {SyntaxTree} */ (this._tree).name(this._nodeIdOf(expr))
			);
			if (
				typeof info === "string" ||
				(JavascriptParser.isVariableInfo(info) &&
					(info.isFree() ||
						info.isTagged() ||
						// Walk `tagInfo` in `callHooksForInfo` if tagInfo is present.
						info.tagInfo !== undefined))
			) {
				return {
					name: info,
					rootInfo: info,
					getMembers: RETURN_EMPTY_ARRAY,
					getMembersOptionals: RETURN_EMPTY_ARRAY,
					getMemberRanges: RETURN_EMPTY_ARRAY
				};
			}
		});
		tapEvaluateWithVariableInfo("ThisExpression", (_expr) => {
			const info = this.getVariableInfo("this");
			if (
				typeof info === "string" ||
				(JavascriptParser.isVariableInfo(info) &&
					(info.isFree() || info.isTagged()))
			) {
				return {
					name: info,
					rootInfo: info,
					getMembers: RETURN_EMPTY_ARRAY,
					getMembersOptionals: RETURN_EMPTY_ARRAY,
					getMemberRanges: RETURN_EMPTY_ARRAY
				};
			}
		});
		// `ids`: in the tree walk it reads the meta property's names by id
		this.hooks.evaluate
			.for("MetaProperty")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(expr) => {
					const tree = this._tree;
					const name = `${
						/** @type {SyntaxTree} */ (tree).name(
							/** @type {SyntaxTree} */ (tree).field(
								0,
								Field.meta,
								this._nodeIdOf(expr)
							)
						)
					}.${
						/** @type {SyntaxTree} */ (tree).name(
							/** @type {SyntaxTree} */ (tree).field(
								0,
								Field.property,
								this._nodeIdOf(expr)
							)
						)
					}`;
					return this._callHooksForName1(
						this.hooks.evaluateIdentifier,
						name,
						/** @type {MetaProperty | number} */ (expr)
					);
				}
			);
		tapEvaluateWithVariableInfo("MemberExpression", (expr) =>
			this.getMemberExpressionInfo(
				/** @type {MemberExpression} */ (expr),
				ALLOWED_MEMBER_TYPES_EXPRESSION
			)
		);

		// `ids`: in the tree walk it reads the callee by id
		this.hooks.evaluate
			.for("CallExpression")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(expression) => {
					const id = this._nodeIdOf(expression);
					const tree = /** @type {SyntaxTree} */ (this._tree);
					const callee = tree.field(0, Field.callee, id);
					const calleeType = tree.type(callee);
					if (calleeType === NodeType.MemberExpression) {
						const property = tree.field(0, Field.property, callee);
						const computed = tree.flag(Flag.computed, callee);
						if (
							tree.type(property) !==
							(computed ? NodeType.Literal : NodeType.Identifier)
						) {
							return;
						}
						const param = this.evaluateExpression(
							asNode(tree.field(0, Field.object, callee))
						);
						const hook = this.hooks.evaluateCallExpressionMember.get(
							computed ? `${tree.value(property)}` : tree.name(property)
						);
						if (hook !== undefined) {
							return hook.call(asNode(id), param);
						}
					} else if (calleeType === NodeType.Identifier) {
						return this._callHooksForName1(
							this.hooks.evaluateCallExpression,
							tree.name(callee),
							id
						);
					}
				}
			);
		this.hooks.evaluateCallExpressionMember
			.for("indexOf")
			// `ids`: string methods evaluate their arguments by id
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(expr, param) => {
					if (!param.isString()) return;
					const args = this._childrenOf(expr, Field.arguments, "arguments");
					if (args.length === 0) return;
					const [arg1, arg2] = args;
					if (this._isSpread(arg1)) return;
					const arg1Eval = this.evaluateExpression(arg1);
					if (!arg1Eval.isString()) return;
					const arg1Value = /** @type {string} */ (arg1Eval.string);
					/** @type {number} */
					let result;
					if (arg2) {
						if (this._isSpread(arg2)) return;
						const arg2Eval = this.evaluateExpression(arg2);
						if (!arg2Eval.isNumber()) return;
						result = /** @type {string} */ (param.string).indexOf(
							arg1Value,
							arg2Eval.number
						);
					} else {
						result = /** @type {string} */ (param.string).indexOf(arg1Value);
					}
					return new BasicEvaluatedExpression()
						.setNumber(result)
						.setSideEffects(param.couldHaveSideEffects())
						.setRange(this._rangeOf(expr));
				}
			);
		this.hooks.evaluateCallExpressionMember
			.for("replace")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(expr, param) => {
					if (!param.isString()) return;
					const args = this._childrenOf(expr, Field.arguments, "arguments");
					if (args.length !== 2) return;
					if (this._isSpread(args[0])) return;
					if (this._isSpread(args[1])) return;
					const arg1 = this.evaluateExpression(args[0]);
					const arg2 = this.evaluateExpression(args[1]);
					if (!arg1.isString() && !arg1.isRegExp()) return;
					const arg1Value = /** @type {string | RegExp} */ (
						arg1.regExp || arg1.string
					);
					if (!arg2.isString()) return;
					const arg2Value = /** @type {string} */ (arg2.string);
					if (
						typeof arg1Value !== "string" &&
						!isQuickRegExpRun(
							arg1Value,
							/** @type {string} */ (param.string).length
						)
					) {
						return;
					}
					return new BasicEvaluatedExpression()
						.setString(
							/** @type {string} */ (param.string).replace(arg1Value, arg2Value)
						)
						.setSideEffects(param.couldHaveSideEffects())
						.setRange(this._rangeOf(expr));
				}
			);
		for (const fn of ["substr", "substring", "slice"]) {
			this.hooks.evaluateCallExpressionMember
				.for(fn)
				.tap(
					/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
					(expr, param) => {
						if (!param.isString()) return;
						/** @type {BasicEvaluatedExpression} */
						let arg1;
						/** @type {string} */
						let result;
						const str = /** @type {string} */ (param.string);
						const args = this._childrenOf(expr, Field.arguments, "arguments");
						switch (args.length) {
							case 1:
								if (this._isSpread(args[0])) return;
								arg1 = this.evaluateExpression(args[0]);
								if (!arg1.isNumber()) return;
								result = str[
									/** @type {"substr" | "substring" | "slice"} */ (fn)
								](/** @type {number} */ (arg1.number));
								break;
							case 2: {
								if (this._isSpread(args[0])) return;
								if (this._isSpread(args[1])) return;
								arg1 = this.evaluateExpression(args[0]);
								const arg2 = this.evaluateExpression(args[1]);
								if (!arg1.isNumber()) return;
								if (!arg2.isNumber()) return;
								result = str[
									/** @type {"substr" | "substring" | "slice"} */ (fn)
								](
									/** @type {number} */ (arg1.number),
									/** @type {number} */ (arg2.number)
								);
								break;
							}
							default:
								return;
						}
						return new BasicEvaluatedExpression()
							.setString(result)
							.setSideEffects(param.couldHaveSideEffects())
							.setRange(this._rangeOf(expr));
					}
				);
		}

		/**
		 * `getSimplifiedTemplateResult` for a template literal of the tree, by id.
		 * @param {"cooked" | "raw"} kind kind of values to get
		 * @param {number} template the template literal
		 * @returns {{ quasis: BasicEvaluatedExpression[], parts: BasicEvaluatedExpression[] }} Simplified template
		 */
		const getSimplifiedTemplateResultNode = (kind, template) => {
			const tree = /** @type {SyntaxTree} */ (this._tree);
			/** @type {BasicEvaluatedExpression[]} */
			const quasis = [];
			/** @type {BasicEvaluatedExpression[]} */
			const parts = [];
			const count = tree.fieldCount(Field.quasis, template);
			for (let i = 0; i < count; i++) {
				const quasiId = tree.field(i, Field.quasis, template);
				const quasi =
					/** @type {TemplateElement["value"]} */
					(tree.value(quasiId))[kind];
				if (i > 0) {
					const prevExpr = parts[parts.length - 1];
					const expr = this._evaluateNode(
						tree.field(i - 1, Field.expressions, template)
					);
					const exprAsString = expr.asString();
					if (
						typeof exprAsString === "string" &&
						!expr.couldHaveSideEffects()
					) {
						// merges quasi + expr + quasi for a const string expr
						prevExpr.setString(prevExpr.string + exprAsString + quasi);
						prevExpr.setRange([
							/** @type {Range} */ (prevExpr.range)[0],
							tree.end(quasiId)
						]);
						// it matches no single expression any more
						prevExpr.setNode(tree, 0);
						continue;
					}
					parts.push(expr);
				}
				const part = new BasicEvaluatedExpression()
					.setString(/** @type {string} */ (quasi))
					.setRange(tree.range(quasiId))
					.setNode(tree, quasiId);
				quasis.push(part);
				parts.push(part);
			}
			return { quasis, parts };
		};

		// `ids`: every template literal evaluates, so it reads them by id
		this.hooks.evaluate
			.for("TemplateLiteral")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(_node) => {
					const { quasis, parts } = getSimplifiedTemplateResultNode(
						"cooked",
						this._nodeIdOf(_node)
					);
					if (parts.length === 1) {
						return parts[0].setRange(this._rangeOf(_node));
					}
					return new BasicEvaluatedExpression()
						.setTemplateString(quasis, parts, "cooked")
						.setRange(this._rangeOf(_node));
				}
			);
		this.hooks.evaluate
			.for("TaggedTemplateExpression")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(_node) => {
					const tree = /** @type {SyntaxTree} */ (this._tree);
					const tag = this.evaluateExpression(
						asNode(tree.field(0, Field.tag, this._nodeIdOf(_node)))
					);

					if (tag.isIdentifier() && tag.identifier === "String.raw") {
						const { quasis, parts } = getSimplifiedTemplateResultNode(
							"raw",
							tree.field(0, Field.quasi, this._nodeIdOf(_node))
						);
						return new BasicEvaluatedExpression()
							.setTemplateString(quasis, parts, "raw")
							.setRange(this._rangeOf(_node));
					}
				}
			);

		this.hooks.evaluateCallExpressionMember
			.for("concat")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(expr, param) => {
					if (!param.isString() && !param.isWrapped()) return;
					const args = this._childrenOf(expr, Field.arguments, "arguments");
					/** @type {undefined | BasicEvaluatedExpression} */
					let stringSuffix;
					// the trailing constant arguments, also those `stringSuffix` can not join
					let constantString = "";
					let constantSideEffects = false;
					let hasUnknownParams = false;
					let suffixClosed = false;
					/** @type {BasicEvaluatedExpression[]} */
					const innerExpressions = [];
					for (let i = args.length - 1; i >= 0; i--) {
						const arg = args[i];
						if (this._isSpread(arg)) return;
						const argExpr = this.evaluateExpression(arg);
						if (
							hasUnknownParams ||
							(!argExpr.isString() && !argExpr.isNumber())
						) {
							hasUnknownParams = true;
							innerExpressions.push(argExpr);
							continue;
						}

						const value = argExpr.isString()
							? /** @type {string} */ (argExpr.string)
							: String(argExpr.number);
						constantString = value + constantString;
						if (argExpr.couldHaveSideEffects()) constantSideEffects = true;
						if (suffixClosed) {
							innerExpressions.push(argExpr);
							continue;
						}

						const newRange = stringSuffix
							? this._joinAdjacentRanges(
									/** @type {Range} */ (argExpr.range),
									/** @type {Range} */ (stringSuffix.range)
								)
							: /** @type {Range} */ (argExpr.range);
						if (newRange === undefined) {
							suffixClosed = true;
							innerExpressions.push(argExpr);
							continue;
						}
						stringSuffix = new BasicEvaluatedExpression()
							.setString(
								value +
									(stringSuffix
										? /** @type {string} */ (stringSuffix.string)
										: "")
							)
							.setSideEffects(
								(stringSuffix && stringSuffix.couldHaveSideEffects()) ||
									argExpr.couldHaveSideEffects()
							)
							.setRange(newRange);
					}

					if (hasUnknownParams) {
						const prefix = param.isString() ? param : param.prefix;
						const inner =
							param.isWrapped() && param.wrappedInnerExpressions
								? [
										...param.wrappedInnerExpressions,
										...innerExpressions.reverse()
									]
								: innerExpressions.reverse();
						return new BasicEvaluatedExpression()
							.setWrapped(prefix, stringSuffix, inner)
							.setRange(this._rangeOf(expr));
					} else if (param.isWrapped()) {
						const postfix = stringSuffix || param.postfix;
						const inner = param.wrappedInnerExpressions
							? [
									...param.wrappedInnerExpressions,
									...innerExpressions.reverse()
								]
							: innerExpressions.reverse();
						return new BasicEvaluatedExpression()
							.setWrapped(param.prefix, postfix, inner)
							.setRange(this._rangeOf(expr));
					}
					return new BasicEvaluatedExpression()
						.setString(/** @type {string} */ (param.string) + constantString)
						.setSideEffects(constantSideEffects || param.couldHaveSideEffects())
						.setRange(this._rangeOf(expr));
				}
			);
		this.hooks.evaluateCallExpressionMember
			.for("split")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(expr, param) => {
					if (!param.isString()) return;
					const args = this._childrenOf(expr, Field.arguments, "arguments");
					if (args.length !== 1) return;
					if (this._isSpread(args[0])) return;
					/** @type {string[]} */
					let result;
					const arg = this.evaluateExpression(args[0]);
					if (arg.isString()) {
						result =
							/** @type {string} */
							(param.string).split(/** @type {string} */ (arg.string));
					} else if (arg.isRegExp()) {
						const regExp = /** @type {RegExp} */ (arg.regExp);
						const string = /** @type {string} */ (param.string);
						if (!isQuickRegExpRun(regExp, string.length)) return;
						result = string.split(regExp);
					} else {
						return;
					}
					return new BasicEvaluatedExpression()
						.setArray(result)
						.setSideEffects(param.couldHaveSideEffects())
						.setRange(this._rangeOf(expr));
				}
			);
		// `ids`: in the tree walk it reads the conditional by id
		this.hooks.evaluate
			.for("ConditionalExpression")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(_expr) => {
					const expr = /** @type {ConditionalExpression} */ (_expr);

					const condition = this.evaluateExpression(
						this._childOf(expr, Field.test, "test")
					);
					const conditionValue = condition.asBool();
					/** @type {BasicEvaluatedExpression} */
					let res;
					if (conditionValue === undefined) {
						const consequent = this.evaluateExpression(
							this._childOf(expr, Field.consequent, "consequent")
						);
						const alternate = this.evaluateExpression(
							this._childOf(expr, Field.alternate, "alternate")
						);
						res = new BasicEvaluatedExpression();
						if (consequent.isConditional()) {
							res.setOptions(
								/** @type {BasicEvaluatedExpression[]} */ (consequent.options)
							);
						} else {
							res.setOptions([consequent]);
						}
						if (alternate.isConditional()) {
							res.addOptions(
								/** @type {BasicEvaluatedExpression[]} */ (alternate.options)
							);
						} else {
							res.addOptions([alternate]);
						}
					} else {
						res = this.evaluateExpression(
							conditionValue
								? this._childOf(expr, Field.consequent, "consequent")
								: this._childOf(expr, Field.alternate, "alternate")
						);
						if (condition.couldHaveSideEffects()) res.setSideEffects();
					}
					res.setRange(this._rangeOf(expr));
					return res;
				}
			);
		// `ids`: in the tree walk it reads the elements by id
		this.hooks.evaluate
			.for("ArrayExpression")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(_expr) => {
					/** @type {BasicEvaluatedExpression[]} */
					const items = [];
					// every element is evaluated, as a hook may count on it, before a hole
					// or a spread leaves the array unknown
					let known = true;

					const tree = /** @type {SyntaxTree} */ (this._tree);
					const count = tree.fieldCount(Field.elements, this._nodeIdOf(_expr));
					for (let i = 0; i < count; i++) {
						const element = tree.field(
							i,
							Field.elements,
							this._nodeIdOf(_expr)
						);
						if (
							element === 0 ||
							tree.type(element) === NodeType.SpreadElement
						) {
							known = false;
						} else {
							items.push(this.evaluateExpression(asNode(element)));
						}
					}

					if (!known) return;
					return new BasicEvaluatedExpression()
						.setItems(items)
						.setRange(this._rangeOf(_expr));
				}
			);
		// `ids`: in the tree walk it reads the chain by id
		this.hooks.evaluate
			.for("ChainExpression")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(_expr) => {
					const tree = /** @type {SyntaxTree} */ (this._tree);
					/** @type {number[]} */
					const optionalExpressionsStack = [];
					const expression = this._childOf(
						/** @type {ChainExpression} */ (_expr),
						Field.expression,
						"expression"
					);
					let next = expression;

					for (;;) {
						const type = tree.type(next);
						if (type === NodeType.MemberExpression) {
							const object = tree.field(0, Field.object, next);
							// SuperNode can not be optional
							if (this._isOptional(next)) optionalExpressionsStack.push(object);
							next = object;
						} else if (type === NodeType.CallExpression) {
							const callee = tree.field(0, Field.callee, next);
							if (this._isOptional(next)) optionalExpressionsStack.push(callee);
							next = callee;
						} else {
							break;
						}
					}

					while (optionalExpressionsStack.length > 0) {
						const evaluated = this.evaluateExpression(
							/** @type {number} */ (optionalExpressionsStack.pop())
						);

						if (evaluated.asNullish()) {
							return new BasicEvaluatedExpression()
								.setUndefined()
								.setSideEffects(evaluated.couldHaveSideEffects())
								.setRange(this._rangeOf(_expr));
						}
					}
					return this.evaluateExpression(expression);
				}
			);
		// `ids`: in the tree walk it reads the expressions by id
		this.hooks.evaluate
			.for("SequenceExpression")
			.tap(
				/** @type {{ name: string }} */ ({ name: CLASS_NAME, ids: true }),
				(expr) => {
					const range = this._rangeOf(expr);
					if (!range) return;
					const expressions = this._childrenOf(
						/** @type {SequenceExpression} */ (expr),
						Field.expressions,
						"expressions"
					);
					let commentsStartPos = range[0];
					for (let i = 0; i < expressions.length - 1; i++) {
						const item = expressions[i];
						const itemRange = this._rangeOf(item);
						if (!itemRange) return;
						if (!this.isPure(item, commentsStartPos)) {
							return;
						}
						commentsStartPos = itemRange[1];
					}
					const last = expressions[expressions.length - 1];
					const evaluated = this.evaluateExpression(last);
					if (!evaluated.isCompileTimeValue()) return;
					return evaluated.setRange(range);
				}
			);
	}

	/**
	 * Destructuring assignment properties for.
	 * @param {Expression | number} node node, or its id in the tree walk
	 * @returns {DestructuringAssignmentProperties | undefined} destructured identifiers
	 */
	destructuringAssignmentPropertiesFor(node) {
		const nodes = this._destructuringNodes;
		if (nodes === undefined || nodes.size === 0) return;
		return nodes.get(
			typeof node === "number"
				? node
				: /** @type {SyntaxTree} */ (this._tree).nodeOf(node)
		);
	}

	/**
	 * Gets rename identifier.
	 * @overload
	 * @param {number} expr expression, as its node id in the tree walk
	 * @returns {string | VariableInfo | undefined} identifier
	 */
	/**
	 * Gets rename identifier.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Expression | SpreadElement} expr expression
	 * @returns {string | VariableInfo | undefined} identifier
	 */
	/**
	 * Gets rename identifier.
	 * @param {Expression | SpreadElement | number} expr expression, or its node id in the tree walk
	 * @returns {string | VariableInfo | undefined} identifier
	 */
	getRenameIdentifier(expr) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(expr);
		if (tree.type(id) === NodeType.Identifier && this._evalIdentOwnTaps) {
			const name = tree.name(id);
			// the evaluation could only fall through - never an identifier result
			if (name !== "undefined" && this._isDefinedPlainVariable(name)) return;
		}
		const result = this._evaluateTapsNode(id);
		if (result !== undefined && result.isIdentifier()) {
			return result.identifier;
		}
	}

	/**
	 * Reports each top-level `await` in an expression the walk keeps in the
	 * output without walking, such as the unused branch of a renamed value.
	 * @param {number} id the expression
	 * @returns {void}
	 */
	_reportSkippedTopLevelAwaitsNode(id) {
		if (this.scope.topLevelScope !== true) return;
		const tree = /** @type {SyntaxTree} */ (this._tree);
		/** @type {number[]} */
		const queue = [id];
		while (queue.length > 0) {
			const node = /** @type {number} */ (queue.pop());
			switch (tree.type(node)) {
				case NodeType.FunctionDeclaration:
				case NodeType.FunctionExpression:
				case NodeType.ArrowFunctionExpression:
					break;
				case NodeType.AwaitExpression:
					this._callNode(this.hooks.topLevelAwait, node);
				// falls through
				default:
					tree.pushChildren(node, queue);
			}
		}
	}

	/**
	 * Processes the provided classy.
	 * @overload
	 * @param {number} classy a class node, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Processes the provided classy.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ClassExpression | ClassDeclaration | MaybeNamedClassDeclaration} classy a class node
	 * @returns {void}
	 */
	/**
	 * Processes the provided classy.
	 * @param {ClassExpression | ClassDeclaration | MaybeNamedClassDeclaration | number} node a class node, or its node id in the tree walk
	 * @returns {void}
	 */
	walkClass(node) {
		const id = this._nodeIdOf(node);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		/** @type {ClassDeclaration | ClassExpression} */
		const classy = asNode(id);
		const superClass = tree.field(0, Field.superClass, id);
		if (
			superClass !== 0 &&
			!this.hooks.classExtendsExpression.call(asNode(superClass), classy)
		) {
			this.walkExpression(superClass);
		}
		const body = tree.field(0, Field.body, id);
		if (body === 0 || tree.type(body) !== NodeType.ClassBody) return;
		const name = tree.field(0, Field.id, id);
		this.inClassScope(true, [], () => {
			// Add class name in scope for recursive calls
			if (name !== 0) this._enterNameNode(name);
			const count = tree.fieldCount(Field.body, body);
			for (let i = 0; i < count; i++) {
				const element = tree.field(i, Field.body, body);
				if (this.hooks.classBodyElement.call(asNode(element), classy)) {
					continue;
				}
				if (tree.type(element) === NodeType.StaticBlock) {
					const wasTopLevel = this.scope.topLevelScope;
					this.scope.topLevelScope = false;
					const oldScope = this._enterBlockScope();
					// class code is strict, so a block's functions stay in the block
					this.scope.isStrict = true;
					const prev = this._prevStatement;
					// a static block is a `var` scope of its own, like a function body
					this._preWalkScope(element);
					this._blockPreWalkScopeNode(element, Field.body);
					this._prevStatement = prev;
					this._walkStatementsNode(element, Field.body);
					this._prevStatement = prev;
					this._exitBlockScope(oldScope, true);
					this.scope.topLevelScope = wasTopLevel;
					continue;
				}
				const key = tree.field(0, Field.key, element);
				if (key !== 0 && tree.flag(Flag.computed, element)) {
					this.walkExpression(key);
				}
				const value = tree.field(0, Field.value, element);
				if (
					value !== 0 &&
					!this.hooks.classBodyValue.call(
						asNode(value),
						asNode(element),
						classy
					)
				) {
					const wasTopLevel = this.scope.topLevelScope;
					this.scope.topLevelScope = false;
					this.walkExpression(value);
					this.scope.topLevelScope = wasTopLevel;
				}
			}
		});
	}

	/**
	 * Module pre walk of the program's module declarations, by id.
	 * @param {number} program the program
	 * @returns {void}
	 */
	_modulePreWalkDeclarationsNode(program) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const statementPath =
			/** @type {(StatementPathItem | number)[]} */
			(this._statementPath);
		const count = tree.fieldCount(Field.body, program);
		for (let index = 0; index < count; index++) {
			const statement = tree.field(index, Field.body, program);
			const type = tree.type(statement);
			if (
				type !== NodeType.ImportDeclaration &&
				type !== NodeType.ExportAllDeclaration &&
				type !== NodeType.ExportNamedDeclaration
			) {
				continue;
			}
			// what precedes it decides whether removing it joins two statements
			this._prevStatement =
				index === 0 ? undefined : tree.field(index - 1, Field.body, program);
			statementPath.push(statement);
			if (type === NodeType.ImportDeclaration) {
				this.modulePreWalkImportDeclaration(statement);
			} else {
				this._modulePreWalkExportImportNode(statement);
			}
			this._prevStatement = statementPath.pop();
		}
	}

	/**
	 * Declare what the scope the node opens hoists, before anything reads a
	 * name in it.
	 * @param {Program | BlockStatement | StaticBlock | number} node the node owning the scope, an id in the tree walk
	 */
	_preWalkScope(node) {
		this._scopeOwner = this._nodeIdOf(node);
		const tree = this._tree;
		// BACKWARD-COMPAT START
		if (this._needsFullPreWalk || this.hooks.preStatement.taps.length !== 0) {
			const owner = this._nodeIdOf(node);
			const type = /** @type {SyntaxTree} */ (tree).type(owner);
			if (type === NodeType.Program || type === NodeType.StaticBlock) {
				this._preWalkStatementsNode(owner, Field.body);
			} else {
				this.preWalkStatement(owner);
			}
			return;
		}
		// BACKWARD-COMPAT END
		this._preWalkHoistedStatementsNode(this._nodeIdOf(node), Field.body);
	}

	/**
	 * Declares what a list of statements of the tree hoists to its scope, in
	 * source order, as the descent finds each declaration.
	 * @param {number} owner the node holding the list
	 * @param {number} field the `Field` holding the statements
	 * @returns {void}
	 */
	_preWalkHoistedStatementsNode(owner, field) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const count = tree.fieldCount(field, owner);
		for (let index = 0; index < count; index++) {
			this._preWalkHoistedStatementNode(tree.field(index, field, owner));
		}
	}

	/**
	 * Declares what one statement of the tree hoists, descending as far as a
	 * `var` reaches: through blocks and loop bodies, never into a function.
	 * @param {number} id the statement, or `0` for none
	 * @returns {void}
	 */
	_preWalkHoistedStatementNode(id) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		switch (tree.type(id)) {
			case NodeType.VariableDeclaration:
				if (tree.textOf(Part.kind, id) === "var") this._preWalkHoisted(id);
				break;
			case NodeType.FunctionDeclaration:
			case NodeType.ClassDeclaration:
				this._preWalkHoisted(id);
				break;
			case NodeType.BlockStatement:
				this._preWalkHoistedStatementsNode(id, Field.body);
				break;
			case NodeType.IfStatement:
				this._preWalkHoistedStatementNode(tree.field(0, Field.consequent, id));
				this._preWalkHoistedStatementNode(tree.field(0, Field.alternate, id));
				break;
			case NodeType.ForStatement: {
				const init = tree.field(0, Field.init, id);
				if (tree.type(init) === NodeType.VariableDeclaration) {
					this._preWalkHoistedStatementNode(init);
				}
				this._preWalkHoistedStatementNode(tree.field(0, Field.body, id));
				break;
			}
			case NodeType.ForInStatement:
			case NodeType.ForOfStatement: {
				const left = tree.field(0, Field.left, id);
				if (tree.type(left) === NodeType.VariableDeclaration) {
					this._preWalkHoistedStatementNode(left);
				}
				this._preWalkHoistedStatementNode(tree.field(0, Field.body, id));
				break;
			}
			case NodeType.WhileStatement:
			case NodeType.DoWhileStatement:
			case NodeType.LabeledStatement:
			case NodeType.WithStatement:
				this._preWalkHoistedStatementNode(tree.field(0, Field.body, id));
				break;
			case NodeType.TryStatement: {
				this._preWalkHoistedStatementNode(tree.field(0, Field.block, id));
				const handler = tree.field(0, Field.handler, id);
				if (handler !== 0) {
					this._preWalkHoistedStatementNode(tree.field(0, Field.body, handler));
				}
				this._preWalkHoistedStatementNode(tree.field(0, Field.finalizer, id));
				break;
			}
			case NodeType.SwitchStatement: {
				const count = tree.fieldCount(Field.cases, id);
				for (let index = 0; index < count; index++) {
					this._preWalkHoistedStatementsNode(
						tree.field(index, Field.cases, id),
						Field.consequent
					);
				}
				break;
			}
		}
	}

	/**
	 * Pre-walks one declaration the scope hoists. `prevStatement` is not
	 * available here.
	 * @param {number} id the declaration
	 * @returns {void}
	 */
	_preWalkHoisted(id) {
		// WHY: the statements between two declarations are not read here, so
		// the one before this declaration is unknown rather than the previous
		// declaration. A tap needing it taps `preStatement`, which walks.
		this._prevStatement = undefined;
		this._preWalkHoistedNode(id);
	}

	/**
	 * `preWalkStatement` for a declaration of the tree the scope hoists, by
	 * id: a `var` declares from the tree, the rest are walked as their object.
	 * @param {number} id the declaration
	 * @returns {void}
	 */
	_preWalkHoistedNode(id) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const type = tree.type(id);
		if (
			this.hooks.preStatement.taps.length !== 0 ||
			(type === NodeType.FunctionDeclaration
				? this._strictInModuleOutput
				: type !== NodeType.ClassDeclaration &&
					type !== NodeType.VariableDeclaration)
		) {
			this.preWalkStatement(id);
			return;
		}
		const statementPath =
			/** @type {(StatementPathItem | number)[]} */
			(this._statementPath);
		statementPath.push(id);
		// a function its block binds is left to the block pass
		let bail =
			type === NodeType.FunctionDeclaration && this._isBlockScopedFunction(id);
		if (!bail) {
			const typed = this.hooks.preStatementByType.get(NODE_TYPE_NAMES[type]);
			if (typed !== undefined) bail = Boolean(typed.call(asNode(id)));
		}
		// only the typed hook sees a class here, as in preWalkStatement
		if (!bail) {
			if (type === NodeType.FunctionDeclaration) {
				const name = tree.field(0, Field.id, id);
				if (name !== 0) this.defineVariable(tree.name(name));
			} else if (type === NodeType.VariableDeclaration) {
				this._preWalkVariableDeclarationNode(id, this.hooks.varDeclarationVar);
			}
		}
		this._prevStatement = statementPath.pop();
	}

	/**
	 * The id of a node a plugin hands a parser method: a node of the tree
	 * maps to its own, one the plugin built is written into the tree first.
	 * @param {Node | MaybeNamedFunctionDeclaration | MaybeNamedClassDeclaration | number} node the node, or its id
	 * @returns {number} its id in the tree
	 */
	_nodeIdOf(node) {
		if (typeof node === "number") return node;
		const object = /** @type {Node} */ (node);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = tree.nodeOf(object);
		if (id !== 0) return id;
		// a node a plugin built is written once per parse, however often handed
		let appended = this._appendedNodes;
		if (appended === undefined) {
			appended = new WeakMap();
			this._appendedNodes = appended;
		}
		let written = appended.get(object);
		if (written === undefined) {
			written = tree.appendEstree(
				object,
				typeof this._source === "string" ? this._source : ""
			);
			appended.set(object, written);
		}
		return written;
	}

	/**
	 * Calls a path tap's function with a hook's node arguments as ids: in a
	 * parse, of its tree; outside one, of a tree written for them alone.
	 * @template R
	 * @param {number} nodes which of the three arguments are nodes, as bits
	 * @param {Node | number | null} a the first argument
	 * @param {Node | number | null} b the second argument
	 * @param {Node | number | null} c the third argument
	 * @param {(tree: JavascriptNodeReader, a: number, b: number, c: number) => R} fn called with the ids, `0` for none
	 * @returns {R} what `fn` returns
	 */
	_withNodeIds(nodes, a, b, c, fn) {
		/**
		 * @param {Node | number | null} node an argument
		 * @param {number} bit its bit in `nodes`
		 * @returns {number} its id
		 */
		const idOf = (node, bit) =>
			(nodes & bit) === 0 || node === null || node === undefined
				? 0
				: this._nodeIdOf(node);
		if (this._tree !== undefined) {
			return fn(this._tree, idOf(a, 1), idOf(b, 2), idOf(c, 4));
		}
		const first = [a, b, c].find(
			(node, index) =>
				(nodes & (1 << index)) !== 0 &&
				node !== null &&
				typeof node === "object"
		);
		const { tree } = syntaxTreeOfEstree(/** @type {Node} */ (first), "");
		tree.lazyEstree(0);
		// the hooks called with these ids hand a tap without `path` its objects
		if (!this._idHooks) this._takeIdHooks();
		this._tree = tree;
		try {
			return fn(tree, idOf(a, 1), idOf(b, 2), idOf(c, 4));
		} finally {
			this._tree = undefined;
			this._appendedNodes = undefined;
			tree.release();
		}
	}

	/**
	 * `preWalkStatements` for a list of the tree, by id.
	 * @param {number} owner the node holding the list
	 * @param {number} field the `Field` holding the statements
	 * @returns {void}
	 */
	_preWalkStatementsNode(owner, field) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const count = tree.fieldCount(field, owner);
		for (let i = 0; i < count; i++) {
			this.preWalkStatement(tree.field(i, field, owner));
		}
	}

	/**
	 * What `preWalkStatement` does for a statement once no hook bailed: it
	 * declares a `var` or a function and walks into the statements it holds.
	 * @param {number} id the statement
	 * @returns {void}
	 */
	_preWalkChildrenNode(id) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		switch (tree.type(id)) {
			case NodeType.VariableDeclaration:
				this.preWalkVariableDeclaration(id);
				break;
			case NodeType.FunctionDeclaration:
				this.preWalkFunctionDeclaration(id);
				break;
			case NodeType.IfStatement: {
				this.preWalkStatement(tree.field(0, Field.consequent, id));
				const alternate = tree.field(0, Field.alternate, id);
				if (alternate !== 0) this.preWalkStatement(alternate);
				break;
			}
			case NodeType.BlockStatement:
				this._preWalkStatementsNode(id, Field.body);
				break;
			case NodeType.ForStatement: {
				const init = tree.field(0, Field.init, id);
				if (init !== 0 && tree.type(init) === NodeType.VariableDeclaration) {
					this.preWalkStatement(init);
				}
				this.preWalkStatement(tree.field(0, Field.body, id));
				break;
			}
			case NodeType.ForInStatement:
			case NodeType.ForOfStatement: {
				const left = tree.field(0, Field.left, id);
				if (tree.type(left) === NodeType.VariableDeclaration) {
					this.preWalkStatement(left);
				}
				this.preWalkStatement(tree.field(0, Field.body, id));
				break;
			}
			case NodeType.TryStatement: {
				this.preWalkStatement(tree.field(0, Field.block, id));
				const handler = tree.field(0, Field.handler, id);
				if (handler !== 0) {
					this.preWalkStatement(tree.field(0, Field.body, handler));
				}
				const finalizer = tree.field(0, Field.finalizer, id);
				if (finalizer !== 0) this.preWalkStatement(finalizer);
				break;
			}
			case NodeType.SwitchStatement: {
				const count = tree.fieldCount(Field.cases, id);
				for (let i = 0; i < count; i++) {
					this._preWalkStatementsNode(
						tree.field(i, Field.cases, id),
						Field.consequent
					);
				}
				break;
			}
			case NodeType.WhileStatement:
			case NodeType.DoWhileStatement:
			case NodeType.LabeledStatement:
			case NodeType.WithStatement:
				this.preWalkStatement(tree.field(0, Field.body, id));
				break;
		}
	}

	/**
	 * Whether a function declaration stays in its block rather than hoisting to
	 * the scope last pre-walked, which only sloppy-mode Annex B lets it do.
	 * @param {FunctionDeclaration | MaybeNamedFunctionDeclaration | number} statement function declaration, an id in the tree walk
	 * @returns {boolean} whether its block, not the scope, binds it
	 */
	_isBlockScopedFunction(statement) {
		const owner = this._scopeOwner;
		if (owner === undefined) return false;
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const node = this._nodeIdOf(statement);
		// WHY: strictness is read here, not in the parser: `javascript/auto`
		// reads a script as a strict module first.
		if (!(
			this.scope.isStrict || tree.flag(Flag.generator | Flag.async, node)
		)) {
			return false;
		}
		return !holdsStatementNode(tree, owner, node);
	}

	// BACKWARD-COMPAT START
	/**
	 * Walk every statement of a scope to declare what hoists to it. Only a tap
	 * on the deprecated `preStatement` hook asks for this.
	 * @param {(Statement | ModuleDeclaration)[]} statements statements
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkStatements(statements) {
		for (let index = 0, len = statements.length; index < len; index++) {
			this.preWalkStatement(this._nodeIdOf(statements[index]));
		}
	}

	/**
	 * Pre walk block statement.
	 * @param {BlockStatement} statement block statement
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkBlockStatement(statement) {
		this._preWalkChildrenNode(this._nodeIdOf(statement));
	}

	/**
	 * Pre walk if statement.
	 * @param {IfStatement} statement if statement
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkIfStatement(statement) {
		this._preWalkChildrenNode(this._nodeIdOf(statement));
	}

	/**
	 * Pre walk labeled statement.
	 * @param {LabeledStatement} statement labeled statement
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkLabeledStatement(statement) {
		this._preWalkChildrenNode(this._nodeIdOf(statement));
	}

	/**
	 * Pre walk with statement.
	 * @param {WithStatement} statement with statement
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkWithStatement(statement) {
		this._preWalkChildrenNode(this._nodeIdOf(statement));
	}

	/**
	 * Pre walk switch statement.
	 * @param {SwitchStatement} statement switch statement
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkSwitchStatement(statement) {
		this._preWalkChildrenNode(this._nodeIdOf(statement));
	}

	/**
	 * Pre walk switch cases.
	 * @param {SwitchCase[]} switchCases switch cases
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkSwitchCases(switchCases) {
		for (let index = 0, len = switchCases.length; index < len; index++) {
			this._preWalkStatementsNode(
				this._nodeIdOf(switchCases[index]),
				Field.consequent
			);
		}
	}

	/**
	 * Pre walk try statement.
	 * @param {TryStatement} statement try statement
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkTryStatement(statement) {
		this._preWalkChildrenNode(this._nodeIdOf(statement));
	}

	/**
	 * Pre walk catch clause.
	 * @param {CatchClause} catchClause catch clause
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkCatchClause(catchClause) {
		this.preWalkStatement(
			/** @type {SyntaxTree} */ (this._tree).field(
				0,
				Field.body,
				this._nodeIdOf(catchClause)
			)
		);
	}

	/**
	 * Pre walk while statement.
	 * @param {WhileStatement} statement while statement
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkWhileStatement(statement) {
		this._preWalkChildrenNode(this._nodeIdOf(statement));
	}

	/**
	 * Pre walk do while statement.
	 * @param {DoWhileStatement} statement do while statement
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkDoWhileStatement(statement) {
		this._preWalkChildrenNode(this._nodeIdOf(statement));
	}

	/**
	 * Pre walk for statement.
	 * @param {ForStatement} statement for statement
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkForStatement(statement) {
		this._preWalkChildrenNode(this._nodeIdOf(statement));
	}

	/**
	 * Pre walk for in statement.
	 * @param {ForInStatement} statement for in statement
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkForInStatement(statement) {
		this._preWalkChildrenNode(this._nodeIdOf(statement));
	}

	/**
	 * Pre walk for of statement. `for await` is reported by the walk, not here.
	 * @param {ForOfStatement} statement for of statement
	 * @deprecated TODO in the next major release: remove, with the `preStatement` hook
	 */
	preWalkForOfStatement(statement) {
		this._preWalkChildrenNode(this._nodeIdOf(statement));
	}

	/**
	 * Scan every top-level statement for the program's module declarations.
	 * The parser records them now, so nothing inside webpack scans for them.
	 * @deprecated TODO in the next major release: remove
	 * @param {(Statement | ModuleDeclaration)[]} statements statements
	 */
	modulePreWalkStatements(statements) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const statementPath =
			/** @type {(StatementPathItem | number)[]} */
			(this._statementPath);
		for (let index = 0, len = statements.length; index < len; index++) {
			const statement = this._nodeIdOf(statements[index]);
			const type = tree.type(statement);
			if (
				type !== NodeType.ImportDeclaration &&
				type !== NodeType.ExportAllDeclaration &&
				type !== NodeType.ExportNamedDeclaration
			) {
				continue;
			}
			// what precedes it decides whether removing it joins two statements
			this._prevStatement =
				index === 0 ? undefined : this._nodeIdOf(statements[index - 1]);
			statementPath.push(statement);
			if (type === NodeType.ImportDeclaration) {
				this.modulePreWalkImportDeclaration(statement);
			} else {
				this._modulePreWalkExportImportNode(statement);
			}
			this._prevStatement = statementPath.pop();
		}
	}
	// BACKWARD-COMPAT END

	// BACKWARD-COMPAT START
	/**
	 * Walk every statement of a list to declare what it binds. Only a tap on the
	 * deprecated `blockPreStatement` hook asks for this.
	 * @param {(Statement | ModuleDeclaration)[]} statements statements
	 * @deprecated TODO in the next major release: remove, with the `blockPreStatement` hook
	 */
	blockPreWalkStatements(statements) {
		for (let index = 0, len = statements.length; index < len; index++) {
			this.blockPreWalkStatement(this._nodeIdOf(statements[index]));
		}
	}
	// BACKWARD-COMPAT END

	/**
	 * `_blockPreWalkScope` for a list of statements of the tree, by id: only a
	 * statement that declares gets an object, and `prevStatement` an id.
	 * @param {number} owner the node holding the list
	 * @param {number} field the `Field` holding the statements
	 * @returns {void}
	 */
	_blockPreWalkScopeNode(owner, field) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		// BACKWARD-COMPAT START
		const all =
			this._needsFullBlockPreWalk ||
			this.hooks.blockPreStatement.taps.length !== 0;
		// BACKWARD-COMPAT END
		const count = tree.fieldCount(field, owner);
		for (let index = 0; index < count; index++) {
			const statement = tree.field(index, field, owner);
			if (!all && !declaresIntoBlock(tree, statement)) continue;
			// a full walk keeps what blockPreWalkStatement left, maybe an edited object
			if (!all && index !== 0) {
				this._prevStatement = tree.field(index - 1, field, owner);
			}
			this.blockPreWalkStatement(statement);
		}
	}

	/**
	 * Walking iterates the statements and expressions and processes them
	 * @overload
	 * @param {number[]} statements statements, as node ids in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walking iterates the statements and expressions and processes them
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {(Statement | ModuleDeclaration)[]} statements statements
	 * @returns {void}
	 */
	/**
	 * Walking iterates the statements and expressions and processes them
	 * @param {(Statement | ModuleDeclaration | number)[]} statements statements, each also as its node id in the tree walk
	 * @returns {void}
	 */
	walkStatements(statements) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		let onlyFunctionDeclaration = false;
		for (let index = 0, len = statements.length; index < len; index++) {
			const id = this._nodeIdOf(statements[index]);
			if (
				onlyFunctionDeclaration &&
				tree.type(id) !== NodeType.FunctionDeclaration &&
				this._callNode(this.hooks.unusedStatement, id)
			) {
				continue;
			}
			this.walkStatement(id);
			if (this.scope.terminated) {
				onlyFunctionDeclaration = true;
			}
		}
	}

	/**
	 * Walking iterates the statements and expressions and processes them
	 * @overload
	 * @param {number} statement statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walking iterates the statements and expressions and processes them
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Statement | ModuleDeclaration | MaybeNamedClassDeclaration | MaybeNamedFunctionDeclaration} statement statement
	 * @returns {void}
	 */
	/**
	 * Walking iterates the statements and expressions and processes them
	 * @param {Statement | ModuleDeclaration | MaybeNamedClassDeclaration | MaybeNamedFunctionDeclaration | number} statement statement, or its node id in the tree walk
	 * @returns {void}
	 */
	preWalkStatement(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const statementPath =
			/** @type {(StatementPathItem | number)[]} */
			(this._statementPath);
		statementPath.push(id);
		const { preStatement, preStatementByType } = this.hooks;
		let bail =
			preStatement.taps.length !== 0
				? preStatement.call(asNode(id))
				: undefined;
		if (!bail) {
			const type = tree.type(id);
			// a block-scoped function is the block pass's, as in `preWalkStatement`
			if (
				type === NodeType.FunctionDeclaration &&
				this._isBlockScopedFunction(id)
			) {
				bail = true;
			} else {
				const typed = preStatementByType.get(NODE_TYPE_NAMES[type]);
				if (typed !== undefined) bail = typed.call(asNode(id));
			}
		}
		if (!bail) this._preWalkChildrenNode(id);
		this._prevStatement = statementPath.pop();
	}

	/**
	 * Block pre walk statement.
	 * @overload
	 * @param {number} statement statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Block pre walk statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Statement | ModuleDeclaration | MaybeNamedClassDeclaration | MaybeNamedFunctionDeclaration} statement statement
	 * @returns {void}
	 */
	/**
	 * Block pre walk statement.
	 * @param {Statement | ModuleDeclaration | MaybeNamedClassDeclaration | MaybeNamedFunctionDeclaration | number} statement statement, or its node id in the tree walk
	 * @returns {void}
	 */
	blockPreWalkStatement(statement) {
		const id = this._nodeIdOf(statement);
		const statementPath =
			/** @type {(StatementPathItem | number)[]} */
			(this._statementPath);
		statementPath.push(id);
		const { blockPreStatement, blockPreStatementByType } = this.hooks;
		let bail =
			blockPreStatement.taps.length !== 0
				? blockPreStatement.call(asNode(id))
				: undefined;
		if (!bail) {
			const typed = blockPreStatementByType.get(
				NODE_TYPE_NAMES[/** @type {SyntaxTree} */ (this._tree).type(id)]
			);
			if (typed !== undefined) bail = typed.call(asNode(id));
		}
		if (!bail) this._blockPreWalkChildrenNode(id);
		this._prevStatement = statementPath.pop();
	}

	/**
	 * What `blockPreWalkStatement` does for a statement once no hook bailed:
	 * it declares what the statement binds in its block.
	 * @param {number} id the statement
	 * @returns {void}
	 */
	_blockPreWalkChildrenNode(id) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		switch (tree.type(id)) {
			case NodeType.VariableDeclaration:
				this.blockPreWalkVariableDeclaration(id);
				break;
			case NodeType.ExpressionStatement:
				this.blockPreWalkExpressionStatement(id);
				break;
			case NodeType.ClassDeclaration:
				this.blockPreWalkClassDeclaration(id);
				break;
			case NodeType.FunctionDeclaration:
				this.blockPreWalkFunctionDeclaration(id);
				break;
			case NodeType.ExportNamedDeclaration:
				this.blockPreWalkExportNamedDeclaration(id);
				break;
			case NodeType.ExportDefaultDeclaration:
				this.blockPreWalkExportDefaultDeclaration(id);
				break;
		}
	}

	/**
	 * Walks the body of a loop: a block's statements in the loop's scope, as
	 * the object walk does, or any other statement nested.
	 * @param {number} body the body
	 * @returns {void}
	 */
	_walkLoopBodyNode(body) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		if (tree.type(body) === NodeType.BlockStatement) {
			// no need to add additional scope
			const prev = this._prevStatement;
			this._blockPreWalkScopeNode(body, Field.body);
			this._prevStatement = prev;
			this._walkStatementsNode(body, Field.body);
		} else {
			this.walkNestedStatement(body);
		}
	}

	/**
	 * `walkForInStatement` and `walkForOfStatement` for a loop of the tree, by
	 * id: a target other than a declaration is walked as its object.
	 * @param {number} id the loop
	 * @returns {void}
	 */
	_walkForInOfNode(id) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		if (
			tree.type(id) === NodeType.ForOfStatement &&
			tree.flag(Flag.await, id) &&
			this.scope.topLevelScope === true
		) {
			this.hooks.topLevelAwait.call(asNode(id));
		}
		const oldScope = this._enterBlockScope();
		this.scope.inBranch = true;
		const left = tree.field(0, Field.left, id);
		if (tree.type(left) === NodeType.VariableDeclaration) {
			this.blockPreWalkVariableDeclaration(left);
			this.walkVariableDeclaration(left);
		} else {
			// true when a tap rendered the write itself
			let written = false;
			switch (tree.type(left)) {
				case NodeType.Identifier:
					written = Boolean(
						this._callHooksForName1(
							this.hooks.write,
							tree.name(left),
							asNode(id)
						)
					);
					break;
				case NodeType.ObjectPattern:
				case NodeType.ArrayPattern:
				case NodeType.AssignmentPattern:
					this._enterPatternNode(left, (name) => {
						this._callHooksForName1(this.hooks.write, name, asNode(id));
					});
					this._walkPatternWriteMembersNode(left, id);
					break;
				case NodeType.MemberExpression:
					written = this._callWriteMemberChain(asNode(left), asNode(id));
					break;
			}
			if (!written) this.walkPattern(left);
		}
		this.walkExpression(tree.field(0, Field.right, id));
		this._walkLoopBodyNode(tree.field(0, Field.body, id));
		this._exitBlockScope(oldScope, false);
	}

	/**
	 * The name an export specifier's local or exported side spells.
	 * @param {number} name an identifier or a string literal
	 * @returns {string} the name
	 */
	_moduleExportNameNode(name) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		return tree.type(name) === NodeType.Identifier
			? tree.name(name)
			: /** @type {string} */ (tree.value(name));
	}

	/**
	 * Pre-walks the declaration an export holds as the scope and block passes
	 * do, so it declares before anything reads it.
	 * @param {number} declaration the declaration
	 * @returns {void}
	 */
	_preWalkExportedDeclarationNode(declaration) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const prev = this._prevStatement;
		if (
			tree.type(declaration) === NodeType.VariableDeclaration &&
			tree.textOf(Part.kind, declaration) !== "var"
		) {
			// as `preWalkStatement` does: only a typed tap sees one that is not a `var`
			const { preStatement, preStatementByType } = this.hooks;
			if (preStatement.taps.length !== 0) {
				this.preWalkStatement(declaration);
			} else {
				const statementPath =
					/** @type {(StatementPathItem | number)[]} */
					(this._statementPath);
				statementPath.push(declaration);
				const typed = preStatementByType.get("VariableDeclaration");
				if (typed !== undefined) {
					typed.call(asNode(declaration));
				}
				statementPath.pop();
			}
		} else {
			this._preWalkHoistedNode(declaration);
		}
		this._prevStatement = prev;
		this.blockPreWalkStatement(declaration);
	}

	/**
	 * `enterDeclaration` for a declaration of the tree, by id.
	 * @param {number} declaration the declaration
	 * @param {(name: string) => void} onName called with each name it declares, as `enterPattern` calls back
	 * @returns {void}
	 */
	_enterDeclarationNode(declaration, onName) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		switch (tree.type(declaration)) {
			case NodeType.VariableDeclaration: {
				const count = tree.fieldCount(Field.declarations, declaration);
				for (let i = 0; i < count; i++) {
					const declarator = tree.field(i, Field.declarations, declaration);
					this._enterPatternNode(tree.field(0, Field.id, declarator), onName);
				}
				break;
			}
			case NodeType.FunctionDeclaration:
			case NodeType.ClassDeclaration:
				this._enterPatternNode(tree.field(0, Field.id, declaration), onName);
				break;
		}
	}

	/**
	 * Processes the provided statement.
	 * @param {Statement | ModuleDeclaration | MaybeNamedFunctionDeclaration | MaybeNamedClassDeclaration | number} node statement, or its node id in the tree walk
	 */
	walkStatement(node) {
		const id = this._nodeIdOf(node);
		/** @type {(StatementPathItem | number)[]} */
		(this._statementPath).push(id);
		const { statement: statementHook } = this.hooks;
		if (
			statementHook.taps.length === 0 ||
			statementHook.call(asNode(id)) === undefined
		) {
			this._walkStatementOfTypeNode(id);
		}
		this._prevStatement =
			/** @type {(StatementPathItem | number)[]} */
			(this._statementPath).pop();
	}

	/**
	 * `walkStatements` over a list field of a node of the tree, by id.
	 * @param {number} owner the node holding the list
	 * @param {number} field the `Field` holding the statements
	 * @returns {void}
	 */
	_walkStatementsNode(owner, field) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const count = tree.fieldCount(field, owner);
		let onlyFunctionDeclaration = false;
		for (let index = 0; index < count; index++) {
			const id = tree.field(index, field, owner);
			if (
				onlyFunctionDeclaration &&
				tree.type(id) !== NodeType.FunctionDeclaration &&
				this._callNode(this.hooks.unusedStatement, id)
			) {
				continue;
			}
			this.walkStatement(id);
			if (this.scope.terminated) {
				onlyFunctionDeclaration = true;
			}
		}
	}

	/**
	 * What `walkStatement` does for a statement once no `statement` tap took
	 * it: it walks the statement's own parts by type. Inlined into the hot
	 * `walkStatement` it made parsing about 20% slower, so it stays apart.
	 * @param {number} id the statement
	 * @returns {void}
	 */
	_walkStatementOfTypeNode(id) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		switch (tree.type(id)) {
			case NodeType.ExpressionStatement:
				this.walkExpressionStatement(id);
				break;
			case NodeType.ReturnStatement:
			case NodeType.ThrowStatement:
				this.walkTerminatingStatement(id);
				break;
			case NodeType.IfStatement:
				this.walkIfStatement(id);
				break;
			case NodeType.FunctionDeclaration:
				this._walkFunctionNode(id);
				break;
			case NodeType.VariableDeclaration:
				this.walkVariableDeclaration(id);
				break;
			case NodeType.BlockStatement:
				this.walkBlockStatement(id);
				break;
			case NodeType.ExportNamedDeclaration:
				this.walkExportNamedDeclaration(id);
				break;
			case NodeType.ExportDefaultDeclaration:
				this.walkExportDefaultDeclaration(id);
				break;
			case NodeType.ForStatement:
				this.walkForStatement(id);
				break;
			case NodeType.ForInStatement:
			case NodeType.ForOfStatement:
				this._walkForInOfNode(id);
				break;
			case NodeType.WhileStatement:
				this.walkWhileStatement(id);
				break;
			case NodeType.DoWhileStatement:
				this.walkDoWhileStatement(id);
				break;
			case NodeType.TryStatement:
				this.walkTryStatement(id);
				break;
			case NodeType.ClassDeclaration:
				this.walkClass(id);
				break;
			case NodeType.SwitchStatement:
				this.walkSwitchStatement(id);
				break;
			case NodeType.EmptyStatement:
			case NodeType.BreakStatement:
			case NodeType.ContinueStatement:
			case NodeType.DebuggerStatement:
			case NodeType.ImportDeclaration:
			case NodeType.ExportAllDeclaration:
				break;
			case NodeType.LabeledStatement:
				this.walkLabeledStatement(id);
				break;
			case NodeType.WithStatement:
				this.walkWithStatement(id);
				break;
		}
	}

	/**
	 * `walkExpressions` over a list field of a node of the tree, by id.
	 * @param {number} owner the node holding the list
	 * @param {number} field the `Field` holding the expressions
	 * @returns {void}
	 */
	_walkExpressionsNode(owner, field) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const count = tree.fieldCount(field, owner);
		for (let i = 0; i < count; i++) {
			const id = tree.field(i, field, owner);
			if (id !== 0) this.walkExpression(id);
		}
	}

	/**
	 * Walks the value of an assignment: `&&=`, `||=` and `??=` may not run it.
	 * @param {number} id the assignment
	 * @param {number} right its value
	 * @returns {void}
	 */
	_walkAssignedValueNode(id, right) {
		const operator = this._operatorOf(id);
		if (operator !== "&&=" && operator !== "||=" && operator !== "??=") {
			this.walkExpression(right);
			return;
		}
		const inBranch = this.scope.inBranch;
		this.scope.inBranch = true;
		this.walkExpression(right);
		this.scope.inBranch = inBranch;
	}

	/**
	 * `_walkPatternWriteMembers` for a destructuring target of the tree, by id.
	 * @param {number} pattern the destructuring target, `0` for none
	 * @param {number} node the construct performing the write
	 * @returns {void}
	 */
	_walkPatternWriteMembersNode(pattern, node) {
		if (pattern === 0) return;
		const tree = /** @type {SyntaxTree} */ (this._tree);
		switch (tree.type(pattern)) {
			case NodeType.MemberExpression:
				this._callWriteMemberChain(asNode(pattern), asNode(node));
				break;
			case NodeType.ObjectPattern: {
				const count = tree.fieldCount(Field.properties, pattern);
				for (let i = 0; i < count; i++) {
					const property = tree.field(i, Field.properties, pattern);
					this._walkPatternWriteMembersNode(
						tree.field(
							0,
							tree.type(property) === NodeType.RestElement
								? Field.argument
								: Field.value,
							property
						),
						node
					);
				}
				break;
			}
			case NodeType.ArrayPattern: {
				const count = tree.fieldCount(Field.elements, pattern);
				for (let i = 0; i < count; i++) {
					this._walkPatternWriteMembersNode(
						tree.field(i, Field.elements, pattern),
						node
					);
				}
				break;
			}
			case NodeType.AssignmentPattern:
				this._walkPatternWriteMembersNode(
					tree.field(0, Field.left, pattern),
					node
				);
				break;
			case NodeType.RestElement:
				this._walkPatternWriteMembersNode(
					tree.field(0, Field.argument, pattern),
					node
				);
				break;
		}
	}

	/**
	 * `walkFunctionDeclaration`, `walkFunctionExpression` and
	 * `walkArrowFunctionExpression` for a function of the tree, by id: its
	 * parameters are walked as objects, its body by id.
	 * @param {number} id the function
	 * @returns {void}
	 */
	_walkFunctionNode(id) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const type = tree.type(id);
		const isArrow = type === NodeType.ArrowFunctionExpression;
		const wasTopLevel = this.scope.topLevelScope;
		this.scope.topLevelScope = isArrow && wasTopLevel ? "arrow" : false;
		const paramCount = tree.fieldCount(Field.params, id);
		if (this._strictInModuleOutput) this._checkStrictModeFunctionNode(id);
		const oldScope = this._openFunctionScope(!isArrow);
		let plainNames = true;
		for (let i = 0; i < paramCount; i++) {
			const param = tree.field(i, Field.params, id);
			if (tree.type(param) === NodeType.Identifier) {
				this._enterNameNode(param);
			} else {
				plainNames = false;
				this._enterPatternNode(param, this._defineVariable);
			}
		}
		if (type === NodeType.FunctionExpression) {
			const name = tree.field(0, Field.id, id);
			if (name !== 0) this._enterNameNode(name);
		}
		// plain names walk nothing, as walkPattern does
		if (!plainNames) {
			for (let i = 0; i < paramCount; i++) {
				this.walkPattern(tree.field(i, Field.params, id));
			}
		}
		const bodyId = tree.field(0, Field.body, id);
		if (tree.type(bodyId) === NodeType.BlockStatement) {
			this._detectModeNode(bodyId);
			const prev = this._prevStatement;
			this._preWalkScope(bodyId);
			this._prevStatement = prev;
			this.walkStatement(bodyId);
			this._prevStatement = prev;
		} else {
			this.walkExpression(bodyId);
		}
		this.scope = oldScope;
		this.scope.topLevelScope = wasTopLevel;
	}

	/**
	 * `enterIdentifier` with `_defineVariable` for a name of the tree, by id.
	 * @param {number} id the identifier
	 * @returns {void}
	 */
	_enterNameNode(id) {
		const name = /** @type {SyntaxTree} */ (this._tree).name(id);
		if (!this._callHooksForName1(this.hooks.pattern, name, id)) {
			this.defineVariable(name);
		}
	}

	/**
	 * `getMemberExpressionRoot` for a node of the tree, by id.
	 * @param {number} id the expression
	 * @returns {number} the object below the chain's last static member
	 */
	_memberRootNode(id) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		let expression = id;
		while (tree.type(expression) === NodeType.MemberExpression) {
			const property = tree.field(0, Field.property, expression);
			const type = tree.type(property);
			if (tree.flag(Flag.computed, expression)) {
				if (
					type !== NodeType.Literal &&
					cookedOf(tree, property) === undefined
				) {
					break;
				}
			} else if (type !== NodeType.Identifier) {
				break;
			}
			expression = tree.field(0, Field.object, expression);
		}
		return expression;
	}

	/**
	 * `extractMemberExpressionChain` for a node of the tree, by id.
	 * @param {number} id the member expression
	 * @returns {{ members: Members, object: number, membersOptionals: MembersOptionals, memberRanges: MemberRanges }} member names (reverse order) and the remaining object's node id
	 */
	_memberChainNode(id) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const object = this._memberRootNode(id);
		/** @type {Members} */
		const members = [];
		/** @type {MembersOptionals} */
		const membersOptionals = [];
		/** @type {MemberRanges} */
		const memberRanges = [];
		for (let node = id; node !== object;) {
			members.push(memberNameOf(tree, tree.field(0, Field.property, node)));
			membersOptionals.push(tree.flag(Flag.optional, node));
			node = tree.field(0, Field.object, node);
			memberRanges.push(tree.range(node));
		}
		return { members, membersOptionals, memberRanges, object };
	}

	/**
	 * `_extractMembers` for a node of the tree, by id: the static members from
	 * the chain down to `root`.
	 * @param {number} id the chain
	 * @param {number} root the node `_memberRootNode` stopped at
	 * @returns {void}
	 */
	_extractMembersNode(id, root) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		/** @type {Members} */
		const members = [];
		/** @type {MembersOptionals} */
		const membersOptionals = [];
		for (
			let node = id;
			node !== root;
			node = tree.field(0, Field.object, node)
		) {
			members.push(memberNameOf(tree, tree.field(0, Field.property, node)));
			membersOptionals.push(tree.flag(Flag.optional, node));
		}
		if (members.length > 1) {
			members.reverse();
			membersOptionals.reverse();
		}
		this._members = members;
		this._membersOptionals = membersOptionals;
	}

	/**
	 * `_resolveMemberExpression` for a node of the tree, by id: the same
	 * result and slots, cached by id, with only a call root's object made.
	 * @param {number} id the member expression
	 * @param {number} allowedTypes which types of root may be resolved
	 * @returns {0 | 1 | 2} 0 when no hook can see it, 1 for a name, 2 for a call root
	 */
	_resolveMemberExpressionNode(id, allowedTypes) {
		if (id === this._memberNode && this._memberScope === this.scope) {
			const type = this._memberType;
			if (type !== 0) {
				// the root kind is a fact of the node; the mask only says whether to report it
				const bit =
					type === 2
						? ALLOWED_MEMBER_TYPES_CALL_EXPRESSION
						: ALLOWED_MEMBER_TYPES_EXPRESSION;
				return (allowedTypes & bit) === 0 ? 0 : type;
			}
			if ((allowedTypes & ~this._memberMask) === 0) return 0;
		}
		const tree = /** @type {SyntaxTree} */ (this._tree);
		this._memberNode = id;
		this._memberScope = this.scope;
		this._memberMask = allowedTypes;
		this._memberType = 0;
		this._memberInfo = undefined;
		const root = this._memberRootNode(id);
		switch (tree.type(root)) {
			case NodeType.CallExpression: {
				if ((allowedTypes & ALLOWED_MEMBER_TYPES_CALL_EXPRESSION) === 0) {
					return 0;
				}
				const callee = tree.field(0, Field.callee, root);
				const calleeIsMember = tree.type(callee) === NodeType.MemberExpression;
				const calleeRoot = calleeIsMember
					? this._memberRootNode(callee)
					: callee;
				const rootName = rootNameOf(tree, calleeRoot);
				if (!rootName) return this._rejectMemberExpression();
				const resolvedRoot = this._resolveMemberRoot(rootName);
				if (resolvedRoot === undefined) return this._rejectMemberExpression();
				let rootMembers = EMPTY_ARRAY;
				if (calleeIsMember) {
					this._extractMembersNode(callee, calleeRoot);
					rootMembers = this._members;
				}
				this._extractMembersNode(id, root);
				const calleeName = objectAndMembersToName(resolvedRoot, rootMembers);
				this._memberType = 2;
				this._memberCall = root;
				this._memberCalleeName = calleeName;
				this._memberCalleeMembers = rootMembers;
				this._memberName = objectAndMembersToName(
					`${calleeName}()`,
					this._members
				);
				return 2;
			}
			case NodeType.Identifier:
			case NodeType.MetaProperty:
			case NodeType.ThisExpression: {
				if ((allowedTypes & ALLOWED_MEMBER_TYPES_EXPRESSION) === 0) return 0;
				const rootName = rootNameOf(tree, root);
				if (!rootName) return this._rejectMemberExpression();
				const resolvedRoot = this._resolveMemberRoot(rootName);
				if (resolvedRoot === undefined) return this._rejectMemberExpression();
				this._extractMembersNode(id, root);
				this._memberType = 1;
				this._memberName = objectAndMembersToName(resolvedRoot, this._members);
				return 1;
			}
		}
		return this._rejectMemberExpression();
	}

	/**
	 * `_walkIIFE` for a called function of the tree, by id; a loose script
	 * emitted as strict ESM walks the call as its object, to check the names.
	 * @param {number} fn the function, its parameters all plain names
	 * @param {number} call the call that passes it its arguments
	 * @param {number} first the index of the call's first argument it gets
	 * @param {number} currentThis the `this` it is called with, `0` for none
	 * @returns {void}
	 */
	_walkIIFENode(fn, call, first, currentThis) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		// the walk skips the function expression's own walk for a called one
		if (this._strictInModuleOutput) this._checkStrictModeFunctionNode(fn);
		/**
		 * @param {number} argOrThis an argument or `this`
		 * @returns {string | VariableInfo | undefined} its variable info, when it renames
		 */
		const getVarInfo = (argOrThis) => {
			/** @type {Expression} */
			const node = asNode(argOrThis);
			const renameIdentifier = this.getRenameIdentifier(node);
			if (
				renameIdentifier &&
				this._callHooksForInfo1(this.hooks.canRename, renameIdentifier, node) &&
				!this._callHooksForInfo1(this.hooks.rename, renameIdentifier, node)
			) {
				this._reportSkippedTopLevelAwaitsNode(argOrThis);
				return typeof renameIdentifier === "string"
					? /** @type {string} */ (this.getVariableInfo(renameIdentifier))
					: renameIdentifier;
			}
			this.walkExpression(node);
		};
		const type = tree.type(fn);
		const arrow = type === NodeType.ArrowFunctionExpression;
		const renameThis = currentThis !== 0 ? getVarInfo(currentThis) : null;
		const argumentCount = tree.fieldCount(Field.arguments, call);
		/** @type {(string | VariableInfo | undefined)[]} */
		const varInfoForArgs = [];
		for (let i = first; i < argumentCount; i++) {
			varInfoForArgs.push(getVarInfo(tree.field(i, Field.arguments, call)));
		}
		const wasTopLevel = this.scope.topLevelScope;
		this.scope.topLevelScope = wasTopLevel && arrow ? "arrow" : false;
		const oldScope = this._openFunctionScope(true);
		const paramCount = tree.fieldCount(Field.params, fn);
		for (let i = 0; i < paramCount; i++) {
			if (!varInfoForArgs[i]) {
				this._enterNameNode(tree.field(i, Field.params, fn));
			}
		}
		// the function's own name, for recursive calls
		if (type === NodeType.FunctionExpression) {
			const name = tree.field(0, Field.id, fn);
			if (name !== 0) this.defineVariable(tree.name(name));
		}
		if (renameThis && !arrow) {
			this.setVariable("this", renameThis);
		}
		const renamed = Math.min(varInfoForArgs.length, paramCount);
		for (let i = 0; i < renamed; i++) {
			const varInfo = varInfoForArgs[i];
			if (varInfo) {
				this.setVariable(tree.name(tree.field(i, Field.params, fn)), varInfo);
			}
		}
		const body = tree.field(0, Field.body, fn);
		if (tree.type(body) === NodeType.BlockStatement) {
			this._detectModeNode(body);
			const prev = this._prevStatement;
			this._preWalkScope(body);
			this._prevStatement = prev;
			this.walkStatement(body);
			this._prevStatement = prev;
		} else {
			this.walkExpression(body);
		}
		this.scope = oldScope;
		this.scope.topLevelScope = wasTopLevel;
	}

	/**
	 * `_walkMemberChain` for a node of the tree, by id.
	 * @param {number} outer the whole chain, for the unhandled hook
	 * @param {number} id the chain from here inwards
	 * @param {string} name name of `id`
	 * @param {string | VariableInfo} rootInfo root info
	 * @param {Members} members members of the whole chain, in source order
	 * @param {number} end how many of `members` are inside `id`
	 * @returns {void}
	 */
	_walkMemberChainNode(outer, id, name, rootInfo, members, end) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const object = tree.field(0, Field.object, id);
		if (tree.type(object) === NodeType.MemberExpression) {
			const property = members[end - 1];
			name = name.slice(0, -property.length - 1);
			if (
				this._callHooksForInfo1(this.hooks.expression, name, object) === true
			) {
				return;
			}
			this._walkMemberChainNode(
				outer,
				object,
				name,
				rootInfo,
				members,
				end - 1
			);
		} else if (
			!this._hasHooksForInfo(
				this.hooks.unhandledExpressionMemberChain,
				rootInfo
			) ||
			!this.callHooksForInfo(
				this.hooks.unhandledExpressionMemberChain,
				rootInfo,
				asNode(outer),
				members
			)
		) {
			this.walkExpression(object);
		}
		if (tree.flag(Flag.computed, id)) {
			this.walkExpression(tree.field(0, Field.property, id));
		}
	}

	/**
	 * Calls a hook whose one argument is a node of the tree, by id: a tap
	 * without `path` gets the node's object, made then.
	 * @template {Node} N
	 * @template R
	 * @param {Pick<SyncBailHook<[N], R>, "taps" | "interceptors" | "call">} hook the hook, which may take more arguments after the node
	 * @param {number} id the node
	 * @returns {R | undefined} the hook's result
	 */
	_callNode(hook, id) {
		if (hook.taps.length === 0 && hook.interceptors.length === 0) return;
		return hook.call(asNode(id));
	}

	/**
	 * Walks a statements that is nested within a parent statement
	 * and can potentially be a non-block statement.
	 * This enforces the nested statement to never be in ASI position.
	 * @overload
	 * @param {number} statement the nested statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walks a statements that is nested within a parent statement
	 * and can potentially be a non-block statement.
	 * This enforces the nested statement to never be in ASI position.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Statement} statement the nested statement
	 * @returns {void}
	 */
	/**
	 * Walks a statements that is nested within a parent statement
	 * and can potentially be a non-block statement.
	 * This enforces the nested statement to never be in ASI position.
	 * @param {Statement | number} statement the nested statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkNestedStatement(statement) {
		const id = this._nodeIdOf(statement);
		this._prevStatement = undefined;
		this.walkStatement(id);
	}

	// Real Statements

	/**
	 * Walk block statement.
	 * @overload
	 * @param {number} statement block statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk block statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {BlockStatement | StaticBlock} statement block statement
	 * @returns {void}
	 */
	/**
	 * Walk block statement.
	 * @param {BlockStatement | StaticBlock | number} statement block statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkBlockStatement(statement) {
		const id = this._nodeIdOf(statement);
		const oldScope = this._enterBlockScope();
		const prev = this._prevStatement;
		this._blockPreWalkScopeNode(id, Field.body);
		this._prevStatement = prev;
		this._walkStatementsNode(id, Field.body);
		this._exitBlockScope(oldScope, true);
	}

	/**
	 * Walk expression statement.
	 * @overload
	 * @param {number} statement expression statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk expression statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ExpressionStatement} statement expression statement
	 * @returns {void}
	 */
	/**
	 * Walk expression statement.
	 * @param {ExpressionStatement | number} statement expression statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkExpressionStatement(statement) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(statement);
		this.walkExpression(tree.field(0, Field.expression, id));
	}

	/**
	 * Walks a conditional branch with its guard frame (if any) pushed onto the
	 * parser-state guard stack for the duration of the branch body.
	 * @param {GuardFrame | undefined | null} frame guard frame, or falsy when the branch is unguarded
	 * @param {() => void} walk branch walk
	 * @returns {void}
	 */
	walkGuardedBranch(frame, walk) {
		if (!frame) {
			walk();
			return;
		}
		const stack = this.state.guardStack || (this.state.guardStack = []);
		stack.push(frame);
		try {
			walk();
		} finally {
			stack.pop();
		}
	}

	/**
	 * Processes the provided statement.
	 * @overload
	 * @param {number} statement if statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Processes the provided statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {IfStatement} statement if statement
	 * @returns {void}
	 */
	/**
	 * Processes the provided statement.
	 * @param {IfStatement | number} statement if statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkIfStatement(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const consequent = tree.field(0, Field.consequent, id);
		const alternate = tree.field(0, Field.alternate, id);
		const result = this._callNode(this.hooks.statementIf, id);
		if (result === undefined) {
			const test = tree.field(0, Field.test, id);
			const guard = this._callNode(this.hooks.collectGuards, test);
			this.walkExpression(test);
			const inBranch = this.scope.inBranch;
			this.scope.inBranch = true;
			if (guard && guard.consequent) {
				this.walkGuardedBranch(guard.consequent, () =>
					this.walkNestedStatement(consequent)
				);
			} else {
				this.walkNestedStatement(consequent);
			}
			const consequentTerminated = this.scope.terminated;
			this.scope.terminated = undefined;
			if (alternate !== 0) {
				if (guard && guard.alternate) {
					this.walkGuardedBranch(guard.alternate, () =>
						this.walkNestedStatement(alternate)
					);
				} else {
					this.walkNestedStatement(alternate);
				}
			}
			this.scope.inBranch = inBranch;
			const alternateTerminated = this.scope.terminated;
			this.scope.terminated =
				consequentTerminated && alternateTerminated
					? alternateTerminated
					: undefined;
		} else if (result) {
			this.walkNestedStatement(consequent);
		} else if (alternate !== 0) {
			this.walkNestedStatement(alternate);
		}
	}

	/**
	 * Walk labeled statement.
	 * @overload
	 * @param {number} statement with statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk labeled statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {LabeledStatement} statement with statement
	 * @returns {void}
	 */
	/**
	 * Walk labeled statement.
	 * @param {LabeledStatement | number} statement with statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkLabeledStatement(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const hook = this.hooks.label.get(
			tree.name(tree.field(0, Field.label, id))
		);
		if (hook !== undefined && hook.call(asNode(id)) === true) return;
		const oldScope = this._enterBlockScope();
		this.scope.inBranch = true;
		this.walkNestedStatement(tree.field(0, Field.body, id));
		this._exitBlockScope(oldScope, false);
	}

	/**
	 * Walk with statement.
	 * @overload
	 * @param {number} statement with statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk with statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {WithStatement} statement with statement
	 * @returns {void}
	 */
	/**
	 * Walk with statement.
	 * @param {WithStatement | number} statement with statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkWithStatement(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		if (this._strictInModuleOutput) {
			this._reportStrictModeViolation(
				"`with` statements are not allowed",
				asNode(id)
			);
		}
		const oldScope = this._enterBlockScope();
		this.walkExpression(tree.field(0, Field.object, id));
		this.walkNestedStatement(tree.field(0, Field.body, id));
		this._exitBlockScope(oldScope, false);
	}

	/**
	 * Walk switch statement.
	 * @overload
	 * @param {number} statement switch statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk switch statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {SwitchStatement} statement switch statement
	 * @returns {void}
	 */
	/**
	 * Walk switch statement.
	 * @param {SwitchStatement | number} statement switch statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkSwitchStatement(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		this.walkExpression(tree.field(0, Field.discriminant, id));
		const oldScope = this._enterBlockScope();
		this.scope.inBranch = true;
		const count = tree.fieldCount(Field.cases, id);
		// pre-walk every case first: a `const` declared in a later case is already
		// in scope for an earlier case that reads it (and fails at runtime)
		for (let index = 0; index < count; index++) {
			const switchCase = tree.field(index, Field.cases, id);
			if (tree.fieldCount(Field.consequent, switchCase) > 0) {
				const prev = this._prevStatement;
				this._blockPreWalkScopeNode(switchCase, Field.consequent);
				this._prevStatement = prev;
			}
		}
		for (let index = 0; index < count; index++) {
			const switchCase = tree.field(index, Field.cases, id);
			const test = tree.field(0, Field.test, switchCase);
			if (test !== 0) this.walkExpression(test);
			if (tree.fieldCount(Field.consequent, switchCase) > 0) {
				this._walkStatementsNode(switchCase, Field.consequent);
				this.scope.terminated = undefined;
			}
		}
		this._exitBlockScope(oldScope, false);
	}

	/**
	 * Walk terminating statement.
	 * @overload
	 * @param {number} statement return or throw statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk terminating statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ReturnStatement | ThrowStatement} statement return or throw statement
	 * @returns {void}
	 */
	/**
	 * Walk terminating statement.
	 * @param {ReturnStatement | ThrowStatement | number} statement return or throw statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkTerminatingStatement(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const argument = tree.field(0, Field.argument, id);
		if (argument !== 0) this.walkExpression(argument);
		if (this.scope.topLevelScope === true) return;
		if (this._callNode(this.hooks.terminate, id)) {
			this.scope.terminated =
				tree.type(id) === NodeType.ReturnStatement
					? SCOPE_INFO_TERMINATED_RETURN
					: SCOPE_INFO_TERMINATED_THROW;
		}
	}

	/**
	 * Walk return statement.
	 * @overload
	 * @param {number} statement return statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk return statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ReturnStatement} statement return statement
	 * @returns {void}
	 */
	/**
	 * Walk return statement.
	 * @param {ReturnStatement | number} statement return statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkReturnStatement(statement) {
		this.walkTerminatingStatement(this._nodeIdOf(statement));
	}

	/**
	 * Walk throw statement.
	 * @overload
	 * @param {number} statement return statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk throw statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ThrowStatement} statement return statement
	 * @returns {void}
	 */
	/**
	 * Walk throw statement.
	 * @param {ThrowStatement | number} statement return statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkThrowStatement(statement) {
		this.walkTerminatingStatement(this._nodeIdOf(statement));
	}

	/**
	 * Walk try statement.
	 * @overload
	 * @param {number} statement try statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk try statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {TryStatement} statement try statement
	 * @returns {void}
	 */
	/**
	 * Walk try statement.
	 * @param {TryStatement | number} statement try statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkTryStatement(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const block = tree.field(0, Field.block, id);
		if (this.scope.inTry) {
			this.walkStatement(block);
		} else {
			this.scope.inTry = true;
			this.walkStatement(block);
			this.scope.inTry = false;
		}

		const tryTerminated = this.scope.terminated;
		this.scope.terminated = undefined;

		const handler = tree.field(0, Field.handler, id);
		if (handler !== 0) this.walkCatchClause(handler);

		const handlerTerminated = this.scope.terminated;
		this.scope.terminated = undefined;

		const finalizer = tree.field(0, Field.finalizer, id);
		if (finalizer !== 0) this.walkStatement(finalizer);

		const finalizerTerminated = this.scope.terminated;
		this.scope.terminated = undefined;

		if (finalizerTerminated) {
			this.scope.terminated = finalizerTerminated;
		} else if (tryTerminated && (handler !== 0 ? handlerTerminated : true)) {
			this.scope.terminated = handlerTerminated || tryTerminated;
		}
	}

	/**
	 * Walk while statement.
	 * @overload
	 * @param {number} statement while statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk while statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {WhileStatement} statement while statement
	 * @returns {void}
	 */
	/**
	 * Walk while statement.
	 * @param {WhileStatement | number} statement while statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkWhileStatement(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const oldScope = this._enterBlockScope();
		this.scope.inBranch = true;
		this.walkExpression(tree.field(0, Field.test, id));
		this.walkNestedStatement(tree.field(0, Field.body, id));
		this._exitBlockScope(oldScope, false);
	}

	/**
	 * Walk do while statement.
	 * @overload
	 * @param {number} statement do while statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk do while statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {DoWhileStatement} statement do while statement
	 * @returns {void}
	 */
	/**
	 * Walk do while statement.
	 * @param {DoWhileStatement | number} statement do while statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkDoWhileStatement(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const oldScope = this._enterBlockScope();
		this.scope.inBranch = true;
		this.walkNestedStatement(tree.field(0, Field.body, id));
		this.walkExpression(tree.field(0, Field.test, id));
		this._exitBlockScope(oldScope, false);
	}

	/**
	 * Walk for statement.
	 * @overload
	 * @param {number} statement for statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk for statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ForStatement} statement for statement
	 * @returns {void}
	 */
	/**
	 * Walk for statement.
	 * @param {ForStatement | number} statement for statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkForStatement(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const oldScope = this._enterBlockScope();
		this.scope.inBranch = true;
		const init = tree.field(0, Field.init, id);
		if (init !== 0) {
			if (tree.type(init) === NodeType.VariableDeclaration) {
				this.blockPreWalkVariableDeclaration(init);
				this._prevStatement = undefined;
				this.walkStatement(init);
			} else {
				this.walkExpression(init);
			}
		}
		const test = tree.field(0, Field.test, id);
		if (test !== 0) this.walkExpression(test);
		const update = tree.field(0, Field.update, id);
		if (update !== 0) this.walkExpression(update);
		this._walkLoopBodyNode(tree.field(0, Field.body, id));
		this._exitBlockScope(oldScope, false);
	}

	/**
	 * Walk for in statement.
	 * @overload
	 * @param {number} statement for statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk for in statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ForInStatement} statement for statement
	 * @returns {void}
	 */
	/**
	 * Walk for in statement.
	 * @param {ForInStatement | number} statement for statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkForInStatement(statement) {
		this._walkForInOfNode(this._nodeIdOf(statement));
	}

	/**
	 * Walk for of statement.
	 * @overload
	 * @param {number} statement for statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk for of statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ForOfStatement} statement for statement
	 * @returns {void}
	 */
	/**
	 * Walk for of statement.
	 * @param {ForOfStatement | number} statement for statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkForOfStatement(statement) {
		this._walkForInOfNode(this._nodeIdOf(statement));
	}

	/**
	 * Pre walk function declaration.
	 * @overload
	 * @param {number} statement function declaration, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Pre walk function declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {FunctionDeclaration | MaybeNamedFunctionDeclaration} statement function declaration
	 * @returns {void}
	 */
	/**
	 * Pre walk function declaration.
	 * @param {FunctionDeclaration | MaybeNamedFunctionDeclaration | number} statement function declaration, or its node id in the tree walk
	 * @returns {void}
	 */
	preWalkFunctionDeclaration(statement) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(statement);
		const name = tree.field(0, Field.id, id);
		if (name !== 0) {
			if (this._strictInModuleOutput) {
				this._checkStrictModeBinding(tree.name(name), asNode(name));
			}
			this.defineVariable(tree.name(name));
		}
	}

	/**
	 * Bind a function declaration in the block holding it, when it does not
	 * hoist to the enclosing scope.
	 * @overload
	 * @param {number} statement function declaration, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Bind a function declaration in the block holding it, when it does not
	 * hoist to the enclosing scope.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {FunctionDeclaration | MaybeNamedFunctionDeclaration} statement function declaration
	 * @returns {void}
	 */
	/**
	 * Bind a function declaration in the block holding it, when it does not
	 * hoist to the enclosing scope.
	 * @param {FunctionDeclaration | MaybeNamedFunctionDeclaration | number} statement function declaration, or its node id in the tree walk
	 * @returns {void}
	 */
	blockPreWalkFunctionDeclaration(statement) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(statement);
		const name = tree.field(0, Field.id, id);
		if (name !== 0 && this._isBlockScopedFunction(id)) {
			this.defineVariable(tree.name(name));
		}
	}

	/**
	 * Walk function declaration.
	 * @overload
	 * @param {number} statement function declaration, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk function declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {FunctionDeclaration | MaybeNamedFunctionDeclaration} statement function declaration
	 * @returns {void}
	 */
	/**
	 * Walk function declaration.
	 * @param {FunctionDeclaration | MaybeNamedFunctionDeclaration | number} statement function declaration, or its node id in the tree walk
	 * @returns {void}
	 */
	walkFunctionDeclaration(statement) {
		this._walkFunctionNode(this._nodeIdOf(statement));
	}

	/**
	 * Block pre walk expression statement.
	 * @overload
	 * @param {number} statement expression statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Block pre walk expression statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ExpressionStatement} statement expression statement
	 * @returns {void}
	 */
	/**
	 * Block pre walk expression statement.
	 * @param {ExpressionStatement | number} statement expression statement, or its node id in the tree walk
	 * @returns {void}
	 */
	blockPreWalkExpressionStatement(statement) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(statement);
		const expression = tree.field(0, Field.expression, id);
		if (tree.type(expression) === NodeType.AssignmentExpression) {
			this._enterDestructuringAssignmentNode(
				tree.field(0, Field.left, expression),
				tree.field(0, Field.right, expression)
			);
		}
	}

	/**
	 * Pre walk assignment expression.
	 * @overload
	 * @param {number} expression assignment expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Pre walk assignment expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {AssignmentExpression} expression assignment expression
	 * @returns {void}
	 */
	/**
	 * Pre walk assignment expression.
	 * @param {AssignmentExpression | number} expression assignment expression, or its node id in the tree walk
	 * @returns {void}
	 */
	preWalkAssignmentExpression(expression) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(expression);
		this._enterDestructuringAssignmentNode(
			tree.field(0, Field.left, id),
			tree.field(0, Field.right, id)
		);
	}

	/**
	 * Enter destructuring assignment.
	 * @overload
	 * @param {number} pattern pattern, as its node id in the tree walk
	 * @param {number} expression assignment expression, as its node id in the tree walk
	 * @returns {number | undefined} destructuring expression's node id
	 */
	/**
	 * Enter destructuring assignment.
	 * @deprecated pass the node ids; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Pattern} pattern pattern
	 * @param {Expression} expression assignment expression
	 * @returns {Expression | undefined} destructuring expression
	 */
	/**
	 * Enter destructuring assignment.
	 * @param {Pattern | number} pattern pattern, or its node id in the tree walk
	 * @param {Expression | number} expression assignment expression, or its node id in the tree walk
	 * @returns {Expression | number | undefined} destructuring expression, as its node id when given ids
	 */
	enterDestructuringAssignment(pattern, expression) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._enterDestructuringAssignmentNode(
			this._nodeIdOf(pattern),
			this._nodeIdOf(expression)
		);
		if (id === 0) return;
		return typeof pattern === "number" && typeof expression === "number"
			? id
			: /** @type {Expression} */ (tree.estree(id));
	}

	/**
	 * Module pre walk of an `export ... from` declaration, by id: a named one
	 * without a source re-exports nothing.
	 * @param {number} statement the `ExportAllDeclaration` or `ExportNamedDeclaration`
	 * @returns {void}
	 */
	_modulePreWalkExportImportNode(statement) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const sourceNode = tree.field(0, Field.source, statement);
		if (sourceNode === 0) return;
		const source = /** @type {ImportSource} */ (tree.value(sourceNode));
		/** @type {ExportNamedDeclaration | ExportAllDeclaration} */
		const node = asNode(statement);
		/**
		 * @param {number} name an identifier or a string literal
		 * @returns {string} the name it spells
		 */
		const nameOf = (name) =>
			tree.type(name) === NodeType.Identifier
				? tree.name(name)
				: /** @type {string} */ (tree.value(name));
		this.hooks.exportImport.call(node, source);
		if (tree.type(statement) === NodeType.ExportAllDeclaration) {
			const exported = tree.field(0, Field.exported, statement);
			this.hooks.exportImportSpecifier.call(
				node,
				source,
				null,
				exported === 0 ? null : nameOf(exported),
				0
			);
			return;
		}
		const count = tree.fieldCount(Field.specifiers, statement);
		for (let index = 0; index < count; index++) {
			const specifier = tree.field(index, Field.specifiers, statement);
			if (tree.type(specifier) !== NodeType.ExportSpecifier) continue;
			this.hooks.exportImportSpecifier.call(
				node,
				source,
				nameOf(tree.field(0, Field.local, specifier)),
				nameOf(tree.field(0, Field.exported, specifier)),
				index
			);
		}
	}

	/**
	 * Module pre walk import declaration.
	 * @overload
	 * @param {number} statement statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Module pre walk import declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ImportDeclaration} statement statement
	 * @returns {void}
	 */
	/**
	 * Module pre walk import declaration.
	 * @param {ImportDeclaration | number} statement statement, or its node id in the tree walk
	 * @returns {void}
	 */
	modulePreWalkImportDeclaration(statement) {
		const nodeId = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const source = /** @type {ImportSource} */ (
			tree.value(tree.field(0, Field.source, nodeId))
		);
		/** @type {ImportDeclaration} */
		const node = asNode(nodeId);
		this.hooks.import.call(node, source);
		const count = tree.fieldCount(Field.specifiers, nodeId);
		for (let i = 0; i < count; i++) {
			const specifier = tree.field(i, Field.specifiers, nodeId);
			const name = tree.name(tree.field(0, Field.local, specifier));
			/** @type {string | null} */
			let id;
			switch (tree.type(specifier)) {
				case NodeType.ImportDefaultSpecifier:
					id = "default";
					break;
				case NodeType.ImportSpecifier: {
					const imported = tree.field(0, Field.imported, specifier);
					id =
						tree.type(imported) === NodeType.Identifier
							? tree.name(imported)
							: /** @type {string} */ (tree.value(imported));
					break;
				}
				default:
					id = null;
			}
			if (!this.hooks.importSpecifier.call(node, source, id, name)) {
				this.defineVariable(name);
			}
		}
	}

	/**
	 * Processes the provided declaration.
	 * @overload
	 * @param {number} declaration declaration, as its node id in the tree walk
	 * @param {(name: string, ident: number) => void} onIdent on ident callback, getting each name and its identifier's id
	 * @returns {void}
	 */
	/**
	 * Processes the provided declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Declaration} declaration declaration
	 * @param {OnIdent} onIdent on ident callback
	 * @returns {void}
	 */
	/**
	 * Processes the provided declaration.
	 * @param {Declaration | number} declaration declaration, or its node id in the tree walk
	 * @param {OnIdent | ((name: string, ident: number) => void)} onIdent on ident callback, getting identifier ids when given an id
	 * @returns {void}
	 */
	enterDeclaration(declaration, onIdent) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(declaration);
		/** @type {(name: string, ident: number) => void} */
		const onIdentNode =
			typeof declaration === "number"
				? /** @type {(name: string, ident: number) => void} */ (onIdent)
				: (name, ident) =>
						/** @type {OnIdent} */ (onIdent)(
							name,
							/** @type {Identifier} */ (tree.estree(ident))
						);
		/**
		 * @param {number} pattern a binding the declaration makes
		 * @returns {void}
		 */
		const enter = (pattern) => this.enterPattern(pattern, onIdentNode);
		switch (tree.type(id)) {
			case NodeType.VariableDeclaration: {
				const count = tree.fieldCount(Field.declarations, id);
				for (let i = 0; i < count; i++) {
					enter(tree.field(0, Field.id, tree.field(i, Field.declarations, id)));
				}
				break;
			}
			case NodeType.FunctionDeclaration:
			case NodeType.ClassDeclaration:
				enter(tree.field(0, Field.id, id));
				break;
		}
	}

	/**
	 * Module pre walk export named declaration.
	 * @overload
	 * @param {number} statement statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Module pre walk export named declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ExportNamedDeclaration} statement statement
	 * @returns {void}
	 */
	/**
	 * Module pre walk export named declaration.
	 * @param {ExportNamedDeclaration | number} statement statement, or its node id in the tree walk
	 * @returns {void}
	 */
	modulePreWalkExportNamedDeclaration(statement) {
		this._modulePreWalkExportImportNode(this._nodeIdOf(statement));
	}

	/**
	 * Block pre walk export named declaration.
	 * @overload
	 * @param {number} statement statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Block pre walk export named declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ExportNamedDeclaration} statement statement
	 * @returns {void}
	 */
	/**
	 * Block pre walk export named declaration.
	 * @param {ExportNamedDeclaration | number} node statement, or its node id in the tree walk
	 * @returns {void}
	 */
	blockPreWalkExportNamedDeclaration(node) {
		const id = this._nodeIdOf(node);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		if (tree.field(0, Field.source, id) !== 0) return;
		/** @type {ExportNamedDeclaration} */
		const statement = asNode(id);
		this.hooks.export.call(statement);
		const declaration = tree.field(0, Field.declaration, id);
		if (
			declaration !== 0 &&
			!this.hooks.exportDeclaration.call(statement, asNode(declaration))
		) {
			this._preWalkExportedDeclarationNode(declaration);
			let index = 0;
			this._enterDeclarationNode(declaration, (def) => {
				this.hooks.exportSpecifier.call(statement, def, def, index++);
			});
		}
		const count = tree.fieldCount(Field.specifiers, id);
		for (let index = 0; index < count; index++) {
			const specifier = tree.field(index, Field.specifiers, id);
			if (tree.type(specifier) !== NodeType.ExportSpecifier) continue;
			this.hooks.exportSpecifier.call(
				statement,
				this._moduleExportNameNode(tree.field(0, Field.local, specifier)),
				this._moduleExportNameNode(tree.field(0, Field.exported, specifier)),
				index
			);
		}
	}

	/**
	 * Walk export named declaration.
	 * @overload
	 * @param {number} statement the statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk export named declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ExportNamedDeclaration} statement the statement
	 * @returns {void}
	 */
	/**
	 * Walk export named declaration.
	 * @param {ExportNamedDeclaration | number} statement the statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkExportNamedDeclaration(statement) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(statement);
		const declaration = tree.field(0, Field.declaration, id);
		if (declaration !== 0) this.walkStatement(declaration);
	}

	/**
	 * Block pre walk export default declaration.
	 * @overload
	 * @param {number} statement statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Block pre walk export default declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ExportDefaultDeclaration} statement statement
	 * @returns {void}
	 */
	/**
	 * Block pre walk export default declaration.
	 * @param {ExportDefaultDeclaration | number} statement statement, or its node id in the tree walk
	 * @returns {void}
	 */
	blockPreWalkExportDefaultDeclaration(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const declaration = tree.field(0, Field.declaration, id);
		const type = tree.type(declaration);
		if (
			type !== NodeType.FunctionDeclaration &&
			type !== NodeType.ClassDeclaration
		) {
			return;
		}
		this._preWalkExportedDeclarationNode(declaration);
		const name = tree.field(0, Field.id, declaration);
		if (name !== 0) {
			this.hooks.exportSpecifier.call(
				asNode(id),
				tree.name(name),
				"default",
				undefined
			);
		}
	}

	/**
	 * Walk export default declaration.
	 * @overload
	 * @param {number} statement statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk export default declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ExportDefaultDeclaration} statement statement
	 * @returns {void}
	 */
	/**
	 * Walk export default declaration.
	 * @param {ExportDefaultDeclaration | number} node statement, or its node id in the tree walk
	 * @returns {void}
	 */
	walkExportDefaultDeclaration(node) {
		const id = this._nodeIdOf(node);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		/** @type {ExportDefaultDeclaration} */
		const statement = asNode(id);
		this.hooks.export.call(statement);
		const declaration = tree.field(0, Field.declaration, id);
		const type = tree.type(declaration);
		const isDeclaration =
			type === NodeType.FunctionDeclaration ||
			type === NodeType.ClassDeclaration;
		if (isDeclaration && tree.field(0, Field.id, declaration) !== 0) {
			if (!this.hooks.exportDeclaration.call(statement, asNode(declaration))) {
				this.walkStatement(declaration);
			}
			return;
		}
		// `export default function() {}` and `export default class {}` are
		// declarations without a name, which are walked as expressions are
		if (isDeclaration) this.walkStatement(declaration);
		else this.walkExpression(declaration);
		this.hooks.exportExpression.call(statement, asNode(declaration));
	}

	/**
	 * Module pre walk export all declaration.
	 * @overload
	 * @param {number} statement statement, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Module pre walk export all declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ExportAllDeclaration} statement statement
	 * @returns {void}
	 */
	/**
	 * Module pre walk export all declaration.
	 * @param {ExportAllDeclaration | number} statement statement, or its node id in the tree walk
	 * @returns {void}
	 */
	modulePreWalkExportAllDeclaration(statement) {
		this._modulePreWalkExportImportNode(this._nodeIdOf(statement));
	}

	/**
	 * Pre walk variable declaration.
	 * @overload
	 * @param {number} statement variable declaration, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Pre walk variable declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {VariableDeclaration} statement variable declaration
	 * @returns {void}
	 */
	/**
	 * Pre walk variable declaration.
	 * @param {VariableDeclaration | number} statement variable declaration, or its node id in the tree walk
	 * @returns {void}
	 */
	preWalkVariableDeclaration(statement) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(statement);
		if (tree.textOf(Part.kind, id) === "var") {
			this._preWalkVariableDeclarationNode(id, this.hooks.varDeclarationVar);
		}
	}

	/**
	 * Block pre walk variable declaration.
	 * @overload
	 * @param {number} statement variable declaration, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Block pre walk variable declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {VariableDeclaration} statement variable declaration
	 * @returns {void}
	 */
	/**
	 * Block pre walk variable declaration.
	 * @param {VariableDeclaration | number} statement variable declaration, or its node id in the tree walk
	 * @returns {void}
	 */
	blockPreWalkVariableDeclaration(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const kind = tree.textOf(Part.kind, id);
		if (kind === "var") return;
		if (kind === "await using" && this.scope.topLevelScope === true) {
			this.hooks.topLevelAwait.call(asNode(id));
		}
		this._preWalkVariableDeclarationNode(
			id,
			kind === "const"
				? this.hooks.varDeclarationConst
				: kind === "using" || kind === "await using"
					? this.hooks.varDeclarationUsing
					: this.hooks.varDeclarationLet
		);
	}

	/**
	 * `_preWalkVariableDeclaration` for a declaration of the tree, by id: a
	 * plain name is defined from the tree, and a declarator or binding gets an
	 * object only for a hook that has a tap or for a pattern.
	 * @param {number} node the declaration
	 * @param {HooksByName<[Identifier], boolean | void>} hookMap the hooks of its kind
	 * @returns {void}
	 */
	_preWalkVariableDeclarationNode(node, hookMap) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		/** @type {((name: string, ident: number) => void) | undefined} */
		let onIdent;
		const checkStrictBindings = this._strictInModuleOutput;
		const { preDeclarator } = this.hooks;
		const count = tree.fieldCount(Field.declarations, node);
		for (let i = 0; i < count; i++) {
			const declarator = tree.field(i, Field.declarations, node);
			const id = tree.field(0, Field.id, declarator);
			const idType = tree.type(id);
			// `preWalkVariableDeclarator` reads only a destructured binding
			if (idType === NodeType.ObjectPattern) {
				const init = tree.field(0, Field.init, declarator);
				if (init !== 0) this._enterDestructuringAssignmentNode(id, init);
			}
			if (
				(preDeclarator.taps.length !== 0 ||
					preDeclarator.interceptors.length !== 0) &&
				preDeclarator.call(asNode(declarator), asNode(node))
			) {
				continue;
			}
			if (idType === NodeType.Identifier) {
				const name = tree.name(id);
				if (checkStrictBindings) {
					this._checkStrictModeBinding(name, asNode(id));
				}
				if (!this._callHooksForName1(this.hooks.pattern, name, id)) {
					this._defineVariableForDeclaration(name, id, hookMap);
				}
			} else {
				if (onIdent === undefined) {
					onIdent = (name, ident) => {
						if (checkStrictBindings) {
							this._checkStrictModeBinding(name, asNode(ident));
						}
						this._defineVariableForDeclaration(name, ident, hookMap);
					};
				}
				this._enterPatternNode(id, onIdent);
			}
		}
	}

	/**
	 * Defines a declared variable unless a declaration hook handles it.
	 * @param {string} name variable name
	 * @param {Identifier | number} ident identifier node, or its node in the tree
	 * @param {HooksByName<[Identifier], boolean | void>} hookMap kind-specific declaration hooks
	 * @returns {void}
	 */
	_defineVariableForDeclaration(name, ident, hookMap) {
		let hook = hookMap.get(name);
		if (hook === undefined || !hook.call(/** @type {Identifier} */ (ident))) {
			hook = this.hooks.varDeclaration.get(name);
			if (hook === undefined || !hook.call(/** @type {Identifier} */ (ident))) {
				this.defineVariable(name);
			}
		}
	}

	/**
	 * `enterDestructuringAssignment` for nodes of the tree, by id.
	 * @param {number} pattern the pattern
	 * @param {number} expression the assigned expression
	 * @returns {number} the destructured expression, `0` for none
	 */
	_enterDestructuringAssignmentNode(pattern, expression) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const nodes = this._destructuringNodes;
		if (
			nodes === undefined ||
			pattern === 0 ||
			tree.type(pattern) !== NodeType.ObjectPattern
		) {
			return 0;
		}
		const expr =
			tree.type(expression) === NodeType.AwaitExpression
				? tree.field(0, Field.argument, expression)
				: expression;
		const destructuring =
			tree.type(expr) === NodeType.AssignmentExpression
				? this._enterDestructuringAssignmentNode(
						tree.field(0, Field.left, expr),
						tree.field(0, Field.right, expr)
					)
				: this.hooks.collectDestructuringAssignmentProperties.call(asNode(expr))
					? expr
					: 0;
		if (destructuring !== 0) {
			const keys = this._preWalkObjectPatternNode(pattern);
			if (!keys) {
				// the keys of an inner pattern of the chain are not all that is read
				nodes.delete(destructuring);
				return 0;
			}
			// check multiple assignments
			const set = nodes.get(destructuring);
			if (set !== undefined) {
				for (const key of keys) set.add(key);
			} else {
				nodes.set(destructuring, keys);
			}
		}
		return destructuring;
	}

	/**
	 * `_preWalkObjectPattern` for a pattern of the tree, by id.
	 * @param {number} pattern the object pattern
	 * @returns {DestructuringAssignmentProperties | undefined} set of names or undefined if not all keys are identifiers
	 */
	_preWalkObjectPatternNode(pattern) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		/** @type {DestructuringAssignmentProperties} */
		const props = new Set();
		const count = tree.fieldCount(Field.properties, pattern);
		for (let i = 0; i < count; i++) {
			const property = tree.field(i, Field.properties, pattern);
			if (tree.type(property) !== NodeType.Property) return;
			const value = tree.field(0, Field.value, property);
			const valueType = tree.type(value);
			if (tree.flag(Flag.shorthand, property)) {
				if (valueType === NodeType.Identifier) {
					this.scope.inShorthand = tree.name(value);
				} else if (valueType === NodeType.AssignmentPattern) {
					const left = tree.field(0, Field.left, value);
					if (tree.type(left) === NodeType.Identifier) {
						this.scope.inShorthand = tree.name(left);
					}
				}
			}
			const key = tree.field(0, Field.key, property);
			const computed = tree.flag(Flag.computed, property);
			const keyType = tree.type(key);
			if (keyType === NodeType.Identifier && !computed) {
				props.add({
					id: tree.name(key),
					range: tree.range(key),
					pattern: this._preWalkPatternNode(value, valueType),
					shorthand: this.scope.inShorthand
				});
			} else {
				const str = this._evaluateNode(key).asString();
				// could not evaluate key
				if (!str) return;
				props.add({
					id: str,
					range: tree.range(key),
					pattern: this._preWalkPatternNode(value, valueType),
					shorthand: this.scope.inShorthand,
					computed: computed && keyType !== NodeType.Literal
				});
			}
			this.scope.inShorthand = false;
		}
		return props;
	}

	/**
	 * The destructured names of a nested object or array pattern, by id.
	 * @param {number} pattern the pattern
	 * @param {number} type its `NodeType`
	 * @returns {DestructuringAssignmentProperties | undefined} its names, `undefined` for any other node
	 */
	_preWalkPatternNode(pattern, type) {
		return type === NodeType.ObjectPattern
			? this._preWalkObjectPatternNode(pattern)
			: type === NodeType.ArrayPattern
				? this._preWalkArrayPatternNode(pattern)
				: undefined;
	}

	/**
	 * `_preWalkArrayPattern` for a pattern of the tree, by id.
	 * @param {number} pattern the array pattern
	 * @returns {DestructuringAssignmentProperties | undefined} set of names or undefined if not all keys are identifiers
	 */
	_preWalkArrayPatternNode(pattern) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		/** @type {DestructuringAssignmentProperties} */
		const props = new Set();
		const count = tree.fieldCount(Field.elements, pattern);
		for (let i = 0; i < count; i++) {
			const element = tree.field(i, Field.elements, pattern);
			if (element === 0) continue;
			const type = tree.type(element);
			if (type === NodeType.RestElement) return;
			props.add({
				id: `${i}`,
				range: tree.range(element),
				pattern: this._preWalkPatternNode(element, type),
				shorthand: false
			});
		}
		// Destructuring iterates the value, so it must stay an array: the
		// `Symbol.iterator` read keeps JSON arrays from collapsing to objects.
		props.add({
			id: "@@iterator",
			range: tree.range(pattern),
			pattern: undefined,
			shorthand: false
		});
		return props;
	}

	/**
	 * Pre walk variable declarator.
	 * @overload
	 * @param {number} declarator variable declarator, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Pre walk variable declarator.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {VariableDeclarator} declarator variable declarator
	 * @returns {void}
	 */
	/**
	 * Pre walk variable declarator.
	 * @param {VariableDeclarator | number} declarator variable declarator, or its node id in the tree walk
	 * @returns {void}
	 */
	preWalkVariableDeclarator(declarator) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(declarator);
		const init = tree.field(0, Field.init, id);
		if (init === 0) return;
		this._enterDestructuringAssignmentNode(tree.field(0, Field.id, id), init);
	}

	/**
	 * Walk variable declaration.
	 * @overload
	 * @param {number} statement variable declaration, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk variable declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {VariableDeclaration} statement variable declaration
	 * @returns {void}
	 */
	/**
	 * Walk variable declaration.
	 * @param {VariableDeclaration | number} statement variable declaration, or its node id in the tree walk
	 * @returns {void}
	 */
	walkVariableDeclaration(statement) {
		const id = this._nodeIdOf(statement);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const { declarator: declaratorHook } = this.hooks;
		const count = tree.fieldCount(Field.declarations, id);
		for (let i = 0; i < count; i++) {
			const declarator = tree.field(i, Field.declarations, id);
			const target = tree.field(0, Field.id, declarator);
			const init = tree.field(0, Field.init, declarator);
			const renameIdentifier =
				init !== 0 && this.getRenameIdentifier(asNode(init));
			if (renameIdentifier && tree.type(target) === NodeType.Identifier) {
				const hook = this.hooks.canRename.get(renameIdentifier);
				/** @type {Expression} */
				const initNode = asNode(init);
				if (hook !== undefined && hook.call(initNode)) {
					// renaming with "var a = b;"
					const hook = this.hooks.rename.get(renameIdentifier);
					if (hook === undefined || !hook.call(initNode)) {
						this._reportSkippedTopLevelAwaitsNode(init);
						this.setVariable(tree.name(target), renameIdentifier);
					}
					continue;
				}
			}
			if (
				(declaratorHook.taps.length === 0 &&
					declaratorHook.interceptors.length === 0) ||
				!declaratorHook.call(asNode(declarator), asNode(id))
			) {
				if (tree.type(target) !== NodeType.Identifier) {
					this.walkPattern(target);
				}
				if (init !== 0) this.walkExpression(init);
			}
		}
	}

	/**
	 * Block pre walk class declaration.
	 * @overload
	 * @param {number} statement class declaration, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Block pre walk class declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ClassDeclaration | MaybeNamedClassDeclaration} statement class declaration
	 * @returns {void}
	 */
	/**
	 * Block pre walk class declaration.
	 * @param {ClassDeclaration | MaybeNamedClassDeclaration | number} statement class declaration, or its node id in the tree walk
	 * @returns {void}
	 */
	blockPreWalkClassDeclaration(statement) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(statement);
		const name = tree.field(0, Field.id, id);
		if (name !== 0) {
			// only `await` reaches here: a class body is always strict
			if (this._strictInModuleOutput) {
				this._checkStrictModeBinding(tree.name(name), asNode(name));
			}
			this.defineVariable(tree.name(name));
		}
	}

	/**
	 * Walk class declaration.
	 * @overload
	 * @param {number} statement class declaration, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk class declaration.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ClassDeclaration | MaybeNamedClassDeclaration} statement class declaration
	 * @returns {void}
	 */
	/**
	 * Walk class declaration.
	 * @param {ClassDeclaration | MaybeNamedClassDeclaration | number} statement class declaration, or its node id in the tree walk
	 * @returns {void}
	 */
	walkClassDeclaration(statement) {
		this.walkClass(this._nodeIdOf(statement));
	}

	/**
	 * Processes the provided switch case.
	 * @overload
	 * @param {number[]} switchCases switch cases, as node ids in the tree walk
	 * @returns {void}
	 */
	/**
	 * Processes the provided switch case.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {SwitchCase[]} switchCases switch statement
	 * @returns {void}
	 */
	/**
	 * Processes the provided switch case.
	 * @param {(SwitchCase | number)[]} switchCases switch statement, each also as its node id in the tree walk
	 * @returns {void}
	 */
	walkSwitchCases(switchCases) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const oldScope = this._enterBlockScope();
		const cases = switchCases.map((switchCase) => this._nodeIdOf(switchCase));
		// pre-walk every case first: a `const` declared in a later case is already
		// in scope for an earlier case that reads it (and fails at runtime)
		for (const switchCase of cases) {
			if (tree.fieldCount(Field.consequent, switchCase) > 0) {
				const prev = this._prevStatement;
				this._blockPreWalkScopeNode(switchCase, Field.consequent);
				this._prevStatement = prev;
			}
		}
		for (const switchCase of cases) {
			const test = tree.field(0, Field.test, switchCase);
			if (test !== 0) this.walkExpression(test);
			if (tree.fieldCount(Field.consequent, switchCase) > 0) {
				this._walkStatementsNode(switchCase, Field.consequent);
				this.scope.terminated = undefined;
			}
		}
		this._exitBlockScope(oldScope, false);
	}

	/**
	 * Processes the provided catch clause.
	 * @overload
	 * @param {number} catchClause catch clause, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Processes the provided catch clause.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {CatchClause} catchClause catch clause
	 * @returns {void}
	 */
	/**
	 * Processes the provided catch clause.
	 * @param {CatchClause | number} catchClause catch clause, or its node id in the tree walk
	 * @returns {void}
	 */
	walkCatchClause(catchClause) {
		const id = this._nodeIdOf(catchClause);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const oldScope = this._enterBlockScope();
		this.scope.inBranch = true;
		// Error binding is optional in catch clause since ECMAScript 2019
		const param = tree.field(0, Field.param, id);
		if (param !== 0) {
			if (
				tree.type(param) === NodeType.Identifier &&
				!this._strictInModuleOutput
			) {
				this._enterNameNode(param);
			} else {
				this._enterPatternNode(param, (name, ident) => {
					if (this._strictInModuleOutput) {
						this._checkStrictModeBinding(name, asNode(ident));
					}
					this.defineVariable(name);
				});
				this.walkPattern(param);
			}
		}
		const body = tree.field(0, Field.body, id);
		const prev = this._prevStatement;
		this.blockPreWalkStatement(body);
		this._prevStatement = prev;
		this.walkStatement(body);

		this._exitBlockScope(oldScope, true);
	}

	/**
	 * Processes the provided pattern.
	 * @overload
	 * @param {number} pattern pattern, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Processes the provided pattern.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Pattern} pattern pattern
	 * @returns {void}
	 */
	/**
	 * Processes the provided pattern.
	 * @param {Pattern | number} pattern pattern, or its node id in the tree walk
	 * @returns {void}
	 */
	walkPattern(pattern) {
		const id = this._nodeIdOf(pattern);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		switch (tree.type(id)) {
			case NodeType.ObjectPattern:
				this.walkObjectPattern(id);
				break;
			case NodeType.ArrayPattern:
				this.walkArrayPattern(id);
				break;
			case NodeType.AssignmentPattern:
				this.walkAssignmentPattern(id);
				break;
			case NodeType.MemberExpression:
				this._walkWriteTargetNode(id);
				break;
			case NodeType.RestElement:
				this.walkRestElement(id);
				break;
		}
	}

	/**
	 * Walk assignment pattern.
	 * @overload
	 * @param {number} pattern assignment pattern, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk assignment pattern.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {AssignmentPattern} pattern assignment pattern
	 * @returns {void}
	 */
	/**
	 * Walk assignment pattern.
	 * @param {AssignmentPattern | number} pattern assignment pattern, or its node id in the tree walk
	 * @returns {void}
	 */
	walkAssignmentPattern(pattern) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(pattern);
		this.walkExpression(tree.field(0, Field.right, id));
		this.walkPattern(tree.field(0, Field.left, id));
	}

	/**
	 * Walk object pattern.
	 * @overload
	 * @param {number} pattern pattern, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk object pattern.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ObjectPattern} pattern pattern
	 * @returns {void}
	 */
	/**
	 * Walk object pattern.
	 * @param {ObjectPattern | number} pattern pattern, or its node id in the tree walk
	 * @returns {void}
	 */
	walkObjectPattern(pattern) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(pattern);
		const count = tree.fieldCount(Field.properties, id);
		for (let i = 0; i < count; i++) {
			const property = tree.field(i, Field.properties, id);
			if (tree.type(property) === NodeType.RestElement) {
				this.walkPattern(tree.field(0, Field.argument, property));
				continue;
			}
			if (tree.flag(Flag.computed, property)) {
				this.walkExpression(tree.field(0, Field.key, property));
			}
			const value = tree.field(0, Field.value, property);
			if (value !== 0) this.walkPattern(value);
		}
	}

	/**
	 * Walk array pattern.
	 * @overload
	 * @param {number} pattern array pattern, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk array pattern.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ArrayPattern} pattern array pattern
	 * @returns {void}
	 */
	/**
	 * Walk array pattern.
	 * @param {ArrayPattern | number} pattern array pattern, or its node id in the tree walk
	 * @returns {void}
	 */
	walkArrayPattern(pattern) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(pattern);
		const count = tree.fieldCount(Field.elements, id);
		for (let i = 0; i < count; i++) {
			const element = tree.field(i, Field.elements, id);
			if (element !== 0) this.walkPattern(element);
		}
	}

	/**
	 * Processes the provided pattern.
	 * @overload
	 * @param {number} pattern rest element, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Processes the provided pattern.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {RestElement} pattern rest element
	 * @returns {void}
	 */
	/**
	 * Processes the provided pattern.
	 * @param {RestElement | number} pattern rest element, or its node id in the tree walk
	 * @returns {void}
	 */
	walkRestElement(pattern) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(pattern);
		this.walkPattern(tree.field(0, Field.argument, id));
	}

	/**
	 * Processes the provided expression.
	 * @overload
	 * @param {number[]} expressions expressions, as node ids in the tree walk, `0` for a hole
	 * @returns {void}
	 */
	/**
	 * Processes the provided expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {(Expression | SpreadElement | null)[]} expressions expressions
	 * @returns {void}
	 */
	/**
	 * Processes the provided expression.
	 * @param {(Expression | SpreadElement | null | number)[]} expressions expressions, each also as its node id in the tree walk
	 * @returns {void}
	 */
	walkExpressions(expressions) {
		for (let i = 0, len = expressions.length; i < len; i++) {
			const expression = expressions[i];
			if (expression) this.walkExpression(this._nodeIdOf(expression));
		}
	}

	/**
	 * Processes the provided expression.
	 * @param {Expression | SpreadElement | PrivateIdentifier | Super | number} expression expression, or its node id in the tree walk
	 */
	walkExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		switch (tree.type(id)) {
			case NodeType.Identifier:
				this.walkIdentifier(id);
				break;
			case NodeType.Literal:
				if (this._strictInModuleOutput) this._checkStrictModeLiteral(id);
				break;
			case NodeType.ThisExpression:
				this.walkThisExpression(id);
				break;
			case NodeType.MemberExpression:
				this.walkMemberExpression(id);
				break;
			case NodeType.CallExpression:
				this.walkCallExpression(id);
				break;
			case NodeType.FunctionExpression:
			case NodeType.ArrowFunctionExpression:
				this._walkFunctionNode(id);
				break;
			case NodeType.AssignmentExpression:
				this.walkAssignmentExpression(id);
				break;
			case NodeType.ConditionalExpression:
				this.walkConditionalExpression(id);
				break;
			case NodeType.UnaryExpression:
				this.walkUnaryExpression(id);
				break;
			case NodeType.BinaryExpression:
				this.walkBinaryExpression(id);
				break;
			case NodeType.LogicalExpression:
				this.walkLogicalExpression(id);
				break;
			case NodeType.ArrayExpression:
				this.walkArrayExpression(id);
				break;
			case NodeType.ObjectExpression:
				this.walkObjectExpression(id);
				break;
			case NodeType.TemplateLiteral:
				this.walkTemplateLiteral(id);
				break;
			case NodeType.TaggedTemplateExpression:
				this.walkTaggedTemplateExpression(id);
				break;
			case NodeType.SpreadElement:
				this.walkSpreadElement(id);
				break;
			case NodeType.AwaitExpression:
				this.walkAwaitExpression(id);
				break;
			case NodeType.NewExpression:
				this.walkNewExpression(id);
				break;
			case NodeType.UpdateExpression:
				this.walkUpdateExpression(id);
				break;
			case NodeType.SequenceExpression:
				this.walkSequenceExpression(id);
				break;
			case NodeType.ClassExpression:
				this.walkClassExpression(id);
				break;
			case NodeType.YieldExpression:
				this.walkYieldExpression(id);
				break;
			case NodeType.ChainExpression:
				this.walkChainExpression(id);
				break;
			case NodeType.ImportExpression:
				this.walkImportExpression(id);
				break;
			case NodeType.MetaProperty:
				this.walkMetaProperty(id);
				break;
			// as for their objects, nothing to walk
			case NodeType.Super:
			case NodeType.PrivateIdentifier:
				break;
		}
	}

	/**
	 * Reports octal number literals (`0777`) and octal string escapes (`"\47"`),
	 * both SyntaxErrors in strict-mode ESM output.
	 * @param {Literal | number} expression literal, or its id
	 */
	_checkStrictModeLiteral(expression) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(expression);
		const raw = tree.textOf(Part.raw, id);
		if (raw === null) return;
		const value = tree.value(id);
		if (typeof value === "number") {
			// Legacy octal (`0777`) or non-octal decimal (`08`) integer literal.
			if (
				raw.length > 1 &&
				raw.charCodeAt(0) === 48 &&
				raw.charCodeAt(1) >= 48 &&
				raw.charCodeAt(1) <= 57
			) {
				this._reportStrictModeViolation(
					"Octal literals are not allowed",
					asNode(id)
				);
			}
		} else if (typeof value === "string" && hasOctalEscape(raw)) {
			this._reportStrictModeViolation(
				"Octal escape sequences are not allowed",
				asNode(id)
			);
		}
	}

	/**
	 * Walk await expression.
	 * @overload
	 * @param {number} expression await expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk await expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {AwaitExpression} expression await expression
	 * @returns {void}
	 */
	/**
	 * Walk await expression.
	 * @param {AwaitExpression | number} expression await expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkAwaitExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		if (this.scope.topLevelScope === true) {
			this._callNode(this.hooks.topLevelAwait, id);
		}
		this.walkExpression(tree.field(0, Field.argument, id));
	}

	/**
	 * Walk array expression.
	 * @overload
	 * @param {number} expression array expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk array expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ArrayExpression} expression array expression
	 * @returns {void}
	 */
	/**
	 * Walk array expression.
	 * @param {ArrayExpression | number} expression array expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkArrayExpression(expression) {
		this._walkExpressionsNode(this._nodeIdOf(expression), Field.elements);
	}

	/**
	 * Walk spread element.
	 * @overload
	 * @param {number} expression spread element, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk spread element.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {SpreadElement} expression spread element
	 * @returns {void}
	 */
	/**
	 * Walk spread element.
	 * @param {SpreadElement | number} expression spread element, or its node id in the tree walk
	 * @returns {void}
	 */
	walkSpreadElement(expression) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(expression);
		this.walkExpression(tree.field(0, Field.argument, id));
	}

	/**
	 * Walk object expression.
	 * @overload
	 * @param {number} expression object expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk object expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ObjectExpression} expression object expression
	 * @returns {void}
	 */
	/**
	 * Walk object expression.
	 * @param {ObjectExpression | number} expression object expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkObjectExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const count = tree.fieldCount(Field.properties, id);
		for (let i = 0; i < count; i++) {
			this.walkProperty(tree.field(i, Field.properties, id));
		}
	}

	/**
	 * Processes the provided prop.
	 * @overload
	 * @param {number} prop property or spread element, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Processes the provided prop.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Property | SpreadElement} prop property or spread element
	 * @returns {void}
	 */
	/**
	 * Processes the provided prop.
	 * @param {Property | SpreadElement | number} prop property or spread element, or its node id in the tree walk
	 * @returns {void}
	 */
	walkProperty(prop) {
		const id = this._nodeIdOf(prop);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		if (tree.type(id) === NodeType.SpreadElement) {
			this.walkExpression(tree.field(0, Field.argument, id));
			return;
		}
		if (tree.flag(Flag.computed, id)) {
			this.walkExpression(tree.field(0, Field.key, id));
		}
		const value = tree.field(0, Field.value, id);
		if (
			tree.flag(Flag.shorthand, id) &&
			tree.type(value) === NodeType.Identifier
		) {
			this.scope.inShorthand = tree.name(value);
			this._callHooksForName1(this.hooks.expression, tree.name(value), value);
			this.scope.inShorthand = false;
		} else {
			this.walkExpression(value);
		}
	}

	/**
	 * Walk function expression.
	 * @overload
	 * @param {number} expression arrow function expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk function expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {FunctionExpression} expression arrow function expression
	 * @returns {void}
	 */
	/**
	 * Walk function expression.
	 * @param {FunctionExpression | number} expression arrow function expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkFunctionExpression(expression) {
		this._walkFunctionNode(this._nodeIdOf(expression));
	}

	/**
	 * Walk arrow function expression.
	 * @overload
	 * @param {number} expression arrow function expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk arrow function expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ArrowFunctionExpression} expression arrow function expression
	 * @returns {void}
	 */
	/**
	 * Walk arrow function expression.
	 * @param {ArrowFunctionExpression | number} expression arrow function expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkArrowFunctionExpression(expression) {
		this._walkFunctionNode(this._nodeIdOf(expression));
	}

	/**
	 * Walk sequence expression.
	 * @overload
	 * @param {number} expression the sequence, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk sequence expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {SequenceExpression} expression the sequence
	 * @returns {void}
	 */
	/**
	 * Walk sequence expression.
	 * @param {SequenceExpression | number} node the sequence, or its node id in the tree walk
	 * @returns {void}
	 */
	walkSequenceExpression(node) {
		const id = this._nodeIdOf(node);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const path =
			/** @type {(StatementPathItem | number)[]} */
			(this._statementPath);
		const currentItem = path[path.length - 1];
		const current =
			typeof currentItem === "number"
				? currentItem
				: tree.nodeOf(/** @type {Node} */ (currentItem));
		if (
			current !== id &&
			!(
				current !== 0 &&
				tree.type(current) === NodeType.ExpressionStatement &&
				tree.field(0, Field.expression, current) === id
			)
		) {
			this._walkExpressionsNode(id, Field.expressions);
			return;
		}
		// We treat sequence expressions like statements when they are one statement level
		// This has some benefits for optimizations that only work on statement level
		const old = /** @type {StatementPathItem | number} */ (path.pop());
		const prev = this._prevStatement;
		const count = tree.fieldCount(Field.expressions, id);
		for (let i = 0; i < count; i++) {
			const expression = tree.field(i, Field.expressions, id);
			path.push(expression);
			this.walkExpression(expression);
			this._prevStatement = path.pop();
		}
		this._prevStatement = prev;
		path.push(old);
	}

	/**
	 * Walk update expression.
	 * @overload
	 * @param {number} expression the update expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk update expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {UpdateExpression} expression the update expression
	 * @returns {void}
	 */
	/**
	 * Walk update expression.
	 * @param {UpdateExpression | number} expression the update expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkUpdateExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const argument = tree.field(0, Field.argument, id);
		const argumentType = tree.type(argument);
		if (argumentType === NodeType.Identifier) {
			const name = tree.name(argument);
			if (this._strictInModuleOutput) {
				this._checkStrictModeAssignTarget(name, asNode(id));
			}
			if (!this._callHooksForName1(this.hooks.write, name, asNode(id))) {
				this.walkExpression(argument);
			}
		} else if (argumentType !== NodeType.MemberExpression) {
			this.walkExpression(argument);
		} else if (!this._callWriteMemberChain(asNode(argument), asNode(id))) {
			this._walkWriteTargetNode(argument);
		}
	}

	/**
	 * Walks a member expression a construct writes, so a tap reading it can tell
	 * the write from a read: `_writeTarget` names it while it is walked.
	 * @param {number} target the written member expression
	 * @returns {void}
	 */
	_walkWriteTargetNode(target) {
		const outer = this._writeTarget;
		this._writeTarget = target;
		this.walkExpression(target);
		this._writeTarget = outer;
	}

	/**
	 * Offers a written member expression to the `writeMemberChain` taps.
	 * @param {MemberExpression} target the written member expression
	 * @param {WriteStatement} node the construct performing the write
	 * @returns {boolean} true when a tap rendered the write itself
	 */
	_callWriteMemberChain(target, node) {
		return Boolean(
			this._resolveMemberExpression(target, ALLOWED_MEMBER_TYPES_EXPRESSION) ===
				1 &&
			this._hasHooksForInfo(
				this.hooks.writeMemberChain,
				/** @type {string | VariableInfo} */ (this._memberRootInfo)
			) &&
			this.callHooksForInfo(
				this.hooks.writeMemberChain,
				/** @type {string | VariableInfo} */ (this._memberRootInfo),
				node,
				this._members
			)
		);
	}

	/**
	 * Reports `arguments.callee` / `arguments.caller` - both throw a TypeError
	 * once the module runs in strict-mode ESM output.
	 * @param {string} name accessed member name
	 * @param {Expression | number} node node to report the violation at, an id in the tree walk
	 */
	_checkStrictModeArgumentsMember(name, node) {
		if ((name === "callee" || name === "caller") && !this.scope.isStrict) {
			this._reportStrictModeViolation(
				`Accessing "arguments.${name}" is not allowed`,
				node
			);
		}
	}

	/**
	 * Reports an assignment or update target that breaks in strict-mode ESM
	 * output: `eval` / `arguments` are a SyntaxError, the read-only globals
	 * (`undefined`, `NaN`, `Infinity`) a TypeError instead of a silent no-op.
	 * @param {string} name target identifier name
	 * @param {AssignmentExpression | UpdateExpression | number} node node to report the violation at, an id in the tree walk
	 */
	_checkStrictModeAssignTarget(name, node) {
		if (name === "eval" || name === "arguments") {
			this._reportStrictModeViolation(
				`Assigning to "${name}" is not allowed`,
				node
			);
		} else if (
			(name === "undefined" || name === "NaN" || name === "Infinity") &&
			!this.scope.isStrict &&
			!this.isVariableDefined(name)
		) {
			this._reportStrictModeViolation(
				`Assigning to the read-only global "${name}" is not allowed`,
				node
			);
		}
	}

	/**
	 * Reports a binding name a loose script allows but strict-mode ESM output
	 * rejects - the whole bundle fails to parse, so this is never merely latent.
	 * @param {string} name binding name
	 * @param {Statement | Expression | Identifier} node node to report the violation at
	 */
	_checkStrictModeBinding(name, node) {
		if (name === "eval" || name === "arguments") {
			this._reportStrictModeViolation(
				`"${name}" is not allowed as a binding name`,
				node
			);
		} else if (STRICT_MODE_RESERVED_WORDS.has(name)) {
			this._reportStrictModeViolation(
				`"${name}" is a reserved word in strict mode and is not allowed as a binding name`,
				node
			);
		} else if (name === "await") {
			this._reportStrictModeViolation(
				'"await" is not allowed as a binding name',
				node,
				MODULE_GOAL_OUTPUT_REASON
			);
		}
	}

	/**
	 * `_checkStrictModeParams` for a function of the tree, by id, with its
	 * name checked as a binding when it is an expression's.
	 * @param {number} fn the function
	 * @returns {void}
	 */
	_checkStrictModeFunctionNode(fn) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		/** @type {Set<string> | undefined} */
		let seen;
		const count = tree.fieldCount(Field.params, fn);
		for (let i = 0; i < count; i++) {
			const param = tree.field(i, Field.params, fn);
			if (tree.type(param) !== NodeType.Identifier) continue;
			const name = tree.name(param);
			if (name === "eval" || name === "arguments") {
				this._reportStrictModeViolation(
					`"${name}" is not allowed as a parameter name`,
					asNode(param)
				);
			} else if (STRICT_MODE_RESERVED_WORDS.has(name)) {
				this._reportStrictModeViolation(
					`"${name}" is a reserved word in strict mode and is not allowed as a parameter name`,
					asNode(param)
				);
			} else if (name === "await") {
				this._reportStrictModeViolation(
					'"await" is not allowed as a parameter name',
					asNode(param),
					MODULE_GOAL_OUTPUT_REASON
				);
			}
			if (seen === undefined) seen = new Set();
			if (seen.has(name)) {
				this._reportStrictModeViolation(
					`Duplicate parameter name "${name}" is not allowed`,
					asNode(param)
				);
			} else {
				seen.add(name);
			}
		}
		if (tree.type(fn) === NodeType.FunctionExpression) {
			const name = tree.field(0, Field.id, fn);
			if (name !== 0) {
				this._checkStrictModeBinding(tree.name(name), asNode(name));
			}
		}
	}

	/**
	 * Walk unary expression.
	 * @overload
	 * @param {number} expression the unary expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk unary expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {UnaryExpression} expression the unary expression
	 * @returns {void}
	 */
	/**
	 * Walk unary expression.
	 * @param {UnaryExpression | number} expression the unary expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkUnaryExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const operator = this._operatorOf(id);
		if (operator === "typeof") {
			const argument = tree.field(0, Field.argument, id);
			/** @type {UnaryExpression} */
			const node = asNode(id);
			if (
				this.callHooksForExpression(
					this.hooks.typeof,
					asNode(argument),
					node
				) === true
			) {
				return;
			}
			if (
				tree.type(argument) === NodeType.ChainExpression &&
				this.callHooksForExpression(
					this.hooks.typeof,
					asNode(tree.field(0, Field.expression, argument)),
					node
				) === true
			) {
				return;
			}
			this.walkExpression(argument);
		} else {
			const argument = tree.field(0, Field.argument, id);
			if (
				this._strictInModuleOutput &&
				tree.type(argument) === NodeType.Identifier &&
				operator === "delete"
			) {
				this._reportStrictModeViolation(
					`Deleting the unqualified identifier "${tree.name(
						argument
					)}" is not allowed`,
					asNode(id)
				);
			}
			if (operator === "delete") {
				const deleteOperand = this.scope.deleteOperand;
				this.scope.deleteOperand = argument;
				this.walkExpression(argument);
				this.scope.deleteOperand = deleteOperand;
			} else {
				this.walkExpression(argument);
			}
		}
	}

	/**
	 * Reports a construct that a loose script allows but that breaks once the
	 * module is emitted as strict-mode ESM output. Severity comes from the
	 * `strictModeViolations` parser option (`false` disables the checks upfront).
	 * The location is computed here, on the rare violation path only.
	 * @param {string} reason what is not allowed
	 * @param {Statement | Expression | Identifier | number} node node to report the violation at, an id in the tree walk
	 * @param {string=} outputReason why the output rejects it, defaults to strict mode
	 */
	_reportStrictModeViolation(reason, node, outputReason) {
		const StrictModeViolationWarning = require("../errors/StrictModeViolationWarning");

		const diagnostic = new StrictModeViolationWarning(
			reason,
			outputReason === undefined ? STRICT_MODE_OUTPUT_REASON : outputReason,
			this.getLocation(node)
		);
		if (this.options.strictModeViolations === "error") {
			this.state.module.addError(diagnostic);
		} else {
			this.state.module.addWarning(diagnostic);
		}
	}

	/**
	 * Walk left right expression.
	 * @overload
	 * @param {number} expression the expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk left right expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {LogicalExpression | BinaryExpression} expression the expression
	 * @returns {void}
	 */
	/**
	 * Walk left right expression.
	 * @param {LogicalExpression | BinaryExpression | number} expression the expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkLeftRightExpression(expression) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(expression);
		this.walkExpression(tree.field(0, Field.left, id));
		this.walkExpression(tree.field(0, Field.right, id));
	}

	/**
	 * Walk binary expression.
	 * @overload
	 * @param {number} expression the binary expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk binary expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {BinaryExpression} expression the binary expression
	 * @returns {void}
	 */
	/**
	 * Walk binary expression.
	 * @param {BinaryExpression | number} expression the binary expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkBinaryExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		if (this._callNode(this.hooks.binaryExpression, id) === undefined) {
			this.walkExpression(tree.field(0, Field.left, id));
			this.walkExpression(tree.field(0, Field.right, id));
		}
	}

	/**
	 * Walk logical expression.
	 * @overload
	 * @param {number} expression the logical expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk logical expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {LogicalExpression} expression the logical expression
	 * @returns {void}
	 */
	/**
	 * Walk logical expression.
	 * @param {LogicalExpression | number} expression the logical expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkLogicalExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const result = this._callNode(this.hooks.expressionLogicalOperator, id);
		if (result === undefined) {
			const left = tree.field(0, Field.left, id);
			const right = tree.field(0, Field.right, id);
			const guard = this._callNode(this.hooks.collectGuards, left);
			this.walkExpression(left);
			const inBranch = this.scope.inBranch;
			this.scope.inBranch = true;
			if (guard) {
				const operator = tree.textOf(Part.operator, id);
				this.walkGuardedBranch(
					operator === "&&"
						? guard.consequent
						: operator === "||"
							? guard.alternate
							: undefined,
					() => this.walkExpression(right)
				);
			} else {
				this.walkExpression(right);
			}
			this.scope.inBranch = inBranch;
		} else if (result) {
			this.walkExpression(tree.field(0, Field.right, id));
		}
	}

	/**
	 * Walk assignment expression.
	 * @overload
	 * @param {number} expression assignment expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk assignment expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {AssignmentExpression} expression assignment expression
	 * @returns {void}
	 */
	/**
	 * Walk assignment expression.
	 * @param {AssignmentExpression | number} expression assignment expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkAssignmentExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const left = tree.field(0, Field.left, id);
		const right = tree.field(0, Field.right, id);
		const leftType = tree.type(left);
		if (leftType === NodeType.Identifier) {
			const leftName = tree.name(left);
			if (this._strictInModuleOutput) {
				this._checkStrictModeAssignTarget(leftName, asNode(id));
			}
			const renameIdentifier = this.getRenameIdentifier(asNode(right));
			if (
				renameIdentifier &&
				this._callHooksForInfo1(this.hooks.canRename, renameIdentifier, right)
			) {
				// renaming "a = b;", a write to `a` all the same
				this._callHooksForName1(this.hooks.assign, leftName, id);
				if (
					!this._callHooksForInfo1(this.hooks.rename, renameIdentifier, right)
				) {
					this._reportSkippedTopLevelAwaitsNode(right);
					this.setVariable(
						leftName,
						typeof renameIdentifier === "string"
							? this.getVariableInfo(renameIdentifier)
							: renameIdentifier
					);
				}
				return;
			}
			this._walkAssignedValueNode(id, right);
			if (
				!this._callHooksForName1(this.hooks.pattern, leftName, left) &&
				!this._callHooksForName1(this.hooks.assign, leftName, id)
			) {
				this.walkExpression(left);
			}
		} else if (leftType === NodeType.MemberExpression) {
			if (
				this._resolveMemberExpressionNode(
					left,
					ALLOWED_MEMBER_TYPES_EXPRESSION
				) === 1 &&
				this._hasHooksForInfo(
					this.hooks.assignMemberChain,
					/** @type {string | VariableInfo} */ (this._memberRootInfo)
				) &&
				this.callHooksForInfo(
					this.hooks.assignMemberChain,
					/** @type {string | VariableInfo} */ (this._memberRootInfo),
					asNode(id),
					this._members
				)
			) {
				return;
			}
			this._walkAssignedValueNode(id, right);
			this._walkWriteTargetNode(left);
		} else if (
			leftType === NodeType.ObjectPattern ||
			leftType === NodeType.ArrayPattern
		) {
			this._walkAssignedValueNode(id, right);
			this._enterPatternNode(left, (name) => {
				if (!this._callHooksForName1(this.hooks.assign, name, asNode(id))) {
					this.defineVariable(name);
				}
			});
			this._walkPatternWriteMembersNode(left, id);
			this.walkPattern(left);
		} else {
			this._walkAssignedValueNode(id, right);
			this.walkExpression(left);
		}
	}

	/**
	 * Walk conditional expression.
	 * @overload
	 * @param {number} expression conditional expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk conditional expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ConditionalExpression} expression conditional expression
	 * @returns {void}
	 */
	/**
	 * Walk conditional expression.
	 * @param {ConditionalExpression | number} expression conditional expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkConditionalExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const consequent = tree.field(0, Field.consequent, id);
		const alternate = tree.field(0, Field.alternate, id);
		const result = this._callNode(this.hooks.expressionConditionalOperator, id);
		if (result === undefined) {
			const test = tree.field(0, Field.test, id);
			const guard = this._callNode(this.hooks.collectGuards, test);
			this.walkExpression(test);
			const inBranch = this.scope.inBranch;
			this.scope.inBranch = true;
			if (guard && guard.consequent) {
				this.walkGuardedBranch(guard.consequent, () =>
					this.walkExpression(consequent)
				);
			} else {
				this.walkExpression(consequent);
			}
			if (alternate !== 0) {
				if (guard && guard.alternate) {
					this.walkGuardedBranch(guard.alternate, () =>
						this.walkExpression(alternate)
					);
				} else {
					this.walkExpression(alternate);
				}
			}
			this.scope.inBranch = inBranch;
		} else if (result) {
			this.walkExpression(consequent);
		} else if (alternate !== 0) {
			this.walkExpression(alternate);
		}
	}

	/**
	 * Walk new expression.
	 * @overload
	 * @param {number} expression new expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk new expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {NewExpression} expression new expression
	 * @returns {void}
	 */
	/**
	 * Walk new expression.
	 * @param {NewExpression | number} expression new expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkNewExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const callee = tree.field(0, Field.callee, id);
		if (
			this.callHooksForExpression(
				this.hooks.new,
				asNode(callee),
				asNode(id)
			) === true
		) {
			return;
		}
		this.walkExpression(callee);
		this._walkExpressionsNode(id, Field.arguments);
	}

	/**
	 * Walk yield expression.
	 * @overload
	 * @param {number} expression yield expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk yield expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {YieldExpression} expression yield expression
	 * @returns {void}
	 */
	/**
	 * Walk yield expression.
	 * @param {YieldExpression | number} expression yield expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkYieldExpression(expression) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(expression);
		const argument = tree.field(0, Field.argument, id);
		if (argument !== 0) this.walkExpression(argument);
	}

	/**
	 * Walk template literal.
	 * @overload
	 * @param {number} expression template literal, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk template literal.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {TemplateLiteral} expression template literal
	 * @returns {void}
	 */
	/**
	 * Walk template literal.
	 * @param {TemplateLiteral | number} expression template literal, or its node id in the tree walk
	 * @returns {void}
	 */
	walkTemplateLiteral(expression) {
		this._walkExpressionsNode(this._nodeIdOf(expression), Field.expressions);
	}

	/**
	 * Walk tagged template expression.
	 * @overload
	 * @param {number} expression tagged template expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk tagged template expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {TaggedTemplateExpression} expression tagged template expression
	 * @returns {void}
	 */
	/**
	 * Walk tagged template expression.
	 * @param {TaggedTemplateExpression | number} expression tagged template expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkTaggedTemplateExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		this.scope.inTaggedTemplateTag = true;
		this.walkExpression(tree.field(0, Field.tag, id));
		this.scope.inTaggedTemplateTag = false;
		this._walkExpressionsNode(
			tree.field(0, Field.quasi, id),
			Field.expressions
		);
	}

	/**
	 * Walk class expression.
	 * @overload
	 * @param {number} expression the class expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk class expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ClassExpression} expression the class expression
	 * @returns {void}
	 */
	/**
	 * Walk class expression.
	 * @param {ClassExpression | number} expression the class expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkClassExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		// only `await` is checked as a class's name, as for declarations
		if (this._strictInModuleOutput) {
			const name = tree.field(0, Field.id, id);
			if (name !== 0) {
				this._checkStrictModeBinding(tree.name(name), asNode(name));
			}
		}
		this.walkClass(id);
	}

	/**
	 * Walk chain expression.
	 * @overload
	 * @param {number} expression expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk chain expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ChainExpression} expression expression
	 * @returns {void}
	 */
	/**
	 * Walk chain expression.
	 * @param {ChainExpression | number} expression expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkChainExpression(expression) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(expression);
		if (this._callNode(this.hooks.optionalChaining, id) === undefined) {
			this.walkExpression(tree.field(0, Field.expression, id));
		}
	}

	/**
	 * Walk import expression.
	 * @overload
	 * @param {number} expression import expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk import expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ImportExpression} expression import expression
	 * @returns {void}
	 */
	/**
	 * Walk import expression.
	 * @param {ImportExpression | number} expression import expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkImportExpression(expression) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(expression);
		if (this._callNode(this.hooks.importCall, id) !== true) {
			this.walkExpression(tree.field(0, Field.source, id));
		}
	}

	/**
	 * Walk call expression.
	 * @overload
	 * @param {number} expression expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk call expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {CallExpression} expression expression
	 * @returns {void}
	 */
	/**
	 * Walk call expression.
	 * @param {CallExpression | number} node expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkCallExpression(node) {
		const id = this._nodeIdOf(node);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const calleeId = tree.field(0, Field.callee, id);
		const calleeType = tree.type(calleeId);
		if (calleeType === NodeType.MemberExpression) {
			const object = tree.field(0, Field.object, calleeId);
			const objectType = tree.type(object);
			if (
				objectType === NodeType.FunctionExpression ||
				objectType === NodeType.ArrowFunctionExpression
			) {
				const property = tree.field(0, Field.property, calleeId);
				const method = tree.flag(Flag.computed, calleeId)
					? ""
					: tree.name(property);
				if (
					(method === "call" || method === "bind") &&
					tree.fieldCount(Field.arguments, id) > 0 &&
					hasOnlyNameParams(tree, object)
				) {
					// (function(...) { }.call/bind(?, ...))
					this._walkIIFENode(object, id, 1, tree.field(0, Field.arguments, id));
					return;
				}
			} else if (objectType === NodeType.ImportExpression) {
				// import("./m").then(m => { ... })
				const property = tree.field(0, Field.property, calleeId);
				if (
					!tree.flag(Flag.computed, calleeId) &&
					tree.type(property) === NodeType.Identifier &&
					tree.name(property) === "then" &&
					this.hooks.importCall.call(asNode(object), asNode(id)) === true
				) {
					return;
				}
			} else if (
				tree.type(this._memberRootNode(calleeId)) === NodeType.CallExpression &&
				this._resolveMemberExpression(
					asNode(calleeId),
					ALLOWED_MEMBER_TYPES_CALL_EXPRESSION
				) === 2
			) {
				const rootInfo = /** @type {string | VariableInfo} */ (
					this._memberRootInfo
				);
				const members = this._members;
				if (
					this._hasHooksForInfo(
						this.hooks.callMemberChainOfCallMemberChain,
						rootInfo
					) &&
					this.callHooksForInfo(
						this.hooks.callMemberChainOfCallMemberChain,
						rootInfo,
						asNode(id),
						this._memberCalleeMembers,
						asNode(/** @type {number} */ (this._memberCall)),
						members,
						memberRangesOfNode(tree, calleeId, members.length)
					) === true
				) {
					return;
				}
			}
		} else if (
			(calleeType === NodeType.FunctionExpression ||
				calleeType === NodeType.ArrowFunctionExpression) &&
			hasOnlyNameParams(tree, calleeId)
		) {
			// (function(...) { }(...))
			this._walkIIFENode(calleeId, id, 0, 0);
			return;
		}
		if (calleeType === NodeType.Identifier && this._evalIdentOwnTaps) {
			const name = tree.name(calleeId);
			if (name !== "undefined" && this._isDefinedPlainVariable(name)) {
				// a defined, untagged callee can only evaluate to the fallthrough
				// result, so no call hooks apply
				this.walkExpression(calleeId);
				this._walkExpressionsNode(id, Field.arguments);
				return;
			}
		}
		const callee = this._evaluateTapsNode(calleeId);
		if (callee !== undefined && callee.isIdentifier()) {
			const rootInfo =
				/** @type {NonNullable<BasicEvaluatedExpression["rootInfo"]>} */
				(callee.rootInfo);
			if (this._hasHooksForInfo(this.hooks.callMemberChain, rootInfo)) {
				const members =
					/** @type {NonNullable<BasicEvaluatedExpression["getMembers"]>} */
					(callee.getMembers)();
				const result1 = this.callHooksForInfo(
					this.hooks.callMemberChain,
					rootInfo,
					asNode(id),
					members,
					callee.getMembersOptionals
						? callee.getMembersOptionals()
						: members.map(RETURN_FALSE),
					callee.getMemberRanges ? callee.getMemberRanges() : []
				);
				if (result1 === true) return;
			}
			const result2 = this._callHooksForInfo1(
				this.hooks.call,
				/** @type {NonNullable<BasicEvaluatedExpression["identifier"]>} */
				(callee.identifier),
				id
			);
			if (result2 === true) return;
		}
		if (calleeType === NodeType.MemberExpression) {
			// because of call context the callee's object walks as an expression
			this.walkExpression(tree.field(0, Field.object, calleeId));
			if (tree.flag(Flag.computed, calleeId)) {
				this.walkExpression(tree.field(0, Field.property, calleeId));
			}
		} else {
			this.walkExpression(calleeId);
		}
		this._walkExpressionsNode(id, Field.arguments);
	}

	/**
	 * Walk member expression.
	 * @overload
	 * @param {number} expression member expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk member expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {MemberExpression} expression member expression
	 * @returns {void}
	 */
	/**
	 * Walk member expression.
	 * @param {MemberExpression | number} expression member expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkMemberExpression(expression) {
		const id = this._nodeIdOf(expression);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const type = this._resolveMemberExpressionNode(
			id,
			ALLOWED_MEMBER_TYPES_ALL
		);
		if (type === 1) {
			// copied out first: a hook may resolve another chain and reuse the slots
			const name = this._memberName;
			const rootInfo = /** @type {string | VariableInfo} */ (
				this._memberRootInfo
			);
			const members = this._members;
			const membersOptionals = this._membersOptionals;
			if (this._callHooksForInfo1(this.hooks.expression, name, id) === true) {
				return;
			}
			if (
				this._hasHooksForInfo(this.hooks.expressionMemberChain, rootInfo) &&
				this.callHooksForInfo(
					this.hooks.expressionMemberChain,
					rootInfo,
					asNode(id),
					members,
					membersOptionals,
					memberRangesOfNode(tree, id, members.length)
				) === true
			) {
				return;
			}
			this._walkMemberChainNode(
				id,
				id,
				name,
				rootInfo,
				members,
				members.length
			);
			return;
		}
		if (type === 2) {
			const call = /** @type {number} */ (this._memberCall);
			const rootInfo = /** @type {string | VariableInfo} */ (
				this._memberRootInfo
			);
			if (
				this._hasHooksForInfo(
					this.hooks.memberChainOfCallMemberChain,
					rootInfo
				) &&
				this.callHooksForInfo(
					this.hooks.memberChainOfCallMemberChain,
					rootInfo,
					asNode(id),
					this._memberCalleeMembers,
					asNode(call),
					this._members,
					memberRangesOfNode(tree, id, this._members.length)
				) === true
			) {
				return;
			}
			// the chain's computed members are literals, so only the call walks
			this.walkExpression(call);
			return;
		}
		this.walkExpression(tree.field(0, Field.object, id));
		if (tree.flag(Flag.computed, id)) {
			this.walkExpression(tree.field(0, Field.property, id));
		}
	}

	/**
	 * Walk member expression with expression name.
	 * @template R
	 * @overload
	 * @param {number} expression member expression, as its node id in the tree walk
	 * @param {string} name name
	 * @param {string | VariableInfo} rootInfo root info
	 * @param {Members} members members
	 * @param {() => R | undefined} onUnhandled on unhandled callback
	 * @returns {void}
	 */
	/**
	 * Walk member expression with expression name.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @template R
	 * @overload
	 * @param {MemberExpression} expression member expression
	 * @param {string} name name
	 * @param {string | VariableInfo} rootInfo root info
	 * @param {Members} members members
	 * @param {() => R | undefined} onUnhandled on unhandled callback
	 * @returns {void}
	 */
	/**
	 * Walk member expression with expression name.
	 * @template R
	 * @param {MemberExpression | number} expression member expression, or its node id in the tree walk
	 * @param {string} name name
	 * @param {string | VariableInfo} rootInfo root info
	 * @param {Members} members members
	 * @param {() => R | undefined} onUnhandled on unhandled callback
	 * @returns {void}
	 */
	walkMemberExpressionWithExpressionName(
		expression,
		name,
		rootInfo,
		members,
		onUnhandled
	) {
		if (typeof expression !== "number") {
			this._walkMemberObjectWithExpressionName(
				expression,
				name,
				rootInfo,
				members,
				onUnhandled
			);
			return;
		}
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = expression;
		const object = tree.field(0, Field.object, id);
		if (tree.type(object) === NodeType.MemberExpression) {
			// A nested MemberExpression keeps its info by calling walkMemberExpression
			// directly. The property comes from `members` rather than the node, which
			// may be a TemplateLiteral and carry neither `.name` nor `.value`.
			const property = members[members.length - 1];
			name = name.slice(0, -property.length - 1);
			members.pop();
			const result = this._callHooksForInfo1(
				this.hooks.expression,
				name,
				object
			);
			if (result === true) return;
			this.walkMemberExpressionWithExpressionName(
				object,
				name,
				rootInfo,
				members,
				onUnhandled
			);
		} else if (!onUnhandled || !onUnhandled()) {
			this.walkExpression(object);
		}
		if (tree.flag(Flag.computed, id)) {
			this.walkExpression(tree.field(0, Field.property, id));
		}
	}

	/**
	 * The ESTree form of `walkMemberExpressionWithExpressionName`, reading the
	 * live object so a plugin's edit to it in `onUnhandled` is walked.
	 * @template R
	 * @param {MemberExpression} expression member expression
	 * @param {string} name name
	 * @param {string | VariableInfo} rootInfo root info
	 * @param {Members} members members
	 * @param {() => R | undefined} onUnhandled on unhandled callback
	 * @returns {void}
	 */
	_walkMemberObjectWithExpressionName(
		expression,
		name,
		rootInfo,
		members,
		onUnhandled
	) {
		if (expression.object.type === "MemberExpression") {
			const property = members[members.length - 1];
			name = name.slice(0, -property.length - 1);
			members.pop();
			const result = this._callHooksForInfo1(
				this.hooks.expression,
				name,
				this._nodeIdOf(expression.object)
			);
			if (result === true) return;
			this._walkMemberObjectWithExpressionName(
				expression.object,
				name,
				rootInfo,
				members,
				onUnhandled
			);
		} else if (!onUnhandled || !onUnhandled()) {
			this.walkExpression(this._nodeIdOf(expression.object));
		}
		if (expression.computed) {
			this.walkExpression(this._nodeIdOf(expression.property));
		}
	}

	/**
	 * Walk this expression.
	 * @overload
	 * @param {number} expression this expression, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk this expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ThisExpression} expression this expression
	 * @returns {void}
	 */
	/**
	 * Walk this expression.
	 * @param {ThisExpression | number} expression this expression, or its node id in the tree walk
	 * @returns {void}
	 */
	walkThisExpression(expression) {
		const id = this._nodeIdOf(expression);
		this._callHooksForName1(this.hooks.expression, "this", id);
	}

	/**
	 * Processes the provided expression.
	 * @overload
	 * @param {number} expression identifier, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Processes the provided expression.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Identifier} expression identifier
	 * @returns {void}
	 */
	/**
	 * Processes the provided expression.
	 * @param {Identifier | number} expression identifier, or its node id in the tree walk
	 * @returns {void}
	 */
	walkIdentifier(expression) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(expression);
		this._callHooksForName1(this.hooks.expression, tree.name(id), id);
	}

	/**
	 * Walk meta property.
	 * @overload
	 * @param {number} metaProperty meta property, as its node id in the tree walk
	 * @returns {void}
	 */
	/**
	 * Walk meta property.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {MetaProperty} metaProperty meta property
	 * @returns {void}
	 */
	/**
	 * Walk meta property.
	 * @param {MetaProperty | number} metaProperty meta property, or its node id in the tree walk
	 * @returns {void}
	 */
	walkMetaProperty(metaProperty) {
		const id = this._nodeIdOf(metaProperty);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		this.hooks.expression
			.for(
				`${tree.name(tree.field(0, Field.meta, id))}.${tree.name(
					tree.field(0, Field.property, id)
				)}`
			)
			.call(asNode(id));
	}

	/**
	 * Call hooks for expression.
	 * @template T
	 * @template R
	 * @param {HooksByName<T, R>} hookMap hooks the should be called
	 * @param {Expression | Super | number} expr expression, or its node id in the tree walk
	 * @param {AsArray<T>} args args for the hook
	 * @returns {R | undefined} result of hook
	 */
	callHooksForExpression(hookMap, expr, ...args) {
		return this.callHooksForExpressionWithFallback(
			hookMap,
			expr,
			undefined,
			undefined,
			...args
		);
	}

	/**
	 * Call hooks for expression with fallback.
	 * @template T
	 * @template R
	 * @param {HooksByName<T, R>} hookMap hooks the should be called
	 * @param {Expression | Super | number} expr expression, or its node id in the tree walk
	 * @param {((name: string, rootInfo: string | ScopeInfo | VariableInfo, getMembers: () => Members) => R) | undefined} fallback callback when variable in not handled by hooks
	 * @param {((result?: string) => R | undefined) | undefined} defined callback when variable is defined
	 * @param {AsArray<T>} args args for the hook
	 * @returns {R | undefined} result of hook
	 */
	callHooksForExpressionWithFallback(
		hookMap,
		expr,
		fallback,
		defined,
		...args
	) {
		const exprName = this.getMemberExpressionInfo(
			expr,
			ALLOWED_MEMBER_TYPES_EXPRESSION
		);
		if (exprName !== undefined) {
			const members = exprName.getMembers();
			return this.callHooksForInfoWithFallback(
				hookMap,
				members.length === 0 ? exprName.rootInfo : exprName.name,
				fallback &&
					((name) => fallback(name, exprName.rootInfo, exprName.getMembers)),
				defined && (() => defined(exprName.name)),
				...args
			);
		}
	}

	/**
	 * Call hooks for name.
	 * @template T
	 * @template R
	 * @param {HooksByName<T, R>} hookMap hooks the should be called
	 * @param {string} name key in map
	 * @param {AsArray<T>} args args for the hook
	 * @returns {R | undefined} result of hook
	 */
	callHooksForName(hookMap, name, ...args) {
		return this._callHooksForInfo(
			hookMap,
			this.getVariableInfo(name),
			undefined,
			undefined,
			args
		);
	}

	/**
	 * Call hooks for info.
	 * @template T
	 * @template R
	 * @param {HooksByName<T, R>} hookMap hooks that should be called
	 * @param {ExportedVariableInfo} info variable info
	 * @param {AsArray<T>} args args for the hook
	 * @returns {R | undefined} result of hook
	 */
	callHooksForInfo(hookMap, info, ...args) {
		return this._callHooksForInfo(hookMap, info, undefined, undefined, args);
	}

	/**
	 * Call hooks for info with fallback.
	 * @template T
	 * @template R
	 * @param {HooksByName<T, R>} hookMap hooks the should be called
	 * @param {ExportedVariableInfo} info variable info
	 * @param {((name: string) => R | undefined) | undefined} fallback callback when variable in not handled by hooks
	 * @param {((result?: string) => R | undefined) | undefined} defined callback when variable is defined
	 * @param {AsArray<T>} args args for the hook
	 * @returns {R | undefined} result of hook
	 */
	callHooksForInfoWithFallback(hookMap, info, fallback, defined, ...args) {
		return this._callHooksForInfo(hookMap, info, fallback, defined, args);
	}

	/**
	 * Shared core for the callHooksFor* helpers. Takes `args` as an already
	 * collected array so the public wrappers each allocate it once instead of
	 * re-collecting it through several rest-parameter layers (hot per identifier).
	 * @template T
	 * @template R
	 * @param {HooksByName<T, R>} hookMap hooks that should be called
	 * @param {ExportedVariableInfo} info variable info
	 * @param {((name: string) => R | undefined) | undefined} fallback callback when variable is not handled by hooks
	 * @param {((result?: string) => R | undefined) | undefined} defined callback when variable is defined
	 * @param {AsArray<T>} args args for the hook
	 * @returns {R | undefined} result of hook
	 */
	_callHooksForInfo(hookMap, info, fallback, defined, args) {
		/** @type {string} */
		let name;
		if (typeof info === "string") {
			name = info;
		} else {
			if (!JavascriptParser.isVariableInfo(info)) {
				if (defined !== undefined) {
					return defined();
				}
				return;
			}
			let tagInfo = info.tagInfo;
			while (tagInfo !== undefined) {
				const hook = hookMap.get(tagInfo.tag);
				if (hook !== undefined) {
					this.currentTagData = tagInfo.data;
					const result = hook.call(...args);
					this.currentTagData = undefined;
					if (result !== undefined) return result;
				}
				tagInfo = tagInfo.next;
			}
			if (!info.isFree() && !info.isTagged()) {
				if (defined !== undefined) {
					// the name `evaluateDefinedIdentifier.for(name)` taps are keyed by
					return defined(info.name);
				}
				return;
			}
			name = /** @type {string} */ (info.name);
		}
		const hook = hookMap.get(name);
		if (hook !== undefined) {
			const result = hook.call(...args);
			if (result !== undefined) return result;
		}
		if (fallback !== undefined) {
			return fallback(name);
		}
	}

	/**
	 * Whether `_callHooksForInfo` would call any hook for this info, so a
	 * caller can skip building the arguments for a name nothing taps.
	 * @template T
	 * @template R
	 * @param {HooksByName<T, R>} hookMap hooks that would be called
	 * @param {ExportedVariableInfo} info variable info
	 * @returns {boolean} true when a hook is registered for the info
	 */
	_hasHooksForInfo(hookMap, info) {
		if (typeof info === "string") return hookMap.get(info) !== undefined;
		if (!JavascriptParser.isVariableInfo(info)) return false;
		let tagInfo = info.tagInfo;
		while (tagInfo !== undefined) {
			if (hookMap.get(tagInfo.tag) !== undefined) return true;
			tagInfo = tagInfo.next;
		}
		if (!info.isFree() && !info.isTagged()) return false;
		return hookMap.get(/** @type {string} */ (info.name)) !== undefined;
	}

	/**
	 * Call hooks for name with fallback.
	 * @template T
	 * @template R
	 * @param {HooksByName<T, R>} hookMap hooks the should be called
	 * @param {string} name key in map
	 * @param {((value: string) => R | undefined) | undefined} fallback callback when variable in not handled by hooks
	 * @param {(() => R) | undefined} defined callback when variable is defined
	 * @param {AsArray<T>} args args for the hook
	 * @returns {R | undefined} result of hook
	 */
	callHooksForNameWithFallback(hookMap, name, fallback, defined, ...args) {
		return this._callHooksForInfo(
			hookMap,
			this.getVariableInfo(name),
			fallback,
			defined,
			args
		);
	}

	/**
	 * Single-argument twin of `callHooksForName` (must stay in sync with
	 * `_callHooksForInfo`): every internal dispatch passes exactly one hook
	 * argument, so this skips the rest-array collection and spread call the
	 * generic path pays per identifier.
	 * @template T
	 * @template R
	 * @param {HooksByName<T, R>} hookMap hooks that should be called
	 * @param {string} name key in map
	 * @param {AsArray<T>[0] | number} arg the single hook argument, or the node of the tree it stands for
	 * @returns {R | undefined} result of hook
	 */
	_callHooksForName1(hookMap, name, arg) {
		return this._callHooksForInfo1(hookMap, this.getVariableInfo(name), arg);
	}

	/**
	 * Single-argument twin of `callHooksForInfo` (must stay in sync with
	 * `_callHooksForInfo`), for the hot dispatch sites that pass one argument
	 * and no fallback/defined callbacks.
	 * @template T
	 * @template R
	 * @param {HooksByName<T, R>} hookMap hooks that should be called
	 * @param {ExportedVariableInfo} info variable info
	 * @param {AsArray<T>[0] | number} arg the single hook argument, or the node of the tree it stands for
	 * @returns {R | undefined} result of hook
	 */
	_callHooksForInfo1(hookMap, info, arg) {
		/** @type {string} */
		let name;
		if (typeof info === "string") {
			name = info;
		} else {
			if (!JavascriptParser.isVariableInfo(info)) {
				return;
			}
			let tagInfo = info.tagInfo;
			while (tagInfo !== undefined) {
				const hook =
					/** @type {SyncBailHook<[AsArray<T>[0]], R> | undefined} */
					(hookMap.get(tagInfo.tag));
				if (hook !== undefined) {
					this.currentTagData = tagInfo.data;
					const result = hook.call(arg);
					this.currentTagData = undefined;
					if (result !== undefined) return result;
				}
				tagInfo = tagInfo.next;
			}
			if (!info.isFree() && !info.isTagged()) {
				return;
			}
			name = /** @type {string} */ (info.name);
		}
		const hook =
			/** @type {SyncBailHook<[AsArray<T>[0]], R> | undefined} */
			(hookMap.get(name));
		if (hook !== undefined) {
			const result = hook.call(arg);
			if (result !== undefined) return result;
		}
	}

	/**
	 * Processes the provided param.
	 * @deprecated
	 * @param {(string | Pattern | Property | number)[]} params scope params, a pattern also as its node id in the tree walk
	 * @param {() => void} fn inner function
	 * @returns {void}
	 */
	inScope(params, fn) {
		const oldScope = this.scope;
		this.scope = {
			topLevelScope: oldScope.topLevelScope,
			inTry: false,
			inBranch: oldScope.inBranch,
			inShorthand: false,
			inTaggedTemplateTag: false,
			deleteOperand: 0,
			isStrict: oldScope.isStrict,
			isAsmJs: oldScope.isAsmJs,
			terminated: undefined,
			definitions: oldScope.definitions.createChild()
		};

		this.undefineVariable("this");

		this.enterPatterns(params, this._defineVariable);

		fn();

		this.scope = oldScope;
	}

	/**
	 * Processes the provided has thi.
	 * @overload
	 * @param {boolean} hasThis true, when this is defined
	 * @param {number[]} params scope params, as node ids in the tree walk
	 * @param {() => void} fn inner function
	 * @returns {void}
	 */
	/**
	 * Processes the provided has thi.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {boolean} hasThis true, when this is defined
	 * @param {Identifier[]} params scope params
	 * @param {() => void} fn inner function
	 * @returns {void}
	 */
	/**
	 * Processes the provided has thi.
	 * @param {boolean} hasThis true, when this is defined
	 * @param {(Identifier | number)[]} params scope params, each also as its node id in the tree walk
	 * @param {() => void} fn inner function
	 * @returns {void}
	 */
	inClassScope(hasThis, params, fn) {
		const oldScope = this.scope;
		this.scope = {
			topLevelScope: oldScope.topLevelScope,
			inTry: false,
			inBranch: true,
			inShorthand: false,
			inTaggedTemplateTag: false,
			deleteOperand: 0,
			isStrict: oldScope.isStrict,
			isAsmJs: oldScope.isAsmJs,
			terminated: undefined,
			definitions: oldScope.definitions.createChild()
		};

		if (hasThis) {
			this.undefineVariable("this");
		}

		this.enterPatterns(params, this._defineVariable);

		fn();

		this.scope = oldScope;
	}

	/**
	 * Processes the provided has thi.
	 * @param {boolean} hasThis true, when this is defined
	 * @param {(Pattern | string | number)[]} params scope params, a pattern also as its node id in the tree walk
	 * @param {() => void} fn inner function
	 * @returns {void}
	 */
	inFunctionScope(hasThis, params, fn) {
		const oldScope = this._enterFunctionScope(hasThis, params);
		// as in walkFunctionExpression / walkArrowFunctionExpression
		this.scope.topLevelScope =
			!hasThis && oldScope.topLevelScope ? "arrow" : false;
		fn();
		this.scope = oldScope;
	}

	/**
	 * Processes the provided fn.
	 * @param {() => void} fn inner function
	 * @param {boolean} inExecutedPath executed state
	 * @returns {void}
	 */
	inBlockScope(fn, inExecutedPath = false) {
		const oldScope = this._enterBlockScope();
		fn();
		this._exitBlockScope(oldScope, inExecutedPath);
	}

	/**
	 * Enters a fresh block scope: the closure-free core of `inBlockScope`, used
	 * directly by the internal walkers so each block does not allocate a
	 * closure and context. Pass the returned scope to `_exitBlockScope`.
	 * @returns {ScopeInfo} the previous scope
	 */
	_enterBlockScope() {
		const oldScope = this.scope;
		this.scope = {
			topLevelScope: oldScope.topLevelScope,
			inTry: oldScope.inTry,
			inBranch: oldScope.inBranch,
			inShorthand: false,
			inTaggedTemplateTag: false,
			deleteOperand: 0,
			isStrict: oldScope.isStrict,
			isAsmJs: oldScope.isAsmJs,
			terminated: oldScope.terminated,
			definitions: oldScope.definitions.createChild()
		};
		return oldScope;
	}

	/**
	 * Leaves a block scope entered with `_enterBlockScope`.
	 * @param {ScopeInfo} oldScope scope returned by `_enterBlockScope`
	 * @param {boolean} inExecutedPath whether termination propagates to the outer scope
	 * @returns {void}
	 */
	_exitBlockScope(oldScope, inExecutedPath) {
		const terminated = this.scope.terminated;
		if (inExecutedPath && terminated) {
			oldScope.terminated = terminated;
		}
		this.scope = oldScope;
	}

	/**
	 * Enters a fresh function scope: the closure-free core of `inFunctionScope`,
	 * used directly by the internal walkers. Restore `this.scope` to the
	 * returned scope when leaving.
	 * @param {boolean} hasThis true, when this is defined
	 * @param {(Pattern | string | number)[]} params scope params, a pattern also as its node id in the tree walk
	 * @returns {ScopeInfo} the previous scope
	 */
	_enterFunctionScope(hasThis, params) {
		const oldScope = this._openFunctionScope(hasThis);
		this.enterPatterns(params, this._defineVariable);
		return oldScope;
	}

	/**
	 * Opens a function's scope, its parameters not yet defined in it.
	 * @param {boolean} hasThis whether the function has its own `this`
	 * @returns {ScopeInfo} the scope it replaces
	 */
	_openFunctionScope(hasThis) {
		const oldScope = this.scope;
		this.scope = {
			topLevelScope: oldScope.topLevelScope,
			inTry: false,
			inBranch: oldScope.inBranch,
			inShorthand: false,
			inTaggedTemplateTag: false,
			deleteOperand: 0,
			isStrict: oldScope.isStrict,
			isAsmJs: oldScope.isAsmJs,
			terminated: undefined,
			definitions: oldScope.definitions.createChild()
		};
		if (hasThis) {
			this.undefineVariable("this");
		}
		return oldScope;
	}

	/**
	 * The directive a statement spells, or `undefined` when it is not one.
	 * @overload
	 * @param {number} statement statement, as its node id in the tree walk
	 * @returns {string | undefined} the spelling between the quotes
	 */
	/**
	 * The directive a statement spells, or `undefined` when it is not one. An
	 * AST webpack did not parse may leave the metadata off a directive, so the
	 * spelling is recovered from the literal itself there.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Directive | Statement | ModuleDeclaration} statement statement
	 * @returns {string | undefined} the spelling between the quotes
	 */
	/**
	 * The directive a statement spells, or `undefined` when it is not one.
	 * @param {Directive | Statement | ModuleDeclaration | number} statement statement, or its node id in the tree walk
	 * @returns {string | undefined} the spelling between the quotes
	 */
	getDirective(statement) {
		if (typeof statement === "number") {
			const tree = /** @type {SyntaxTree} */ (this._tree);
			if (tree.type(statement) !== NodeType.ExpressionStatement) return;
			const directive = tree.textOf(Part.directive, statement);
			return directive === null ? undefined : directive;
		}
		if (statement.type !== "ExpressionStatement") return undefined;
		const directive = /** @type {Directive} */ (statement).directive;
		if (directive !== undefined || this._hasParserRecord) return directive;
		const expression = statement.expression;
		if (expression.type !== "Literal" || typeof expression.value !== "string") {
			return undefined;
		}
		// a parenthesized string is an expression rather than a directive, and
		// only the statement says so - the literal starts inside the parentheses
		if (
			statement.range !== undefined &&
			expression.range !== undefined &&
			statement.range[0] !== expression.range[0]
		) {
			return undefined;
		}
		// the raw text keeps an escape unexpanded, which is what separates a
		// directive from a string that merely reads like one
		return expression.raw === undefined
			? expression.value
			: expression.raw.slice(1, -1);
	}

	/**
	 * Processes the provided statement.
	 * @overload
	 * @param {number[]} statements statements, as node ids in the tree walk
	 * @returns {void}
	 */
	/**
	 * Processes the provided statement.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {(Directive | Statement | ModuleDeclaration)[]} statements statements
	 * @returns {void}
	 */
	/**
	 * Processes the provided statement.
	 * @param {(Directive | Statement | ModuleDeclaration | number)[]} statements statements, each also as its node id in the tree walk
	 * @returns {void}
	 */
	detectMode(statements) {
		if (statements.length === 0) return;
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const first = this._nodeIdOf(statements[0]);
		if (tree.type(first) !== NodeType.ExpressionStatement) return;
		const expression = tree.field(0, Field.expression, first);
		if (tree.type(expression) !== NodeType.Literal) return;
		if (tree.value(expression) === "use asm") this.scope.isAsmJs = true;
		for (const statement of statements) {
			const directive = tree.textOf(Part.directive, this._nodeIdOf(statement));
			if (directive === null) break;
			if (directive === "use strict") {
				this.scope.isStrict = true;
				break;
			}
		}
	}

	/**
	 * `detectMode` for the statements of a program or function body of the
	 * tree, by id.
	 * @param {number} owner the program or the body
	 * @returns {void}
	 */
	_detectModeNode(owner) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const first = tree.field(0, Field.body, owner);
		if (
			first === 0 ||
			tree.type(first) !== NodeType.ExpressionStatement ||
			tree.type(tree.field(0, Field.expression, first)) !== NodeType.Literal
		) {
			return;
		}
		if (tree.value(tree.field(0, Field.expression, first)) === "use asm") {
			this.scope.isAsmJs = true;
		}
		// the tree marks each directive of the prologue, as `getDirective` reads it
		const count = tree.fieldCount(Field.body, owner);
		for (let i = 0; i < count; i++) {
			const directive = tree.textOf(
				Part.directive,
				tree.field(i, Field.body, owner)
			);
			if (directive === null) break;
			if (directive === "use strict") {
				this.scope.isStrict = true;
				break;
			}
		}
	}

	/**
	 * Processes the provided pattern.
	 * @param {(string | Pattern | Property | number)[]} patterns patterns, a pattern also as its node id in the tree walk
	 * @param {OnIdentString} onIdent on ident callback
	 */
	enterPatterns(patterns, onIdent) {
		for (let i = 0, len = patterns.length; i < len; i++) {
			const pattern = patterns[i];
			if (typeof pattern === "number") {
				this._enterPatternNode(pattern, onIdent);
			} else if (typeof pattern !== "string") {
				this.enterPattern(pattern, onIdent);
			} else if (pattern) {
				onIdent(pattern);
			}
		}
	}

	/**
	 * `enterPattern` for a pattern of the tree, by id: `onIdent` gets each
	 * bound name and its identifier's id.
	 * @param {number} pattern the pattern or property, `0` for none
	 * @param {(name: string, ident: number) => void} onIdent callback
	 * @returns {void}
	 */
	_enterPatternNode(pattern, onIdent) {
		if (pattern === 0) return;
		const tree = /** @type {SyntaxTree} */ (this._tree);
		switch (tree.type(pattern)) {
			case NodeType.Identifier: {
				const name = tree.name(pattern);
				if (!this._callHooksForName1(this.hooks.pattern, name, pattern)) {
					onIdent(name, pattern);
				}
				break;
			}
			case NodeType.ObjectPattern: {
				const count = tree.fieldCount(Field.properties, pattern);
				for (let i = 0; i < count; i++) {
					this._enterPatternNode(
						tree.field(i, Field.properties, pattern),
						onIdent
					);
				}
				break;
			}
			case NodeType.Property: {
				const value = tree.field(0, Field.value, pattern);
				if (
					tree.flag(Flag.shorthand, pattern) &&
					tree.type(value) === NodeType.Identifier
				) {
					this.scope.inShorthand = tree.name(value);
					this._enterPatternNode(value, onIdent);
					this.scope.inShorthand = false;
				} else {
					this._enterPatternNode(value, onIdent);
				}
				break;
			}
			case NodeType.ArrayPattern: {
				const count = tree.fieldCount(Field.elements, pattern);
				for (let i = 0; i < count; i++) {
					this._enterPatternNode(
						tree.field(i, Field.elements, pattern),
						onIdent
					);
				}
				break;
			}
			case NodeType.AssignmentPattern:
				this._enterPatternNode(tree.field(0, Field.left, pattern), onIdent);
				break;
			case NodeType.RestElement:
				this._enterPatternNode(tree.field(0, Field.argument, pattern), onIdent);
				break;
		}
	}

	/**
	 * Processes the provided pattern, by id in the tree walk.
	 * @overload
	 * @param {number} pattern the pattern or property, `0` for none
	 * @param {(name: string, ident: number) => void} onIdent callback, getting each name and its identifier's id
	 * @returns {void}
	 */
	/**
	 * Processes the provided pattern.
	 * @overload
	 * @param {Pattern | Property} pattern pattern
	 * @param {OnIdent} onIdent on ident callback
	 * @returns {void}
	 */
	/**
	 * Processes the provided pattern.
	 * @param {Pattern | Property | number} pattern pattern, or its id in the tree walk
	 * @param {OnIdent | ((name: string, ident: number) => void)} onIdent on ident callback
	 * @returns {void}
	 */
	enterPattern(pattern, onIdent) {
		if (typeof pattern === "number") {
			this._enterPatternNode(
				pattern,
				/** @type {(name: string, ident: number) => void} */ (onIdent)
			);
			return;
		}
		if (!pattern) return;
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const onIdentObject = /** @type {OnIdent} */ (onIdent);
		// a caller handing objects gets the identifiers' objects back
		this._enterPatternNode(this._nodeIdOf(pattern), (name, ident) =>
			onIdentObject(name, /** @type {Identifier} */ (tree.estree(ident)))
		);
	}

	/**
	 * Processes the provided pattern.
	 * @overload
	 * @param {number} pattern identifier pattern, as its node id in the tree walk
	 * @param {(name: string, ident: number) => void} onIdent callback, getting each name and its identifier's id
	 * @returns {void}
	 */
	/**
	 * Processes the provided pattern.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Identifier} pattern identifier pattern
	 * @param {OnIdent} onIdent callback
	 * @returns {void}
	 */
	/**
	 * Processes the provided pattern.
	 * @param {Identifier | number} pattern identifier pattern, or its node id in the tree walk
	 * @param {OnIdent | ((name: string, ident: number) => void)} onIdent callback
	 * @returns {void}
	 */
	enterIdentifier(pattern, onIdent) {
		this.enterPattern(
			/** @type {Pattern} */ (pattern),
			/** @type {OnIdent} */ (onIdent)
		);
	}

	/**
	 * Enter object pattern.
	 * @overload
	 * @param {number} pattern object pattern, as its node id in the tree walk
	 * @param {(name: string, ident: number) => void} onIdent callback, getting each name and its identifier's id
	 * @returns {void}
	 */
	/**
	 * Enter object pattern.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ObjectPattern} pattern object pattern
	 * @param {OnIdent} onIdent callback
	 * @returns {void}
	 */
	/**
	 * Enter object pattern.
	 * @param {ObjectPattern | number} pattern object pattern, or its node id in the tree walk
	 * @param {OnIdent | ((name: string, ident: number) => void)} onIdent callback
	 * @returns {void}
	 */
	enterObjectPattern(pattern, onIdent) {
		this.enterPattern(
			/** @type {Pattern} */ (pattern),
			/** @type {OnIdent} */ (onIdent)
		);
	}

	/**
	 * Enter array pattern.
	 * @overload
	 * @param {number} pattern object pattern, as its node id in the tree walk
	 * @param {(name: string, ident: number) => void} onIdent callback, getting each name and its identifier's id
	 * @returns {void}
	 */
	/**
	 * Enter array pattern.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {ArrayPattern} pattern object pattern
	 * @param {OnIdent} onIdent callback
	 * @returns {void}
	 */
	/**
	 * Enter array pattern.
	 * @param {ArrayPattern | number} pattern object pattern, or its node id in the tree walk
	 * @param {OnIdent | ((name: string, ident: number) => void)} onIdent callback
	 * @returns {void}
	 */
	enterArrayPattern(pattern, onIdent) {
		this.enterPattern(
			/** @type {Pattern} */ (pattern),
			/** @type {OnIdent} */ (onIdent)
		);
	}

	/**
	 * Enter rest element.
	 * @overload
	 * @param {number} pattern object pattern, as its node id in the tree walk
	 * @param {(name: string, ident: number) => void} onIdent callback, getting each name and its identifier's id
	 * @returns {void}
	 */
	/**
	 * Enter rest element.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {RestElement} pattern object pattern
	 * @param {OnIdent} onIdent callback
	 * @returns {void}
	 */
	/**
	 * Enter rest element.
	 * @param {RestElement | number} pattern object pattern, or its node id in the tree walk
	 * @param {OnIdent | ((name: string, ident: number) => void)} onIdent callback
	 * @returns {void}
	 */
	enterRestElement(pattern, onIdent) {
		this.enterPattern(
			/** @type {Pattern} */ (pattern),
			/** @type {OnIdent} */ (onIdent)
		);
	}

	/**
	 * Enter assignment pattern.
	 * @overload
	 * @param {number} pattern object pattern, as its node id in the tree walk
	 * @param {(name: string, ident: number) => void} onIdent callback, getting each name and its identifier's id
	 * @returns {void}
	 */
	/**
	 * Enter assignment pattern.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {AssignmentPattern} pattern object pattern
	 * @param {OnIdent} onIdent callback
	 * @returns {void}
	 */
	/**
	 * Enter assignment pattern.
	 * @param {AssignmentPattern | number} pattern object pattern, or its node id in the tree walk
	 * @param {OnIdent | ((name: string, ident: number) => void)} onIdent callback
	 * @returns {void}
	 */
	enterAssignmentPattern(pattern, onIdent) {
		this.enterPattern(
			/** @type {Pattern} */ (pattern),
			/** @type {OnIdent} */ (onIdent)
		);
	}

	/**
	 * Evaluate expression.
	 * @param {Expression | SpreadElement | PrivateIdentifier | Super | number} expression expression node, or its id
	 * @returns {BasicEvaluatedExpression} evaluation result
	 */
	evaluateExpression(expression) {
		if (this._tree !== undefined) {
			return this._evaluateNode(this._nodeIdOf(expression));
		}
		// outside a parse, an object is read through a tree of its own
		const { tree, program } = syntaxTreeOfEstree(
			/** @type {Node} */ (expression),
			""
		);
		tree.lazyEstree(0);
		try {
			return this._evaluateIn(tree, program);
		} finally {
			tree.release();
		}
	}

	/**
	 * A child of a node to evaluate or walk, as its id, which stands for the
	 * child the ESTree property `key` names.
	 * @template {Node} N
	 * @template {keyof N} K
	 * @param {N | number} node the node, or its id
	 * @param {number} field the child's `Field`
	 * @param {K} key the child's ESTree property
	 * @returns {number} the child's id, `0` for none
	 */
	_childOf(node, field, key) {
		return /** @type {SyntaxTree} */ (this._tree).field(
			0,
			field,
			this._nodeIdOf(node)
		);
	}

	/**
	 * The children in a list field of a node to evaluate, as their ids, which
	 * stand for the children the ESTree property `key` names.
	 * @template {Node} N
	 * @template {keyof N} K
	 * @param {N | number} node the node, or its id
	 * @param {number} field the list's `Field`
	 * @param {K} key the list's ESTree property
	 * @returns {number[]} the children's ids
	 */
	_childrenOf(node, field, key) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const id = this._nodeIdOf(node);
		const count = tree.fieldCount(field, id);
		/** @type {number[]} */
		const children = [];
		for (let i = 0; i < count; i++) {
			children.push(tree.field(i, field, id));
		}
		return children;
	}

	/**
	 * Whether a child, or the id `_childOf` stands for it with, is a spread.
	 * @param {Expression | SpreadElement | number} node the child
	 * @returns {boolean} true for a spread element
	 */
	_isSpread(node) {
		return (
			/** @type {SyntaxTree} */ (this._tree).type(this._nodeIdOf(node)) ===
			NodeType.SpreadElement
		);
	}

	/**
	 * @param {Expression | Super | number} node a link of a chain, or its id in the tree
	 * @returns {boolean} whether it is an optional link
	 */
	_isOptional(node) {
		return /** @type {SyntaxTree} */ (this._tree).flag(
			Flag.optional,
			this._nodeIdOf(node)
		);
	}

	/**
	 * @param {Node | number} node a node, or its id in the tree
	 * @returns {Range} its range
	 */
	_rangeOf(node) {
		return /** @type {SyntaxTree} */ (this._tree).range(this._nodeIdOf(node));
	}

	/**
	 * @param {Node | number} node an operator's node, or its id in the tree
	 * @returns {string} its operator
	 */
	_operatorOf(node) {
		return /** @type {string} */ (
			/** @type {SyntaxTree} */ (this._tree).textOf(
				Part.operator,
				this._nodeIdOf(node)
			)
		);
	}

	/**
	 * `evaluateExpression` for a node of the tree, by id: its `evaluate` hook
	 * gets the id, which a tap without `path` reads as the node's object.
	 * @param {number} id the expression
	 * @returns {BasicEvaluatedExpression} the evaluation
	 */
	_evaluateNode(id) {
		return (
			this._evaluateTapsNode(id) ||
			new BasicEvaluatedExpression().setNode(
				/** @type {SyntaxTree} */ (this._tree),
				id
			)
		);
	}

	/**
	 * What the `evaluate` taps make of a node of the tree, without the unknown
	 * result `_evaluateNode` builds when none answers.
	 * @param {number} id the expression
	 * @returns {BasicEvaluatedExpression | undefined} the taps' result
	 */
	_evaluateTapsNode(id) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		try {
			const hook = this.hooks.evaluate.get(NODE_TYPE_NAMES[tree.type(id)]);
			if (hook !== undefined) {
				const result = hook.call(asNode(id));
				if (result !== undefined && result !== null) {
					result.setNode(tree, id);
					return result;
				}
			}
		} catch (err) {
			// eslint-disable-next-line no-console
			console.warn(err);
			// ignore error
		}
	}

	/**
	 * Returns parsed string.
	 * @overload
	 * @param {number} expression expression, as its node id in the tree walk
	 * @returns {string} parsed string
	 */
	/**
	 * Returns parsed string.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Expression} expression expression
	 * @returns {string} parsed string
	 */
	/**
	 * Returns parsed string.
	 * @param {Expression | number} expression expression, or its node id in the tree walk
	 * @returns {string} parsed string
	 */
	parseString(expression) {
		if (typeof expression === "number") {
			return this._parseStringNode(expression);
		}
		switch (expression.type) {
			case "BinaryExpression":
				if (expression.operator === "+") {
					return (
						this.parseString(/** @type {Expression} */ (expression.left)) +
						this.parseString(expression.right)
					);
				}
				break;
			case "Literal":
				return String(expression.value);
		}
		throw new Error(
			`${expression.type} is not supported as parameter for require`
		);
	}

	/**
	 * `parseString` for a node of the tree, by id.
	 * @param {number} id the expression
	 * @returns {string} parsed string
	 */
	_parseStringNode(id) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const type = tree.type(id);
		if (type === NodeType.Literal) return String(tree.value(id));
		if (type === NodeType.BinaryExpression && this._operatorOf(id) === "+") {
			return (
				this._parseStringNode(tree.field(0, Field.left, id)) +
				this._parseStringNode(tree.field(0, Field.right, id))
			);
		}
		throw new Error(
			`${NODE_TYPE_NAMES[type]} is not supported as parameter for require`
		);
	}

	/** @typedef {{ range?: Range, value: string, code: boolean, conditional: false | CalculatedStringResult[] }} CalculatedStringResult */

	/**
	 * Parses calculated string.
	 * @overload
	 * @param {number} expression expression, as its node id in the tree walk
	 * @returns {CalculatedStringResult} result
	 */
	/**
	 * Parses calculated string.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Expression} expression expression
	 * @returns {CalculatedStringResult} result
	 */
	/**
	 * Parses calculated string.
	 * @param {Expression | number} expression expression, or its node id in the tree walk
	 * @returns {CalculatedStringResult} result
	 */
	parseCalculatedString(expression) {
		if (typeof expression === "number") {
			return this._parseCalculatedStringNode(expression);
		}
		switch (expression.type) {
			case "BinaryExpression":
				if (expression.operator === "+") {
					const left = this.parseCalculatedString(
						/** @type {Expression} */
						(expression.left)
					);
					const right = this.parseCalculatedString(expression.right);
					if (left.code) {
						return {
							range: left.range,
							value: left.value,
							code: true,
							conditional: false
						};
					} else if (right.code) {
						return {
							range: [
								/** @type {Range} */
								(left.range)[0],
								right.range
									? right.range[1]
									: /** @type {Range} */ (left.range)[1]
							],
							value: left.value + right.value,
							code: true,
							conditional: false
						};
					}
					return {
						range: [
							/** @type {Range} */
							(left.range)[0],
							/** @type {Range} */
							(right.range)[1]
						],
						value: left.value + right.value,
						code: false,
						conditional: false
					};
				}
				break;
			case "ConditionalExpression": {
				const consequent = this.parseCalculatedString(expression.consequent);
				const alternate = this.parseCalculatedString(expression.alternate);
				/** @type {CalculatedStringResult[]} */
				const items = [];
				if (consequent.conditional) {
					items.push(...consequent.conditional);
				} else if (!consequent.code) {
					items.push(consequent);
				} else {
					break;
				}
				if (alternate.conditional) {
					items.push(...alternate.conditional);
				} else if (!alternate.code) {
					items.push(alternate);
				} else {
					break;
				}
				return {
					range: undefined,
					value: "",
					code: true,
					conditional: items
				};
			}
			case "Literal":
				return {
					range: expression.range,
					value: String(expression.value),
					code: false,
					conditional: false
				};
		}
		return {
			range: undefined,
			value: "",
			code: true,
			conditional: false
		};
	}

	/**
	 * `parseCalculatedString` for a node of the tree, by id.
	 * @param {number} id the expression
	 * @returns {CalculatedStringResult} result
	 */
	_parseCalculatedStringNode(id) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		switch (tree.type(id)) {
			case NodeType.BinaryExpression: {
				if (this._operatorOf(id) !== "+") break;
				const left = this._parseCalculatedStringNode(
					tree.field(0, Field.left, id)
				);
				const right = this._parseCalculatedStringNode(
					tree.field(0, Field.right, id)
				);
				const leftRange = /** @type {Range} */ (left.range);
				if (left.code) {
					return {
						range: leftRange,
						value: left.value,
						code: true,
						conditional: false
					};
				}
				return {
					range: [leftRange[0], right.range ? right.range[1] : leftRange[1]],
					value: left.value + right.value,
					code: right.code,
					conditional: false
				};
			}
			case NodeType.ConditionalExpression: {
				/** @type {CalculatedStringResult[]} */
				const items = [];
				for (const field of [Field.consequent, Field.alternate]) {
					const branch = this._parseCalculatedStringNode(
						tree.field(0, field, id)
					);
					if (branch.conditional) {
						items.push(...branch.conditional);
					} else if (!branch.code) {
						items.push(branch);
					} else {
						return codeStringResult();
					}
				}
				return { range: undefined, value: "", code: true, conditional: items };
			}
			case NodeType.Literal:
				return {
					range: tree.range(id),
					value: String(tree.value(id)),
					code: false,
					conditional: false
				};
		}
		return codeStringResult();
	}

	/**
	 * Whether this parser reads its source as text.
	 * @returns {boolean} true, the source is read as text
	 */
	readsText() {
		return true;
	}

	/**
	 * Parses the provided source and updates the parser state.
	 * @param {string | Buffer | PreparsedAst} source the source to parse
	 * @param {JavascriptParserState} state the parser state
	 * @returns {JavascriptParserState} the parser state
	 */
	parse(source, state) {
		const outerTree = this._tree;
		const outerAppended = this._appendedNodes;
		const outerPureTreeContext = this._pureTreeContext;
		const outerProgramNode = this._programNode;
		const outerTopLevelBindings = this._topLevelBindings;
		const outerDestructuringNodes = this._destructuringNodes;
		const outerScope = this.scope;
		const outerState = this.state;
		const outerComments = this.comments;
		const outerSemicolons = this.semicolons;
		const outerStatementPath = this._statementPath;
		const outerPrevStatement = this._prevStatement;
		const outerStrictInModuleOutput = this._strictInModuleOutput;
		const outerSource = this._source;
		const outerLocConverter = this._locConverter;
		const outerWriteTarget = this._writeTarget;
		this._appendedNodes = undefined;
		this._writeTarget = 0;
		try {
			return this._parseAndWalk(source, state);
		} finally {
			this._writeTarget = outerWriteTarget;
			this._tree = outerTree;
			this._appendedNodes = outerAppended;
			this._pureTreeContext = outerPureTreeContext;
			this._programNode = outerProgramNode;
			this._topLevelBindings = outerTopLevelBindings;
			this._destructuringNodes = outerDestructuringNodes;
			this.scope = outerScope;
			this.state = outerState;
			this.comments = outerComments;
			this.semicolons = outerSemicolons;
			this._statementPath = outerStatementPath;
			this._prevStatement = outerPrevStatement;
			this._strictInModuleOutput = outerStrictInModuleOutput;
			// release - these retain the whole source string
			this._source = outerSource;
			this._locConverter = outerLocConverter;
		}
	}

	/**
	 * Where a parse of this module collects the TypeScript it skips: a list
	 * for a TypeScript module read with the `typescript` option, else none.
	 * @param {ParserState} state the parser state
	 * @returns {number[] | undefined} an empty list for a TypeScript module
	 */
	_typeRangesFor(state) {
		if (this.options.typescript !== true) return undefined;
		const module = state.module;
		if (!module || !getBlankTypeScript().isTypeScriptModule(module)) {
			return undefined;
		}
		return [];
	}

	/**
	 * `parse` without letting go of the path's view, which `parse` does.
	 * @param {string | Buffer | PreparsedAst} source the source to parse
	 * @param {JavascriptParserState} state the parser state
	 * @returns {JavascriptParserState} the parser state
	 */
	_parseAndWalk(source, state) {
		if (source === null) {
			throw new Error("source must not be null");
		}

		if (Buffer.isBuffer(source)) {
			source = source.toString("utf8");
			// Keep `state.source` as a string so downstream walkers can read
			// the original text without re-decoding the Buffer on every use.
			state.source = source;
		}
		if (
			typeof source === "string" &&
			state.module &&
			state.compilation &&
			state.compilation.options.output.module
		) {
			// The generator escapes these in the module's own text; this spares it
			// reading that text again where there are none.
			state.module.buildInfo.reservedNames =
				source.includes(RESERVED_NAME_PREFIX);
		}

		/** @type {Program} */
		let ast;
		/** @type {Comment[]} */
		let comments;

		/** @type {SyntaxTree | undefined} */
		let tree;
		// the program's node in the tree walk, which hooks get in place of `ast`
		let root = 0;
		/** @type {InstanceType<typeof ScopeLog> | undefined} */
		let buildScopeLog;
		// concatenation reads the build's scopes rather than parsing
		// generated code again
		if (
			state.compilation !== undefined &&
			readsBuildScopes(state.compilation)
		) {
			buildScopeLog = freeBuildScopeLog || new ScopeLog();
			freeBuildScopeLog = undefined;
		}
		if (
			typeof source === "object" ||
			typeof this.options.parse === "function"
		) {
			if (typeof source === "object") {
				const preparsed =
					/** @type {KnownPreparsedAsts["javascript"]} */
					(source);
				ast = /** @type {Program} */ (preparsed);
				comments = /** @type {Comment[]} */ (preparsed.comments);
			} else {
				const typeRanges = this._typeRangesFor(state);
				if (typeRanges !== undefined) {
					// a custom parse reads JavaScript, so it is handed the source
					// with its types blanked, as the generated code is
					try {
						parseProgram(source, 0, {
							sourceType: this.sourceType,
							allowReturnOutsideFunction: this.sourceType === "script",
							importPhases: this.options.importPhases === true,
							typescript: true,
							typeRanges
						});
					} catch (error) {
						throw getBlankTypeScript().addTsxLoaderHint(
							/** @type {Module} */ (state.module),
							/** @type {Error} */ (error)
						);
					}
					// only the ranges are needed: the parser's state lets go of the tree
					/** @type {SyntaxTree} */ (takeParsedTree()).release();
					if (typeRanges.length > 0) {
						source = getBlankTypeScript().blankTypeScript(source, typeRanges);
						state.source = source;
						state.module.buildInfo.typeScriptRanges = typeRanges;
					}
				}
				({ ast, comments } = JavascriptParser._parse(
					source,
					{
						sourceType: this.sourceType,
						// line/column locations are derived from node offsets via
						// getLocation - parsers never need to track them
						locations: false,
						ranges: true,
						comments: true,
						importPhases: this.options.importPhases === true
					},
					// a text source reaches here only with a custom `parse` function
					/** @type {ParseFunction} */ (this.options.parse)
				));
			}
			const text =
				typeof source === "string"
					? source
					: typeof state.source === "string"
						? state.source
						: "";
			({ tree, program: root } = JavascriptParser._treeOfAst(ast, text));
			if (buildScopeLog !== undefined) {
				// no parse logged this tree, so a walk does
				readParsedTree(tree, text);
				getScopeAnalyzer().logScopes(root, buildScopeLog);
			}
		} else {
			const typeRanges = this._typeRangesFor(state);
			try {
				({
					program: root,
					comments,
					tree
				} = JavascriptParser._parseTree(
					source,
					this.sourceType,
					this.options.importPhases === true,
					typeRanges,
					buildScopeLog
				));
			} catch (error) {
				if (typeRanges === undefined) {
					throw /** @type {Error} */ (error);
				}
				throw getBlankTypeScript().addTsxLoaderHint(
					/** @type {Module} */ (state.module),
					/** @type {Error} */ (error)
				);
			}
			if (typeRanges !== undefined && typeRanges.length > 0) {
				// the generated code blanks the types the parse skipped
				state.module.buildInfo.typeScriptRanges = typeRanges;
			}
			const text = source;
			const sourceType = this.sourceType;
			const importPhases = this.options.importPhases === true;
			const typescript = typeRanges === undefined ? undefined : [];
			// an evaluation read after the parse parses the text again, not a copy
			tree.setRebuild(
				() =>
					JavascriptParser._parseTree(
						text,
						sourceType,
						importPhases,
						typescript && []
					).tree
			);
		}
		ast = asNode(root);

		this._tree = tree;
		this._pureTreeContext = undefined;
		this._programNode = root;
		this._topLevelBindings = undefined;
		if (!this._idHooks) this._takeIdHooks();
		// a preparsed AST carries no text, but the build passes the module
		// source in the state - offsets still map for it
		this._source =
			typeof source === "string"
				? source
				: typeof state.source === "string"
					? state.source
					: undefined;
		this._locConverter = undefined;
		this.scope = {
			topLevelScope: true,
			inTry: false,
			inBranch: false,
			inShorthand: false,
			inTaggedTemplateTag: false,
			deleteOperand: 0,
			isStrict: false,
			isAsmJs: false,
			terminated: undefined,
			definitions: new StackedMap()
		};
		this.state = state;
		this.comments = comments;
		this.semicolons = undefined;
		// evaluating a defined, untagged identifier can only fall through when
		// every `evaluate.for("Identifier")` tap is the parser's own - plugins
		// tapping or intercepting it disable the callee/rename fast paths
		const identifierEvalHook = this.hooks.evaluate.get("Identifier");
		this._evalIdentOwnTaps =
			identifierEvalHook !== undefined &&
			identifierEvalHook.interceptors.length === 0 &&
			identifierEvalHook.taps.every((tap) => tap.name === CLASS_NAME);
		this._statementPath = [];
		this._prevStatement = undefined;
		// The output is emitted as strict-mode ESM, but this module was parsed as
		// a loose script - acorn skipped the strict early errors that will break
		// the bundle at runtime. Enables the strict-mode diagnostics below.
		this._strictInModuleOutput =
			this.options.strictModeViolations !== false &&
			state.compilation !== undefined &&
			state.compilation.runtimeTemplate.isModule();
		if (this.hooks.program.call(ast, comments) === undefined) {
			this._destructuringNodes = new Map();
			this._detectModeNode(root);
			// a strict program (ESM source, `"use strict"`) keeps its behavior in
			// strict output - drop the flag so the walk pays no per-node checks
			if (this._strictInModuleOutput && this.scope.isStrict) {
				this._strictInModuleOutput = false;
			}
			this._modulePreWalkDeclarationsNode(root);
			this._prevStatement = undefined;
			this._preWalkScope(root);
			this._prevStatement = undefined;
			this._blockPreWalkScopeNode(root, Field.body);
			this._prevStatement = undefined;
			this._walkStatementsNode(root, Field.body);
			this._destructuringNodes = undefined;
		}
		this.hooks.finish.call(ast, comments);
		this._releaseMemberExpression();
		// an ES module linked across chunks may run in an init function
		const statements =
			buildScopeLog !== undefined &&
			state.module.buildMeta.exportsType === "namespace" &&
			getConcatenate().isCrossChunkImportsEnabled(
				state.compilation.options.optimization.concatenateModules
			)
				? getPackedScopeLog().statementsOf(tree, root)
				: undefined;
		tree.release();
		if (
			buildScopeLog !== undefined &&
			canConcatenateParsed(state.compilation, state.module)
		) {
			const packed = getPackedScopeLog().packScopeLog(buildScopeLog);
			packed.statements = statements;
			/** @type {import("./JavascriptModule").JavascriptModuleBuildInfo} */ (
				state.module.buildInfo
			).scopeLog = packed;
			freeBuildScopeLog = buildScopeLog;
		}
		return state;
	}

	/**
	 * Lets the hooks the id walk calls take node ids: each tap without `path`,
	 * now and from now on, gets the nodes' objects instead. Done once, on the
	 * first parse into the tree, so a parser that never walks one pays nothing.
	 * @returns {void}
	 */
	_takeIdHooks() {
		this._idHooks = true;
		for (const { hook, nodes, tap } of this._pathHooks) {
			const taps = hook.taps;
			// a path tap reads ids, as do the parser's own `ids` taps
			if (
				taps.every(
					(item) =>
						/** @type {{ path?: boolean, ids?: boolean }} */ (item).path ===
							true || /** @type {{ ids?: boolean }} */ (item).ids === true
				)
			) {
				continue;
			}
			// tapped again in order, as `tap` sorts them, which also recompiles
			// the hook's call
			const previous = taps.splice(0);
			for (const { fn, type, ...options } of previous) {
				const tapFn = /** @type {(node: Node) => boolean | void} */ (fn);
				tap.call(
					hook,
					options,
					/** @type {{ path?: boolean }} */ (options).path === true ||
						/** @type {{ ids?: boolean }} */ (options).ids === true
						? tapFn
						: objectTapOf(tapFn, nodes, this)
				);
			}
		}
	}

	/**
	 * Returns evaluation result.
	 * @param {string} source source code
	 * @returns {BasicEvaluatedExpression} evaluation result
	 */
	evaluate(source) {
		const importPhases = this.options.importPhases === true;
		const compilation = this.state && this.state.compilation;
		/** @type {Map<string, EvaluatedSource> | undefined} */
		let cache;
		// custom parse functions are not necessarily pure, do not cache for them
		if (compilation !== undefined && typeof this.options.parse !== "function") {
			cache = evaluateAstCaches.get(compilation);
			if (cache === undefined) {
				cache = new Map();
				evaluateAstCaches.set(compilation, cache);
			}
		}
		const cacheKey =
			cache === undefined
				? undefined
				: `${this.sourceType}|${importPhases}|${source}`;
		let parsed =
			cacheKey === undefined
				? undefined
				: /** @type {Map<string, EvaluatedSource>} */ (cache).get(cacheKey);
		if (parsed === undefined) {
			const code = `(${source})`;
			/** @type {{ tree: SyntaxTree, program: number }} */
			let result;
			if (typeof this.options.parse === "function") {
				result = JavascriptParser._treeOfAst(
					JavascriptParser._parse(
						code,
						{ sourceType: this.sourceType, ranges: true, importPhases },
						this.options.parse
					).ast,
					code
				);
			} else {
				result = JavascriptParser._parseTree(
					code,
					this.sourceType,
					importPhases
				);
			}
			const { tree, program } = result;
			const statement = tree.field(0, Field.body, program);
			if (
				tree.fieldCount(Field.body, program) !== 1 ||
				tree.type(statement) !== NodeType.ExpressionStatement
			) {
				tree.release();
				throw new Error("evaluate: Source is not a expression");
			}
			parsed = {
				tree,
				expression: tree.field(0, Field.expression, statement),
				source: code
			};
			if (cacheKey !== undefined) {
				const map = /** @type {Map<string, EvaluatedSource>} */ (cache);
				if (map.size >= EVALUATE_AST_CACHE_LIMIT) map.clear();
				map.set(cacheKey, parsed);
			} else {
				try {
					return this._evaluateIn(tree, parsed.expression, code);
				} finally {
					tree.release();
				}
			}
		}
		return this._evaluateIn(parsed.tree, parsed.expression, parsed.source);
	}

	/**
	 * Evaluates a node of another tree than the parse's, as `evaluate` and an
	 * object outside a parse are, the parse's own tree read again afterwards.
	 * @param {SyntaxTree} tree the tree
	 * @param {number} id the expression
	 * @param {string=} source the text the tree was parsed from, if any
	 * @returns {BasicEvaluatedExpression} evaluation result
	 */
	_evaluateIn(tree, id, source) {
		const outer = this._tree;
		const outerAppended = this._appendedNodes;
		const outerSource = this._source;
		const outerPureTreeContext = this._pureTreeContext;
		const outerProgramNode = this._programNode;
		this._tree = tree;
		this._appendedNodes = undefined;
		this._source = source;
		this._pureTreeContext = undefined;
		this._programNode = 0;
		try {
			return this._evaluateNode(id);
		} finally {
			this._tree = outer;
			this._appendedNodes = outerAppended;
			this._source = outerSource;
			this._pureTreeContext = outerPureTreeContext;
			this._programNode = outerProgramNode;
		}
	}

	/**
	 * `isPure` for a node of the tree that may run something, by id: the tree
	 * is read in place, so a nested query needs no view of its own.
	 * @param {number} id the node
	 * @param {number} commentsStartPos source position from which annotation comments are checked
	 * @returns {boolean} true, when the expression is pure
	 */
	_isPureNode(id, commentsStartPos) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		if (this._pureTreeContext === undefined) {
			this._pureTreeContext = this._pureContext(tree);
		}
		const outerCommentsStartPos = this._pureCommentsStartPos;
		this._pureCommentsStartPos = commentsStartPos;
		try {
			return !getSideEffects().hasSideEffects(tree, id, this._pureTreeContext);
		} finally {
			this._pureCommentsStartPos = outerCommentsStartPos;
		}
	}

	/**
	 * Checks whether this javascript parser is pure.
	 * @param {Expression | Declaration | PrivateIdentifier | MaybeNamedFunctionDeclaration | MaybeNamedClassDeclaration | number | null | undefined} expr an expression, an id in the tree walk
	 * @param {number} commentsStartPos source position from which annotation comments are checked
	 * @returns {boolean} true, when the expression is pure
	 */
	isPure(expr, commentsStartPos) {
		if (!expr) return true;
		if (typeof expr !== "number") {
			return this._withNodeIds(
				1,
				/** @type {Node} */ (expr),
				null,
				null,
				(tree, id) => this.isPure(id, commentsStartPos)
			);
		}
		const type =
			NODE_TYPE_NAMES[/** @type {SyntaxTree} */ (this._tree).type(expr)];
		const { INERT_TYPES } = getSideEffects();
		// What holds nothing that may run, or is a name, needs no walk.
		if (INERT_TYPES.has(type) || type === "Identifier") {
			if (
				type === "Identifier" &&
				this._readsTooEarly(/** @type {SyntaxTree} */ (this._tree), expr)
			) {
				return false;
			}
			const hook = this.hooks.isPure.get(type);
			if (hook === undefined) return true;
			const result = hook.call(asNode(expr), commentsStartPos);
			return typeof result === "boolean" ? result : true;
		}
		return this._isPureNode(expr, commentsStartPos);
	}

	/**
	 * The `side-effects` context of an `isPure` query: its hooks answer first,
	 * the evaluator judges what the rules leave to it, and names run nothing.
	 * @param {SyntaxTree} tree the tree it reads in place
	 * @returns {SideEffectsContext} the context
	 */
	_pureContext(tree) {
		return {
			readHasSideEffects: (node) => this._readsTooEarly(tree, node),
			readsGlobalMember: (node) => this._readsPlainMember(tree.name(node)),
			readValue: (node) => {
				const value = this._topLevelConstant(tree, node);
				const type = tree.type(value);
				return type === NodeType.ObjectExpression ||
					type === NodeType.ArrayExpression
					? value
					: 0;
			},
			heritageConstructs: (node) =>
				!getSideEffects().extendsNoConstructor(
					tree,
					this._topLevelConstant(tree, node)
				),
			spreadRuns: (spread, container) => {
				const argument = tree.field(0, Field.argument, spread);
				return tree.type(container) === NodeType.ObjectExpression
					? getSideEffects().mayThrowOnAccess(tree, argument, true)
					: tree.type(argument) !== NodeType.ArrayExpression;
			},
			nameKind: (node) => {
				const value = this._topLevelConstant(tree, node);
				if (value === 0) return;
				const bindings = /** @type {TopLevelBindings} */ (
					this._topLevelBindings
				);
				const { kinds } = bindings;
				if (!kinds.has(value)) {
					if (bindings.depth === MAX_CONSTANT_DEPTH) return;
					bindings.depth++;
					const kind = getSideEffects().convertedKind(
						tree,
						value,
						/** @type {SideEffectsContext} */ (this._pureTreeContext)
					);
					bindings.depth--;
					kinds.set(value, kind);
				}
				return kinds.get(value);
			},
			pureConversions: true,
			isPureCall: (node) =>
				this._isPureAnnotated(tree.start(node), this._pureCommentsStartPos),
			decides: (node) => this._decidesPureNode(node)
		};
	}

	/**
	 * Whether reading a property of a name runs nothing: a global of the
	 * language no scope redefines, or the namespace of an evaluated import.
	 * @param {string} name the name
	 * @returns {boolean} true when any property of it reads without an effect
	 */
	_readsPlainMember(name) {
		if (!this.isVariableDefined(name)) {
			const info = this.getVariableInfo(name);
			if (typeof info === "string") {
				return getSideEffects().PLAIN_MEMBER_GLOBALS.has(name);
			}
		}
		const settings = /** @type {ESMSettings | undefined} */ (
			this.getTagData(name, getHarmonySpecifierTag())
		);
		return (
			settings !== undefined &&
			settings.ids.length === 0 &&
			ImportPhaseUtils.isEvaluation(settings.phase)
		);
	}

	/**
	 * The module's top-level `const`, `let` and `class` names, collected once
	 * per tree and only for a statement that surely reads the module's bindings.
	 * @param {SyntaxTree} tree the tree
	 * @returns {TopLevelBindings | undefined} the names, `undefined` inside any other statement
	 */
	_topLevelBindingsInReach(tree) {
		const path = this._statementPath;
		// text evaluated on its own is no part of the statement being walked
		if (path === undefined || path.length === 0 || this._programNode === 0) {
			return;
		}
		// a tap that read `statementPath` left objects in it
		const type = tree.type(this._nodeIdOf(path[0]));
		const isExport =
			type === NodeType.ExportNamedDeclaration ||
			type === NodeType.ExportDefaultDeclaration;
		if (
			path.length > (isExport ? 2 : 1) ||
			(!isExport &&
				type !== NodeType.VariableDeclaration &&
				type !== NodeType.ClassDeclaration &&
				type !== NodeType.ExpressionStatement)
		) {
			return;
		}
		if (this._topLevelBindings === undefined) {
			this._topLevelBindings = this._collectTopLevelBindings(tree);
		}
		return this._topLevelBindings;
	}

	/**
	 * Collects the names `_topLevelBindingsInReach` answers from.
	 * @param {SyntaxTree} tree the tree
	 * @returns {TopLevelBindings} the names
	 */
	_collectTopLevelBindings(tree) {
		/** @type {TopLevelBindings} */
		const bindings = {
			constants: new Map(),
			readableFrom: new Map(),
			kinds: new Map(),
			conversions: new Map(),
			depth: 0
		};
		const count = tree.fieldCount(Field.body, this._programNode);
		for (let i = 0; i < count; i++) {
			let statement = tree.field(i, Field.body, this._programNode);
			const type = tree.type(statement);
			if (
				type === NodeType.ExportNamedDeclaration ||
				type === NodeType.ExportDefaultDeclaration
			) {
				statement = tree.field(0, Field.declaration, statement);
				if (statement === 0) continue;
			}
			if (tree.type(statement) === NodeType.ClassDeclaration) {
				const id = tree.field(0, Field.id, statement);
				if (id !== 0) {
					// its own members read the name once the heritage is known
					bindings.readableFrom.set(
						tree.name(id),
						tree.start(tree.field(0, Field.body, statement))
					);
				}
				continue;
			}
			if (tree.type(statement) !== NodeType.VariableDeclaration) continue;
			const kind = tree.textOf(Part.kind, statement);
			if (kind !== "const" && kind !== "let") continue;
			const declarations = tree.fieldCount(Field.declarations, statement);
			for (let j = 0; j < declarations; j++) {
				const declarator = tree.field(j, Field.declarations, statement);
				const id = tree.field(0, Field.id, declarator);
				if (tree.type(id) !== NodeType.Identifier) continue;
				const name = tree.name(id);
				const init = tree.field(0, Field.init, declarator);
				const ownId =
					tree.type(init) === NodeType.ClassExpression
						? tree.field(0, Field.id, init)
						: 0;
				bindings.readableFrom.set(
					name,
					// a class of the same name reads its own binding in its body
					ownId !== 0 && tree.name(ownId) === name
						? tree.start(tree.field(0, Field.body, init))
						: tree.end(declarator)
				);
				if (kind === "const") bindings.constants.set(name, init);
			}
		}
		return bindings;
	}

	/**
	 * What a top-level `const` a name reads was initialized with. No statement
	 * can have given such a literal a getter without having an effect itself.
	 * @param {SyntaxTree} tree the tree
	 * @param {number} node the node, past parentheses
	 * @returns {number} the initializer, `0` when the node reads no such name
	 */
	_topLevelConstant(tree, node) {
		if (tree.type(node) !== NodeType.Identifier) return 0;
		const bindings = this._topLevelBindingsInReach(tree);
		if (bindings === undefined) return 0;
		const value = bindings.constants.get(tree.name(node));
		// Read before its declaration, it throws.
		return value !== undefined && tree.end(value) <= tree.start(node)
			? value
			: 0;
	}

	/**
	 * Whether a name is read before the `const`, `let` or `class` declaring it
	 * ran, which throws.
	 * @param {SyntaxTree} tree the tree
	 * @param {number} node the identifier
	 * @returns {boolean} true when the read surely throws
	 */
	_readsTooEarly(tree, node) {
		const bindings = this._topLevelBindingsInReach(tree);
		if (bindings === undefined) return false;
		const readableFrom = bindings.readableFrom.get(tree.name(node));
		return readableFrom !== undefined && tree.start(node) < readableFrom;
	}

	/**
	 * Whether a computed key of a class is the class's own name, which is not
	 * initialized until all its keys are known, so the read throws.
	 * @param {SyntaxTree} tree the tree
	 * @param {number} node the class
	 * @returns {boolean} true when a key reads the class
	 */
	_keyReadsOwnClass(tree, node) {
		const id = tree.field(0, Field.id, node);
		if (id === 0) return false;
		const body = tree.field(0, Field.body, node);
		const count = tree.fieldCount(Field.body, body);
		for (let i = 0; i < count; i++) {
			const member = tree.field(i, Field.body, body);
			if (
				tree.type(member) === NodeType.StaticBlock ||
				!tree.flag(Flag.computed, member)
			) {
				continue;
			}
			const key = tree.field(0, Field.key, member);
			if (
				tree.type(key) === NodeType.Identifier &&
				tree.name(key) === tree.name(id)
			) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Whether converting a value to a string may throw or run code: it may be a
	 * symbol, or an object with a conversion method of its own.
	 * @param {SyntaxTree} tree the tree
	 * @param {number} node the value
	 * @returns {boolean} true unless the value is known to convert without an effect
	 */
	_convertsWithEffect(tree, node) {
		const first = this._topLevelConstant(tree, node);
		if (first === 0) return this._valueConvertsWithEffect(tree, node);
		const bindings = /** @type {TopLevelBindings} */ (this._topLevelBindings);
		const { conversions } = bindings;
		let constant = first;
		let converts = conversions.get(constant);
		while (converts === undefined) {
			const next = this._topLevelConstant(tree, constant);
			if (next === 0) break;
			constant = next;
			converts = conversions.get(constant);
		}
		if (converts === undefined) {
			if (bindings.depth === MAX_CONSTANT_DEPTH) return true;
			bindings.depth++;
			converts = this._valueConvertsWithEffect(tree, constant);
			bindings.depth--;
			conversions.set(constant, converts);
		}
		// The next alias of this one stops here.
		conversions.set(first, converts);
		return converts;
	}

	/**
	 * What `_convertsWithEffect` answers for the expression itself.
	 * @param {SyntaxTree} tree the tree
	 * @param {number} value the expression, no name of a known constant
	 * @returns {boolean} true unless the value is known to convert without an effect
	 */
	_valueConvertsWithEffect(tree, value) {
		switch (tree.type(value)) {
			case NodeType.ArrowFunctionExpression:
			case NodeType.FunctionExpression:
				return false;
			case NodeType.SequenceExpression:
				return this._convertsWithEffect(
					tree,
					tree.field(
						tree.fieldCount(Field.expressions, value) - 1,
						Field.expressions,
						value
					)
				);
			case NodeType.ConditionalExpression: {
				const test = this._evaluateNode(
					tree.field(0, Field.test, value)
				).asBool();
				return (
					(test !== false &&
						this._convertsWithEffect(
							tree,
							tree.field(0, Field.consequent, value)
						)) ||
					(test !== true &&
						this._convertsWithEffect(
							tree,
							tree.field(0, Field.alternate, value)
						))
				);
			}
			case NodeType.LogicalExpression: {
				const operator = this._operatorOf(value);
				const left = tree.field(0, Field.left, value);
				const evaluated = this._evaluateNode(left);
				// Whether the left side is the result, unknown while undefined.
				let isLeft;
				if (operator === "??") {
					const nullish = evaluated.asNullish();
					isLeft = nullish === undefined ? undefined : !nullish;
				} else {
					isLeft = evaluated.asBool();
					if (operator === "&&" && isLeft !== undefined) isLeft = !isLeft;
				}
				return (
					// What `&&` stops at is falsy, so no object or symbol.
					(isLeft !== false &&
						operator !== "&&" &&
						this._convertsWithEffect(tree, left)) ||
					(isLeft !== true &&
						this._convertsWithEffect(tree, tree.field(0, Field.right, value)))
				);
			}
			case NodeType.ArrayExpression: {
				// joins its elements, each converted unless a hole
				const count = tree.fieldCount(Field.elements, value);
				for (let i = 0; i < count; i++) {
					const element = tree.field(i, Field.elements, value);
					if (element !== 0 && this._convertsWithEffect(tree, element)) {
						return true;
					}
				}
				return false;
			}
			case NodeType.ObjectExpression: {
				const count = tree.fieldCount(Field.properties, value);
				for (let i = 0; i < count; i++) {
					const property = tree.field(i, Field.properties, value);
					if (
						tree.type(property) !== NodeType.Property ||
						tree.flag(Flag.computed, property)
					) {
						return true;
					}
					const key = tree.field(0, Field.key, property);
					const name =
						tree.type(key) === NodeType.Identifier
							? tree.name(key)
							: tree.value(key);
					if (name === "toString" || name === "__proto__") {
						return true;
					}
				}
				return false;
			}
			case NodeType.MemberExpression: {
				const object = tree.field(0, Field.object, value);
				if (
					tree.type(object) === NodeType.Identifier &&
					tree.name(object) === "Math" &&
					this._readsPlainMember("Math")
				) {
					return false;
				}
			}
		}
		return (
			getSideEffects().convertedKind(
				tree,
				value,
				/** @type {SideEffectsContext} */ (this._pureTreeContext)
			) === undefined &&
			!this._evaluateNode(value).isPrimitiveType() &&
			!this._hasPrimitiveTypeof(tree, value)
		);
	}

	/**
	 * Whether a plugin answers `typeof` of a name with a primitive's
	 * type, as for `__webpack_public_path__`.
	 * @param {SyntaxTree} tree the tree
	 * @param {number} value the expression
	 * @returns {boolean} true when its value is known to be a primitive
	 */
	_hasPrimitiveTypeof(tree, value) {
		if (tree.type(value) !== NodeType.Identifier) return false;
		// The taps get the `typeof` they answer, as where the source has one.
		const result = this._evaluateNode(
			tree.appendNode(
				NodeType.UnaryExpression,
				tree.start(value),
				tree.end(value),
				Flag.prefix,
				tree.addValue("typeof"),
				value
			)
		);
		return result.isString() && PRIMITIVE_TYPES.has(result.string);
	}

	/**
	 * The `decides` of an `isPure` query reading the tree in place: a node gets
	 * an object only for an `isPure` hook of its type.
	 * @param {number} node the node the rules leave undecided
	 * @returns {boolean | undefined} whether it may have side effects, undefined to leave it to the rules
	 */
	_decidesPureNode(node) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const type = tree.type(node);
		if (type === NodeType.Identifier && this._readsTooEarly(tree, node)) {
			return true;
		}
		const hook = this.hooks.isPure.get(NODE_TYPE_NAMES[type]);
		if (hook !== undefined) {
			const result = hook.call(
				asNode(node),
				Math.min(this._pureCommentsStartPos, tree.start(node))
			);
			if (typeof result === "boolean") return !result;
		}
		if (
			(type === NodeType.ClassDeclaration ||
				type === NodeType.ClassExpression) &&
			this._keyReadsOwnClass(tree, node)
		) {
			return true;
		}
		if (type === NodeType.TemplateLiteral) {
			const count = tree.fieldCount(Field.expressions, node);
			for (let i = 0; i < count; i++) {
				if (
					this._convertsWithEffect(tree, tree.field(i, Field.expressions, node))
				) {
					return true;
				}
			}
		}
		if (
			type === NodeType.MemberExpression &&
			!tree.flag(Flag.computed, node) &&
			!tree.flag(Flag.optional, node)
		) {
			const object = tree.field(0, Field.object, node);
			if (
				tree.type(object) === NodeType.Identifier &&
				this._readsPlainMember(tree.name(object)) &&
				!getSideEffects().mayRefuseRead(
					tree,
					tree.field(0, Field.property, node),
					false
				)
			) {
				return this._decidesPureNode(object);
			}
		}
		if (
			type === NodeType.UnaryExpression || type === NodeType.BinaryExpression
				? isLeftToEvaluatorOperator(type, this._operatorOf(node))
				: isLeftToEvaluator(type)
		) {
			return this._evaluateNode(node).couldHaveSideEffects();
		}
	}

	/**
	 * @param {number} start where a call, `new` or tagged template starts
	 * @param {number} commentsStartPos where its annotation comments may start
	 * @returns {boolean} whether a `#__PURE__` block comment sits right before it, past `commentsStartPos`
	 */
	_isPureAnnotated(start, commentsStartPos) {
		// `/*#__PURE__*/` is 13 characters long.
		if (start - commentsStartPos <= 12) return false;
		const source = this._source;
		const comments = this.getComments([commentsStartPos, start]);
		for (let i = comments.length - 1; i >= 0; i--) {
			const comment = comments[i];
			const [commentStart, commentEnd] = /** @type {Range} */ (comment.range);
			// Only spaces and opening parentheses may stand between it and the call.
			if (
				source !== undefined &&
				!/^[\s(]*$/.test(source.slice(commentEnd, start))
			) {
				return false;
			}
			if (
				comment.type === "Block" &&
				CompilerHintNotationRegExp.Pure.test(comment.value)
			) {
				return true;
			}
			start = commentStart;
		}
		return false;
	}

	/**
	 * Sets a dependency's location to the span between two offsets of the source
	 * being parsed, making no location object on the way.
	 * @param {Dependency} dependency the dependency
	 * @param {number} start start offset
	 * @param {number} end end offset
	 * @returns {void}
	 */
	setLocation(dependency, start, end) {
		const converter =
			this._locConverter ||
			(this._locConverter = new (getLocConverter())(
				/** @type {string} */ (this._source),
				"javascript"
			));
		// the converter hands back one cursor, so read it before moving it again
		const { line, column } = converter.get(start);
		const after = converter.get(end);
		dependency.setLoc(line, column, after.line, after.column);
	}

	/**
	 * Returns the location of a node or comment, computed from its offsets so
	 * ASTs from parsers without location support work too. Falls back to the
	 * node's own `loc` only when no source text is available (preparsed ASTs).
	 * Offsets can only be mapped while parsing - callbacks deferred past the
	 * `parse()` call must take the location upfront.
	 * @param {{ start?: number, end?: number, range?: Range, loc?: SourceLocation | null } | number} node node or comment, or a node's id in the tree walk
	 * @returns {DependencyLocation} location of the node
	 */
	getLocation(node) {
		const source = this._source;
		if (typeof node === "number") {
			const tree = /** @type {SyntaxTree} */ (this._tree);
			return locationOf(
				this._locConverter ||
					(this._locConverter = new (getLocConverter())(
						/** @type {string} */ (source),
						"javascript"
					)),
				tree.start(node),
				tree.end(node)
			);
		}
		if (source !== undefined) {
			const start =
				typeof node.start === "number"
					? node.start
					: node.range
						? node.range[0]
						: undefined;
			if (start !== undefined) {
				const end =
					typeof node.end === "number"
						? node.end
						: node.range
							? node.range[1]
							: start;
				return locationOf(
					this._locConverter ||
						(this._locConverter = new (getLocConverter())(
							source,
							"javascript"
						)),
					start,
					end
				);
			}
		}
		const loc = node.loc;
		if (!loc) {
			return /** @type {DependencyLocation} */ (
				/** @type {DependencyLocation | null | undefined} */ (loc)
			);
		}
		// a plain copy: a foreign parser's location class must not reach the cache
		return {
			start: { line: loc.start.line, column: loc.start.column },
			end: { line: loc.end.line, column: loc.end.column }
		};
	}

	/**
	 * Returns comments in the range.
	 * @param {Range} range range
	 * @returns {Comment[]} comments in the range
	 */
	getComments(range) {
		return getCommentsInRange(
			/** @type {(Comment & { range: [number, number] })[]} */ (this.comments),
			range
		);
	}

	/**
	 * Where the comments written for `statement` begin: the run of comments
	 * before it that whitespace alone separates from it and from each other.
	 * @param {StatementPathItem | number} statement the statement they belong to, an id in the tree walk
	 * @returns {number} the offset the run starts at, or the statement's own
	 */
	getAttachedCommentsStart(statement) {
		let position =
			typeof statement === "number"
				? /** @type {SyntaxTree} */ (this._tree).start(statement)
				: /** @type {Range} */ (statement.range)[0];
		// what precedes `export function f() {}` is written for the export, and
		// the export keyword is the token the run would otherwise stop at
		const ids = this._statementPath;
		const outerItem =
			ids !== undefined && ids.length > 1 ? ids[ids.length - 2] : undefined;
		const tree = this._tree;
		// with no outer statement there is no export to look past
		if (outerItem === undefined && tree !== undefined) {
			return this._attachedCommentsStartFrom(position);
		}
		if (outerItem !== undefined && tree !== undefined) {
			// the path holds ids and lazy objects alike, so both are read as ids
			const outer =
				typeof outerItem === "number"
					? outerItem
					: tree.nodeOf(/** @type {Node} */ (outerItem));
			const node =
				typeof statement === "number"
					? statement
					: tree.nodeOf(/** @type {Node} */ (statement));
			if (outer !== 0 && node !== 0) {
				const type = tree.type(outer);
				if (
					(type === NodeType.ExportNamedDeclaration ||
						type === NodeType.ExportDefaultDeclaration) &&
					tree.field(0, Field.declaration, outer) === node
				) {
					position = tree.start(outer);
				}
				return this._attachedCommentsStartFrom(position);
			}
		}
		const path = this.statementPath;
		if (path !== undefined && path.length > 1) {
			const outer = path[path.length - 2];
			if (
				(outer.type === "ExportNamedDeclaration" ||
					outer.type === "ExportDefaultDeclaration") &&
				outer.declaration === statement
			) {
				position = /** @type {Range} */ (outer.range)[0];
			}
		}
		return this._attachedCommentsStartFrom(position);
	}

	/**
	 * @param {number} position where the statement, or the export holding it, starts
	 * @returns {number} the offset the run of comments before it starts at, or `position`
	 */
	_attachedCommentsStartFrom(position) {
		const comments = this.comments;
		if (comments === undefined) return position;
		const source = this._source;
		for (
			let index = binarySearchBounds.le(comments, position, compareCommentEnd);
			index >= 0;
			index--
		) {
			const range = /** @type {Range} */ (comments[index].range);
			if (range[1] > position) continue;
			// with no source to read, nothing can be ruled out, so the run is
			// taken to reach as far as the comments themselves do
			if (
				source !== undefined &&
				!onlyWhitespaceBetween(source, range[1], position)
			) {
				break;
			}
			position = range[0];
		}
		return position;
	}

	/**
	 * Reports whether `identifier` may occur as a word in the source text of
	 * `range`. A conservative pre-filter for expensive AST scans: `false` means
	 * it certainly does not occur, while a match inside a comment or a string
	 * yields `true`, as does any `\u` escape, which can spell it. Also `true`
	 * when no source text is available (preparsed AST), so callers must stay
	 * correct without the filter.
	 * @param {Range} range range to search
	 * @param {string} identifier identifier to look for
	 * @returns {boolean} false when the identifier certainly does not occur
	 */
	sourceMayContainIdentifier(range, identifier) {
		const source = this._source;
		if (source === undefined) return true;
		const end = range[1];
		const length = identifier.length;
		for (
			let index = source.indexOf(identifier, range[0]);
			index !== -1 && index + length <= end;
			index = source.indexOf(identifier, index + length)
		) {
			if (
				(index === 0 || !isIdentifierChar(source.charCodeAt(index - 1))) &&
				(index + length === source.length ||
					!isIdentifierChar(source.charCodeAt(index + length)))
			) {
				return true;
			}
		}
		const escape = source.indexOf("\\u", range[0]);
		return escape !== -1 && escape < end;
	}

	/**
	 * Offset of the first char at or after `pos` and before `end` that is not
	 * whitespace or part of a comment, or `end` when there is none.
	 * @param {string} source source text
	 * @param {number} pos start offset
	 * @param {number} end end offset
	 * @returns {number} offset of the next significant char, or `end`
	 */
	_skipTrivia(source, pos, end) {
		for (let i = pos; i < end; i++) {
			const c = source.charCodeAt(i);
			// whitespace and line terminators acorn skips between tokens
			if (
				c === 32 ||
				c === 9 ||
				c === 10 ||
				c === 13 ||
				c === 11 ||
				c === 12 ||
				c === 0xa0 ||
				c === 0xfeff ||
				c === 0x2028 ||
				c === 0x2029 ||
				// any other space separator, as `\s` matches them
				(c > 0xff && NON_ASCII_WHITESPACE_REGEXP.test(source[i]))
			) {
				continue;
			}
			if (c === 47 /* / */) {
				const n = source.charCodeAt(i + 1);
				if (n === 47 /* / */) {
					i += 2;
					while (i < end) {
						const cc = source.charCodeAt(i);
						if (cc === 10 || cc === 13 || cc === 0x2028 || cc === 0x2029) break;
						i++;
					}
					continue;
				}
				if (n === 42 /* * */) {
					i += 2;
					while (
						i < end &&
						!(source.charCodeAt(i) === 42 && source.charCodeAt(i + 1) === 47)
					) {
						i++;
					}
					i++;
					continue;
				}
			}
			return i;
		}
		return end;
	}

	/**
	 * First significant char code at or after `pos`, skipping whitespace,
	 * comments and grouping `)` (a parenthesized node's range excludes its
	 * wrapping parens, so a `,`/`;` separator can sit behind them), or -1 at
	 * end of source.
	 * @param {string} source source text
	 * @param {number} pos start offset
	 * @returns {number} char code of the next token, or -1
	 */
	_nextTokenCharCode(source, pos) {
		const len = source.length;
		let i = this._skipTrivia(source, pos, len);
		while (i < len && source.charCodeAt(i) === 41 /* ) */) {
			i = this._skipTrivia(source, i + 1, len);
		}
		return i < len ? source.charCodeAt(i) : -1;
	}

	/**
	 * Whether the token after an expression ending at `pos` both starts a
	 * statement and could continue other code put in its place: a bare `yield`
	 * or a block-bodied arrow function ends a statement before `(`, `[` or `/`.
	 * @param {number} pos end offset of the expression
	 * @returns {boolean} true when the next token is `(`, `[`, `/`, `+`, `-` or a template
	 */
	isFollowedByContinuableToken(pos) {
		const source = this._source;
		if (typeof source !== "string") return false;
		const len = source.length;
		let i = this._skipTrivia(source, pos, len);
		// a script's `<!--` opens a line comment, so the token after that line counts
		while (source.startsWith("<!--", i)) {
			while (i < len) {
				const cc = source.charCodeAt(i);
				if (cc === 10 || cc === 13 || cc === 0x2028 || cc === 0x2029) break;
				i++;
			}
			i = this._skipTrivia(source, i, len);
		}
		const c = source.charCodeAt(i);
		return (
			c === 40 /* ( */ ||
			c === 91 /* [ */ ||
			c === 47 /* / */ ||
			c === 43 /* + */ ||
			c === 45 /* - */ ||
			c === 96 /* ` */
		);
	}

	/**
	 * The range from the start of `startRange` to the end of `endRange`, the
	 * ranges of two adjacent operands, or undefined when the text between them
	 * holds more than the `+` or `,` that separates them: a grouping paren there
	 * would be cut in half by a replacement of the joined range.
	 * @param {Range} startRange range of the first operand
	 * @param {Range} endRange range of the second operand
	 * @returns {Range | undefined} the joined range, if it can be replaced
	 */
	_joinAdjacentRanges(startRange, endRange) {
		const source = this._source;
		if (typeof source === "string") {
			const end = endRange[0];
			let i = this._skipTrivia(source, startRange[1], end);
			if (i < end) {
				const c = source.charCodeAt(i);
				if (c !== 43 /* + */ && c !== 44 /* , */) return;
				i = this._skipTrivia(source, i + 1, end);
				if (i < end) return;
			}
		}
		return [startRange[0], endRange[1]];
	}

	/**
	 * Whether a statement ending at `pos` relies on ASI, respecting
	 * set/unsetAsiPosition overrides and statements whose braces end them.
	 * @param {number} pos statement end offset
	 * @param {StatementPathItem | number} statement the statement or expression ending there
	 * @returns {boolean} true when ASI inserts a semicolon at this position
	 */
	_isAsiPosition(pos, statement) {
		if (this.semicolons !== undefined) {
			const override = this.semicolons.get(pos);
			if (override !== undefined) return override;
		}
		const source = this._source;
		if (source === undefined) return true;
		// a real semicolon is the statement's last char (exclusive end at pos)
		if (source.charCodeAt(pos - 1) === 59 /* ; */) return false;
		if (source.charCodeAt(pos - 1) === 125 /* } */) {
			const tree = /** @type {SyntaxTree} */ (this._tree);
			let node = this._nodeIdOf(statement);
			while (node !== 0) {
				switch (tree.type(node)) {
					case NodeType.BlockStatement:
					case NodeType.FunctionDeclaration:
					case NodeType.ClassDeclaration:
					case NodeType.SwitchStatement:
					case NodeType.TryStatement:
						return false;
					case NodeType.IfStatement:
						node =
							tree.field(0, Field.alternate, node) ||
							tree.field(0, Field.consequent, node);
						break;
					case NodeType.ForStatement:
					case NodeType.ForInStatement:
					case NodeType.ForOfStatement:
					case NodeType.WhileStatement:
					case NodeType.LabeledStatement:
						node = tree.field(0, Field.body, node);
						break;
					case NodeType.ExportNamedDeclaration:
					case NodeType.ExportDefaultDeclaration:
						node = tree.field(0, Field.declaration, node);
						break;
					default:
						node = 0;
				}
			}
		}
		const next = this._nextTokenCharCode(source, pos);
		return next !== 44 /* , */ && next !== 59; /* ; */
	}

	/**
	 * How many statements the walk is in, as `statementPath.length` counts them
	 * without making their objects: `1` at a top-level statement.
	 * @returns {number} the depth, `0` outside a walk
	 */
	get statementDepth() {
		const path = this._statementPath;
		return path === undefined ? 0 : path.length;
	}

	/**
	 * The statements the walk is in, innermost last, each as its node id:
	 * none outside a walk.
	 * @returns {number[]} the statements
	 */
	get statementPathNodes() {
		const path = this._statementPath;
		if (path === undefined || this._tree === undefined) return [];
		/** @type {number[]} */
		const nodes = Array.from(path, (item) => this._nodeIdOf(item));
		return nodes;
	}

	/**
	 * The statements the walk is in, innermost last, each as its object.
	 * @deprecated use `statementPathNodes`; TODO in the next major release: remove
	 * @returns {StatementPath | undefined} the statements
	 */
	get statementPath() {
		const path = this._statementPath;
		const tree = this._tree;
		if (path !== undefined && tree !== undefined) {
			// converted in place so the array stays the live walk stack plugins
			// may hold or change
			for (let i = 0; i < path.length; i++) {
				const item = path[i];
				if (typeof item === "number") {
					path[i] = /** @type {StatementPathItem} */ (tree.estree(item));
				}
			}
		}
		return /** @type {StatementPath | undefined} */ (path);
	}

	/**
	 * @deprecated the walk keeps the statements; TODO in the next major release: remove
	 * @param {StatementPath | undefined} value the statements
	 */
	set statementPath(value) {
		this._statementPath = value;
	}

	/**
	 * The statement walked last before the current one, as its node id: `0`,
	 * the tree's "no node", when there is none.
	 * @returns {number} the statement
	 */
	get prevStatementNode() {
		const statement = this._prevStatement;
		if (statement === undefined || this._tree === undefined) return 0;
		return this._nodeIdOf(statement);
	}

	/**
	 * The statement walked last before the current one, as its object.
	 * @deprecated use `prevStatementNode`; TODO in the next major release: remove
	 * @returns {StatementPathItem | undefined} the statement
	 */
	get prevStatement() {
		const statement = this._prevStatement;
		if (typeof statement !== "number") return statement;
		const object = /** @type {StatementPathItem} */ (
			/** @type {SyntaxTree} */ (this._tree).estree(statement)
		);
		// stored back so a plugin's edit to it reaches later ASI checks
		this._prevStatement = object;
		return object;
	}

	/**
	 * @deprecated the walk keeps the statement; TODO in the next major release: remove
	 * @param {StatementPathItem | undefined} value the statement
	 */
	set prevStatement(value) {
		this._prevStatement = value;
	}

	/**
	 * Whether `expression` is a statement of the module body's own, so it runs exactly
	 * when the module does. One inside a function runs when something calls it, and one
	 * inside a branch or a loop when something chooses it.
	 * @param {number} expression the expression, as its node id in the tree walk
	 * @returns {boolean} true where nothing can run the module without running it
	 */
	isUnconditionalStatement(expression) {
		if (
			this.scope.topLevelScope !== true ||
			this.scope.inBranch ||
			this._statementPath === undefined ||
			this._statementPath.length !== 1
		) {
			return false;
		}
		const statement = this._nodeIdOf(this._statementPath[0]);
		const tree = /** @type {SyntaxTree} */ (this._tree);
		// The statement has to be the expression itself: one operand of `a && (x = 1)`
		// or argument of `a?.(x = 1)` is a top-level statement too, and runs only when
		// what it sits in says so.
		return (
			tree.type(statement) === NodeType.ExpressionStatement &&
			tree.field(0, Field.expression, statement) === expression
		);
	}

	/**
	 * What a top-level `const` the expression reads holds, where the declaration
	 * ran before the read. No statement of the module can write such a name.
	 * @param {number} expression the expression, as its node id in the tree walk
	 * @returns {BasicEvaluatedExpression | undefined} the value, `undefined` where the expression reads no such name
	 */
	evaluateTopLevelConstant(expression) {
		const tree = /** @type {SyntaxTree} */ (this._tree);
		const init = this._topLevelConstant(tree, expression);
		// WHY: the initializer is evaluated where the read sits, not where it ran,
		// and the walk binds names in between: `let kind; const base = kind ? a : b;
		// kind = require;` evaluates `kind` as the require alias, so a value built
		// from anything but literals need not be the one the name holds.
		return init === 0 || !this._readsNoBinding(tree, init)
			? undefined
			: this.evaluateExpression(init);
	}

	/**
	 * Whether an expression holds the same value whatever the walk bound since,
	 * which a string built from literals alone does.
	 * @param {SyntaxTree} tree the tree
	 * @param {number} node the expression
	 * @returns {boolean} true where no binding can change the value
	 */
	_readsNoBinding(tree, node) {
		/** @type {number[]} */
		const stack = [node];
		let current;
		while ((current = stack.pop()) !== undefined) {
			switch (tree.type(current)) {
				case NodeType.Literal:
					// A regular expression is an object, whose conversion to a string
					// the program can replace, and its value is `null` where this
					// engine cannot build it, so the raw text decides, as elsewhere.
					if ((tree.textOf(Part.raw, current) || "").charCodeAt(0) === 47) {
						return false;
					}
					break;
				case NodeType.TemplateLiteral: {
					const count = tree.fieldCount(Field.expressions, current);
					for (let i = 0; i < count; i++) {
						stack.push(tree.field(i, Field.expressions, current));
					}
					break;
				}
				case NodeType.BinaryExpression:
					if (tree.textOf(Part.operator, current) !== "+") return false;
					stack.push(
						tree.field(0, Field.left, current),
						tree.field(0, Field.right, current)
					);
					break;
				default:
					return false;
			}
		}
		return true;
	}

	/**
	 * Checks whether this javascript parser is asi position.
	 * @param {number} pos source code position
	 * @returns {boolean} true when a semicolon has been inserted before this position, false if not
	 */
	isAsiPosition(pos) {
		const path =
			/** @type {(StatementPathItem | number)[]} */
			(this._statementPath);
		const currentStatement = path[path.length - 1];
		if (currentStatement === undefined) throw new Error("Not in statement");
		const range = this._statementRangeOf(currentStatement);
		const prevStatement = this._prevStatement;

		return (
			// Either asking directly for the end position of the current statement
			(range[1] === pos && this._isAsiPosition(pos, currentStatement)) ||
			// Or asking for the start position of the current statement,
			// here we have to check multiple things
			(range[0] === pos &&
				// is there a previous statement which might be relevant?
				prevStatement !== undefined &&
				// is the end position of the previous statement an ASI position?
				this._isAsiPosition(
					this._statementRangeOf(prevStatement)[1],
					prevStatement
				))
		);
	}

	/**
	 * @param {StatementPathItem | number} statement a statement of the path, an id in the tree walk
	 * @returns {Range} where it starts and ends
	 */
	_statementRangeOf(statement) {
		return typeof statement === "number"
			? /** @type {SyntaxTree} */ (this._tree).range(statement)
			: /** @type {Range} */ (statement.range);
	}

	/**
	 * Updates asi position using the provided po.
	 * @param {number} pos source code position
	 * @returns {void}
	 */
	setAsiPosition(pos) {
		(this.semicolons || (this.semicolons = new Map())).set(pos, true);
	}

	/**
	 * Unset asi position.
	 * @param {number} pos source code position
	 * @returns {void}
	 */
	unsetAsiPosition(pos) {
		(this.semicolons || (this.semicolons = new Map())).set(pos, false);
	}

	/**
	 * Checks whether this javascript parser is statement level expression.
	 * @param {Expression | number} expr expression, an id in the tree walk
	 * @returns {boolean} true, when the expression is a statement level expression
	 */
	isStatementLevelExpression(expr) {
		const path =
			/** @type {(StatementPathItem | number)[]} */
			(this._statementPath);
		const current = path[path.length - 1];
		if (typeof current === "number") {
			const tree = /** @type {SyntaxTree} */ (this._tree);
			const node = typeof expr === "number" ? expr : tree.nodeOf(expr);
			// an object the tree did not make is compared as one, below
			if (node !== 0) {
				return (
					node === current ||
					(tree.type(current) === NodeType.ExpressionStatement &&
						tree.field(0, Field.expression, current) === node)
				);
			}
		} else if (typeof expr === "number") {
			// the deprecated `statementPath` getter made the entry an object: its
			// live fields, which a plugin may have replaced, are compared by id
			const tree = this._tree;
			if (tree === undefined) return false;
			return (
				tree.nodeOf(/** @type {Node} */ (current)) === expr ||
				(current.type === "ExpressionStatement" &&
					tree.nodeOf(current.expression) === expr)
			);
		}
		const currentStatement =
			/** @type {StatementPath} */
			(this.statementPath)[
				/** @type {StatementPath} */
				(this.statementPath).length - 1
			];
		return (
			expr === currentStatement ||
			(currentStatement.type === "ExpressionStatement" &&
				currentStatement.expression === expr)
		);
	}

	/**
	 * Returns tag data, typed by the tag it was stored under.
	 * @template {TagData} [T=TagData]
	 * @param {string} name name
	 * @param {Tag<T> | symbol} tag tag info
	 * @returns {T | undefined} tag data
	 */
	getTagData(name, tag) {
		const info = this.scope.definitions.get(name);
		if (JavascriptParser.isVariableInfo(info)) {
			let tagInfo = info.tagInfo;
			while (tagInfo !== undefined) {
				if (tagInfo.tag === tag) {
					return /** @type {T | undefined} */ (tagInfo.data);
				}
				tagInfo = tagInfo.next;
			}
		}
	}

	/**
	 * Processes the provided name.
	 * @template {TagData} [T=TagData]
	 * @param {string} name name
	 * @param {Tag<T> | symbol} tag tag info
	 * @param {T=} data data
	 * @param {VariableInfoFlagsType=} flags flags
	 */
	tagVariable(name, tag, data, flags = VariableInfoFlags.Tagged) {
		const oldInfo = this.scope.definitions.get(name);
		/** @type {VariableInfo} */
		let newInfo;
		if (oldInfo === undefined) {
			newInfo = new VariableInfo(this.scope, name, flags, {
				tag,
				data,
				next: undefined
			});
		} else if (JavascriptParser.isVariableInfo(oldInfo)) {
			newInfo = new VariableInfo(
				oldInfo.declaredScope,
				oldInfo.name,
				/** @type {VariableInfoFlagsType} */ (oldInfo.flags | flags),
				{
					tag,
					data,
					next: oldInfo.tagInfo
				}
			);
		} else {
			newInfo = new VariableInfo(oldInfo, name, flags, {
				tag,
				data,
				next: undefined
			});
		}
		this.scope.definitions.set(name, newInfo);
	}

	/**
	 * Processes the provided name.
	 * @param {string} name variable name
	 */
	defineVariable(name) {
		const oldInfo = this.scope.definitions.get(name);
		// Don't redefine variable in same scope to keep existing tags
		if (
			JavascriptParser.isVariableInfo(oldInfo) &&
			oldInfo.declaredScope === this.scope
		) {
			return;
		}
		this.scope.definitions.set(name, this.scope);
	}

	/**
	 * Processes the provided name.
	 * @param {string} name variable name
	 */
	undefineVariable(name) {
		this.scope.definitions.delete(name);
	}

	/**
	 * Checks whether this javascript parser is variable defined.
	 * @param {string} name variable name
	 * @returns {boolean} true, when variable is defined
	 */
	isVariableDefined(name) {
		const info = this.scope.definitions.get(name);
		if (info === undefined) return false;
		if (JavascriptParser.isVariableInfo(info)) {
			return !info.isFree();
		}
		return true;
	}

	/**
	 * Whether evaluating an identifier of this name can only fall through:
	 * the exact negative of the identifier evaluator's `getInfo` - defined in
	 * some scope and neither free nor tagged nor carrying tag info.
	 * @param {string} name variable name
	 * @returns {boolean} true when the identifier evaluates to nothing
	 */
	_isDefinedPlainVariable(name) {
		const info = this.scope.definitions.get(name);
		if (info === undefined) return false;
		if (JavascriptParser.isVariableInfo(info)) {
			return !(info.isFree() || info.isTagged()) && info.tagInfo === undefined;
		}
		return true;
	}

	/**
	 * Gets variable info.
	 * @param {string} name variable name
	 * @returns {ExportedVariableInfo} info for this variable
	 */
	getVariableInfo(name) {
		const value = this.scope.definitions.get(name);
		if (value === undefined) {
			return name;
		}
		return value;
	}

	/**
	 * Updates variable using the provided name.
	 * @param {string} name variable name
	 * @param {ExportedVariableInfo} variableInfo new info for this variable
	 * @returns {void}
	 */
	setVariable(name, variableInfo) {
		if (typeof variableInfo === "string") {
			if (variableInfo === name) {
				this.scope.definitions.delete(name);
			} else {
				this.scope.definitions.set(
					name,
					new VariableInfo(
						this.scope,
						variableInfo,
						VariableInfoFlags.Free,
						undefined
					)
				);
			}
		} else {
			this.scope.definitions.set(name, variableInfo);
		}
	}

	/**
	 * Evaluated variable.
	 * @param {TagInfo} tagInfo tag info
	 * @returns {VariableInfo} variable info
	 */
	evaluatedVariable(tagInfo) {
		return new VariableInfo(
			this.scope,
			undefined,
			VariableInfoFlags.Evaluated,
			tagInfo
		);
	}

	/**
	 * Parses comment options.
	 * @param {Range} range range of the comment
	 * @returns {{ options: MagicCommentOptions | null, errors: (Error & { comment: Comment })[] | null }} result
	 */
	parseCommentOptions(range) {
		return parseCommentOptionsInRange(
			/** @type {(Comment & { range: [number, number], value: string })[]} */ (
				this.comments
			),
			range,
			this.magicCommentContext
		);
	}

	/**
	 * Finds the root object of a member expression chain without allocating the
	 * member arrays. The traversal/break logic must stay in sync with
	 * `extractMemberExpressionChain`; it lets `getMemberExpressionInfo` reject
	 * unrecognized roots (~77% of calls) before paying for the arrays.
	 * @overload
	 * @param {number} expression a member expression, as its node id in the tree walk
	 * @returns {number} the root object of the chain
	 */
	/**
	 * Finds the root object of a member expression chain.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Expression | Super} expression a member expression
	 * @returns {Expression | Super} the root object of the chain
	 */
	/**
	 * Finds the root object of a member expression chain.
	 * @param {Expression | Super | number} expression a member expression, or its node id in the tree walk
	 * @returns {Expression | Super | number} the root object of the chain
	 */
	getMemberExpressionRoot(expression) {
		if (typeof expression === "number") return this._memberRootNode(expression);
		/** @type {Node} */
		let expr = expression;
		while (expr.type === "MemberExpression") {
			if (expr.computed) {
				const prop = expr.property;
				if (
					prop.type !== "Literal" &&
					!(
						prop.type === "TemplateLiteral" &&
						prop.expressions.length === 0 &&
						typeof prop.quasis[0].value.cooked === "string"
					)
				) {
					break;
				}
			} else if (expr.property.type !== "Identifier") {
				break;
			}
			expr = expr.object;
		}
		return /** @type {Expression | Super} */ (expr);
	}

	/**
	 * Extract member expression chain.
	 * @overload
	 * @param {number} expression a member expression, as its node id in the tree walk
	 * @returns {{ members: Members, object: number, membersOptionals: MembersOptionals, memberRanges: MemberRanges }} member names (reverse order) and the remaining object's node id
	 */
	/**
	 * Extract member expression chain.
	 * @deprecated pass the node id; TODO in the next major release: remove this ESTree form
	 * @overload
	 * @param {Expression | Super} expression a member expression
	 * @returns {{ members: Members, object: Expression | Super, membersOptionals: MembersOptionals, memberRanges: MemberRanges }} member names (reverse order) and remaining object
	 */
	/**
	 * Extract member expression chain.
	 * @param {Expression | Super | number} expression a member expression, or its node id in the tree walk
	 * @returns {{ members: Members, object: Expression | Super | number, membersOptionals: MembersOptionals, memberRanges: MemberRanges }} member names (reverse order) and remaining object
	 */
	extractMemberExpressionChain(expression) {
		if (typeof expression === "number") {
			return this._memberChainNode(expression);
		}
		/** @type {Node} */
		let expr = expression;
		/** @type {Members} */
		const members = [];
		/** @type {MembersOptionals} */
		const membersOptionals = [];
		/** @type {MemberRanges} */
		const memberRanges = [];
		while (expr.type === "MemberExpression") {
			if (expr.computed) {
				const prop = expr.property;
				if (prop.type === "Literal") {
					members.push(`${prop.value}`); // the literal
				} else if (
					prop.type === "TemplateLiteral" &&
					prop.expressions.length === 0 &&
					typeof prop.quasis[0].value.cooked === "string"
				) {
					// `[`url`]` is statically a string just like `["url"]`
					members.push(prop.quasis[0].value.cooked);
				} else {
					break;
				}
			} else {
				if (expr.property.type !== "Identifier") break;
				// the identifier
				members.push(expr.property.name);
			}
			// the range of the expression fragment before the property
			memberRanges.push(/** @type {Range} */ (expr.object.range));
			membersOptionals.push(expr.optional);
			expr = expr.object;
		}

		return {
			members,
			membersOptionals,
			memberRanges,
			object: expr
		};
	}

	/**
	 * Gets free info from variable.
	 * @param {string} varName variable name
	 * @returns {{ name: string, info: VariableInfo | string } | undefined} name of the free variable and variable info for that
	 */
	getFreeInfoFromVariable(varName) {
		const info = this.getVariableInfo(varName);
		/** @type {string} */
		let name;
		if (JavascriptParser.isVariableInfo(info) && info.name) {
			if (!info.isFree()) return;
			name = info.name;
		} else if (typeof info !== "string") {
			return;
		} else {
			name = info;
		}
		return { info, name };
	}

	/**
	 * Gets name info from variable.
	 * @param {string} varName variable name
	 * @returns {{ name: string, info: VariableInfo | string } | undefined} name of the free variable and variable info for that
	 */
	getNameInfoFromVariable(varName) {
		const info = this.getVariableInfo(varName);
		/** @type {string} */
		let name;
		if (JavascriptParser.isVariableInfo(info) && info.name) {
			if (!info.isFree() && !info.isTagged()) return;
			name = info.name;
		} else if (typeof info !== "string") {
			return;
		} else {
			name = info;
		}
		return { info, name };
	}

	/** @typedef {{ type: "call", callNode: number, call: CallExpression, calleeName: string, rootInfo: string | VariableInfo, getCalleeMembers: () => CalleeMembers, name: string, getMembers: () => Members, getMembersOptionals: () => MembersOptionals, getMemberRanges: () => MemberRanges }} CallExpressionInfo */
	/** @typedef {{ type: "expression", rootInfo: string | VariableInfo, name: string, getMembers: () => Members, getMembersOptionals: () => MembersOptionals, getMemberRanges: () => MemberRanges }} ExpressionExpressionInfo */

	/**
	 * Resolves a member expression into the `_member*` slots, once per node and
	 * scope. Returns 0 when rejected, 1 for an `expression`, 2 for a `call`.
	 * @param {Expression | Super} expression a member expression
	 * @param {number} allowedTypes which types may be returned, presented in bit mask
	 * @returns {0 | 1 | 2} the kind resolved
	 */
	_resolveMemberExpression(expression, allowedTypes) {
		return this._resolveMemberExpressionNode(
			this._nodeIdOf(expression),
			allowedTypes
		);
	}

	/**
	 * Records that the node resolves to nothing under any mask.
	 * @returns {0} rejected
	 */
	_rejectMemberExpression() {
		this._memberMask = ALLOWED_MEMBER_TYPES_ALL;
		return 0;
	}

	/**
	 * `getNameInfoFromVariable` for the resolver: stores the info in
	 * `_memberRootInfo` and returns the name, or undefined when rejected.
	 * @param {string} rootName name of the root variable
	 * @returns {string | undefined} the resolved root name
	 */
	_resolveMemberRoot(rootName) {
		const info = this.getVariableInfo(rootName);
		if (JavascriptParser.isVariableInfo(info) && info.name) {
			if (!info.isFree() && !info.isTagged()) return;
			this._memberRootInfo = info;
			return info.name;
		}
		if (typeof info !== "string") return;
		this._memberRootInfo = info;
		return info;
	}

	/**
	 * Drops the resolved member expression, so no AST outlives its parse.
	 * @returns {void}
	 */
	_releaseMemberExpression() {
		this._memberNode = 0;
		this._memberScope = undefined;
		this._memberType = 0;
		this._memberRootInfo = undefined;
		this._members = EMPTY_ARRAY;
		this._membersOptionals = EMPTY_MEMBERS_OPTIONALS;
		this._memberCall = undefined;
		this._memberCalleeMembers = EMPTY_ARRAY;
		this._memberInfo = undefined;
	}

	/**
	 * Gets member expression info.
	 * @param {Expression | Super | number} expression a member expression, or its node id in the tree walk
	 * @param {number} allowedTypes which types should be returned, presented in bit mask
	 * @returns {CallExpressionInfo | ExpressionExpressionInfo | undefined} expression info
	 */
	getMemberExpressionInfo(expression, allowedTypes) {
		const id = this._nodeIdOf(expression);
		const type = this._resolveMemberExpressionNode(id, allowedTypes);
		if (type === 0) return;
		const cached = this._memberInfo;
		if (cached !== undefined) return cached;
		const members = this._members;
		const membersOptionals = this._membersOptionals;
		/** @type {MemberRanges | undefined} */
		let memberRanges;
		const getMembers = () => members;
		const getMembersOptionals = () => membersOptionals;
		const tree = this._tree;
		const getMemberRanges = () =>
			memberRanges ||
			(memberRanges = memberRangesOfNode(
				/** @type {SyntaxTree} */ (tree),
				id,
				members.length
			));
		const rootInfo = /** @type {string | VariableInfo} */ (
			this._memberRootInfo
		);
		/** @type {CallExpressionInfo | ExpressionExpressionInfo} */
		let info;
		if (type === 2) {
			const calleeMembers = this._memberCalleeMembers;
			const call = this._memberCall;
			info = {
				type: "call",
				callNode: /** @type {number} */ (call),
				// its object is made only for a reader of it
				get call() {
					return /** @type {CallExpression} */ (
						/** @type {SyntaxTree} */ (tree).estree(
							/** @type {number} */ (call)
						)
					);
				},
				calleeName: this._memberCalleeName,
				rootInfo,
				getCalleeMembers: () => calleeMembers,
				name: this._memberName,
				getMembers,
				getMembersOptionals,
				getMemberRanges
			};
		} else {
			info = {
				type: "expression",
				name: this._memberName,
				rootInfo,
				getMembers,
				getMembersOptionals,
				getMemberRanges
			};
		}
		this._memberInfo = info;
		return info;
	}

	/**
	 * Gets name for expression.
	 * @param {Expression | number} expression an expression, or its node id in the tree walk
	 * @returns {{ name: string, rootInfo: ExportedVariableInfo, getMembers: () => Members } | undefined} name info
	 */
	getNameForExpression(expression) {
		return this.getMemberExpressionInfo(
			expression,
			ALLOWED_MEMBER_TYPES_EXPRESSION
		);
	}

	/**
	 * Whether a definition is a variable rather than a free name or a scope.
	 * @param {ExportedVariableInfo | undefined} value a scope definition
	 * @returns {value is VariableInfo} true when the value is a variable
	 */
	static isVariableInfo(value) {
		return value instanceof VariableInfo;
	}

	/**
	 * Get module parse function.
	 * @param {Compilation} compilation compilation
	 * @param {Module} module module
	 * @returns {ParseFunction | undefined} parser
	 */
	static _getModuleParseFunction(compilation, module) {
		// Get from module if available
		if (module.is("normal") && module.parser instanceof JavascriptParser) {
			return module.parser.options.parse;
		}

		// Fallback to the global javascript parse function
		if (typeof compilation.options.module.parser.javascript !== "undefined") {
			return compilation.options.module.parser.javascript.parse;
		}
	}

	/**
	 * Writes a program another parser built, or a loader passed, into a syntax
	 * tree, which the walk then reads as one it parsed itself.
	 * @param {Program} ast the program
	 * @param {string} code the source text its offsets point into
	 * @returns {{ tree: SyntaxTree, program: number }} the tree and the program's node
	 */
	static _treeOfAst(ast, code) {
		// every dependency replaces source by offset, so an AST without them
		// cannot be walked
		if (
			typeof (/** @type {{ start?: number }} */ (ast).start) !== "number" &&
			ast.range === undefined
		) {
			throw new Error(
				"The JavaScript AST has no source offsets: each node needs `start` and `end` or `range`"
			);
		}
		const result = syntaxTreeOfEstree(ast, code);
		markDirectives(result.tree, result.program);
		// no node's object yet, but `estree` serves lazy ones from now on
		result.tree.lazyEstree(0);
		return result;
	}

	/**
	 * Parses into the syntax tree, the program as its node.
	 * @param {string} code source code
	 * @param {"module" | "script" | "auto"} type what to read it as
	 * @param {boolean} importPhases whether `import defer` and `import source` parse
	 * @param {number[]=} typeRanges where TypeScript's skipped syntax is collected, for a TypeScript source
	 * @param {InstanceType<typeof ScopeLog>=} scopes where the parse logs its names and scopes, for concatenation
	 * @returns {{ program: number, comments: Comment[], tree: SyntaxTree }} the program's node, its comments and the tree, which the caller releases
	 */
	static _parseTree(code, type, importPhases, typeRanges, scopes) {
		// `auto` reads as a module and then, where that fails, as a script
		/** @type {CollectedComment[]} */
		const comments = [];
		const program = parseProgram(code, 0, {
			sourceType: type,
			allowReturnOutsideFunction: type === "script",
			comments,
			importPhases,
			typescript: typeRanges !== undefined,
			typeRanges,
			scopes
		});
		const tree = /** @type {SyntaxTree} */ (takeParsedTree());
		// no node's object yet, but `estree` serves lazy ones from now on
		tree.lazyEstree(0);
		return {
			program,
			comments: /** @type {Comment[]} */ (comments),
			tree
		};
	}

	/**
	 * Parses code into the tree `A` reads for `ScopeAnalyzer`, logging its
	 * scopes on the way; a custom parse function's ESTree is written into a
	 * tree instead, which the analysis then walks.
	 * @param {string} code source code
	 * @param {InternalParseOptions} options parsing options
	 * @param {ParseFunction=} customParse custom function to parse
	 * @returns {number} the program's node
	 */
	static _parseScopes(code, options, customParse) {
		if (typeof customParse === "function") {
			const { ast } = JavascriptParser._parse(code, options, customParse);
			return fromEstreeObject(ast, code);
		}
		if (sharedScopeLog === undefined) sharedScopeLog = new ScopeLog();
		const scopes = sharedScopeLog;
		const sourceType = options.sourceType || "module";
		return parseProgram(code, 0, {
			sourceType,
			allowReturnOutsideFunction: sourceType === "script",
			importPhases: options.importPhases === true,
			scopes
		});
	}

	/**
	 * Parses a concatenated module's generated code for its scopes on a thread,
	 * and returns the scope log the parse wrote: plain arrays, which the main
	 * thread turns into the scope tree without parsing again.
	 * @param {string} code the generated code
	 * @param {ScopeParseOptions} options parse options
	 * @returns {ScopeLogData | null} the log, or null when the parse failed and the main thread must report it
	 */
	// TODO in the next major release: remove, concatenation parses no module again
	static parseScopesForThread(code, options) {
		/** @type {number} */
		let program;
		try {
			program = JavascriptParser._parseScopes(code, {
				sourceType: options.sourceType,
				ranges: true,
				importPhases: options.importPhases
			});
		} catch (_err) {
			return null;
		}
		const tree = A._tree;
		const log = tree._scopeLog;
		tree._scopeLog = null;
		if (log === null) return null;
		const { count, scopeCount, shorthandCount } = log;
		return {
			programStart: tree._starts[program],
			count,
			infos: log.infos.slice(0, count),
			starts: log.starts.slice(0, count),
			ends: log.ends.slice(0, count),
			names: log.names.slice(0, count),
			scopeCount,
			scopeTypes: log.scopeTypes.slice(0, scopeCount),
			blockTypes: log.blockTypes.slice(0, scopeCount),
			blockStarts: log.blockStarts.slice(0, scopeCount),
			scopeStarts: log.scopeStarts.slice(0, scopeCount),
			scopeEnds: log.scopeEnds.slice(0, scopeCount),
			scopeFlags: log.scopeFlags.slice(0, scopeCount),
			paramBoundaries: log.paramBoundaries.slice(0, scopeCount),
			shorthandCount,
			shorthands: log.shorthands.slice(0, shorthandCount)
		};
	}

	/**
	 * Runs {@link JavascriptParser.parseScopesForThread} over a batch, in one
	 * thread job: one job per module would cost more than the parse it saves.
	 * @param {[string, ScopeParseOptions][]} items codes and options
	 * @returns {(ScopeLogData | null)[]} each one's log
	 */
	// TODO in the next major release: remove with `parseScopesForThread`
	static parseScopesBatch(items) {
		return items.map(([code, options]) =>
			JavascriptParser.parseScopesForThread(code, options)
		);
	}

	/**
	 * Parses with a custom `parse` function, an `auto` source as a module and
	 * then as a script, reporting the module parse's error when both fail.
	 * @param {string} code source code
	 * @param {InternalParseOptions} options parsing options
	 * @param {ParseFunction} customParse the custom function to parse with
	 * @returns {ParseResult} parse result
	 */
	static _parse(code, options, customParse) {
		const type = options ? options.sourceType : "module";
		// a user parse function may retain the options object, so each call has
		// its own, and `auto` is read as a module and then as a script
		/** @type {ParseOptions} */
		const parserOptions = {
			...defaultParserOptions,
			allowReturnOutsideFunction: type === "script",
			...options,
			sourceType: type === "auto" ? "module" : type
		};
		/** @type {ParseResult} */
		let result;
		try {
			result = customParse(code, parserOptions);
		} catch (error) {
			if (type !== "auto") throw error;
			parserOptions.sourceType = "script";
			parserOptions.allowReturnOutsideFunction = true;
			try {
				result = customParse(code, parserOptions);
			} catch (_err) {
				// the module parse's error is the one reported
				throw error;
			}
		}
		return result;
	}
}

JavascriptParser.ALLOWED_MEMBER_TYPES_ALL = ALLOWED_MEMBER_TYPES_ALL;
JavascriptParser.ALLOWED_MEMBER_TYPES_CALL_EXPRESSION =
	ALLOWED_MEMBER_TYPES_CALL_EXPRESSION;
JavascriptParser.ALLOWED_MEMBER_TYPES_EXPRESSION =
	ALLOWED_MEMBER_TYPES_EXPRESSION;
JavascriptParser.VariableInfo = VariableInfo;
JavascriptParser.VariableInfoFlags = VariableInfoFlags;
JavascriptParser.getImportAttributes = getImportAttributes;

module.exports = JavascriptParser;
