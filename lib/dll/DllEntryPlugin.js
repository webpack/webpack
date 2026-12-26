/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const EntryDependency = require("../entry/EntryDependency");
const DllEntryDependency = require("./DllEntryDependency");
const DllModuleFactory = require("./DllModuleFactory");

/** @import Compiler from "../Compiler.js" */
/** @import { EntryOptions } from "../graph/Entrypoint.js" */

/** @typedef {string[]} Entries */
/** @typedef {EntryOptions & { name: string }} Options */

const PLUGIN_NAME = "DllEntryPlugin";

class DllEntryPlugin {
	/**
	 * Creates an instance of DllEntryPlugin.
	 * @param {string} context context
	 * @param {Entries} entries entry names
	 * @param {Options} options options
	 */
	constructor(context, entries, options) {
		/** @type {string} */
		this.context = context;
		/** @type {Entries} */
		this.entries = entries;
		/** @type {Options} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				const dllModuleFactory = new DllModuleFactory();
				compilation.dependencyFactories.set(
					DllEntryDependency,
					dllModuleFactory
				);
				compilation.dependencyFactories.set(
					EntryDependency,
					normalModuleFactory
				);
			}
		);
		// one dependency for every build, so a watch rebuild can keep its module
		const dependency = new DllEntryDependency(
			this.entries.map((e, idx) => {
				const dep = new EntryDependency(e);
				dep.loc = {
					name: this.options.name,
					index: idx
				};
				return dep;
			}),
			this.options.name
		);
		compiler.hooks.make.tapAsync(PLUGIN_NAME, (compilation, callback) => {
			compilation.addEntry(this.context, dependency, this.options, (error) => {
				if (error) return callback(error);
				callback();
			});
		});
	}
}

module.exports = DllEntryPlugin;
