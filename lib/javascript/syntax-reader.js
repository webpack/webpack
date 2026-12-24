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
	DECLARES_DEFUN,
	DECLARES_DEF_CLASS,
	DECLARES_FUNARG,
	DECLARES_LAMBDA,
	DECLARES_LET,
	DECLARES_VAR,
	isMinifierVariable
} = require("./ScopeAnalyzer");
const { NODE_FIELDS } = require("./data");
const { A, Field, Flag, NodeType, Part } = require("./syntax-parser");

/** @import { TreeValue } from "./syntax-parser.js" */
/** @import { MinifierScope, MinifierVariable, TreeDefinition, TreeTokens } from "./syntax-printer.js" */

// The print in progress, as `startReading` was given it.
/** @type {Uint8Array | null} */
let printedTypes = null;
/** @type {TreeTokens | null} */
let commentTokens = null;
/** @type {Uint8Array} */
let commentFlags = new Uint8Array(0);
let firstToken = 0;
/** @type {TreeDefinition[] | null} */
let mangledNames = null;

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
 * @param {number} node a node, or an import's attributes as the negated import
 * @returns {number} its type as the original's conversion types it
 */
const typeOf = (node) => {
	if (node < 0) return NodeType.ObjectExpression;
	// Parentheses share their child's tokens and have no converted type.
	if (printedTypes !== null) {
		const type = printedTypes[node];
		if (type) return type;
	}
	return liveTypeOf(node);
};

/**
 * @param {number} node a node in the current tree
 * @returns {number} its converted type, including any visitor edits
 */
