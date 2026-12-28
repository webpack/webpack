"use strict";

const fs = require("fs");
const path = require("path");
const rimraf = require("rimraf");
const { TestRunner } = require("../harness/runner");
const {
	activeResources,
	byCase,
	close,
	collect,
	leftOpen,
	snapshot,
	trackBuild
} = require("../helpers/leakCheck");
const loadWatchConfig = require("../helpers/loadWatchConfig");
const prepareOptions = require("../helpers/prepareOptions");

/** @import { Compilation, Compiler, Configuration, FileCacheOptions, MultiCompiler } from "../.." */
/** @import { Tracked } from "../helpers/leakCheck.js" */
/** @typedef {[string, string[]][]} CaseGroups reasons, each with the `category/name` cases it covers */
/** @typedef {{ name: string, cache?: Partial<FileCacheOptions>, knownLeaks?: CaseGroups, skipped?: CaseGroups }} LeakConfig the suite, the filesystem cache it builds with, and what leaks or is skipped in this suite alone */

// Every config case built twice, then closed: a rebuild must free the build
// before it, and a closed compiler must free everything. `yarn test:leak` runs
// it; how to read a failure: TESTING_DOCS.md#leak-cases.

const casesPath = path.join(__dirname, "..", "configCases");

// A case's output snapshots belong to ConfigTestCases; matched under this
// file's test names they would be missing, which fails a `--ci` run.
expect.extend({
	toMatchSnapshot: () => ({ pass: true, message: () => "" })
});

// Cases matching `LEAK_CASES` (`category/name`), to check a few by hand.
const filter = process.env.LEAK_CASES
	? new RegExp(process.env.LEAK_CASES)
	: null;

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
const SKIPPED = byCase([]);

/**
 * @param {Compiler | MultiCompiler} compiler what to run
 * @returns {Promise<void>} resolves once it ran, whether the build failed or not
 */
const run = async (compiler) => {
	await /** @type {Promise<void>} */ (
		new Promise((resolve) => {
			try {
				compiler.run(() => resolve());
			} catch (_err) {
				// a tap that throws on purpose abandons the build: nothing calls back
				resolve();
			}
		})
	);
	// A `MultiCompiler` calls back at its first failure while others still build,
	// and refuses to run again until they end: the rebuild would never happen.
	const compilers = "compilers" in compiler ? compiler.compilers : [compiler];
	while (compilers.some((each) => each.running)) {
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				setImmediate(resolve);
			})
		);
	}
};

/**
 * @param {string} testDirectory the case
 * @param {string} outputDirectory where it emits
 * @param {string} name `category/name`, for its heap snapshot
 * @param {LeakConfig} config the suite
 * @returns {Promise<{ heldPrevious: number, all: Tracked[] }>} how many of the first build's compilations the open compiler kept after the second, and everything both builds made
 */
const buildTwice = async (testDirectory, outputDirectory, name, config) => {
	const webpack = require("../..");

	// fresh case modules that share webpack itself, so what a case takes from
	// webpack is the compiler's own: its classes, hooks and helpers
	const loaded = prepareOptions(
		loadWatchConfig(
			path.join(testDirectory, "webpack.config.js"),
			`${casesPath}${path.sep}`
		),
		{ testPath: outputDirectory }
	);
	const options = await loaded;
	const list = /** @type {Configuration[]} */ (
		Array.isArray(options) ? options : [options]
	);
	const cacheDirectory = path.join(
		__dirname,
		"..",
		"js",
		".cache",
		config.name,
		name
	);
	// a cache an earlier run left would change what the case builds
	rimraf.sync(cacheDirectory);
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
		if (config.cache) {
			// as the config case runner does, one cache per compiler of the case
			each.cache = {
				cacheDirectory,
				name:
					each.cache && each.cache !== true
						? /** @type {FileCacheOptions} */ (each.cache).name
						: `config-${index}`,
				...config.cache,
				type: "filesystem"
			};
		}
		if (!each.snapshot) each.snapshot = {};
		if (!each.snapshot.managedPaths) {
			each.snapshot.managedPaths = [path.resolve(__dirname, "../../node_modules")];
		}
	}
	/** @type {Tracked[]} */
	const all = [];
	/** @type {Tracked[]} */
	const previous = [];
	/** @type {Tracked[]} */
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
		trackBuild(compilation, (ref) => {
			all.push(ref);
			current.push(ref);
		});
	};
	for (const each of "compilers" in compiler
		? compiler.compilers
		: [compiler]) {
		all.push(new WeakRef(each));
		each.hooks.thisCompilation.tap(config.name, track);
	}
	try {
		await run(compiler);
		previous.push(...current.splice(0));
		await run(compiler);
		// a rebuild must free the build before it while the compiler is still open
		const heldPrevious = await collect(previous);
		if (heldPrevious > 0) snapshot(config.name, `${name}-rebuild`);
		return { heldPrevious, all };
	} finally {
		await close(compiler);
	}
};

/**
 * @param {string} testDirectory the case
 * @param {string} outputDirectory where it emits
 * @param {string} name `category/name`, for its heap snapshot
 * @param {LeakConfig} config the suite
 * @returns {Promise<{ heldPrevious: number, alive: number, open: string[] }>} how many of the first build's compilations the rebuild kept, how many compilers and compilations outlived closing, and what it left running
 */
const leaked = async (testDirectory, outputDirectory, name, config) => {
	const before = activeResources();
	rimraf.sync(outputDirectory);
	// as the config case runner does: a case's hook may write there first
	fs.mkdirSync(outputDirectory, { recursive: true });
	const { heldPrevious, all } = await buildTwice(
		testDirectory,
		outputDirectory,
		name,
		config
	);
	const alive = await collect(all);
	if (alive > 0) snapshot(config.name, name);
	return { heldPrevious, alive, open: leftOpen(before) };
};

/**
 * Describes the leak check of every config case for one suite.
 * @param {LeakConfig} config the suite
 * @returns {void}
 */
const describeCases = (config) =>
describe(config.name, () => {
	if (typeof global.gc !== "function") {
		it("needs --expose-gc", () => {
			throw new Error("run with node --expose-gc, as `yarn test:leak` does");
		});

		return;
	}
	const knownLeaks = new Map([
		...KNOWN_LEAKS,
		...byCase(config.knownLeaks || [])
	]);
	const skipped = new Map([...SKIPPED, ...byCase(config.skipped || [])]);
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
				if (filter && !filter.test(name)) continue;
				if (skipped.has(name)) continue;
				const filterPath = path.join(testDirectory, "test.filter.js");
				if (
					fs.existsSync(filterPath) &&
					!require(filterPath)(config)
				) {
					continue;
				}
				const outputDirectory = path.join(
					__dirname,
					"..",
					"js",
					config.name,
					category,
					testName
				);
				const known = knownLeaks.get(name);

				(known === undefined ? it : it.skip)(
					known === undefined
						? `${testName} frees every compiler and compilation`
						: `${testName} leaks: ${known}`,
					async () => {
						expect(await leaked(testDirectory, outputDirectory, name, config)).toEqual({
							heldPrevious: 0,
							alive: 0,
							open: []
						});
					},
					120000
				);
			}
		});
	}
});

// eslint-disable-next-line jest/no-export
module.exports = { describeCases };
