/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/** @import { EntryData } from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */

const PLUGIN_NAME = "RuntimeChunkPlugin";

/**
 * Names the runtime chunk of an entry; `undefined` keeps the runtime in the
 * entry's own chunk.
 * @typedef {(entrypoint: { name: string }) => string | undefined} RuntimeChunkFunction
 */

class RuntimeChunkPlugin {
	/**
	 * Creates an instance of RuntimeChunkPlugin.
	 * @param {{ name?: RuntimeChunkFunction }=} options options
	 */
	constructor(options = {}) {
		/** @type {{ name: string | RuntimeChunkFunction }} */
		this.options = {
			name: (entrypoint) => `runtime~${entrypoint.name}`,
			...options
		};
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.addEntry.tap(PLUGIN_NAME, (_, { name: entryName }) => {
				if (entryName === undefined) return;
				const data =
					/** @type {EntryData} */
					(compilation.entries.get(entryName));
				if (data.options.runtime === undefined && !data.options.dependOn) {
					// Determine runtime chunk name
					const { name } = this.options;
					data.options.runtime =
						typeof name === "function" ? name({ name: entryName }) : name;
				}
			});
		});
	}
}

module.exports = RuntimeChunkPlugin;
