"use strict";

/** @import { Configuration, Compiler, Stats, StatsChunkGroup, StatsCompilation } from "../../" */
/** @import Compilation from "../../lib/Compilation.js" */
/** @import { ModuleExports, ModuleScope, TestConfig } from "../harness/runner/index.js" */

require("../helpers/warmup-webpack");

/** @typedef {{ name: string, tests: string[] }} Category */
/**
 * @typedef {object} SuiteConfig
 * @property {string} name suite name
 * @property {string | string[]=} target target
 */
/**
 * @typedef {object} HotTestConfig
 * @property {((scope: ModuleScope, options: Configuration) => void)=} moduleScope
 * @property {TestConfig["setupDocument"]=} setupDocument prepare the page once per run, before any bundle executes
 * @property {boolean=} unminified keep the output unminified in a `WEBPACK_TEST_MINIMIZE` run, as the case's tests read the code webpack generates
 */
/** @typedef {(err: Error | null, stats?: StatsCompilation) => void} RunCallback */

const path = require("path");
const fs = require("graceful-fs");
/** @type {{ sync: (p: string) => void }} */
const rimraf = require("rimraf");
const { TestRunner } = require("../harness/runner");
const {
	reportAnalyzableConformance
} = require("../helpers/analyzableConformance");
const capMinimizeEcma = require("../helpers/capMinimizeEcma");
const checkArrayExpectation = require("../helpers/checkArrayExpectation");
const createLazyTestEnv = require("../helpers/createLazyTestEnv");
const deprecationTracking = require("../helpers/deprecationTracking");
const minimizeInline = require("../helpers/minimizeInline");
const minimizesCase = require("../helpers/minimizesCase");
const supportsObjectHasOwn = require("../helpers/supportsObjectHasOwn");
const supportsOptionalChaining = require("../helpers/supportsOptionalChaining");
const testTimeout = require("../helpers/testTimeout");

const testRootDirectory = path.join(__dirname, "..");

/**
 * The compilation as webpack's own class, which `types.d.ts` does not describe
 * in full.
 * @param {Stats} stats the stats of a finished build
 * @returns {Compilation} the compilation they hold
 */
const internalCompilation = (stats) => {
	// Loaded here: `Compilation` wraps hooks with `util.deprecate` on load, which
	// must happen after `deprecationTracking` patches it.
	const InternalCompilation = require("../../lib/Compilation");

	const { compilation } = stats;
	if (!(compilation instanceof InternalCompilation)) {
		throw new Error("the stats hold a compilation webpack did not make");
	}
	return compilation;
};

const casesPath = path.join(testRootDirectory, "hotCases");
/** @type {Category[]} */
const categories = fs
	.readdirSync(casesPath)
	.filter((dir) => fs.statSync(path.join(casesPath, dir)).isDirectory())
	.map((cat) => ({
		name: cat,
		tests: fs
			.readdirSync(path.join(casesPath, cat))
			.filter((folder) => !folder.includes("_"))
	}));

/**
 * @param {SuiteConfig} config suite config
 */
