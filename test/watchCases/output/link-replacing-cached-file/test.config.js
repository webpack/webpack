"use strict";

/** @import { Compiler, MultiCompiler } from "../../../../" */

module.exports = {
	skipFreshCompilation:
		"only a build after the one that replaced the file with a link reads its cache",
	/**
	 * @param {Error} error fatal watch error
	 * @param {Compiler | MultiCompiler} compiler watched compiler
	 * @returns {Promise<void>} the build of the same step without the link
	 */
	watchError(error, compiler) {
		expect(error.message).toMatch(/only differs in casing or query string/);
		expect(error).toHaveProperty("code", "ERR_WEBPACK_SIMILAR_ASSET_PATH");
		const watching = /** @type {Compiler} */ (compiler).watching;
		return new Promise((resolve, reject) => {
			// the failing build drains its invalidation callbacks after reporting the error
			process.nextTick(() => {
				watching.invalidate((err) => (err ? reject(err) : resolve()));
			});
		});
	}
};
