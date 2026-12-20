"use strict";

require("../helpers/warmup-webpack");

const path = require("path");
const testDirectory = path.resolve(__dirname, "..");
const { Volume, createFsFromVolume } = require("memfs");

/** @typedef {import("../../lib/Compilation")} Compilation */
/** @typedef {import("../../lib/Compiler")} Compiler */
/** @import Module from "../../lib/module/Module" */
/** @import NormalModule from "../../lib/module/NormalModule" */
/** @typedef {import("../../lib/stats/Stats")} Stats */
/** @typedef {import("../../lib/fs/fs").OutputFileSystem & import("memfs").IFs} MemoryOutputFileSystem */
/** @typedef {import("../../declarations/WebpackOptions").WebpackOptions} WebpackOptions */
/** @typedef {import("../../declarations/WebpackOptions").WebpackPluginInstance} WebpackPluginInstance */

const CONTEXT = path.join(testDirectory, "helpers/compiler");

// One fixture per nesting level, so every level owns a module instance no other
// level shares — a shared instance is cleaned up by whichever level is reached.
const LEVEL_ENTRIES = ["./a.js", "./b.js", "./main1.js", "./main2.js"];

/**
 * Builds a chain of child compilations `depth` levels deep, each created from
 * the compilation above it.
 * @param {number} depth how many nested child compilations to create
 * @returns {WebpackPluginInstance} plugin
 */
const nestedChildPlugin = (depth) => ({
	apply(compiler) {
		const EntryPlugin = require("../../lib/entry/EntryPlugin");

		compiler.hooks.make.tapAsync(
			"NestedChildPlugin",
			(compilation, callback) => {
				/**
				 * @param {Compilation} parent compilation to create the child under
				 * @param {number} level current nesting level
				 * @param {(err?: Error | null) => void} done completion callback
				 * @returns {void}
				 */
				const build = (parent, level, done) => {
					const child = parent.createChildCompiler(`child-${level}`, {
						filename: `child-${level}.js`
					});
					child.hooks.make.tapAsync(
						"NestedChildPlugin",
						(childCompilation, cb) => {
							const dep = EntryPlugin.createDependency(
								LEVEL_ENTRIES[level + 1],
								{ name: `child-${level}` }
							);
							childCompilation.addEntry(
								CONTEXT,
								dep,
								`child-${level}`,
								(err) => {
									if (err) return cb(err);
									if (level + 1 < depth) {
										return build(childCompilation, level + 1, cb);
									}
									cb();
								}
							);
						}
					);
					child.runAsChild((err) => done(err));
				};
				build(compilation, 0, callback);
			}
		);
	}
});

/**
 * The modules that still carry compilation-scoped helpers, by base name.
 * @param {Module[]} modules modules of one compilation
 * @returns {string[]} sorted base names of the modules not cleaned up
 */
const retainedModules = (modules) =>
	modules
		.filter((module) => {
			const normalModule = /** @type {NormalModule} */ (module);
			return (
				normalModule.parser !== undefined ||
				normalModule.generator !== undefined
			);
		})
		.map((module) => path.basename(module.identifier()))
		.sort();

/**
 * Flattens a compilation tree into one entry per compilation.
 * @param {Compilation} compilation root compilation
 * @param {number} level nesting level of `compilation`
 * @param {{ level: number, modules: Module[] }[]} out collected levels
 * @returns {{ level: number, modules: Module[] }[]} collected levels
 */
const collectLevels = (compilation, level, out) => {
	out.push({ level, modules: [...compilation.modules] });
	for (const child of compilation.children) {
		collectLevels(child, level + 1, out);
	}
	return out;
};

/**
 * Runs one compilation and hands the compiler and stats to the caller before
 * closing it.
 * @param {WebpackOptions} options webpack options
 * @returns {Promise<{ compiler: Compiler, stats: Stats, close: () => Promise<void> }>} the finished build
 */
const build = (options) =>
	new Promise((resolve, reject) => {
		const webpack = require("../../lib/webpack");

		const compiler = webpack({
			mode: "production",
			context: CONTEXT,
			optimization: { minimize: false },
			...options
		});
		compiler.outputFileSystem = /** @type {MemoryOutputFileSystem} */ (
			createFsFromVolume(new Volume())
		);
		compiler.run((err, stats) => {
			if (err) return reject(err);
			if (!stats) return reject(new Error("no stats"));
			if (stats.hasErrors()) {
				return reject(new Error(stats.toString({ errors: true })));
			}
			resolve({
				compiler,
				stats,
				close: () =>
					new Promise((res, rej) => {
						compiler.close((e) => (e ? rej(e) : res()));
					})
			});
		});
	});

/**
 * Runs one watch build and resolves once the compiler has gone idle.
 * @param {WebpackOptions} options webpack options
 * @returns {Promise<{ compiler: Compiler, stats: Stats, close: () => Promise<void> }>} the finished build
 */
const watchOnce = (options) =>
	new Promise((resolve, reject) => {
		const webpack = require("../../lib/webpack");

		const compiler = webpack({
			mode: "production",
			context: CONTEXT,
			optimization: { minimize: false },
			...options
		});
		compiler.outputFileSystem = /** @type {MemoryOutputFileSystem} */ (
			createFsFromVolume(new Volume())
		);
		let settled = false;
		const watching = /** @type {import("../../lib/watch/Watching")} */ (
			compiler.watch({ aggregateTimeout: 10 }, (err, stats) => {
				if (settled) return;
				settled = true;
				if (err) return reject(err);
				if (!stats) return reject(new Error("no stats"));
				if (stats.hasErrors()) {
					return reject(new Error(stats.toString({ errors: true })));
				}
				// afterDone fires after this handler on the same stack
				setImmediate(() => {
					resolve({
						compiler,
						stats,
						close: () =>
							new Promise((res, rej) => {
								watching.close((e) => (e ? rej(e) : res()));
							})
					});
				});
			})
		);
	});

