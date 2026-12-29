"use strict";

require("./helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const rimraf = require("rimraf");
const {
	byCase,
	close,
	inBatches,
	leaksOf,
	trackBuild
} = require("./helpers/leakCheck");
const { createOptions, variants } = require("./templates/TestCases");

/** @import { Compilation, Compiler } from ".." */
/** @import { SuiteConfig } from "./templates/TestCases.js" */
/** @import { Built, LeakCase, Tracked } from "./helpers/leakCheck.js" */

// Every `cases/` case built twice, then closed, under a few of the option sets
// its suites use: the rebuild must free the build before it, and closing must
// free everything. How to read a failure: TESTING_DOCS.md#leak-cases.

const casesPath = path.join(__dirname, "cases");

// Cases matching `LEAK_CASES` (`category/name`), to check a few by hand.
const filter = process.env.LEAK_CASES
	? new RegExp(process.env.LEAK_CASES)
	: null;

// what the variants add up to: plain, ECMAScript module output, eval source
// maps, every production option with hot module replacement, and the
// filesystem cache
const SUITES = [
	variants.normal,
	variants.module,
	variants["devtool-eval-source-map"],
	variants["all-combined"],
	variants["cache-pack"]
];

// Cases that leak today, by what keeps them, skipped until the fix lands;
// remove the entry with the fix, or the case goes unchecked.
const KNOWN_LEAKS = byCase([
	[
		"@webdiscus/pug-loader keeps the last loader context in its static `Dependency.loaderContext`",
		["loaders/context", "loaders/pug-loader"]
	]
]);

/**
 * @param {Compiler} compiler what to run
 * @returns {Promise<void>} resolves once it ran, whether the build failed or not
 */
const run = (compiler) =>
	new Promise((resolve) => {
		compiler.run(() => resolve());
	});

/**
 * @param {SuiteConfig} suite the option set
 * @param {string} category the case's category
 * @param {string} testName the case
 * @returns {Promise<Built>} what both builds made, and the compiler, still open
 */
const buildTwice = async (suite, category, testName) => {
	const webpack = require("..");

	const outputDirectory = path.join(
		__dirname,
		"js",
		"LeakTestCases",
		suite.name,
		category,
		testName
	);
	const cacheDirectory = path.join(
		__dirname,
		"js",
		".cache",
		"LeakTestCases",
		suite.name,
		category,
		testName
	);
	rimraf.sync(outputDirectory);
	rimraf.sync(cacheDirectory);
	const options = createOptions(
		suite,
		category,
		testName,
		outputDirectory,
		cacheDirectory
	);
	options.infrastructureLogging = { level: "none" };
	/** @type {Tracked[]} */
	const all = [];
	/** @type {Tracked[]} */
	let current = [];
	const compiler = webpack(options);
	all.push(new WeakRef(compiler));
	compiler.hooks.thisCompilation.tap(
		"LeakTestCases",
		/**
		 * @param {Compilation} compilation a build's compilation
		 */
		(compilation) => {
			trackBuild(compilation, (ref) => {
				all.push(ref);
				current.push(ref);
			});
		}
	);
	try {
		await run(compiler);
		const previous = current;
		current = [];
		await run(compiler);
		return { compiler, previous, all };
	} catch (err) {
		await close(compiler);
		throw err;
	}
};

describe("LeakTestCases", () => {
	if (typeof global.gc !== "function") {
		it("needs --expose-gc", () => {
			throw new Error("run with node --expose-gc, as `yarn test:leak` does");
		});

		return;
	}
	for (const suite of SUITES) {
		describe(suite.name, () => {
			for (const category of fs.readdirSync(casesPath).sort()) {
				const categoryDirectory = path.join(casesPath, category);
				if (!fs.statSync(categoryDirectory).isDirectory()) continue;

				describe(category, () => {
					/** @type {LeakCase[]} */
					const cases = [];
					for (const testName of fs.readdirSync(categoryDirectory).sort()) {
						// `_` names a fixture directory, as in `TestCases.js`
						if (testName.includes("_")) continue;
						const name = `${category}/${testName}`;
						const testDirectory = path.join(categoryDirectory, testName);
						if (!fs.statSync(testDirectory).isDirectory()) continue;
						if (filter && !filter.test(name)) continue;
						const filterPath = path.join(testDirectory, "test.filter.js");
						if (fs.existsSync(filterPath) && !require(filterPath)(suite)) {
							continue;
						}
						const known = KNOWN_LEAKS.get(name);

						if (known !== undefined) {
							// eslint-disable-next-line jest/no-disabled-tests
							it.skip(`${testName} leaks: ${known}`, () => {});

							continue;
						}
						cases.push({
							name: `${suite.name}-${name}`,
							build: () => buildTwice(suite, category, testName)
						});
					}
					for (const batch of inBatches(cases)) {
						it(`${batch.map((each) => each.name).join(", ")} free every build, then everything`, async () => {
							expect(await leaksOf("LeakTestCases", batch)).toEqual({
								leaks: {},
								open: []
							});
						}, 240000);
					}
				});
			}
		});
	}
});
