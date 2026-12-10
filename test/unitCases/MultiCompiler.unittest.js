"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { threadId: threadIdOfTest } = require("worker_threads");

const testDirectory = path.resolve(__dirname, "..");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../..");
const MultiCompiler = require("../../lib/MultiCompiler");
const MultiStats = require("../../lib/stats/MultiStats");
const deprecationTracking = require("../helpers/deprecationTracking");
const expectNoDeprecations = require("../helpers/expectNoDeprecations");

/** @import { Compiler, MultiCompiler as PublicMultiCompiler, MultiCompilerOptions, MultiStats as PublicMultiStats, Stats } from "../../" */

// The fake file systems start no watcher: `Watching` then skips pausing,
// reading and closing one.
const NO_WATCHER =
	/** @type {import("../../lib/fs/fs").Watcher | undefined} */ (undefined);

// Not exported by name; it is the type `MultiCompiler.watching` carries.
/** @typedef {NonNullable<import("../../").MultiCompiler["watching"]>} MultiWatching */

/**
 * @param {import("../../").MultiCompilerOptions=} options options
 * @returns {import("../../").MultiCompiler} compiler
 */
const createMultiCompiler = (options) => {
	const compiler = /** @type {import("../../").MultiCompiler} */ (
		webpack(
			/** @type {import("../../").MultiConfiguration} */ (
				Object.assign(
					[
						{
							name: "a",
							context: path.join(testDirectory, "fixtures"),
							entry: "./a.js"
						},
						{
							name: "b",
							context: path.join(testDirectory, "fixtures"),
							entry: "./b.js"
						}
					],
					options
				)
			)
		)
	);
	compiler.outputFileSystem = /** @type {import("../../").OutputFileSystem} */ (
		createFsFromVolume(new Volume())
	);
	compiler.watchFileSystem =
		/** @type {import("../../lib/fs/fs").WatchFileSystem} */ ({
			watch: (_a, _b, _c, _d, _e, _f, _g) =>
				/** @type {import("../../lib/fs/fs").Watcher} */ (NO_WATCHER)
		});
	return compiler;
};

