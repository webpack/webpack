/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const ConstDependency = require("../dependencies/core/ConstDependency");
const memoize = require("../util/memoize");

const BasicEvaluatedExpression = require("./BasicEvaluatedExpression");
const { Field, Flag, NodeType, Part } = require("./syntax").parser;

const getInnerGraph = memoize(() => require("../optimize/InnerGraph"));
const getJavascriptParser = memoize(() => require("./JavascriptParser"));
const getUnsupportedFeatureWarning = memoize(() =>
	require("../errors/UnsupportedFeatureWarning")
);

/** @import { Expression } from "estree" */
/** @import JavascriptParser, { JavascriptNodeReader, Range } from "./JavascriptParser.js" */
/** @import { GetMembers } from "./BasicEvaluatedExpression.js" */
/** @import { TopLevelSymbol } from "../optimize/InnerGraph.js" */

/**
 * A helper's tap, for a `{ path: true }` tap: it gets the path and the node's id.
 * @template R
 * @typedef {(path: JavascriptNodeReader, node: number) => R} HelperTap
 */

/**
 * `toConstantDependency`'s tap: a `{ path: true }` tap gets the path and the
 * node's id, a deprecated object tap the ESTree node.
 * @typedef {{ (path: JavascriptNodeReader, node: number): true, (expression: Expression): true }} ConstantDependencyTap
 */

module.exports.approve = () => true;

/** @type {WeakSet<JavascriptParser>} */
const requestEvaluations = new WeakSet();

/**
 * Evaluates an expression whose string value becomes a request. An evaluator
 * can check `isEvaluatingRequest` to escape a `!` that is part of a path.
 * @param {JavascriptParser} parser the parser
 * @param {number} expression the expression's node id in the tree walk
 * @returns {BasicEvaluatedExpression} the evaluation
 */
module.exports.evaluateRequest = (parser, expression) => {
	if (requestEvaluations.has(parser)) {
		return parser.evaluateExpression(expression);
	}
	requestEvaluations.add(parser);
	try {
		return parser.evaluateExpression(expression);
	} finally {
		requestEvaluations.delete(parser);
	}
};

/**
 * Evaluates an AMD dependency array. Items parsed from other code, as a defined identifier's,
 * or that are no node of the argument, make the array a const array of its strings.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of the array's nodes
 * @param {number} node the array argument
 * @returns {BasicEvaluatedExpression} the evaluation
 */
module.exports.evaluateRequestArray = (parser, path, node) => {
	const param = module.exports.evaluateRequest(parser, node);
	if (!param.isArray()) return param;
	/** @type {Set<string>} */
	const nodeRanges = new Set();
	const stack = [node];
	while (stack.length > 0) {
		const id = /** @type {number} */ (stack.pop());
		nodeRanges.add(`${path.start(id)}:${path.end(id)}`);
		path.pushChildren(id, stack);
	}
	const items = /** @type {BasicEvaluatedExpression[]} */ (param.items);
	if (
		items.every(
			(item) =>
				item.range !== undefined &&
				item.isFromSourceOf(param) &&
				nodeRanges.has(`${item.range[0]}:${item.range[1]}`)
		)
	) {
		return param;
	}
	const result = new BasicEvaluatedExpression().setRange(
		/** @type {Range} */ (param.range)
	);
	return items.every((item) => item.isString())
		? result.setArray(items.map((item) => /** @type {string} */ (item.string)))
		: result;
};

/**
 * Returns plugin function.
 * @param {boolean} value the boolean value
 * @returns {HelperTap<BasicEvaluatedExpression>} plugin function
 */
module.exports.evaluateToBoolean = (value) =>
	function booleanExpression(path, node) {
		return new BasicEvaluatedExpression()
			.setBoolean(value)
			.setRange(path.range(node));
	};

/**
 * Returns callback.
 * @param {string} identifier identifier
 * @param {string} rootInfo rootInfo
 * @param {GetMembers} getMembers getMembers
 * @param {boolean | null=} truthy is truthy, null if nullish
 * @returns {HelperTap<BasicEvaluatedExpression>} callback
 */
