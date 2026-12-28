"use strict";

const fs = require("fs");
const path = require("path");
const rimraf = require("rimraf");
const {
	activeResources,
	byCase,
	collect,
	leftOpen,
	snapshot,
	trackBuild
} = require("../helpers/leakCheck");
const loadWatchConfig = require("../helpers/loadWatchConfig");
const supportsObjectHasOwn = require("../helpers/supportsObjectHasOwn");
const supportsOptionalChaining = require("../helpers/supportsOptionalChaining");

/** @import { Compiler, Configuration, FileCacheOptions } from "../.." */
/** @import { Tracked } from "../helpers/leakCheck.js" */
/** @import { LeakConfig } from "./LeakConfigCases.js" */
/** @typedef {{ name: string, target: string | string[] }} Suite */
/** @typedef {Configuration | ((env: { config: Suite }) => Configuration)} HotConfig */

// Every hot case built through its updates, then closed: each update must free
// the build before it, and closing must free everything. How to read a failure:
// TESTING_DOCS.md#leak-cases.

const casesPath = path.join(__dirname, "..", "hotCases");
const fakeUpdateLoader = path.join(casesPath, "fake-update-loader.js");
// the hot case runner's node variant, which every case but the universal ones runs under
/** @type {Suite} */
const nodeSuite = { name: "node", target: "node" };
// and its universal variant, for the `universal` cases alone
/** @type {Suite} */
const universalSuite = { name: "universal", target: ["web", "node"] };

// Cases matching `LEAK_CASES` (`category/name`), to check a few by hand.
const filter = process.env.LEAK_CASES
	? new RegExp(process.env.LEAK_CASES)
	: null;

// Cases that leak today, by what keeps them, skipped until the fix lands;
// remove the entry with the fix, or the case goes unchecked.
const KNOWN_LEAKS = byCase([]);

// Cases only the hot case runner builds as meant, or that hold their build on
// purpose; what keeps them is no leak of webpack's.
const SKIPPED = byCase([]);

const UPDATE_SEPARATOR = /---+\r?\n/g;

/**
 * @param {string} directory a case or one of its directories
 * @returns {number} the most updates any of its files lists, as the fake update loader splits them
 */
const countUpdates = (directory) => {
	let updates = 1;
	for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
		const file = path.join(directory, entry.name);
		if (entry.isDirectory()) {
			// a case's own `node_modules` holds fixtures with updates too
			updates = Math.max(updates, countUpdates(file));
		} else if (entry.isFile()) {
			const parts = fs.readFileSync(file, "utf8").split(UPDATE_SEPARATOR);
			updates = Math.max(updates, parts.length);
		}
	}
	return updates;
};

/**
 * @param {Compiler} compiler what to run
 * @returns {Promise<void>} resolves once it ran, with or without build errors; rejects when the run itself fails
 */
const run = (compiler) =>
	new Promise((resolve, reject) => {
		compiler.run((err) => (err ? reject(err) : resolve()));
	});

/**
 * @param {Compiler} compiler what to close
 * @returns {Promise<void>} resolves once it closed; rejects when closing fails
 */
const closeOrFail = (compiler) =>
	new Promise((resolve, reject) => {
		compiler.close((err) => (err ? reject(err) : resolve()));
	});

/**
 * @param {string} testDirectory the case
 * @param {string} outputDirectory where it emits
 * @param {string} name `category/name`, for its heap snapshot
 * @param {Suite} suite the hot case runner's variant the case runs under
 * @param {LeakConfig} config the suite
 * @returns {Promise<{ heldPrevious: number, all: Tracked[] }>} how many earlier builds' compilations the open compiler kept after the last update, and everything the builds made
 */
