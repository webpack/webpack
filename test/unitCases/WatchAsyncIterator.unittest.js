"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../..");
const expectNoDeprecations = require("../helpers/expectNoDeprecations");

expectNoDeprecations();

/** @typedef {import("../../").Compiler} Compiler */
/** @typedef {import("../../").Configuration} Configuration */

describe("Watching async iterator", () => {
	if (process.env.NO_WATCH_TESTS) {
		// eslint-disable-next-line jest/no-disabled-tests
		it.skip("long running tests excluded", () => {});

		return;
	}

	const fixturePath = path.join(
		__dirname,
		"..",
		"js",
		`temp-watch-async-iterator-${Date.now()}`
	);
	const entry = path.join(fixturePath, "index.js");

	beforeEach(() => {
		fs.mkdirSync(fixturePath, { recursive: true });
		fs.writeFileSync(entry, "module.exports = 1;", "utf8");
	});

	afterEach(() => {
		fs.rmSync(fixturePath, { recursive: true, force: true });
	});

	/**
	 * @param {Configuration["plugins"]=} plugins plugins
	 * @returns {Compiler} compiler writing to memory
	 */
	const createCompiler = (plugins) => {
		const compiler = webpack({
			mode: "development",
			context: fixturePath,
			entry: "./index.js",
			plugins
		});
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(new Volume())
			);
		return compiler;
	};

	/**
	 * @param {import("../../").Watching} watching watching to close
	 * @returns {Promise<void>} resolves once it is closed
	 */
	const closeWatching = (watching) =>
		new Promise((resolve, reject) => {
			watching.close((err) => (err ? reject(err) : resolve()));
		});

	it("should yield stats for every build and close on break", async () => {
		const compiler = createCompiler();
		const watching = compiler.watch({ aggregateTimeout: 50 });
		/** @type {string[]} */
		const sources = [];
		for await (const stats of watching) {
			expect(stats.hasErrors()).toBe(false);
			sources.push(fs.readFileSync(entry, "utf8"));
			if (sources.length === 2) break;
			fs.writeFileSync(entry, "module.exports = 2;", "utf8");
		}
		expect(sources).toEqual(["module.exports = 1;", "module.exports = 2;"]);
		expect(watching.closed).toBe(true);
		expect(compiler.watching).toBeUndefined();
	});

	it("should keep a result that ends before next() is called", async () => {
		const compiler = createCompiler();
		/** @type {Promise<void>} */
		const built = new Promise((resolve) => {
			compiler.hooks.afterDone.tap("test", () => resolve());
		});
		const watching = compiler.watch({ aggregateTimeout: 50 });
		await built;
		const iterator = watching[Symbol.asyncIterator]();
		const result = await iterator.next();
		expect(result.done).toBe(false);
		await /** @type {NonNullable<typeof iterator.return>} */ (
			iterator.return
		)();
		expect(watching.closed).toBe(true);
	});

	it("should end the loop when the watching is closed", async () => {
		const compiler = createCompiler();
		const watching = compiler.watch({ aggregateTimeout: 50 });
		let builds = 0;
		for await (const _stats of watching) {
			builds++;
			watching.close(() => {});
		}
		expect(builds).toBe(1);
		const iterator = watching[Symbol.asyncIterator]();
		expect(await iterator.next()).toEqual({ done: true, value: undefined });
	});

	it("should throw a build error and close the watching", async () => {
		const error = new Error("watchRun failed");
		const compiler = createCompiler([
			(c) => {
				c.hooks.watchRun.tapAsync("test", (_compiler, callback) =>
					callback(error)
				);
			}
		]);
		const watching = compiler.watch({ aggregateTimeout: 50 });
		await expect(
			(async () => {
				for await (const _stats of watching) {
					// never reached
				}
			})()
		).rejects.toBe(error);
		expect(watching.closed).toBe(true);
	});

	it("should throw a build error that ends before next() is called", async () => {
		const error = new Error("watchRun failed");
		const compiler = createCompiler([
			(c) => {
				c.hooks.watchRun.tapAsync("test", (_compiler, callback) =>
					callback(error)
				);
			}
		]);
		/** @type {Promise<void>} */
		const failed = new Promise((resolve) => {
			compiler.hooks.failed.tap("test", () => resolve());
		});
		const watching = compiler.watch({ aggregateTimeout: 50 });
		await failed;
		await expect(watching[Symbol.asyncIterator]().next()).rejects.toBe(error);
		expect(watching.closed).toBe(true);
	});

	it("should keep an unread build error when a later build succeeds", async () => {
		const error = new Error("watchRun failed");
		let runs = 0;
		const compiler = createCompiler([
			(c) => {
				c.hooks.watchRun.tapAsync("test", (_compiler, callback) =>
					callback(runs++ === 0 ? error : null)
				);
			}
		]);
		/** @type {Promise<void>} */
		const failed = new Promise((resolve) => {
			compiler.hooks.failed.tap("test", () => resolve());
		});
		const watching = compiler.watch({ aggregateTimeout: 50 });
		await failed;
		/** @type {Promise<void>} */
		const built = new Promise((resolve) => {
			compiler.hooks.afterDone.tap("test", () => resolve());
		});
		watching.invalidate();
		await built;
		await expect(watching[Symbol.asyncIterator]().next()).rejects.toBe(error);
		expect(watching.closed).toBe(true);
	});

	it("should drop a buffered result once the watching is closed", async () => {
		const compiler = createCompiler();
		/** @type {Promise<void>} */
		const built = new Promise((resolve) => {
			compiler.hooks.afterDone.tap("test", () => resolve());
		});
		const watching = compiler.watch({ aggregateTimeout: 50 });
		await built;
		await closeWatching(watching);
		expect(await watching[Symbol.asyncIterator]().next()).toEqual({
			done: true,
			value: undefined
		});
	});

	it("should not close a newer watching when leaving the loop", async () => {
		const compiler = createCompiler();
		const watching = compiler.watch({ aggregateTimeout: 50 });
		/** @type {import("../../").Watching | undefined} */
		let next;
		for await (const _stats of watching) {
			await closeWatching(watching);
			next = compiler.watch({ aggregateTimeout: 50 });
			break;
		}
		const newer = /** @type {import("../../").Watching} */ (next);
		expect(compiler.watching).toBe(newer);
		expect(compiler.running).toBe(true);
		await closeWatching(newer);
	});

	it("should not keep a build that ends after the watching closed", async () => {
		/** @type {() => void} */
		let release = () => {};
		/** @type {() => void} */
		let compilerHookReady = () => {};
		/** @type {Promise<void>} */
		const inDoneHook = new Promise((resolve) => {
			compilerHookReady = resolve;
		});
		const compiler = createCompiler([
			(c) => {
				c.hooks.done.tapAsync("test", (_stats, callback) => {
					release = callback;
					compilerHookReady();
				});
			}
		]);
		/** @type {Promise<void>} */
		const built = new Promise((resolve) => {
			compiler.hooks.afterDone.tap("test", () => resolve());
		});
		const watching = compiler.watch({ aggregateTimeout: 50 });
		await inDoneHook;
		await closeWatching(watching);
		release();
		await built;
		expect(Reflect.get(watching, "_latestResult") === undefined).toBe(true);
		expect(await watching[Symbol.asyncIterator]().next()).toEqual({
			done: true,
			value: undefined
		});
	});

	it("should not reuse the module graph of stats it has not yielded yet", async () => {
		fs.writeFileSync(entry, 'import "./a.js";', "utf8");
		fs.writeFileSync(path.join(fixturePath, "a.js"), "", "utf8");
		fs.writeFileSync(path.join(fixturePath, "b.js"), "", "utf8");
		const compiler = webpack({
			mode: "development",
			context: fixturePath,
			entry: "./index.js",
			experiments: { incremental: true },
			optimization: { sideEffects: false, concatenateModules: false }
		});
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(new Volume())
			);
		/** @type {(() => void)[]} */
		const waiting = [];
		compiler.hooks.afterDone.tap("test", () => {
			const resolve = waiting.shift();
			if (resolve) resolve();
		});
		/** @returns {Promise<void>} resolves when the next build ends */
		const nextBuild = () =>
			new Promise((resolve) => {
				waiting.push(resolve);
			});
		/**
		 * @param {import("../../").Stats} stats stats of a rebuild
		 * @returns {string[]} the incremental log of that rebuild
		 */
		const incrementalLog = (stats) =>
			(stats.toJson({ all: false, logging: "log" }).logging || {})[
				"webpack.Incremental"
			].entries.map((entry) => `${entry.message}`);
		let built = nextBuild();
		const watching = compiler.watch({ aggregateTimeout: 50 });
		const iterator = watching[Symbol.asyncIterator]();
		await built;
		built = nextBuild();
		fs.writeFileSync(entry, 'import "./b.js";', "utf8");
		await built;
		const unread = await iterator.next();
		expect(
			incrementalLog(/** @type {import("../../").Stats} */ (unread.value))
		).toEqual([
			"Rebuilding the module graph: the previous build's stats are not read yet"
		]);
		built = nextBuild();
		fs.writeFileSync(entry, 'import "./a.js";', "utf8");
		const read = await iterator.next();
		await built;
		expect(
			incrementalLog(/** @type {import("../../").Stats} */ (read.value))
		).not.toContain(
			"Rebuilding the module graph: the previous build's stats are not read yet"
		);
		await /** @type {NonNullable<typeof iterator.return>} */ (
			iterator.return
		)();
	});

	it("should refuse to iterate a watching with a handler", (done) => {
		const compiler = createCompiler();
		const watching = /** @type {import("../../").Watching} */ (
			compiler.watch({ aggregateTimeout: 50 }, () => {})
		);
		expect(() => watching[Symbol.asyncIterator]()).toThrow(/can't be iterated/);
		watching.close(done);
	});

	it("should throw when the compiler is already running and there is no handler", (done) => {
		const compiler = createCompiler();
		const watching = compiler.watch({ aggregateTimeout: 50 });
		expect(() => compiler.watch({ aggregateTimeout: 50 })).toThrow(
			/ConcurrentCompilationError|concurrent/i
		);
		watching.close(done);
	});
});
