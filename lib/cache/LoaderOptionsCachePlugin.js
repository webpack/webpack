/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const { getValidatedKeys } = require("../loaders/validatedLoaderOptions");

/** @import Compiler from "../Compiler.js" */

const PLUGIN_NAME = "LoaderOptionsCachePlugin";

/**
 * Keeps which loader options passed their schemas in the cache, so a warm
 * build validates none of them again and loads no validator at all. A key is
 * a digest of the schema and the options, so a loader whose schema changes
 * validates again, and the validator itself is a build dependency of webpack.
 */
class LoaderOptionsCachePlugin {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		if (!compiler.options.validate) return;
		const cache = compiler.getCache(PLUGIN_NAME);
		let restored = false;
		// in `make`: an async `beforeCompile` tap would leave what a `compilation`
		// tap throws uncaught. A loader runs after a module cache miss, which
		// waits for this same cache read
		compiler.hooks.make.tapAsync(
			{ name: PLUGIN_NAME, stage: -100 },
			(compilation, callback) => {
				if (restored || compilation.compiler !== compiler) return callback();
				restored = true;
				cache.get(
					"validated",
					null,
					/**
					 * @param {Error | null | undefined} err error
					 * @param {string[] | undefined} keys keys stored by an earlier run
					 * @returns {void}
					 */
					(err, keys) => {
						if (err) return callback(err);
						if (keys) {
							const validated = getValidatedKeys(compiler);
							for (const key of keys) validated.keys.add(key);
						}
						callback();
					}
				);
			}
		);
		compiler.hooks.afterCompile.tapAsync(
			PLUGIN_NAME,
			(compilation, callback) => {
				if (compilation.compiler !== compiler) return callback();
				const validated = getValidatedKeys(compiler);
				if (!validated.changed) return callback();
				validated.changed = false;
				cache.store("validated", null, [...validated.keys], callback);
			}
		);
	}
}

module.exports = LoaderOptionsCachePlugin;
