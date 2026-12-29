/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

/*
	Ported from terser (https://github.com/terser/terser), under its license:

	Copyright 2012-2018 (c) Mihai Bazon <mihai.bazon@gmail.com>

	Redistribution and use in source and binary forms, with or without
	modification, are permitted provided that the following conditions
	are met:

	    * Redistributions of source code must retain the above
	      copyright notice, this list of conditions and the following
	      disclaimer.

	    * Redistributions in binary form must reproduce the above
	      copyright notice, this list of conditions and the following
	      disclaimer in the documentation and/or other materials
	      provided with the distribution.

	THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDER "AS IS" AND ANY
	EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
	IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
	PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER BE
	LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY,
	OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
	PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
	PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
	THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR
	TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF
	THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
	SUCH DAMAGE.
*/

"use strict";

// cspell:ignore Mihai Bazon FUNARG DEFUN NOINLINE

// What the JavaScript printer and the compression plugin read of a parsed tree, a
// node at a time: its types and children as the original's conversion has them,
// the comments on its tokens and what a name prints as.

const {
	DECLARES_CLASS,
	DECLARES_CONST,
	DECLARES_DEF_CLASS,
	DECLARES_FUNARG,
	DECLARES_LET,
	isMinifierVariable
} = require("./ScopeAnalyzer");
const { NODE_FIELDS } = require("./data");
const { A, Field, Flag, NodeType, Part } = require("./syntax-parser");

/** @import { MinifierVariable, TreeDefinition, TreeNames, TreeTokens } from "./syntax-printer.js" */

// The print in progress, as `startReading` was given it.
const NO_TYPES = new Uint8Array(0);
/** @type {Uint8Array} */
let printedTypes = NO_TYPES;
/** @type {TreeTokens | null} */
let commentTokens = null;
/** @type {Uint8Array} */
let commentFlags = new Uint8Array(0);
let firstToken = 0;
/** @type {TreeDefinition[] | null} */
let mangledNames = null;
/** @type {Map<number, string> | null} */
let sourceNames = null;

// By parameter a function declares for a call, the name it prints, none other's anywhere.
/** @type {Map<TreeDefinition, string>} */
const hoistedNames = new Map();
// The last tokens of the function declarations, read once a comment asks.
/** @type {Set<number> | null} */
let declarationEnds = null;
// The indexes into `commentFlags` of the tokens with a flag, ascending.
/** @type {number[]} */
const flaggedTokens = [];

/**
 * Reading a typed array past its end slows every read of it down, so what is
 * kept by node leaves room for the nodes an edit of the tree adds.
 * @param {number} count how many nodes the tree has
 * @returns {number} how many a column by node is made for
 */
const columnSizeFor = (count) => count + (count >> 6) + 256;

/**
 * Keep the common lookup small enough to inline, and in the column's bounds:
 * nodes added by an edit can be past its end, or have no converted type in it.
 * @param {number} node a node, or an import's attributes as the negated import
 * @returns {number} its type as the original's conversion types it
 */
const typeOf = (node) =>
	(node >>> 0 < printedTypes.length && printedTypes[node]) || liveTypeOf(node);

/**
 * @param {number} node a node in the current tree
 * @returns {number} its converted type, including any visitor edits
 */
const liveTypeOf = (node) => {
	// An import's attributes are addressed as the negated import.
	if (node < 0) return NodeType.ObjectExpression;
	const type = A._tree._types[node];
	switch (type) {
		case NodeType.FunctionDeclaration:
			return A.field(0, Field.id, node) === 0
				? NodeType.FunctionExpression
				: type;
		case NodeType.ClassDeclaration:
			return A.field(0, Field.id, node) === 0 ? NodeType.ClassExpression : type;
		case NodeType.Literal:
			return A.value(node) === Infinity ? NodeType.Identifier : type;
		case NodeType.ImportAttribute:
			return NodeType.Property;
		default:
			return type;
	}
};

