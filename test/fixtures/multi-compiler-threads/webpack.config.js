"use strict";

const path = require("path");

/** @import { Compiler, Configuration } from "../../../" */

/**
 * Emits where the compiler ran, so a test can tell a thread from the main thread.
 * @param {Compiler} compiler compiler
 */
const recordThread = (compiler) => {
	compiler.hooks.thisCompilation.tap("recordThread", (compilation) => {
		compilation.hooks.processAssets.tap("recordThread", () => {
			const { isMainThread } = require("worker_threads");
			compilation.emitAsset(
				"thread.txt",
				new compiler.webpack.sources.RawSource(isMainThread ? "main" : "thread")
			);
		});
	});
};

/**
 * @param {string} name name of the configuration
 * @param {string} entry its entry
 * @param {string[] | undefined} dependencies configurations to build first
 * @param {string} out output directory of the test
 * @returns {Configuration} the configuration
 */
const config = (name, entry, dependencies, out) => ({
	name,
	dependencies,
	mode: "development",
	context: __dirname,
	entry,
	devtool: false,
	output: {
		path: path.resolve(__dirname, "../../js/multi-compiler-threads", out, name)
	},
	plugins: [recordThread]
});

/**
 * @param {{ out: string, missing?: boolean, diamond?: boolean, cycle?: boolean }} env environment, as webpack-cli passes it
 * @returns {Configuration[]} the configurations
 */
module.exports = (env) => {
	const configs = [
		config("a", "./a.js", env.cycle ? ["c"] : undefined, env.out),
		config("b", "./b.js", ["a"], env.out),
		config("c", env.missing ? "./missing.js" : "./c.js", ["a"], env.out)
	];
	if (env.diamond) configs.push(config("d", "./a.js", ["b", "c"], env.out));
	return configs;
};
