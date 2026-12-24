/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Naoyuki Kanezawa @nkzawa
*/

"use strict";

const EntryDependency = require("./EntryDependency");
const EntryOptionPlugin = require("./EntryOptionPlugin");
const EntryPlugin = require("./EntryPlugin");

/**
 * @import {
 * 	EntryDescriptionNormalized,
 * 	EntryStatic,
 * 	EntryStaticNormalized
 * } from "../../declarations/WebpackOptions.d.ts"
 */
/** @import Compiler from "../Compiler.js" */

const PLUGIN_NAME = "DynamicEntryPlugin";

/** @typedef {() => EntryStatic | Promise<EntryStatic>} RawEntryDynamic */
/** @typedef {() => Promise<EntryStaticNormalized>} EntryDynamic */

class DynamicEntryPlugin {
	/**
	 * Creates an instance of DynamicEntryPlugin.
	 * @param {string} context the context path
	 * @param {EntryDynamic} entry the entry value
	 */
	constructor(context, entry) {
		/** @type {string} */
		this.context = context;
		/** @type {EntryDynamic} */
		this.entry = entry;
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
				compilation.dependencyFactories.set(
					EntryDependency,
					normalModuleFactory
				);
			}
		);

		// WHY: a watch rebuild keeps an entry's module graph only for the same
		// dependency, as `EntryPlugin` adds; it holds only the request and name.
		/** @type {Map<string, Map<string, EntryDependency[]>>} the last build's dependencies, by name, request and occurrence */
		let dependencies = new Map();
		compiler.hooks.make.tapPromise(PLUGIN_NAME, (compilation) =>
			Promise.resolve(this.entry())
				.then((entry) => {
					/** @type {Promise<void>[]} */
					const promises = [];
					/** @type {Map<string, Map<string, EntryDependency[]>>} */
					const current = new Map();
					for (const name of Object.keys(entry)) {
						const desc = entry[name];
						const options = EntryOptionPlugin.entryDescriptionToOptions(
							compiler,
							name,
							desc
						);
						const previous = dependencies.get(name);
						/** @type {Map<string, EntryDependency[]>} */
						const byRequest = new Map();
						current.set(name, byRequest);
						for (const entry of /** @type {NonNullable<EntryDescriptionNormalized["import"]>} */ (
							desc.import
						)) {
							let occurrences = byRequest.get(entry);
							if (occurrences === undefined) {
								occurrences = [];
								byRequest.set(entry, occurrences);
							}
							const kept = previous && previous.get(entry);
							const entryDependency =
								(kept && kept[occurrences.length]) ||
								EntryPlugin.createDependency(entry, options);
							occurrences.push(entryDependency);
							promises.push(
								new Promise(
									/**
									 * Handles the callback logic for this hook.
									 * @param {(value?: undefined) => void} resolve resolve
									 * @param {(reason?: Error) => void} reject reject
									 */
									(resolve, reject) => {
										compilation.addEntry(
											this.context,
											entryDependency,
											options,
											(err) => {
												if (err) return reject(err);
												resolve();
											}
										);
									}
								)
							);
						}
					}
					dependencies = current;
					return Promise.all(promises);
				})
				.then(() => {})
		);
	}
}

module.exports = DynamicEntryPlugin;
