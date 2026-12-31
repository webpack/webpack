"use strict";

const assert = require("assert");

/** @import { Compiler, MultiCompiler } from "webpack" */

module.exports = {
	/**
	 * @param {Error} error fatal watch error
	 * @param {Compiler | MultiCompiler} compiler watched compiler
	 * @returns {Promise<void>} recovery without another edit
	 */
	watchError(error, compiler) {
		expect(error.message).toBe("Injected finishMake failure");
		assert(!("compilers" in compiler));
		const watching = compiler.watching;
		assert(watching);
		return new Promise((resolve, reject) => {
			// The failing build drains its invalidation callbacks after reporting the error.
			process.nextTick(() => {
				watching.invalidate((recoveryError) => {
					if (recoveryError) reject(recoveryError);
					else resolve();
				});
			});
		});
	}
};
