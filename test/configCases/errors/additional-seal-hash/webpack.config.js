"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

/** @type {Map<string, string>} the hash of each build, by the warning it reports */
const hashes = new Map();

/**
 * A build reporting `message` only in its first seal, then asking for one more.
 * @param {string} message the warning a guard reports once
 * @returns {Configuration} configuration
 */
const config = (message) => ({
	name: message,
	plugins: [
		/**
		 * Reports the warning once and compares the hash with the other build's.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			const { WebpackError } = compiler.webpack;
			compiler.hooks.compilation.tap("test", (compilation) => {
				let resealed = false;
				let reported = false;
				compilation.hooks.optimizeChunks.tap("test", () => {
					if (reported) return;
					reported = true;
					compilation.warnings.push(new WebpackError(message));
				});
				compilation.hooks.needAdditionalSeal.tap("test", () => {
					if (resealed) return false;
					resealed = true;
					return true;
				});
				compilation.hooks.afterSeal.tap("test", () => {
					hashes.set(message, /** @type {string} */ (compilation.hash));
					if (hashes.size === 2) {
						expect(new Set(hashes.values()).size).toBe(2);
					}
				});
			});
		}
	]
});

module.exports = [config("reported once"), config("reported once, too")];
