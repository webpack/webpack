"use strict";

const path = require("path");
const { Volume, createFsFromVolume } = require("memfs");
const describeModuleGraph = require("../../../helpers/describeModuleGraph");

/** @import { Compiler, Configuration, Compilation, InputFileSystem, OutputFileSystem } from "../../../../" */

/** @typedef {NonNullable<Configuration["plugins"]>} Plugins */
/** @typedef {undefined | null | BufferEncoding | { encoding?: BufferEncoding | null, flag?: string }} ReadFileOptions */
/** @typedef {(err: null | NodeJS.ErrnoException, result?: string | Buffer) => void} ReadFileCallback */
/** @typedef {(file: string, ...args: (ReadFileOptions | ReadFileCallback)[]) => void} ReadFile `readFile` with its options and callback passed through */

// long enough for every other read of a small case to finish first
const DELAY = 20;

/**
 * Builds the configuration in memory, answering reads of `delayed` late.
 * @param {Compiler} compiler the compiler of the test build
 * @param {Configuration} options the configuration, without test plugins
 * @param {Plugins} plugins plugins the case's scenario needs in every build
 * @param {string | undefined} delayed file read late, if any
 * @returns {Promise<Record<string, string>>} the make graph and provided exports of each module, each emitted asset and the errors
 */
const build = (compiler, options, plugins, delayed) =>
	new Promise((resolve, reject) => {
		/** @type {Record<string, string>} */
		let graph = {};
		const child = compiler.webpack({
			...options,
			context: compiler.context,
			output: { ...options.output, path: "/" },
			infrastructureLogging: { level: "none" },
			plugins: [
				...plugins,
				(graphCompiler) => {
					graphCompiler.hooks.thisCompilation.tap("checkBuildOrder", (compilation) => {
						// seal follows make and comes before concatenation hides modules
						compilation.hooks.seal.tap("checkBuildOrder", () => {
							graph = describeModuleGraph(compilation);
						});
					});
				}
			]
		});
		const volume = new Volume();
		child.outputFileSystem = /** @type {OutputFileSystem} */ (
			createFsFromVolume(volume)
		);
		const inputFileSystem = /** @type {InputFileSystem} */ (
			child.inputFileSystem
		);
		const readFile = /** @type {ReadFile} */ (inputFileSystem.readFile);
		inputFileSystem.readFile = /** @type {InputFileSystem["readFile"]} */ (
			/**
			 * @param {string} file file to read
			 * @param {...(ReadFileOptions | ReadFileCallback)} args options and callback
			 */
			(file, ...args) => {
				if (file === delayed) {
					const callback = /** @type {ReadFileCallback} */ (
						args[args.length - 1]
					);
					/** @type {(...result: Parameters<ReadFileCallback>) => NodeJS.Timeout} */
					const delayedCallback = (...result) =>
						setTimeout(() => callback(...result), DELAY);
					args[args.length - 1] = delayedCallback;
				}
				readFile.call(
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
				for (const name of Object.keys(graph)) {
					result[`graph of ${name}`] = graph[name];
				}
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
				result.errors = compilation.errors
					.map((error) => error.message)
					.join("\n");
				resolve(result);
			});
		});
	});

/**
 * Creates a plugin rebuilding the configuration once per source file with that file read late; each build must make the same module graph, provide the same exports, emit the same assets and report the same errors.
 * Lazy barrel decides what to build from the order requests arrive in, so this guards its output against build timing.
 * @param {Configuration} options the configuration, without test plugins
 * @param {Plugins} plugins plugins the case's scenario needs in every build
 * @returns {(compiler: Compiler) => void} plugin
 */
const createBuildOrderPlugin = (options, plugins) => (compiler) => {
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
		const expected = await build(compiler, options, plugins, undefined);
		for (const file of sources) {
			const actual = await build(compiler, options, plugins, file);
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
 * @param {Plugins=} plugins plugins the case's scenario needs, applied to the test build and every rebuild
 * @returns {T} the configuration with the check applied
 */
const checkBuildOrder = (options, plugins = []) =>
	/** @type {T} */ ({
		...options,
		plugins: [
			...(options.plugins || []),
			...plugins,
			createBuildOrderPlugin(options, plugins)
		]
	});

module.exports = checkBuildOrder;
