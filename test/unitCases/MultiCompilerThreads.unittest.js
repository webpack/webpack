"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const { threadId: threadIdOfTest } = require("worker_threads");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../..");

/** @import { Compiler, MultiCompiler, MultiCompilerOptions, MultiStats, Stats } from "../../" */

const configFile = path.resolve(
	__dirname,
	"../fixtures/multi-compiler-threads/webpack.config.js"
);
const outputRoot = path.resolve(__dirname, "../js/multi-compiler-threads");

/** @typedef {{ out: string, missing?: boolean, diamond?: boolean, cycle?: boolean, exitOnStats?: boolean, memoryOutput?: boolean, failClose?: boolean, stopOnStats?: boolean, recordClose?: boolean }} Env */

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
});
