"use strict";

const acorn = require("acorn");
const webpack = require("../../../../");

/**
 * @import {
 * 	ParseOptions,
 * 	ParseResult
 * } from "../../../../lib/javascript/JavascriptParser.js"
 */
/** @import { Comment as AcornComment, Node as AcornNode, SourceLocation, Position } from "acorn" */

/** @typedef {AcornNode | SourceLocation | Position} AstObject */
/** @typedef {AstObject | AstObject[] | string | number | boolean | bigint | RegExp | null | undefined} AstValue */
/** @import { Configuration } from "../../../../" */

/**
 * Drops the optional directive metadata, as a parser that reports a directive
 * as a plain expression statement does.
 * @param {AstValue} node node to strip
 * @returns {void}
 */
const stripDirectives = (node) => {
	if (Array.isArray(node)) {
		for (const item of node) stripDirectives(item);
		return;
	}
	if (node === null || typeof node !== "object") return;
	const object = /** @type {AstObject & Record<string, AstValue>} */ (node);
	if (object.type === "ExpressionStatement") object.directive = undefined;
	for (const key of Object.keys(object)) stripDirectives(object[key]);
};

/** @type {Configuration} */
module.exports = {
	plugins: [
		new webpack.ProvidePlugin({
			provided: [require.resolve("./provided"), "value"]
		})
	],
	module: {
		parser: {
			javascript: {
				/**
				 * A parser whose AST states no directive, so webpack reads the
				 * spelling out of the literal itself.
				 * @param {string} code source code
				 * @param {ParseOptions} options parse options
				 * @returns {ParseResult} parse result
				 */
				parse: (code, options) => {
					/** @type {AcornComment[]} */
					const comments = [];
					const ast = acorn.parse(code, {
						sourceType: options.sourceType,
						ecmaVersion: "latest",
						locations: false,
						ranges: true,
						allowHashBang: true,
						allowReturnOutsideFunction: options.allowReturnOutsideFunction,
						onComment: comments
					});
					stripDirectives(ast);
					return {
						ast: /** @type {ParseResult["ast"]} */ (ast),
						comments: /** @type {ParseResult["comments"]} */ (comments)
					};
				}
			}
		}
	},
	optimization: {
		minimize: false
	}
};