describe("MultiCompiler", () => {
	expectNoDeprecations();

	it("should trigger 'run' for each child compiler", (done) => {
		const compiler = createMultiCompiler();
		let called = 0;

		compiler.hooks.run.tap("MultiCompiler test", () => called++);
		compiler.run((err) => {
			if (err) {
				throw err;
			}
			expect(called).toBe(2);
			compiler.close(done);
		});
	});

	it("should trigger 'watchRun' for each child compiler", (done) => {
		const compiler = createMultiCompiler();
		let called = 0;

		compiler.hooks.watchRun.tap("MultiCompiler test", () => called++);
		compiler.watch(
			// a number is the legacy form of this
			{ aggregateTimeout: 1000 },
			(err) => {
				if (err) {
					throw err;
				}
				expect(called).toBe(2);
				compiler.close(done);
			}
		);
	});

	it("should not be running twice at a time (run)", (done) => {
		const compiler = createMultiCompiler();
		compiler.run((err, _stats) => {
			if (err) return done(err);
		});
		compiler.run((err, _stats) => {
			if (err) {
				compiler.close(done);
			}
		});
	});

	it("should not be running twice at a time (watch)", (done) => {
		const compiler = createMultiCompiler();
		compiler.watch({}, (err, _stats) => {
			if (err) return done(err);
		});
		compiler.watch({}, (err, _stats) => {
			if (err) {
				compiler.close(done);
			}
		});
	});

	it("should not be running twice at a time (run - watch)", (done) => {
		const compiler = createMultiCompiler();
		compiler.run((err, _stats) => {
			if (err) return done(err);
		});
		compiler.watch({}, (err, _stats) => {
			if (err) {
				compiler.close(done);
			}
		});
	});

	it("should not be running twice at a time (watch - run)", (done) => {
		const compiler = createMultiCompiler();
		compiler.watch({}, (err, _stats) => {
			if (err) return done(err);
		});
		compiler.run((err, _stats) => {
			if (err) {
				compiler.close(done);
			}
		});
	});

	it("should not be running twice at a time (instance cb)", (done) => {
		const compiler = /** @type {import("../../").Compiler} */ (
			webpack(
				{
					context: testDirectory,
					mode: "production",
					entry: "./c",
					output: {
						path: "/",
						filename: "bundle.js"
					}
				},
				() => {}
			)
		);
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(new Volume())
			);
		compiler.run((err, _stats) => {
			if (err) {
				compiler.close(done);
			}
		});
	});

	it("should run again correctly after first compilation", (done) => {
		const compiler = createMultiCompiler();
		compiler.run((err, _stats) => {
			if (err) return done(err);

			compiler.run((err, _stats) => {
				if (err) return done(err);
				compiler.close(done);
			});
		});
	});

	it("should release per-child compilation memory as each child finishes (#15521)", (done) => {
		const compiler = createMultiCompiler();
		compiler.run((err, stats) => {
			if (err) return done(err);
			for (const childStats of /** @type {import("../../").MultiStats} */ (
				stats
			).stats) {
				const compilation = childStats.compilation;
				// codeGenerationResults: only used during seal/emit, dropped.
				expect(
					/** @type {import("../../").CodeGenerationResults} */ (
						compilation.codeGenerationResults
					).map.size
				).toBe(0);
				// Stats must still be usable on the slimmed compilation.
				expect(typeof childStats.toJson().hash).toBe("string");
			}
			compiler.close(done);
		});
	});

	it("should release a finished child's codeGenerationResults before a dependent sibling runs (#15521)", (done) => {
		const compiler = /** @type {import("../../").MultiCompiler} */ (
			webpack(
				/** @type {import("../../").MultiConfiguration} */ (
					Object.assign(
						[
							{
								name: "a",
								context: path.join(testDirectory, "fixtures"),
								entry: "./a.js"
							},
							{
								name: "b",
								context: path.join(testDirectory, "fixtures"),
								entry: "./b.js",
								dependencies: ["a"]
							}
						],
						{ parallelism: 1 }
					)
				)
			)
		);
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(new Volume())
			);
		compiler.watchFileSystem =
			/** @type {import("../../lib/fs/fs").WatchFileSystem} */ ({
				watch: (_a, _b, _c, _d, _e, _f, _g) =>
					/** @type {import("../../lib/fs/fs").Watcher} */ (NO_WATCHER)
			});
		const [a, b] = compiler.compilers;
		/** @type {import("../../").Compilation | undefined} */
		let aCompilation;
		a.hooks.done.tap("test", (stats) => {
			aCompilation = stats.compilation;
		});
		// With dependencies + parallelism 1, b only starts after a is fully
		// done (including a's afterDone release tap). Capture a's map size at
		// that point: it must already be cleared while b is about to build.
		/** @type {number | undefined} */
		let aMapSizeWhenBStarts;
		b.hooks.run.tap("test", () => {
			aMapSizeWhenBStarts =
				/** @type {import("../../").CodeGenerationResults} */ (
					/** @type {import("../../").Compilation} */ (aCompilation)
						.codeGenerationResults
				).map.size;
		});
		compiler.run((err) => {
			if (err) return done(err);
			expect(aMapSizeWhenBStarts).toBe(0);
			compiler.close(done);
		});
	});

	it("should compute the common outputPath by path segments", (done) => {
		/**
		 * @param {string} pathA output path for a
		 * @param {string} pathB output path for b
		 * @returns {import("../../").MultiCompiler} compiler
		 */
		const createWithOutputPaths = (pathA, pathB) =>
			/** @type {import("../../").MultiCompiler} */ (
				webpack(
					/** @type {import("../../").MultiConfiguration} */ ([
						{
							name: "a",
							context: path.join(testDirectory, "fixtures"),
							entry: "./a.js",
							output: { path: pathA }
						},
						{
							name: "b",
							context: path.join(testDirectory, "fixtures"),
							entry: "./b.js",
							output: { path: pathB }
						}
					])
				)
			);
		const base = path.join(testDirectory, "js", "output-path");
		// A sibling directory sharing a name prefix is not a common ancestor.
		const prefixed = createWithOutputPaths(
			path.join(base, "dist"),
			path.join(base, "dist-modern")
		);
		expect(prefixed.outputPath).toBe(base);
		const nested = createWithOutputPaths(
			path.join(base, "dist", "a"),
			path.join(base, "dist", "b")
		);
		expect(nested.outputPath).toBe(path.join(base, "dist"));
		const same = createWithOutputPaths(
			path.join(base, "dist"),
			path.join(base, "dist")
		);
		expect(same.outputPath).toBe(path.join(base, "dist"));
		// Root ancestor: keeps the trailing-separator parent working.
		const root = createWithOutputPaths("/", "/foo");
		expect(root.outputPath).toBe("/");
		prefixed.close((err) => {
			if (err) return done(err);
			nested.close((err2) => {
				if (err2) return done(err2);
				same.close((err3) => {
					if (err3) return done(err3);
					root.close(done);
				});
			});
		});
	});

	it("should watch again correctly after first compilation", (done) => {
		const compiler = createMultiCompiler();
		compiler.run((err, _stats) => {
			if (err) return done(err);

			compiler.watch({}, (err, _stats) => {
				if (err) return done(err);
				compiler.close(done);
			});
		});
	});

	it("should run again correctly after first closed watch", (done) => {
		const compiler = createMultiCompiler();
		const watching = /** @type {MultiWatching} */ (
			compiler.watch({}, (err, _stats) => {
				if (err) return done(err);
			})
		);
		watching.close(() => {
			compiler.run((err, _stats) => {
				if (err) return done(err);
				compiler.close(done);
			});
		});
	});

	it("should watch again correctly after first closed watch", (done) => {
		const compiler = createMultiCompiler();
		const watching = /** @type {MultiWatching} */ (
			compiler.watch({}, (err, _stats) => {
				if (err) return done(err);
			})
		);
		watching.close(() => {
			compiler.watch({}, (err, _stats) => {
				if (err) return done(err);
				compiler.close(done);
			});
		});
	});

	it("should expose the active MultiWatching on `watching`", (done) => {
		const compiler = createMultiCompiler();
		expect(compiler.watching).toBeUndefined();
		const watching = /** @type {MultiWatching} */ (
			compiler.watch({}, (err, _stats) => {
				if (err) return done(err);
			})
		);
		expect(compiler.watching).toBe(watching);
		watching.close(() => {
			expect(compiler.watching).toBeUndefined();
			compiler.close(done);
		});
	});

	it("should close the active watching and clear `watching` when the compiler is closed directly", (done) => {
		const compiler = createMultiCompiler();
		let watchCloseCalled = 0;
		compiler.hooks.watchClose.tap("MultiCompiler test", () => {
			watchCloseCalled++;
		});
		compiler.watch({}, (err, _stats) => {
			if (err) return done(err);
		});
		expect(compiler.watching).toBeDefined();
		compiler.close(() => {
			expect(compiler.watching).toBeUndefined();
			expect(watchCloseCalled).toBe(1);
			done();
		});
	});

	it("should trigger the aggregated 'shutdown' hook once per child compiler on close", (done) => {
		const compiler = createMultiCompiler();
		let shutdownCalled = 0;
		compiler.hooks.shutdown.tapPromise("MultiCompiler test", async () => {
			shutdownCalled++;
		});
		compiler.watch({}, (err, _stats) => {
			if (err) return done(err);
		});
		compiler.close((err) => {
			if (err) return done(err);
			expect(shutdownCalled).toBe(2);
			done();
		});
	});

	it("should report which compilers changed on the aggregated 'done' hook", (done) => {
		const compiler = createMultiCompiler();
		/** @type {string[][]} */
		const changedNames = [];
		compiler.hooks.done.tap(
			"MultiCompiler test",
			(_stats, changedCompilers) => {
				changedNames.push(
					changedCompilers.map((c) => /** @type {string} */ (c.name))
				);
			}
		);
		let phase = 0;
		compiler.watch({}, (err) => {
			if (err) return done(err);
			if (phase === 0) {
				phase = 1;
				expect(changedNames).toEqual([["a", "b"]]);
				/** @type {NonNullable<import("../../").Compiler["watching"]>} */
				(compiler.compilers[1].watching).invalidate();
			} else if (phase === 1) {
				phase = 2;
				expect(changedNames).toEqual([["a", "b"], ["b"]]);
				compiler.close(done);
			}
		});
	});

	it("should wait for async taps of the aggregated 'done' hook before calling back", (done) => {
		const compiler = createMultiCompiler();
		let resolved = false;
		compiler.hooks.done.tapPromise(
			"MultiCompiler test",
			() =>
				new Promise((resolve) => {
					setTimeout(() => {
						resolved = true;
						resolve();
					}, 10);
				})
		);
		compiler.run((err) => {
			if (err) return done(err);
			expect(resolved).toBe(true);
			compiler.close(done);
		});
	});

	it("should pass an error of the aggregated 'done' hook to the run callback", (done) => {
		const compiler = createMultiCompiler();
		const error = new Error("done failed");
		compiler.hooks.done.tapPromise("MultiCompiler test", () =>
			Promise.reject(error)
		);
		compiler.run((err) => {
			expect(err).toBe(error);
			compiler.close(done);
		});
	});

	it("should pass an error of the aggregated 'done' hook to the watch callback", (done) => {
		const compiler = createMultiCompiler();
		const error = new Error("done failed");
		compiler.hooks.done.tapPromise("MultiCompiler test", () =>
			Promise.reject(error)
		);
		compiler.watch({}, (err) => {
			expect(err).toBe(error);
			compiler.close(done);
		});
	});

	it("should not stay running after dependency validation fails", (done) => {
		const compiler = /** @type {import("../../").MultiCompiler} */ (
			webpack(
				/** @type {import("../../").MultiConfiguration} */ ([
					{
						name: "a",
						context: path.join(testDirectory, "fixtures"),
						entry: "./a.js",
						dependencies: ["missing"]
					},
					{
						name: "b",
						context: path.join(testDirectory, "fixtures"),
						entry: "./b.js"
					}
				])
			)
		);
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(new Volume())
			);
		compiler.run((err) => {
			expect(/** @type {Error} */ (err).message).toMatch(
				/Compiler dependency `missing` not found/
			);
			// A retry must report the real error again, not a ConcurrentCompilationError
			compiler.run((err2) => {
				expect(/** @type {Error} */ (err2).message).toMatch(
					/Compiler dependency `missing` not found/
				);
				compiler.watch({}, (err3) => {
					expect(/** @type {Error} */ (err3).message).toMatch(
						/Compiler dependency `missing` not found/
					);
					compiler.close(done);
				});
			});
		});
	});

	it("should allow watching again after a fatal error in a child compiler", (done) => {
		const compiler = createMultiCompiler();
		compiler.compilers[1].hooks.watchRun.tapAsync(
			"MultiCompiler test",
			(_compiler, callback) => {
				callback(new Error("fatal child error"));
			}
		);
		compiler.watch({}, (err) => {
			expect(/** @type {Error} */ (err).message).toBe("fatal child error");
			expect(compiler.running).toBe(false);
			// A retry must report the real error again, not a ConcurrentCompilationError
			compiler.watch({}, (err2) => {
				expect(/** @type {Error} */ (err2).message).toBe("fatal child error");
				compiler.close(done);
			});
		});
	});

	it("should close every child watching when the watch setup fails synchronously", (done) => {
		const compiler = createMultiCompiler();
		// A child already watching makes its setup fail synchronously
		compiler.compilers[0].watch({}, () => {});
		compiler.watch({}, (err) => {
			expect(/** @type {Error} */ (err).message).toMatch(
				/You ran Webpack twice/
			);
			// No child watching may leak, including ones created after the error
			for (const child of compiler.compilers) {
				expect(child.watching).toBeUndefined();
			}
			expect(compiler.running).toBe(false);
			compiler.close(done);
		});
	});

	it("should keep the returned watching usable when a child is already watching", (done) => {
		const compiler = createMultiCompiler();
		compiler.compilers[0].watch({}, () => {});
		const watching = /** @type {MultiWatching} */ (
			compiler.watch({}, () => {})
		);
		expect(watching.watchings).toHaveLength(1);
		watching.suspend();
		watching.resume();
		watching.close((err) => {
			expect(err).toBeFalsy();
			compiler.close(done);
		});
	});

	it("should expose `watching` when dependency validation fails", (done) => {
		const compiler = /** @type {import("../../").MultiCompiler} */ (
			webpack(
				/** @type {import("../../").MultiConfiguration} */ ([
					{
						name: "a",
						context: path.join(testDirectory, "fixtures"),
						entry: "./a.js",
						dependencies: ["missing"]
					},
					{
						name: "b",
						context: path.join(testDirectory, "fixtures"),
						entry: "./b.js"
					}
				])
			)
		);
		/** @type {Error | null | undefined} */
		let error;
		const watching = /** @type {MultiWatching} */ (
			compiler.watch({}, (err) => {
				error = err;
			})
		);
		expect(error).toBeInstanceOf(Error);
		expect(compiler.watching).toBe(watching);
		watching.close(() => {
			expect(compiler.watching).toBeUndefined();
			compiler.close(done);
		});
	});

	it("should respect parallelism and dependencies for running", (done) => {
		const compiler = createMultiCompiler(
			/** @type {import("../../").MultiCompilerOptions} */ ({
				parallelism: 1,
				2: {
					name: "c",
					context: path.join(testDirectory, "fixtures"),
					entry: "./a.js",
					dependencies: ["d", "e"]
				},
				3: {
					name: "d",
					context: path.join(testDirectory, "fixtures"),
					entry: "./a.js"
				},
				4: {
					name: "e",
					context: path.join(testDirectory, "fixtures"),
					entry: "./a.js"
				}
			})
		);
		/** @type {string[]} */
		const events = [];
		for (const c of compiler.compilers) {
			c.hooks.run.tap("test", () => {
				events.push(`${c.name} run`);
			});
			c.hooks.done.tap("test", () => {
				events.push(`${c.name} done`);
			});
		}
		compiler.run((_err, _stats) => {
			expect(events.join(" ")).toBe(
				"a run a done b run b done d run d done e run e done c run c done"
			);
			compiler.close(done);
		});
	});

	it("should report a child as blocked only while it waits for its parent", (done) => {
		const compiler = /** @type {import("../../").MultiCompiler} */ (
			webpack(
				/** @type {import("../../").MultiConfiguration} */ ([
					{
						name: "a",
						mode: "development",
						context: path.join(testDirectory, "fixtures"),
						entry: "./a.js"
					},
					{
						name: "b",
						mode: "development",
						context: path.join(testDirectory, "fixtures"),
						entry: "./b.js",
						dependencies: ["a"]
					}
				])
			)
		);
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(new Volume())
			);
		compiler.watchFileSystem =
			/** @type {import("../../lib/fs/fs").WatchFileSystem} */ ({
				watch: (_a, _b, _c, _d, _e, _f, _g) =>
					/** @type {import("../../lib/fs/fs").Watcher} */ (NO_WATCHER)
			});
		/** @type {boolean | undefined} */
		let blockedWhileParentBuilds;
		compiler.compilers[0].hooks.done.tap("test", () => {
			// `a` is done but has not handed `b` over yet, so `b` is still waiting.
			if (blockedWhileParentBuilds === undefined) {
				blockedWhileParentBuilds = /** @type {MultiWatching} */ (
					compiler.watching
				).watchings[1].blocked;
			}
		});
		const watching = /** @type {MultiWatching} */ (
			compiler.watch({}, (err) => {
				if (err) return done(err);
				expect(blockedWhileParentBuilds).toBe(true);
				// Both have built, so neither waits on anything any more.
				for (const child of watching.watchings) {
					expect(child.blocked).toBe(false);
				}
				compiler.close(done);
			})
		);
	});

	it("should respect parallelism when using invalidate", (done) => {
		const compiler = /** @type {import("../../").MultiCompiler} */ (
			webpack(
				/** @type {import("../../").MultiConfiguration} */ (
					Object.assign(
						/** @type {import("../../").Configuration[]} */ ([
							{
								name: "a",
								mode: "development",
								entry: { a: "./a.js" },
								context: path.join(testDirectory, "fixtures")
							},
							{
								name: "b",
								mode: "development",
								entry: { b: "./b.js" },
								context: path.join(testDirectory, "fixtures")
							}
						]),
						{ parallelism: 1 }
					)
				)
			)
		);

		/** @type {string[]} */
		const events = [];
		for (const c of compiler.compilers) {
			c.hooks.invalid.tap("test", () => {
				events.push(`${c.name} invalid`);
			});
			c.hooks.watchRun.tap("test", () => {
				events.push(`${c.name} run`);
			});
			c.hooks.done.tap("test", () => {
				events.push(`${c.name} done`);
			});
		}

		compiler.watchFileSystem = {
			watch: () => /** @type {import("../../lib/fs/fs").Watcher} */ (NO_WATCHER)
		};
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(new Volume())
			);

		let state = 0;
		const watching = /** @type {MultiWatching} */ (
			compiler.watch({}, (error) => {
				if (error) {
					done(error);
					return;
				}
				if (state !== 0) return;
				state++;

				expect(events).toMatchInlineSnapshot(`
		Array [
		  "a run",
		  "a done",
		  "b run",
		  "b done",
		]
	`);
				events.length = 0;

				watching.invalidate((err) => {
					try {
						if (err) return done(err);

						expect(events).toMatchInlineSnapshot(`
			Array [
			  "a invalid",
			  "b invalid",
			  "a run",
			  "a done",
			  "b run",
			  "b done",
			]
		`);
						events.length = 0;
						expect(state).toBe(1);
						setTimeout(() => {
							compiler.close(done);
						}, 1000);
					} catch (err) {
						console.error(err);
						done(err);
					}
				});
			})
		);
	}, 2000);

	it("should respect dependencies when using invalidate", (done) => {
		const compiler = /** @type {import("../../").MultiCompiler} */ (
			webpack([
				{
					name: "a",
					mode: "development",
					entry: { a: "./a.js" },
					context: path.join(testDirectory, "fixtures"),
					dependencies: ["b"]
				},
				{
					name: "b",
					mode: "development",
					entry: { b: "./b.js" },
					context: path.join(testDirectory, "fixtures")
				}
			])
		);

		/** @type {string[]} */
		const events = [];
		for (const c of compiler.compilers) {
			c.hooks.invalid.tap("test", () => {
				events.push(`${c.name} invalid`);
			});
			c.hooks.watchRun.tap("test", () => {
				events.push(`${c.name} run`);
			});
			c.hooks.done.tap("test", () => {
				events.push(`${c.name} done`);
			});
		}

		compiler.watchFileSystem = {
			watch: () => /** @type {import("../../lib/fs/fs").Watcher} */ (NO_WATCHER)
		};
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(new Volume())
			);

		let state = 0;
		const watching = /** @type {MultiWatching} */ (
			compiler.watch({}, (error) => {
				if (error) {
					done(error);
					return;
				}
				if (state !== 0) return;
				state++;

				expect(events).toMatchInlineSnapshot(`
		Array [
		  "b run",
		  "b done",
		  "a run",
		  "a done",
		]
	`);
				events.length = 0;

				watching.invalidate((err) => {
					try {
						if (err) return done(err);

						expect(events).toMatchInlineSnapshot(`
			Array [
			  "a invalid",
			  "b invalid",
			  "b run",
			  "b done",
			  "a run",
			  "a done",
			]
		`);
						events.length = 0;
						expect(state).toBe(1);
						setTimeout(() => {
							compiler.close(done);
						}, 1000);
					} catch (err) {
						console.error(err);
						done(err);
					}
				});
			})
		);
	}, 2000);

	it("shouldn't hang when invalidating watchers", (done) => {
		const entriesA = /** @type {Record<string, string>} */ ({ a: "./a.js" });
		const entriesB = /** @type {Record<string, string>} */ ({ b: "./b.js" });
		const compiler = /** @type {import("../../").MultiCompiler} */ (
			webpack([
				{
					name: "a",
					mode: "development",
					entry: () => entriesA,
					context: path.join(testDirectory, "fixtures")
				},
				{
					name: "b",
					mode: "development",
					entry: () => entriesB,
					context: path.join(testDirectory, "fixtures")
				}
			])
		);

		compiler.watchFileSystem = {
			watch: () => /** @type {import("../../lib/fs/fs").Watcher} */ (NO_WATCHER)
		};
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(new Volume())
			);

		const watching = /** @type {MultiWatching} */ (
			compiler.watch({}, (error) => {
				if (error) {
					done(error);
					return;
				}

				entriesA.b = "./b.js";
				entriesB.a = "./a.js";

				watching.invalidate((err) => {
					if (err) return done(err);
					compiler.close(done);
				});
			})
		);
	}, 2000);

	it("shouldn't hang when invalidating during build", (done) => {
		const compiler = /** @type {import("../../").MultiCompiler} */ (
			webpack(
				/** @type {import("../../").MultiConfiguration} */ (
					Object.assign([
						{
							name: "a",
							mode: "development",
							context: path.join(testDirectory, "fixtures"),
							entry: "./a.js"
						},
						{
							name: "b",
							mode: "development",
							context: path.join(testDirectory, "fixtures"),
							entry: "./b.js",
							dependencies: ["a"]
						}
					])
				)
			)
		);
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(new Volume())
			);
		/** @type {Parameters<import("../../lib/fs/fs").WatchMethod>[5][]} */
		const watchCallbacks = [];
		/** @type {Parameters<import("../../lib/fs/fs").WatchMethod>[6][]} */
		const watchCallbacksUndelayed = [];
		let firstRun = true;
		compiler.watchFileSystem =
			/** @type {import("../../lib/fs/fs").WatchFileSystem} */ ({
				watch(
					files,
					directories,
					missing,
					startTime,
					options,
					callback,
					callbackUndelayed
				) {
					watchCallbacks.push(callback);
					watchCallbacksUndelayed.push(callbackUndelayed);
					if (
						firstRun &&
						/** @type {Set<string>} */ (files).has(
							path.join(testDirectory, "fixtures", "a.js")
						)
					) {
						process.nextTick(() => {
							callback(null, new Map(), new Map(), new Set(), new Set());
						});
						firstRun = false;
					}
					return /** @type {import("../../lib/fs/fs").Watcher} */ (NO_WATCHER);
				}
			});
		compiler.watch({}, (err, _stats) => {
			if (err) return done(err);
			compiler.close(done);
		});
	});
});

