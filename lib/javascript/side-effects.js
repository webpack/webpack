/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { Field, Flag, NodeType, Part } = require("./syntax").parser;

/** @typedef {Pick<SyntaxTree, "type" | "field" | "fieldCount" | "flag" | "textOf" | "value" | "name">} SyntaxReader */
/** @import { CompressOptions, NativeCondition, NativeName } from "./syntax-printer.js" */
/** @import { SyntaxTree } from "./syntax-parser.js" */

/**
 * What a query asks of its caller: what a name's read does, which calls a
 * `#__PURE__` annotation marks.
 * @typedef {object} SideEffectsContext
 * @property {(node: number, typeofRead: boolean) => boolean} readHasSideEffects whether reading a name may throw or run code, `typeofRead` where `typeof` reads it
 * @property {(node: number) => boolean} readsGlobalMember whether a property of a name reads without running anything: a known global's or a namespace's
 * @property {(node: number) => PrimitiveKind | undefined} nameKind what a name's value converts as, undefined where it is not known
 * @property {((node: number) => PrimitiveKind | undefined)=} memberKind what the value of a member read converts as, undefined where it is not known; unset, none is
 * @property {(node: number) => boolean} isPureCall whether a call or `new` is marked pure, only its arguments then running code
 * @property {boolean=} pureConversions whether converting a value to a primitive is taken to run no code, as webpack's `isPure` takes it
 * @property {(boolean | "strict")=} pureGetters `pure_getters`: false where any property read may throw or run a getter, true where only a read of what may be `null` or `undefined` does; unset, "strict"
 * @property {boolean=} comparesConvert whether a comparison or an object's computed key converting what may be an object runs code, as the compressor's `pureConversions: false` has it
 * @property {((node: number) => boolean | undefined)=} decides what the caller answers for a node before the rules read it, undefined to leave it to them
 * @property {((node: number) => number)=} readValue the value a name prints as or always holds where a member reads it, 0 for none
 * @property {((node: number) => boolean)=} inheritsGetter whether a prototype the program may write answers a read of the function, class or literal given
 * @property {((node: number) => boolean)=} joinsNatively whether an array or object literal converts to a string by built-ins alone, which nothing replaces; unset, none does
 * @property {((node: number) => boolean)=} readsPrototypeMember whether a member read reads a built-in prototype's member, which no getter answers; unset, none does
 * @property {((node: number) => boolean)=} readsWellKnownSymbol whether an expression reads a well-known symbol off the native `Symbol`
 * @property {((spread: number, container: number) => boolean)=} spreadRuns whether a spread may run code or throw as it spreads, its argument's own effects aside; unset, every spread may
 * @property {((node: number) => boolean)=} heritageConstructs whether a class's heritage, past parentheses, is known to be a constructor or `null`, where a class extending anything else may throw; unset, any heritage making nothing happen is taken as one
 * @property {((node: number) => boolean)=} answersInstanceof whether a name is a built-in constructor `instanceof` asks only for its `prototype`, which no write replaces; unset, none is
 */

/**
 * `sloppy && es >= N && ...` chain: the first falsy condition's value,
 * or `true` when every condition holds.
 * @param {NativeCondition[]} conditions what the entry is gated on, in order
 * @param {CompressOptions["unsafe"]} sloppy the compressor's `unsafe` option, as given
 * @param {CompressOptions["builtinsEcma"]} es the compressor's `builtinsEcma` option, as given
 * @returns {boolean} `true`, or the falsy value the chain stops at
 */
const evaluateNativeConditions = (conditions, sloppy, es) => {
	for (const condition of conditions) {
		const value = condition === "sloppy" ? sloppy : es >= condition;
		if (!value) return value;
	}
	return true;
};

/**
 * The set `makePredicate(remove_false([...]))` builds from a list.
 * @param {NativeName[]} names the list, with its conditions
 * @param {CompressOptions["unsafe"]} sloppy the compressor's `unsafe` option, as given
 * @param {CompressOptions["builtinsEcma"]} es the compressor's `builtinsEcma` option, as given
 * @returns {Set<PropertyKey>} each name whose conditions hold
 */
const selectNativeNames = (names, sloppy, es) => {
	/** @type {Set<PropertyKey>} */
	const selected = new Set();
	for (const entry of names) {
		if (typeof entry === "string") {
			selected.add(entry);
			continue;
		}
		const value = evaluateNativeConditions(entry.when, sloppy, es);
		if (value) selected.add(entry.name);
	}
	return selected;
};

