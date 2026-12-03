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
		compiler.hooks.beforeCompile.tapPromise(PLUGIN_NAME, async () => {
			if (restored) return;
			restored = true;
			/** @type {string[] | undefined} */
			const keys = await cache.getPromise("validated", null);
			if (!keys) return;
			const validated = getValidatedKeys(compiler);
			for (const key of keys) validated.keys.add(key);
		});
		compiler.hooks.afterCompile.tapPromise(PLUGIN_NAME, async (compilation) => {
			if (compilation.compiler !== compiler) return;
			const validated = getValidatedKeys(compiler);
			if (!validated.changed) return;
			validated.changed = false;
			await cache.storePromise("validated", null, [...validated.keys]);
		});
	}
}

module.exports = LoaderOptionsCachePlugin;
