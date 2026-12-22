"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Dependency } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	output: { filename: "[name].js" },
	plugins: [
		(compiler) => {
			const { EntryPlugin, NormalModule } = compiler.webpack;
			const extra = path.join(compiler.context, "extra.js");
			// kept across builds, so a reused graph retains the entry
			const dependency = EntryPlugin.createDependency("./extra.js", {
				name: "extra"
			});
			/** @type {Dependency[]} */
			const failed = [];
			let injected = false;
			compiler.hooks.compilation.tap("RetainedFailure", (compilation) => {
				NormalModule.getCompilationHooks(compilation).needBuild.tapAsync(
					"RetainedFailure",
					(module, _context, callback) => {
						// once: the retained entry's check fails, later checks pass
						const fail =
							!injected &&
							compiler.watchMode &&
							currentWatchStep.step === "1" &&
							module.nameForCondition() === extra;
						if (fail) injected = true;
						callback(fail ? new Error("Injected failure") : undefined);
					}
				);
				compilation.hooks.failedEntry.tap("RetainedFailure", (entry) => {
					failed.push(entry);
				});
			});
			compiler.hooks.make.tapAsync(
				"RetainedFailure",
				(compilation, callback) => {
					compilation.addEntry(
						compiler.context,
						dependency,
						{ name: "extra" },
						// the failure is the subject; the build goes on without it
						() => callback()
					);
				}
			);
			compiler.hooks.done.tap("RetainedFailure", () => {
				if (!compiler.watchMode) return;
				expect(failed).toEqual(
					currentWatchStep.step === "1" ? [dependency] : []
				);
				failed.length = 0;
			});
		}
	]
};
