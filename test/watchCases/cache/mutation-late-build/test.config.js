"use strict";

const assert = require("assert");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import createWatchMutation from "../../../helpers/createWatchMutation.js" */
/** @import { Compiler, MultiCompiler } from "webpack" */

/** @typedef {ReturnType<typeof createWatchMutation>} Mutation */

module.exports = {
	/**
	 * @param {{ MUTATION?: Mutation }} scope test scope
	 * @param {{ plugins: Mutation[] }} options compiler options
	 * @returns {void}
	 */
	moduleScope(scope, options) {
		scope.MUTATION = options.plugins[0];
	},
	/**
	 * @param {Error} error detected regression
	 * @param {Compiler | MultiCompiler} compiler watched compiler
	 * @returns {void} accept the failure without requesting another build
	 */
	watchError(error, compiler) {
		expect(currentWatchStep.step).toBe("1");
		assert(!("compilers" in compiler));
		/** @type {Mutation} */ (compiler.options.plugins[0]).check(error);
		assert(compiler.watching);
		expect(compiler.watching.suspended).toBe(true);
	}
};