module.exports.evaluateToIdentifier = (
	identifier,
	rootInfo,
	getMembers,
	truthy
) =>
	function identifierExpression(path, node) {
		const evaluatedExpression = new BasicEvaluatedExpression()
			.setIdentifier(identifier, rootInfo, getMembers)
			.setSideEffects(false)
			.setRange(path.range(node));
		switch (truthy) {
			case true:
				evaluatedExpression.setTruthy();
				break;
			case null:
				evaluatedExpression.setNullish(true);
				break;
			case false:
				evaluatedExpression.setFalsy();
				break;
		}

		return evaluatedExpression;
	};

/**
 * Returns plugin function.
 * @param {number} value the number value
 * @returns {HelperTap<BasicEvaluatedExpression>} plugin function
 */
module.exports.evaluateToNumber = (value) =>
	function numberExpression(path, node) {
		return new BasicEvaluatedExpression()
			.setNumber(value)
			.setRange(path.range(node));
	};

/**
 * Returns plugin function.
 * @param {string} value the string value
 * @returns {{ (path: JavascriptNodeReader, node: number): BasicEvaluatedExpression, (expression: Expression): BasicEvaluatedExpression }} plugin function
 */
module.exports.evaluateToString = (value) =>
	/**
	 * @param {JavascriptNodeReader | Expression} expressionOrPath the reader or legacy ESTree node
	 * @param {number=} node the node id, with a reader
	 * @returns {BasicEvaluatedExpression} the evaluation
	 */
	function stringExpression(expressionOrPath, node) {
		// TODO in the next major release: remove the ESTree object overload
		return new BasicEvaluatedExpression()
			.setString(value)
			.setRange(
				typeof node === "number"
					? /** @type {JavascriptNodeReader} */ (expressionOrPath).range(node)
					: /** @type {Range} */ (
							/** @type {Expression} */ (expressionOrPath).range
						)
			);
	};

/**
 * Returns callback to handle unsupported expression.
 * @param {JavascriptParser} parser the parser
 * @param {string} message the message
 * @returns {HelperTap<boolean | undefined>} callback to handle unsupported expression
 */
module.exports.expressionIsUnsupported = (parser, message) =>
	function unsupportedExpression(path, node) {
		const loc = parser.getLocation(node);
		const dep = new ConstDependency("(void 0)", path.range(node), null);
		dep.loc = loc;
		parser.state.module.addPresentationalDependency(dep);
		if (!parser.state.module) return;
		parser.state.module.addWarning(
			new (getUnsupportedFeatureWarning())(message, loc)
		);
		return true;
	};

/**
 * Searches for a `this` belonging to a function's own `this`-scope.
 * Descends into arrow functions, but not into nested functions, static blocks
 * and class field values, which have their own `this`. Class method bodies are
 * function expressions and are skipped by the same rule, while computed keys
 * and `extends` clauses evaluate in the outer scope and are searched. The
 * `this`-scope boundary is enforced when a node is popped, so the generic
 * branch may push any child without crossing it.
 * @param {JavascriptNodeReader} path the reader of its nodes
 * @param {number} fn the function
 * @returns {number} the first own `this` expression, `0` for none
 */
module.exports.findOwnThisNode = (path, fn) => {
	// the body is popped first, so its `this` wins over a default parameter's
	/** @type {Mutable<number[]>} */
	const stack = [];
	const count = path.fieldCount(Field.params, fn);
	for (let i = 0; i < count; i++) stack.push(path.field(i, Field.params, fn));
	stack.push(path.field(0, Field.body, fn));
	let node;
	while ((node = stack.pop()) !== undefined) {
		switch (path.type(node)) {
			case NodeType.ThisExpression:
				return node;
			case NodeType.FunctionExpression:
			case NodeType.FunctionDeclaration:
			case NodeType.StaticBlock:
				break;
			case NodeType.PropertyDefinition:
				if (path.flag(Flag.computed, node)) {
					stack.push(path.field(0, Field.key, node));
				}
				break;
			default:
				path.pushChildren(node, stack);
		}
	}
	return 0;
};

