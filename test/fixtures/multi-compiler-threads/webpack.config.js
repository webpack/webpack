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
 * Stops the thread as soon as stats are read without running its exit
 * handlers, as running out of memory would.
 * @param {Compiler} compiler compiler
 */
const stopOnStats = (compiler) => {
	compiler.hooks.thisCompilation.tap("stopOnStats", (compilation) => {
		compilation.hooks.statsNormalize.tap("stopOnStats", () => {
			/** @type {NodeJS.Process & { reallyExit: (code: number) => void }} */
			(process).reallyExit(1);
		});
	});
};

/**
 * Records in which thread the compiler closed.
 * @param {Compiler} compiler compiler
 */
const recordClose = (compiler) => {
	compiler.hooks.shutdown.tap("recordClose", () => {
		const fs = require("fs");
		const { threadId } = require("worker_threads");
		const out = /** @type {string} */ (compiler.outputPath);
		fs.mkdirSync(out, { recursive: true });
		fs.writeFileSync(path.join(out, `closed-${threadId}.txt`), "");
	});
};

/**
 * Adds a warning larger than the first buffer a stats answer is written to.
 * @param {Compiler} compiler compiler
 */
const largeWarning = (compiler) => {
	compiler.hooks.thisCompilation.tap("largeWarning", (compilation) => {
		compilation.warnings.push(
			new compiler.webpack.WebpackError("x".repeat(70 * 1024))
		);
	});
};

/**
 * Fails the first close, and records in which thread a later one succeeded.
 * @param {Compiler} compiler compiler
 */
const failClose = (compiler) => {
	let closes = 0;
	compiler.hooks.shutdown.tapAsync("failClose", (callback) => {
		if (closes++ === 0) return callback(new Error("close failed"));
		const fs = require("fs");
		const { threadId } = require("worker_threads");
		const out = /** @type {string} */ (compiler.outputPath);
		fs.mkdirSync(out, { recursive: true });
		fs.writeFileSync(path.join(out, `closed-${threadId}.txt`), "");
		callback();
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
	// The entries of other tests
	context: path.resolve(__dirname, ".."),
	entry,
	devtool: false,
	output: {
		path: path.resolve(__dirname, "../../js/multi-compiler-threads", out, name)
	},
	plugins: [recordThread, ...plugins]
});

/**
 * @param {{ out: string, missing?: boolean, diamond?: boolean, cycle?: boolean, exitOnStats?: boolean, memoryOutput?: boolean, failClose?: boolean, stopOnStats?: boolean, recordClose?: boolean, renamed?: boolean, largeWarning?: boolean }} env environment, as webpack-cli passes it
 * @returns {Configuration[]} the configurations
 */
module.exports = (env) => {
	const configs = [
		config("a", "./a.js", env.cycle ? ["c"] : undefined, env.out, [
			...(env.exitOnStats ? [exitOnStats] : []),
			...(env.memoryOutput ? [memoryOutput] : []),
			...(env.failClose ? [failClose] : []),
			...(env.stopOnStats ? [stopOnStats] : []),
			...(env.largeWarning ? [largeWarning] : [])
		]),
		config(env.renamed ? "renamed" : "b", "./b.js", ["a"], env.out),
		config("c", env.missing ? "./missing.js" : "./c.js", ["a"], env.out)
	];
	if (env.diamond) configs.push(config("d", "./a.js", ["b", "c"], env.out));
	if (env.recordClose) {
		for (const config of configs) {
			/** @type {NonNullable<Configuration["plugins"]>} */
			(config.plugins).push(recordClose);
		}
	}
	return configs;
};
