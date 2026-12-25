"use strict";

require("../helpers/warmup-webpack");

const path = require("path");
const testDirectory = path.resolve(__dirname, "..");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../..");
const MultiCompiler = require("../../lib/MultiCompiler");
const MultiStats = require("../../lib/stats/MultiStats");
const deprecationTracking = require("../helpers/deprecationTracking");
const expectNoDeprecations = require("../helpers/expectNoDeprecations");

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
							context: path.join(testDirectory, "helpers/compiler"),
							entry: "./a.js"
						},
						{
							name: "b",
							context: path.join(testDirectory, "helpers/compiler"),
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

	it("should run again after a tap throws synchronously during run", (done) => {
		const compiler = createMultiCompiler();
		let throws = true;
		compiler.compilers[0].hooks.compilation.tap("ThrowOnce", () => {
			if (throws) throw new Error("thrown from a compilation tap");
		});
		expect(() =>
			compiler.run(() => {
				done(new Error("the run that threw must not call back"));
			})
		).toThrow("thrown from a compilation tap");
		throws = false;
		compiler.run((err, stats) => {
			if (err) return done(err);
			expect(
				/** @type {import("../../").MultiStats} */ (stats).toJson({
					all: false,
					errors: true
				}).errors
			).toEqual([]);
			compiler.close(done);
		});
	});

	it("should keep a newer run running when the callback of a failed run throws", (done) => {
		const compiler = createMultiCompiler();
		let fails = true;
		compiler.compilers[0].hooks.beforeRun.tapAsync(
			"FailOnce",
			(_compiler, callback) => {
				if (fails) {
					fails = false;
					return callback(new Error("failed before the run"));
				}
				callback();
			}
		);
		expect(() =>
			compiler.run(() => {
				compiler.run((err) => {
					if (err) return done(err);
					compiler.close(done);
				});
				throw new Error("thrown from the callback");
			})
		).toThrow("thrown from the callback");
		expect(compiler.running).toBe(true);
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
								context: path.join(testDirectory, "helpers/compiler"),
								entry: "./a.js"
							},
							{
								name: "b",
								context: path.join(testDirectory, "helpers/compiler"),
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
							context: path.join(testDirectory, "helpers/compiler"),
							entry: "./a.js",
							output: { path: pathA }
						},
						{
							name: "b",
							context: path.join(testDirectory, "helpers/compiler"),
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
						context: path.join(testDirectory, "helpers/compiler"),
						entry: "./a.js",
						dependencies: ["missing"]
					},
					{
						name: "b",
						context: path.join(testDirectory, "helpers/compiler"),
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
						context: path.join(testDirectory, "helpers/compiler"),
						entry: "./a.js",
						dependencies: ["missing"]
					},
					{
						name: "b",
						context: path.join(testDirectory, "helpers/compiler"),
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
					context: path.join(testDirectory, "helpers/compiler"),
					entry: "./a.js",
					dependencies: ["d", "e"]
				},
				3: {
					name: "d",
					context: path.join(testDirectory, "helpers/compiler"),
					entry: "./a.js"
				},
				4: {
					name: "e",
					context: path.join(testDirectory, "helpers/compiler"),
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
						context: path.join(testDirectory, "helpers/compiler"),
						entry: "./a.js"
					},
					{
						name: "b",
						mode: "development",
						context: path.join(testDirectory, "helpers/compiler"),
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
								context: path.join(testDirectory, "helpers/compiler")
							},
							{
								name: "b",
								mode: "development",
								entry: { b: "./b.js" },
								context: path.join(testDirectory, "helpers/compiler")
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
					context: path.join(testDirectory, "helpers/compiler"),
					dependencies: ["b"]
				},
				{
					name: "b",
					mode: "development",
					entry: { b: "./b.js" },
					context: path.join(testDirectory, "helpers/compiler")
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
					context: path.join(testDirectory, "helpers/compiler")
				},
				{
					name: "b",
					mode: "development",
					entry: () => entriesB,
					context: path.join(testDirectory, "helpers/compiler")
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
							context: path.join(testDirectory, "helpers/compiler"),
							entry: "./a.js"
						},
						{
							name: "b",
							mode: "development",
							context: path.join(testDirectory, "helpers/compiler"),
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
							path.join(testDirectory, "helpers/compiler", "a.js")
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

	describe("suspended watching", () => {
		/** @typedef {import("../../").Watching} Watching */

		/**
		 * Lets the graph handle every notice given so far.
		 * @returns {Promise<void>} resolves on a later turn
		 */
		const settle = () => new Promise((resolve) => setTimeout(resolve, 20));

		/**
		 * Waits for an event, up to two seconds: a lost build must fail the test.
		 * @param {string[]} events events logged so far
		 * @param {string} event the event to wait for
		 * @returns {Promise<void>} resolves when it was logged or time is up
		 */
		const waitFor = async (events, event) => {
			for (let i = 0; i < 100 && !events.includes(event); i++) await settle();
		};

		/**
		 * Watches configurations "a" and "b" until both are built once.
		 * @param {{ dependencies?: string[], parallelism?: number }=} options what "b" depends on, and the parallelism
		 * @returns {Promise<{ compiler: import("../../").MultiCompiler, watchings: Watching[], events: string[], built: () => Promise<void> }>} the watched compiler; `built` resolves when every configuration is up to date
		 */
		const watchTwo = async ({ dependencies = [], parallelism } = {}) => {
			const compiler = createMultiCompiler({ parallelism });
			compiler.setDependencies(compiler.compilers[1], dependencies);
			/** @type {string[]} */
			const events = [];
			for (const c of compiler.compilers) {
				c.hooks.watchRun.tap("test", () => {
					events.push(`${c.name} run`);
				});
				c.hooks.done.tap("test", () => {
					events.push(`${c.name} done`);
				});
			}
			/** @type {{ resolve: () => void, reject: (err: Error) => void }[]} */
			let waiting = [];
			const built = () =>
				/** @type {Promise<void>} */ (
					new Promise((resolve, reject) => {
						waiting.push({ resolve, reject });
					})
				);
			const first = built();
			compiler.watch({}, (err) => {
				const list = waiting;
				waiting = [];
				for (const { resolve, reject } of list) {
					if (err) reject(err);
					else resolve();
				}
			});
			await first;
			await settle();
			events.length = 0;
			const watchings = compiler.compilers.map(
				(c) => /** @type {Watching} */ (c.watching)
			);
			return { compiler, watchings, events, built };
		};

		/**
		 * @param {import("../../").MultiCompiler} compiler the watched compiler
		 * @returns {Promise<void>} resolves when it is closed
		 */
		const close = (compiler) =>
			new Promise((resolve, reject) => {
				compiler.close((err) => (err ? reject(err) : resolve()));
			});

		it("should build once on resume after several invalidations", async () => {
			const { compiler, watchings, events, built } = await watchTwo();
			const watching = /** @type {MultiWatching} */ (compiler.watching);

			watching.suspend();
			for (let i = 0; i < 3; i++) {
				watching.invalidate();
				await settle();
			}
			expect(events).toEqual([]);
			expect(watchings.map((w) => w.running)).toEqual([false, false]);

			let done = built();
			watching.resume();
			await done;
			expect([...events].sort()).toEqual([
				"a done",
				"a run",
				"b done",
				"b run"
			]);

			events.length = 0;
			await settle();
			done = built();
			watchings[0].invalidate();
			await done;
			expect(events).toEqual(["a run", "a done"]);
			await close(compiler);
		});

		it("should build a dependent configuration resumed after its parent changed", async () => {
			const { compiler, watchings, events, built } = await watchTwo({
				dependencies: ["a"]
			});
			const [parent, child] = watchings;

			child.suspend();
			child.invalidate();
			await settle();
			parent.invalidate();
			await waitFor(events, "a done");
			await settle();
			expect(events).toEqual(["a run", "a done"]);

			const done = built();
			child.resume();
			await done;
			expect(events).toEqual(["a run", "a done", "b run", "b done"]);
			await close(compiler);
		});

		it("should not let a suspended configuration use up the parallelism", async () => {
			const { compiler, watchings, events, built } = await watchTwo({
				parallelism: 1
			});
			const [suspended, other] = watchings;

			suspended.suspend();
			suspended.invalidate();
			await settle();
			other.invalidate();
			await waitFor(events, "b done");
			expect(events).toEqual(["b run", "b done"]);

			const done = built();
			suspended.resume();
			await done;
			expect(events).toEqual(["b run", "b done", "a run", "a done"]);
			await close(compiler);
		});

		it("should refuse to run while a child watched on its own is suspended", async () => {
			const compiler = createMultiCompiler();
			const [child] = compiler.compilers;
			await /** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					child.watch({}, (err) => (err ? reject(err) : resolve()));
				})
			);
			await settle();
			/** @type {Watching} */
			(child.watching).suspend();

			/** @type {Error | null} */
			const error = await new Promise((resolve) => {
				compiler.run((err) => resolve(err));
			});
			expect(error).toMatchObject({ name: "ConcurrentCompilationError" });
			expect(compiler.running).toBe(false);
			await close(compiler);
		});

		it("should not build on resume when nothing changed", async () => {
			const { compiler, events } = await watchTwo();
			const watching = /** @type {MultiWatching} */ (compiler.watching);

			watching.suspend();
			await settle();
			watching.resume();
			await settle();
			expect(events).toEqual([]);
			await close(compiler);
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
					context: path.join(testDirectory, "helpers/compiler"),
					entry: "./a.js"
				},
				{
					name: "b",
					dependencies: ["a"],
					context: path.join(testDirectory, "helpers/compiler"),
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
					context: path.join(testDirectory, "helpers/compiler"),
					entry: "./a.js"
				},
				{
					name: "b",
					dependencies: ["a"],
					context: path.join(testDirectory, "helpers/compiler"),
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