// The annotation marking a call or `new` pure, as the printer's parser reads it.
const PURE_ANNOTATION = /[@#]__PURE__/;

// The nodes whose evaluation runs nothing whatever they hold, by ESTree type.
const INERT_TYPES = new Set([
	"Literal",
	"ThisExpression",
	"FunctionExpression",
	"ArrowFunctionExpression",
	"FunctionDeclaration",
	"MetaProperty",
	"PrivateIdentifier"
]);
// The same, by `NodeType`.
const INERT_NODE_TYPES = new Uint8Array(256);
for (const type of INERT_TYPES) {
	INERT_NODE_TYPES[/** @type {Record<string, number>} */ (NodeType)[type]] = 1;
}

/** @type {Map<string, Set<PropertyKey>>} */
const readGlobalsByOptions = new Map();

/**
 * The globals nothing declares whose read runs nothing and never throws, as
 * webpack's improvements read them: every global the language or a browser
 * page defines, `pure_access_globals` among them.
 * @param {CompressOptions["unsafe"]} sloppy the `unsafe` option, as given
 * @param {CompressOptions["builtinsEcma"]} es the `builtinsEcma` option, as given
 * @returns {Set<PropertyKey>} the globals, shared: never changed
 */
const globalsReadWithoutEffect = (sloppy, es) => {
	const key = `${sloppy}|${es}`;
	let globals = readGlobalsByOptions.get(key);
	if (globals === undefined) {
		const {
			nativeObjectTables,
			pureBuiltIns
		} = require("./syntax-printer-data");

		const { globals: pure, hostGlobals } = pureBuiltIns();
		globals = selectNativeNames(
			nativeObjectTables().NATIVE_PURE_ACCESS_GLOBALS,
			sloppy,
			es
		);
		for (const name of pure) globals.add(name);
		for (const name of hostGlobals) globals.add(name);
		readGlobalsByOptions.set(key, globals);
	}
	return globals;
};

// The language's globals whose properties run nothing when read.
const PLAIN_MEMBER_GLOBALS = new Set([
	"Array",
	"Date",
	"JSON",
	"Math",
	"Number",
	"Object",
	"Promise",
	"Reflect",
	"String",
	"Symbol"
]);

/**
 * Whether reading a key of a known global may throw: a built-in
 * function refuses `caller` and `arguments`.
 * @param {SyntaxReader} tree the tree
 * @param {number} key the key
 * @param {boolean} computed whether it is computed
 * @returns {boolean} true for these two names and for a key not known here
 */
const mayRefuseRead = (tree, key, computed) => {
	const type = tree.type(key);
	if (computed && type !== NodeType.Literal) return true;
	const name = type === NodeType.Identifier ? tree.name(key) : tree.value(key);
	return name === "caller" || name === "arguments";
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} node a node, 0 for none
 * @returns {number} the node parentheses around it hold
 */
const unwrap = (tree, node) => {
	while (node !== 0 && tree.type(node) === NodeType.ParenthesizedExpression) {
		node = tree.field(0, Field.expression, node);
	}
	return node;
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} node an expression
 * @returns {boolean} whether it is `null` or `void` of a literal; a name `undefined` may be bound
 */
const isNullish = (tree, node) => {
	node = unwrap(tree, node);
	switch (tree.type(node)) {
		case NodeType.Literal:
			return tree.textOf(Part.raw, node) === "null";
		case NodeType.UnaryExpression:
			return (
				tree.textOf(Part.operator, node) === "void" &&
				tree.type(unwrap(tree, tree.field(0, Field.argument, node))) ===
					NodeType.Literal
			);
		default:
			return false;
	}
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} key a non-computed property key
 * @returns {boolean} whether it names `__proto__`, as a name or a string
 */
const protoKey = (tree, key) =>
	tree.type(key) === NodeType.Identifier
		? tree.name(key) === "__proto__"
		: tree.type(key) === NodeType.Literal && tree.value(key) === "__proto__";

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} node an expression
 * @returns {boolean} whether it is the literal `null`
 */
const isNullLiteral = (tree, node) =>
	tree.type(node) === NodeType.Literal && tree.value(node) === null;

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} node a member expression
 * @param {number} target the function or class it reads
 * @returns {boolean} whether it reads `prototype`, an own data property of a class, plain or generator function
 */
const readsOwnPrototype = (tree, node, target) => {
	if (tree.flag(Flag.computed, node)) return false;
	const property = tree.field(0, Field.property, node);
	if (
		tree.type(property) !== NodeType.Identifier ||
		tree.name(property) !== "prototype"
	) {
		return false;
	}
	const type = tree.type(target);
	if (type === NodeType.ClassExpression || type === NodeType.ClassDeclaration) {
		return true;
	}
	return (
		(type === NodeType.FunctionExpression ||
			type === NodeType.FunctionDeclaration) &&
		(!tree.flag(Flag.async, target) || tree.flag(Flag.generator, target))
	);
};

/**
 * `_dot_throw`: where `pure_getters` is "strict", the default, only
 * a value known to be no `null`, `undefined` or object with a getter is safe.
 * @param {SyntaxReader} tree the tree
 * @param {number} node an expression
 * @param {boolean} strict false where `pure_getters` is true: only a value that may be `null` or `undefined` throws then
 * @returns {boolean} whether reading a property of its value may throw or run a getter
 */
const mayThrowOnAccess = (tree, node, strict) => {
	node = unwrap(tree, node);
	switch (tree.type(node)) {
		case NodeType.Identifier:
			return strict || tree.name(node) === "undefined";
		case NodeType.Literal:
			return tree.value(node) === null;
		case NodeType.UpdateExpression:
		case NodeType.ArrayExpression:
		case NodeType.FunctionExpression:
		case NodeType.FunctionDeclaration:
		case NodeType.ArrowFunctionExpression:
			return false;
		case NodeType.ClassExpression:
		case NodeType.ClassDeclaration: {
			// A superclass's static getter is read through the class too.
			if (!strict) return false;
			if (tree.field(0, Field.superClass, node) !== 0) return true;
			const body = tree.field(0, Field.body, node);
			const count = tree.fieldCount(Field.body, body);
			for (let i = 0; i < count; i++) {
				const member = tree.field(i, Field.body, body);
				if (
					tree.type(member) === NodeType.MethodDefinition &&
					tree.flag(Flag.static, member) &&
					tree.textOf(Part.kind, member) === "get"
				) {
					return true;
				}
			}
			return false;
		}
		case NodeType.ObjectExpression: {
			if (!strict) return false;
			const count = tree.fieldCount(Field.properties, node);
			for (let i = 0; i < count; i++) {
				const property = tree.field(i, Field.properties, node);
				if (tree.type(property) === NodeType.SpreadElement) {
					if (
						mayThrowOnAccess(
							tree,
							tree.field(0, Field.argument, property),
							strict
						)
					) {
						return true;
					}
				} else if (
					tree.textOf(Part.kind, property) !== "init" ||
					tree.flag(Flag.method, property) ||
					// `__proto__: p` sets a prototype whose getter a read may run.
					(!tree.flag(Flag.computed, property) &&
						protoKey(tree, tree.field(0, Field.key, property)) &&
						!isNullLiteral(tree, tree.field(0, Field.value, property)))
				) {
					return true;
				}
			}
			return false;
		}
		case NodeType.UnaryExpression:
			return tree.textOf(Part.operator, node) === "void";
		case NodeType.LogicalExpression:
			return (
				mayThrowOnAccess(tree, tree.field(0, Field.left, node), strict) ||
				mayThrowOnAccess(tree, tree.field(0, Field.right, node), strict)
			);
		case NodeType.AssignmentExpression: {
			const operator = tree.textOf(Part.operator, node);
			if (operator === "=") {
				return mayThrowOnAccess(tree, tree.field(0, Field.right, node), strict);
			}
			return operator === "&&=" || operator === "||=" || operator === "??=";
		}
		case NodeType.ConditionalExpression:
			return (
				mayThrowOnAccess(tree, tree.field(0, Field.consequent, node), strict) ||
				mayThrowOnAccess(tree, tree.field(0, Field.alternate, node), strict)
			);
		case NodeType.SequenceExpression:
			return mayThrowOnAccess(
				tree,
				tree.field(
					tree.fieldCount(Field.expressions, node) - 1,
					Field.expressions,
					node
				),
				strict
			);
		case NodeType.ChainExpression:
			return mayThrowOnAccess(
				tree,
				tree.field(0, Field.expression, node),
				strict
			);
		case NodeType.MemberExpression: {
			if (!strict) return false;
			const property = tree.field(0, Field.property, node);
			if (
				!tree.flag(Flag.computed, node) &&
				tree.type(property) === NodeType.Identifier &&
				tree.name(property) === "prototype"
			) {
				const type = tree.type(unwrap(tree, tree.field(0, Field.object, node)));
				return (
					type !== NodeType.FunctionExpression &&
					type !== NodeType.ClassExpression
				);
			}
			return true;
		}
		default:
			return strict;
	}
};

