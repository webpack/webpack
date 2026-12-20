"use strict";

const {
	javascript: { JavascriptParser }
} = require("../../../../");

/** @import { Compiler, Configuration, ParserState } from "../../../../" */
/** @import { PreparsedAst } from "../../../../lib/module/Parser.js" */

/**
 * Waits for a timer, so the work after it is truly asynchronous.
 * @returns {Promise<void>} resolves after the timer fires
 */
const nextTimer = () =>
	new Promise((resolve) => {
		setTimeout(resolve, 1);
	});

class AsyncJavascriptParser extends JavascriptParser {
	/**
	 * @param {string | Buffer | PreparsedAst} source input source
	 * @param {ParserState} state state
	 * @returns {Promise<ParserState>} state
	 */
	async parse(source, state) {
		await nextTimer();
		if (/rejected\.js$/.test(state.module.resource)) {
			throw parseError();
		}
		return super.parse(source, state);
	}
}

/** @type {Configuration} */
module.exports = {
	module: {
		rules: [
			{
				test: /(?:resolved|rejected)\.js$/,
				type: "javascript/dynamic"
			}
		]
	},
	// the bundle has to be emitted for the rejected module to be executed
	optimization: {
		emitOnErrors: true
	},
	plugins: [
		/**
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.normalModuleFactory.tap("AsyncParserTest", (factory) => {
				factory.hooks.createParser
					.for("javascript/dynamic")
					.tap("AsyncParserTest", () => new AsyncJavascriptParser("script"));
			});
		}
	]
};

/**
 * Keeps the parser's call site while excluding variable Node.js timer frames.
 * @returns {Error} the asynchronous parse failure
 */
function parseError() {
	const error = new Error("async parse boom");
	Error.captureStackTrace(error, parseError);
	if (error.stack) {
		error.stack = error.stack
			.split("\n")
			.filter(
				(line) => !/^\s+at\b/.test(line) || !line.includes("node:internal/")
			)
			.join("\n");
	}
	return error;
}