describe("Compilation release", () => {
	it("cleans up modules of nested child compilations, not only direct children", async () => {
		const { compiler, stats, close } = await build({
			entry: "./a.js",
			output: { path: "/" },
			plugins: [nestedChildPlugin(3)]
		});
		const levels = collectLevels(stats.compilation, 0, []);
		expect(levels).toHaveLength(4);

		// what the next build does before it starts
		compiler._cleanupLastCompilation();

		const retained = levels.map(({ level, modules }) => ({
			level,
			retained: retainedModules(modules)
		}));
		expect(retained).toEqual([
			{ level: 0, retained: [] },
			{ level: 1, retained: [] },
			{ level: 2, retained: [] },
			{ level: 3, retained: [] }
		]);
		await close();
	});

	it("drops the last compilation's parsers once the compiler closes", async () => {
		const { stats, close } = await build({
			entry: "./a.js",
			output: { path: "/" }
		});
		const module = /** @type {NormalModule} */ (
			[...stats.compilation.modules][0]
		);
		expect(module.parser).toBeDefined();
		await close();
		// the cleanup runs in a microtask after the shutdown
		await Promise.resolve();
		// no next build cleans up after close(), and a module the unsafe cache
		// keeps would keep the whole compilation alive through its parser
		expect(module.parser).toBeUndefined();
		// the stats a run callback was handed must still render, sizes included
		expect(module.generator).toBeDefined();
		const json = stats.toJson({ all: false, modules: true });
		expect(json.modules && json.modules[0].size).toBeGreaterThan(0);
	});

	it("releases code generation results once a watch build goes idle", async () => {
		const { compiler, stats, close } = await watchOnce({
			entry: "./c.js",
			output: { path: "/" }
		});
		expect(stats.compilation.modules.size).toBeGreaterThan(0);
		expect(compiler._lastCompilation).toBe(stats.compilation);
		const { codeGenerationResults } = stats.compilation;
		expect(codeGenerationResults && codeGenerationResults.map.size).toBe(0);
		// the stats a watch handler was handed must still render
		const assets = stats.toJson({ all: false, assets: true }).assets;
		expect(assets && assets.length).toBeGreaterThan(0);
		await close();
	});

	it("builds nothing more once the make hook fails", async () => {
		const webpack = require("../../lib/webpack");

		const compiler = webpack({
			mode: "production",
			context: CONTEXT,
			entry: { main: { import: "./a.js", filename: "a.js" } },
			output: { path: "/" },
			plugins: [
				(compiler) => {
					// the same entry with another filename fails the make hook
					new compiler.webpack.EntryPlugin(CONTEXT, "./a.js", {
						name: "main",
						filename: "b.js"
					}).apply(compiler);
				}
			]
		});
		compiler.outputFileSystem = /** @type {MemoryOutputFileSystem} */ (
			createFsFromVolume(new Volume())
		);
		let failed = false;
		/** @type {string[]} */
		const builtAfterFailure = [];
		compiler.hooks.thisCompilation.tap("Test", (compilation) => {
			compilation.hooks.buildModule.tap("Test", (module) => {
				if (failed) builtAfterFailure.push(module.identifier());
			});
		});
		const error = await /** @type {Promise<Error | null>} */ (
			new Promise((resolve) => {
				compiler.run((err) => {
					failed = true;
					resolve(err);
				});
			})
		);
		expect(error && error.message).toMatch(/^Conflicting entry option/);
		// what was already resolving when the hook failed settles meanwhile
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				setTimeout(resolve, 200);
			})
		);
		expect(builtAfterFailure).toEqual([]);
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				compiler.close(() => resolve());
			})
		);
	});

	it("builds no module whose needBuild check ends after the make hook fails", async () => {
		const webpack = require("../../lib/webpack");

		const compiler = webpack({
			mode: "production",
			context: CONTEXT,
			entry: "./a.js",
			output: { path: "/" }
		});
		compiler.outputFileSystem = /** @type {MemoryOutputFileSystem} */ (
			createFsFromVolume(new Volume())
		);
		/** @type {((err: Error) => void) | undefined} */
		let failMake;
		compiler.hooks.make.tapAsync("Test", (compilation, callback) => {
			failMake = callback;
		});
		/** @type {string[]} */
		const built = [];
		compiler.hooks.thisCompilation.tap("Test", (compilation) => {
			compilation.hooks.buildModule.tap("Test", (module) => {
				built.push(module.identifier());
			});
			compilation.buildQueue.hooks.beforeStart.tap("Test", (module) => {
				const needBuild = module.needBuild.bind(module);
				module.needBuild = (context, callback) => {
					// the make hook fails while this check is still pending
					/** @type {(err: Error) => void} */ (failMake)(
						new Error("make failed")
					);
					setTimeout(() => needBuild(context, callback), 50);
				};
			});
		});
		const error = await /** @type {Promise<Error | null>} */ (
			new Promise((resolve) => {
				compiler.run((err) => resolve(err));
			})
		);
		expect(error && error.message).toBe("make failed");
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				setTimeout(resolve, 200);
			})
		);
		expect(built).toEqual([]);
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				compiler.close(() => resolve());
			})
		);
	});
});