/** @typedef {"number" | "string" | "bigint" | "numeric" | "primitive" | undefined} PrimitiveKind what a value converts as, "numeric" a number or a bigint, undefined where unknown: an object or a symbol may run code */

// Every string `typeof` gives.
const TYPEOF_RESULTS = new Set([
	"undefined",
	"object",
	"boolean",
	"number",
	"bigint",
	"string",
	"symbol",
	"function"
]);
// The operators comparing for equality, loose and strict.
const EQUALITIES = ["==", "!=", "===", "!=="];
// The operators yielding a boolean, which converts as a number.
const RELATION_OPERATORS = new Set([
	"==",
	"!=",
	"===",
	"!==",
	"<",
	">",
	"<=",
	">=",
	"in",
	"instanceof"
]);

/**
 * The compressor's `primitiveKind`: what a value converts as, three levels deep.
 * @param {SyntaxReader} tree the tree
 * @param {number} node an expression
 * @param {number} depth how much deeper it may look
 * @param {SideEffectsContext} context what names hold
 * @returns {PrimitiveKind | undefined} its kind, undefined where it may be an object or a symbol
 */
const primitiveKind = (tree, node, depth, context) => {
	if (depth < 0) return;
	node = unwrap(tree, node);
	switch (tree.type(node)) {
		case NodeType.Literal: {
			const value = tree.value(node);
			switch (typeof value) {
				case "number":
				case "boolean":
					return "number";
				case "string":
					return "string";
				case "bigint":
					return "bigint";
				default:
					return tree.textOf(Part.raw, node) === "null" ? "number" : undefined;
			}
		}
		case NodeType.TemplateLiteral:
			return "string";
		case NodeType.UpdateExpression:
			return "numeric";
		case NodeType.UnaryExpression: {
			const operator = tree.textOf(Part.operator, node);
			if (operator === "typeof") return "string";
			if (operator !== "-" && operator !== "~") return "number";
			const kind = primitiveKind(
				tree,
				tree.field(0, Field.argument, node),
				depth - 1,
				context
			);
			return kind === undefined || kind === "bigint" || kind === "numeric"
				? kind
				: kind === "primitive"
					? "numeric"
					: "number";
		}
		case NodeType.SequenceExpression:
			return primitiveKind(
				tree,
				tree.field(
					tree.fieldCount(Field.expressions, node) - 1,
					Field.expressions,
					node
				),
				depth - 1,
				context
			);
		case NodeType.ConditionalExpression:
			return sameKind(
				tree,
				tree.field(0, Field.consequent, node),
				tree.field(0, Field.alternate, node),
				depth,
				context
			);
		case NodeType.LogicalExpression:
			return sameKind(
				tree,
				tree.field(0, Field.left, node),
				tree.field(0, Field.right, node),
				depth,
				context
			);
		case NodeType.AssignmentExpression:
			return tree.textOf(Part.operator, node) === "="
				? primitiveKind(
						tree,
						tree.field(0, Field.right, node),
						depth - 1,
						context
					)
				: undefined;
		case NodeType.BinaryExpression: {
			const operator = /** @type {string} */ (tree.textOf(Part.operator, node));
			if (RELATION_OPERATORS.has(operator)) return "number";
			if (operator === ">>>") return "number";
			const left = primitiveKind(
				tree,
				tree.field(0, Field.left, node),
				depth - 1,
				context
			);
			const right = primitiveKind(
				tree,
				tree.field(0, Field.right, node),
				depth - 1,
				context
			);
			if (operator === "+") {
				if (left === "string" || right === "string") return "string";
				return left === right && (left === "number" || left === "bigint")
					? left
					: "primitive";
			}
			if (left === "bigint" && right === "bigint") return "bigint";
			return left !== undefined &&
				right !== undefined &&
				left !== "bigint" &&
				right !== "bigint" &&
				left !== "numeric" &&
				right !== "numeric" &&
				left !== "primitive" &&
				right !== "primitive"
				? "number"
				: "numeric";
		}
		case NodeType.Identifier:
			return context.nameKind(node);
		case NodeType.MemberExpression:
			return context.memberKind === undefined
				? undefined
				: context.memberKind(node);
		case NodeType.ChainExpression:
			// Cut short at its nullish start, a chain is `undefined`.
			return shortCircuits(tree, node) ? "number" : undefined;
		default:
			return undefined;
	}
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} chain an optional chain
 * @returns {boolean} whether its first link is optional on what `isNullish` accepts, so it reads nothing past it
 */
const shortCircuits = (tree, chain) => {
	let link = tree.field(0, Field.expression, chain);
	for (;;) {
		// Each link of a chain is a member or a call.
		const inner = unwrap(
			tree,
			tree.field(
				0,
				tree.type(link) === NodeType.CallExpression
					? Field.callee
					: Field.object,
				link
			)
		);
		const innerType = tree.type(inner);
		if (
			innerType !== NodeType.MemberExpression &&
			innerType !== NodeType.CallExpression
		) {
			return (
				tree.flag(Flag.optional, link) &&
				(innerType === NodeType.ChainExpression
					? shortCircuits(tree, inner)
					: isNullish(tree, inner))
			);
		}
		link = inner;
	}
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} left one value
 * @param {number} right the other
 * @param {number} depth how much deeper it may look
 * @param {SideEffectsContext} context what names hold
 * @returns {PrimitiveKind | undefined} the kind both share, undefined where they differ
 */
