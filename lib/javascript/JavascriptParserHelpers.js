/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const ConstDependency = require("../dependencies/core/ConstDependency");
const memoize = require("../util/memoize");

const BasicEvaluatedExpression = require("./BasicEvaluatedExpression");
const { Field, NodeType, Part } = require("./syntax").parser;

const getUnsupportedFeatureWarning = memoize(() =>
	require("../errors/UnsupportedFeatureWarning")
);

/** @import { Expression } from "estree" */
/** @import JavascriptParser, { JavascriptNodeReader, Range } from "./JavascriptParser.js" */
/** @import { GetMembers } from "./BasicEvaluatedExpression.js" */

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
