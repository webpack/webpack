"use strict";

// cspell:ignore filedirname hashid wrapperless

require("./helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const rimraf = require("rimraf");
const { TestRunner } = require("./harness/runner");
const prepareOptions = require("./helpers/prepareOptions");

/** @import { Compilation, Compiler, Configuration, MultiCompiler } from ".." */

// Every config case built twice, then closed: a rebuild must free the build
// before it, and a closed compiler must free everything. `yarn test:leak` runs
// it; how to read a failure: TESTING_DOCS.md#leak-cases.

const casesPath = path.join(__dirname, "configCases");

// Cases matching `LEAK_CASES` (`category/name`), to check a few by hand.
const filter = process.env.LEAK_CASES
	? new RegExp(process.env.LEAK_CASES)
	: null;

// `LEAK_SHARD=<index>/<count>` runs every `count`th case, from `index`: dealt by
// case, not category, as one category can take most of the run.
const [shardIndex, shardCount] = (process.env.LEAK_SHARD || "1/1")
	.split("/")
	.map(Number);

/**
 * @param {[string, string[]][]} groups each reason, with the cases it explains
 * @returns {Map<string, string>} each case's reason, by `category/name`
 */
const byCase = (groups) => {
	/** @type {Map<string, string>} */
	const reasons = new Map();
	for (const [reason, names] of groups) {
		for (const name of names) reasons.set(name, reason);
	}
	return reasons;
};

// Cases that leak today, by what keeps them, skipped until the fix lands;
// remove the entry with the fix, or the case goes unchecked.
const KNOWN_LEAKS = byCase([
	[
		"ts-loader keeps the first build's loader context in its per-compiler instance",
		[
			"library/module-reexport-type",
			"require/cjs-and-mjs",
			"typescript/experiments-auto-and-scoped-ts-loader"
		]
	]
]);

// Cases only the config case runner builds as meant, or that hold their build
// on purpose; what keeps them is no leak of webpack's.
const SKIPPED = byCase([
	[
		"its own assertions fail outside the config case runner, and the errors keep the build",
		[
			"concatenate-modules/commonjs-exports-template",
			"concatenate-modules/commonjs-require-asi-position",
			"concatenate-modules/commonjs-unused-reexport-asi-position",
			"concatenate-modules/commonjs-wrapped-assignment-asi-position",
			"concatenate-modules/commonjs-wrapped-assignment-asi-position-output-module",
			"concatenate-modules/commonjs-wrapped-assignment-asi-position-require",
			"concatenate-modules/commonjs-wrapped-body-asi-position",
			"concatenate-modules/commonjs-wrapped-external-new-expression",
			"concatenate-modules/commonjs-wrapped-new-expression-output-module",
			"concatenate-modules/commonjs-wrapped-reference-asi-position",
			"concatenate-modules/commonjs-wrapped-strict-esm-new-expression",
			"externals/side-effects-browser-types",
			"externals/side-effects-library-types",
			"lazy-barrel/bare-import",
			"lazy-barrel/import-and-reexport-order",
			"lazy-barrel/nested-default-reexport",
			"lazy-barrel/resolved-group-resend",
			"lazy-barrel/star-all-after-named",
			"lazy-barrel/star-unused-import",
			"library/concatenate-modules-named-import-externals",
			"library/modern-module-named-import-externals",
			"library/render-order-issue",
			"optimization/static-export-bindings",
			"side-effects/commonjs-exports-esm-output",
			"side-effects/pure-deferred-import",
			"side-effects/pure-harmony-import",
			"side-effects/pure-module-instantiation"
		]
	],
	[
		"its plugin adds a `done` tap per build, which keeps each compilation",
		["code-generation/release-rendered-module-sources"]
	],
	[
		"requests a local server only the config case runner starts",
		["asset-modules/http-url", "asset-modules/http-url-userinfo"]
	],
	[
		"checks a chunk group only the config case runner's setup creates",
		["chunk-graph/available-modules"]
	],
	[
		"reads a manifest another case writes, which may run on another shard",
		[
			"dll-plugin-entry/1-use-dll",
			"dll-plugin-entry/2-error-non-entry",
			"dll-plugin-side-effects/1-use-dll",
			"dll-plugin/1-issue-10475",
			"dll-plugin/1-use-dll",
			"dll-plugin/2-use-dll-without-scope",
			"dll-plugin/3-use-dll-with-hashid",
			"dll-plugin/4-use-dll-with-contenthash",
			"dll-plugin/5-use-dll-scope-index"
		]
	],
	[
		"its plugin throws inside a tap on purpose, which leaves the build unfinished",
		["errors/plugin-sync-throw"]
	],
	[
		"its `fs.symlink` mock keeps the compiler",
		["output/symlinked-directory-outside"]
	],
	[
		"its plugin expects the config case runner's progress callback",
		["plugins/progress-plugin"]
	],
	[
		"a loader waits on a 2s timer on purpose, which holds the build until it fires",
		["race-conditions/import-module", "race-conditions/load-module"]
	],
	[
		"its plugin wraps a cached source in a closure over the compilation, which the memory cache keeps",
		["source-map/eval-shared-module-namespace"]
	]
]);

/**
 * @param {WeakRef<object>[]} refs what should be collected
 * @returns {Promise<number>} how many are still alive after ten collections 50ms apart, once the job that read them ended
 */
const collect = async (refs) => {
	let alive = refs.length;
	for (let round = 0; round < 10 && alive > 0; round++) {
		// A `WeakRef` keeps its target alive until the job that made or read it ends,
		// what a finalizer frees needs another collection, and file system work a
		// build started but never waited for still holds it until it completes.
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				setTimeout(resolve, 50);
			})
		);
		/** @type {() => void} */ (global.gc)();
		alive = refs.filter((ref) => ref.deref() !== undefined).length;
	}
	// ends the job that read them, so a heap snapshot shows only real retainers
	await /** @type {Promise<void>} */ (
		new Promise((resolve) => {
			setImmediate(resolve);
		})
	);
	return alive;
};