describe("MultiCompiler deprecated 'done' hook call", () => {
	/**
	 * @returns {MultiStats} stats of no compilers
	 */
	const createStats = () => new MultiStats([]);

	it("should run the taps synchronously and report a deprecation", () => {
		const tracker = deprecationTracking.start();
		const compiler = new MultiCompiler([], {});
		const stats = createStats();
		/** @type {string[]} */
		const calls = [];
		compiler.hooks.done.tap("first", () => {
			calls.push("first");
		});
		compiler.hooks.done.call(stats, []);
		// A tap added after a call makes tapable reset `call` from `_call`.
		compiler.hooks.done.tap("second", () => {
			calls.push("second");
		});
		compiler.hooks.done.call(stats, []);
		expect(calls).toEqual(["first", "first", "second"]);
		expect(tracker()).toEqual([
			expect.objectContaining({ code: "DEP_WEBPACK_MULTI_COMPILER_DONE_CALL" })
		]);
	});

	it("should throw an error of a sync tap", () => {
		const tracker = deprecationTracking.start();
		const compiler = new MultiCompiler([], {});
		const error = new Error("done failed");
		compiler.hooks.done.tap("test", () => {
			throw error;
		});
		expect(() => compiler.hooks.done.call(createStats(), [])).toThrow(error);
		tracker();
	});

	it("should throw without running the taps when one is async", () => {
		const tracker = deprecationTracking.start();
		const compiler = new MultiCompiler([], {});
		let called = false;
		compiler.hooks.done.tap("sync", () => {
			called = true;
		});
		compiler.hooks.done.tapPromise("async", () => Promise.resolve());
		expect(() => compiler.hooks.done.call(createStats(), [])).toThrow(
			/has async taps/
		);
		expect(called).toBe(false);
		tracker();
	});
});