const sameKind = (tree, left, right, depth, context) => {
	const kind = primitiveKind(tree, left, depth - 1, context);
	return kind !== undefined &&
		kind === primitiveKind(tree, right, depth - 1, context)
		? kind
		: undefined;
};

/**
 * The compressor's `convertedKind`: a regular expression converts as a
 * string, and so does an array or object `joinsNatively` vouches for.
 * @param {SyntaxReader} tree the tree
 * @param {number} node an expression
 * @param {SideEffectsContext} context what names hold
 * @returns {PrimitiveKind | undefined} what it converts as, undefined where converting it may run code
 */
const convertedKind = (tree, node, context) => {
	node = unwrap(tree, node);
	switch (tree.type(node)) {
		case NodeType.Literal: {
			const raw = tree.textOf(Part.raw, node);
			if (raw !== null && raw.charCodeAt(0) === 47) return "string";
			break;
		}
		case NodeType.ArrayExpression:
		case NodeType.ObjectExpression:
			return context.joinsNatively !== undefined && context.joinsNatively(node)
				? "string"
				: undefined;
	}
	return primitiveKind(tree, node, 3, context);
};

/**
 * @param {PrimitiveKind | undefined} kind a converted kind
 * @returns {boolean} whether converting it to a number runs nothing and never throws
 */
const becomesNumber = (kind) => kind === "number" || kind === "string";

/**
 * The compressor's `convertsUnknown` and `throwsForBigInt`, as its
 * corrections read them: a `valueOf` or `toString` may run, or a mix throw.
 * @param {SyntaxReader} tree the tree
 * @param {string} operator a binary operator, not a relation
 * @param {number} left its left operand
 * @param {number} right its right operand
 * @param {SideEffectsContext} context what names hold
 * @returns {boolean} whether applying it may run code or throw, its operands aside
 */
const binaryConverts = (tree, operator, left, right, context) => {
	const leftKind = convertedKind(tree, left, context);
	const rightKind = convertedKind(tree, right, context);
	if (leftKind === undefined || rightKind === undefined) {
		// The compressor's `pureConversions`, as other minifiers assume: no
		// `valueOf` or `toString` runs, though a bigint mix still throws.
		return (
			context.comparesConvert !== false ||
			leftKind === "bigint" ||
			rightKind === "bigint"
		);
	}
	if (operator === "+" && (leftKind === "string" || rightKind === "string")) {
		return false;
	}
	if (leftKind === "bigint" || rightKind === "bigint") {
		// A bigint mixes with nothing else, `>>>` throws on one, and so do a
		// division by `0n` and a negative exponent, which no literal is.
		if (leftKind !== rightKind || operator === ">>>") return true;
		if (operator !== "/" && operator !== "%" && operator !== "**") return false;
		const divisor = unwrap(tree, right);
		if (tree.type(divisor) !== NodeType.Literal) return true;
		return operator !== "**" && !tree.value(divisor);
	}
	return !(becomesNumber(leftKind) && becomesNumber(rightKind));
};

/**
 * The compressor's `comparesUnknown`: a strict comparison converts nothing,
 * and nothing equals `null` or `undefined` loosely but by its type.
 * @param {SyntaxReader} tree the tree
 * @param {string} operator a comparison's operator
 * @param {number} left its left side
 * @param {number} right its right side
 * @param {SideEffectsContext} context what names and annotations do
 * @returns {boolean} whether it may convert what may be an object, running its methods
 */
const comparisonConverts = (tree, operator, left, right, context) => {
	if (operator === "===" || operator === "!==") return false;
	if (
		(operator === "==" || operator === "!=") &&
		(isNullish(tree, left) || isNullish(tree, right))
	) {
		return false;
	}
	return (
		primitiveKind(tree, left, 3, context) === undefined ||
		primitiveKind(tree, right, 3, context) === undefined
	);
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} field a list `Field`
 * @param {number} node the node holding the list
 * @param {SideEffectsContext} context what names and annotations do
 * @returns {boolean} whether any item has effects, a spread where `spreadRuns` does not rule it out
 */
const listHasSideEffects = (tree, field, node, context) => {
	const count = tree.fieldCount(field, node);
	for (let i = 0; i < count; i++) {
		const item = tree.field(i, field, node);
		if (
			item !== 0 &&
			(tree.type(item) === NodeType.SpreadElement
				? spreadHasSideEffects(tree, item, node, context)
				: hasSideEffects(tree, item, context))
		) {
			return true;
		}
	}
	return false;
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} spread a spread
 * @param {number} container the array, call or object listing it
 * @param {SideEffectsContext} context what names and annotations do
 * @returns {boolean} whether spreading it has effects: an iterator or a getter may run
 */
const spreadHasSideEffects = (tree, spread, container, context) =>
	context.spreadRuns === undefined ||
	context.spreadRuns(spread, container) ||
	hasSideEffects(tree, tree.field(0, Field.argument, spread), context);

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} node a class
 * @param {SideEffectsContext} context what names and annotations do
 * @param {boolean} constructs whether a `this` it extends is known to be a constructor, as a static value's is
 * @param {string=} made the name of the class whose static value it is, made by then, which its heritage may read where it names no class of its own
 * @returns {boolean} whether making it may have effects
 */