const describeCases = (config) => {
	// universal targets run the same (ESM) bundle once per environment; the
	// suite forces module output, so probe with `output.module` set
	const isUniversal = TestRunner.isUniversalTarget({
		target: config.target,
		output: { module: true }
	});

	describe(config.name, () => {
		for (const category of categories) {
			// `universal` cases only run in the universal suite, and vice versa.
			if ((category.name === "universal") !== isUniversal) {
				continue;
			}

			describe(category.name, () => {
				for (const testName of category.tests) {
					const testDirectory = path.join(casesPath, category.name, testName);
					const filterPath = path.join(testDirectory, "test.filter.js");
					if (fs.existsSync(filterPath) && !require(filterPath)(config)) {
						// eslint-disable-next-line jest/no-disabled-tests
						describe.skip(testName, () => {
							it("filtered", () => {});
						});

						continue;
					}

					describe(testName, () => {
						/** @type {Compiler} */
						let compiler;

						afterAll((callback) => {
							compiler.close(callback);
							// release the compiler once the suite is over
							compiler = /** @type {Compiler} */ (
								/** @type {Compiler | undefined} */ (undefined)
							);
						});

						it(`${testName} should compile`, (done) => {
							const webpack = require("../..");

							const outputDirectory = path.join(
								testRootDirectory,
								"js",
								`hot-cases-${config.name}`,
								category.name,
								testName
							);
							rimraf.sync(outputDirectory);
							const recordsPath = path.join(outputDirectory, "records.json");
							const fakeUpdateLoaderOptions = {
								updateIndex: 0
							};
							// when the lazy-compilation backend last activated a module since the
							// previous re-run; NEXT_DEFERRED waits for this rather than a fixed delay
							/** @type {number | undefined} */
							let lastActivation;
							const configPath = path.join(testDirectory, "webpack.config.js");
							/** @type {Configuration | ((env: { config: SuiteConfig }) => Configuration)} */
							let loadedOptions = /** @type {Configuration} */ ({});
							if (fs.existsSync(configPath)) loadedOptions = require(configPath);
							/** @type {Configuration} */
							const options =
								typeof loadedOptions === "function"
									? loadedOptions({ config })
									: loadedOptions;
							if (!options.mode) options.mode = "development";
							if (!options.devtool) options.devtool = false;
							if (!options.context) options.context = testDirectory;
							if (!options.entry) options.entry = "./index.js";
							if (!options.output) options.output = {};
							if (isUniversal) {
								// universal target requires ESM output to run in node and web
								if (options.output.module === undefined) {
									options.output.module = true;
								}
								if (options.output.chunkFormat === undefined) {
									options.output.chunkFormat = "module";
								}
							}
							if (!options.output.environment) options.output.environment = {};
							if (
								options.output.environment.optionalChaining === undefined &&
								!supportsOptionalChaining()
							) {
								// generated runtime runs in this Node.js process; avoid `?.` on Node < 14
								options.output.environment.optionalChaining = false;
							}
							if (
								options.output.environment.hasOwn === undefined &&
								!supportsObjectHasOwn()
							) {
								// generated runtime runs in this Node.js process; avoid `Object.hasOwn` on Node < 16.9
								options.output.environment.hasOwn = false;
							}
							if (!options.output.path) options.output.path = outputDirectory;
							if (!options.output.filename) {
								options.output.filename = `bundle${
									options.output.module ? ".mjs" : ".js"
								}`;
							}
							if (!options.output.chunkFilename) {
								options.output.chunkFilename = `[name].chunk.[fullhash]${
									options.output.module ? ".mjs" : ".js"
								}`;
							}
							if (options.output.pathinfo === undefined) {
								options.output.pathinfo = true;
							}
							if (options.output.publicPath === undefined) {
								options.output.publicPath = "https://test.cases/path/";
							}
							if (options.output.library === undefined) {
								options.output.library = {
									type: options.output.module ? "module" : "commonjs2"
								};
							}
							if (!options.optimization) options.optimization = {};
							if (!options.optimization.moduleIds) {
								options.optimization.moduleIds = "named";
							}
							if (
								minimizesCase(testDirectory) &&
								!options.optimization.minimize
							) {
								options.optimization.minimize = true;
								capMinimizeEcma(options);
								minimizeInline(options);
							}
							if (!options.module) options.module = {};
							if (!options.module.rules) options.module.rules = [];
							options.module.rules.push({
								loader: path.join(
									testRootDirectory,
									"hotCases",
									"fake-update-loader.js"
								),
								enforce: "pre"
							});
							if (!options.target) options.target = config.target;
							if (!options.plugins) options.plugins = [];
							options.plugins.push(
								new webpack.HotModuleReplacementPlugin(),
								new webpack.LoaderOptionsPlugin(fakeUpdateLoaderOptions)
							);
							if (!options.recordsPath) options.recordsPath = recordsPath;
							/** @type {HotTestConfig} */
							let testConfig = {};
							try {
								// try to load a test file
								testConfig = Object.assign(
									testConfig,
									require(path.join(testDirectory, "test.config.js"))
								);
							} catch (_err) {
								// ignored
							}

							const onCompiled = (
								/** @type {Error | null} */ err,
								/** @type {Stats} */ stats
							) => {
								const deprecations = deprecationTracker();
								if (err) return done(err);
								const jsonStats = stats.toJson({
									errorDetails: true
								});
								if (
									checkArrayExpectation(
										testDirectory,
										jsonStats,
										"error",
										"Error",
										options,
										done
									)
								) {
									return;
								}
								if (
									checkArrayExpectation(
										testDirectory,
										jsonStats,
										"warning",
										"Warning",
										options,
										done
									)
								) {
									return;
								}
								if (
									checkArrayExpectation(
										testDirectory,
										{ deprecations },
										"deprecation",
										"Deprecation",
										options,
										done
									)
								) {
									return;
								}

								const analyzableReport = reportAnalyzableConformance([
									{ compilation: internalCompilation(stats) }
								]);
								if (analyzableReport) {
									return done(new Error(analyzableReport));
								}

								/**
								 * Rebuilds for the next update and checks its errors and warnings.
								 * @param {RunCallback} callback receives the stats of the rebuild
								 */
								function runCompiler(callback) {
									fakeUpdateLoaderOptions.updateIndex++;
									lastActivation = undefined;
									const deprecationTracker = deprecationTracking.start();
									compiler.run((err, _stats) => {
										const stats = /** @type {Stats} */ (_stats);
										const deprecations = deprecationTracker();
										if (err) return callback(err);
										const jsonStats = stats.toJson({
											errorDetails: true
										});
										if (
											checkArrayExpectation(
												testDirectory,
												jsonStats,
												"error",
												`errors${fakeUpdateLoaderOptions.updateIndex}`,
												"Error",
												options,
												callback
											)
										) {
											return;
										}
										if (
											checkArrayExpectation(
												testDirectory,
												jsonStats,
												"warning",
												`warnings${fakeUpdateLoaderOptions.updateIndex}`,
												"Warning",
												options,
												callback
											)
										) {
											return;
										}
										if (
											checkArrayExpectation(
												testDirectory,
												{ deprecations },
												"deprecation",
												`deprecations${fakeUpdateLoaderOptions.updateIndex}`,
												"Deprecation",
												options,
												callback
											)
										) {
											return;
										}
										const analyzableReport = reportAnalyzableConformance([
											{
												compilation: internalCompilation(stats),
												name: `update ${fakeUpdateLoaderOptions.updateIndex}`
											}
										]);
										if (analyzableReport) {
											return callback(new Error(analyzableReport));
										}
										callback(null, jsonStats);
									});
								}

								const _stats = stats.toJson({ all: false, entrypoints: true });
								const { results } = TestRunner.runBundles({
									optionsArr: [options],
									outputDirectory,
									testConfig: {
										...testConfig,
										evaluateScriptOnAttached: true
									},
									category,
									testName,
									setupRunner: ({ runner }) => {
										if (testConfig.moduleScope) {
											testConfig.moduleScope(runner._moduleScope, options);
										}
										runner.mergeModuleScope({
											it: _it,
											beforeEach: _beforeEach,
											afterEach: _afterEach,
											STATE: jsonStats,
											NEXT: runCompiler,
											NEXT_DEFERRED: (/** @type {RunCallback} */ cb) => {
												// Under lazyCompilation, re-run only once a dynamic import's request reached the
												// backend — otherwise NEXT recompiles while the module is still a proxy, raising
												// "No update available" (actions run 22039709807). Wait 100ms past the last one.
												const start = Date.now();
												const poll = () => {
													const now = Date.now();
													if (
														now - start >= 1000 ||
														(lastActivation !== undefined &&
															now - lastActivation >= 100)
													) {
														runCompiler(cb);
													} else {
														setTimeout(poll, 10);
													}
												};
												poll();
											},
											// Re-run the same compilation version (without advancing the
											// fake-update index): lets a test wait out the lazy-compilation
											// activation race instead of relying on a single fixed delay.
											NEXT_RETRY: (/** @type {RunCallback} */ cb) => {
												fakeUpdateLoaderOptions.updateIndex--;
												runCompiler(cb);
											}
										});
									},
									getBundlePaths: (_i, _options, runner) => {
										const bundles = /** @type {NonNullable<StatsChunkGroup["assets"]>} */ (
											/** @type {Record<string, StatsChunkGroup>} */ (
												_stats.entrypoints
											).main.assets
										).map((i) => i.name);
										// universal expands to one runner per target; pick by its target
										const isWeb = isUniversal
											? runner.hasWebTarget()
											: config.target === "web";
										if (isWeb) {
											return bundles;
										}
										// node runs the JS entry only; skip CSS/other assets that may sort last
										const jsBundles = bundles.filter(
											(/** @type {string} */ n) => /\.[cm]?js$/.test(n)
										);
										const nodeBundles =
											jsBundles.length > 0 ? jsBundles : bundles;
										return [nodeBundles[nodeBundles.length - 1]];
									}
								});
								/** @type {Promise<ModuleExports[]>} */
								const executed = Promise.all(results);
								executed.then(
									() => {
										if (getNumberOfTests() < 1) {
											return done(new Error("No tests exported by test case"));
										}

										done();
									},
									(err) => {
										console.log(err);
										done(err);
									}
								);
							};
							const deprecationTracker = deprecationTracking.start();
							compiler = webpack(options);
							compiler.hooks.infrastructureLog.tap(
								"HotTestCasesTest",
								(name, _type, args) => {
									if (
										name === "LazyCompilationBackend" &&
										/ is now in use /.test(String(args && args[0]))
									) {
										lastActivation = Date.now();
									}
								}
							);
							compiler.run((err, stats) =>
								onCompiled(err, /** @type {Stats} */ (stats))
							);
						}, testTimeout(20000));

						const {
							it: _it,
							beforeEach: _beforeEach,
							afterEach: _afterEach,
							getNumberOfTests
						} = createLazyTestEnv(testTimeout(20000));
					});
				}
			});
		}
	});
};

// eslint-disable-next-line jest/no-export
module.exports.describeCases = describeCases;
// eslint-disable-next-line jest/no-export
module.exports.variants = require("./variants").hotTestCases;