/**
 * Returns the range inside the parentheses of a call's argument list. Unlike
 * a range joined from the first and last argument, it keeps the replaced text
 * balanced when an argument is wrapped in parentheses.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of the call's nodes
 * @param {number} node the call, with at least one argument
 * @returns {Range} the range from after `(` to before the closing `)`
 */
module.exports.getArgumentsRange = (parser, path, node) => {
	const source = /** @type {string} */ (parser.state.source);
	const calleeEnd = path.end(path.field(0, Field.callee, node));
	const argumentsStart = path.start(path.field(0, Field.arguments, node));
	const comments = parser.getComments([calleeEnd, argumentsStart]);
	let commentIndex = 0;
	let pos = calleeEnd;
	// Only `)` closing a parenthesized callee, whitespace and comments
	// precede the `(` that opens the argument list.
	while (source.charCodeAt(pos) !== 40) {
		const comment = comments[commentIndex];
		const commentRange = comment && /** @type {Range} */ (comment.range);
		if (commentRange !== undefined && commentRange[0] === pos) {
			pos = commentRange[1];
			commentIndex++;
		} else {
			pos++;
		}
	}
	return [pos + 1, path.end(node) - 1];
};

/**
 * @param {JavascriptNodeReader} path the reader of the program's nodes
 * @param {number} program the program's node
 * @returns {boolean} whether the module scope holds a `using`/`await using` declaration
 */
module.exports.hasTopLevelUsingDeclaration = (path, program) => {
	const count = path.fieldCount(Field.body, program);
	for (let i = 0; i < count; i++) {
		const statement = path.field(i, Field.body, program);
		if (path.type(statement) !== NodeType.VariableDeclaration) continue;
		const kind = path.textOf(Part.kind, statement);
		if (kind === "using" || kind === "await using") return true;
	}
	return false;
};

/**
 * Checks whether the parser evaluates an expression for a request.
 * @param {JavascriptParser} parser the parser
 * @returns {boolean} true while `evaluateRequest` runs for this parser
 */
module.exports.isEvaluatingRequest = (parser) => requestEvaluations.has(parser);

/**
 * Marks with 1 each name a top-level function ignoring its receiver declares,
 * a `const` arrow, or a function nothing else in the module declares or
 * writes the name of, so every top-level read of it is that function.
 * @param {JavascriptParser} parser the parser, which `trackFunctionWrites` was given
 * @param {JavascriptNodeReader} path the reader of the module's tree
 * @param {number} program the module's program
 * @param {Map<string, number>} locals the names, each set to 0
 * @returns {void}
 */
module.exports.receiverFreeLocals = (parser, path, program, locals) => {
	const range = path.range(program);
	// a module never naming `this` has no function to search for it
	const mayReadThis = parser.sourceMayContainIdentifier(range, "this");
	// a direct `eval` may write any name, whatever `call` tap claims it
	const mayEvaluate = parser.sourceMayContainIdentifier(range, "eval");
	const count = path.fieldCount(Field.body, program);
	for (let i = 0; i < count; i++) {
		let statement = path.field(i, Field.body, program);
		if (
			path.type(statement) === NodeType.ExportNamedDeclaration ||
			path.type(statement) === NodeType.ExportDefaultDeclaration
		) {
			statement = path.field(0, Field.declaration, statement);
			if (statement === 0) continue;
		}
		const type = path.type(statement);
		if (type === NodeType.FunctionDeclaration) {
			const id = path.field(0, Field.id, statement);
			if (
				id !== 0 &&
				locals.get(path.name(id)) === 0 &&
				(!mayReadThis || module.exports.findOwnThisNode(path, statement) === 0)
			) {
				// A function may be written later, as the walk recorded.
				locals.set(path.name(id), 2);
			}
		} else if (
			type === NodeType.VariableDeclaration &&
			path.textOf(Part.kind, statement) === "const"
		) {
			for (let j = 0; j < path.fieldCount(Field.declarations, statement); j++) {
				const declarator = path.field(j, Field.declarations, statement);
				const id = path.field(0, Field.id, declarator);
				const init = path.field(0, Field.init, declarator);
				if (
					path.type(id) === NodeType.Identifier &&
					locals.get(path.name(id)) === 0 &&
					init !== 0 &&
					path.type(init) === NodeType.ArrowFunctionExpression
				) {
					locals.set(path.name(id), 1);
				}
			}
		}
	}
	const writes = writesOf(parser, path);
	for (const [name, state] of locals) {
		if (state !== 2) continue;
		// no record, or one whose walk a `program` tap skipped, may miss writes
		locals.set(
			name,
			writes === undefined ||
				!writes.walked ||
				mayEvaluate ||
				writes.written.has(name)
				? 0
				: 1
		);
	}
};

