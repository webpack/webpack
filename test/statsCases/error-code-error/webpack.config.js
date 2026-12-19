"use strict";

/** @import { Configuration, Compiler } from "../../../" */

/** @typedef {Error & { code?: string | number, cause?: Error, errors?: Error[] }} ErrorWithCode */

/**
 * @param {string} message message
 * @param {string | number} code code
 * @returns {ErrorWithCode} error with a code
 */
const createErrorWithCode = (message, code) => {
	const error = /** @type {ErrorWithCode} */ (new Error(message));
	error.code = code;
	return error;
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: "./index.js",
	plugins: [
		/**
		 * Reports errors and warnings carrying codes.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			const { WebpackError } = compiler.webpack;
			compiler.hooks.compilation.tap("Test", (compilation) => {
				const warning = new WebpackError("webpack error with a code");
				warning.code = "MY_PLUGIN_CODE";
				// Node.js 10 has no `cause` option
				warning.cause = createErrorWithCode("file is missing", "ENOENT");
				compilation.warnings.push(warning);
				// the shape of an `AggregateError`, which Node.js 10 lacks
				const aggregate = /** @type {ErrorWithCode} */ (
					new Error("aggregate error")
				);
				aggregate.errors = [
					createErrorWithCode("first error", "FIRST_CODE"),
					// only a string code prints
					createErrorWithCode("second error", 42)
				];
				compilation.errors.push(aggregate);
			});
		}
	]
};
