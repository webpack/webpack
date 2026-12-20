"use strict";

const { EntryPlugin } = require("../../../../");

/** @import { Compilation, Configuration, Module } from "../../../../" */

/**
 * Walks the entry's dependencies again once sealed: each is refused at once,
 * and the walk must still report exactly once.
 * @param {Compilation} compilation the sealed compilation
 * @param {() => void} callback called once checked
 * @returns {void}
 */
const processAfterSeal = (compilation, callback) => {
	const entry = /** @type {Module} */ (
		[...compilation.modules].find((module) =>
			/index\.js$/.test(module.identifier())
		)
	);
	/** @type {(import("../../../../").WebpackError | null | undefined)[]} */
	const results = [];
	// the public entry point is a queue that refuses before any walk starts
	const walker =
		/** @type {Compilation & { _processModuleDependencies: Compilation["processModuleDependencies"] }} */ (
			compilation
		);
	walker._processModuleDependencies(entry, (err) => {
		results.push(err);
	});
	setImmediate(() => {
		expect(results).toHaveLength(1);
		expect(results[0] && results[0].message).toBe("Queue was stopped");
		expect(results[0] && results[0].code).toBe("ERR_WEBPACK_QUEUE_STOPPED");
		expect(compilation.errors).toHaveLength(0);
		callback();
	});
};

/** @type {Configuration} */
module.exports = {
	plugins: [
		(compiler) => {
			compiler.hooks.afterCompile.tapAsync(
				"AddModuleTreeAfterSeal",
				(compilation, callback) => {
					// a sealed compilation renders no module added now: say so
					compilation.addModuleTree(
						{
							context: compiler.context,
							dependency: EntryPlugin.createDependency("./late.js", {
								name: "late"
							})
						},
						(err, module) => {
							expect(err && err.message).toBe("Queue was stopped");
							expect(err && err.code).toBe("ERR_WEBPACK_QUEUE_STOPPED");
							expect(module).toBeUndefined();
							expect(compilation.errors).toHaveLength(0);
							processAfterSeal(compilation, callback);
						}
					);
				}
			);
		}
	]
};