const PLUGIN_NAME = "JavascriptParserHelpers";

/** Tags each top-level function declaration, so the walk reports its writes. */
const topLevelFunctionTag = Symbol("top level function");

/**
 * What the walk of one module saw write a top-level function declaration's name.
 * @typedef {object} FunctionWrites
 * @property {Map<string, number>} declarations each tracked name and the identifier declaring it
 * @property {Set<string>} written the names something else binds or writes
 * @property {boolean} walked whether the walk reached a declaration, which a `program` tap can skip
 * @property {JavascriptParser["state"]} state the state of the parse that recorded it
 */

// WHY: keyed by the path, which each parse has its own of, so a plugin's
// nested `parse()` neither clears nor leaves behind the outer parse's record,
// whichever hooks bail or throw.
/** @type {WeakMap<JavascriptNodeReader, FunctionWrites>} */
const functionWrites = new WeakMap();

/** @type {WeakSet<JavascriptParser>} */
const trackingParsers = new WeakSet();

/**
 * Returns the record of the parse the path reads, if its `program` tap ran.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the path of the parse
 * @returns {FunctionWrites | undefined} the record, `undefined` for none
 */
const writesOf = (parser, path) => {
	const writes = functionWrites.get(path);
	// a reused path may still hold an earlier module's record
	return writes !== undefined && writes.state === parser.state
		? writes
		: undefined;
};

module.exports.skipTraversal = () => true;

/**
 * Returns plugin function.
 * @param {JavascriptParser} parser the parser
 * @param {string} value the const value
 * @param {(string[] | null)=} runtimeRequirements runtime requirements
 * @returns {ConstantDependencyTap} plugin function
 */
module.exports.toConstantDependency = (parser, value, runtimeRequirements) => {
	/**
	 * Replaces a node with the value, by id.
	 * @overload
	 * @param {JavascriptNodeReader} path the path a `{ path: true }` tap got
	 * @param {number} node the node's id
	 * @returns {true} true
	 */
	/**
	 * Replaces a node with the value.
	 * @deprecated tap with `{ path: true }`, which passes the path and the node's id
	 * @overload
	 * @param {Expression} expression the node
	 * @returns {true} true
	 */
	/**
	 * Replaces a node with the value.
	 * @param {JavascriptNodeReader | Expression} expressionOrPath the path, or the node
	 * @param {number=} node the node's id, with a path
	 * @returns {true} true
	 */
	function constDependency(expressionOrPath, node) {
		// TODO in the next major release: remove the ESTree object overload
		const isPath = typeof node === "number";
		const dep = new ConstDependency(
			value,
			isPath
				? /** @type {JavascriptNodeReader} */ (expressionOrPath).range(node)
				: /** @type {Range} */ (
						/** @type {Expression} */ (expressionOrPath).range
					),
			runtimeRequirements
		);
		dep.loc = parser.getLocation(
			isPath ? node : /** @type {Expression} */ (expressionOrPath)
		);
		parser.state.module.addPresentationalDependency(dep);
		return true;
	}
	return constDependency;
};

/**
 * Has the parser record, during its one walk, each binding or write of a
 * top-level function declaration's name, which `receiverFreeLocals` reads.
 * @param {JavascriptParser} parser the parser
 * @returns {void}
 */
