"use strict";

const fs = require("fs");
const path = require("path");
const rimraf = require("rimraf");
const { CopyPlugin, EntryPlugin } = require("../../../../");

/** @import { Configuration, ConfigurationEnv, Compiler } from "../../../../" */

const PLUGIN_NAME = "ChildCopyPlugin";

/** @type {(env: ConfigurationEnv | undefined, options: { testPath: string }) => Configuration} */
module.exports = (env, { testPath }) => {
	const parent = path.join(testPath, "parent");
	const allowed = path.join(parent, "allowed");
	return {
		output: {
			path: path.join(parent, "dist"),
			allowOutside: [allowed]
		},
		plugins: [
			/**
			 * @param {Compiler} compiler compiler
			 */
			(compiler) => {
				compiler.hooks.environment.tap(PLUGIN_NAME, () => {
					rimraf.sync(parent);
				});
				compiler.hooks.make.tapAsync(PLUGIN_NAME, (compilation, callback) => {
					// The child's own `output.path` differs from the parent's, but the
					// parent emits the child's assets, so "../allowed" is checked from it
					const child = compilation.createChildCompiler(
						PLUGIN_NAME,
						{ path: path.join(parent, "dist", "sub"), filename: "child.js" },
						[
							new EntryPlugin(compiler.context, "./index.js", {
								name: "child"
							}),
							new CopyPlugin({
								patterns: [
									{
										from: path.resolve(__dirname, "copied.txt"),
										to: "../allowed"
									}
								]
							})
						]
					);
					child.runAsChild((err) => callback(err));
				});
				compiler.hooks.afterEmit.tap(PLUGIN_NAME, () => {
					expect(
						fs.readFileSync(path.join(allowed, "copied.txt"), "utf8")
					).toBe("copied\n");
				});
			}
		]
	};
};
