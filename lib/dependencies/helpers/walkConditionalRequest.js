/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sebastian Beltran @bjohansebas
*/

"use strict";

const { Field, NodeType, Part } = require("../../javascript/syntax").parser;
const ConstDependency = require("../core/ConstDependency");

/** @import JavascriptParser, { JavascriptNodeReader, Range } from "../../javascript/JavascriptParser.js" */
/** @import { DependencyLocation } from "../../graph/Dependency.js" */

/**
 * Adds code that replaces a range of the source.
 * @param {JavascriptParser} parser the parser
 * @param {string} code the code
 * @param {Range} range the range it replaces
 * @param {DependencyLocation} loc its location
 * @returns {void}
 */
const addCode = (parser, code, range, loc) => {
	const dep = new ConstDependency(code, range);
	dep.loc = loc;
	parser.state.module.addPresentationalDependency(dep);
};

/**
 * Keeps a request whose evaluation has side effects as `(request, value)`,
 * walking it, and collects the empty range at its end for the value.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of its nodes
 * @param {number} expression the request
 * @param {Range[]} requests receives the range each request's value replaces
 * @returns {void}
 */
const keepRequestSideEffects = (parser, path, expression, requests) => {
	const [start, end] = path.range(expression);
	const node = parser.nodeOfPath(path, expression);
	const loc = parser.getLocation(node);
	// WHY: an empty replacement at `end` sorts by its last index, `end - 1`.
	// These ranges end half an index around it, so `(`, `, ` and `)` keep their
	// place whichever dependency list is applied first.
	addCode(parser, "(", [start, start - 0.5], loc);
	parser.walkExpression(node);
	addCode(parser, ", ", [end, end - 0.5], loc);
	addCode(parser, ")", [end, end + 0.5], loc);
	requests.push([end, end]);
};

/**
 * Replaces a branch that a constant test never runs with `0`, without walking it.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of its nodes
 * @param {number} branch the branch
 * @returns {void}
 */
const removeDeadBranch = (parser, path, branch) => {
	const dep = new ConstDependency("0", path.range(branch));
	dep.loc = parser.getLocation(parser.nodeOfPath(path, branch));
	parser.state.module.addPresentationalDependency(dep);
};

/**
 * Whether a folding expression yields a string or a conditional of requests,
 * rather than a context request, whose fallback walks all of its code.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of its nodes
 * @param {number} expression the expression
 * @returns {boolean} true when its requests are folded here
 */
const foldsToRequests = (parser, path, expression) => {
	const value = parser.evaluateExpression(parser.nodeOfPath(path, expression));
	return value.isString() || value.isConditional();
};

/**
 * Walks a conditional request argument as its evaluation folds it: tests are
 * walked, dead branches become `0`, and each request's range is collected.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of its nodes
 * @param {number} expression the argument or one of its branches
 * @param {Range[]} requests receives the range each request's value replaces, in option order
 * @returns {void}
 */
const walkConditionalRequest = (parser, path, expression, requests) => {
	const type = path.type(expression);
	if (type === NodeType.ConditionalExpression) {
		const test = parser.nodeOfPath(path, path.field(0, Field.test, expression));
		const bool = parser.evaluateExpression(test).asBool();
		if (bool !== undefined && !foldsToRequests(parser, path, expression)) {
			requests.push(path.range(expression));
			return;
		}
		parser.walkExpression(test);
		if (bool === undefined) {
			const consequent = path.field(0, Field.consequent, expression);
			walkConditionalRequest(parser, path, consequent, requests);
			const alternate = path.field(0, Field.alternate, expression);
			walkConditionalRequest(parser, path, alternate, requests);
		} else {
			const consequent = path.field(0, Field.consequent, expression);
			const alternate = path.field(0, Field.alternate, expression);
			removeDeadBranch(parser, path, bool ? alternate : consequent);
			walkConditionalRequest(
				parser,
				path,
				bool ? consequent : alternate,
				requests
			);
		}
	} else if (type === NodeType.LogicalExpression) {
		const left = path.field(0, Field.left, expression);
		const right = path.field(0, Field.right, expression);
		const operator = path.textOf(Part.operator, expression);
		const value = parser.evaluateExpression(parser.nodeOfPath(path, left));
		const known = operator === "??" ? value.asNullish() : value.asBool();
		// An unknown left folds nothing: the whole expression is one request.
		if (known === undefined || !foldsToRequests(parser, path, expression)) {
			requests.push(path.range(expression));
			return;
		}
		const keepRight = operator === "??" ? known : known === (operator === "&&");
		if (keepRight) {
			parser.walkExpression(parser.nodeOfPath(path, left));
			walkConditionalRequest(parser, path, right, requests);
		} else if (!value.couldHaveSideEffects()) {
			// Its request replaces the whole expression: `value && 0` is `0`.
			requests.push(path.range(expression));
		} else {
			// The left still runs, but now yields the request's value instead of
			// the request string. Do not test that value's truthiness.
			const [start, end] = path.range(expression);
			const [leftStart, leftEnd] = path.range(left);
			const loc = parser.getLocation(parser.nodeOfPath(path, expression));
			const grouped = start !== leftStart;
			if (grouped) {
				const open = new ConstDependency("(", [start, leftStart]);
				open.loc = loc;
				parser.state.module.addPresentationalDependency(open);
			}
			const close = new ConstDependency(grouped ? ")" : "", [leftEnd, end]);
			close.loc = loc;
			parser.state.module.addPresentationalDependency(close);
			walkConditionalRequest(parser, path, left, requests);
		}
	} else {
		if (type !== NodeType.Literal) {
			const value = parser.evaluateExpression(
				parser.nodeOfPath(path, expression)
			);
			// A context request keeps its own code, so only a string folds away.
			if (value.isString() && value.couldHaveSideEffects()) {
				keepRequestSideEffects(parser, path, expression, requests);
				return;
			}
		}
		requests.push(path.range(expression));
	}
};

module.exports = walkConditionalRequest;
