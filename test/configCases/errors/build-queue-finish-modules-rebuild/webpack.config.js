"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

const rebuilt = { value: false };

// A `finishModules` tap rebuilds `index.js`, after `finish` dropped `late.js`,
// which a `beforeStart` tap fails; the rebuild imports it and `later.js` again.
class RebuildInFinishModules {
	/**
	 * @param {Compiler} compiler compiler
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap("RebuildInFinishModules", (compilation) => {
			// the cache suite builds this config again in the same process
			rebuilt.value = false;
			compilation.buildQueue.hooks.beforeStart.tap(
				"RebuildInFinishModules",
				(module) => {
					if (/late(r)?\.js$/.test(module.identifier())) {
						throw new Error("the beforeStart tap failed");
					}
				}
			);
			compilation.hooks.finishModules.tapAsync(
				"RebuildInFinishModules",
				(modules, callback) => {
					if (rebuilt.value) return callback();
					rebuilt.value = true;
					for (const module of modules) {
						if (/index\.js$/.test(module.identifier())) {
							return compilation.rebuildModule(module, () => callback());
						}
					}
					callback();
				}
			);
		});
	}
}

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [
			{
				test: /index\.js$/,
				loader: require.resolve("./loader"),
				options: { rebuilt }
			}
		]
	},
	plugins: [new RebuildInFinishModules()]
};