describe("MultiCompiler runWithDependencies", () => {
	/**
	 * @param {import("../../").MultiCompiler} compiler compiler
	 * @returns {import("../../").Compiler[]} child compilers
	 */
	const childrenOf = (compiler) => compiler.compilers;

	it("should run a compiler after the ones it depends on and report no result", (done) => {
		const compiler = /** @type {import("../../").MultiCompiler} */ (
			webpack([
				{
					name: "a",
					context: path.join(testDirectory, "fixtures"),
					entry: "./a.js"
				},
				{
					name: "b",
					dependencies: ["a"],
					context: path.join(testDirectory, "fixtures"),
					entry: "./b.js"
				}
			])
		);
		/** @type {string[]} */
		const order = [];
		compiler.runWithDependencies(
			childrenOf(compiler),
			(child, callback) => {
				order.push(/** @type {string} */ (child.name));
				setImmediate(() => callback(null));
			},
			(err, results) => {
				try {
					expect(err).toBeNull();
					expect(results).toBeUndefined();
					expect(order).toEqual(["a", "b"]);
					done();
				} catch (assertionError) {
					done(assertionError);
				}
			}
		);
	});

	it("should report the error of a failing compiler", (done) => {
		const compiler = /** @type {import("../../").MultiCompiler} */ (
			webpack([
				{
					name: "a",
					context: path.join(testDirectory, "fixtures"),
					entry: "./a.js"
				},
				{
					name: "b",
					dependencies: ["a"],
					context: path.join(testDirectory, "fixtures"),
					entry: "./b.js"
				}
			])
		);
		const failure = new Error("a failed");
		/** @type {string[]} */
		const order = [];
		compiler.runWithDependencies(
			childrenOf(compiler),
			(child, callback) => {
				order.push(/** @type {string} */ (child.name));
				callback(failure);
			},
			(err) => {
				try {
					expect(err).toBe(failure);
					expect(order).toEqual(["a"]);
					done();
				} catch (assertionError) {
					done(assertionError);
				}
			}
		);
	});
});

