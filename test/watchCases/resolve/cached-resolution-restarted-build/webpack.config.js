"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Compiler, Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		{
			/**
			 * @param {Compiler} compiler compiler
			 */
			apply(compiler) {
				/** @type {"waiting" | "restarting" | "checked"} */
				let state = "waiting";
				let resolves = 0;
				let reusedInRestart = false;
				compiler.hooks.normalModuleFactory.tap(
					"Test",
					(normalModuleFactory) => {
						resolves = 0;
						normalModuleFactory.hooks.beforeResolve.tap("Test", (data) => {
							if (data.request === "./pkg") resolves++;
						});
					}
				);
				compiler.hooks.thisCompilation.tap("Test", (compilation) => {
					compilation.hooks.finishModules.tap("Test", () => {
						const watching = compiler.watching;
						const file = path.join(compiler.context, "pkg/package.json");
						if (!watching || !fs.existsSync(file)) return;
						if (state === "restarting") {
							state = "checked";
							reusedInRestart = resolves === 0;
						} else if (state === "waiting") {
							state = "restarting";
							// no watcher covers the package yet, so no build reports this; the
							// purge stands in for that report, so a restart reading it sees `b.js`
							fs.writeFileSync(file, '{ "main": "./b.js" }');
							const { inputFileSystem } = compiler;
							if (inputFileSystem && inputFileSystem.purge) {
								inputFileSystem.purge(file);
							}
							watching.invalidate();
						}
					});
					// a later build reports the change, so the restarted one fails here
					compilation.hooks.afterSeal.tap("Test", () => {
						if (reusedInRestart) {
							compilation.errors.push(
								new compiler.webpack.WebpackError(
									"the restarted build reused a resolution no watcher covered"
								)
							);
						}
					});
				});
			}
		}
	]
};