module.exports.trackFunctionWrites = (parser) => {
	if (trackingParsers.has(parser)) return;
	trackingParsers.add(parser);
	const { Normal } = getJavascriptParser().VariableInfoFlags;
	// after the export plugins read it: a pooled reader outlives the build,
	// and the record's `state` holds the compilation
	parser.hooks.finish.tap(
		{ name: PLUGIN_NAME, path: true, stage: 100 },
		(path) => {
			functionWrites.delete(path);
		}
	);
	parser.hooks.program.tap(
		{ name: PLUGIN_NAME, path: true },
		(path, program) => {
			/** @type {FunctionWrites} */
			const writes = {
				declarations: new Map(),
				written: new Set(),
				walked: false,
				state: parser.state
			};
			functionWrites.set(path, writes);
			// tagged before the pre-walk, which keeps a tag of its own scope
			const count = path.fieldCount(Field.body, program);
			for (let i = 0; i < count; i++) {
				let statement = path.field(i, Field.body, program);
				const type = path.type(statement);
				if (
					type === NodeType.ExportNamedDeclaration ||
					type === NodeType.ExportDefaultDeclaration
				) {
					statement = path.field(0, Field.declaration, statement);
					if (statement === 0) continue;
				}
				if (path.type(statement) !== NodeType.FunctionDeclaration) continue;
				const id = path.field(0, Field.id, statement);
				if (id === 0) continue;
				const name = path.name(id);
				// the declarations tap below sees a later one as a write
				if (writes.declarations.has(name)) continue;
				writes.declarations.set(name, id);
				parser.tagVariable(name, topLevelFunctionTag, name, Normal);
			}
		}
	);
	/**
	 * Notes a write of a tracked name in the parse the path reads.
	 * @param {JavascriptNodeReader} path the path of the parse
	 * @param {string} name the written name
	 * @returns {void}
	 */
	const noteWrite = (path, name) => {
		const writes = writesOf(parser, path);
		if (writes !== undefined && writes.declarations.has(name)) {
			writes.written.add(name);
		}
	};
	/**
	 * Notes a write of the name the tag being called for stands for.
	 * @param {JavascriptNodeReader} path the path of the parse
	 * @returns {void}
	 */
	const write = (path) => {
		noteWrite(path, /** @type {string} */ (parser.currentTagData));
	};
	parser.hooks.pattern
		.for(topLevelFunctionTag)
		.tap({ name: PLUGIN_NAME, path: true }, (path, id) => {
			const name = /** @type {string} */ (parser.currentTagData);
			const writes = writesOf(parser, path);
			if (writes !== undefined && writes.declarations.get(name) !== id) {
				noteWrite(path, name);
			}
		});
	parser.hooks.assign
		.for(topLevelFunctionTag)
		.tap({ name: PLUGIN_NAME, path: true }, write);
	parser.hooks.write
		.for(topLevelFunctionTag)
		.tap({ name: PLUGIN_NAME, path: true }, write);
	// The inner graph tags each function after this and claims its `a = b`
	// renames, which reach no other hook, so its tag is read first.
	parser.hooks.assign
		.for(getInnerGraph().topLevelSymbolTag)
		.tap({ name: PLUGIN_NAME, path: true, stage: -100 }, (path) => {
			noteWrite(
				path,
				/** @type {TopLevelSymbol} */ (parser.currentTagData).name
			);
		});
	// Another function declaring the name writes it: a later top-level one,
	// or a sloppy-mode block one, which also writes the top-level binding.
	parser.hooks.preStatementByType
		.for("FunctionDeclaration")
		.tap({ name: PLUGIN_NAME, path: true }, (path, statement) => {
			const writes = writesOf(parser, path);
			const id = path.field(0, Field.id, statement);
			if (writes === undefined || id === 0) return;
			writes.walked = true;
			const declared = writes.declarations.get(path.name(id));
			if (declared !== undefined && declared !== id) {
				writes.written.add(path.name(id));
			}
		});
};