const classHasSideEffects = (tree, node, context, constructs, made) => {
	const superClass = unwrap(tree, tree.field(0, Field.superClass, node));
	const id = tree.field(0, Field.id, node);
	if (
		superClass !== 0 &&
		!(
			constructs &&
			(tree.type(superClass) === NodeType.ThisExpression ||
				(made !== undefined &&
					tree.type(superClass) === NodeType.Identifier &&
					tree.name(superClass) === made &&
					(id === 0 || tree.name(id) !== made)))
		) &&
		((context.comparesConvert !== false &&
			extendsNoConstructor(tree, superClass)) ||
			(context.heritageConstructs !== undefined &&
				!context.heritageConstructs(superClass)) ||
			hasSideEffects(tree, superClass, context))
	) {
		return true;
	}
	const body = tree.field(0, Field.body, node);
	const count = tree.fieldCount(Field.body, body);
	for (let i = 0; i < count; i++) {
		const member = tree.field(i, Field.body, body);
		const type = tree.type(member);
		// A computed key converts to a name, which may be `prototype`, the one
		// a static member throws on; its own effects the member's checks read.
		if (
			type !== NodeType.StaticBlock &&
			tree.flag(Flag.computed, member) &&
			keyConverts(tree, member, context)
		) {
			return true;
		}
		const value =
			type === NodeType.PropertyDefinition && tree.flag(Flag.static, member)
				? unwrap(tree, tree.field(0, Field.value, member))
				: 0;
		// A static value's `this` is the class, a constructor to extend; its
		// computed key runs first, `static [n++] = class {}`.
		if (value !== 0 && tree.type(value) === NodeType.ClassExpression) {
			if (
				(tree.flag(Flag.computed, member) &&
					hasSideEffects(tree, tree.field(0, Field.key, member), context)) ||
				classHasSideEffects(
					tree,
					value,
					context,
					true,
					id === 0 ? undefined : tree.name(id)
				)
			) {
				return true;
			}
			continue;
		}
		if (
			type === NodeType.StaticBlock
				? blockHasSideEffects(tree, member, context)
				: memberHasSideEffects(
						tree,
						member,
						type === NodeType.PropertyDefinition &&
							tree.flag(Flag.static, member),
						context
					)
		) {
			return true;
		}
	}
	return false;
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} node a property, method or field of an object or class
 * @param {boolean} valueRuns whether its value runs where it is defined: an object's, a static field's
 * @param {SideEffectsContext} context what names and annotations do
 * @returns {boolean} whether defining it has effects
 */
const memberHasSideEffects = (tree, node, valueRuns, context) => {
	if (tree.flag(Flag.computed, node)) {
		const key = tree.field(0, Field.key, node);
		if (
			(context.comparesConvert === true &&
				convertedKind(tree, key, context) === undefined &&
				!readsKeySymbol(key, context)) ||
			hasSideEffects(tree, key, context)
		) {
			return true;
		}
	}
	const value = tree.field(0, Field.value, node);
	return valueRuns && value !== 0 && hasSideEffects(tree, value, context);
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} target what an element or a property of a declared pattern binds
 * @param {SideEffectsContext} context what names and annotations do
 * @returns {boolean} whether binding it may have effects: its default value has, or a nested pattern reads a value not known
 */
const targetHasSideEffects = (tree, target, context) => {
	if (tree.type(target) === NodeType.AssignmentPattern) {
		if (hasSideEffects(tree, tree.field(0, Field.right, target), context)) {
			return true;
		}
		target = tree.field(0, Field.left, target);
	} else if (tree.type(target) === NodeType.RestElement) {
		target = tree.field(0, Field.argument, target);
	}
	return tree.type(target) !== NodeType.Identifier;
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} pattern a declared name or a destructuring pattern
 * @param {number} init the value it takes apart, `0` for none
 * @param {SideEffectsContext} context what names and annotations do
 * @returns {boolean} whether binding it may have effects beyond those of the value: a getter, an iterator, a default value or a computed key may run code, or the value may be `null`
 */
const patternHasSideEffects = (tree, pattern, init, context) => {
	const type = tree.type(pattern);
	if (type === NodeType.Identifier) return false;
	const source = unwrap(tree, init);
	const isName = source !== 0 && tree.type(source) === NodeType.Identifier;
	const known =
		isName && context.readValue !== undefined ? context.readValue(source) : 0;
	const value = known === 0 ? source : unwrap(tree, known);
	if (type === NodeType.ArrayPattern) {
		// Only these are known to iterate by a built-in iterator.
		if (
			tree.type(value) !== NodeType.ArrayExpression &&
			(tree.type(value) !== NodeType.Literal ||
				typeof tree.value(value) !== "string")
		) {
			return true;
		}
		const count = tree.fieldCount(Field.elements, pattern);
		for (let i = 0; i < count; i++) {
			const element = tree.field(i, Field.elements, pattern);
			if (element !== 0 && targetHasSideEffects(tree, element, context)) {
				return true;
			}
		}
		return false;
	}
	// A property is read as by a member expression, so it is judged as one.
	const isPlain = isName && context.readsGlobalMember(source);
	if (!isPlain && mayThrowOnAccess(tree, value, true)) return true;
	const count = tree.fieldCount(Field.properties, pattern);
	for (let i = 0; i < count; i++) {
		const property = tree.field(i, Field.properties, pattern);
		if (
			tree.type(property) === NodeType.Property &&
			((isPlain &&
				mayRefuseRead(
					tree,
					tree.field(0, Field.key, property),
					tree.flag(Flag.computed, property)
				)) ||
				memberHasSideEffects(tree, property, false, context) ||
				targetHasSideEffects(
					tree,
					tree.field(0, Field.value, property),
					context
				))
		) {
			return true;
		}
	}
	return false;
};

/**
 * @param {number} key a computed key
 * @param {SideEffectsContext} context what names hold
 * @returns {boolean} whether it is a well-known symbol, which converts to itself
 */
const readsKeySymbol = (key, context) =>
	context.readsWellKnownSymbol !== undefined &&
	context.readsWellKnownSymbol(key);

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} member a class member with a computed key
 * @param {SideEffectsContext} context what names and annotations do
 * @returns {boolean} whether converting its key may run code or name `prototype`, which a static member throws on
 */
const keyConverts = (tree, member, context) => {
	const key = unwrap(tree, tree.field(0, Field.key, member));
	if (tree.type(key) === NodeType.Literal) {
		const value = tree.value(key);
		// A regular expression converts by its prototype's `toString`.
		if (typeof value !== "object" || value === null) {
			return tree.flag(Flag.static, member) && String(value) === "prototype";
		}
	}
	if (
		tree.type(key) === NodeType.TemplateLiteral &&
		tree.flag(Flag.static, member) &&
		tree.fieldCount(Field.expressions, key) === 0 &&
		/** @type {{ cooked: string | null }} */ (
			tree.value(tree.field(0, Field.quasis, key))
		).cooked === "prototype"
	) {
		return true;
	}
	// A number converts by no code, and never to `prototype`.
	const kind = primitiveKind(tree, key, 3, context);
	if (kind === "number" || kind === "bigint" || kind === "numeric") {
		return false;
	}
	// The compressor takes a conversion to run nothing, as other minifiers do.
	if (context.comparesConvert === false || readsKeySymbol(key, context)) {
		return false;
	}
	return context.pureConversions !== true || tree.flag(Flag.static, member);
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} block a static block
 * @param {SideEffectsContext} context what names and annotations do
 * @returns {boolean} whether running it may have effects: a statement but one declaring names, a function or a class, or an expression, each running nothing
 */
