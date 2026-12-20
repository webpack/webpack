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
				// A: the build that imports the package, B: the build its handler
				// starts before A's `afterDone`, C: the restart of B
				/** @type {"waiting" | "B" | "C" | "checked"} */
				let state = "waiting";
				/** @type {(() => void) | undefined} */
				let finishA;
				let resolves = 0;
				let reusedInC = false;
				const file = () => path.join(compiler.context, "pkg/package.json");
				compiler.cache.hooks.storeBuildDependencies.tapAsync(
					"Test",
					(dependencies, optionalDependencies, callback) => {
						const watching = compiler.watching;
						if (state !== "waiting" || !watching || !fs.existsSync(file())) {
							return callback();
						}
						state = "B";
						finishA = callback;
						watching.invalidate();
					}
				);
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
						if (state === "B") {
							state = "C";
							/** @type {NonNullable<Compiler["watching"]>} */
							(compiler.watching).invalidate();
							// A's `afterDone` runs while B is still building; holding its
							// callback would keep A's compilation alive
							const finish = /** @type {() => void} */ (finishA);
							finishA = undefined;
							finish();
						} else if (state === "C") {
							state = "checked";
							reusedInC = resolves === 0;
						}
					});
					compilation.hooks.afterSeal.tap("Test", () => {
						if (reusedInC) {
							compilation.errors.push(
								new compiler.webpack.WebpackError(
									"a build reused a resolution of a build that did not complete"
								)
							);
						}
					});
				});
			}
		}
	]
};