/**
 * @param {number} node a node, 0 for none
 * @returns {number} the node parentheses around it hold, which the original's tree has instead
 */
const unwrap = (node) => {
	const types = A._tree._types;
	while (node !== 0 && types[node] === NodeType.ParenthesizedExpression) {
		node = A.field(0, Field.expression, node);
	}
	return node;
};

/**
 * @param {number} field the `Field`
 * @param {number} node a node
 * @returns {number} the node the field holds, past parentheses, 0 for none
 */
const childOf = (field, node) => {
	const tree = A._tree;
	// Read `field(0, ...)` in place on this hot path.
	const encoded =
		tree._fieldSlots[tree._types[node] * tree._fieldStride + field];
	if (encoded === -1) return 0;
	const slot = tree._slots[tree._bases[node] + (encoded >> 1)];
	let child =
		(encoded & 1) === 0
			? slot
			: tree._listLengths[slot] === 0
				? 0
				: tree._listItems[tree._listStarts[slot]];
	// `unwrap`, in place: this runs for most nodes many times over
	const types = A._tree._types;
	while (child !== 0 && types[child] === NodeType.ParenthesizedExpression) {
		child = A.field(0, Field.expression, child);
	}
	return child;
};

/**
 * @param {number} i the item's index
 * @param {number} field the `Field`, a list
 * @param {number} node a node
 * @returns {number} the list's `i`-th node, past parentheses, 0 for a hole
 */
const itemOf = (i, field, node) => unwrap(A.field(i, field, node));

/**
 * @param {number} node a node
 * @returns {string} an identifier's name, a literal `Infinity`'s too
 */
const nameOf = (node) => {
	const type = A.type(node);
	if (type === NodeType.Literal) return "Infinity";
	if (type === NodeType.ThisExpression) return "this";
	const definition = mangledNames === null ? null : mangledNames[node];
	return (definition && hoistedNames.get(definition)) || A.name(node);
};

/**
 * @param {number} node an identifier
 * @returns {string} its name as the source spells it, whatever name was written on it since
 */
const sourceNameOf = (node) => {
	const definition = mangledNames === null ? null : mangledNames[node];
	return (
		(sourceNames !== null && sourceNames.get(node)) ||
		(definition ? definition.name : A.name(node))
	);
};

/**
 * @param {number} node a binary-like node, as `isBinary` finds one
 * @returns {string} its operator, which an assignment pattern leaves implicit
 */
const operatorOf = (node) =>
	typeOf(node) === NodeType.AssignmentPattern
		? "="
		: /** @type {string} */ (A.textOf(Part.operator, node));

/**
 * @param {number} type a node's type
 * @returns {boolean} whether it is a function
 */
const isLambdaType = (type) =>
	type === NodeType.FunctionExpression ||
	type === NodeType.ArrowFunctionExpression ||
	type === NodeType.FunctionDeclaration;

/**
 * @param {number} type a node's type
 * @returns {boolean} whether it is a call or a `new`
 */
const isCallType = (type) =>
	type === NodeType.CallExpression || type === NodeType.NewExpression;

/**
 * @param {number} type a node's type
 * @returns {boolean} whether it is a class
 */
const isClassType = (type) =>
	type === NodeType.ClassDeclaration || type === NodeType.ClassExpression;

/**
 * @param {number} type a node's type
 * @returns {boolean} whether it is `Unary`
 */
const isUnaryType = (type) =>
	type === NodeType.UnaryExpression || type === NodeType.UpdateExpression;

/**
 * @param {number} node an expression
 * @returns {boolean} whether it is a unary operation written before its operand
 */
const isUnaryPrefix = (node) =>
	typeOf(node) === NodeType.UnaryExpression ||
	(typeOf(node) === NodeType.UpdateExpression && A.flag(Flag.prefix, node));

/**
 * @param {number} type a node's type
 * @returns {boolean} whether it is `Scope`
 */
const isScopeType = (type) =>
	type === NodeType.Program ||
	isLambdaType(type) ||
	isClassType(type) ||
	type === NodeType.StaticBlock;