const blockHasSideEffects = (tree, block, context) => {
	const count = tree.fieldCount(Field.body, block);
	for (let i = 0; i < count; i++) {
		const statement = tree.field(i, Field.body, block);
		switch (tree.type(statement)) {
			case NodeType.EmptyStatement:
			case NodeType.FunctionDeclaration:
				break;
			case NodeType.ExpressionStatement:
				if (
					hasSideEffects(
						tree,
						tree.field(0, Field.expression, statement),
						context
					)
				) {
					return true;
				}
				break;
			case NodeType.ClassDeclaration:
				if (hasSideEffects(tree, statement, context)) return true;
				break;
			case NodeType.VariableDeclaration: {
				// A pattern reads what it takes apart, which may run a getter.
				const declarations = tree.fieldCount(Field.declarations, statement);
				for (let j = 0; j < declarations; j++) {
					const declarator = tree.field(j, Field.declarations, statement);
					if (
						tree.type(tree.field(0, Field.id, declarator)) !==
						NodeType.Identifier
					) {
						return true;
					}
				}
				if (ruledSideEffects(tree, statement, context)) return true;
				break;
			}
			default:
				return true;
		}
	}
	return false;
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} node the left side of an `instanceof`
 * @returns {boolean} whether it is a primitive or an object made in place whose prototypes are built-ins', which no proxy's trap reads
 */
const walksPrototypesQuietly = (tree, node) => {
	node = unwrap(tree, node);
	switch (tree.type(node)) {
		case NodeType.Literal:
		case NodeType.TemplateLiteral:
		case NodeType.ArrayExpression:
		case NodeType.FunctionExpression:
		case NodeType.ArrowFunctionExpression:
			return true;
		case NodeType.ObjectExpression: {
			// A `__proto__` key sets the prototype, which may be a proxy.
			const count = tree.fieldCount(Field.properties, node);
			for (let i = 0; i < count; i++) {
				const property = tree.field(i, Field.properties, node);
				if (tree.type(property) !== NodeType.Property) return false;
				const key = tree.field(0, Field.key, property);
				if (
					!tree.flag(Flag.computed, property) &&
					(tree.type(key) === NodeType.Identifier
						? tree.name(key)
						: tree.value(key)) === "__proto__"
				) {
					return false;
				}
			}
			return true;
		}
		default:
			return false;
	}
};

/**
 * `in` taken as running nothing, where it asks an object literal
 * for a string or number key: `Object.prototype` holds no trap to run.
 * @param {SyntaxReader} tree the tree
 * @param {number} left the key asked for
 * @param {number} right the object asked
 * @param {SideEffectsContext} context what names do
 * @returns {boolean} whether the `in` neither throws nor runs code, its operands' own effects aside
 */
const asksLiteralQuietly = (tree, left, right, context) => {
	const key = unwrap(tree, left);
	if (tree.type(key) !== NodeType.Literal) return false;
	const kind = typeof tree.value(key);
	if (kind !== "string" && kind !== "number") return false;
	const object = unwrap(tree, right);
	const value =
		context.readValue !== undefined && tree.type(object) === NodeType.Identifier
			? unwrap(tree, context.readValue(object))
			: object;
	return (
		tree.type(value) === NodeType.ObjectExpression &&
		walksPrototypesQuietly(tree, value)
	);
};

/**
 * The compressor's `extendsNoConstructor`: what defining a class throws on.
 * @param {SyntaxReader} tree the tree
 * @param {number} node a class's heritage, past parentheses
 * @returns {boolean} whether it is no constructor: an arrow, an async or generator function, a literal other than `null`
 */
const extendsNoConstructor = (tree, node) => {
	switch (tree.type(node)) {
		case NodeType.ArrowFunctionExpression:
		case NodeType.ObjectExpression:
		case NodeType.ArrayExpression:
		case NodeType.TemplateLiteral:
			return true;
		case NodeType.FunctionExpression:
			return tree.flag(Flag.async, node) || tree.flag(Flag.generator, node);
		case NodeType.Literal:
			return tree.textOf(Part.raw, node) !== "null";
		default:
			return false;
	}
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} left a logical expression's left operand
 * @param {string | null} operator its operator
 * @returns {boolean} whether a literal starting the same operator's chain prevents its right operand from running
 */
const skipsRight = (tree, left, operator) => {
	// Recursive checks visit every prefix; limit how far this searches.
	for (
		let depth = 3;
		depth > 0 &&
		tree.type(left) === NodeType.LogicalExpression &&
		tree.textOf(Part.operator, left) === operator;
		depth--
	) {
		left = unwrap(tree, tree.field(0, Field.left, left));
	}
	if (tree.type(left) !== NodeType.Literal) return false;
	const value = tree.value(left);
	// A regular expression is an object, whichever value it reads as.
	if (/** @type {string} */ (tree.textOf(Part.raw, left)).startsWith("/")) {
		return operator !== "&&";
	}
	if (operator === "&&") return !value;
	if (operator === "||") return Boolean(value);
	return value !== null;
};

/**
 * @param {string} operator a comparison's operator
 * @param {string} left its left side
 * @param {string} right its right side
 * @returns {boolean | undefined} what it answers, undefined for another operator
 */
const compareStrings = (operator, left, right) => {
	switch (operator) {
		case "===":
		case "==":
			return left === right;
		case "!==":
		case "!=":
			return left !== right;
		case "<":
			return left < right;
		case ">":
			return left > right;
		case "<=":
			return left <= right;
		case ">=":
			return left >= right;
	}
};

/**
 * Whether a `typeof` test lets a name's read run only where the name is
 * bound, as `typeof x < "u" && x` reads `x`: `"undefined"` makes it answer not `truth`.
 * @param {SyntaxReader} tree the tree
 * @param {number} test the test
 * @param {boolean} truth the answer the read runs on
 * @param {number} read the read, past parentheses
 * @returns {boolean} true where the read cannot throw for an unbound name
 */
