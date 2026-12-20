"use strict";

const path = require("path");
const checkBuildOrder = require("../_helpers/checkBuildOrder");
const rebuilt = require("./rebuilt");

/** @import { Compilation, Module, NormalModule } from "../../../../" */

/**
 * Returns the module of the compilation built from the file, if any.
 * @param {Compilation} compilation the compilation
 * @param {string} file the file, relative to the case
 * @returns {Module | undefined} the module
 */
const findModule = (compilation, file) => {
	const resource = path.join(__dirname, file);
	for (const module of compilation.modules) {
		if (/** @type {NormalModule} */ (module).resource === resource) {
			return module;
		}
	}
};

/**
 * Rebuilds the module of the compilation built from the file.
 * @param {Compilation} compilation the compilation
 * @param {string} file the file, relative to the case
 * @returns {Promise<void>} resolves once rebuilt
 */
const rebuild = (compilation, file) =>
	new Promise((resolve, reject) => {
		compilation.rebuildModule(
			/** @type {Module} */ (findModule(compilation, file)),
			(err) => (err ? reject(err) : resolve())
		);
	});

module.exports = checkBuildOrder(
	{
		entry: "./index.js",
		optimization: {
			sideEffects: true,
			providedExports: true
		},
		module: {
			rules: [
				{
					test: /(barrel|other|star|inner|[abdf])\.js$/,
					sideEffects: false
				},
				{ test: /consumer\.js$/, loader: require.resolve("./consumer-loader") }
			]
		}
	},
	[
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				compilation.hooks.finishModules.tap("Test", () => {
					// make deferred the unrequested re-exports
					expect(findModule(compilation, "b.js")).toBeUndefined();
					expect(findModule(compilation, "d.js")).toBeUndefined();
					expect(findModule(compilation, "f.js")).toBeUndefined();
				});
				// the forced rebuilds rewrite cache entries on every build,
				// and lazy barrel acts the same with or without the persistent cache
				const { cache } = compiler.options;
				if (cache && cache.type === "filesystem") return;
				// WHY: make has finished and released the requested names, so a rebuilt
				// barrel builds every dependency and a late request activates them all.
				compilation.hooks.optimizeTree.tapPromise("Test", async () => {
					await rebuild(compilation, "barrel.js");
					expect(findModule(compilation, "b.js")).toBeDefined();
					rebuilt.add(compilation);
					await rebuild(compilation, "consumer.js");
					expect(findModule(compilation, "d.js")).toBeDefined();
					// `f` comes from `inner.js`, behind the resolved star re-export
					expect(findModule(compilation, "f.js")).toBeDefined();
				});
			});
		}
	]
);