/**
 * @param {number} node a property or import attribute
 * @returns {boolean} whether it is a key and its value, not a method or accessor
 */
const isKeyValue = (node) =>
	A.type(node) === NodeType.ImportAttribute ||
	(A.textOf(Part.kind, node) === "init" && !A.flag(Flag.method, node));

/**
 * `walk` stopped by `walk_abort`, over the tree.
 * @param {number} node the node walked from
 * @param {(node: number) => boolean | undefined} test true where found, false to skip a node's children
 * @returns {boolean} whether `test` found a node
 */
const findNode = (node, test) => A._tree.findNode(node, test);

/**
 * @param {number} token a token's number, 0 for none
 * @param {number} side 1 for the comments before it, 2 for those after
 * @returns {boolean} whether it has any there
 */
const hasComments = (token, side) =>
	token !== 0 && (commentFlags[token - firstToken] & side) !== 0;

/**
 * @param {number} node a node
 * @returns {boolean} whether a comment sits on its first or last token
 */
const hasEdgeComments = (node) => {
	if (commentTokens === null || flaggedTokens.length === 0) return false;
	const start = commentTokens.starts[node];
	if (start !== 0 && (commentFlags[start - firstToken] & 3) !== 0) return true;
	const end = commentTokens.ends[node];
	if (end === 0) return false;
	const flags = commentFlags[end - firstToken];
	return (flags & 1) !== 0 || ((flags & 2) !== 0 && !leavesCommentsNext(node));
};

/**
 * A function declaration joins no statement next to it, so the comments
 * after it print before the statement after it, which they open too.
 * @param {number} node a node with comments after its last token
 * @returns {boolean} whether it ends where a function declaration does, the comments after it opening the next token
 */
const leavesCommentsNext = (node) => {
	const { ends } = /** @type {TreeTokens} */ (commentTokens);
	if (declarationEnds === null) {
		declarationEnds = new Set();
		const types = A._tree._types;
		for (let i = 1; i < types.length; i++) {
			if (types[i] === NodeType.FunctionDeclaration) {
				declarationEnds.add(ends[i]);
			}
		}
	}
	return declarationEnds.has(ends[node]) && hasComments(ends[node] + 1, 1);
};

/**
 * @param {number} node a node
 * @returns {boolean} whether a comment printing sits at any of its tokens, which would go with it
 */
const holdsComments = (node) => {
	if (commentTokens === null || flaggedTokens.length === 0) return false;
	const start = commentTokens.starts[node];
	const end = commentTokens.ends[node];
	if (!flagsAnyToken(start, end)) return false;
	return (
		end <= start ||
		commentFlags[end - firstToken] !== 2 ||
		!leavesCommentsNext(node) ||
		flagsAnyToken(start, end - 1)
	);
};

/**
 * @param {number} start the first token
 * @param {number} end the last token
 * @returns {boolean} whether a comment printing sits at any token from `start` to `end`
 */
const flagsAnyToken = (start, end) => {
	// Token 0 is none, which holds no comment.
	const first = Math.max(start, 1) - firstToken;
	const last = end - firstToken;
	let low = 0;
	let high = flaggedTokens.length;
	while (low < high) {
		const middle = (low + high) >> 1;
		if (flaggedTokens[middle] < first) low = middle + 1;
		else high = middle;
	}
	return low < flaggedTokens.length && flaggedTokens[low] <= last;
};
const FUNCTION_TYPES = new Uint8Array(256);
FUNCTION_TYPES[NodeType.FunctionDeclaration] = 1;
FUNCTION_TYPES[NodeType.FunctionExpression] = 1;
FUNCTION_TYPES[NodeType.ArrowFunctionExpression] = 1;
const LOOP_TYPES = new Uint8Array(256);
LOOP_TYPES[NodeType.ForStatement] = 1;
LOOP_TYPES[NodeType.ForInStatement] = 1;
LOOP_TYPES[NodeType.ForOfStatement] = 1;
LOOP_TYPES[NodeType.WhileStatement] = 1;
LOOP_TYPES[NodeType.DoWhileStatement] = 1;

