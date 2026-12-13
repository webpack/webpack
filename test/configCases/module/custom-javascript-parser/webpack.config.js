"use strict";

const meriyah = require("meriyah");

/** @import { SourceLocation, Program as GenericProgram, Comment as GenericComment } from "estree" */
/** @import { Configuration } from "../../../../types.d.ts" */
/** @typedef {GenericProgram & { start: number, end: number, loc: SourceLocation }} Program */
/** @typedef {GenericComment & { start: number, end: number, loc: SourceLocation }} Comment */

/**
 * @param {boolean} concatenateModules whether modules are concatenated
 * @param {number} parses how many parses the build makes
 * @returns {Configuration} the configuration
 */
const createConfig = (concatenateModules, parses) => {
	let counter = 0;

	/**
	 * @param {string} sourceCode source code
	 * @param {{ sourceType: "module" | "script", comments?: boolean, locations?: boolean }} options options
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

	return {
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
			concatenateModules,
			avoidEntryIife: true
		},
		plugins: [
			{
				apply(compiler) {
					compiler.hooks.shutdown.tap("TestPlugin", () => {
						expect(counter).toBe(parses);
					});
				}
			}
		]
	};
};

// 5 - parse module; free names, concatenation and the inlined entry read
// the scopes the build logged, with and without concatenation
module.exports = [createConfig(true, 5), createConfig(false, 5)];
