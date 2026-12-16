"use strict";

const fs = require("fs");
const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
const testTimeout = require("../../../helpers/testTimeout");

/** @import { Configuration } from "../../../../" */

/** @type {(env: Env, options: TestOptions) => Configuration} */
module.exports = (env, { srcPath, testPath }) => ({
	mode: "development",
	devtool: false,
	cache: { type: "memory" },
	snapshot: {
		managedPaths: [path.join(srcPath, "node_modules")]
	},
	module: { unsafeCache: false },
	plugins: [
		(compiler) => {
			const recovered = path.join(testPath, "managed-package-built");
			compiler.hooks.done.tap("RecordManagedPackageBuild", (stats) => {
				if (
					compiler.watchMode &&
					stats.compilation.fileDependencies.has(
						path.join(srcPath, "node_modules/foo/node_modules/bar/index.js")
					)
				) {
					fs.writeFileSync(recovered, "");
				}
			});
			// The recovery result must arrive while the stale build is being compared.
			compiler.hooks.run.tapPromise("AwaitManagedPackageBuild", async () => {
				const deadline = Date.now() + testTimeout(30000);
				while (currentWatchStep.step === "1" && !fs.existsSync(recovered)) {
					if (Date.now() >= deadline) {
						throw new Error(
							"The managed package recovery build did not finish"
						);
					}
					await /** @type {Promise<void>} */ (
						new Promise((resolve) => {
							setTimeout(resolve, 10);
						})
					);
				}
			});
			compiler.hooks.compile.tap("CreateManagedPackageDuringBuild", () => {
				const directory = path.join(
					srcPath,
					"node_modules/foo/node_modules/bar"
				);
				if (currentWatchStep.step !== "1" || fs.existsSync(directory)) return;
				fs.mkdirSync(directory, { recursive: true });
				fs.writeFileSync(
					path.join(directory, "index.js"),
					'export const bar = "inner-bar";\n'
				);
				fs.writeFileSync(
					path.join(directory, "package.json"),
					'{"name":"bar","version":"1"}\n'
				);
			});
		}
	]
});
