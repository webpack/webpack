"use strict";

const path = require("path");
const testDirectory = path.resolve(__dirname, "..");
const fs = require("graceful-fs");
const { Volume, createFsFromVolume } = require("memfs");

const webpack = require("../..");
const expectNoDeprecations = require("../helpers/expectNoDeprecations");

expectNoDeprecations();

describe("WatchDetection", () => {
	if (process.env.NO_WATCH_TESTS) {
		// eslint-disable-next-line jest/no-disabled-tests
		it.skip("long running tests excluded", () => {});

		return;
	}

	createTestCase(100, true);
	createTestCase(10, true);
	createTestCase(600, true);
	// One delay per place the two edits can land around the 50ms aggregation and
	// the 500ms build: both before it, astride its start, both during it, astride
	// its end, both after it.
	for (const changeTimeout of [10, 60, 100, 400, 1000]) {
		createTestCase(changeTimeout);
	}

	/**
	 * @param {number} changeTimeout change timeout
	 * @param {boolean=} invalidate need invalidate?
	 */
	function createTestCase(changeTimeout, invalidate) {
		describe(`time between changes ${changeTimeout}ms${
			invalidate ? " with invalidate call" : ""
		}`, () => {
			const fixturePath = path.join(
				testDirectory,
				"js",
				`temp-${changeTimeout}`
			);
			const filePath = path.join(fixturePath, "file.js");
			const file2Path = path.join(fixturePath, "file2.js");
			const loaderPath = path.join(
				testDirectory,
				"helpers/watch",
				"delay-loader.js"
			);
			// Scoped here rather than to the test: a timed-out or errored test never
			// reaches its own cleanup, and an interval still writing into the fixture
			// during `afterAll` fails the case after it has already finished.
			/** @type {NodeJS.Timeout | undefined} */
			let retry;

			beforeAll(() => {
				try {
					fs.mkdirSync(fixturePath, { recursive: true });
				} catch (_err) {
					// empty
				}
				fs.writeFileSync(filePath, "require('./file2')", "utf8");
				fs.writeFileSync(file2Path, "original", "utf8");
			});

			afterAll((done) => {
				if (retry) clearInterval(retry);
				setTimeout(() => {
					try {
						fs.unlinkSync(filePath);
					} catch (_err) {
						// empty
					}
					try {
						fs.unlinkSync(file2Path);
					} catch (_err) {
						// empty
					}
					try {
						fs.rmdirSync(fixturePath);
					} catch (_err) {
						// empty
					}
					done();
				}, 100); // cool down a bit
			});

			it("should build the bundle correctly", (done) => {
				const compiler = webpack({
					mode: "development",
					entry: `${loaderPath}!${filePath}`,
					output: {
						path: "/directory",
						filename: "bundle.js"
					}
				});
				const memfs = (compiler.outputFileSystem =
					/** @type {import("../../").OutputFileSystem & import("memfs").IFs} */ (
						createFsFromVolume(new Volume())
					));
				/** @type {(() => void) | null | undefined} */
				let onChange;
				compiler.hooks.done.tap("WatchDetectionTest", () => {
					if (onChange) onChange();
				});

				/** @type {import("../../").Watching} */
				let watcher;

				step1();

				/**
				 * @returns {void}
				 */
				function step1() {
					onChange = () => {
						if (
							memfs.readFileSync("/directory/bundle.js") &&
							memfs
								.readFileSync("/directory/bundle.js")
								.toString()
								.includes("original")
						) {
							step2();
						}
					};

					// No `poll` here: watchpack's WATCHPACK_POLLING overrides the option
					// on every watcher, and the harness sets it for the runtimes whose
					// native watch is unreliable.
					watcher = /** @type {import("../../").Watching} */ (
						compiler.watch({ aggregateTimeout: 50 }, () => {})
					);
				}

				/**
				 * @returns {void}
				 */
				function step2() {
					onChange = () => {
						expect(compiler.modifiedFiles).toBeDefined();
						expect(compiler.removedFiles).toBeDefined();
					};

					fs.writeFile(
						filePath,
						"require('./file2'); again",
						"utf8",
						handleError
					);

					setTimeout(step3, changeTimeout);
				}

				/**
				 * @returns {void}
				 */
				function step3() {
					if (invalidate) watcher.invalidate();
					fs.writeFile(file2Path, "wrong", "utf8", handleError);

					setTimeout(step4, changeTimeout);
				}

				/**
				 * @returns {void}
				 */
				function step4() {
					onChange = () => {
						expect(compiler.modifiedFiles).toBeDefined();
						expect(compiler.removedFiles).toBeDefined();
						if (
							memfs
								.readFileSync("/directory/bundle.js")
								.toString()
								.includes("correct")
						) {
							step5();
						}
					};

					// This is the one step that advances only on a `done` carrying the new
					// content, so a watcher that drops or coalesces this single change
					// strands it. Re-touch until the rebuild carrying it arrives.
					fs.writeFile(file2Path, "correct", "utf8", handleError);
					retry = setInterval(() => {
						fs.writeFile(file2Path, "correct", "utf8", handleError);
					}, 500);
					retry.unref();
				}

				/**
				 * @returns {void}
				 */
				function step5() {
					onChange = null;
					if (retry) clearInterval(retry);
					retry = undefined;

					watcher.close(() => {
						setTimeout(done, 500);
					});
				}

				/**
				 * @param {NodeJS.ErrnoException | null} err err
				 */
				function handleError(err) {
					if (err) done(err);
				}
			});
		});
	}
});
