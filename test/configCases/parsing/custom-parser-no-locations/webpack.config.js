"use strict";

const acorn = require("acorn");

/**
 * @import {
 * 	ParseOptions,
 * 	ParseResult
 * } from "../../../../lib/javascript/JavascriptParser.js"
 */
/** @import { Comment as AcornComment } from "acorn" */
/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	module: {
		parser: {
			javascript: {
				/**
				 * A parser without location support — nodes carry only offsets.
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
					return {
						ast: /** @type {ParseResult["ast"]} */ (ast),
						comments: /** @type {ParseResult["comments"]} */ (comments)
					};
				}
			}
		}
	}
};