/**
 * `LEAK_SNAPSHOTS=<dir>` keeps a heap snapshot of each case that leaks.
 * @param {string} name the snapshot's name
 * @returns {void}
 */
const snapshot = (name) => {
	const directory = process.env.LEAK_SNAPSHOTS;
	if (!directory) return;
	fs.mkdirSync(directory, { recursive: true });
	require("v8").writeHeapSnapshot(
		path.join(directory, `${name.replace("/", "-")}.heapsnapshot`)
	);
};

/**
 * @param {Compiler | MultiCompiler} compiler what to run
 * @returns {Promise<void>} resolves once it ran, whether the build failed or not
 */
const run = (compiler) =>
	new Promise((resolve) => {
		compiler.run(() => resolve());
	});

/**
 * @param {Compiler | MultiCompiler} compiler what to close
 * @returns {Promise<void>} resolves once it closed
 */
const close = (compiler) =>
	new Promise((resolve) => {
		compiler.close(() => resolve());
	});

/**
 * @param {string} testDirectory the case
 * @param {string} outputDirectory where it emits
 * @param {string} name `category/name`, for its heap snapshot
 * @returns {Promise<{ heldPrevious: number, all: WeakRef<Compiler | Compilation>[] }>} how many of the first build's compilations the open compiler kept after the second, and everything both builds made
 */
