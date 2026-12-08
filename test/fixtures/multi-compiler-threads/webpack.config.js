"use strict";

const path = require("path");

/** @import { Compiler, Configuration } from "../../../" */

/**
 * Emits the thread the compiler ran in, so a test can tell it from its own.
 * @param {Compiler} compiler compiler
 */
const recordThread = (compiler) => {
	compiler.hooks.thisCompilation.tap("recordThread", (compilation) => {
		compilation.hooks.processAssets.tap("recordThread", () => {
			const { threadId } = require("worker_threads");
			compilation.emitAsset(
				"thread.txt",
				new compiler.webpack.sources.RawSource(String(threadId))
			);
		});
	});
};

/**
 * Ends the thread as soon as stats are read, as a crash in a stats hook would.
 * @param {Compiler} compiler compiler
 */
const exitOnStats = (compiler) => {
	compiler.hooks.thisCompilation.tap("exitOnStats", (compilation) => {
		compilation.hooks.statsNormalize.tap("exitOnStats", () => {
			process.exit(1);
		});
	});
};

/**
 * Writes the output to memory, a file system the main thread can't read.
 * @param {Compiler} compiler compiler
 */
const memoryOutput = (compiler) => {
	const { Volume, createFsFromVolume } = require("memfs");

	compiler.outputFileSystem = /** @type {Compiler["outputFileSystem"]} */ (
		createFsFromVolume(new Volume())
	);
};

/**
 * @param {string} name name of the configuration
 * @param {string} entry its entry
 * @param {string[] | undefined} dependencies configurations to build first
 * @param {string} out output directory of the test
 * @param {Configuration["plugins"]=} plugins more plugins
 * @returns {Configuration} the configuration
 */
const config = (name, entry, dependencies, out, plugins = []) => ({
	name,
	dependencies,
	mode: "development",
	context: __dirname,
	entry,
	devtool: false,
	output: {
		path: path.resolve(__dirname, "../../js/multi-compiler-threads", out, name)
	},
	plugins: [recordThread, ...plugins]
});

/**
 * @param {{ out: string, missing?: boolean, diamond?: boolean, cycle?: boolean, exitOnStats?: boolean, memoryOutput?: boolean }} env environment, as webpack-cli passes it
 * @returns {Configuration[]} the configurations
 */
module.exports = (env) => {
	const configs = [
		config("a", "./a.js", env.cycle ? ["c"] : undefined, env.out, [
			...(env.exitOnStats ? [exitOnStats] : []),
			...(env.memoryOutput ? [memoryOutput] : [])
		]),
		config("b", "./b.js", ["a"], env.out),
		config("c", env.missing ? "./missing.js" : "./c.js", ["a"], env.out)
	];
	if (env.diamond) configs.push(config("d", "./a.js", ["b", "c"], env.out));
	return configs;
};
