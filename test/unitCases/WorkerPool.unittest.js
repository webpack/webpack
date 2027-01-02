"use strict";

const { spawnSync } = require("child_process");
const os = require("os");
const path = require("path");
const {
	CHILD_MESSAGE_CALL,
	CHILD_MESSAGE_END,
	CHILD_MESSAGE_PRELOAD,
	CHILD_MESSAGE_RPC_RESULT,
	PARENT_MESSAGE_CLIENT_ERROR,
	PARENT_MESSAGE_OK,
	PARENT_MESSAGE_PRELOADED,
	PARENT_MESSAGE_RPC,
	decodeError
} = require("../../lib/worker/protocol");
const Worker = require("../../lib/worker/Worker");
const WorkerPool = require("../../lib/worker/WorkerPool");

const TARGET = path.resolve(__dirname, "./WorkerPool/worker.js");
const OOM_RUNNER = path.resolve(__dirname, "./WorkerPool/oom-runner.js");
const OTHER = path.resolve(__dirname, "./WorkerPool/other.js");
const BROKEN = path.resolve(__dirname, "./WorkerPool/broken.js");
const SLOW = path.resolve(__dirname, "./WorkerPool/slow.js");
const THEN = path.resolve(__dirname, "./WorkerPool/then.js");

/** @typedef {import("../../lib/worker/WorkerPool").WorkerPoolOptions} WorkerPoolOptions */
/** @typedef {import("../../lib/worker/WorkerFarm")} WorkerFarm */
/** @typedef {import("../../lib/worker/protocol").CloneableValue} CloneableValue */
/** @typedef {{ infoAfter: (ms: number) => { threadId: number } }} WorkerFixture */
/** @typedef {typeof globalThis & { MessageGetterError?: new () => Error }} GlobalWithError */

/**
 * @param {Partial<WorkerPoolOptions>=} options overrides
 * @returns {WorkerPool} a pool
 */
const createPool = (options) =>
	new WorkerPool({
		max: 2,
		idleTimeout: 1000,
		strictClone: true,
		...options
	});

/**
 * Waits until `condition` holds, so a slow runner does not fail a timeout test.
 * @param {() => boolean} condition test
 * @returns {Promise<void>} resolved once it holds
 */
const waitFor = async (condition) => {
	for (let i = 0; i < 300; i++) {
		if (condition()) return;
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => setTimeout(resolve, 10))
		);
	}
	throw new Error("condition not met");
};

/**
 * What `info` in the fixture reports on the calling thread.
 * @returns {{ threadId: number, isMainThread: boolean }} the calling thread
 */
const callerThread = () => {
	try {
		const { threadId, isMainThread } = require("worker_threads");

		return { threadId, isMainThread };
	} catch (_err) {
		// Node 10 without --experimental-worker; the fixture reports the same
		return { threadId: 0, isMainThread: true };
	}
};

const describeThreads = WorkerPool.isThreadingAvailable()
	? describe
	: describe.skip;
const availableCores = Math.max(
	// eslint-disable-next-line n/no-unsupported-features/node-builtins
	(typeof os.availableParallelism === "function"
		? // eslint-disable-next-line n/no-unsupported-features/node-builtins
			os.availableParallelism()
		: (os.cpus() || { length: 1 }).length) - 1,
	0
);
const itWithAvailableCores =
	WorkerPool.isThreadingAvailable() && availableCores > 0 ? it : it.skip;
const [nodeMajor, nodeMinor] = process.versions.node.split(".").map(Number);
const supportsResourceLimits =
	!process.versions.bun &&
	!process.versions.deno &&
	(nodeMajor > 12 || (nodeMajor === 12 && nodeMinor >= 16));
const itWithResourceLimits = supportsResourceLimits ? it : it.skip;

/**
 * A compiler holding only the given `experiments.threads`, with no plugin
 * applied, so a test builds its own worker farm on it.
 * @param {import("../../declarations/WebpackOptions").Experiments["threads"]} threads the threads options
 * @returns {import("../../lib/Compiler")} the compiler
 */
const compilerWithThreads = (threads) => {
	const Compiler = require("../../lib/Compiler");
	const {
		getNormalizedWebpackOptions
	} = require("../../lib/config/normalization");
	return new Compiler(
		process.cwd(),
		getNormalizedWebpackOptions({ experiments: { threads } })
	);
};

