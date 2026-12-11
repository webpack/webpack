"use strict";

const { EntryPlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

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
							expect(module).toBeUndefined();
							expect(compilation.errors).toHaveLength(0);
							callback();
						}
					);
				}
			);
		}
	]
};
