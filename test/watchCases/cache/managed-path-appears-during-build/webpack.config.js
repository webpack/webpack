"use strict";

const fs = require("fs");
const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

/** @type {(env: Env, options: TestOptions) => Configuration} */
module.exports = (env, { srcPath }) => ({
	mode: "development",
	devtool: false,
	cache: { type: "memory" },
	snapshot: {
		managedPaths: [path.join(srcPath, "node_modules")]
	},
	module: { unsafeCache: false },
	plugins: [
		(compiler) => {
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
