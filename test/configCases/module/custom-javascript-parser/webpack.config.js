"use strict";

const meriyah = require("meriyah");

let counter = 0;

/** @import { SourceLocation, Program as GenericProgram, Comment as GenericComment } from "estree" */
/** @import { Configuration } from "../../../../types.d.ts" */
/** @typedef {GenericProgram & { start: number, end: number, loc: SourceLocation }} Program */
/** @typedef {GenericComment & { start: number, end: number, loc: SourceLocation }} Comment */

/**
 * @param {string} sourceCode source code
 * @param {{ sourceType: "module", comments: boolean, locations: boolean }} options options
 * @returns {{ ast: Program, comments: Comment[] }} parsed source code
 */
const parse = (sourceCode, options) => {
	/** @type {Comment[]} */
	const comments = [];
	const parseOptions = {
		...options,
		module: options.sourceType === "module",
		loc: options.locations,
		onComment: options.comments ? comments : undefined
	};
	// @ts-expect-error meriyah types for comments are not align with estree
	const ast = meriyah.parse(sourceCode, parseOptions);

	counter++;

	// @ts-expect-error meriyah types for ClassExpression is not align with estree
	return { ast, comments };
};

/** @type {Configuration} */
module.exports = {
	target: ["es2020", "node"],
	output: {
		module: true
	},
	module: {
		parser: {
			javascript: {
				parse
			}
		},
		rules: [
			{
				test: /module1\.js$/,
				parser: {
					parse
				}
			}
		]
	},
	optimization: {
		concatenateModules: true,
		avoidEntryIife: true
	},
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.shutdown.tap("TestPlugin", () => {
					// 5 - parse module, 1 - the inlined entry's module info;
					// free names and concatenation read the scopes the build logged
					expect(counter).toBe(6);
				});
			}
		}
	]
};