/**
 * @param {number} node an expression
 * @returns {boolean} whether it is the name `arguments`, which no `var` or function the body declares binds
 */
const isArgumentsName = (node) => {
	if (
		mangledNames === null ||
		typeOf(node) !== NodeType.Identifier ||
		A.name(node) !== "arguments"
	) {
		return false;
	}
	// The scope binds the function's own as a parameter of no node.
	const definition = mangledNames[node];
	return (
		isMinifierVariable(definition) &&
		definition.declarations === 1 << DECLARES_FUNARG
	);
};

/**
 * @param {number} node an expression
 * @returns {number} it without the parentheses around it
 */
const unparenthesized = (node) => {
	while (typeOf(node) === NodeType.ParenthesizedExpression) {
		node = childOf(Field.expression, node);
	}
	return node;
};

/**
 * @param {number} node an expression
 * @returns {boolean} whether it is a function, arrow or class without a name, which an initializer, assignment or property names
 */
const isAnonymousFunctionDefinition = (node) => {
	switch (typeOf(node)) {
		case NodeType.ArrowFunctionExpression:
			return true;
		case NodeType.FunctionExpression:
		case NodeType.ClassExpression:
			return A.field(0, Field.id, node) === 0;
		default:
			return false;
	}
};
/**
 * @param {number} node an import's or export's name, a literal where quoted
 * @returns {string} the name
 */
const moduleName = (node) =>
	A.type(node) === NodeType.Literal ? String(A.value(node)) : A.name(node);

// The assignment operators giving an anonymous function or class a name.
const NAMING_ASSIGNMENTS = new Set(["=", "&&=", "||=", "??="]);

