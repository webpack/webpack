"use strict";

const path = require("path");
const { Volume, createFsFromVolume } = require("memfs");

/** @import { Compiler, Configuration, Compilation, InputFileSystem } from "../../../../" */

// long enough for every other read of a small case to finish first
const DELAY = 20;

/**
 * Builds the configuration in memory, answering reads of `delayed` late.
 * @param {Compiler} compiler the compiler of the test build
 * @param {Configuration} options the configuration, without test plugins
 * @param {string | undefined} delayed file read late, if any
 * @returns {Promise<Record<string, string>>} provided exports of each module and each emitted asset
 */
const build = (compiler, options, delayed) =>
	new Promise((resolve, reject) => {
		const child = compiler.webpack({
			...options,
			context: compiler.context,
			output: { ...options.output, path: "/" },
			infrastructureLogging: { level: "none" },
			plugins: []
		});
		const volume = new Volume();
		child.outputFileSystem = /** @type {EXPECTED_ANY} */ (
			createFsFromVolume(volume)
		);
		const inputFileSystem = /** @type {InputFileSystem} */ (
			child.inputFileSystem
		);
		const readFile = inputFileSystem.readFile;
		inputFileSystem.readFile = /** @type {InputFileSystem["readFile"]} */ (
			/**
			 * @param {string} file file to read
			 * @param {...EXPECTED_ANY} args options and callback
			 */
			(file, ...args) => {
				if (file === delayed) {
					const callback = args[args.length - 1];
					args[args.length - 1] = (/** @type {EXPECTED_ANY[]} */ ...result) =>
						setTimeout(() => callback(...result), DELAY);
				}
				/** @type {EXPECTED_FUNCTION} */ (readFile).call(
					inputFileSystem,
					file,
					...args
				);
			}
		);
		child.run((error, stats) => {
			child.close(() => {
				if (error || !stats) return reject(error);
				const { compilation } = stats;
				/** @type {Record<string, string>} */
				const result = {};
				for (const module of compilation.modules) {
					const name = module.readableIdentifier(compilation.requestShortener);
					result[`exports of ${name}`] = JSON.stringify(
						compilation.moduleGraph.getExportsInfo(module).getProvidedExports()
					);
				}
				for (const file of Object.keys(volume.toJSON()).sort()) {
					result[`asset ${file}`] = /** @type {string} */ (
						volume.readFileSync(file, "utf8")
					);
				}
				resolve(result);
			});
		});
	});

/**
 * Creates a plugin rebuilding the configuration once per source file with that file read late; each build must provide the same exports and emit the same assets.
 * Lazy barrel decides what to build from the order requests arrive in, so this guards its output against build timing.
 * @param {Configuration} options the configuration, without test plugins
 * @returns {(compiler: Compiler) => void} plugin
 */
const createBuildOrderPlugin = (options) => (compiler) => {
	compiler.hooks.done.tapPromise("checkBuildOrder", async (stats) => {
		// timing does not depend on the cache, so the cache suite skips the rebuilds
		if (compiler.options.cache && compiler.options.cache.type === "filesystem") {
			return;
		}
		const sources = [...stats.compilation.fileDependencies]
			.filter(
				(file) =>
					file.startsWith(compiler.context + path.sep) &&
					!file.includes(`${path.sep}node_modules${path.sep}`) &&
					!/\.json$/.test(file)
			)
			.sort();
		const expected = await build(compiler, options, undefined);
		for (const file of sources) {
			const actual = await build(compiler, options, file);
			const changed = Object.keys({ ...expected, ...actual }).filter(
				(key) => actual[key] !== expected[key]
			);
			const readLate = path.relative(compiler.context, file);
			expect({ readLate, changed }).toEqual({ readLate, changed: [] });
		}
	});
};

/**
 * Adds the build order check to a configuration.
 * @template {Configuration} T
 * @param {T} options the configuration
 * @returns {T} the configuration with the check applied
 */
const checkBuildOrder = (options) =>
	/** @type {T} */ ({
		...options,
		plugins: [...(options.plugins || []), createBuildOrderPlugin(options)]
	});

module.exports = checkBuildOrder;