const buildTwice = async (testDirectory, outputDirectory, name) => {
	const webpack = require("..");

	/** @type {ReturnType<typeof prepareOptions> | undefined} */
	let loaded;
	// each case gets fresh modules, so nothing of its config outlives the test
	jest.isolateModules(() => {
		loaded = prepareOptions(
			require(path.join(testDirectory, "webpack.config.js")),
			{ testPath: outputDirectory }
		);
	});
	const options = await loaded;
	const list = /** @type {Configuration[]} */ (
		Array.isArray(options) ? options : [options]
	);
	// the config case runner's defaults, which a case's own assertions expect
	for (const [index, each] of list.entries()) {
		if (!each.context) each.context = testDirectory;
		if (!each.mode) each.mode = "production";
		if (!each.optimization) each.optimization = {};
		if (each.optimization.minimize === undefined) {
			each.optimization.minimize = false;
		}
		if (!each.entry) each.entry = "./index.js";
		if (!each.target) each.target = "async-node";
		if (!each.output) each.output = {};
		if (!each.output.path) each.output.path = outputDirectory;
		if (each.output.pathinfo === undefined) each.output.pathinfo = true;
		if (each.output.strictModuleResolution === undefined) {
			each.output.strictModuleResolution = true;
		}
		if (!each.output.filename) {
			each.output.filename = `bundle${index}${
				TestRunner.isModuleOutput(each) ? ".mjs" : ".js"
			}`;
		}
		each.infrastructureLogging = { level: "none" };
		if (!each.snapshot) each.snapshot = {};
		if (!each.snapshot.managedPaths) {
			each.snapshot.managedPaths = [path.resolve(__dirname, "../node_modules")];
		}
	}
	/** @type {WeakRef<Compiler | Compilation>[]} */
	const all = [];
	/** @type {WeakRef<Compilation>[]} */
	const previous = [];
	/** @type {WeakRef<Compilation>[]} */
	const current = [];
	/** @type {Compiler | MultiCompiler} */
	let compiler;
	try {
		// an array, even of one, is a `MultiCompiler`
		if (Array.isArray(options)) compiler = webpack(list);
		else compiler = webpack(list[0]);
	} catch (_err) {
		// an invalid configuration is the case's subject: nothing was built
		return { heldPrevious: 0, all };
	}
	/**
	 * @param {Compilation} compilation a build's compilation
	 */
	const track = (compilation) => {
		const ref = new WeakRef(compilation);
		all.push(ref);
		current.push(ref);
	};
	for (const each of "compilers" in compiler
		? compiler.compilers
		: [compiler]) {
		all.push(new WeakRef(each));
		each.hooks.thisCompilation.tap("LeakConfigCases", track);
	}
	try {
		await run(compiler);
		previous.push(...current.splice(0));
		await run(compiler);
		// a rebuild must free the build before it while the compiler is still open
		const heldPrevious = await collect(previous);
		if (heldPrevious > 0) snapshot(`${name}-rebuild`);
		return { heldPrevious, all };
	} finally {
		await close(compiler);
	}
};

/**
 * @param {string} testDirectory the case
 * @param {string} outputDirectory where it emits
 * @param {string} name `category/name`, for its heap snapshot
 * @returns {Promise<{ heldPrevious: number, alive: number }>} how many of the first build's compilations the rebuild kept, and how many compilers and compilations outlived closing
 */
const leaked = async (testDirectory, outputDirectory, name) => {
	rimraf.sync(outputDirectory);
	// as the config case runner does: a case's hook may write there first
	fs.mkdirSync(outputDirectory, { recursive: true });
	const { heldPrevious, all } = await buildTwice(
		testDirectory,
		outputDirectory,
		name
	);
	const alive = await collect(all);
	if (alive > 0) snapshot(name);
	return { heldPrevious, alive };
};

describe("LeakConfigCases", () => {
	if (typeof global.gc !== "function") {
		it("needs --expose-gc", () => {
			throw new Error("run with node --expose-gc, as `yarn test:leak` does");
		});

		return;
	}
	// `describe` runs its callback at once, so the cases are dealt in this order
	const dealt = { count: 0 };
	for (const category of fs.readdirSync(casesPath).sort()) {
		const categoryDirectory = path.join(casesPath, category);
		if (!fs.statSync(categoryDirectory).isDirectory()) continue;

		describe(category, () => {
			for (const testName of fs.readdirSync(categoryDirectory).sort()) {
				const name = `${category}/${testName}`;
				const testDirectory = path.join(categoryDirectory, testName);
				if (!fs.existsSync(path.join(testDirectory, "webpack.config.js"))) {
					continue;
				}
				if (dealt.count++ % shardCount !== shardIndex - 1) continue;
				if (filter && !filter.test(name)) continue;
				if (SKIPPED.has(name)) continue;
				const filterPath = path.join(testDirectory, "test.filter.js");
				if (
					fs.existsSync(filterPath) &&
					!require(filterPath)({ name: "LeakConfigCases" })
				) {
					continue;
				}
				const outputDirectory = path.join(
					__dirname,
					"js",
					"LeakConfigCases",
					category,
					testName
				);
				const known = KNOWN_LEAKS.get(name);

				(known === undefined ? it : it.skip)(
					known === undefined
						? `${testName} frees every compiler and compilation`
						: `${testName} leaks: ${known}`,
					async () => {
						expect(await leaked(testDirectory, outputDirectory, name)).toEqual({
							heldPrevious: 0,
							alive: 0
						});
					},
					120000
				);
			}
		});
	}
});