const liveTypeOf = (node) => {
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
	if (substituted.size !== 0 && definition) {
		const passed = substituted.get(definition);
		if (passed !== undefined) return nameOf(passed);
	}
	if (!definition) return A.name(node);
	const hoisted =
		hoistedNames.size === 0 ? undefined : hoistedNames.get(definition);
	return hoisted || definition.mangledName || definition.name;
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
 * @param {number} node a name
 * @param {string=} name the global it may be, `undefined` by default
 * @returns {boolean} whether it is that global: one no scope declares and no `with` or `eval` may
 */
const isGlobalUndefined = (node, name = "undefined") => {
	if (mangledNames === null) return false;
	const definition = mangledNames[node];
	// A local nothing sets reads `undefined` as well.
	if (
		name === "undefined" &&
		undefinedNames.size !== 0 &&
		undefinedNames.has(/** @type {MinifierVariable} */ (definition))
	) {
		return true;
	}
	if (A.name(node) !== name) return false;
	if (
		!isMinifierVariable(definition) ||
		!definition.undeclared ||
		definition.written
	) {
		return false;
	}
	const global = /** @type {MinifierScope} */ (definition.scope);
	if (!global.isPinned()) return true;
	// No script declares these lexically nor writes them: only an `eval`
	// around the read may shadow one; a `with` marks every scope it is in.
	if (
		global.usesWith ||
		(name !== "undefined" && name !== "NaN" && name !== "Infinity")
	) {
		return false;
	}
	for (
		let scope = scopeAt(global, A.start(node));
		scope !== global;
		scope = /** @type {MinifierScope} */ (scope.upper)
	) {
		if (scope.isPinned()) return false;
	}
	return true;
};

/**
 * @param {number} node a node
 * @returns {boolean} whether a comment sits on its first or last token
 */
const hasEdgeComments = (node) =>
	commentTokens !== null &&
	flaggedTokens.length !== 0 &&
	(hasComments(commentTokens.starts[node], 3) ||
		hasComments(commentTokens.ends[node], 1) ||
		(hasComments(commentTokens.ends[node], 2) && !leavesCommentsNext(node)));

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
// What leaves where it runs: a function, a loop, a `switch` or a label.
const EXIT_TYPES = new Uint8Array(256);
EXIT_TYPES[NodeType.ReturnStatement] = 1;
EXIT_TYPES[NodeType.ThrowStatement] = 1;
EXIT_TYPES[NodeType.BreakStatement] = 1;
EXIT_TYPES[NodeType.ContinueStatement] = 1;

/**
 * @param {number} node an expression, past parentheses
 * @returns {boolean} whether it is the literal `null`
 */
const isNullLiteral = (node) =>
	typeOf(node) === NodeType.Literal &&
	A.value(node) === null &&
	A.textOf(Part.raw, node) === "null";
// By parameter of such a function, the name passed for it, read instead.
/** @type {Map<TreeDefinition, number>} */
const substituted = new Map();
// The `var`s and parameters `noteUndefinedName` finds always `undefined`.
/** @type {Set<MinifierVariable>} */
const undefinedNames = new Set();

/**
 * @param {number} node an expression
 * @returns {boolean} whether it is a literal making an object: an array, object, function, class or regular expression
 */
const isObjectValue = (node) => {
	switch (typeOf(node)) {
		case NodeType.ArrayExpression:
		case NodeType.ObjectExpression:
		case NodeType.FunctionExpression:
		case NodeType.ArrowFunctionExpression:
		case NodeType.ClassExpression:
			return true;
		case NodeType.Literal:
			return (A.textOf(Part.raw, node) || "").charCodeAt(0) === 47;
		default:
			return false;
	}
};

/**
 * @param {string} operator a binary operator
 * @param {string | number | boolean | null} left its left value
 * @param {string | number | boolean | null} right its right value
 * @returns {string | number | boolean | undefined} the value, undefined for an operator it does not fold
 */
const foldBinary = (operator, left, right) => {
	/* eslint-disable eqeqeq -- the operators fold as written */
	const l = /** @type {number} */ (left);
	const r = /** @type {number} */ (right);
	switch (operator) {
		case "+":
			return l + r;
		case "-":
			return l - r;
		case "*":
			return l * r;
		case "/":
			return l / r;
		case "%":
			return l % r;
		case "**":
			return l ** r;
		case "<<":
			return l << r;
		case ">>":
			return l >> r;
		case ">>>":
			return l >>> r;
		case "&":
			return l & r;
		case "|":
			return l | r;
		case "^":
			return l ^ r;
		case "==":
			return l == r;
		case "!=":
			return l != r;
		case "===":
			return l === r;
		case "!==":
			return l !== r;
		case "<":
			return l < r;
		case ">":
			return l > r;
		case "<=":
			return l <= r;
		case ">=":
			return l >= r;
		default:
			return undefined;
	}
	/* eslint-enable eqeqeq */
};

/**
 * @param {number} property a property of an object literal, not computed
 * @returns {string | undefined} its key where it is a name or string other than `__proto__`, which sets the prototype
 */
const keyOf = (property) => {
	const key = childOf(Field.key, property);
	const name =
		typeOf(key) === NodeType.Identifier
			? A.name(key)
			: typeOf(key) === NodeType.Literal && typeof A.value(key) === "string"
				? /** @type {string} */ (A.value(key))
				: undefined;
	return name === "__proto__" ? undefined : name;
};

/**
 * @param {MinifierVariable} definition a name's definition
 * @returns {number} the function, static block or program whose scope holds it, as a `SyntaxTree`'s analysis numbers it
 */
const functionOf = (definition) =>
	/** @type {MinifierScope} */ (
		/** @type {MinifierScope} */ (definition.scope).variableScope
	).node;

/**
 * @param {MinifierVariable} definition a name
 * @returns {boolean} whether `eval`, or a `with` body spelling its name, can reach it
 */
const pinsName = (definition) =>
	/** @type {MinifierScope} */ (definition.scope).pinsName(definition.name);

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
 * @param {MinifierScope} scope any scope
 * @param {number} position where a node starts
 * @returns {MinifierScope} the innermost scope holding that place
 */
const scopeAt = (scope, position) => {
	let at = scope;
	while (at.upper !== null) at = /** @type {MinifierScope} */ (at.upper);
	for (let found = true; found;) {
		found = false;
		const children = at.childScopes;
		for (let i = 0; i < children.length; i++) {
			const child = /** @type {MinifierScope} */ (children[i]);
			if (A.start(child.node) <= position && position < A.end(child.node)) {
				at = child;
				found = true;
				break;
			}
		}
	}
	return at;
};

/**
 * @param {number} statement a statement
 * @returns {boolean} whether it declares a name only its block sees: `let`, `const`, `using`, a class or a function
 */
const declaresLexically = (statement) => {
	switch (typeOf(statement)) {
		case NodeType.VariableDeclaration:
			return A.textOf(Part.kind, statement) !== "var";
		case NodeType.ClassDeclaration:
		case NodeType.FunctionDeclaration:
			return true;
		case NodeType.LabeledStatement:
			return declaresLexically(A.field(0, Field.body, statement));
		default:
			return false;
	}
};

/**
 * @param {number} node a node
 * @returns {boolean} whether it is a `!`, whose own `!!` fold leaves it no `!` to drop
 */
const isNegation = (node) =>
	typeOf(node) === NodeType.UnaryExpression &&
	A.textOf(Part.operator, node) === "!";
// A string, template, regexp or escape, whose brackets could mislead a count.
const OPAQUE_CHARACTER = /["'`/\\]/;

/**
 * @param {number} node an expression
 * @returns {boolean} whether it always gives a string: a string literal, a template as an operand, or a `+` of one
 */
const givesString = (node) => {
	switch (typeOf(node)) {
		case NodeType.Literal:
			return typeof A.value(node) === "string";
		case NodeType.TemplateLiteral:
			return true;
		case NodeType.BinaryExpression:
			return (
				A.textOf(Part.operator, node) === "+" &&
				// The right side first, as a chain of `+` nests down its left.
				(givesString(childOf(Field.right, node)) ||
					givesString(childOf(Field.left, node)))
			);
		default:
			return false;
	}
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

// The binary operators whose value is always a boolean.
const RELATIONS = new Set([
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

// What `builtInWrites` holds once the program may set some object's prototype,
// which a proxy, whose traps run on `instanceof`, may then be.
const PROTOTYPE_SET = " prototype set";

// Dynamic code can replace built-ins without a syntactic property write.
const DYNAMIC_BUILT_INS = " dynamic built-ins";

const ANNOTATION = /[@#]__(PURE|INLINE|NOINLINE)__/;

const BASIC_IDENTIFIER = /^[a-z_$][a-z0-9_$]*$/i;

/**
 * @param {number} code a character code
 * @returns {boolean} whether it continues a name, keyword or number
 */
const isWordCode = (code) =>
	(code >= 97 && code <= 122) ||
	(code >= 65 && code <= 90) ||
	(code >= 48 && code <= 57) ||
	code === 36 ||
	code === 95 ||
	code === 35 ||
	code === 92 ||
	code >= 128;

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

// The types whose place may parenthesize them: any other prints bare.
// The types `!` reads without parentheses around them.
const NEGATES_BARE = new Uint8Array(CHILD_FIELDS.length);
for (const type of [
	NodeType.Identifier,
	NodeType.Literal,
	NodeType.ThisExpression,
	NodeType.MemberExpression,
	NodeType.CallExpression,
	NodeType.TaggedTemplateExpression,
	NodeType.ChainExpression,
	NodeType.UnaryExpression,
	NodeType.ArrayExpression,
	NodeType.ObjectExpression,
	NodeType.TemplateLiteral
]) {
	NEGATES_BARE[type] = 1;
}
// Repeated if statements compress better in large groups.
const MAX_SEQUENCE_GUARDS = 24;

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

// The functions a block may be the body of, by `NodeType`.
// How a name is declared where a read of it never throws, before its
// declaration runs as after: no `let`, `const` or class.
const READ_ANY_TIME =
	(1 << DECLARES_VAR) |
	(1 << DECLARES_FUNARG) |
	(1 << DECLARES_DEFUN) |
	(1 << DECLARES_LAMBDA);
// The binary operators an assignment of the name they read first takes.
/** @type {Record<string, number>} */
const COMPOUND_OPERATORS = Object.create(null);
for (const operator of [
	"+",
	"-",
	"*",
	"/",
	"%",
	"**",
	"<<",
	">>",
	">>>",
	"&",
	"|",
	"^"
]) {
	COMPOUND_OPERATORS[operator] = 1;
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
 * @param {number} node a member or `in` key
 * @returns {string | undefined} the name it spells, if it is a constant
 */
const spelledKey = (node) => {
	node = heldValue(node);
	const type = typeOf(node);
	if (type === NodeType.Identifier) return A.name(node);
	if (type === NodeType.Literal && typeof A.value(node) === "string") {
		return /** @type {string} */ (A.value(node));
	}
	if (
		type === NodeType.TemplateLiteral &&
		A.fieldCount(Field.expressions, node) === 0 &&
		A.fieldCount(Field.quasis, node) === 1
	) {
		const cooked = /** @type {{ cooked: string | null }} */ (
			A.value(A.field(0, Field.quasis, node))
		).cooked;
		return cooked === null ? undefined : cooked;
	}
	if (
		type === NodeType.BinaryExpression &&
		A.textOf(Part.operator, node) === "+"
	) {
		const left = childOf(Field.left, node);
		const right = childOf(Field.right, node);
		// A name joined in is a variable, whose text is not known.
		if (
			typeOf(heldValue(left)) === NodeType.Identifier ||
			typeOf(heldValue(right)) === NodeType.Identifier
		) {
			return undefined;
		}
		const before = spelledKey(left);
		const after = spelledKey(right);
		if (before !== undefined && after !== undefined) return before + after;
	}
	return undefined;
};

/**
 * @param {number} node a node walked
 * @returns {true | undefined} true for `this` or `super`
 */
const findThisOrSuper = (node) => {
	const type = typeOf(node);
	return type === NodeType.ThisExpression || type === NodeType.Super
		? true
		: undefined;
};

/**
 * @param {number} node an expression
 * @returns {boolean} whether it is a regular expression literal
 */
const isRegExpLiteral = (node) =>
	typeOf(node) === NodeType.Literal && isObjectValue(node);

/**
 * `evaluate` of arithmetic on bigint literals, which run nothing.
 * @param {number} node an expression
 * @returns {bigint | undefined} its value, undefined where unknown, where it throws or where it grows past what a literal prints short
 */
const bigIntValue = (node) => {
	switch (typeOf(node)) {
		case NodeType.Literal: {
			const value = A.value(node);
			return typeof value === "bigint" ? value : undefined;
		}
		case NodeType.UnaryExpression: {
			const operator = A.textOf(Part.operator, node);
			if (operator !== "-" && operator !== "~") return undefined;
			const value = bigIntValue(childOf(Field.argument, node));
			if (value === undefined) return undefined;
			return operator === "-" ? -value : ~value;
		}
		case NodeType.BinaryExpression: {
			if (isPrivateIn(node)) return undefined;
			const right = bigIntValue(childOf(Field.right, node));
			if (right === undefined) return undefined;
			const left = bigIntValue(childOf(Field.left, node));
			if (left === undefined) return undefined;
			return foldBigInt(
				/** @type {string} */ (A.textOf(Part.operator, node)),
				left,
				right
			);
		}
		default:
			return undefined;
	}
};

/**
 * @param {string} operator a binary operator
 * @param {bigint} left its left value
 * @param {bigint} right its right value
 * @returns {bigint | undefined} the value, undefined for an operator it does not fold, one that throws, or a value past 1024 bits
 */
const foldBigInt = (operator, left, right) => {
	const zero = BigInt(0);
	const limit = BigInt(1024);
	// A shift or power this large builds a literal longer than its source.
	const bits = (left < zero ? -left : left).toString(2).length;
	switch (operator) {
		case "+":
			return left + right;
		case "-":
			return left - right;
		case "*":
			return left * right;
		case "/":
			return right === zero ? undefined : left / right;
		case "%":
			return right === zero ? undefined : left % right;
		case "**":
			return right < zero || BigInt(bits) * right > limit
				? undefined
				: left ** right;
		case "<<":
			return right > limit ? undefined : left << right;
		case ">>":
			return right < -limit ? undefined : left >> right;
		case "&":
			return left & right;
		case "|":
			return left | right;
		case "^":
			return left ^ right;
		default:
			return undefined;
	}
};

/**
 * @param {number} node an expression
 * @param {number} parent its parent
 * @returns {boolean} whether an anonymous function or class there would take a name: a declarator's, an assignment's, a default's, a property's, a field's or `export default`'s
 */
const namesValue = (node, parent) => {
	switch (typeOf(parent)) {
		case NodeType.VariableDeclarator:
			return childOf(Field.init, parent) === node;
		// A compound assignment, `+=` and the like, names nothing.
		case NodeType.AssignmentExpression:
			return (
				childOf(Field.right, parent) === node &&
				NAMING_ASSIGNMENTS.has(
					/** @type {string} */ (A.textOf(Part.operator, parent))
				)
			);
		case NodeType.AssignmentPattern:
			return childOf(Field.right, parent) === node;
		case NodeType.Property:
		case NodeType.PropertyDefinition:
			return childOf(Field.value, parent) === node;
		case NodeType.ExportDefaultDeclaration:
			return true;
		default:
			return false;
	}
};

/**
 * @param {number} fn a function
 * @returns {boolean} whether `this` or `super` is in it outside every function it holds but an arrow, which binds its own
 */
const readsOwnThis = (fn) =>
	findNode(fn, (node) => {
		const type = typeOf(node);
		return node !== fn &&
			(type === NodeType.FunctionExpression ||
				type === NodeType.FunctionDeclaration)
			? false
			: findThisOrSuper(node);
	});

/**
 * @param {number} node an expression
 * @param {number} index an index
 * @returns {boolean} whether it is that number written
 */
const isIndexLiteral = (node, index) =>
	typeOf(node) === NodeType.Literal && A.value(node) === index;

/**
 * @param {number} statement a variable declaration
 * @returns {boolean} whether it is `using` or `await using`, which disposes of its values
 */
const disposes = (statement) => {
	const kind = A.textOf(Part.kind, statement);
	return kind === "using" || kind === "await using";
};

/**
 * @param {number} node a node walked
 * @returns {boolean | undefined} true for the name `arguments`
 */
const namesArguments = (node) =>
	(typeOf(node) === NodeType.Identifier && A.name(node) === "arguments") ||
	undefined;

/**
 * @param {number} node an expression
 * @returns {boolean} whether it is a member of `arguments`
 */
const isArgumentsMember = (node) =>
	typeOf(node) === NodeType.MemberExpression &&
	namesArguments(childOf(Field.object, node)) === true;

/**
 * @param {number} node a node walked
 * @returns {true | undefined} true for a read of `eval`
 */
const findEvalRead = (node) =>
	A.type(node) === NodeType.Identifier && A.name(node) === "eval"
		? true
		: undefined;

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
 * @param {number} node an if with an alternate
 * @returns {boolean} whether either test can select the same bare return
 */
const selectsReturn = (node) => {
	const block = childOf(Field.consequent, node);
	if (
		typeOf(block) !== NodeType.BlockStatement ||
		A.fieldCount(Field.body, block) !== 1 ||
		typeOf(childOf(Field.test, node)) !== NodeType.Identifier
	) {
		return false;
	}
	for (const branch of [
		childOf(Field.body, block),
		childOf(Field.alternate, node)
	]) {
		const exit = childOf(Field.consequent, branch);
		if (
			typeOf(branch) !== NodeType.IfStatement ||
			childOf(Field.alternate, branch) !== 0 ||
			typeOf(childOf(Field.test, branch)) !== NodeType.Identifier ||
			typeOf(exit) !== NodeType.ReturnStatement ||
			childOf(Field.argument, exit) !== 0
		) {
			return false;
		}
	}
	return !holdsComments(node);
};

/**
 * @param {number} node an expression
 * @returns {boolean} whether it is `null`
 */
const isNull = (node) =>
	typeOf(node) === NodeType.Literal &&
	A.value(node) === null &&
	A.textOf(Part.raw, node) === "null";

/**
 * @param {number} node an expression
 * @returns {boolean} whether it is a `typeof`
 */
const isTypeof = (node) =>
	typeOf(node) === NodeType.UnaryExpression &&
	A.textOf(Part.operator, node) === "typeof";

/**
 * @param {number} node an expression
 * @param {string} name a name
 * @returns {boolean} whether it holds a name spelled so, read or not
 */
const readsName = (node, name) =>
	findNode(node, (inner) =>
		typeOf(inner) === NodeType.Identifier && A.name(inner) === name
			? true
			: undefined
	);

/**
 * @param {number} node an array or object literal
 * @returns {number} the field listing its items
 */
const itemsOf = (node) =>
	typeOf(node) === NodeType.ArrayExpression ? Field.elements : Field.properties;

/**
 * @param {number} node an untagged template literal
 * @returns {string | undefined} its text where it substitutes nothing, undefined otherwise
 */
const templateValue = (node) =>
	A.fieldCount(Field.expressions, node) === 0
		? /** @type {{ raw: string, cooked: string }} */ (
				A.value(A.field(0, Field.quasis, node))
			).cooked
		: undefined;

// What a unary operator takes in parentheses, which a statement or a
// sequence's item takes bare.
const BINDS_BELOW_UNARY = new Uint8Array(256);
for (const type of [
	NodeType.BinaryExpression,
	NodeType.LogicalExpression,
	NodeType.ConditionalExpression,
	NodeType.AssignmentExpression,
	NodeType.SequenceExpression
]) {
	BINDS_BELOW_UNARY[type] = 1;
}

// What opens a chain of members and calls: a name, not an operator's word,
// which `typeof(a+b).c` would read `.c` off `a+b` after.
const MEMBER_CHAIN_HEAD =
	/^(?!(?:await|delete|new|typeof|void|yield)(?![\w$]))[\w$]+/;

/**
 * @param {string} text a printed expression
 * @returns {boolean} whether it is a name with members and calls read off it, which binds tighter than any binary operator
 */
const isChainText = (text) => {
	const head = MEMBER_CHAIN_HEAD.exec(text);
	if (head === null || OPAQUE_CHARACTER.test(text)) return false;
	let depth = 0;
	for (let i = head[0].length; i < text.length; i++) {
		const code = text.charCodeAt(i);
		if (code === 40 || code === 91) {
			depth++;
		} else if (depth > 0) {
			if (code === 41 || code === 93) depth--;
		} else {
			// Past `.`, only a name's characters, up to the next `.` or bracket.
			if (code !== 46 || !isWordCode(text.charCodeAt(i + 1))) return false;
			while (isWordCode(text.charCodeAt(i + 1))) i++;
		}
	}
	return depth === 0;
};
/**
 * Read from its syntax alone: a name holding a string constant may be read
 * before it is set, which `"" +` makes `"undefined"`.
 * @param {number} node an expression
 * @returns {boolean} whether its value is always a string
 */
const isStringValued = (node) => {
	node = unwrap(node);
	switch (typeOf(node)) {
		case NodeType.Literal:
			return typeof A.value(node) === "string";
		case NodeType.TemplateLiteral:
			return true;
		case NodeType.UnaryExpression:
			return A.textOf(Part.operator, node) === "typeof";
		case NodeType.BinaryExpression:
			return (
				A.textOf(Part.operator, node) === "+" &&
				(isStringValued(childOf(Field.left, node)) ||
					isStringValued(childOf(Field.right, node)))
			);
		case NodeType.AssignmentExpression: {
			// `x+="s"` adds to a string, whatever `x` converts to.
			const operator = A.textOf(Part.operator, node);
			return (
				(operator === "=" || operator === "+=") &&
				isStringValued(childOf(Field.right, node))
			);
		}
		default:
			return false;
	}
};

/**
 * @param {number} node an expression
 * @returns {boolean} whether it is `({a}=b)`, which takes parentheses of its own wherever it stands
 */
const assignsObjectPattern = (node) =>
	typeOf(node) === NodeType.AssignmentExpression &&
	typeOf(A.field(0, Field.left, node)) === NodeType.ObjectPattern;

/**
 * @param {number} test a guard's test
 * @returns {boolean} whether two names compare strictly, so the guard can flip their equality
 */
const comparesNames = (test) =>
	typeOf(test) === NodeType.BinaryExpression &&
	A.textOf(Part.operator, test) === "===" &&
	typeOf(childOf(Field.left, test)) === NodeType.Identifier &&
	typeOf(childOf(Field.right, test)) === NodeType.Identifier;

/**
 * @param {number} node an expression
 * @returns {boolean} whether it calls a function or class written in place, which as `&&`'s operand measured larger once gzipped
 */
const callsInPlace = (node) => {
	if (!isCallType(typeOf(node))) return false;
	const type = typeOf(childOf(Field.callee, node));
	return (
		type === NodeType.FunctionExpression ||
		type === NodeType.ArrowFunctionExpression ||
		type === NodeType.ClassExpression
	);
};
// The unary operators that apply to a sequence's last value alike.
const LIFTED_UNARIES = ["-", "+", "~"];
// A name or names joined by `.`, which stands bare wherever a sequence
// in parentheses would, but `let`, which could open a declaration.
const BARE_NAMES =
	/^(?!let(?![\w$\\\u0080-\uFFFF]))[A-Za-z_$\\\u0080-\uFFFF][\w$\\\u0080-\uFFFF]*(?:\.#?[A-Za-z_$\\\u0080-\uFFFF][\w$\\\u0080-\uFFFF]*)*$/;

/**
 * A key no prototype holds is past every element: an index, or a name no
 * built-in takes, as `-1`, `""` or `"01"`.
 * @param {TreeValue | undefined} key a computed key's value
 * @returns {number} the index it reads, Infinity for a name no built-in takes, NaN for any other key
 */
const missingKeyIndex = (key) => {
	if (typeof key !== "number" && typeof key !== "string") return Number.NaN;
	// `-0` reads the key `0`.
	const name = String(key);
	if (/^(?:0|[1-9]\d*)$/.test(name)) {
		const index = Number(name);
		return index < 4294967295 ? index : Number.POSITIVE_INFINITY;
	}
	return /^[A-Za-z_$][\w$]*$/.test(name)
		? Number.NaN
		: Number.POSITIVE_INFINITY;
};

/**
 * Starts reading a tree being printed.
 * @param {Uint8Array | null} types by node, its converted type, null where visitors may edit the tree
 * @param {TreeTokens | null} tokens the tokens its nodes start and end at, null where no comment prints
 * @param {Uint8Array} flags by token, whether comments that print sit before and after it
 * @param {number} first the number of the source's first token
 * @param {TreeDefinition[] | null} definitions each name's definition, by its node, null without scopes
 * @returns {void}
 */
const startReading = (types, tokens, flags, first, definitions) => {
	printedTypes = types;
	commentTokens = tokens;
	commentFlags = flags;
	firstToken = first;
	mangledNames = definitions;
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
	BARE_NAMES,
	BASIC_IDENTIFIER,
	BINDS_BELOW_UNARY,
	CHILD_FIELDS,
	COMPOUND_OPERATORS,
	DYNAMIC_BUILT_INS,
	EXIT_TYPES,
	FUNCTION_TYPES,
	HOLDS_BODY,
	LIFTED_UNARIES,
	LISTS_STATEMENTS,
	LOOP_TYPES,
	MAX_SEQUENCE_GUARDS,
	NAMING_ASSIGNMENTS,
	NEGATES_BARE,
	OPAQUE_CHARACTER,
	PROTOTYPE_SET,
	READ_ANY_TIME,
	RELATIONS,
	assignsObjectPattern,
	bigIntValue,
	callsInPlace,
	childOf,
	comparesNames,
	declaresLexically,
	disposes,
	findCall,
	findEvalRead,
	findIn,
	findNode,
	findThisOrSuper,
	flaggedTokens,
	flagsAnyToken,
	foldBinary,
	functionOf,
	givesString,
	hasComments,
	hasEdgeComments,
	heldValue,
	hoistedNames,
	holdsComments,
	isAnonymousFunctionDefinition,
	isArgumentsMember,
	isArgumentsName,
	isCallType,
	isChainText,
	isClassType,
	isDirective,
	isForInType,
	isGlobalUndefined,
	isIndexLiteral,
	isKeyValue,
	isLambdaType,
	isNegation,
	isNull,
	isNullLiteral,
	isNumber,
	isObjectValue,
	isPrivateIn,
	isRegExpLiteral,
	isScopeType,
	isScriptGlobalProperty,
	isScriptLexicalBinding,
	isStringStatement,
	isStringValued,
	isTypeof,
	isUnaryType,
	isWordCode,
	itemOf,
	itemsOf,
	keyName,
	keyOf,
	makeNum,
	missingKeyIndex,
	moduleName,
	nameOf,
	namesArguments,
	namesValue,
	operatorOf,
	pinsName,
	readsName,
	readsOwnThis,
	scopeAt,
	selectsReturn,
	spelledKey,
	startReading,
	stopReading,
	substituted,
	templateValue,
	typeOf,
	undefinedNames,
	unparenthesized,
	unwrap
};
