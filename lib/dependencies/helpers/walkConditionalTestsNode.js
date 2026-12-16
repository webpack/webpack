/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sebastian Beltran @bjohansebas
*/

"use strict";

const { Field, NodeType } = require("../../javascript/syntax").parser;

/** @import JavascriptParser, { JavascriptNodeReader } from "../../javascript/JavascriptParser.js" */

/**
 * Walks the tests of a conditional request argument read by id, so what they
 * reference is processed while each branch becomes its own request.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of its nodes
 * @param {number} expression the request argument
 * @returns {void}
 */
const walkConditionalTestsNode = (parser, path, expression) => {
	if (path.type(expression) !== NodeType.ConditionalExpression) return;
	parser.walkExpression(
		parser.nodeOfPath(path, path.field(0, Field.test, expression))
	);
	walkNestedConditionalTestsNode(
		parser,
		path,
		path.field(0, Field.consequent, expression)
	);
	walkNestedConditionalTestsNode(
		parser,
		path,
		path.field(0, Field.alternate, expression)
	);
};

/**
 * Walks the tests of a branch that is itself a conditional, unless a constant
 * test folds it into one request, which then replaces all of its text.
 * @param {JavascriptParser} parser the parser
 * @param {JavascriptNodeReader} path the reader of its nodes
 * @param {number} expression the branch
 * @returns {void}
 */
const walkNestedConditionalTestsNode = (parser, path, expression) => {
	if (
		path.type(expression) !== NodeType.ConditionalExpression ||
		!parser
			.evaluateExpression(parser.nodeOfPath(path, expression))
			.isConditional()
	) {
		return;
	}
	walkConditionalTestsNode(parser, path, expression);
};

module.exports = walkConditionalTestsNode;
