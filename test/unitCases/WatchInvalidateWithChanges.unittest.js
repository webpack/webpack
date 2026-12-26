"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../..");
const expectNoDeprecations = require("../helpers/expectNoDeprecations");

const testDirectory = path.resolve(__dirname, "..");

expectNoDeprecations();

describe("Watching.invalidateWithChangesAndRemovals()", () => {
	/**
	 * @param {string} name case directory under test/js/WatchInvalidateWithChanges
	 * @param {Record<string, string>} files files of the first build
	 * @param {(context: string) => [Set<string>, Set<string>]} change writes to disk and returns the changed and removed files
	 * @param {(stats: import("../../").Stats, main: string) => void} check asserts on the build invalidate() started and its main.js
	 * @param {(err?: Error | null) => void} done jest callback
	 */
	const runInvalidate = (name, files, change, check, done) => {
		const context = path.join(
			testDirectory,
			"js",
			"WatchInvalidateWithChanges",
			name
		);
		fs.rmSync(context, { recursive: true, force: true });
		fs.mkdirSync(context, { recursive: true });
		// old enough that the starting watcher does not report them as changed
		const past = new Date(Date.now() - 60000);
		for (const file of Object.keys(files)) {
			fs.mkdirSync(path.dirname(path.join(context, file)), { recursive: true });
			fs.writeFileSync(path.join(context, file), files[file]);
			fs.utimesSync(path.join(context, file), past, past);
		}
		const compiler = webpack({
			mode: "development",
			context,
			entry: "./index.js",
			output: { path: path.join(context, "dist") }
		});
		const outputFileSystem = createFsFromVolume(new Volume());
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (outputFileSystem);
		let scheduled = false;
		let invalidated = false;
		let checked = false;
		compiler.watch({ aggregateTimeout: 50 }, (err, stats) => {
			if (err) return done(err);
			if (!scheduled) {
				scheduled = true;
				// the watcher has started; the change and the call share one tick
				setTimeout(() => {
					invalidated = true;
					const [changed, removed] = change(context);
					/** @type {import("../../").Watching} */ (
						compiler.watching
					).invalidateWithChangesAndRemovals(changed, removed);
				}, 300);
				return;
			}
			if (!invalidated || checked) return;
			checked = true;
			try {
				check(
					/** @type {import("../../").Stats} */ (stats),
					outputFileSystem
						.readFileSync(path.join(context, "dist/main.js"))
						.toString()
				);
			} catch (error) {
				return compiler.close(() => done(/** @type {Error} */ (error)));
			}
			compiler.close(done);
		});
	};

	it("should read a file created right before the call", (done) => {
		runInvalidate(
			"invalidate-created-file",
			{ "index.js": 'module.exports = require("./gen.json");' },
			(context) => {
				const file = path.join(context, "gen.json");
				fs.writeFileSync(file, '{"created":"value-created"}');
				return [new Set([file]), new Set()];
			},
			(stats, main) => {
				expect(stats.compilation.errors).toHaveLength(0);
				expect(main).toContain("value-created");
			},
			done
		);
	}, 10000);

	it("should read a file changed right before the call", (done) => {
		runInvalidate(
			"invalidate-changed-file",
			{
				"index.js": 'module.exports = require("./a");',
				"a.js": 'module.exports = "value-before";'
			},
			(context) => {
				const file = path.join(context, "a.js");
				fs.writeFileSync(file, 'module.exports = "value-after";');
				return [new Set([file]), new Set()];
			},
			(stats, main) => {
				expect(main).toContain("value-after");
			},
			done
		);
	}, 10000);

	it("should list a file created in new directories of a context", (done) => {
		runInvalidate(
			"invalidate-context-new-directories",
			{
				"index.js":
					'module.exports = require.context("./items", true, /\\.js$/).keys();',
				"items/a.js": "module.exports = 1;"
			},
			(context) => {
				const file = path.join(context, "items/new/deep/added.js");
				fs.mkdirSync(path.dirname(file), { recursive: true });
				fs.writeFileSync(file, "module.exports = 2;");
				return [new Set([file]), new Set()];
			},
			(stats, main) => {
				expect(stats.compilation.errors).toHaveLength(0);
				expect(main).toContain("./new/deep/added.js");
			},
			done
		);
	}, 10000);

	it("should miss a file removed right before the call", (done) => {
		runInvalidate(
			"invalidate-removed-file",
			{
				"index.js": 'module.exports = require("./a");',
				"a.js": "module.exports = 1;"
			},
			(context) => {
				const file = path.join(context, "a.js");
				fs.unlinkSync(file);
				return [new Set(), new Set([file])];
			},
			(stats) => {
				expect(stats.compilation.errors).toHaveLength(1);
				expect(stats.compilation.errors[0].message).toContain(
					"Can't resolve './a'"
				);
			},
			done
		);
	}, 10000);

	/**
	 * @param {string} name case directory under test/js/WatchInvalidateWithChanges
	 * @param {Record<string, string>} files files of the first build
	 * @returns {{ compiler: import("../../").Compiler, context: string, readMain: () => string }} compiler with an in-memory output
	 */
	const createCompiler = (name, files) => {
		const context = path.join(
			testDirectory,
			"js",
			"WatchInvalidateWithChanges",
			name
		);
		fs.rmSync(context, { recursive: true, force: true });
		fs.mkdirSync(context, { recursive: true });
		const past = new Date(Date.now() - 60000);
		for (const file of Object.keys(files)) {
			fs.writeFileSync(path.join(context, file), files[file]);
			fs.utimesSync(path.join(context, file), past, past);
		}
		const compiler = webpack({
			mode: "development",
			context,
			entry: "./index.js",
			output: { path: path.join(context, "dist") }
		});
		const outputFileSystem = createFsFromVolume(new Volume());
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (outputFileSystem);
		const readMain = () =>
			outputFileSystem
				.readFileSync(path.join(context, "dist/main.js"))
				.toString();
		return { compiler, context, readMain };
	};

	/**
	 * @param {import("../../").Compiler} compiler compiler
	 * @returns {import("../../").Watching} its watching
	 */
	const watchingOf = (compiler) =>
		/** @type {import("../../").Watching} */ (compiler.watching);

	it("should not acknowledge a report made while the build waits on the cache with a build that missed it", (done) => {
		const { compiler, context, readMain } = createCompiler(
			"invalidate-during-startup",
			{
				"index.js": 'module.exports = [require("./a"), require("./b")];',
				"a.js": 'module.exports = "a-before";',
				"b.js": 'module.exports = "b-before";'
			}
		);
		let reportDuringStartup = false;
		compiler.cache.hooks.endIdle.tapAsync("Test", (callback) => {
			if (!reportDuringStartup) return callback();
			reportDuringStartup = false;
			const file = path.join(context, "b.js");
			fs.writeFileSync(file, 'module.exports = "b-after";');
			watchingOf(compiler).invalidateWithChangesAndRemovals(
				new Set([file]),
				undefined,
				(err) => {
					if (err) return compiler.close(() => done(err));
					try {
						expect(readMain()).toContain("b-after");
					} catch (error) {
						return compiler.close(() => done(/** @type {Error} */ (error)));
					}
					compiler.close(done);
				}
			);
			setTimeout(callback, 100);
		});
		let started = false;
		compiler.watch({ aggregateTimeout: 50 }, (err) => {
			if (err) return done(err);
			if (started) return;
			started = true;
			setTimeout(() => {
				reportDuringStartup = true;
				const file = path.join(context, "a.js");
				fs.writeFileSync(file, 'module.exports = "a-after";');
				watchingOf(compiler).invalidateWithChangesAndRemovals(new Set([file]));
			}, 300);
		});
	}, 10000);

	it("should not acknowledge a report made while suspended with the build that was running", (done) => {
		const { compiler, context, readMain } = createCompiler(
			"invalidate-while-suspended",
			{
				"index.js": 'module.exports = require("./a");',
				"a.js": 'module.exports = "a-before";'
			}
		);
		let reportWhileBuilding = false;
		let resumed = false;
		compiler.hooks.afterCompile.tapAsync("Test", (_compilation, callback) => {
			if (!reportWhileBuilding) return callback();
			reportWhileBuilding = false;
			const watching = watchingOf(compiler);
			watching.suspend();
			const file = path.join(context, "a.js");
			fs.writeFileSync(file, 'module.exports = "a-after";');
			watching.invalidateWithChangesAndRemovals(
				new Set([file]),
				undefined,
				(err) => {
					if (err) return compiler.close(() => done(err));
					try {
						expect(resumed).toBe(true);
						expect(readMain()).toContain("a-after");
					} catch (error) {
						return compiler.close(() => done(/** @type {Error} */ (error)));
					}
					compiler.close(done);
				}
			);
			callback();
			setTimeout(() => {
				resumed = true;
				watching.resume();
			}, 500);
		});
		let started = false;
		compiler.watch({ aggregateTimeout: 50 }, (err) => {
			if (err) return done(err);
			if (started) return;
			started = true;
			setTimeout(() => {
				reportWhileBuilding = true;
				watchingOf(compiler).invalidate();
			}, 300);
		});
	}, 10000);

	it("should keep a reported change over an older removal from the watcher", (done) => {
		const { compiler, context } = createCompiler("invalidate-over-removal", {
			"index.js": 'module.exports = require("./a");',
			"a.js": "module.exports = 1;"
		});
		const file = path.join(context, "a.js");
		compiler.watchFileSystem = {
			watch: () => ({
				close: () => {},
				pause: () => {},
				getFileTimeInfoEntries: () => new Map(),
				getContextTimeInfoEntries: () => new Map(),
				getInfo: () => ({
					changes: new Set(),
					removals: new Set([file]),
					fileTimeInfoEntries: new Map(),
					contextTimeInfoEntries: new Map()
				})
			})
		};
		let builds = 0;
		compiler.hooks.watchRun.tap("Test", () => {
			builds++;
			if (builds !== 2) return;
			try {
				expect(compiler.modifiedFiles && compiler.modifiedFiles.has(file)).toBe(
					true
				);
				expect(compiler.removedFiles && compiler.removedFiles.has(file)).toBe(
					false
				);
			} catch (error) {
				return compiler.close(() => done(/** @type {Error} */ (error)));
			}
			compiler.close(done);
		});
		compiler.watch({}, (err) => {
			if (err) return done(err);
			if (builds !== 1) return;
			// the watcher is created on the tick after this handler
			setTimeout(() => {
				watchingOf(compiler).invalidateWithChangesAndRemovals(new Set([file]));
			}, 100);
		});
	}, 10000);

	it("should pass a startup error to the callback of a pending report", (done) => {
		const { compiler, context } = createCompiler("invalidate-startup-error", {
			"index.js": 'module.exports = require("./a");',
			"a.js": 'module.exports = "a-before";'
		});
		const startupError = new Error("cache failed to start");
		let failNextStart = false;
		compiler.cache.hooks.endIdle.tapAsync("Test", (callback) => {
			if (!failNextStart) return callback();
			failNextStart = false;
			callback(startupError);
		});
		let started = false;
		compiler.watch({ aggregateTimeout: 50 }, () => {
			if (started) return;
			started = true;
			setTimeout(() => {
				failNextStart = true;
				const file = path.join(context, "a.js");
				fs.writeFileSync(file, 'module.exports = "a-after";');
				watchingOf(compiler).invalidateWithChangesAndRemovals(
					new Set([file]),
					undefined,
					(err) => {
						try {
							expect(err && err.message).toBe("cache failed to start");
						} catch (error) {
							return compiler.close(() => done(/** @type {Error} */ (error)));
						}
						compiler.close(done);
					}
				);
			}, 300);
		});
	}, 10000);

	it("should pass a startup error to every pending report even when another report restarts the build", (done) => {
		const { compiler, context } = createCompiler(
			"invalidate-startup-error-restart",
			{
				"index.js": 'module.exports = [require("./a"), require("./b")];',
				"a.js": 'module.exports = "a-before";',
				"b.js": 'module.exports = "b-before";'
			}
		);
		let failNextStart = false;
		/** @type {string[]} */
		const results = [];
		/**
		 * @param {string} name report name
		 * @returns {(err?: Error | null) => void} callback recording the result
		 */
		const record = (name) => (err) => {
			results.push(`${name}: ${err ? err.message : "ok"}`);
			if (results.length < 2) return;
			try {
				expect(results.sort()).toEqual([
					"a: cache failed to start",
					"b: cache failed to start"
				]);
			} catch (error) {
				return compiler.close(() => done(/** @type {Error} */ (error)));
			}
			compiler.close(done);
		};
		compiler.cache.hooks.endIdle.tapAsync("Test", (callback) => {
			if (!failNextStart) return callback();
			failNextStart = false;
			// a second report while the build waits on the cache makes it restart
			const file = path.join(context, "b.js");
			fs.writeFileSync(file, 'module.exports = "b-after";');
			watchingOf(compiler).invalidateWithChangesAndRemovals(
				new Set([file]),
				undefined,
				record("b")
			);
			callback(new Error("cache failed to start"));
		});
		let started = false;
		compiler.watch({ aggregateTimeout: 50 }, () => {
			if (started) return;
			started = true;
			setTimeout(() => {
				failNextStart = true;
				const file = path.join(context, "a.js");
				fs.writeFileSync(file, 'module.exports = "a-after";');
				watchingOf(compiler).invalidateWithChangesAndRemovals(
					new Set([file]),
					undefined,
					record("a")
				);
			}, 300);
		});
	}, 10000);

	it("should pass a records error to every pending report even when another report restarts the build", (done) => {
		const { compiler, context } = createCompiler(
			"invalidate-records-error-restart",
			{
				"index.js": 'module.exports = [require("./a"), require("./b")];',
				"a.js": 'module.exports = "a-before";',
				"b.js": 'module.exports = "b-before";'
			}
		);
		const recordsPath = path.join(context, "records.json");
		fs.writeFileSync(recordsPath, "not json");
		compiler.options.recordsInputPath = recordsPath;
		/** @type {string[]} */
		const results = [];
		/**
		 * @param {string} name report name
		 * @returns {(err?: Error | null) => void} callback recording the result
		 */
		const record = (name) => (err) => {
			// a valid file lets the retried build start
			fs.writeFileSync(recordsPath, "{}");
			results.push(`${name}: ${err ? "error" : "ok"}`);
			if (results.length < 2) return;
			try {
				expect(results.sort()).toEqual(["a: error", "b: error"]);
			} catch (error) {
				return compiler.close(() => done(/** @type {Error} */ (error)));
			}
			compiler.close(done);
		};
		compiler.watch({ aggregateTimeout: 50 }, () => {});
		const watching = watchingOf(compiler);
		// the first report starts the build, the second arrives while it reads records
		watching.invalidateWithChangesAndRemovals(
			new Set([path.join(context, "a.js")]),
			undefined,
			record("a")
		);
		watching.invalidateWithChangesAndRemovals(
			new Set([path.join(context, "b.js")]),
			undefined,
			record("b")
		);
	}, 10000);

	it("should pass an error to a pending report when the watching closes", (done) => {
		const { compiler, context } = createCompiler("invalidate-close", {
			"index.js": 'module.exports = require("./a");',
			"a.js": 'module.exports = "a-before";'
		});
		let started = false;
		compiler.watch({ aggregateTimeout: 50 }, () => {
			if (started) return;
			started = true;
			setTimeout(() => {
				const watching = watchingOf(compiler);
				watching.suspend();
				const file = path.join(context, "a.js");
				fs.writeFileSync(file, 'module.exports = "a-after";');
				/** @type {Error | null | undefined} */
				let reportError;
				watching.invalidateWithChangesAndRemovals(
					new Set([file]),
					undefined,
					(err) => {
						reportError = err;
					}
				);
				watching.close(() => {
					try {
						expect(reportError && reportError.message).toBe(
							"Watching was closed before the reported files were built"
						);
					} catch (error) {
						return done(/** @type {Error} */ (error));
					}
					done();
				});
			}, 300);
		});
	}, 10000);

	it("should pass an error to a report whose build the watching closes", (done) => {
		const { compiler, context } = createCompiler(
			"invalidate-close-during-build",
			{
				"index.js": 'module.exports = require("./a");',
				"a.js": 'module.exports = "a-before";'
			}
		);
		let reported = false;
		/** @type {Error | null | undefined} */
		let reportError;
		compiler.hooks.afterCompile.tap("Test", () => {
			if (!reported) return;
			reported = false;
			watchingOf(compiler).close(() => {
				try {
					expect(reportError && reportError.message).toBe(
						"Watching was closed before the reported files were built"
					);
				} catch (error) {
					return done(/** @type {Error} */ (error));
				}
				done();
			});
		});
		let started = false;
		compiler.watch({ aggregateTimeout: 50 }, () => {
			if (started) return;
			started = true;
			setTimeout(() => {
				const file = path.join(context, "a.js");
				fs.writeFileSync(file, 'module.exports = "a-after";');
				reported = true;
				watchingOf(compiler).invalidateWithChangesAndRemovals(
					new Set([file]),
					undefined,
					(err) => {
						reportError = err;
					}
				);
			}, 300);
		});
	}, 10000);

	it("should pass an error to a report made after the watching closed without building", (done) => {
		const { compiler, context } = createCompiler("invalidate-after-close", {
			"index.js": 'module.exports = require("./a");',
			"a.js": 'module.exports = "a-before";'
		});
		let started = false;
		compiler.watch({ aggregateTimeout: 50 }, () => {
			if (started) return;
			started = true;
			setTimeout(() => {
				const watching = watchingOf(compiler);
				watching.close(() => {
					let built = false;
					compiler.hooks.compile.tap("Test", () => {
						built = true;
					});
					watching.invalidateWithChangesAndRemovals(
						new Set([path.join(context, "a.js")]),
						undefined,
						(err) => {
							setTimeout(() => {
								try {
									expect(err && err.message).toBe("Watching is closed");
									expect(built).toBe(false);
								} catch (error) {
									return done(/** @type {Error} */ (error));
								}
								done();
							}, 200);
						}
					);
				});
			}, 300);
		});
	}, 10000);

	it("should not pass the close error to a plain invalidate callback used for an earlier report", (done) => {
		const { compiler, context } = createCompiler("invalidate-reused-callback", {
			"index.js": 'module.exports = require("./a");',
			"a.js": 'module.exports = "a-before";'
		});
		/** @type {(Error | null | undefined)[]} */
		const calls = [];
		/**
		 * @param {Error | null=} err error
		 */
		const callback = (err) => {
			calls.push(err);
			if (calls.length > 1) return;
			const watching = watchingOf(compiler);
			watching.suspend();
			watching.invalidate(callback);
			watching.close(() => {
				try {
					expect(calls).toEqual([null]);
				} catch (error) {
					return done(/** @type {Error} */ (error));
				}
				done();
			});
		};
		let started = false;
		compiler.watch({ aggregateTimeout: 50 }, () => {
			if (started) return;
			started = true;
			setTimeout(() => {
				const file = path.join(context, "a.js");
				fs.writeFileSync(file, 'module.exports = "a-after";');
				watchingOf(compiler).invalidateWithChangesAndRemovals(
					new Set([file]),
					undefined,
					callback
				);
			}, 300);
		});
	}, 10000);

	it("should pass a done hook error to a report made while the hook runs", (done) => {
		const { compiler, context } = createCompiler("invalidate-done-hook-error", {
			"index.js": 'module.exports = require("./a");',
			"a.js": 'module.exports = "a-before";'
		});
		let failed = false;
		compiler.hooks.done.tapAsync("Test", (stats, callback) => {
			if (failed) return callback();
			failed = true;
			const file = path.join(context, "a.js");
			fs.writeFileSync(file, 'module.exports = "a-after";');
			watchingOf(compiler).invalidateWithChangesAndRemovals(
				new Set([file]),
				undefined,
				(err) => {
					try {
						expect(err && err.message).toBe("done hook failed");
					} catch (error) {
						return compiler.close(() => done(/** @type {Error} */ (error)));
					}
					compiler.close(done);
				}
			);
			callback(new Error("done hook failed"));
		});
		compiler.watch({ aggregateTimeout: 50 }, () => {});
	}, 10000);

	it("should keep a report the error handler makes for its own build", (done) => {
		const { compiler, context, readMain } = createCompiler(
			"invalidate-report-from-error-handler",
			{
				"index.js": 'module.exports = require("./a");',
				"a.js": 'module.exports = "a-before";'
			}
		);
		let failed = false;
		compiler.hooks.done.tapAsync("Test", (stats, callback) => {
			if (failed) return callback();
			failed = true;
			callback(new Error("done hook failed"));
		});
		// a slow cache start keeps the handler's report waiting
		compiler.cache.hooks.endIdle.tapAsync("Test", (callback) => {
			setTimeout(callback, 100);
		});
		let reported = false;
		compiler.watch({ aggregateTimeout: 50 }, (err) => {
			if (!err || reported) return;
			reported = true;
			const file = path.join(context, "a.js");
			fs.writeFileSync(file, 'module.exports = "a-after";');
			watchingOf(compiler).invalidateWithChangesAndRemovals(
				new Set([file]),
				undefined,
				(err) => {
					try {
						expect(err).toBeFalsy();
						expect(readMain()).toContain("a-after");
					} catch (error) {
						return compiler.close(() => done(/** @type {Error} */ (error)));
					}
					compiler.close(done);
				}
			);
		});
	}, 10000);

	it("should keep a report the error handler makes after a watchRun error for its own build", (done) => {
		const { compiler, context, readMain } = createCompiler(
			"invalidate-report-after-watch-run-error",
			{
				"index.js": 'module.exports = require("./a");',
				"a.js": 'module.exports = "a-before";'
			}
		);
		let failed = false;
		compiler.hooks.watchRun.tapAsync("Test", (compiler, callback) => {
			if (failed) return callback();
			failed = true;
			callback(new Error("watchRun failed"));
		});
		let reported = false;
		compiler.watch({ aggregateTimeout: 50 }, (err) => {
			if (!err || reported) return;
			reported = true;
			const file = path.join(context, "a.js");
			fs.writeFileSync(file, 'module.exports = "a-after";');
			watchingOf(compiler).invalidateWithChangesAndRemovals(
				new Set([file]),
				undefined,
				(err) => {
					try {
						expect(err).toBeFalsy();
						expect(readMain()).toContain("a-after");
					} catch (error) {
						return compiler.close(() => done(/** @type {Error} */ (error)));
					}
					compiler.close(done);
				}
			);
		});
	}, 10000);
});