const guardsRead = (tree, test, truth, read) => {
	test = unwrap(tree, test);
	if (
		tree.type(read) !== NodeType.Identifier ||
		tree.type(test) !== NodeType.BinaryExpression
	) {
		return false;
	}
	const left = unwrap(tree, tree.field(0, Field.left, test));
	const right = unwrap(tree, tree.field(0, Field.right, test));
	const typeofFirst = tree.type(left) === NodeType.UnaryExpression;
	const unary = typeofFirst ? left : right;
	const literal = typeofFirst ? right : left;
	if (
		tree.type(unary) !== NodeType.UnaryExpression ||
		tree.textOf(Part.operator, unary) !== "typeof" ||
		tree.type(literal) !== NodeType.Literal
	) {
		return false;
	}
	const name = unwrap(tree, tree.field(0, Field.argument, unary));
	const text = tree.value(literal);
	if (
		typeof text !== "string" ||
		tree.type(name) !== NodeType.Identifier ||
		tree.name(name) !== tree.name(read)
	) {
		return false;
	}
	const operator = /** @type {string} */ (tree.textOf(Part.operator, test));
	const answer = typeofFirst
		? compareStrings(operator, "undefined", text)
		: compareStrings(operator, text, "undefined");
	return answer === !truth;
};

/**
 * @param {SyntaxReader} tree the tree
 * @param {number} test what decides whether the branch runs
 * @param {boolean} truth the answer it runs on
 * @param {number} branch the branch
 * @param {SideEffectsContext} context what names and annotations do
 * @returns {boolean} whether running the branch may have effects, a name a `typeof` test shows bound read without
 */
const branchHasSideEffects = (tree, test, truth, branch, context) => {
	const read = unwrap(tree, branch);
	return guardsRead(tree, test, truth, read)
		? context.readHasSideEffects(read, true)
		: hasSideEffects(tree, branch, context);
};

/**
 * `has_side_effects`, the compressor's rules, read off a
 * `SyntaxTree`; a spread and a `typeof` of a name in its dead zone count.
 * @param {SyntaxReader} tree the tree
 * @param {number} node an expression
 * @param {SideEffectsContext} context what names and annotations do
 * @returns {boolean} whether evaluating it may do anything but make its value: call, write, throw or run a getter
 */
const hasSideEffects = (tree, node, context) => {
	node = unwrap(tree, node);
	if (context.decides !== undefined) {
		const decided = context.decides(node);
		if (decided !== undefined) return decided;
	}
	return ruledSideEffects(tree, node, context);
};

/**
 * `hasSideEffects` of a node, by the rules alone.
 * @param {SyntaxReader} tree the tree
 * @param {number} node an expression or a declaration, unwrapped
 * @param {SideEffectsContext} context what names and annotations do
 * @returns {boolean} whether evaluating it may do anything but make its value
 */
