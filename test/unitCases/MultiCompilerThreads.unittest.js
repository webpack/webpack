"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { threadId: threadIdOfTest } = require("worker_threads");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../..");

/** @import { Compiler, MultiCompiler, MultiCompilerOptions, MultiStats, Stats } from "../../" */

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
 * @returns {MultiCompiler} the compiler
 */
const createCompiler = (out, options, flags) => {
	return createCompilerFrom(configFile, out, options, flags);
};

/**
 * @param {string} file configuration file the threads load
 * @param {string} out output directory of the test
 * @param {MultiCompilerOptions} options multi-compiler options
 * @param {Omit<Env, "out">=} flags how the configurations differ
 * @returns {MultiCompiler} the compiler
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
 * @param {MultiCompiler} compiler the compiler
 * @returns {Promise<MultiStats>} its stats
 */
const run = (compiler) =>
	new Promise((resolve, reject) => {
		compiler.run((err, stats) => {
			if (err) return reject(err);
			resolve(/** @type {MultiStats} */ (stats));
		});
	});

/**
 * @param {MultiCompiler} compiler the compiler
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

describe("MultiCompiler threads", () => {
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
	 * @param {MultiCompiler} compiler the compiler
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
		/** @type {MultiCompiler} */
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
			"../fixtures/multi-compiler-threads/array.config.js"
		);
		fs.rmSync(path.join(outputRoot, "find"), { recursive: true, force: true });
		/** @type {MultiCompiler} */
		const compiler = webpack(
			/** @type {Configuration[]} */ (
				Object.assign(require(file), { threads: true })
			)
		);
		const stats = await run(compiler);
		await close(compiler);
		expect(stats.hasErrors()).toBe(false);
		expect(readThread("find", "a")).toBe("thread");
	}, 60000);

	it("should accept the configuration file as a file URL", async () => {
		const out = "file-url";
		fs.rmSync(path.join(outputRoot, out), { recursive: true, force: true });
		/** @type {MultiCompiler} */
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
		/** @type {MultiCompiler} */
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
		const MultiCompilerThreads = require("../../lib/MultiCompilerThreads");
		const protocol = require("../../lib/worker/protocol");

		// Mirrors the message and reply types of lib/MultiCompilerThreads.js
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
		/** @typedef {import("../../lib/MultiCompilerThreads").FromThreadReply} FromThreadReply */
		/** @typedef {import("../../lib/MultiCompilerThreads").StatsSummary} StatsSummary */
		/** @typedef {import("../../lib/MultiCompilerThreads").CallMessage} CallMessage */
		/** @typedef {import("../../lib/MultiCompilerThreads").ResendMessage} ResendMessage */
		/** @typedef {import("../../lib/MultiCompilerThreads").CallAnswer} CallAnswer */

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
			MultiCompilerThreads.runThread(port1, {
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
