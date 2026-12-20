"use strict";

const path = require("path");

/** @import { Compilation, Compiler, NormalModule } from "../../" */

/**
 * Counts how often each loader ran in a build, keyed by that build's hash, so a
 * watch test asks its own build whether a loader re-ran.
 */
module.exports = class LoaderRunsPlugin {
	constructor() {
		/** @type {Map<string, Map<string, number>>} */
		this.runsByHash = new Map();
	}

	/**
	 * @param {Compiler} compiler compiler
	 * @returns {void}
	 */
	apply(compiler) {
		/** @type {WeakMap<Compilation, Map<string, number>>} */
		const runsByCompilation = new WeakMap();
		compiler.hooks.thisCompilation.tap("LoaderRunsPlugin", (compilation) => {
			/** @type {Map<string, number>} */
			const runs = new Map();
			runsByCompilation.set(compilation, runs);
			compilation.hooks.buildModule.tap("LoaderRunsPlugin", (module) => {
				for (const { loader } of /** @type {NormalModule} */ (module).loaders ||
					[]) {
					const name = path.basename(loader);
					runs.set(name, (runs.get(name) || 0) + 1);
				}
			});
		});
		compiler.hooks.done.tap("LoaderRunsPlugin", ({ compilation, hash }) => {
			const runs = runsByCompilation.get(compilation);
			// A late watch event rebuilds the same output: the first build counts.
			if (
				runs === undefined ||
				this.runsByHash.has(/** @type {string} */ (hash))
			) {
				return;
			}
			this.runsByHash.set(/** @type {string} */ (hash), runs);
		});
	}

	/**
	 * @param {string} hash the hash of the build a test runs against
	 * @param {string} loader the loader's file name
	 * @returns {number} how often the loader ran in that build
	 */
	runs(hash, loader) {
		const runs = this.runsByHash.get(hash);
		return (runs !== undefined && runs.get(loader)) || 0;
	}
};
