"use strict";

const meriyah = require("meriyah");

/** @import { Program, Comment as GenericComment } from "estree" */
/** @import { Configuration } from "../../../../types.d.ts" */
/** @import { ParseOptions } from "../../../../lib/javascript/JavascriptParser.js" */
/** @typedef {GenericComment & { start: number, end: number }} EstreeComment */

/**
 * @param {string} sourceCode source code
 * @param {ParseOptions} options options
 * @returns {{ ast: Program, comments: EstreeComment[] }} parsed source code
 */
const parse = (sourceCode, options) => {
	/** @type {EstreeComment[]} */
	const comments = [];
	const ast = meriyah.parse(sourceCode, {
		module: options.sourceType === "module",
		ranges: true,
		// @ts-expect-error meriyah types for comments are not align with estree
		onComment: options.comments ? comments : undefined
	});
	// @ts-expect-error meriyah types are not align with estree
	return { ast, comments };
};

/** @type {Configuration} */
module.exports = {
	module: {
		parser: {
			javascript: {
				parse
			}
		}
	}
};