const ANNOTATION = /[@#]__(PURE|INLINE|NOINLINE)__/;

const BASIC_IDENTIFIER = /^[a-z_$][a-z0-9_$]*$/i;

/**
 * @param {string[]} candidates the spellings
 * @returns {string} the first shortest
 */
const bestOf = (candidates) => {
	let best = candidates[0];
	let length = best.length;
	for (let i = 1; i < candidates.length; ++i) {
		if (candidates[i].length < length) {
			best = candidates[i];
			length = best.length;
		}
	}
	return best;
};

// Constant evaluation and printing ask for the same spellings repeatedly.
// Bounded across builds so distinct literals cannot retain an unbounded cache.
/** @type {Map<number, string> | undefined} */
let printedNumbers;

/**
 * @param {number} num a number
 * @returns {string} its shortest spelling
 */
const makeNum = (num) => {
	// Every other spelling of an integer below 1000 is as long or longer.
	if (num >= 0 && num < 1000 && Math.floor(num) === num) return `${num}`;
	if (printedNumbers === undefined) printedNumbers = new Map();
	const known = printedNumbers.get(num);
	if (known !== undefined) return known;
	const str = num.toString(10).replace(/^0\./, ".").replace("e+", "e");
	const candidates = [str];
	if (Math.floor(num) === num) {
		candidates.unshift(
			num < 0
				? `-0x${(-num).toString(16).toLowerCase()}`
				: `0x${num.toString(16).toLowerCase()}`
		);
	}
	/** @type {RegExpExecArray | null} */
	let match;
	if ((match = /^\.0+/.exec(str))) {
		const length = match[0].length;
		const digits = str.slice(length);
		candidates.push(`${digits}e-${digits.length + length - 1}`);
	} else if ((match = /0+$/.exec(str))) {
		const length = match[0].length;
		candidates.push(`${str.slice(0, -length)}e${length}`);
	} else if ((match = /^(\d)\.(\d+)e(-?\d+)$/.exec(str))) {
		candidates.push(
			`${match[1]}${match[2]}e${Number(match[3]) - match[2].length}`
		);
	}
	const best = bestOf(candidates);
	if (printedNumbers.size === 16384) printedNumbers.clear();
	printedNumbers.set(num, best);
	return best;
};
// Each node type's fields holding nodes, in the tree's order.
/** @type {number[][]} */
const CHILD_FIELDS = [];
for (const name of Object.keys(NODE_FIELDS)) {
	/** @type {number[]} */
	const fields = [];
	const spec = NODE_FIELDS[name];
	for (const part of spec === "" ? [] : spec.split(" ")) {
		const [fieldName, kind] = part.split(":", 2);
		if (kind === "node" || kind === "list") {
			fields.push(/** @type {Record<string, number>} */ (Field)[fieldName]);
		}
	}
	CHILD_FIELDS[/** @type {Record<string, number>} */ (NodeType)[name]] = fields;
}

/**
 * @param {number} key a key not computed: a name or a literal
 * @returns {string} the name the original holds for it
 */
const keyName = (key) =>
	A.type(key) === NodeType.Literal ? String(A.value(key)) : A.name(key);

/**
 * @param {number} type a node's type
 * @returns {boolean} whether it is `ForIn`, `for ... of` among them
 */
const isForInType = (type) =>
	type === NodeType.ForInStatement || type === NodeType.ForOfStatement;

/**
 * @param {number} node a node
 * @returns {boolean} whether it is `#x in y`
 */
const isPrivateIn = (node) =>
	typeOf(node) === NodeType.BinaryExpression &&
	A.type(A.field(0, Field.left, node)) === NodeType.PrivateIdentifier;

/**
 * @param {number} node a node
 * @returns {boolean} whether it is a number literal
 */
const isNumber = (node) =>
	typeOf(node) === NodeType.Literal && typeof A.value(node) === "number";

/**
 * @param {number} node a statement
 * @returns {boolean} whether it is a directive
 */
const isDirective = (node) =>
	typeOf(node) === NodeType.ExpressionStatement &&
	A.textOf(Part.directive, node) !== null;

/**
 * @param {number} node a statement
 * @returns {boolean} whether it is a string standing alone, not a directive
 */
const isStringStatement = (node) => {
	if (
		typeOf(node) !== NodeType.ExpressionStatement ||
		A.textOf(Part.directive, node) !== null
	) {
		return false;
	}
	const expression = childOf(Field.expression, node);
	return (
		typeOf(expression) === NodeType.Literal &&
		typeof A.value(expression) === "string"
	);
};

/**
 * @param {number} node a node walked
 * @returns {boolean | undefined} true for a call or an `import()`, false for a scope
 */
const findCall = (node) => {
	const type = typeOf(node);
	if (isScopeType(type)) return false;
	if (isCallType(type) || type === NodeType.ImportExpression) return true;
};

/**
 * @param {number} node a node walked
 * @returns {boolean | undefined} true for an `in`, false for a scope
 */
const findIn = (node) => {
	const type = typeOf(node);
	if (isScopeType(type) && type !== NodeType.ArrowFunctionExpression) {
		return false;
	}
	if (
		type === NodeType.BinaryExpression &&
		A.textOf(Part.operator, node) === "in"
	) {
		return true;
	}
};

// The statements whose body a block standing alone may be printed without
// its braces, by `NodeType`.
const HOLDS_BODY = new Uint8Array(256);
for (const type of [
	NodeType.IfStatement,
	NodeType.ForStatement,
	NodeType.ForInStatement,
	NodeType.ForOfStatement,
	NodeType.WhileStatement,
	NodeType.DoWhileStatement,
	NodeType.WithStatement,
	NodeType.LabeledStatement
]) {
	HOLDS_BODY[type] = 1;
}

/**
 * @param {MinifierVariable} definition a name's definition
 * @returns {boolean} whether a script's top-level binding is a global object property
 */
const isScriptGlobalProperty = (definition) =>
	definition.global &&
	!definition.undeclared &&
	definition.kind !== DECLARES_LET &&
	definition.kind !== DECLARES_CONST &&
	definition.kind !== DECLARES_CLASS &&
	definition.kind !== DECLARES_DEF_CLASS;

/**
 * @param {MinifierVariable} definition a name's definition
 * @returns {boolean} whether a script's top-level binding is lexical, not a global object property
 */
const isScriptLexicalBinding = (definition) =>
	definition.global &&
	!definition.undeclared &&
	(definition.kind === DECLARES_LET ||
		definition.kind === DECLARES_CONST ||
		definition.kind === DECLARES_CLASS ||
		definition.kind === DECLARES_DEF_CLASS);

/**
 * @param {number} node an expression
 * @returns {number} the node parentheses and a trailing sequence item hold
 */
const heldValue = (node) => {
	for (;;) {
		if (node === 0) return 0;
		const type = typeOf(node);
		if (type === NodeType.ParenthesizedExpression) {
			node = childOf(Field.expression, node);
		} else if (type === NodeType.SequenceExpression) {
			const count = A.fieldCount(Field.expressions, node);
			node = count === 0 ? 0 : itemOf(count - 1, Field.expressions, node);
		} else {
			return node;
		}
	}
};

/**
 * @param {number} node an expression
 * @param {number} index an index
 * @returns {boolean} whether it is that number written
 */
const isIndexLiteral = (node, index) =>
	typeOf(node) === NodeType.Literal && A.value(node) === index;

// What holds a list of statements, by `NodeType`; a function's body
// statements are walked with the function as their parent.
const LISTS_STATEMENTS = new Uint8Array(256);
for (const type of [
	NodeType.Program,
	NodeType.BlockStatement,
	NodeType.StaticBlock,
	NodeType.SwitchCase
]) {
	LISTS_STATEMENTS[type] = 1;
}

/**
 * Starts reading a tree being printed.
 * @param {Uint8Array | null} types by node, its converted type, null where visitors may edit the tree
 * @param {TreeTokens | null} tokens the tokens its nodes start and end at, null where no comment prints
 * @param {Uint8Array} flags by token, whether comments that print sit before and after it
 * @param {number} first the number of the source's first token
 * @param {TreeNames | null} names its names, null without scopes
 * @returns {void}
 */
const startReading = (types, tokens, flags, first, names) => {
	printedTypes = types === null ? NO_TYPES : types;
	commentTokens = tokens;
	commentFlags = flags;
	firstToken = first;
	mangledNames = names === null ? null : names.definitions;
	sourceNames = names === null ? null : names.sourceNames;
	declarationEnds = null;
};

/**
 * Lets go of the tree printed.
 * @returns {void}
 */
const stopReading = () => {
	startReading(null, null, new Uint8Array(0), 0, null);
	flaggedTokens.length = 0;
};

module.exports = {
	ANNOTATION,
	BASIC_IDENTIFIER,
	CHILD_FIELDS,
	FUNCTION_TYPES,
	HOLDS_BODY,
	LISTS_STATEMENTS,
	LOOP_TYPES,
	NAMING_ASSIGNMENTS,
	childOf,
	columnSizeFor,
	findCall,
	findIn,
	findNode,
	flaggedTokens,
	flagsAnyToken,
	hasComments,
	hasEdgeComments,
	heldValue,
	hoistedNames,
	holdsComments,
	isAnonymousFunctionDefinition,
	isArgumentsName,
	isCallType,
	isClassType,
	isDirective,
	isForInType,
	isIndexLiteral,
	isKeyValue,
	isLambdaType,
	isNumber,
	isPrivateIn,
	isScopeType,
	isScriptGlobalProperty,
	isScriptLexicalBinding,
	isStringStatement,
	isUnaryPrefix,
	isUnaryType,
	itemOf,
	keyName,
	makeNum,
	moduleName,
	nameOf,
	operatorOf,
	sourceNameOf,
	startReading,
	stopReading,
	typeOf,
	unparenthesized,
	unwrap
};