const ruledSideEffects = (tree, node, context) => {
	const type = tree.type(node);
	if (INERT_NODE_TYPES[type] === 1) return false;
	switch (type) {
		case NodeType.VariableDeclaration: {
			// `using` disposes of its values when the block ends.
			const kind = tree.textOf(Part.kind, node);
			if (kind === "using" || kind === "await using") return true;
			const count = tree.fieldCount(Field.declarations, node);
			for (let i = 0; i < count; i++) {
				const declarator = tree.field(i, Field.declarations, node);
				const init = tree.field(0, Field.init, declarator);
				if (
					(init !== 0 && hasSideEffects(tree, init, context)) ||
					patternHasSideEffects(
						tree,
						tree.field(0, Field.id, declarator),
						init,
						context
					)
				) {
					return true;
				}
			}
			return false;
		}
		case NodeType.Identifier:
			return context.readHasSideEffects(node, false);
		case NodeType.TemplateLiteral: {
			const count = tree.fieldCount(Field.expressions, node);
			for (let i = 0; i < count; i++) {
				// A substitution converts to a string, an object by its methods.
				const expression = tree.field(i, Field.expressions, node);
				if (
					(context.pureConversions !== true &&
						convertedKind(tree, expression, context) === undefined) ||
					hasSideEffects(tree, expression, context)
				) {
					return true;
				}
			}
			return false;
		}
		case NodeType.SequenceExpression:
			return listHasSideEffects(tree, Field.expressions, node, context);
		case NodeType.ArrayExpression:
			return listHasSideEffects(tree, Field.elements, node, context);
		case NodeType.BinaryExpression: {
			const operator = /** @type {string} */ (tree.textOf(Part.operator, node));
			const left = tree.field(0, Field.left, node);
			const right = tree.field(0, Field.right, node);
			// `in` and `instanceof` throw on what is no object, or run a getter;
			// a private name's `in` asks a literal object only its own fields.
			if (operator === "in" || operator === "instanceof") {
				if (
					operator === "instanceof" &&
					context.answersInstanceof !== undefined &&
					walksPrototypesQuietly(tree, left) &&
					tree.type(unwrap(tree, right)) === NodeType.Identifier &&
					context.answersInstanceof(unwrap(tree, right))
				) {
					return (
						hasSideEffects(tree, left, context) ||
						hasSideEffects(tree, right, context)
					);
				}
				if (
					operator === "in" &&
					asksLiteralQuietly(tree, left, right, context)
				) {
					return (
						hasSideEffects(tree, left, context) ||
						hasSideEffects(tree, right, context)
					);
				}
				if (
					operator === "instanceof" ||
					tree.type(left) !== NodeType.PrivateIdentifier
				) {
					return true;
				}
				// `#x in 1` throws: a primitive has no private names to ask.
				switch (tree.type(unwrap(tree, right))) {
					case NodeType.ArrayExpression:
					case NodeType.ObjectExpression:
					case NodeType.FunctionExpression:
					case NodeType.ArrowFunctionExpression:
					case NodeType.ClassExpression:
						return (
							mayThrowOnAccess(tree, right, true) ||
							hasSideEffects(tree, right, context)
						);
					default:
						return true;
				}
			}
			if (
				context.comparesConvert === true &&
				RELATION_OPERATORS.has(operator) &&
				comparisonConverts(tree, operator, left, right, context)
			) {
				return true;
			}
			if (
				context.pureConversions !== true &&
				!RELATION_OPERATORS.has(operator) &&
				binaryConverts(tree, operator, left, right, context)
			) {
				return true;
			}
			return (
				hasSideEffects(tree, left, context) ||
				hasSideEffects(tree, right, context)
			);
		}
		case NodeType.LogicalExpression: {
			const left = tree.field(0, Field.left, node);
			const operator = tree.textOf(Part.operator, node);
			const right = tree.field(0, Field.right, node);
			return (
				hasSideEffects(tree, left, context) ||
				(!skipsRight(tree, unwrap(tree, left), operator) &&
					(operator === "??"
						? hasSideEffects(tree, right, context)
						: branchHasSideEffects(
								tree,
								left,
								operator === "&&",
								right,
								context
							)))
			);
		}
		case NodeType.ConditionalExpression: {
			const test = tree.field(0, Field.test, node);
			return (
				hasSideEffects(tree, test, context) ||
				branchHasSideEffects(
					tree,
					test,
					true,
					tree.field(0, Field.consequent, node),
					context
				) ||
				branchHasSideEffects(
					tree,
					test,
					false,
					tree.field(0, Field.alternate, node),
					context
				)
			);
		}
		case NodeType.UnaryExpression: {
			const operator = tree.textOf(Part.operator, node);
			if (operator === "delete") return true;
			const argument = unwrap(tree, tree.field(0, Field.argument, node));
			// `typeof` reads a name nothing declares without a throw.
			if (
				operator === "typeof" &&
				tree.type(argument) === NodeType.Identifier
			) {
				return context.readHasSideEffects(argument, true);
			}
			const kind =
				context.pureConversions !== true &&
				(operator === "-" || operator === "~" || operator === "+")
					? convertedKind(tree, argument, context)
					: "number";
			// A negation converts, a bigint `+` throws.
			if (
				kind === undefined ||
				(operator === "+" ? !becomesNumber(kind) : kind === "primitive")
			) {
				return true;
			}
			return hasSideEffects(tree, argument, context);
		}
		case NodeType.ObjectExpression: {
			const count = tree.fieldCount(Field.properties, node);
			for (let i = 0; i < count; i++) {
				const property = tree.field(i, Field.properties, node);
				if (
					tree.type(property) === NodeType.Property
						? memberHasSideEffects(tree, property, true, context)
						: spreadHasSideEffects(tree, property, node, context)
				) {
					return true;
				}
			}
			return false;
		}
		case NodeType.ClassExpression:
		case NodeType.ClassDeclaration:
			return classHasSideEffects(tree, node, context, false);
		case NodeType.MemberExpression: {
			// A read skipped on `null` may still run a getter on what it reads.
			if (context.pureGetters === false) return true;
			const optional = tree.flag(Flag.optional, node);
			const object = unwrap(tree, tree.field(0, Field.object, node));
			if (
				!optional &&
				!tree.flag(Flag.computed, node) &&
				tree.type(object) === NodeType.Identifier &&
				context.readsGlobalMember(object) &&
				!mayRefuseRead(tree, tree.field(0, Field.property, node), false)
			) {
				return false;
			}
			if (
				!optional &&
				context.readsPrototypeMember !== undefined &&
				context.readsPrototypeMember(node)
			) {
				return false;
			}
			const value =
				context.readValue !== undefined &&
				tree.type(object) === NodeType.Identifier
					? context.readValue(object)
					: 0;
			const target = unwrap(tree, value === 0 ? object : value);
			const strict = context.pureGetters !== true;
			const targetType = tree.type(target);
			if (
				(optional
					? // Skipped on `null` or `undefined`, a read of a literal never
						// either still runs its getter.
						(targetType === NodeType.ObjectExpression ||
							targetType === NodeType.ClassExpression ||
							targetType === NodeType.ClassDeclaration) &&
						mayThrowOnAccess(tree, target, strict)
					: mayThrowOnAccess(tree, target, strict)) ||
				(strict &&
					context.inheritsGetter !== undefined &&
					!readsOwnPrototype(tree, node, target) &&
					context.inheritsGetter(target))
			) {
				return true;
			}
			if (tree.flag(Flag.computed, node)) {
				const property = tree.field(0, Field.property, node);
				if (
					(context.comparesConvert === true &&
						convertedKind(tree, property, context) === undefined &&
						!readsKeySymbol(property, context)) ||
					hasSideEffects(tree, property, context)
				) {
					return true;
				}
			}
			return hasSideEffects(tree, object, context);
		}
		case NodeType.ChainExpression:
			// What a chain reads or calls past its nullish start never runs.
			return (
				!shortCircuits(tree, node) &&
				hasSideEffects(tree, tree.field(0, Field.expression, node), context)
			);
		case NodeType.CallExpression:
		case NodeType.NewExpression:
			return (
				!context.isPureCall(node) ||
				listHasSideEffects(tree, Field.arguments, node, context)
			);
		case NodeType.TaggedTemplateExpression:
			return (
				!context.isPureCall(node) ||
				listHasSideEffects(
					tree,
					Field.expressions,
					tree.field(0, Field.quasi, node),
					context
				)
			);
		default:
			return true;
	}
};

module.exports.EQUALITIES = EQUALITIES;
module.exports.INERT_TYPES = INERT_TYPES;
module.exports.PLAIN_MEMBER_GLOBALS = PLAIN_MEMBER_GLOBALS;
module.exports.PURE_ANNOTATION = PURE_ANNOTATION;
module.exports.RELATION_OPERATORS = RELATION_OPERATORS;
module.exports.TYPEOF_RESULTS = TYPEOF_RESULTS;
module.exports.convertedKind = convertedKind;
module.exports.evaluateNativeConditions = evaluateNativeConditions;
module.exports.extendsNoConstructor = extendsNoConstructor;
module.exports.globalsReadWithoutEffect = globalsReadWithoutEffect;
module.exports.hasSideEffects = hasSideEffects;
module.exports.mayRefuseRead = mayRefuseRead;
module.exports.mayThrowOnAccess = mayThrowOnAccess;
module.exports.primitiveKind = primitiveKind;
module.exports.selectNativeNames = selectNativeNames;
