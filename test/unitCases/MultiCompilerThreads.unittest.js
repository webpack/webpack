"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const { threadId: threadIdOfTest } = require("worker_threads");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../..");

/** @import { MultiCompiler, MultiCompilerOptions, MultiStats, Stats } from "../../" */

const configFile = path.resolve(
	__dirname,
	"../fixtures/multi-compiler-threads/webpack.config.js"
);
const outputRoot = path.resolve(__dirname, "../js/multi-compiler-threads");

/** @typedef {{ out: string, missing?: boolean, diamond?: boolean, cycle?: boolean }} Env */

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
});