const buildUpdates = async (
	testDirectory,
	outputDirectory,
	name,
	suite,
	config
) => {
	const webpack = require("../..");

	const configPath = path.join(testDirectory, "webpack.config.js");
	// fresh fixture modules that share webpack itself, so a plugin a fixture
	// takes from `require("webpack")` taps the same hooks as the compiler
	/** @type {HotConfig} */
	const loaded = fs.existsSync(configPath)
		? /** @type {HotConfig} */ (
				loadWatchConfig(configPath, `${casesPath}${path.sep}`)
		  )
		: {};
	/** @type {Configuration} */
	const options =
		typeof loaded === "function" ? loaded({ config: suite }) : loaded;
	const updateOptions = { updateIndex: 0 };
	// the hot case runner's defaults, which a case's own configuration expects
	if (!options.mode) options.mode = "development";
	if (!options.devtool) options.devtool = false;
	if (!options.context) options.context = testDirectory;
	if (!options.entry) options.entry = "./index.js";
	if (!options.output) options.output = {};
	if (suite === universalSuite) {
		// a universal target runs one ECMAScript module bundle in node and web
		if (options.output.module === undefined) options.output.module = true;
		if (options.output.chunkFormat === undefined) {
			options.output.chunkFormat = "module";
		}
	}
	if (!options.output.environment) options.output.environment = {};
	if (
		options.output.environment.optionalChaining === undefined &&
		!supportsOptionalChaining()
	) {
		options.output.environment.optionalChaining = false;
	}
	if (
		options.output.environment.hasOwn === undefined &&
		!supportsObjectHasOwn()
	) {
		options.output.environment.hasOwn = false;
	}
	if (!options.output.path) options.output.path = outputDirectory;
	if (!options.output.filename) {
		options.output.filename = `bundle${options.output.module ? ".mjs" : ".js"}`;
	}
	if (!options.output.chunkFilename) {
		options.output.chunkFilename = `[name].chunk.[fullhash]${
			options.output.module ? ".mjs" : ".js"
		}`;
	}
	if (options.output.pathinfo === undefined) options.output.pathinfo = true;
	if (options.output.publicPath === undefined) {
		options.output.publicPath = "https://test.cases/path/";
	}
	if (options.output.library === undefined) {
		options.output.library = {
			type: options.output.module ? "module" : "commonjs2"
		};
	}
	if (!options.optimization) options.optimization = {};
	if (!options.optimization.moduleIds) options.optimization.moduleIds = "named";
	if (!options.module) options.module = {};
	if (!options.module.rules) options.module.rules = [];
	options.module.rules.push({ loader: fakeUpdateLoader, enforce: "pre" });
	if (!options.target) options.target = suite.target;
	if (!options.plugins) options.plugins = [];
	options.plugins.push(
		new webpack.HotModuleReplacementPlugin(),
		new webpack.LoaderOptionsPlugin(updateOptions)
	);
	if (!options.recordsPath) {
		options.recordsPath = path.join(outputDirectory, "records.json");
	}
	if (config.cache) {
		const ownCache =
			options.cache &&
			/** @type {FileCacheOptions} */ (options.cache).type === "filesystem"
				? /** @type {FileCacheOptions} */ (options.cache)
				: undefined;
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
		// the suite's cache under the case's own options
		options.cache = {
			...config.cache,
			...ownCache,
			type: "filesystem",
			cacheDirectory
		};
	}
	options.infrastructureLogging = { level: "none" };

	/** @type {Tracked[]} */
	const all = [];
	/** @type {Tracked[][]} */
	const builds = [];
	const compiler = webpack(options);
	all.push(new WeakRef(compiler));
	compiler.hooks.thisCompilation.tap(config.name, (compilation) => {
		/** @type {Tracked[]} */
		const build = [];
		builds.push(build);
		trackBuild(compilation, (ref) => {
			all.push(ref);
			build.push(ref);
		});
	});
	try {
		const updates = countUpdates(testDirectory);
		for (let index = 0; index < updates; index++) {
			updateOptions.updateIndex = index;
			await run(compiler);
		}
		// the compiler may keep its last build, and nothing before it
		const heldPrevious = await collect(builds.slice(0, -1).flat());
		if (heldPrevious > 0) snapshot(config.name, `${name}-rebuild`);
		return { heldPrevious, all };
	} finally {
		await closeOrFail(compiler);
	}
};

/**
 * @param {string} testDirectory the case
 * @param {string} name `category/name`
 * @param {Suite} suite the hot case runner's variant the case runs under
 * @param {LeakConfig} config the suite
 * @returns {Promise<{ heldPrevious: number, alive: number, open: string[] }>} how many earlier builds' compilations an update kept, how many compilers and compilations outlived closing, and what it left running
 */
const leaked = async (testDirectory, name, suite, config) => {
	const before = activeResources();
	const outputDirectory = path.join(__dirname, "..", "js", config.name, name);
	rimraf.sync(outputDirectory);
	fs.mkdirSync(outputDirectory, { recursive: true });
	const { heldPrevious, all } = await buildUpdates(
		testDirectory,
		outputDirectory,
		name,
		suite,
		config
	);
	const alive = await collect(all);
	if (alive > 0) snapshot(config.name, name);
	return { heldPrevious, alive, open: leftOpen(before) };
};

/**
 * Describes the leak check of every hot case for one suite.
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
		// the universal cases run under a target of their own
		const suite = category === "universal" ? universalSuite : nodeSuite;

		describe(category, () => {
			for (const testName of fs.readdirSync(categoryDirectory).sort()) {
				// the hot case runner skips these too
				if (testName.includes("_")) continue;
				const name = `${category}/${testName}`;
				const testDirectory = path.join(categoryDirectory, testName);
				if (!fs.statSync(testDirectory).isDirectory()) continue;
				if (filter && !filter.test(name)) continue;
				if (skipped.has(name)) continue;
				const filterPath = path.join(testDirectory, "test.filter.js");
				if (fs.existsSync(filterPath) && !require(filterPath)(suite)) {
					continue;
				}
				const known = knownLeaks.get(name);

				(known === undefined ? it : it.skip)(
					known === undefined
						? `${testName} frees every build but the last, then everything`
						: `${testName} leaks: ${known}`,
					async () => {
						expect(await leaked(testDirectory, name, suite, config)).toEqual({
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