describe("MultiCompiler threads", () => {
	const configFile = path.resolve(
		__dirname,
		"../fixtures/multi-compiler-threads/webpack.config.js"
	);
	const outputRoot = path.resolve(__dirname, "../js/multi-compiler-threads");

	/** @typedef {import("../../").Configuration} Configuration */
	/** @typedef {import("../../").StatsError} StatsError */
	/** @typedef {import("../../lib/worker/protocol").EncodedError} EncodedError */
	/** @typedef {{ out: string, missing?: boolean, diamond?: boolean, cycle?: boolean, exitOnStats?: boolean, memoryOutput?: boolean, failClose?: boolean, stopOnStats?: boolean, recordClose?: boolean, largeWarning?: boolean }} Env */

	/** @type {(env: Env) => import("../../").Configuration[]} */
	const createConfigs = require(configFile);

	/**
	 * @param {string} out output directory of the test
	 * @param {MultiCompilerOptions} options multi-compiler options
	 * @param {Omit<Env, "out">=} flags how the configurations differ
	 * @returns {PublicMultiCompiler} the compiler
	 */
	const createCompiler = (out, options, flags) => {
		return createCompilerFrom(configFile, out, options, flags);
	};

	/**
	 * @param {string} file configuration file the threads load
	 * @param {string} out output directory of the test
	 * @param {MultiCompilerOptions} options multi-compiler options
	 * @param {Omit<Env, "out">=} flags how the configurations differ
	 * @returns {PublicMultiCompiler} the compiler
	 */
	const createCompilerFrom = (file, out, options, flags) => {
		// The configuration file is evaluated again in each thread, with `args`
		const env = { out, ...flags };
		fs.rmSync(path.join(outputRoot, out), { recursive: true, force: true });
		return webpack(
			Object.assign(createConfigs(env), {
				threads: { config: file, args: [env] },
				...options
			})
		);
	};

	/**
	 * @param {PublicMultiCompiler} compiler the compiler
	 * @returns {Promise<PublicMultiStats>} its stats
	 */
	const run = (compiler) =>
		new Promise((resolve, reject) => {
			compiler.run((err, stats) => {
				if (err) return reject(err);
				resolve(/** @type {PublicMultiStats} */ (stats));
			});
		});

	/**
	 * @param {PublicMultiCompiler} compiler the compiler
	 * @returns {Promise<void>} once closed
	 */
	const close = (compiler) =>
		new Promise((resolve, reject) => {
			compiler.close((err) => (err ? reject(err) : resolve()));
		});

	/**
	 * @param {string} out output directory of the test
	 * @param {string} name name of the compiler
	 * @returns {"thread" | "main"} whether it ran in a thread of its own or the test's thread
	 */
	const readThread = (out, name) =>
		whereRan(
			fs.readFileSync(path.join(outputRoot, out, name, "thread.txt"), "utf8")
		);

	/**
	 * Jest may run a test in a worker thread itself, so compare thread ids.
	 * @param {string} threadId the id the compiler emitted
	 * @returns {"thread" | "main"} whether it ran in a thread of its own or the test's thread
	 */
	const whereRan = (threadId) =>
		threadId === String(threadIdOfTest) ? "main" : "thread";

	/**
	 * @param {Stats} stats stats of one compiler
	 * @returns {[number, number]} its start and end
	 */
	const times = (stats) => [
		/** @type {number} */ (stats.startTime),
		/** @type {number} */ (stats.endTime)
	];

	it("should build each compiler in a thread and report its stats", async () => {
		const compiler = createCompiler("run", {});
		const stats = await run(compiler);
		await close(compiler);
		expect(stats.hasErrors()).toBe(false);
		for (const name of ["a", "b", "c"]) {
			expect(readThread("run", name)).toBe("thread");
		}
		const json = stats.toJson({ all: false, assets: true, hash: true });
		expect(json.children && json.children.map((child) => child.name)).toEqual([
			"a",
			"b",
			"c"
		]);
		expect(typeof json.hash).toBe("string");
		expect(stats.toString({ all: false, assets: true })).toMatch(
			/a:\n {2}asset main\.js/
		);
	}, 60000);

	it.each([
		["an ES module", "webpack.config.mjs", "esm"],
		["a transpiled ES module", "transpiled.config.js", "transpiled"]
	])(
		"should load %s configuration file in each thread",
		async (_kind, file, out) => {
			const compiler = createCompilerFrom(
				path.resolve(path.dirname(configFile), file),
				out,
				{}
			);
			const stats = await run(compiler);
			await close(compiler);
			expect(stats.hasErrors()).toBe(false);
			for (const name of ["a", "b", "c"]) {
				expect(readThread(out, name)).toBe("thread");
			}
		},
		60000
	);

	it("should start a compiler after the compilers it depends on", async () => {
		const compiler = createCompiler("dependencies", {});
		const stats = await run(compiler);
		await close(compiler);
		const [a, b, c] = stats.stats.map(times);
		expect(b[0]).toBeGreaterThanOrEqual(a[1]);
		expect(c[0]).toBeGreaterThanOrEqual(a[1]);
	}, 60000);

	it("should start a compiler after all the compilers it depends on", async () => {
		const compiler = createCompiler("diamond", {}, { diamond: true });
		const stats = await run(compiler);
		await close(compiler);
		expect(stats.hasErrors()).toBe(false);
		const [, b, c, d] = stats.stats.map(times);
		expect(d[0]).toBeGreaterThanOrEqual(Math.max(b[1], c[1]));
		expect(readThread("diamond", "d")).toBe("thread");
	}, 60000);

	it("should fail on circular dependencies without starting threads", async () => {
		const compiler = createCompiler("cycle", {}, { cycle: true });
		await expect(run(compiler)).rejects.toThrow(/Circular dependency found/);
		await close(compiler);
		expect(fs.existsSync(path.join(outputRoot, "cycle"))).toBe(false);
	}, 60000);

	it("should run one compiler at a time with parallelism 1", async () => {
		const compiler = createCompiler("parallelism", { parallelism: 1 });
		const stats = await run(compiler);
		await close(compiler);
		const [a, b, c] = stats.stats.map(times);
		expect(b[0]).toBeGreaterThanOrEqual(a[1]);
		expect(c[0]).toBeGreaterThanOrEqual(b[1]);
	}, 60000);

	it("should report compilation errors from a thread", async () => {
		const compiler = createCompiler("errors", {}, { missing: true });
		const stats = await run(compiler);
		await close(compiler);
		expect(stats.hasErrors()).toBe(true);
		const { errors } = stats.toJson({ all: false, errors: true });
		expect(errors).toHaveLength(1);
		expect(/** @type {NonNullable<typeof errors>} */ (errors)[0]).toEqual(
			expect.objectContaining({
				compilerPath: "c",
				message: expect.stringContaining("Can't resolve './missing.js'")
			})
		);
	}, 60000);

	it("should reuse the threads when run again", async () => {
		const compiler = createCompiler("again", {});
		const first = await run(compiler);
		const second = await run(compiler);
		await close(compiler);
		expect(second.hasErrors()).toBe(false);
		expect(second.stats.map((stats) => stats.hash)).toEqual(
			first.stats.map((stats) => stats.hash)
		);
	}, 60000);

	it("should build in the main thread when a compiler has another file system", async () => {
		const compiler = createCompiler("main", {});
		const volume = new Volume();
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(volume)
			);
		/** @type {string[]} */
		const warnings = [];
		// The first compiler logs the warning; MultiHook's tap leaves arguments untyped
		compiler.compilers[0].hooks.infrastructureLog.tap(
			"test",
			(origin, type, args) => {
				if (type === "warn") warnings.push(`${origin}: ${args}`);
				return true;
			}
		);
		const stats = await run(compiler);
		await close(compiler);
		expect(stats.hasErrors()).toBe(false);
		expect(
			whereRan(
				/** @type {string} */ (
					volume.readFileSync(
						path.join(outputRoot, "main/a/thread.txt"),
						"utf8"
					)
				)
			)
		).toBe("main");
		expect(warnings).toEqual([
			"webpack.MultiCompiler: Compilers run in the main thread: a compiler has a custom file system."
		]);
	}, 60000);

	/**
	 * @param {PublicMultiCompiler} compiler the compiler
	 * @returns {string[]} the warnings it will log
	 */
	const collectWarnings = (compiler) => {
		/** @type {string[]} */
		const warnings = [];
		compiler.compilers[0].hooks.infrastructureLog.tap(
			"test",
			(origin, type, args) => {
				if (type === "warn") warnings.push(`${origin}: ${args}`);
				return true;
			}
		);
		return warnings;
	};

	it("should build in the main thread when a plugin gives a compiler another file system", async () => {
		const compiler = createCompiler("memory", {}, { memoryOutput: true });
		const warnings = collectWarnings(compiler);
		const stats = await run(compiler);
		await close(compiler);
		expect(stats.hasErrors()).toBe(false);
		expect(fs.existsSync(path.join(outputRoot, "memory/a"))).toBe(false);
		expect(warnings).toEqual([
			"webpack.MultiCompiler: Compilers run in the main thread: a compiler has a custom file system."
		]);
	}, 60000);

	it("should build in the main thread when a compiler is tapped after it was created", async () => {
		const compiler = createCompiler("tapped", {});
		const warnings = collectWarnings(compiler);
		/** @type {string[]} */
		const ran = [];
		// MultiHook's tap leaves arguments untyped
		compiler.hooks.run.tap("test", (/** @type {Compiler} */ child) => {
			ran.push(/** @type {string} */ (child.name));
		});
		const stats = await run(compiler);
		await close(compiler);
		expect(stats.hasErrors()).toBe(false);
		expect(ran.sort()).toEqual(["a", "b", "c"]);
		expect(readThread("tapped", "a")).toBe("main");
		expect(warnings).toEqual([
			"webpack.MultiCompiler: Compilers run in the main thread: a compiler was tapped after it was created."
		]);
	}, 60000);

	it("should say that the compilation of a compiler built in a thread stays there", async () => {
		const compiler = createCompiler("compilation", {});
		const stats = await run(compiler);
		await close(compiler);
		const { compilation } = stats.stats[0];
		expect(compilation.name).toBe("a");
		expect(() => compilation.getAssets()).toThrow(
			/stats\.compilation\.getAssets isn't available: compiler a was built in a thread/
		);
	}, 60000);

	it("should refuse stats of an earlier run", async () => {
		const compiler = createCompiler("earlier", {});
		const first = await run(compiler);
		const second = await run(compiler);
		await close(compiler);
		expect(second.stats[0].toJson({ all: false, hash: true }).hash).toBe(
			second.stats[0].hash
		);
		expect(() => first.stats[0].toJson()).toThrow(
			/Stats of compiler a are from an earlier run/
		);
	}, 60000);

	it("should refuse stats options it can't send to a thread", async () => {
		const compiler = createCompiler("functions", {});
		const stats = await run(compiler);
		await close(compiler);
		expect(() =>
			stats.toJson({ assets: true, excludeAssets: () => false })
		).toThrow(
			/Stats options of compiler a, built in a thread, must be cloneable/
		);
	}, 60000);

	it("should throw when a thread exits while it reads stats", async () => {
		const compiler = createCompiler("exit", {}, { exitOnStats: true });
		const stats = await run(compiler);
		expect(() => stats.stats[0].toJson()).toThrow(
			/The thread of compiler a exited before answering/
		);
		await close(compiler);
	}, 60000);

	it("should throw when a thread stops without its exit handlers while it reads stats", async () => {
		const compiler = createCompiler("stop", {}, { stopOnStats: true });
		const stats = await run(compiler);
		expect(() => stats.stats[0].toJson()).toThrow(
			/The thread of compiler a exited before answering/
		);
		await close(compiler);
	}, 60000);

	it("should wait for the threads when closed twice at once", async () => {
		const compiler = createCompiler("close", {});
		await run(compiler);
		/** @type {string[]} */
		const closed = [];
		for (const compilerChild of compiler.compilers) {
			compilerChild.hooks.shutdown.tap("test", () => {
				closed.push(/** @type {string} */ (compilerChild.name));
			});
		}
		await Promise.all([close(compiler), close(compiler)]);
		expect(closed.sort()).toEqual(["a", "b", "c"]);
	}, 60000);

	it("should close the threads a run creates once it ends", async () => {
		const compiler = createCompiler("close-running", {}, { recordClose: true });
		const running = run(compiler);
		// The first compiler is building; the others start after it
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				setImmediate(resolve);
			})
		);
		const closedAt = await close(compiler).then(() => Date.now());
		const stats = await running;
		expect(stats.hasErrors()).toBe(false);
		for (const [index, name] of ["a", "b", "c"].entries()) {
			expect(
				/** @type {number} */ (stats.stats[index].endTime)
			).toBeLessThanOrEqual(closedAt);
			const closedIn = fs
				.readdirSync(path.join(outputRoot, "close-running", name))
				.filter((file) => file.startsWith("closed-"))
				.map((file) => whereRan(file.slice(7, -4)));
			expect(closedIn).toContain("thread");
		}
	}, 60000);

	it("should close from a done hook while the threads run", async () => {
		const compiler = createCompiler("close-in-done", {});
		compiler.hooks.done.tapAsync("test", (stats, changed, callback) => {
			compiler.close((err) => callback(err));
		});
		const stats = await run(compiler);
		expect(stats.hasErrors()).toBe(false);
	}, 60000);

	it("should retry closing a thread that failed to close", async () => {
		const compiler = createCompiler("close-retry", {}, { failClose: true });
		await run(compiler);
		await expect(close(compiler)).rejects.toThrow(/close failed/);
		await close(compiler);
		const closedIn = fs
			.readdirSync(path.join(outputRoot, "close-retry", "a"))
			.filter((file) => file.startsWith("closed-"))
			.map((file) => whereRan(file.slice(7, -4)));
		expect(closedIn).toContain("thread");
	}, 60000);

	it("should keep the default progress when no compiler runs in a thread", () => {
		const out = "progress";
		const [config] = createConfigs({ out });
		/** @type {PublicMultiCompiler} */
		const compiler = webpack(
			Object.assign(
				[{ ...config, infrastructureLogging: { progress: true } }],
				{ threads: { config: configFile, args: [{ out }] } }
			)
		);
		expect(
			compiler.compilers[0].hooks.compilation.taps.some(
				(tap) => tap.name === "ProgressPlugin"
			)
		).toBe(true);
	});

	it("should find the configuration file in the require cache", async () => {
		const file = path.resolve(
			__dirname,
			"../fixtures/multi-compiler-threads/transpiled.config.js"
		);
		fs.rmSync(path.join(outputRoot, "transpiled"), {
			recursive: true,
			force: true
		});
		/** @type {PublicMultiCompiler} */
		const compiler = webpack(
			/** @type {Configuration[]} */ (
				Object.assign(require(file).default, { threads: true })
			)
		);
		const stats = await run(compiler);
		await close(compiler);
		expect(stats.hasErrors()).toBe(false);
		expect(readThread("transpiled", "a")).toBe("thread");
	}, 60000);

	it("should accept the configuration file as a file URL", async () => {
		const out = "file-url";
		fs.rmSync(path.join(outputRoot, out), { recursive: true, force: true });
		/** @type {PublicMultiCompiler} */
		const compiler = webpack(
			Object.assign(createConfigs({ out }), {
				threads: { config: pathToFileURL(configFile).href, args: [{ out }] }
			})
		);
		const stats = await run(compiler);
		await close(compiler);
		expect(stats.stats[0].hasWarnings()).toBe(false);
		expect(readThread(out, "a")).toBe("thread");
	}, 60000);

	it("should fail a run when a thread's configuration differs", async () => {
		const out = "renamed";
		fs.rmSync(path.join(outputRoot, out), { recursive: true, force: true });
		/** @type {PublicMultiCompiler} */
		const compiler = webpack(
			Object.assign(createConfigs({ out }), {
				threads: { config: configFile, args: [{ out, renamed: true }] }
			})
		);
		await expect(run(compiler)).rejects.toThrow(
			/exported configuration 1 named "renamed" in a thread, not "b"/
		);
		await close(compiler);
	}, 60000);

	it("should report a failing done hook of a compiler built in a thread", async () => {
		const compiler = createCompiler("done-error", {});
		compiler.hooks.done.tapAsync("test", (stats, changed, callback) => {
			callback(new Error("done failed"));
		});
		await expect(run(compiler)).rejects.toThrow(/done failed/);
		await close(compiler);
	}, 60000);

	it("should refuse a run and stats once the thread has exited", async () => {
		const compiler = createCompiler("exited", {}, { exitOnStats: true });
		const stats = await run(compiler);
		expect(() => stats.stats[0].toJson()).toThrow(/exited before answering/);
		// The `exit` event reaches this thread once it stops waiting
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				setTimeout(resolve, 100);
			})
		);
		expect(() => stats.stats[0].toJson()).toThrow(/exited with code 1/);
		await expect(run(compiler)).rejects.toThrow(/exited with code 1/);
		await close(compiler);
	}, 60000);

	it("should resend a stats answer larger than its buffer", async () => {
		const compiler = createCompiler("large", {}, { largeWarning: true });
		const stats = await run(compiler);
		const json = stats.stats[0].toJson({ all: false, warnings: true });
		await close(compiler);
		expect(JSON.stringify(json).length).toBeGreaterThan(64 * 1024);
		expect(/** @type {StatsError[]} */ (json.warnings)).toHaveLength(1);
	}, 60000);

	describe("thread side, run in this thread", () => {
		const protocol = require("../../lib/worker/protocol");

		// Mirrors the message and reply types of lib/MultiCompiler.js
		const MESSAGE_RUN = 0;
		const MESSAGE_CALL = 1;
		const MESSAGE_RESEND = 2;
		const MESSAGE_CLOSE = 3;
		const MESSAGE_WATCH = 4;
		const REPLY_DONE = 0;
		const REPLY_CLOSED = 1;

		// Bun's Jest gives `import()` of a CommonJS file a vm module in this thread
		const itImport = process.versions.bun ? it.skip : it;

		/** @typedef {import("worker_threads").MessagePort} MessagePort */
		/** @typedef {import("../../lib/MultiCompiler").FromThreadReply} FromThreadReply */
		/** @typedef {import("../../lib/MultiCompiler").StatsSummary} StatsSummary */
		/** @typedef {import("../../lib/MultiCompiler").CallMessage} CallMessage */
		/** @typedef {import("../../lib/MultiCompiler").ResendMessage} ResendMessage */
		/** @typedef {import("../../lib/MultiCompiler").CallAnswer} CallAnswer */

		/**
		 * @param {string} file the configuration file
		 * @param {{ out: string, renamed?: boolean, failClose?: boolean }} env its environment
		 * @param {{ count?: number }=} data what differs from the thread's data
		 * @returns {{ port: MessagePort, next: () => Promise<FromThreadReply> }} the port to the thread
		 */
		const startThread = (file, env, data = {}) => {
			const { MessageChannel } = require("worker_threads");

			fs.rmSync(path.join(outputRoot, env.out), {
				recursive: true,
				force: true
			});
			const { port1, port2 } = new MessageChannel();
			MultiCompiler._runThread(port1, {
				config: file,
				args: [env],
				index: 0,
				count: data.count === undefined ? 3 : data.count,
				name: "a",
				alive: new SharedArrayBuffer(4)
			});
			return {
				port: port2,
				next: () =>
					/** @type {Promise<FromThreadReply>} */ (
						new Promise((resolve) => {
							port2.once("message", resolve);
						})
					)
			};
		};

		/**
		 * @param {MessagePort} port the port to the thread
		 * @param {CallMessage | ResendMessage} message a call or resend message
		 * @returns {Promise<Int32Array>} the header, once answered
		 */
		const answer = async (port, message) => {
			const header = /** @type {Int32Array} */ (
				new Int32Array(message[1], 0, 2)
			);
			Atomics.store(header, protocol.SYNC_STATE, protocol.SYNC_PENDING);
			port.postMessage(message);
			while (
				Atomics.load(header, protocol.SYNC_STATE) === protocol.SYNC_PENDING
			) {
				await /** @type {Promise<void>} */ (
					new Promise((resolve) => {
						setImmediate(resolve);
					})
				);
			}
			return header;
		};

		/**
		 * @param {SharedArrayBuffer} buffer the buffer answered in
		 * @param {Int32Array} header its header
		 * @returns {CallAnswer} the answer
		 */
		const read = (buffer, header) =>
			/** @type {CallAnswer} */ (
				require("v8").deserialize(
					Buffer.from(
						new Uint8Array(
							buffer,
							protocol.SYNC_HEADER_BYTES,
							header[protocol.SYNC_LENGTH]
						)
					)
				)
			);

		itImport(
			"should run, answer stats calls and close",
			async () => {
				const { port, next } = startThread(configFile, { out: "in-thread" });
				port.postMessage([MESSAGE_RUN]);
				const done = await next();
				expect(done[0]).toBe(REPLY_DONE);
				const summary = /** @type {StatsSummary} */ (done[1]);
				expect(summary.run).toBe(1);

				// Too small for the answer: the thread asks for a larger buffer
				const small = new SharedArrayBuffer(protocol.SYNC_HEADER_BYTES + 8);
				let header = await answer(port, [
					MESSAGE_CALL,
					small,
					1,
					"toJson",
					{ all: false, hash: true },
					null
				]);
				expect(header[protocol.SYNC_STATE]).toBe(protocol.SYNC_TOO_LARGE);
				const large = new SharedArrayBuffer(
					protocol.SYNC_HEADER_BYTES + header[protocol.SYNC_LENGTH]
				);
				header = await answer(port, [MESSAGE_RESEND, large]);
				expect(read(large, header)).toEqual([
					true,
					{ name: "a", hash: summary.hash }
				]);

				const buffer = new SharedArrayBuffer(64 * 1024);
				header = await answer(port, [
					MESSAGE_CALL,
					buffer,
					1,
					"toString",
					"none",
					null
				]);
				expect(read(buffer, header)).toEqual([true, ""]);
				header = await answer(port, [
					MESSAGE_CALL,
					buffer,
					1,
					"createStatsOptions",
					"errors-only",
					null
				]);
				expect(read(buffer, header)[1]).toMatchObject({
					errors: true,
					warnings: false
				});
				header = await answer(port, [
					MESSAGE_CALL,
					buffer,
					0,
					"toJson",
					{},
					null
				]);
				const earlier = read(buffer, header);
				expect(earlier[0]).toBe(false);
				expect(
					protocol.decodeError(/** @type {EncodedError} */ (earlier.slice(1)))
						.message
				).toMatch(/from an earlier run/);

				const { MessageChannel } = require("worker_threads");
				const watch = new MessageChannel();
				port.postMessage([MESSAGE_WATCH, watch.port1], [watch.port1]);
				port.postMessage([MESSAGE_CLOSE]);
				expect(await next()).toEqual([REPLY_CLOSED]);
				watch.port2.close();
				port.close();
			},
			60000
		);

		it("should answer a stats call before the first run with an error", async () => {
			const { port } = startThread(configFile, { out: "in-thread-early" });
			const buffer = new SharedArrayBuffer(64 * 1024);
			const header = await answer(port, [
				MESSAGE_CALL,
				buffer,
				1,
				"toJson",
				{},
				null
			]);
			const result = read(buffer, header);
			expect(result[0]).toBe(false);
			expect(
				protocol.decodeError(/** @type {EncodedError} */ (result.slice(1)))
					.message
			).toMatch(/has not run/);
			port.close();
		});

		itImport(
			"should load an ES module configuration",
			async () => {
				const { port, next } = startThread(
					path.resolve(
						__dirname,
						"../fixtures/multi-compiler-threads/webpack.config.mjs"
					),
					{ out: "in-thread-esm" }
				);
				port.postMessage([MESSAGE_RUN]);
				const done = await next();
				expect(done[0]).toBe(REPLY_DONE);
				expect(done[1]).not.toBeNull();
				port.postMessage([MESSAGE_CLOSE]);
				expect(await next()).toEqual([REPLY_CLOSED]);
				port.close();
			},
			60000
		);

		itImport(
			"should reply with the error when the compiler can't be created",
			async () => {
				const { port, next } = startThread(
					configFile,
					{ out: "in-thread-count" },
					{ count: 2 }
				);
				port.postMessage([MESSAGE_RUN]);
				const done = await next();
				expect(done[1]).toBeNull();
				expect(
					protocol.decodeError(/** @type {EncodedError} */ (done.slice(2)))
						.message
				).toMatch(/must export the same 2 configurations in every thread/);
				port.postMessage([MESSAGE_CLOSE]);
				expect(await next()).toEqual([REPLY_CLOSED]);
				port.close();
			}
		);

		itImport("should reply with the error a close failed with", async () => {
			const { port, next } = startThread(configFile, {
				out: "in-thread-close",
				failClose: true
			});
			port.postMessage([MESSAGE_CLOSE]);
			const closed = await next();
			expect(closed[0]).toBe(REPLY_CLOSED);
			expect(
				protocol.decodeError(/** @type {EncodedError} */ (closed.slice(1)))
					.message
			).toBe("close failed");
			port.close();
		});
	});
});