describe("WorkerPool", () => {
	it("knows which Node versions support resource limits", () => {
		expect(WorkerPool.supportsResourceLimits("10.24.1")).toBe(false);
		expect(WorkerPool.supportsResourceLimits("12.15.0")).toBe(false);
		expect(WorkerPool.supportsResourceLimits("12.16.0")).toBe(true);
		expect(WorkerPool.supportsResourceLimits("13.6.0")).toBe(false);
		expect(WorkerPool.supportsResourceLimits("13.7.0")).toBe(true);
		expect(WorkerPool.supportsResourceLimits("14.0.0")).toBe(true);
		expect(typeof WorkerPool.supportsResourceLimits()).toBe("boolean");
	});

	describe("inline", () => {
		it("runs calls on the main thread with max: 0", async () => {
			const pool = createPool({ max: 0 });

			expect(await pool.run(TARGET, "add", [1, 2])).toBe(3);
			const info = await pool.run(TARGET, "info", []);
			// inline work runs on the caller's thread; under the Bun test
			// runner that thread is a jest worker, so compare, do not assume 0.
			expect(info).toEqual(callerThread());

			await expect(pool.run(TARGET, "missing", [])).rejects.toThrow(
				`${TARGET} has no export named missing`
			);
			// @ts-expect-error a function cannot be cloned
			await expect(pool.run(TARGET, "add", [() => {}, 1])).rejects.toThrow(
				/could not be cloned|can not be cloned/
			);
			await expect(pool.run(TARGET, "returnFunction", [])).rejects.toThrow(
				/could not be cloned|can not be cloned/
			);

			const error = /** @type {Error & { code?: string }} */ (
				await pool.run(TARGET, "fail", []).catch((err) => err)
			);
			expect(error.message).toBe("boom");
			expect(error.code).toBe("E_BOOM");
			await expect(pool.run(TARGET, "throwString", [])).rejects.toBeInstanceOf(
				Error
			);

			expect(await pool.warmup([TARGET], 4)).toBeUndefined();
			expect(pool.stats.workers).toBe(0);
			await pool.release();
			await pool.end();
			await expect(pool.run(TARGET, "add", [1, 2])).rejects.toThrow(
				"The worker pool is ending"
			);
			expect(pool.end()).toBe(pool.end());
		});

		it("passes values through without strictClone", async () => {
			const pool = createPool({ max: 0, strictClone: false });
			const fn = () => 1;
			// @ts-expect-error without strictClone a function passes through
			expect(await pool.run(TARGET, "echo", [fn])).toEqual([fn]);
		});

		// Bun has structuredClone but does not implement v8.Serializer.
		const itV8 = process.versions.bun ? it.skip : it;
		/**
		 * @param {(pool: WorkerPool) => Promise<void>} fn what runs on an inline pool
		 * @returns {Promise<void>} settled once the pool ended and structuredClone is back
		 */
		const withoutStructuredClone = async (fn) => {
			const descriptor = Object.getOwnPropertyDescriptor(
				global,
				"structuredClone"
			);
			Object.defineProperty(global, "structuredClone", {
				configurable: true,
				value: undefined
			});
			const pool = createPool({ max: 0 });
			try {
				await fn(pool);
			} finally {
				if (descriptor) {
					Object.defineProperty(global, "structuredClone", descriptor);
				} else {
					Reflect.deleteProperty(global, "structuredClone");
				}
				await pool.end();
			}
		};

		itV8("preserves shared buffers without structuredClone", () =>
			withoutStructuredClone(async (pool) => {
				const buffer = new ArrayBuffer(8);
				const view = new Uint8Array(buffer, 2, 4);
				const result = /** @type {[ArrayBuffer, Uint8Array]} */ (
					await pool.run(TARGET, "echo", [buffer, view])
				);
				expect(result[1].buffer === result[0]).toBe(true);
				expect(result[1].byteOffset).toBe(2);
				expect(result[1].byteLength).toBe(4);
				expect(result[0]).not.toBe(buffer);
			})
		);

		itV8(
			"rejects a value whose getter throws once without structuredClone",
			() =>
				withoutStructuredClone(async (pool) => {
					let reads = 0;
					const value = {
						get field() {
							reads++;
							if (reads === 1) throw new Error("first read");
							return 2;
						}
					};
					await expect(pool.run(TARGET, "echo", [value])).rejects.toThrow(
						"first read"
					);
					expect(reads).toBe(1);
				})
		);

		itV8("copies a SharedArrayBuffer view without structuredClone", () =>
			withoutStructuredClone(async (pool) => {
				const view = new Uint8Array(new SharedArrayBuffer(8), 2, 4);
				view[0] = 7;
				const result = /** @type {[Uint8Array]} */ (
					await pool.run(TARGET, "echo", [view])
				);
				expect([...result[0]]).toEqual([7, 0, 0, 0]);
				expect(result[0]).not.toBe(view);
			})
		);

		it("rejects invalid task shapes instead of throwing", async () => {
			const pool = createPool({ max: 0 });
			const worker = new Worker(pool, TARGET);
			await expect(worker.run("")).rejects.toThrow(TypeError);
			await expect(worker.run({ method: "", args: [] })).rejects.toThrow(
				TypeError
			);
			await expect(
				// @ts-expect-error null instead of a task, on purpose
				worker.run(null)
			).rejects.toThrow(TypeError);
			const notAnArray = { method: "add", args: "not an array" };
			await expect(
				// @ts-expect-error not an array, on purpose
				worker.run(notAnArray)
			).rejects.toThrow(TypeError);
			await expect(
				// @ts-expect-error a task without args, on purpose
				worker.run({ method: "info" })
			).rejects.toThrow(/'task.args' must be an array/);
			await expect(
				// @ts-expect-error null instead of options, on purpose
				worker.run({ method: "add", args: [1, 2] }, null)
			).rejects.toThrow(/'options' must be an object/);
			await expect(
				// @ts-expect-error an unsupported option, on purpose
				worker.run({ method: "add", args: [1, 2] }, { maxRetries: 0 })
			).rejects.toThrow(/only supports/);
			await expect(
				// @ts-expect-error task mode takes at most one options argument
				worker.run({ method: "add", args: [1, 2] }, {}, {})
			).rejects.toThrow(/at most one options argument/);
			const args = [1, 2];
			const result = worker.run({ method: "add", args });
			args[0] = 99;
			expect(await result).toBe(3);
			await pool.end();
		});

		it("falls back for non-finite options", async () => {
			const pool = new WorkerPool({
				max: NaN,
				idleTimeout: Infinity,
				loaderPoolTimeout: NaN,
				loaderParallelJobs: NaN
			});
			expect(pool.options).toMatchObject({
				max: 0,
				idleTimeout: 30000,
				loaderPoolTimeout: 500,
				loaderParallelJobs: 20
			});
			await pool.end();
		});

		it("runs rpc jobs and non-Error throws inline", async () => {
			const pool = createPool({ max: 0 });
			expect(
				await pool.runJob(TARGET, "rpcAdd", [2, 3], {
					rpc: (method, args) =>
						method === "add"
							? /** @type {number} */ (args[0]) +
								/** @type {number} */ (args[1])
							: undefined
				})
			).toBe(5);
			expect(
				await pool.runJob(TARGET, "rpcNoWaitCloneFail", [], {
					rpc: () => undefined
				})
			).toBe("sent");
			const stringError = await pool
				.run(TARGET, "throwString", [])
				.catch((/** @type {Error} */ error) => error);
			expect(/** @type {Error} */ (stringError).message).toMatch(
				/not an error/
			);
			const plainError = await pool
				.run(TARGET, "failWithFunction", [])
				.catch((/** @type {Error} */ error) => error);
			expect(/** @type {Error & { code?: string }} */ (plainError).code).toBe(
				"E_BOOM"
			);
			await pool.end();
		});

		it("defaults missing arguments to none", async () => {
			const pool = createPool({ max: 0 });
			expect(await pool.run(TARGET, "echo")).toEqual([]);
			expect(await pool.runJob(TARGET, "echo")).toEqual([]);
			await pool.end();
		});

		it("calls an export with the webpack that owns the pool as this", async () => {
			const pool = createPool({ max: 0 });
			const expected = {
				version: require("../../package.json").version,
				sourceMapSource: "function"
			};

			expect(await pool.run(TARGET, "webpackInfo", [])).toEqual(expected);
			expect(
				await pool.runJob(TARGET, "webpackInfo", [], { rpc: () => undefined })
			).toEqual(expected);
			await pool.end();
		});

		it("wraps an inline clone failure like the remote path", async () => {
			const WorkerJobCloneError = require("../../lib/errors/WorkerJobCloneError");
			const pool = createPool({ max: 0 });

			const argsError = await pool
				// @ts-expect-error a function cannot be cloned
				.run(TARGET, "add", [() => {}, 1])
				.catch((/** @type {Error} */ error) => error);
			expect(argsError).toBeInstanceOf(WorkerJobCloneError);

			const resultError = await pool
				.run(TARGET, "returnFunction", [])
				.catch((/** @type {Error} */ error) => error);
			expect(resultError).not.toBeInstanceOf(WorkerJobCloneError);
			expect(/** @type {{ message?: string }} */ (resultError).message).toMatch(
				/clone/i
			);
		});
	});

	describe("compiler.worker", () => {
		it("runs calls directly on the main thread while experiments.threads is off", async () => {
			const webpack = require("../../lib/webpack");
			const { threadId } = callerThread();
			const compiler = webpack({ entry: "data:text/javascript,1" });
			const worker =
				/** @type {Worker<{ add: (a: number, b: number) => number, info: () => { threadId: number }, echo: <T>(...args: T[]) => T[] }>} */ (
					compiler.worker(TARGET)
				);
			const fn = () => {};

			expect(compiler.worker(TARGET)).toBe(worker);
			expect(worker._pool.options.max).toBe(0);
			expect(worker._pool.options.strictClone).toBe(false);
			expect(await worker.run({ method: "add", args: [1, 2] })).toBe(3);
			expect((await worker.run({ method: "info", args: [] })).threadId).toBe(
				threadId
			);
			expect((await worker.run({ method: "echo", args: [fn] }))[0]).toBe(fn);
			await /** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					compiler.close((err) => (err ? reject(err) : resolve(undefined)));
				})
			);
			expect(compiler.worker(TARGET)).toBe(worker);
		});

		it("gives each call the compiler's webpack as this.webpack", async () => {
			const webpack = require("../../lib/webpack");
			const compiler = webpack({ entry: "data:text/javascript,1" });
			const worker =
				/** @type {Worker<{ ownWebpack: () => typeof compiler.webpack }>} */ (
					compiler.worker(TARGET)
				);

			expect(await worker.run("ownWebpack")).toBe(compiler.webpack);
			await /** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					compiler.close((err) => (err ? reject(err) : resolve(undefined)));
				})
			);
		});

		it("refuses a first worker after close while experiments.threads is off", async () => {
			const webpack = require("../../lib/webpack");
			const compiler = webpack({ entry: "data:text/javascript,1" });

			await /** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					compiler.close((err) => (err ? reject(err) : resolve(undefined)));
				})
			);
			expect(() => compiler.worker(TARGET)).toThrow(/after compiler\.close/);
		});

		it("returns one facade per path and follows the pool max", async () => {
			const os = require("os");
			const webpack = require("../../lib/webpack");
			const cpus =
				typeof os.availableParallelism === "function"
					? os.availableParallelism()
					: (os.cpus() || { length: 1 }).length;
			// without worker_threads every pool runs inline
			const threaded = WorkerPool.isThreadingAvailable();

			/**
			 * @param {import("../../declarations/WebpackOptions").Experiments["threads"]} threads options
			 * @returns {Worker} the facade
			 */
			const workerFor = (threads) => {
				const compiler = webpack({
					entry: "data:text/javascript,1",
					experiments: { threads }
				});
				return compiler.worker(TARGET);
			};

			const defaults = workerFor(true);
			expect(defaults).toBeInstanceOf(Worker);
			expect(defaults._pool.options.max).toBe(
				threaded ? Math.max(cpus - 1, 0) : 0
			);
			await defaults._pool.warmup([TARGET], 1);
			await defaults._pool.end();

			const two = workerFor({ max: 2.5 });
			expect(two._pool.options.max).toBe(
				threaded ? Math.min(2, Math.max(cpus - 1, 0)) : 0
			);
			await two._pool.end();

			// like minimizer-webpack-plugin's `parallel`: never above cores - 1
			const many = workerFor({ max: cpus + 8 });
			expect(many._pool.options.max).toBe(threaded ? Math.max(cpus - 1, 0) : 0);
			await many._pool.end();

			const inline = workerFor({ max: 0 });
			expect(await inline.run({ method: "info", args: [] })).toEqual(
				callerThread()
			);
			await inline._pool.release();
		});

		it("accepts the reserved options argument and types the module exports", async () => {
			const webpack = require("../../lib/webpack");
			const compiler = webpack({
				entry: "data:text/javascript,1",
				experiments: { threads: true }
			});

			const worker = compiler.worker(TARGET, {});

			expect(worker).toBeInstanceOf(Worker);
			expect(await worker.run("add", 1, 2)).toBe(3);
			expect(await worker.run("echo")).toEqual([]);
			// quick mode has no options slot: an object is the first argument
			expect(await worker.run("echo", { maxRetries: 0 })).toEqual([
				{ maxRetries: 0 }
			]);
			expect(await worker.run({ method: "add", args: [1, 2] }, {})).toBe(3);

			// the facade can name the module's exports for checked calls
			const typed =
				/** @type {Worker<{ add: (a: number, b: number) => number }>} */ (
					worker
				);
			expect(await typed.run("add", 1, 2)).toBe(3);
			expect(await typed.run({ method: "add", args: [1, 2] })).toBe(3);

			// exports may include constants; async methods unwrap their promise
			const typedAsync = /** @type {Worker<{
					version: string,
					addAsync: (a: number, b: number) => Promise<number>
				}> & typeof worker} */ (worker);
			expect(await typedAsync.run({ method: "addAsync", args: [1, 2] })).toBe(
				3
			);
			await worker._pool.end();
		});

		itWithAvailableCores(
			"applies memory options from experiments.threads",
			async () => {
				const webpack = require("../../lib/webpack");
				const compiler = webpack({
					entry: "data:text/javascript,1",
					experiments: {
						threads: {
							max: 1,
							resourceLimits: { maxOldGenerationSizeMb: 64 },
							idleMemoryLimit: 0
						}
					}
				});
				const worker = compiler.worker(TARGET);
				expect(worker._pool.options.resourceLimits).toEqual({
					maxOldGenerationSizeMb: 64
				});
				expect(worker._pool.options.idleMemoryLimit).toBe(0);
				const first = /** @type {{ threadId: number }} */ (
					await worker.run("info", [])
				);
				await waitFor(() => worker._pool.stats.workers === 0);
				const second = /** @type {{ threadId: number }} */ (
					await worker.run("info", [])
				);
				expect(second.threadId).not.toBe(first.threadId);
				await /** @type {Promise<void>} */ (
					new Promise((resolve, reject) => {
						compiler.close((err) => (err ? reject(err) : resolve(undefined)));
					})
				);
			}
		);

		it("warns when the Node version ignores resource limits", () => {
			const WorkerFarm = require("../../lib/worker/WorkerFarm");
			const compiler = compilerWithThreads({
				max: 1,
				resourceLimits: { maxOldGenerationSizeMb: 64 }
			});
			/** @type {string[]} */
			const warnings = [];
			compiler.hooks.infrastructureLog.tap("test", (origin, type, args) => {
				if (type === "warn") warnings.push(String(args && args[0]));
				return true;
			});
			const spy = jest
				.spyOn(WorkerPool, "supportsResourceLimits")
				.mockReturnValue(false);
			try {
				new WorkerFarm(compiler);
			} finally {
				spy.mockRestore();
			}
			expect(warnings).toEqual([
				expect.stringContaining("resourceLimits is ignored")
			]);
		});

		it("runs shutdown again on close after a failed close", async () => {
			const webpack = require("../../lib/webpack");
			const compiler = webpack({
				entry: "data:text/javascript,1",
				experiments: { threads: true }
			});
			let shutdowns = 0;
			compiler.hooks.shutdown.tap("test", () => {
				shutdowns++;
				if (shutdowns === 1) throw new Error("shutdown failed");
			});
			/**
			 * @returns {Promise<void>} settled with what close reported
			 */
			const close = () =>
				new Promise((resolve, reject) => {
					compiler.close((err) => (err ? reject(err) : resolve()));
				});

			await expect(close()).rejects.toThrow("shutdown failed");
			await close();
			expect(shutdowns).toBe(2);
		});

		it("runs shutdown once when close is called twice", async () => {
			const webpack = require("../../lib/webpack");
			const compiler = webpack({
				entry: "data:text/javascript,1",
				experiments: { threads: true }
			});
			let shutdowns = 0;
			compiler.hooks.shutdown.tap("test", () => {
				shutdowns++;
			});
			const worker = compiler.worker(TARGET);
			await worker.run({ method: "add", args: [1, 2] });
			await Promise.all([
				new Promise((resolve, reject) => {
					compiler.close((err) => (err ? reject(err) : resolve(undefined)));
				}),
				new Promise((resolve, reject) => {
					compiler.close((err) => (err ? reject(err) : resolve(undefined)));
				})
			]);
			await /** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					compiler.close((err) => (err ? reject(err) : resolve(undefined)));
				})
			);
			expect(shutdowns).toBe(1);
		});

		it("rejects a relative path and accepts a file URL", async () => {
			const { pathToFileURL } = require("url");
			const webpack = require("../../lib/webpack");
			const compiler = webpack({
				entry: "data:text/javascript,1",
				experiments: { threads: true }
			});

			expect(() => compiler.worker("relative/worker.js")).toThrow(
				/must be absolute/
			);
			const byUrl = compiler.worker(pathToFileURL(TARGET));
			expect(compiler.worker(TARGET)).toBe(byUrl);
			await byUrl._pool.end();
		});

		it("does not create a pool after close when none was used", async () => {
			const webpack = require("../../lib/webpack");
			const compiler = webpack({
				entry: "data:text/javascript,1",
				experiments: { threads: true }
			});

			await /** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					compiler.close((err) => (err ? reject(err) : resolve(undefined)));
				})
			);

			expect(() => compiler.worker(TARGET)).toThrow(/after compiler\.close/);
			expect(() => compiler.getWorkerPool()).toThrow(/after compiler\.close/);
		});

		it("returns a pool that runs on the main thread without experiments.threads", async () => {
			const webpack = require("../../lib/webpack");
			const compiler = webpack({ entry: "data:text/javascript,1" });
			try {
				const pool = compiler.getWorkerPool();
				expect(pool.options.max).toBe(0);
				expect(await pool.run(TARGET, "info", [])).toEqual(callerThread());
			} finally {
				await /** @type {Promise<void>} */ (
					new Promise((resolve, reject) => {
						compiler.close((err) => (err ? reject(err) : resolve(undefined)));
					})
				);
			}
			expect(() => compiler.getWorkerPool()).toThrow(/after compiler\.close/);
		});

		it("keeps a worker created in a plugin's apply on the compiler's farm", async () => {
			const webpack = require("../../lib/webpack");
			/** @type {Worker | undefined} */
			let early;
			const compiler = webpack({
				entry: "data:text/javascript,1",
				experiments: { threads: { max: 1 } },
				plugins: [
					{
						apply(compiler) {
							early = compiler.worker(TARGET);
						}
					}
				]
			});
			const farm = /** @type {import("../../lib/worker/WorkerFarm")} */ (
				compiler._workerFarm
			);

			expect(compiler.worker(TARGET)).toBe(early);
			farm.setKeepAlive(true);
			expect(/** @type {Worker} */ (early)._pool._keepAlive).toBe(true);
			farm.setKeepAlive(false);
			await /** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					compiler.close((err) => (err ? reject(err) : resolve(undefined)));
				})
			);
			await expect(
				/** @type {Worker} */ (early).run({
					method: "add",
					args: [1, 2]
				})
			).rejects.toThrow("The worker pool is ending");
		});

		it("does not end the root pool when a child compiler closes", async () => {
			const webpack = require("../../lib/webpack");
			const compiler = webpack({
				entry: "data:text/javascript,1",
				experiments: { threads: true }
			});
			const worker = compiler.worker(TARGET);
			const compilation = compiler.newCompilation(
				compiler.newCompilationParams()
			);
			const child = compiler.createChildCompiler(
				compilation,
				"child",
				0,
				{},
				[]
			);

			await /** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					child.close((err) => (err ? reject(err) : resolve(undefined)));
				})
			);
			expect(child.worker(TARGET)).toBe(worker);
			expect(await worker.run({ method: "add", args: [1, 2] })).toBe(3);
			await /** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					compiler.close((err) => (err ? reject(err) : resolve(undefined)));
				})
			);
		});

		it.each([false, true])(
			"runs worker calls again when a build reopens the compiler after close (threads: %s)",
			async (threads) => {
				const webpack = require("../../lib/webpack");
				const compiler = webpack({
					entry: "data:text/javascript,1",
					experiments: { threads }
				});
				/** @type {number[]} */
				const results = [];
				compiler.hooks.make.tapPromise("Test", async () => {
					const worker =
						/** @type {Worker<{ add: (a: number, b: number) => number }>} */ (
							compiler.worker(TARGET)
						);
					results.push(await worker.run({ method: "add", args: [1, 2] }));
				});
				/** @returns {Promise<void>} settled once the build finished */
				const run = () =>
					new Promise((resolve, reject) => {
						compiler.run((err, stats) => {
							if (err) return reject(err);
							const errors = /** @type {import("../../lib/stats/Stats")} */ (
								stats
							).toJson({ all: false, errors: true }).errors;
							if (errors && errors.length > 0) {
								return reject(new Error(errors[0].message));
							}
							resolve();
						});
					});
				/** @returns {Promise<void>} settled once the compiler closed */
				const close = () =>
					new Promise((resolve, reject) => {
						compiler.close((err) => (err ? reject(err) : resolve()));
					});

				await run();
				await close();
				await run();
				await close();
				expect(results).toEqual([3, 3]);
			}
		);

		it("frees compilers that used the shared pool and were never closed", async () => {
			if (!WorkerPool.isThreadingAvailable()) return;
			const webpack = require("../../lib/webpack");
			/**
			 * @returns {Promise<WeakRef<import("../../lib/Compiler")>>} a reference to a compiler nothing else holds
			 */
			const useAndDrop = async () => {
				const compiler = webpack({
					entry: "data:text/javascript,1",
					experiments: { threads: true }
				});
				const worker =
					/** @type {Worker<{ add: (a: number, b: number) => number }>} */ (
						compiler.worker(TARGET)
					);
				expect(await worker.run({ method: "add", args: [1, 2] })).toBe(3);
				return new WeakRef(compiler);
			};
			/** @type {WeakRef<import("../../lib/Compiler")>[]} */
			const refs = [];
			for (let i = 0; i < 5; i++) refs.push(await useAndDrop());
			/** @returns {import("../../lib/Compiler")[]} the compilers not freed yet */
			const survivors = () => {
				/** @type {import("../../lib/Compiler")[]} */
				const alive = [];
				for (const ref of refs) {
					const compiler = ref.deref();
					if (compiler !== undefined) alive.push(compiler);
				}
				return alive;
			};
			for (let round = 0; round < 10 && survivors().length > 0; round++) {
				// a `WeakRef` keeps its target until the job that read it ends
				await /** @type {Promise<void>} */ (
					new Promise((resolve) => {
						setTimeout(resolve, 50);
					})
				);
				/** @type {() => void} */ (global.gc)();
			}
			const left = survivors();
			// One left open would keep the shared pool for the tests after this.
			for (const compiler of left) {
				await /** @type {Promise<void>} */ (
					new Promise((resolve, reject) => {
						compiler.close((err) => (err ? reject(err) : resolve()));
					})
				);
			}
			// Bun's conservative collector may keep any of them by chance, so a lower
			// limit is flaky there, while a leak keeps them all.
			expect(left.length).toBeLessThanOrEqual(
				process.versions.bun ? refs.length - 1 : 0
			);
		});

		it("keeps the factory after close and refuses new work", async () => {
			const webpack = require("../../lib/webpack");
			const compiler = webpack({
				entry: "data:text/javascript,1",
				experiments: { threads: true }
			});
			const worker = compiler.worker(TARGET);

			await /** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					compiler.close((err) => (err ? reject(err) : resolve(undefined)));
				})
			);

			expect(compiler.worker(TARGET)).toBe(worker);
			await expect(worker.run({ method: "add", args: [1, 2] })).rejects.toThrow(
				"The worker pool is ending"
			);
		});
	});

	describe("WorkerPlugin", () => {
		it("warns and runs calls inline when the runtime cannot provide threads", async () => {
			const WorkerPool = require("../../lib/worker/WorkerPool");
			const isThreadingAvailable = WorkerPool.isThreadingAvailable;
			WorkerPool.isThreadingAvailable = () => false;
			try {
				const webpack = require("../../lib/webpack");
				const compiler = webpack({
					entry: "data:text/javascript,1",
					experiments: { threads: true }
				});
				expect(compiler._workerFarm).toBeUndefined();
				const worker = compiler.worker(TARGET);
				expect(worker._pool.options.max).toBe(0);
				expect(await worker.run({ method: "add", args: [1, 2] })).toBe(3);
				const stats =
					await /** @type {Promise<import("../../lib/stats/Stats")>} */ (
						new Promise((resolve, reject) => {
							compiler.run((err, stats) => {
								if (err) return reject(err);
								if (stats === undefined) return reject(new Error("no stats"));
								resolve(stats);
							});
						})
					);
				await /** @type {Promise<void>} */ (
					new Promise((resolve, reject) => {
						compiler.close((err) => (err ? reject(err) : resolve(undefined)));
					})
				);
				expect(
					stats.compilation.warnings.some((/** @type {Error} */ warning) =>
						/worker_threads is unavailable/.test(warning.message)
					)
				).toBe(true);
			} finally {
				WorkerPool.isThreadingAvailable = isThreadingAvailable;
			}
		});
	});

	describeThreads("threads", () => {
		/** @type {WorkerPool[]} */
		const pools = [];

		/**
		 * @param {Partial<WorkerPoolOptions>=} options overrides
		 * @returns {WorkerPool} a pool ended after the test
		 */
		const createThreadPool = (options) => {
			const pool = createPool(options);
			pools.push(pool);
			return pool;
		};

		afterEach(async () => {
			await Promise.all(
				pools.splice(0).map((pool) => pool.end({ force: true }))
			);
		});

		it("runs calls and propagates errors", async () => {
			const pool = createThreadPool();

			expect(await pool.run(TARGET, "add", [1, 2])).toBe(3);
			const info = /** @type {{ threadId: number, isMainThread: boolean }} */ (
				await pool.run(TARGET, "info", [])
			);
			expect(info.isMainThread).toBe(false);
			expect(info.threadId).toBeGreaterThan(0);

			const error = /** @type {Error & { code?: string }} */ (
				await pool.run(TARGET, "fail", []).catch((err) => err)
			);
			expect(error.message).toBe("boom");
			expect(error.code).toBe("E_BOOM");
			const typeError = /** @type {TypeError & { type?: string }} */ (
				await pool.run(TARGET, "failType", []).catch((err) => err)
			);
			expect(typeError).toBeInstanceOf(TypeError);
			expect(typeError.type).toBe("TypeError");
			if (typeof global.AggregateError === "function") {
				const aggregate = /** @type {AggregateError} */ (
					await pool.run(TARGET, "failAggregate", []).catch((err) => err)
				);
				expect(aggregate).toBeInstanceOf(global.AggregateError);
				expect(aggregate.message).toBe("aggregate");
			}
			const partial = /** @type {Error & { code?: string }} */ (
				await pool.run(TARGET, "failWithFunction", []).catch((err) => err)
			);
			expect(partial.message).toBe("boom");
			expect(partial.code).toBe("E_BOOM");
			await expect(pool.run(TARGET, "throwString", [])).rejects.toThrow(
				"not an error"
			);
			await expect(pool.run(TARGET, "returnFunction", [])).rejects.toThrow(
				/could not be cloned|can not be cloned/
			);
			// @ts-expect-error a function cannot be cloned
			await expect(pool.run(TARGET, "add", [() => {}, 1])).rejects.toThrow(
				/could not be cloned|can not be cloned/
			);
			expect(await pool.run(TARGET, "add", [2, 3])).toBe(5);
		});

		itWithAvailableCores(
			"rejects different memory options for the shared worker pool",
			async () => {
				/** @type {WorkerFarm | undefined} */
				let first;
				/** @type {WorkerFarm | undefined} */
				let fourth;
				jest.isolateModules(() => {
					const WorkerFarm = require("../../lib/worker/WorkerFarm");
					/**
					 * @param {import("../../declarations/WebpackOptions").Experiments["threads"]} threads options
					 * @returns {WorkerFarm} the farm
					 */
					const makeFarm = (threads) =>
						new WorkerFarm(compilerWithThreads(threads));
					const limits = { maxOldGenerationSizeMb: 64 };
					const firstFarm = makeFarm({
						max: 1,
						resourceLimits: limits,
						idleMemoryLimit: 0.5
					});
					first = firstFarm;
					expect(firstFarm._memoryOptions().idleMemoryLimit).toBe(0.5);
					firstFarm.getWorker(TARGET);
					const shared = firstFarm._shared;
					expect(shared).toBeDefined();
					expect(shared?.pool.options.idleMemoryLimit).toBe(
						Math.floor(os.totalmem() * 0.5)
					);
					limits.maxOldGenerationSizeMb = 128;
					expect(() => firstFarm.getWorker(TARGET)).not.toThrow();
					expect(shared?.pool.options.resourceLimits).toEqual({
						maxOldGenerationSizeMb: 64
					});
					expect(shared?.pool.options.resourceLimits).not.toBe(limits);
					const second = makeFarm({
						max: 1,
						resourceLimits: { maxOldGenerationSizeMb: 128 },
						idleMemoryLimit: 0.5
					});
					expect(() => second.getWorker(TARGET)).toThrow(
						/different memory options/
					);
					expect(second._shared).toBeUndefined();
					expect(shared?.pool.options.max).toBe(1);
					const third = makeFarm({
						max: 1,
						resourceLimits: { maxOldGenerationSizeMb: 64 },
						idleMemoryLimit: 1
					});
					expect(() => third.getWorker(TARGET)).toThrow(
						/different memory options/
					);
					const fourthFarm = makeFarm({
						max: 1,
						resourceLimits: { maxOldGenerationSizeMb: 64 },
						idleMemoryLimit: Math.floor(os.totalmem() * 0.5)
					});
					fourth = fourthFarm;
					expect(() => fourthFarm.getWorker(TARGET)).not.toThrow();
				});
				await first?.end();
				await fourth?.end();
			}
		);

		itWithResourceLimits(
			"rejects an out-of-memory call after retries in an isolated process",
			() => {
				const result = spawnSync(process.execPath, [OOM_RUNNER], {
					encoding: "utf8",
					env: { ...process.env, NODE_OPTIONS: "" },
					timeout: 60000
				});
				if (result.error !== undefined) throw result.error;
				if (result.status !== 0) {
					throw new Error(
						`OOM runner exited with ${String(result.status)}:\n${result.stdout}\n${result.stderr}`
					);
				}
				expect(result.stdout).toMatch(/out of memory|memory limit/);
				expect(result.stdout).toMatch(/"crashed":2/);
			}
		);

		itWithResourceLimits(
			"runs a loader out-of-memory call on the main thread in an isolated process",
			() => {
				const result = spawnSync(process.execPath, [OOM_RUNNER, "loader"], {
					encoding: "utf8",
					env: { ...process.env, NODE_OPTIONS: "" },
					timeout: 60000
				});
				if (result.error !== undefined) throw result.error;
				if (result.status !== 0) {
					throw new Error(
						`OOM loader runner exited with ${String(result.status)}:\n${result.stdout}\n${result.stderr}`
					);
				}
				// The loader falls back to the main thread instead of rejecting, so a
				// thread's limit cannot fail its module and poison the persistent cache.
				expect(result.stdout).toMatch(/main thread/);
				expect(result.stdout).toMatch(/"crashed":2/);
			}
		);

		itWithResourceLimits("passes resource limits to each thread", async () => {
			const pool = createThreadPool({
				max: 1,
				resourceLimits: { maxOldGenerationSizeMb: 64 }
			});
			await pool.run(TARGET, "info", []);
			const [worker] = [...pool._workers];
			expect(worker.thread.resourceLimits).toMatchObject({
				maxOldGenerationSizeMb: 64
			});
			await pool.end();
		});

		it("retires a worker after a call above the idle memory limit", async () => {
			const pool = createThreadPool({
				max: 1,
				idleTimeout: 60000,
				idleMemoryLimit: 1024
			});
			const first = /** @type {{ threadId: number }} */ (
				await pool.run(TARGET, "info", [])
			);
			await waitFor(() => pool.stats.workers === 0);
			const second = /** @type {{ threadId: number }} */ (
				await pool.run(TARGET, "info", [])
			);
			expect(second.threadId).not.toBe(first.threadId);
			await pool.end();
		});

		it("retires every worker after a call with idle memory limit zero", async () => {
			const pool = createThreadPool({
				max: 1,
				idleTimeout: 60000,
				idleMemoryLimit: 0
			});
			const first = /** @type {{ threadId: number }} */ (
				await pool.runJob(TARGET, "info", [], { key: "a" })
			);
			const workers = [...pool._workers];
			await waitFor(() => pool.stats.workers === 0);
			expect(pool._keys.size).toBe(0);
			for (const worker of workers) expect(worker.keys.size).toBe(0);
			const second = /** @type {{ threadId: number }} */ (
				await pool.runJob(TARGET, "info", [], { key: "a" })
			);
			expect(second.threadId).not.toBe(first.threadId);
			await pool.end();
		});

		it("keeps a worker when idle memory recycling is disabled", async () => {
			const pool = createThreadPool({ max: 1, idleTimeout: 60000 });
			const first = /** @type {{ threadId: number }} */ (
				await pool.run(TARGET, "info", [])
			);
			const second = /** @type {{ threadId: number }} */ (
				await pool.run(TARGET, "info", [])
			);
			expect(second.threadId).toBe(first.threadId);
			await pool.end();
		});

		it("resolves a proportional idle memory limit to bytes", async () => {
			const pool = createThreadPool({ max: 0, idleMemoryLimit: 0.5 });
			expect(pool.options.idleMemoryLimit).toBe(
				Math.floor(os.totalmem() * 0.5)
			);
			const invalid = createThreadPool({ max: 0, idleMemoryLimit: -1 });
			expect(invalid.options.idleMemoryLimit).toBeUndefined();
			await pool.end();
			await invalid.end();
		});

		it("keeps a resource limits snapshot", async () => {
			const limits = { maxOldGenerationSizeMb: 64 };
			const pool = createThreadPool({ max: 0, resourceLimits: limits });
			limits.maxOldGenerationSizeMb = 128;
			expect(pool.options.resourceLimits).toEqual({
				maxOldGenerationSizeMb: 64
			});
			await pool.end();
		});

		it("calls an export with the webpack that owns the pool as this", async () => {
			const pool = createThreadPool();
			const expected = {
				version: require("../../package.json").version,
				sourceMapSource: "function"
			};

			expect(await pool.run(TARGET, "webpackInfo", [])).toEqual(expected);
			expect(
				await pool.runJob(TARGET, "webpackInfo", [], { rpc: () => undefined })
			).toEqual(expected);
		});

		it("uses call id zero for no-wait RPC and reports RPC errors", async () => {
			const pool = createThreadPool({ max: 1 });
			/** @type {[string, CloneableValue[]][]} */
			const calls = [];

			expect(
				await pool.runJob(TARGET, "rpcNoWaitOk", [], {
					rpc: (method, args) => {
						calls.push([method, args]);
					}
				})
			).toBe("done");
			expect(calls).toEqual([["noWait", [1]]]);

			const error = /** @type {TypeError & { type?: string }} */ (
				await pool
					.runJob(TARGET, "rpcThrow", [], {
						rpc: () => {
							throw new TypeError("rpc");
						}
					})
					.catch((err) => err)
			);
			expect(error).toBeInstanceOf(TypeError);
			expect(error.type).toBe("TypeError");
			expect(error.message).toBe("rpc");
			await pool.end();
		});

		it("answers synchronous RPC calls while the thread blocks", async () => {
			const pool = createThreadPool({ max: 1 });
			/** @type {import("../../lib/worker/WorkerPool").RpcHandler} */
			const rpc = (method, args) => {
				if (method === "add") {
					return (
						/** @type {number} */ (args[0]) + /** @type {number} */ (args[1])
					);
				}
				if (method === "large") {
					return "x".repeat(/** @type {number} */ (args[0]));
				}
				throw new TypeError("sync rpc");
			};

			expect(await pool.runJob(TARGET, "rpcSync", [2, 3], { rpc })).toEqual([
				5, 6
			]);
			// Larger than the first buffer: the thread asks again with a larger one
			expect(
				await pool.runJob(TARGET, "rpcSyncLarge", [200 * 1024], { rpc })
			).toBe(200 * 1024);
			expect(await pool.runJob(TARGET, "rpcSync", [1, 1], { rpc })).toEqual([
				2, 3
			]);
			expect(await pool.runJob(TARGET, "rpcSyncThrow", [], { rpc })).toEqual([
				"TypeError",
				"sync rpc"
			]);
			// An answer the main thread cannot serialize still wakes the thread, with the error
			expect(
				await pool.runJob(TARGET, "rpcSyncThrow", [], {
					// @ts-expect-error deliberately answers with a function, which cannot be cloned
					rpc: () => () => {}
				})
			).toEqual([
				expect.any(String),
				expect.stringMatching(/could not be cloned|can not be cloned/)
			]);
			await pool.end();
		});

		it("keeps a synchronous RPC call waiting past the last answer's late wake-up", async () => {
			const pool = createThreadPool({ max: 1 });
			const notify = jest.spyOn(Atomics, "notify");
			const pause = new Int32Array(new SharedArrayBuffer(4));
			try {
				const result = await pool.runJob(TARGET, "rpcSync", [2, 3], {
					rpc: (method, args) => {
						if (notify.mock.calls.length !== 0) {
							// by now the thread waits for this answer on the same buffer
							Atomics.wait(pause, 0, 0, 100);
							Atomics.notify(notify.mock.calls[0][0], 0);
							Atomics.wait(pause, 0, 0, 100);
						}
						return (
							/** @type {number} */ (args[0]) + /** @type {number} */ (args[1])
						);
					}
				});
				expect(result).toEqual([5, 6]);
			} finally {
				notify.mockRestore();
				await pool.end();
			}
		});

		it("answers synchronous RPC calls inline", async () => {
			const pool = createPool({ max: 0 });
			expect(
				await pool.runJob(TARGET, "rpcSync", [2, 3], {
					rpc: (method, args) =>
						/** @type {number} */ (args[0]) + /** @type {number} */ (args[1])
				})
			).toEqual([5, 6]);
			expect(
				await pool.runJob(TARGET, "rpcSyncThrow", [], {
					rpc: async () => 1
				})
			).toEqual([
				"Error",
				"The synchronous main-thread call rpcError answered with a promise"
			]);
			await pool.end();
		});

		it("decodes an error without writing a getter-only message", () => {
			class MessageGetterError extends Error {
				constructor() {
					super();
				}

				get message() {
					return "original";
				}
			}
			/** @type {GlobalWithError} */ (global).MessageGetterError =
				MessageGetterError;
			try {
				const error = decodeError([
					"MessageGetterError",
					"decoded",
					undefined,
					undefined
				]);
				expect(error).toBeInstanceOf(MessageGetterError);
				expect(error.message).toBe("original");
			} finally {
				delete (/** @type {GlobalWithError} */ (global).MessageGetterError);
			}
		});

		it("bounds concurrency and queues the rest", async () => {
			const pool = createThreadPool({ max: 2 });
			const first = pool.run(TARGET, "sleep", [100]);
			const second = pool.run(TARGET, "sleep", [100]);
			const third = pool.run(TARGET, "sleep", [100]);
			expect(pool.stats).toMatchObject({ workers: 2, running: 2, queued: 1 });
			await Promise.all([first, second, third]);
			expect(pool.stats.completed).toBeGreaterThanOrEqual(3);
		});

		it("warms up a target count, retires idle workers and releases", async () => {
			// a short timeout would let the first warm thread retire before the
			// second is ready, so shorten it only once both are idle
			const pool = createThreadPool({ idleTimeout: 1000 });
			await pool.warmup([TARGET], 2);
			expect(pool.stats.workers).toBe(2);
			expect(pool.stats.idle).toBe(2);

			// restart the idle timers with the short timeout
			pool.setKeepAlive(true);
			pool.options.idleTimeout = 20;
			pool.setKeepAlive(false);
			await waitFor(() => pool.stats.workers === 0);

			await pool.warmup([TARGET], 1);
			expect(pool.stats.workers).toBe(1);
			await pool.release();
			expect(pool.stats.workers).toBe(0);
			expect(await pool.run(TARGET, "add", [1, 2])).toBe(3);
		});

		it("does not preload with a zero target", async () => {
			const pool = createThreadPool({ max: 1 });
			await pool.warmup([SLOW], 0);
			expect(pool.stats.workers).toBe(0);
		});

		it("preloads a module exporting then without calling it", async () => {
			const pool = createThreadPool({ max: 1 });
			await pool.warmup([THEN], 1);
			expect(await pool.run(THEN, "echo", [42])).toBe(42);
			expect(await pool.run(THEN, "then", [42])).toBe(43);
			expect(pool.stats.spawned).toBe(1);
		});

		it("retires a released worker when its preload settles", async () => {
			const pool = createThreadPool({ max: 1, idleTimeout: 5000 });
			const preloading = pool.warmup([SLOW], 1);
			await pool.release();
			expect(pool.stats.workers).toBe(0);
			await preloading;
		});

		it("runs a queued call while a loader job waits on the main thread", async () => {
			const pool = createThreadPool({ max: 1, loaderParallelJobs: 1 });
			const result = pool.runJob(TARGET, "rpcAdd", [2, 3], {
				parallelJobs: 1,
				rpc: (method, args) => pool.run(TARGET, method, args)
			});

			await expect(result).resolves.toBe(5);
		});

		it("keeps a job blocked until every awaited rpc settles", async () => {
			const pool = createThreadPool({ max: 1, loaderParallelJobs: 1 });
			const result = pool.runJob(TARGET, "rpcTwo", [], {
				rpc: async (method) => {
					// both are in flight before "fast" settles; "nested" then
					// calls back into the full pool
					await /** @type {Promise<void>} */ (
						new Promise((resolve) =>
							setTimeout(resolve, method === "fast" ? 10 : 50)
						)
					);
					if (method === "fast") return 1;
					return pool.run(TARGET, "add", [1, 2]);
				}
			});
			/** @type {NodeJS.Timeout | undefined} */
			let timer;
			const stalled = /** @type {Promise<never>} */ (
				new Promise((_resolve, reject) => {
					timer = setTimeout(() => reject(new Error("stalled")), 2000);
				})
			);
			try {
				await expect(Promise.race([result, stalled])).resolves.toEqual([1, 3]);
			} finally {
				clearTimeout(timer);
			}
		});

		it("dispatches a call queued while warming up", async () => {
			const pool = createThreadPool({ max: 1 });
			const warming = pool.warmup([SLOW], 1);
			const result = pool.run(TARGET, "add", [1, 2]);
			expect(await result).toBe(3);
			await warming;
		});

		it("waits for a preload before ending", async () => {
			const pool = createThreadPool({ max: 1 });
			// Spawn first: the ending deadline must not race thread startup.
			await pool.warmup([TARGET], 1);
			const preloading = pool.warmup([SLOW], 1);
			await pool.end();
			await expect(preloading).resolves.toBeUndefined();
			expect(pool.stats.workers).toBe(0);
		});

		it("falls back for a non-finite parallelJobs", async () => {
			const pool = createThreadPool({ max: 1, loaderParallelJobs: 1 });
			const result = pool.runJob(TARGET, "rpcAdd", [2, 3], {
				parallelJobs: NaN,
				rpc: (method, args) => pool.run(TARGET, method, args)
			});

			await expect(result).resolves.toBe(5);
		});

		it("keeps the pool usable after releasing during a call", async () => {
			const pool = createThreadPool({ max: 1 });
			const running = pool.run(TARGET, "sleep", [50]);
			await pool.release();
			await running;
			expect(await pool.run(TARGET, "add", [1, 2])).toBe(3);
		});

		it("uses the loader timeout after a loader job", async () => {
			const pool = createThreadPool({
				max: 1,
				idleTimeout: 5000,
				loaderPoolTimeout: 20
			});
			await pool.runJob(TARGET, "add", [1, 2], {
				rpc: () => undefined
			});
			await waitFor(() => pool.stats.workers === 0);
		});

		it("waits for an inline call before ending", async () => {
			const pool = createPool({ max: 0 });
			const running = pool.run(TARGET, "sleep", [50]);
			await pool.end();
			expect(await running).toBe(50);
			expect(pool.stats.workers).toBe(0);
		});

		it("rejects a warmup whose module throws", async () => {
			const pool = createThreadPool({ max: 1 });
			await expect(pool.warmup([BROKEN], 1)).rejects.toThrow("broken module");
			expect(pool.stats.workers).toBe(1);
		});

		it("retries a crashed call, then runs it on the main thread", async () => {
			/** @type {Error[]} */
			const fallbacks = [];
			const pool = createThreadPool({
				max: 1,
				onFallback: (error) => fallbacks.push(error)
			});
			expect(await pool.run(TARGET, "crash", [])).toBe("main thread");
			// the first run and three retries
			expect(pool.stats.crashed).toBe(4);
			expect(fallbacks).toHaveLength(1);
			expect(fallbacks[0].message).toMatch(/exited with code 3 during crash/);
			expect(await pool.run(TARGET, "add", [1, 2])).toBe(3);
			await pool.end();
		});

		it("answers from a retry when the next thread does not crash", async () => {
			const marker = path.join(
				require("os").tmpdir(),
				`webpack-worker-pool-crash-${process.pid}-${Date.now()}`
			);
			const onFallback = jest.fn();
			const pool = createThreadPool({ max: 1, onFallback });
			try {
				expect(await pool.run(TARGET, "crashOnce", [marker])).toBe("retried");
				expect(pool.stats.crashed).toBe(1);
				expect(onFallback).not.toHaveBeenCalled();
			} finally {
				try {
					require("fs").unlinkSync(marker);
				} catch (error) {
					if (/** @type {NodeJS.ErrnoException} */ (error).code !== "ENOENT") {
						throw error;
					}
				}
				await pool.end();
			}
		});

		it("runs a crashed call on the main thread at once with maxRetries 0", async () => {
			const onFallback = jest.fn();
			const pool = createThreadPool({ max: 1, maxRetries: 0, onFallback });
			expect(await pool.run(TARGET, "crash", [])).toBe("main thread");
			expect(pool.stats.crashed).toBe(1);
			expect(onFallback).toHaveBeenCalledTimes(1);
			await pool.end();
		});

		it("takes the retry policy of each call over the pool's", async () => {
			const poolFallback = jest.fn();
			const callFallback = jest.fn();
			const pool = createThreadPool({ max: 1, onFallback: poolFallback });
			expect(
				await pool.runJob(TARGET, "crash", [], {
					maxRetries: 0,
					onFallback: callFallback
				})
			).toBe("main thread");
			expect(pool.stats.crashed).toBe(1);
			expect(callFallback).toHaveBeenCalledTimes(1);
			expect(poolFallback).not.toHaveBeenCalled();
			await pool.end();
		});

		it("ignores a main-thread call that settles after its thread exited", async () => {
			const marker = path.join(
				require("os").tmpdir(),
				`webpack-worker-pool-rpc-crash-${process.pid}-${Date.now()}`
			);
			const pool = createThreadPool({ max: 1 });
			/** @type {number[]} */
			const blocked = [];
			const counts = () => {
				for (const worker of pool._workers) {
					for (const call of worker.calls.values()) return call.blocked;
				}
				return -1;
			};
			try {
				const value = await pool.runJob(TARGET, "rpcThenCrashOnce", [marker], {
					rpc: (method, args) =>
						new Promise((resolve) => {
							setTimeout(() => {
								blocked.push(counts());
								resolve(0);
							}, /** @type {number} */ (args[0]));
						})
				});
				expect(value).toBe("retried");
				expect(pool.stats.crashed).toBe(1);
				// the retry's own call is still awaited when it settles
				expect(blocked[blocked.length - 1]).toBe(1);
			} finally {
				try {
					require("fs").unlinkSync(marker);
				} catch (error) {
					if (/** @type {NodeJS.ErrnoException} */ (error).code !== "ENOENT") {
						throw error;
					}
				}
				await pool.end();
			}
		});

		it("still runs a crashed call on the main thread when its report throws", async () => {
			const pool = createThreadPool({
				max: 1,
				maxRetries: 0,
				onFallback: () => {
					throw new Error("report failed");
				}
			});
			expect(await pool.run(TARGET, "crash", [])).toBe("main thread");
			expect(await pool.run(TARGET, "add", [1, 2])).toBe(3);
			await pool.end();
		});

		it("does not retry a call that throws", async () => {
			const onFallback = jest.fn();
			const pool = createThreadPool({ max: 1, onFallback });
			await expect(pool.run(TARGET, "fail", [])).rejects.toThrow();
			expect(pool.stats.crashed).toBe(0);
			expect(onFallback).not.toHaveBeenCalled();
			await pool.end();
		});

		it("rejects a call whose thread crashes while the pool ends", async () => {
			const onFallback = jest.fn();
			const pool = createThreadPool({ max: 1, onFallback });
			await pool.warmup([TARGET], 1);
			const crashing = pool.run(TARGET, "crash", [50]);
			const ending = pool.end();
			await expect(crashing).rejects.toThrow(/exited with code 3 during crash/);
			await ending;
			expect(onFallback).not.toHaveBeenCalled();
		});

		it("rejects a missing export on a thread", async () => {
			const pool = createThreadPool({ max: 1 });
			await expect(pool.run(TARGET, "missing", [])).rejects.toThrow(
				/has no export named missing/
			);
			await pool.end();
		});

		it("queues a loader job behind a plain call on the last thread", async () => {
			const pool = createThreadPool({ max: 1 });
			const plain = pool.run(TARGET, "sleep", [50]);
			const loader = pool.runJob(TARGET, "rpcAdd", [2, 3], {
				rpc: (method, args) =>
					method === "add"
						? /** @type {number} */ (args[0]) + /** @type {number} */ (args[1])
						: undefined
			});
			expect(await plain).toBe(50);
			expect(await loader).toBe(5);
			await pool.end();
		});

		it("runs calls with the same key on one thread", async () => {
			const pool = createThreadPool({ max: 3 });
			/** @type {Promise<CloneableValue>[]} */
			const keyed = [];
			for (let i = 0; i < 6; i++) {
				keyed.push(pool.runJob(TARGET, "infoAfter", [20], { key: "a" }));
			}
			const infos = /** @type {{ threadId: number }[]} */ (
				await Promise.all(keyed)
			);
			expect(new Set(infos.map((info) => info.threadId)).size).toBe(1);
			// unkeyed calls still spread over the pool, the keyed thread included
			/** @type {Promise<CloneableValue>[]} */
			const burst = [];
			for (let i = 0; i < 3; i++)
				burst.push(pool.run(TARGET, "infoAfter", [50]));
			const spread = /** @type {{ threadId: number }[]} */ (
				await Promise.all(burst)
			);
			expect(new Set(spread.map((info) => info.threadId)).size).toBe(3);
			await pool.end();
		});

		it.each([
			{ warmup: false, key: "b" },
			{ warmup: true, key: "b" },
			{ warmup: false, key: undefined },
			{ warmup: true, key: undefined }
		])(
			"dispatches key $key past a busy keyed thread with warmup $warmup",
			async ({ warmup, key }) => {
				const pool = createThreadPool({ max: 2 });
				const buffer = new SharedArrayBuffer(8);
				const flags = new Int32Array(buffer);
				/** @type {Promise<CloneableValue>[]} */
				const calls = [];
				try {
					if (warmup) await pool.warmup([TARGET], 2);
					const first = pool.runJob(TARGET, "waitForSignal", [flags], {
						key: "a"
					});
					calls.push(first);
					await waitFor(() => Atomics.load(flags, 0) === 1);
					const second = pool.runJob(TARGET, "info", [], { key: "a" });
					const other = pool.runJob(TARGET, "info", [], { key });
					calls.push(second, other);
					expect(pool.stats).toMatchObject({
						workers: 2,
						running: 2,
						queued: 1
					});
					const otherInfo = await other;
					Atomics.store(flags, 1, 1);
					const firstInfo = await first;
					expect(await second).toEqual(firstInfo);
					expect(otherInfo).not.toEqual(firstInfo);
				} finally {
					Atomics.store(flags, 1, 1);
					const settled = Promise.all(
						calls.map((call) => call.catch(() => {}))
					);
					await pool.end();
					await settled;
				}
			}
		);

		it.each([false, true])(
			"keeps shared and bound calls in order with shared first %s",
			async (sharedFirst) => {
				const pool = createThreadPool({ max: 1 });
				const flags = new Int32Array(new SharedArrayBuffer(8));
				const first = pool.runJob(TARGET, "waitForSignal", [flags], {
					key: "a"
				});
				/** @type {string[]} */
				const events = [];
				const order = sharedFirst ? ["shared", "bound"] : ["bound", "shared"];
				const calls = order.map((name) =>
					pool
						.runJob(TARGET, "info", [], {
							key: name === "bound" ? "a" : undefined
						})
						.then(() => events.push(name))
				);
				Atomics.store(flags, 1, 1);
				await Promise.all([first, ...calls]);
				expect(events).toEqual(order);
			}
		);

		it.each([
			{ crash: false, shared: false },
			{ crash: false, shared: true },
			{ crash: true, shared: false },
			{ crash: true, shared: true }
		])(
			"restores bound calls after exit with crash $crash and shared calls $shared",
			async ({ crash, shared }) => {
				const pool = createThreadPool({ max: 1 });
				const flags = new Int32Array(new SharedArrayBuffer(12));
				/** @type {string[]} */
				const events = [];
				const first = pool
					.runJob(
						TARGET,
						crash ? "crashAfterSignal" : "waitForSignal",
						[flags],
						{ key: "a" }
					)
					.then(() => events.push("first"));
				const order = shared
					? ["bound-1", "bound-2", "shared-1", "shared-2"]
					: ["bound-1", "bound-2"];
				const calls = order.map((name) =>
					pool
						.runJob(TARGET, "info", [], {
							key: name.startsWith("bound") ? "a" : undefined
						})
						.then(() => events.push(name))
				);
				expect(pool.stats.queued).toBe(order.length);
				const released = crash ? Promise.resolve() : pool.release();
				Atomics.store(flags, 1, 1);
				await Promise.all([first, ...calls, released]);
				expect(events).toEqual(
					crash ? [...order, "first"] : ["first", ...order]
				);
				expect(pool.stats).toMatchObject({
					queued: 0,
					spawned: 2,
					crashed: crash ? 1 : 0
				});
			}
		);

		it("does not pack a later loader ahead of an older bound call", async () => {
			const pool = createThreadPool({ max: 1 });
			const flags = new Int32Array(new SharedArrayBuffer(8));
			/** @type {string[]} */
			const events = [];
			const first = pool
				.runJob(TARGET, "loaderWaitForSignal", [flags], {
					key: "a",
					rpc: () => undefined
				})
				.then(() => events.push("first"));
			const bound = pool
				.runJob(TARGET, "info", [], { key: "a" })
				.then(() => events.push("bound"));
			const loader = pool
				.runJob(TARGET, "rpcAdd", [1, 2], { rpc: () => 3 })
				.then(() => events.push("loader"));
			try {
				expect(pool.stats).toMatchObject({ running: 1, queued: 2 });
			} finally {
				Atomics.store(flags, 1, 1);
				await Promise.all([first, bound, loader]);
			}
			expect(events).toEqual(["first", "bound", "loader"]);
		});

		it("runs an earlier queued loader before a later bound call", async () => {
			const pool = createThreadPool({ max: 1 });
			const firstFlags = new Int32Array(new SharedArrayBuffer(8));
			const loaderFlags = new Int32Array(new SharedArrayBuffer(8));
			const boundFlags = new Int32Array(new SharedArrayBuffer(8));
			const first = pool.runJob(TARGET, "loaderWaitForSignal", [firstFlags], {
				key: "a",
				parallelJobs: 1,
				rpc: () => undefined
			});
			const loader = pool.runJob(TARGET, "loaderWaitForSignal", [loaderFlags], {
				parallelJobs: 1,
				rpc: () => undefined
			});
			const bound = pool.runJob(TARGET, "waitForSignal", [boundFlags], {
				key: "a"
			});
			try {
				expect(pool.stats).toMatchObject({ running: 1, queued: 2 });
				Atomics.store(firstFlags, 1, 1);
				const firstInfo = await first;
				await waitFor(() => Atomics.load(loaderFlags, 0) === 1);
				expect(Atomics.load(boundFlags, 0)).toBe(0);
				expect(pool.stats).toMatchObject({ running: 1, queued: 1 });
				Atomics.store(loaderFlags, 1, 1);
				expect(await loader).toEqual(firstInfo);
				Atomics.store(boundFlags, 1, 1);
				expect(await bound).toEqual(firstInfo);
			} finally {
				for (const flags of [firstFlags, loaderFlags, boundFlags])
					Atomics.store(flags, 1, 1);
				const settled = Promise.all(
					[first, loader, bound].map((call) => call.catch(() => {}))
				);
				await pool.end();
				await settled;
			}
		});

		it.each([false, true])(
			"keeps different bound keys on one worker in order with crash %s",
			async (crash) => {
				const pool = createThreadPool({ max: 1 });
				const original = await pool.runJob(TARGET, "info", [], { key: "a" });
				for (const key of ["b", "c"]) {
					expect(await pool.runJob(TARGET, "info", [], { key })).toEqual(
						original
					);
				}
				const flags = new Int32Array(new SharedArrayBuffer(12));
				/** @type {string[]} */
				const events = [];
				const first = pool
					.runJob(
						TARGET,
						crash ? "crashAfterSignal" : "waitForSignal",
						[flags],
						{ key: "a" }
					)
					.then((info) => {
						events.push("a");
						return info;
					});
				const calls = [
					first,
					...["b", "c"].map((key) =>
						pool.runJob(TARGET, "info", [], { key }).then((info) => {
							events.push(key);
							return info;
						})
					)
				];
				try {
					expect(pool._workerQueues.size).toBe(1);
					expect(pool._keys.size).toBe(3);
					for (const [worker, queue] of pool._workerQueues) {
						expect(worker.keys.size).toBe(3);
						expect(queue.queue.length).toBe(1);
					}
					expect(pool.stats).toMatchObject({ running: 1, queued: 2 });
					Atomics.store(flags, 1, 1);
					const [firstInfo, infoB, infoC] = await Promise.all(calls);
					expect(infoB).toEqual(infoC);
					expect(firstInfo).toEqual(infoB);
					if (crash) expect(infoB).not.toEqual(original);
					else expect(infoB).toEqual(original);
					expect(events).toEqual(crash ? ["b", "c", "a"] : ["a", "b", "c"]);
					expect(pool._keys.size).toBe(3);
					expect(pool._workerQueues.size).toBe(0);
					expect(pool.stats).toMatchObject({
						queued: 0,
						spawned: crash ? 2 : 1,
						crashed: crash ? 1 : 0
					});
				} finally {
					Atomics.store(flags, 1, 1);
					const settled = Promise.all(
						calls.map((call) => call.catch(() => {}))
					);
					await pool.end();
					await settled;
				}
			}
		);

		it("dispatches the ready bound head while another bound queue still waits", async () => {
			const pool = createThreadPool({ max: 2 });
			const flagsA = new Int32Array(new SharedArrayBuffer(8));
			const flagsB = new Int32Array(new SharedArrayBuffer(8));
			const firstA = pool.runJob(TARGET, "waitForSignal", [flagsA], {
				key: "a"
			});
			const firstB = pool.runJob(TARGET, "waitForSignal", [flagsB], {
				key: "b"
			});
			const secondA = pool.runJob(TARGET, "info", [], { key: "a" });
			const secondB = pool.runJob(TARGET, "info", [], { key: "b" });
			try {
				expect(pool.stats.queued).toBe(2);
				Atomics.store(flagsA, 1, 1);
				expect(await secondA).toEqual(await firstA);
				expect(pool.stats).toMatchObject({ running: 1, queued: 1 });
				Atomics.store(flagsB, 1, 1);
				expect(await secondB).toEqual(await firstB);
			} finally {
				Atomics.store(flagsA, 1, 1);
				Atomics.store(flagsB, 1, 1);
				const settled = Promise.all(
					[firstA, firstB, secondA, secondB].map((call) => call.catch(() => {}))
				);
				await pool.end();
				await settled;
			}
		});

		it("rejects every bound queue entry when ending", async () => {
			const pool = createThreadPool({ max: 1 });
			const flags = new Int32Array(new SharedArrayBuffer(8));
			const first = pool.runJob(TARGET, "waitForSignal", [flags], {
				key: "a"
			});
			const calls = [1, 2, 3].map(() =>
				pool.runJob(TARGET, "info", [], { key: "a" })
			);
			const rejected = Promise.all(
				calls.map((call) =>
					expect(call).rejects.toThrow("The worker pool is ending")
				)
			);
			try {
				await waitFor(() => Atomics.load(flags, 0) === 1);
				expect(pool.stats.queued).toBe(3);
				const ending = pool.end();
				await rejected;
				Atomics.store(flags, 1, 1);
				await Promise.all([ending, first]);
				expect(pool.stats).toMatchObject({ workers: 0, queued: 0, running: 0 });
			} finally {
				Atomics.store(flags, 1, 1);
				const settled = Promise.all(
					[first, rejected].map((call) => call.catch(() => {}))
				);
				await pool.end();
				await settled;
			}
		});

		it("rejects shared and bound queues together when ending", async () => {
			const pool = createThreadPool({ max: 1 });
			const flags = new Int32Array(new SharedArrayBuffer(8));
			const first = pool.runJob(TARGET, "waitForSignal", [flags], { key: "a" });
			const calls = [
				pool.runJob(TARGET, "info", [], { key: "a" }),
				pool.run(TARGET, "info", []),
				pool.run(TARGET, "info", [])
			];
			const rejected = Promise.all(
				calls.map((call) =>
					expect(call).rejects.toThrow("The worker pool is ending")
				)
			);
			try {
				await waitFor(() => Atomics.load(flags, 0) === 1);
				expect(pool._workerQueues.size).toBe(1);
				expect(pool._pending).toBeDefined();
				expect(pool._queue.length).toBe(1);
				expect(pool.stats).toMatchObject({ running: 1, queued: 3 });
				const ending = pool.end();
				await rejected;
				expect(pool.stats.queued).toBe(0);
				expect(pool._workerQueues.size).toBe(0);
				Atomics.store(flags, 1, 1);
				await first;
				await ending;
				expect(pool.stats).toMatchObject({ workers: 0, running: 0, queued: 0 });
			} finally {
				Atomics.store(flags, 1, 1);
				const settled = Promise.all(
					[first, rejected].map((call) => call.catch(() => {}))
				);
				await pool.end();
				await settled;
			}
		});

		it("binds calls queued before their key first runs to the same thread", async () => {
			const pool = createThreadPool({ max: 2 });
			const occupied = new Int32Array(new SharedArrayBuffer(8));
			const keyed = new Int32Array(new SharedArrayBuffer(8));
			const busy = [
				pool.run(TARGET, "waitForSignal", [occupied]),
				pool.run(TARGET, "waitForSignal", [occupied])
			];
			const first = pool.runJob(TARGET, "waitForSignal", [keyed], {
				key: "a"
			});
			const second = pool.runJob(TARGET, "info", [], { key: "a" });
			try {
				Atomics.store(occupied, 1, 1);
				await Promise.all(busy);
				await waitFor(() => Atomics.load(keyed, 0) === 1);
				expect(pool.stats).toMatchObject({ running: 1, queued: 1 });
				Atomics.store(keyed, 1, 1);
				expect(await second).toEqual(await first);
			} finally {
				Atomics.store(keyed, 1, 1);
				const settled = Promise.all(
					[first, second].map((call) => call.catch(() => {}))
				);
				await pool.end();
				await settled;
			}
		});

		it("runs a keyed call from the main-thread handler of a job with its key", async () => {
			const pool = createThreadPool({ max: 2 });
			const value = await pool.runJob(TARGET, "rpcAdd", [2, 3], {
				key: "a",
				rpc: (method, args) => pool.runJob(TARGET, method, args, { key: "a" })
			});
			expect(value).toBe(5);
			await pool.end();
		});

		it("rejects a call whose key function throws", async () => {
			const pool = createThreadPool({ max: 1 });
			const worker = new Worker(pool, TARGET, {
				computeWorkerKey: () => {
					throw new Error("no key");
				}
			});
			/** @type {Promise<CloneableValue> | undefined} */
			let result;
			expect(() => {
				result = worker.run("add", 1, 2);
			}).not.toThrow();
			await expect(result).rejects.toThrow("no key");
			await pool.end();
		});

		it("binds a key to another thread once its thread exits", async () => {
			const pool = createThreadPool({ max: 1 });
			const first = /** @type {{ threadId: number }} */ (
				await pool.runJob(TARGET, "info", [], { key: "a" })
			);
			await pool.release();
			const second = /** @type {{ threadId: number }} */ (
				await pool.runJob(TARGET, "info", [], { key: "a" })
			);
			expect(second.threadId).not.toBe(first.threadId);
			expect(await pool.runJob(TARGET, "info", [], { key: "a" })).toEqual(
				second
			);
			await pool.end();
		});

		it("keeps a keyed thread from being replaced for another module", async () => {
			const pool = createThreadPool({ max: 1 });
			const first = /** @type {{ threadId: number }} */ (
				await pool.runJob(TARGET, "info", [], { key: "a" })
			);
			for (let i = 0; i < 10; i++) await pool.run(TARGET, "add", [1, i]);
			// a thread worn by one module is normally replaced for another one
			await pool.run(OTHER, "info", []);
			expect(await pool.runJob(TARGET, "info", [], { key: "a" })).toEqual(
				first
			);
			expect(pool.stats.spawned).toBe(1);
			await pool.end();
		});

		/**
		 * @param {WorkerPool} pool the pool
		 * @param {number} count jobs to run at once
		 * @param {string} method the fixture method
		 * @param {CloneableValue[]} args its arguments
		 * @returns {Promise<Map<number, number>>} jobs per thread id
		 */
		const runLoaderJobs = async (pool, count, method, args) => {
			/** @type {Promise<CloneableValue>[]} */
			const jobs = [];
			for (let i = 0; i < count; i++) {
				jobs.push(pool.runJob(TARGET, method, args, { rpc: () => undefined }));
			}
			/** @type {Map<number, number>} */
			const perThread = new Map();
			for (const info of await Promise.all(jobs)) {
				const { threadId } = /** @type {{ threadId: number }} */ (info);
				perThread.set(threadId, (perThread.get(threadId) || 0) + 1);
			}
			return perThread;
		};

		it("keeps a few cheap loader jobs on one thread", async () => {
			// A frozen clock times every job and the thread start as instant, so
			// a slow or loaded machine can't make the jobs look costly
			const now = Date.now();
			const clock = jest.spyOn(Date, "now").mockReturnValue(now);
			const pool = createThreadPool({ max: 4 });
			try {
				const perThread = await runLoaderJobs(pool, 12, "info", []);
				// Another thread would cost more to start than the jobs take
				expect(perThread.size).toBe(1);
				expect(pool.stats.spawned).toBe(1);
			} finally {
				clock.mockRestore();
				await pool.end();
			}
		});

		it("packs a loader job into a running thread when growth is refused", async () => {
			// Too few jobs for another thread to pay for itself keep the pool
			// below `max`, where loader jobs use a running thread's capacity.
			const pool = createThreadPool({ max: 4, loaderParallelJobs: 2 });
			const flags = [0, 1, 2].map(
				() => new Int32Array(new SharedArrayBuffer(8))
			);
			const jobs = flags.map((flag) =>
				pool.runJob(TARGET, "loaderWaitForSignal", [flag], {
					rpc: () => undefined
				})
			);
			try {
				// One thread starts; the second job packs beside it up to
				// `loaderParallelJobs`; the third waits.
				expect(pool.stats).toMatchObject({
					workers: 1,
					running: 2,
					queued: 1
				});
				for (const flag of flags) Atomics.store(flag, 1, 1);
				await Promise.all(jobs);
			} finally {
				for (const flag of flags) Atomics.store(flag, 1, 1);
				const settled = Promise.all(jobs.map((call) => call.catch(() => {})));
				await pool.end();
				await settled;
			}
		});

		it("sends a job to the idle thread that loaded its affinity", async () => {
			const pool = createThreadPool({ max: 2 });
			/**
			 * @param {string} loader affinity
			 * @returns {Promise<number>} the thread that ran the job
			 */
			const runOn = async (loader) => {
				const info = await pool.runJob(TARGET, "busyInfo", [20], {
					affinity: [loader]
				});
				return /** @type {{ threadId: number }} */ (info).threadId;
			};
			try {
				// both at once, so each starts its own thread
				const [x, y] = await Promise.all([runOn("x"), runOn("y")]);
				expect(x).not.toBe(y);
				for (let i = 0; i < 3; i++) {
					expect(await runOn("y")).toBe(y);
					expect(await runOn("x")).toBe(x);
				}
				expect(pool.stats.spawned).toBe(2);
			} finally {
				await pool.end();
			}
		});

		it("queues a loader job on a thread that is still preloading", async () => {
			const pool = createThreadPool({ max: 4 });
			const warm = pool.warmup([TARGET], 1);
			const perThread = await runLoaderJobs(pool, 4, "info", []);
			await warm;
			expect(perThread.size).toBe(1);
			expect(pool.stats.spawned).toBe(1);
			await pool.end();
		});

		itWithResourceLimits("gives threads a small young generation", async () => {
			const pool = createThreadPool({ max: 1 });
			try {
				const size = /** @type {number} */ (
					await pool.run(TARGET, "youngGenerationMB", [])
				);
				expect(size).toBe(8);
			} finally {
				await pool.end();
			}
		});

		it("times a loader job queued on a busy thread by what it ran", async () => {
			const pool = createThreadPool({ max: 1 });
			try {
				await runLoaderJobs(pool, 1, "info", []);
				// 10 jobs of 30ms queue on the one thread: the last waits ~270ms
				await runLoaderJobs(pool, 10, "busyInfo", [30]);
				const { job } = pool._loaderTimings;
				expect(job).toBeGreaterThanOrEqual(25);
				expect(job).toBeLessThan(100);
			} finally {
				await pool.end();
			}
		});

		it("grows the pool when loader jobs outweigh a thread's warm-up", async () => {
			const pool = createThreadPool({ max: 4 });
			const perThread = await runLoaderJobs(pool, 60, "busyInfo", [40]);
			expect(perThread.size).toBeGreaterThan(1);
			await pool.end();
		});

		it("rejects a non-Error throw the same way inline and on a thread", async () => {
			const inline = createPool({ max: 0 });
			const remote = createThreadPool();
			const inlineError = await inline
				.run(TARGET, "throwPlain", [])
				.catch((/** @type {Error} */ error) => error);
			const remoteError = await remote
				.run(TARGET, "throwPlain", [])
				.catch((/** @type {Error} */ error) => error);
			for (const error of [inlineError, remoteError]) {
				const plain = /** @type {Error & { code?: number }} */ (error);
				expect(plain).toBeInstanceOf(Error);
				expect(plain.message).toBe("plain");
				expect(plain.name).toBe("Error");
				expect(plain.code).toBe(7);
			}
			await inline.end();
			await remote.end();
		});

		it("rejects warmup while ending or when a module cannot load", async () => {
			const pool = createThreadPool({ max: 1 });
			const ending = pool.end();
			await expect(pool.warmup([TARGET])).rejects.toThrow(
				/The worker pool is ending/
			);
			await ending;

			const failing = createThreadPool({ max: 1 });
			await expect(
				failing.warmup([path.join(__dirname, "./WorkerPool/missing.js")])
			).rejects.toThrow(/Cannot find module/);
			await failing.end();
		});

		it("treats a non-finite warmup count as the pool max", async () => {
			const pool = createThreadPool({ max: 2 });
			await pool.warmup([TARGET], NaN);
			expect(pool.stats.workers).toBe(2);
			await pool.end();
		});

		it("spawns a replacement while workers are exiting", async () => {
			const pool = createThreadPool({ max: 1 });
			await pool.warmup([TARGET], 1);
			const releasing = pool.release();
			await pool.warmup([TARGET], 1);
			await releasing;
			expect(pool.stats.workers).toBe(1);
			await pool.end();
		});

		it("rejects queued calls when ending", async () => {
			const pool = createThreadPool({ max: 1 });
			await pool.warmup([TARGET], 1);
			const running = pool.run(TARGET, "sleep", [50]);
			const queued = pool.run(TARGET, "add", [1, 2]);
			const ending = pool.end();
			await expect(queued).rejects.toThrow(/The worker pool is ending/);
			await ending;
			expect(await running).toBe(50);
		});

		it("ends gracefully or forcefully", async () => {
			const pool = createThreadPool({ max: 1 });
			await pool.warmup([TARGET], 1);
			const running = pool.run(TARGET, "sleep", [50]);
			await pool.end();
			expect(await running).toBe(50);
			expect(pool.stats.workers).toBe(0);
			expect(pool.end()).toBe(pool.end());

			const force = createThreadPool({ max: 1 });
			const blocked = force.run(TARGET, "sleep", [5000]);
			await force.end({ force: true });
			await expect(blocked).rejects.toThrow(
				/exited with code \d+ during sleep/
			);
		});

		it("rejects a call when a thread cannot start", async () => {
			const pool = createThreadPool({ max: 1 });
			pool._spawn = () => {
				throw new Error("cannot start");
			};
			await expect(pool.run(TARGET, "add", [1, 2])).rejects.toThrow(
				"cannot start"
			);
		});

		it("replaces a thread that reports an error", async () => {
			const pool = createThreadPool({ max: 1 });
			await pool.warmup([TARGET], 1);
			/**
			 * @param {string} event the thread's event
			 * @returns {Promise<void>} settled once the pool dropped the thread
			 */
			const report = async (event) => {
				const [worker] = pool._workers;
				/** @type {Promise<number>} */
				const exited = new Promise((resolve) => {
					worker.thread.once("exit", resolve);
				});
				worker.thread.emit(event, new Error(event));
				await exited;
				expect(pool._workers.has(worker)).toBe(false);
			};
			await report("messageerror");
			expect(await pool.run(TARGET, "add", [1, 2])).toBe(3);
			await report("error");
			expect(await pool.run(TARGET, "add", [1, 2])).toBe(3);
		});

		it("answers an rpc call whose result cannot be cloned with an error", async () => {
			const pool = createThreadPool({ max: 1 });
			await expect(
				pool.runJob(TARGET, "rpcAdd", [2, 3], {
					// @ts-expect-error a function cannot be cloned
					rpc: () => () => {}
				})
			).rejects.toThrow(/could not be cloned|can not be cloned/);
		});

		describe("calls from a thread with no job", () => {
			/**
			 * @returns {Promise<{ pool: WorkerPool, worker: import("../../lib/worker/WorkerPool").PoolWorker, posted: CloneableValue[][] }>} a pool, its thread and what the pool posted to it
			 */
			const createIdle = async () => {
				const pool = createThreadPool({ max: 1 });
				await pool.warmup([TARGET], 1);
				const [worker] = pool._workers;
				/** @type {CloneableValue[][]} */
				const posted = [];
				const postMessage = worker.thread.postMessage.bind(worker.thread);
				worker.thread.postMessage = (
					/** @type {CloneableValue[]} */ message
				) => {
					posted.push(message);
					postMessage(message);
				};
				return { pool, worker, posted };
			};

			/**
			 * @param {SharedArrayBuffer} buffer the answer buffer
			 * @returns {CloneableValue[]} the decoded answer
			 */
			const readSync = (buffer) => {
				const v8 = require("v8");
				const {
					SYNC_HEADER_BYTES,
					SYNC_LENGTH,
					SYNC_READY,
					SYNC_STATE
				} = require("../../lib/worker/protocol");

				const header = new Int32Array(buffer, 0, 2);
				expect(Atomics.load(header, SYNC_STATE)).toBe(SYNC_READY);
				return v8.deserialize(
					Buffer.from(
						new Uint8Array(buffer, SYNC_HEADER_BYTES, header[SYNC_LENGTH])
					)
				);
			};

			it("answers an rpc call with an error", async () => {
				const {
					CHILD_MESSAGE_RPC_RESULT
				} = require("../../lib/worker/protocol");
				const { pool, worker, posted } = await createIdle();

				pool._answer(worker, [PARENT_MESSAGE_RPC, 99, 5, "add", [1, 2]]);
				expect(posted).toHaveLength(1);
				expect(posted[0].slice(0, 4)).toEqual([
					CHILD_MESSAGE_RPC_RESULT,
					99,
					5,
					false
				]);
				expect(posted[0][5]).toBe("No call in flight");
				// a fire-and-forget call has no one to answer
				pool._answer(worker, [PARENT_MESSAGE_RPC, 99, 0, "add", [1, 2]]);
				expect(posted).toHaveLength(1);
			});

			it("answers a synchronous call with an error", async () => {
				const {
					PARENT_MESSAGE_RPC_SYNC
				} = require("../../lib/worker/protocol");
				const { pool, worker } = await createIdle();

				const call = new SharedArrayBuffer(1024);
				pool._answerSync(worker, [
					PARENT_MESSAGE_RPC_SYNC,
					99,
					call,
					"add",
					[]
				]);
				expect(readSync(call).slice(0, 1)).toEqual([false]);
				expect(readSync(call)[2]).toBe("No call in flight");

				const again = new SharedArrayBuffer(1024);
				pool._answerSync(worker, [
					PARENT_MESSAGE_RPC_SYNC,
					99,
					again,
					null,
					null
				]);
				expect(readSync(again)[2]).toBe("No synchronous answer is pending");
			});
		});
	});

	describeThreads("WorkerChild", () => {
		/**
		 * @typedef {import("../../lib/worker/WorkerChild")} WorkerChild
		 * @typedef {import("worker_threads").MessagePort} MessagePort
		 * @typedef {import("../../lib/worker/protocol").WorkerToMainMessage} WorkerToMainMessage
		 * @typedef {import("../../lib/worker/protocol").RpcMessage} RpcMessage
		 * @typedef {import("../../lib/worker/protocol").ErrorResponseMessage} ErrorResponseMessage
		 */

		/**
		 * @returns {{ child: WorkerChild, port2: MessagePort, next: () => Promise<WorkerToMainMessage> }} a started child
		 */
		const createChild = () => {
			const { MessageChannel } = require("worker_threads");
			const WorkerChild = require("../../lib/worker/WorkerChild");
			const { port1, port2 } = new MessageChannel();
			/** @type {WorkerToMainMessage[]} */
			const received = [];
			/** @type {((message: WorkerToMainMessage) => void)[]} */
			const waiting = [];
			port2.on("message", (/** @type {WorkerToMainMessage} */ message) => {
				const resolve = waiting.shift();
				if (resolve) resolve(message);
				else received.push(message);
			});
			/**
			 * @returns {Promise<WorkerToMainMessage>} the next message
			 */
			const next = () =>
				received.length > 0
					? Promise.resolve(
							/** @type {WorkerToMainMessage} */ (received.shift())
						)
					: new Promise((resolve) => {
							waiting.push(resolve);
						});

			const child = new WorkerChild(port1, 7);
			child.start();
			return { child, port2, next };
		};

		/**
		 * @param {MessagePort} port2 the main side of the port
		 * @returns {Promise<void>} settled when the port closed
		 */
		const closed = (port2) =>
			new Promise((resolve) => {
				port2.once("close", resolve);
			});

		it("keeps the documented numeric tags", () => {
			expect([
				CHILD_MESSAGE_CALL,
				CHILD_MESSAGE_END,
				CHILD_MESSAGE_PRELOAD,
				CHILD_MESSAGE_RPC_RESULT,
				PARENT_MESSAGE_OK,
				PARENT_MESSAGE_CLIENT_ERROR,
				PARENT_MESSAGE_PRELOADED,
				PARENT_MESSAGE_RPC
			]).toEqual([1, 2, 3, 4, 0, 1, 2, 3]);
		});

		it("answers preload and call messages over a port", async () => {
			const { port2, next } = createChild();

			port2.postMessage([CHILD_MESSAGE_PRELOAD, 1, [TARGET]]);
			expect(await next()).toEqual([PARENT_MESSAGE_PRELOADED, 1, true]);
			port2.postMessage([CHILD_MESSAGE_CALL, 2, TARGET, "add", [1, 2], false]);
			expect(await next()).toEqual([PARENT_MESSAGE_OK, 2, 3]);
			port2.postMessage([CHILD_MESSAGE_END]);
			await closed(port2);
		});

		it("posts public and deferred results with their transfer lists", async () => {
			const { transfer } = require("../../lib/worker/transfer");
			const DeferredTransferResult = require("../../lib/worker/DeferredTransferResult");
			const { child, port2, next } = createChild();
			const input = new Uint8Array([7]);
			const owned = new Uint8Array([8]);
			let preparations = 0;
			/** @returns {import("../../lib/worker/transfer").PreparedTransfer<CloneableValue>} prepared bytes */
			const prepare = () => {
				preparations++;
				return { value: owned, transferList: [owned.buffer] };
			};
			const load = jest.spyOn(child, "load").mockResolvedValue({
				exports: {
					publicResult: () => transfer(input, [input.buffer]),
					deferredResult: () =>
						new DeferredTransferResult(
							/** @type {CloneableValue} */ (input),
							prepare
						),
					failedResult: () => {
						throw new Error("job failed");
					}
				}
			});
			const send = jest.spyOn(child.port, "postMessage");
			try {
				for (const method of ["publicResult", "deferredResult"]) {
					await child.receive([
						CHILD_MESSAGE_CALL,
						2,
						TARGET,
						method,
						[],
						false
					]);
					const message = await next();
					expect(message[0]).toBe(PARENT_MESSAGE_OK);
					expect(message[2]).toEqual(
						new Uint8Array([method === "publicResult" ? 7 : 8])
					);
				}
				expect(input.byteLength).toBe(0);
				expect(owned.byteLength).toBe(0);
				expect(preparations).toBe(1);
				await child.receive([
					CHILD_MESSAGE_CALL,
					3,
					TARGET,
					"failedResult",
					[],
					false
				]);
				expect((await next())[0]).toBe(PARENT_MESSAGE_CLIENT_ERROR);
				expect(send.mock.calls[2]).toHaveLength(1);
			} finally {
				load.mockRestore();
				send.mockRestore();
				child.close();
				port2.close();
			}
		});

		it("routes rpc calls to the main thread", async () => {
			const { port2, next } = createChild();

			port2.postMessage([
				CHILD_MESSAGE_CALL,
				2,
				TARGET,
				"rpcAdd",
				[2, 3],
				true
			]);
			const rpc = /** @type {RpcMessage} */ (await next());
			expect(rpc[0]).toBe(PARENT_MESSAGE_RPC);
			expect(rpc[1]).toBe(2);
			expect(rpc[3]).toBe("add");
			expect(rpc[4]).toEqual([2, 3]);
			port2.postMessage([CHILD_MESSAGE_RPC_RESULT, 2, rpc[2], true, 5]);
			expect(await next()).toEqual([PARENT_MESSAGE_OK, 2, 5]);
			port2.postMessage([CHILD_MESSAGE_END]);
			await closed(port2);
		});

		it("routes a no-wait rpc with call id zero", async () => {
			const { port2, next } = createChild();

			port2.postMessage([
				CHILD_MESSAGE_CALL,
				2,
				TARGET,
				"rpcNoWaitOk",
				[],
				true
			]);
			expect(await next()).toEqual([PARENT_MESSAGE_RPC, 2, 0, "noWait", [1]]);
			expect(await next()).toEqual([PARENT_MESSAGE_OK, 2, "done"]);
			port2.postMessage([CHILD_MESSAGE_END]);
			await closed(port2);
		});

		it("rejects malformed parent messages", async () => {
			const { child, port2 } = createChild();

			await expect(
				// @ts-expect-error null instead of a message, on purpose
				child.receive(null)
			).rejects.toThrow("Unexpected request");
			await expect(
				// @ts-expect-error an unknown message type, on purpose
				child.receive([999])
			).rejects.toThrow(/Unexpected request/);
			child.close();
			port2.close();
		});

		it("drops a pending rpc when its arguments cannot be cloned", async () => {
			const { child, port2, next } = createChild();

			port2.postMessage([
				CHILD_MESSAGE_CALL,
				2,
				TARGET,
				"rpcCloneFail",
				[],
				true
			]);
			const response = /** @type {ErrorResponseMessage} */ (await next());
			expect(child._rpc.size).toBe(0);
			port2.postMessage([CHILD_MESSAGE_END]);
			await closed(port2);
			expect(response[0]).toBe(PARENT_MESSAGE_CLIENT_ERROR);
			expect(response[1]).toBe(2);
			expect(typeof response[2]).toBe("string");
			expect(response[3]).toMatch(/could not be cloned|can not be cloned/);
			expect(typeof response[4]).toBe("string");
			expect(response[4]).toContain("\n");
		});

		it("does not throw from a fire-and-forget rpc with cloned arguments", async () => {
			const { child, port2, next } = createChild();

			port2.postMessage([
				CHILD_MESSAGE_CALL,
				2,
				TARGET,
				"rpcNoWaitCloneFail",
				[],
				true
			]);
			expect(await next()).toEqual([PARENT_MESSAGE_OK, 2, "sent"]);
			expect(child._rpc.size).toBe(0);
			port2.postMessage([CHILD_MESSAGE_END]);
			await closed(port2);
		});

		it("rejects pending rpc calls when the job finishes", async () => {
			const { child, port2, next } = createChild();

			port2.postMessage([
				CHILD_MESSAGE_CALL,
				2,
				TARGET,
				"rpcPending",
				[],
				true
			]);
			const rpc = /** @type {RpcMessage} */ (await next());
			expect(rpc[0]).toBe(PARENT_MESSAGE_RPC);
			expect(rpc[1]).toBe(2);
			expect(await next()).toEqual([PARENT_MESSAGE_OK, 2, "pending"]);
			expect(child._rpc.size).toBe(0);
			port2.postMessage([CHILD_MESSAGE_END]);
			await closed(port2);
		});

		it("rejects pending rpc calls when the port closes", async () => {
			const { child, port2, next } = createChild();

			port2.postMessage([CHILD_MESSAGE_CALL, 2, TARGET, "rpcHold", [], true]);
			const rpc = /** @type {RpcMessage} */ (await next());
			expect(rpc[0]).toBe(PARENT_MESSAGE_RPC);
			expect(rpc[1]).toBe(2);
			child.close();
			expect(child._rpc.size).toBe(0);
			await closed(port2);
		});

		it("reports a module that fails to preload", async () => {
			const { port2, next } = createChild();

			port2.postMessage([
				CHILD_MESSAGE_PRELOAD,
				1,
				[path.resolve(__dirname, "./WorkerPool/missing.js")]
			]);
			const preloaded = /** @type {CloneableValue[]} */ (await next());
			expect(preloaded.slice(0, 3)).toEqual([
				PARENT_MESSAGE_PRELOADED,
				1,
				false
			]);
			expect(preloaded[4]).toMatch(/Cannot find module/);
			port2.postMessage([CHILD_MESSAGE_END]);
			await closed(port2);
		});

		it("answers a call to a missing export with an error", async () => {
			const { port2, next } = createChild();

			port2.postMessage([CHILD_MESSAGE_CALL, 2, TARGET, "missing", [], false]);
			const response = /** @type {ErrorResponseMessage} */ (await next());
			expect(response[0]).toBe(PARENT_MESSAGE_CLIENT_ERROR);
			expect(response[3]).toBe(`${TARGET} has no export named missing`);
			port2.postMessage([CHILD_MESSAGE_END]);
			await closed(port2);
		});

		it("answers with an error when the result cannot be cloned", async () => {
			const { port2, next } = createChild();

			port2.postMessage([
				CHILD_MESSAGE_CALL,
				2,
				TARGET,
				"returnFunction",
				[],
				false
			]);
			const response = /** @type {ErrorResponseMessage} */ (await next());
			expect(response[0]).toBe(PARENT_MESSAGE_CLIENT_ERROR);
			expect(response[3]).toMatch(/could not be cloned|can not be cloned/);
			port2.postMessage([CHILD_MESSAGE_END]);
			await closed(port2);
		});

		it("rejects an rpc call the main thread failed", async () => {
			const { encodeError } = require("../../lib/worker/protocol");
			const { port2, next } = createChild();

			port2.postMessage([
				CHILD_MESSAGE_CALL,
				2,
				TARGET,
				"rpcAdd",
				[2, 3],
				true
			]);
			const rpc = /** @type {RpcMessage} */ (await next());
			port2.postMessage([
				CHILD_MESSAGE_RPC_RESULT,
				2,
				rpc[2],
				false,
				...encodeError(new TypeError("main failed"))
			]);
			const response = /** @type {ErrorResponseMessage} */ (await next());
			expect(response[0]).toBe(PARENT_MESSAGE_CLIENT_ERROR);
			expect(response[2]).toBe("TypeError");
			expect(response[3]).toBe("main failed");
			port2.postMessage([CHILD_MESSAGE_END]);
			await closed(port2);
		});

		it("ends the thread on a message it cannot handle", async () => {
			const { port2 } = createChild();
			/** @type {Error[]} */
			const thrown = [];
			const nextTick = process.nextTick;
			const spy = jest
				.spyOn(process, "nextTick")
				.mockImplementation((fn, ...args) =>
					nextTick(() => {
						try {
							fn(...args);
						} catch (error) {
							thrown.push(/** @type {Error} */ (error));
						}
					})
				);
			try {
				port2.postMessage([999]);
				while (thrown.length === 0) {
					await /** @type {Promise<void>} */ (
						new Promise((resolve) => {
							setTimeout(resolve, 5);
						})
					);
				}
			} finally {
				spy.mockRestore();
				port2.close();
			}
			expect(String(thrown[0])).toMatch(/Unexpected request.*999/);
		});

		describe("synchronous rpc", () => {
			/**
			 * A child whose port answers a synchronous call at once, as the main
			 * thread would: the call blocks until the answer is in the buffer.
			 * @param {(method: string, args: CloneableValue[]) => CloneableValue[]} answer the encoded answer for a call
			 * @returns {{ context: import("../../lib/worker/protocol").RpcContext, posted: CloneableValue[][] }} the job's context and the calls posted
			 */
			const createSyncChild = (answer) => {
				const v8 = require("v8");
				const WorkerChild = require("../../lib/worker/WorkerChild");
				const {
					PARENT_MESSAGE_RPC_SYNC,
					SYNC_HEADER_BYTES,
					SYNC_READY,
					SYNC_TOO_LARGE
				} = require("../../lib/worker/protocol");

				/** @type {CloneableValue[][]} */
				const posted = [];
				/** @type {Buffer | undefined} */
				let pending;
				const port = {
					on: () => {},
					/**
					 * @param {[number, number, SharedArrayBuffer, string | null, CloneableValue[] | null]} message the call
					 */
					postMessage: (message) => {
						expect(message[0]).toBe(PARENT_MESSAGE_RPC_SYNC);
						posted.push([message[1], message[3], message[4]]);
						const buffer = message[2];
						const header = new Int32Array(buffer, 0, 2);
						const bytes =
							message[3] === null
								? /** @type {Buffer} */ (pending)
								: v8.serialize(
										answer(
											message[3],
											/** @type {CloneableValue[]} */ (message[4])
										)
									);
						header[1] = bytes.length;
						if (bytes.length > buffer.byteLength - SYNC_HEADER_BYTES) {
							pending = bytes;
							Atomics.store(header, 0, SYNC_TOO_LARGE);
						} else {
							new Uint8Array(buffer, SYNC_HEADER_BYTES).set(bytes);
							Atomics.store(header, 0, SYNC_READY);
						}
					}
				};
				// @ts-expect-error a port answering synchronously, on purpose
				const child = new WorkerChild(port, 1);
				return { context: child._createContext(4), posted };
			};

			it("returns the main thread's answer", () => {
				const { context, posted } = createSyncChild((method, args) => [
					true,
					/** @type {number} */ (args[0]) + /** @type {number} */ (args[1])
				]);
				expect(context.callMainSync("add", [2, 3])).toBe(5);
				// the buffer is reused
				expect(context.callMainSync("add", [5, 1])).toBe(6);
				expect(posted).toEqual([
					[4, "add", [2, 3]],
					[4, "add", [5, 1]]
				]);
			});

			it("throws the main thread's error", () => {
				const { encodeError } = require("../../lib/worker/protocol");
				const { context } = createSyncChild(() => [
					false,
					...encodeError(new RangeError("main failed"))
				]);
				expect(() => context.callMainSync("fail", [])).toThrow(
					expect.objectContaining({
						name: "RangeError",
						message: "main failed"
					})
				);
			});

			it("asks again with a larger buffer for a large answer", () => {
				const size = 200 * 1024;
				const { context, posted } = createSyncChild(() => [
					true,
					"x".repeat(size)
				]);
				expect(
					/** @type {string} */ (context.callMainSync("large", [])).length
				).toBe(size);
				expect(posted).toEqual([
					[4, "large", []],
					[4, null, null]
				]);
			});
		});

		it("starts itself on a pool thread", () => {
			const { WORKER_DATA_KIND } = require("../../lib/worker/protocol");
			const on = jest.fn(
				/** @type {(this: void, event: string, listener: (...args: never[]) => void) => void} */
				(() => {})
			);
			const enableCompileCache = jest.fn(
				/** @type {(this: void) => never} */
				(
					() => {
						throw new Error("unwritable cache directory");
					}
				)
			);
			const env = process.env.NODE_COMPILE_CACHE;
			const disabled = process.env.NODE_DISABLE_COMPILE_CACHE;
			delete process.env.NODE_COMPILE_CACHE;
			delete process.env.NODE_DISABLE_COMPILE_CACHE;
			try {
				jest.isolateModules(() => {
					jest.doMock("worker_threads", () => ({
						parentPort: { on },
						workerData: { kind: WORKER_DATA_KIND, workerId: 3 }
					}));
					jest.doMock("module", () => ({ enableCompileCache }));
					require("../../lib/worker/WorkerChild");
				});
			} finally {
				jest.unmock("worker_threads");
				jest.unmock("module");
				if (env !== undefined) process.env.NODE_COMPILE_CACHE = env;
				if (disabled !== undefined) {
					process.env.NODE_DISABLE_COMPILE_CACHE = disabled;
				}
			}
			// a failing cache only costs the speed-up
			expect(enableCompileCache).toHaveBeenCalledTimes(1);
			expect(on).toHaveBeenCalledWith("message", expect.any(Function));
		});

		it("releases a port that cannot close, so its thread can exit", () => {
			const unref = jest.fn();
			const port = { on: () => {}, unref };
			const WorkerChild = require("../../lib/worker/WorkerChild");
			// @ts-expect-error a port without close, on purpose
			new WorkerChild(port, 1).close();
			expect(unref).toHaveBeenCalledTimes(1);
		});
	});

	describeThreads("reuse", () => {
		/** @typedef {Worker<{ info: () => { threadId: number } }>} InfoWorker */

		/**
		 * @param {number} ms milliseconds
		 * @returns {Promise<void>} settled after `ms`
		 */
		const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

		/**
		 * @param {import("../../lib/Compiler")} compiler the compiler
		 * @returns {Promise<void>} settled when the build finished
		 */
		const run = (compiler) =>
			new Promise((resolve, reject) => {
				compiler.run((err) => (err ? reject(err) : resolve()));
			});

		/**
		 * @param {import("../../lib/Compiler")} compiler the compiler
		 * @returns {Promise<void>} settled when the compiler closed
		 */
		const close = (compiler) =>
			new Promise((resolve, reject) => {
				compiler.close((err) => (err ? reject(err) : resolve()));
			});

		/**
		 * A compiler whose build calls two worker modules with a gap between them.
		 * @param {(compiler: import("../../lib/Compiler")) => Promise<void>} task runs in processAssets
		 * @returns {import("../../lib/Compiler")} the compiler
		 */
		const createCompiler = (task) => {
			const { createFsFromVolume, Volume } = require("memfs");
			const webpack =
				/** @type {typeof import("../../lib/webpack") & typeof import("webpack")} */ (
					require("webpack")
				);
			const compiler = webpack({
				entry: "data:text/javascript,1",
				experiments: { threads: { max: 1 } },
				plugins: [
					{
						apply(compiler) {
							compiler.hooks.thisCompilation.tap("test", (compilation) => {
								compilation.hooks.processAssets.tapPromise("test", () =>
									task(compiler)
								);
							});
						}
					}
				]
			});
			compiler.outputFileSystem =
				/** @type {import("../../").OutputFileSystem & import("memfs").IFs} */ (
					createFsFromVolume(new Volume())
				);
			return compiler;
		};

		it.each([
			{ max: 0, crash: false },
			{ max: 1, crash: false },
			{ max: 1, crash: true }
		])(
			"preserves buffers shared by views at max $max with crash $crash",
			async ({ max, crash }) => {
				const compiler = createCompiler(async (compiler) => {
					const worker = compiler.worker(TARGET);
					const buffer = new ArrayBuffer(16);
					const view = new Uint8Array(buffer, 4, 4);
					const result =
						/** @type {{ buffer: ArrayBuffer, view: Uint8Array, dataView: DataView, bufferView: Uint8Array, observed: number }} */ (
							await worker.run(
								"mutateBufferViews",
								buffer,
								view,
								new DataView(buffer, 4, 4),
								Buffer.from(buffer, 4, 4),
								crash
							)
						);
					expect(result.observed).toBe(42);
					for (const clonedView of [
						result.view,
						result.dataView,
						result.bufferView
					]) {
						expect(clonedView.buffer).toBe(result.buffer);
						expect(clonedView.byteOffset).toBe(4);
						expect(clonedView.byteLength).toBe(4);
					}
					expect(result.view).toBeInstanceOf(Uint8Array);
					expect(result.bufferView).toBeInstanceOf(Uint8Array);
					result.view[1] = 43;
					expect(result.dataView.getUint8(1)).toBe(43);
					expect(result.bufferView[1]).toBe(43);
					expect(new Uint8Array(result.buffer)[5]).toBe(43);
					expect(result.buffer).not.toBe(buffer);
					expect([...view]).toEqual([0, 0, 0, 0]);
				});
				compiler.options.experiments.threads = { max };
				compiler.hooks.infrastructureLog.tap("test", () => true);
				try {
					await run(compiler);
				} finally {
					await close(compiler);
				}
			}
		);

		it.each([0, 1])(
			"preserves errors with unreadable fields without retries at max %i",
			async (max) => {
				const compiler = createCompiler(async (compiler) => {
					const worker = compiler.worker(TARGET);
					const pool = worker._pool;
					const first = await worker.run("info");
					const before = pool.stats;
					for (const withFunction of [false, true]) {
						await expect(
							worker.run("failWithGetter", withFunction)
						).rejects.toMatchObject({
							message: "original failure",
							code: "E_TASK",
							after: "preserved"
						});
					}
					expect(await worker.run("info")).toEqual(first);
					expect(pool.stats.crashed).toBe(before.crashed);
					expect(pool.stats.spawned).toBe(before.spawned);
					expect(pool.stats.completed - before.completed).toBe(3);
				});
				compiler.options.experiments.threads = { max };
				const fallback = jest.fn();
				compiler.hooks.infrastructureLog.tap("test", (origin, type) => {
					if (origin === "WorkerFarm" && type === "error") fallback();
					return true;
				});
				try {
					await run(compiler);
					expect(fallback).not.toHaveBeenCalled();
				} finally {
					await close(compiler);
				}
			}
		);

		it.each([0, 1])(
			"runs methods from a module exporting then at max %i",
			async (max) => {
				const compiler = createCompiler(async (compiler) => {
					const worker = compiler.worker(THEN);
					expect(
						await Promise.all([worker.run("echo", 42), worker.run("then", 42)])
					).toEqual([42, 43]);
					expect(await worker.run("echo", 7)).toBe(7);
					expect(await worker.run("then", 7)).toBe(8);
				});
				compiler.options.experiments.threads = { max };
				try {
					await run(compiler);
				} finally {
					await close(compiler);
				}
			}
		);

		it("keys calls with computeWorkerKey and does not share a keyed facade", async () => {
			/** @type {{ threadId: number }[]} */
			const infos = [];
			/** @type {Worker<WorkerFixture>[]} */
			const facades = [];
			const compiler = createCompiler(async (compiler) => {
				const computeWorkerKey = (
					/** @type {string} */ _method,
					/** @type {CloneableValue[]} */ ...args
				) => (args[0] === 20 ? "slow" : undefined);
				/** @type {Worker<WorkerFixture>} */
				const keyed = compiler.worker(TARGET, { computeWorkerKey });
				facades.push(keyed, compiler.worker(TARGET, { computeWorkerKey }));
				facades.push(compiler.worker(TARGET), compiler.worker(TARGET));
				/** @type {Promise<{ threadId: number }>[]} */
				const calls = [];
				for (let i = 0; i < 4; i++) calls.push(keyed.run("infoAfter", 20));
				infos.push(...(await Promise.all(calls)));
			});
			compiler.options.experiments.threads = { max: 2 };
			try {
				await run(compiler);
				expect(new Set(infos.map((info) => info.threadId)).size).toBe(1);
				expect(facades[0]).not.toBe(facades[1]);
				expect(facades[2]).toBe(facades[3]);
			} finally {
				await close(compiler);
			}
		});

		it("runs another project's task while a keyed task waits during a build", async () => {
			const flags = new Int32Array(new SharedArrayBuffer(8));
			/** @type {Promise<CloneableValue>[]} */
			const calls = [];
			const compiler = createCompiler(async (compiler) => {
				const projectA = compiler.worker(TARGET, {
					computeWorkerKey: () => "a"
				});
				const projectB = compiler.worker(TARGET, {
					computeWorkerKey: () => "b"
				});
				// Exercise two-thread scheduling even on runners with only one CPU.
				projectA._pool.options.max = 2;
				const first = projectA.run("waitForSignal", flags);
				const second = projectA.run("info");
				const other = projectB.run("info");
				calls.push(first, second, other);
				expect(projectA._pool.stats).toMatchObject({
					workers: 2,
					running: 2,
					queued: 1
				});
				const otherInfo = await other;
				Atomics.store(flags, 1, 1);
				const firstInfo = await first;
				expect(await second).toEqual(firstInfo);
				expect(otherInfo).not.toEqual(firstInfo);
			});
			try {
				await run(compiler);
			} finally {
				Atomics.store(flags, 1, 1);
				const settled = Promise.all(calls.map((call) => call.catch(() => {})));
				await close(compiler);
				await settled;
			}
		});

		it("logs a crashed call that ran on the main thread and finishes the build", async () => {
			/** @type {CloneableValue} */
			let result;
			const compiler = createCompiler(async (compiler) => {
				result = await compiler
					.worker(TARGET)
					.run({ method: "crash", args: [] });
			});
			compiler.options.experiments.threads = { max: 1 };
			/** @type {string[]} */
			const errors = [];
			compiler.hooks.infrastructureLog.tap("test", (origin, type, args) => {
				if (type === "error")
					errors.push(`${origin}: ${(args || []).join(" ")}`);
				return true;
			});
			try {
				await run(compiler);
				expect(result).toBe("main thread");
				expect(errors).toHaveLength(1);
				expect(errors[0]).toMatch(
					/^WorkerFarm: Worker \d+ exited with code 3 during crash.*; the call ran on the main thread instead$/
				);
			} finally {
				await close(compiler);
			}
		});

		it("waits for a fallback call before closing from its error log", async () => {
			/** @type {string[]} */
			const events = [];
			/** @type {Promise<void> | undefined} */
			let closing;
			const compiler = createCompiler(async (compiler) => {
				expect(await compiler.worker(TARGET).run("crash")).toBe("main thread");
				events.push("task settled");
			});
			compiler.options.experiments.threads = { max: 1 };
			compiler.hooks.infrastructureLog.tap("test", (origin, type) => {
				if (origin === "WorkerFarm" && type === "error") {
					closing = close(compiler).then(() => {
						events.push("closed");
					});
				}
				return true;
			});
			try {
				await run(compiler);
				await closing;
				expect(events).toEqual(["task settled", "closed"]);
			} finally {
				await close(compiler);
			}
		});

		it("keeps idle threads alive while on and lets them retire when off", async () => {
			const pool = createPool({ max: 1, idleTimeout: 20 });
			try {
				pool.setKeepAlive(true);
				const first = /** @type {{ threadId: number }} */ (
					await pool.run(TARGET, "info")
				);
				await sleep(100);
				expect(pool.stats.workers).toBe(1);
				const second = /** @type {{ threadId: number }} */ (
					await pool.run(OTHER, "info")
				);
				expect(second.threadId).toBe(first.threadId);
				expect(pool.stats.spawned).toBe(1);
				pool.setKeepAlive(false);
				await waitFor(() => pool.stats.workers === 0);
			} finally {
				await pool.end({ force: true });
			}
		});

		it("releases only the idle threads that ran nothing since the mark", async () => {
			const pool = createPool({ max: 2 });
			try {
				await pool.warmup([TARGET], 2);
				expect(pool.stats.workers).toBe(2);
				// nothing ran: no thread is known to be surplus
				pool.releaseUnused();
				expect(pool.stats.workers).toBe(2);
				await pool.run(TARGET, "add", [1, 2]);
				pool.releaseUnused();
				await waitFor(() => pool.stats.workers === 1);
				pool.markUnused();
				pool.releaseUnused();
				expect(pool.stats.workers).toBe(1);
				expect(pool.stats.spawned).toBe(2);
			} finally {
				await pool.end({ force: true });
			}
		});

		it("stops keeping threads alive once watching closes", async () => {
			const compiler = createCompiler(async (compiler) => {
				await compiler.worker(TARGET).run({ method: "add", args: [1, 2] });
			});
			const farm = /** @type {import("../../lib/worker/WorkerFarm")} */ (
				compiler._workerFarm
			);
			try {
				/** @type {import("../../lib/watch/Watching") | undefined} */
				let watching;
				await /** @type {Promise<void>} */ (
					new Promise((resolve, reject) => {
						watching = compiler.watch({}, (err) =>
							err ? reject(err) : resolve(undefined)
						);
					})
				);
				// still watching: kept alive for the next rebuild
				expect(farm._keepAlive).toBe(true);
				await /** @type {Promise<void>} */ (
					new Promise((resolve) =>
						/** @type {import("../../lib/watch/Watching")} */ (watching).close(
							() => resolve(undefined)
						)
					)
				);
				expect(farm._keepAlive).toBe(false);
			} finally {
				await close(compiler);
			}
		});

		it("gives every task of a build the same threads, whatever the gaps", async () => {
			/** @type {number[]} */
			const threadIds = [];
			const compiler = createCompiler(async (compiler) => {
				const worker = /** @type {InfoWorker} */ (compiler.worker(TARGET));
				// an idle gap longer than the timeout must not cost a respawn
				worker._pool.options.idleTimeout = 20;
				threadIds.push(
					(await worker.run({ method: "info", args: [] })).threadId
				);
				await sleep(100);
				const other = /** @type {InfoWorker} */ (compiler.worker(OTHER));
				threadIds.push(
					(await other.run({ method: "info", args: [] })).threadId
				);
			});
			try {
				await run(compiler);
				const pool = compiler.getWorkerPool();
				expect(new Set(threadIds).size).toBe(1);
				expect(pool.stats.spawned).toBe(1);
				// after `done` the idle timer runs again
				await waitFor(() => pool.stats.workers === 0);
			} finally {
				await close(compiler);
			}
		});
	});

	describeThreads("shared pool", () => {
		/**
		 * @param {import("../../declarations/WebpackOptions").WebpackOptions=} options extra options
		 * @returns {import("../../lib/Compiler")} the compiler
		 */
		const createThreaded = (options) => {
			const webpack = require("../../lib/webpack");
			return /** @type {import("../../lib/Compiler")} */ (
				webpack({
					entry: "data:text/javascript,1",
					experiments: { threads: { max: 1 } },
					...options
				})
			);
		};

		/**
		 * @param {import("../../lib/Compiler")} compiler the compiler
		 * @returns {Promise<void>} settled when it closed
		 */
		const close = (compiler) =>
			new Promise((resolve, reject) => {
				compiler.close((err) => (err ? reject(err) : resolve()));
			});

		it("gives every compiler of the process one pool, ended by the last close", async () => {
			const a = createThreaded();
			const b = createThreaded();
			const pool = a.worker(TARGET)._pool;

			expect(b.worker(TARGET)._pool).toBe(pool);
			await close(a);
			// the other compiler still runs on the shared threads
			expect(pool.ending).toBe(false);
			expect(await b.worker(TARGET).run({ method: "add", args: [1, 2] })).toBe(
				3
			);
			await close(b);
			expect(pool.ending).toBe(true);
			// a new compiler starts a fresh pool
			const c = createThreaded();
			expect(c.worker(TARGET)._pool).not.toBe(pool);
			await close(c);
		});

		it("grows the shared max to the largest compiler's and keeps threads while any builds", async () => {
			const a = createThreaded();
			const b = createThreaded({ experiments: { threads: { max: 2 } } });
			const pool = a.worker(TARGET)._pool;
			b.worker(TARGET);
			const cores = Math.max(
				(typeof require("os").availableParallelism === "function"
					? require("os").availableParallelism()
					: (require("os").cpus() || { length: 1 }).length) - 1,
				0
			);

			expect(pool.options.max).toBe(Math.min(2, cores));
			const farmA = /** @type {import("../../lib/worker/WorkerFarm")} */ (
				a._workerFarm
			);
			const farmB = /** @type {import("../../lib/worker/WorkerFarm")} */ (
				b._workerFarm
			);
			farmA.setKeepAlive(true);
			farmB.setKeepAlive(false);
			expect(pool._keepAlive).toBe(true);
			farmA.setKeepAlive(false);
			expect(pool._keepAlive).toBe(false);
			await close(a);
			await close(b);
		});

		it("keeps an inline compiler (max: 0) off the shared threads", async () => {
			const a = createThreaded();
			const inline = createThreaded({ experiments: { threads: { max: 0 } } });

			expect(inline.worker(TARGET)._pool).not.toBe(a.worker(TARGET)._pool);
			expect(inline.worker(TARGET)._pool.options.max).toBe(0);
			await close(a);
			await close(inline);
		});

		it("fails a MultiCompiler run whose compilers ask for different memory options", async () => {
			if (!WorkerPool.isThreadingAvailable()) return;
			const { createFsFromVolume, Volume } = require("memfs");
			const webpack = require("../../lib/webpack");
			const multiCompiler = webpack([
				{
					name: "limited",
					entry: "data:text/javascript,1",
					experiments: {
						threads: { resourceLimits: { maxOldGenerationSizeMb: 512 } }
					}
				},
				{
					name: "default",
					entry: "data:text/javascript,1",
					experiments: { threads: true }
				}
			]);
			for (const compiler of multiCompiler.compilers) {
				compiler.outputFileSystem =
					/** @type {import("../../").OutputFileSystem & import("memfs").IFs} */ (
						createFsFromVolume(new Volume())
					);
			}
			const error = await /** @type {Promise<Error | null | undefined>} */ (
				new Promise((resolve) => {
					multiCompiler.run((err) => resolve(err));
				})
			);
			await /** @type {Promise<void>} */ (
				new Promise((resolve, reject) => {
					multiCompiler.close((err) =>
						err ? reject(err) : resolve(undefined)
					);
				})
			);
			expect(error).toBeInstanceOf(Error);
			expect(/** @type {Error} */ (error).message).toMatch(
				/different memory options/
			);
		});

		it("runs a MultiCompiler on at most max threads in total", async () => {
			const { createFsFromVolume, Volume } = require("memfs");
			const webpack = require("../../lib/webpack");
			/**
			 * @param {string} name the config name
			 * @returns {import("../../declarations/WebpackOptions").WebpackOptions} the config
			 */
			const config = (name) => ({
				name,
				entry: "data:text/javascript,1",
				experiments: { threads: { max: 2 } },
				plugins: [
					{
						/**
						 * @param {import("../../lib/Compiler")} compiler the compiler
						 */
						apply(compiler) {
							compiler.hooks.thisCompilation.tap("test", (compilation) => {
								compilation.hooks.processAssets.tapPromise("test", async () => {
									const worker = compiler.worker(TARGET);
									await Promise.all(
										[1, 2, 3, 4].map((n) =>
											worker.run({ method: "sleep", args: [n * 5] })
										)
									);
								});
							});
						}
					}
				]
			});
			const multi = webpack([config("a"), config("b"), config("c")]);
			for (const compiler of multi.compilers) {
				compiler.outputFileSystem =
					/** @type {import("../../").OutputFileSystem & import("memfs").IFs} */ (
						createFsFromVolume(new Volume())
					);
			}
			const pool = multi.compilers[0].worker(TARGET)._pool;
			// Threads alive at once, counted where the pool starts one. Not
			// `stats.spawned`: a thread that retires on a slow machine and is
			// replaced counts twice there, though never two at a time.
			let peak = 0;
			const spawn = pool._spawn.bind(pool);
			pool._spawn = () => {
				const worker = spawn();
				peak = Math.max(peak, pool.stats.workers);
				return worker;
			};
			try {
				await /** @type {Promise<void>} */ (
					new Promise((resolve, reject) => {
						multi.run((err) => (err ? reject(err) : resolve(undefined)));
					})
				);

				for (const compiler of multi.compilers) {
					expect(compiler.worker(TARGET)._pool).toBe(pool);
				}
				expect(peak).toBeGreaterThan(0);
				expect(peak).toBeLessThanOrEqual(pool.options.max);
			} finally {
				// a failed assertion must not leave the shared pool to the next test
				await /** @type {Promise<void>} */ (
					new Promise((resolve, reject) => {
						multi.close((err) => (err ? reject(err) : resolve(undefined)));
					})
				);
			}
			expect(pool.ending).toBe(true);
		});
	});

	describeThreads("numWorkers", () => {
		/** @typedef {Worker<{ info: () => { threadId: number, isMainThread: boolean } }>} InfoWorker */

		const os = require("os");

		const cores = Math.max(
			// eslint-disable-next-line n/no-unsupported-features/node-builtins
			(typeof os.availableParallelism === "function"
				? // eslint-disable-next-line n/no-unsupported-features/node-builtins
					os.availableParallelism()
				: (os.cpus() || { length: 1 }).length) - 1,
			0
		);
		const itWithCores = cores > 0 ? it : it.skip;

		/**
		 * @param {number} ms milliseconds
		 * @returns {Promise<void>} settled after `ms`
		 */
		const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

		/**
		 * @param {import("../../declarations/WebpackOptions").WebpackOptions=} options extra options
		 * @param {((compiler: import("../../lib/Compiler")) => Promise<void>)=} task runs in processAssets
		 * @returns {import("../../lib/Compiler")} the compiler
		 */
		const createCompiler = (options, task) => {
			const { createFsFromVolume, Volume } = require("memfs");
			const webpack = require("../../lib/webpack");
			const compiler = /** @type {import("../../lib/Compiler")} */ (
				webpack({
					entry: "data:text/javascript,1",
					plugins: task
						? [
								{
									/**
									 * @param {import("../../lib/Compiler")} compiler the compiler
									 */
									apply(compiler) {
										compiler.hooks.thisCompilation.tap(
											"test",
											(compilation) => {
												compilation.hooks.processAssets.tapPromise("test", () =>
													task(compiler)
												);
											}
										);
									}
								}
							]
						: [],
					...options
				})
			);
			compiler.outputFileSystem =
				/** @type {import("../../").OutputFileSystem & import("memfs").IFs} */ (
					createFsFromVolume(new Volume())
				);
			return compiler;
		};

		/**
		 * @param {import("../../lib/Compiler")} compiler the compiler
		 * @returns {Promise<void>} settled when it closed
		 */
		const close = (compiler) =>
			new Promise((resolve, reject) => {
				compiler.close((err) => (err ? reject(err) : resolve()));
			});

		itWithCores("runs on threads without experiments.threads", async () => {
			const compiler = createCompiler();
			try {
				const threaded = /** @type {InfoWorker} */ (
					compiler.worker(TARGET, { numWorkers: 1 })
				);
				const inline = /** @type {InfoWorker} */ (compiler.worker(TARGET));

				expect(threaded).not.toBe(inline);
				expect(compiler.worker(TARGET, { numWorkers: 1 })).toBe(threaded);
				expect(
					(await threaded.run({ method: "info", args: [] })).isMainThread
				).toBe(false);
				expect(await inline.run({ method: "info", args: [] })).toEqual(
					callerThread()
				);
				expect(
					await /** @type {InfoWorker} */ (
						compiler.worker(TARGET, { numWorkers: 0 })
					).run({ method: "info", args: [] })
				).toEqual(callerThread());
				// the configured pool is still the inline one
				expect(compiler.getWorkerPool()).toBe(inline._pool);
			} finally {
				await close(compiler);
			}
		});

		itWithCores(
			"shares the threads of compilers with experiments.threads",
			async () => {
				const forced = createCompiler();
				const configured = createCompiler({
					experiments: { threads: { max: 1 } }
				});
				try {
					const pool = configured.worker(TARGET)._pool;

					expect(forced.worker(TARGET, { numWorkers: 1 })._pool).toBe(pool);
					// configured threads ignore numWorkers
					expect(configured.worker(TARGET, { numWorkers: 4 })._pool).toBe(pool);
					expect(pool.options.max).toBe(1);
					await close(configured);
					expect(pool.ending).toBe(false);
				} finally {
					await close(configured);
					await close(forced);
				}
			}
		);

		itWithCores(
			"keeps the threads for the build and retires them after",
			async () => {
				/** @type {number[]} */
				const threadIds = [];
				const compiler = createCompiler(undefined, async (compiler) => {
					const worker = /** @type {InfoWorker} */ (
						compiler.worker(TARGET, { numWorkers: 1 })
					);
					// created mid-build: the gap must not cost a respawn
					worker._pool.options.idleTimeout = 20;
					threadIds.push(
						(await worker.run({ method: "info", args: [] })).threadId
					);
					await sleep(100);
					const other = /** @type {InfoWorker} */ (
						compiler.worker(OTHER, { numWorkers: 1 })
					);
					threadIds.push(
						(await other.run({ method: "info", args: [] })).threadId
					);
				});
				try {
					await /** @type {Promise<void>} */ (
						new Promise((resolve, reject) => {
							compiler.run((err) => (err ? reject(err) : resolve(undefined)));
						})
					);
					const pool = compiler.worker(TARGET, { numWorkers: 1 })._pool;

					expect(new Set(threadIds).size).toBe(1);
					expect(pool.stats.spawned).toBe(1);
					await waitFor(() => pool.stats.workers === 0);
				} finally {
					await close(compiler);
				}
			}
		);

		itWithCores("keeps the threads between watch rebuilds", async () => {
			const compiler = createCompiler(undefined, async (compiler) => {
				await compiler
					.worker(TARGET, { numWorkers: 1 })
					.run({ method: "add", args: [1, 2] });
			});
			try {
				/** @type {import("../../lib/watch/Watching") | undefined} */
				let watching;
				await /** @type {Promise<void>} */ (
					new Promise((resolve, reject) => {
						watching = compiler.watch({}, (err) =>
							err ? reject(err) : resolve(undefined)
						);
					})
				);
				const pool = compiler.worker(TARGET, { numWorkers: 1 })._pool;

				expect(pool._keepAlive).toBe(true);
				await /** @type {Promise<void>} */ (
					new Promise((resolve) =>
						/** @type {import("../../lib/watch/Watching")} */ (watching).close(
							() => resolve(undefined)
						)
					)
				);
				expect(pool._keepAlive).toBe(false);
			} finally {
				await close(compiler);
			}
		});

		it("rejects an invalid numWorkers", async () => {
			const compiler = createCompiler();
			try {
				expect(() =>
					compiler.worker(TARGET, {
						// @ts-expect-error a string instead of a number, on purpose
						numWorkers: "2"
					})
				).toThrow(/numWorkers/);
				expect(() => compiler.worker(TARGET, { numWorkers: -1 })).toThrow(
					/numWorkers/
				);
			} finally {
				await close(compiler);
			}
		});
	});

	describeThreads("recycling", () => {
		/** @typedef {{ threadId: number }} Info */

		/**
		 * Idle threads stay alive, so a slow spawn (Deno) cannot retire the
		 * thread a test expects to be reused.
		 * @param {Partial<WorkerPoolOptions>} options pool options
		 * @returns {WorkerPool} the pool
		 */
		const createKeptPool = (options) => {
			const pool = createPool(options);
			pool.setKeepAlive(true);
			return pool;
		};

		/**
		 * @param {WorkerPool} pool the pool
		 * @param {string} module the module
		 * @param {number} times how many calls, one after another
		 * @returns {Promise<number[]>} the thread of each call
		 */
		const infoTimes = async (pool, module, times) => {
			/** @type {number[]} */
			const threadIds = [];
			for (let i = 0; i < times; i++) {
				threadIds.push(
					/** @type {Info} */ (await pool.run(module, "info")).threadId
				);
			}
			return threadIds;
		};

		it("replaces a thread worn by one module for a call of another at max", async () => {
			const pool = createKeptPool({ max: 1, idleTimeout: 1 });
			try {
				const [first] = await infoTimes(pool, TARGET, 8);
				const other = /** @type {Info} */ (await pool.run(OTHER, "info"));

				expect(other.threadId).not.toBe(first);
				expect(pool.stats.spawned).toBe(2);
				expect(pool.stats.workers).toBe(1);
			} finally {
				await pool.end({ force: true });
			}
		});

		it("reuses a thread that ran few calls of another module", async () => {
			const pool = createKeptPool({ max: 1, idleTimeout: 1 });
			try {
				const [first] = await infoTimes(pool, TARGET, 3);
				const other = /** @type {Info} */ (await pool.run(OTHER, "info"));

				expect(other.threadId).toBe(first);
				expect(pool.stats.spawned).toBe(1);
			} finally {
				await pool.end({ force: true });
			}
		});

		it.each([
			[7, 1],
			[7, 2],
			[8, 1],
			[8, 2]
		])(
			"runs a loader after %i calls of another module with max %i",
			async (calls, max) => {
				const pool = createKeptPool({ max, idleTimeout: 1 });
				try {
					const [first] = await infoTimes(pool, TARGET, calls);
					const other = /** @type {Info} */ (
						await pool.runJob(OTHER, "info", [], { rpc: () => undefined })
					);

					expect(other.threadId === first).toBe(calls < 8);
					expect(pool.stats.spawned).toBe(calls < 8 ? 1 : 2);
					await waitFor(() => pool.stats.workers === 1);
				} finally {
					await pool.end({ force: true });
				}
			}
		);

		it("retires only one worn thread when a loader cannot pack below max", async () => {
			const pool = createKeptPool({ max: 4, loaderParallelJobs: 2 });
			const flag = new Int32Array(new SharedArrayBuffer(8));
			const rpc = () => undefined;
			/** @type {Promise<CloneableValue>[]} */
			const jobs = [];
			/** @type {(() => void)[]} */
			const restore = [];
			try {
				const first = pool._spawn();
				const [firstId] = await infoTimes(pool, OTHER, 8);
				const second = pool._spawn();
				const [secondId] = await infoTimes(pool, OTHER, 8);
				expect(firstId).not.toBe(secondId);

				pool._spawn();
				const running = pool.runJob(TARGET, "loaderWaitForSignal", [flag], {
					rpc,
					parallelJobs: 1
				});
				jobs.push(running);

				// Keep exits pending until the running thread can take the queued
				// job. Both selection passes then see the same pool size.
				const terminate = [first, second].map(({ thread }) => {
					const spy = jest
						.spyOn(thread, "terminate")
						.mockImplementation(() => new Promise(() => {}));
					restore.push(() => spy.mockRestore());
					return spy;
				});
				const queued = pool.runJob(TARGET, "info", [], { rpc });
				jobs.push(queued);
				expect(pool.stats.queued).toBe(1);
				expect(
					terminate[0].mock.calls.length + terminate[1].mock.calls.length
				).toBe(1);

				Atomics.store(flag, 1, 1);
				await expect(queued).resolves.toEqual(await running);
				const reused = await pool.runJob(OTHER, "info", [], { rpc });
				expect([firstId, secondId]).toContain(
					/** @type {Info} */ (reused).threadId
				);
			} finally {
				for (const fn of restore) fn();
				Atomics.store(flag, 1, 1);
				const settled = Promise.all(jobs.map((call) => call.catch(() => {})));
				await pool.end({ force: true });
				await settled;
			}
		});

		it("replaces a worn loader thread when termination emits exit synchronously", async () => {
			const pool = createKeptPool({ max: 2, idleTimeout: 1 });
			try {
				const [first] = await infoTimes(pool, TARGET, 8);
				const [worker] = pool._workers;
				const terminate = worker.thread.terminate.bind(worker.thread);
				jest.spyOn(worker.thread, "terminate").mockImplementation(() => {
					const result = terminate();
					worker.thread.emit("exit", 1);
					return result;
				});
				const other = /** @type {Info} */ (
					await pool.runJob(OTHER, "info", [], { rpc: () => undefined })
				);

				expect(other.threadId).not.toBe(first);
				expect(pool.stats.spawned).toBe(2);
				expect(pool.stats.workers).toBe(1);
				expect(pool.stats.queued).toBe(0);
			} finally {
				await pool.end({ force: true });
			}
		});

		it("lets a worn thread finish its preload before replacing it", async () => {
			const pool = createKeptPool({ max: 1, idleTimeout: 1 });
			try {
				const [first] = await infoTimes(pool, TARGET, 7);
				// the preload reaches the thread while its eighth call runs, so
				// the thread is idle with the preload in flight once that settles
				const eighth = pool.run(TARGET, "info");
				const warming = pool.warmup([SLOW], 1);
				const other = /** @type {Info} */ (await pool.run(OTHER, "info"));

				await eighth;

				await expect(warming).resolves.toBeUndefined();
				expect(other.threadId).not.toBe(first);
				expect(pool.stats.spawned).toBe(2);
			} finally {
				await pool.end({ force: true });
			}
		});

		it("starts a thread below max and keeps the worn one for its module", async () => {
			const pool = createKeptPool({ max: 2, idleTimeout: 1 });
			try {
				const [first] = await infoTimes(pool, TARGET, 8);
				const other = /** @type {Info} */ (await pool.run(OTHER, "info"));
				const again = /** @type {Info} */ (await pool.run(TARGET, "info"));

				expect(other.threadId).not.toBe(first);
				expect(again.threadId).toBe(first);
				expect(pool.stats.spawned).toBe(2);
			} finally {
				await pool.end({ force: true });
			}
		});
	});
});
