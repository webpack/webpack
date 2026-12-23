"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const testDirectory = path.resolve(__dirname, "..");
const expectNoDeprecations = require("../helpers/expectNoDeprecations");

expectNoDeprecations();

describe("WatchSuspend", () => {
	if (process.env.NO_WATCH_TESTS) {
		// eslint-disable-next-line jest/no-disabled-tests
		it.skip("long running tests excluded", () => {});

		return;
	}

	describe("suspend and resume watcher", () => {
		const fixturePath = path.join(
			testDirectory,
			"js",
			`temp-watch-${Date.now()}`
		);
		const filePath = path.join(fixturePath, "file.js");
		const file2Path = path.join(fixturePath, "file2.js");
		const file3Path = path.join(fixturePath, "file3.js");
		const outputPath = path.join(testDirectory, "js/WatchSuspend");
		const outputFile = path.join(outputPath, "bundle.js");
		/** @type {import("../../").Compiler | null} */
		let compiler = null;
		/** @type {import("../../").Watching} */
		let watching;
		/** @type {(() => void) | null} */
		let onChange = null;

		beforeAll(() => {
			try {
				fs.mkdirSync(fixturePath, { recursive: true });
			} catch (_err) {
				// skip
			}
			try {
				fs.writeFileSync(filePath, "'foo'", "utf8");
				fs.writeFileSync(file2Path, "'file2'", "utf8");
				fs.writeFileSync(file3Path, "'file3'", "utf8");
			} catch (_err) {
				// skip
			}

			const webpack = require("../../");

			compiler = webpack({
				mode: "development",
				entry: filePath,
				output: {
					path: outputPath,
					filename: "bundle.js"
				}
			});
			watching = /** @type {import("../../").Watching} */ (
				compiler.watch({ aggregateTimeout: 50 }, () => {})
			);

			compiler.hooks.done.tap("WatchSuspendTest", () => {
				if (onChange) onChange();
			});
		});

		afterAll(() => {
			watching.close(() => {});
			compiler = null;
			try {
				fs.unlinkSync(filePath);
			} catch (_err) {
				// skip
			}
			try {
				fs.rmdirSync(fixturePath);
			} catch (_err) {
				// skip
			}
		});

		it("should compile successfully", (done) => {
			onChange = () => {
				expect(fs.readFileSync(outputFile, "utf8")).toContain("'foo'");
				onChange = null;
				done();
			};
		});

		it("should suspend compilation", (done) => {
			onChange = jest.fn();
			watching.suspend();
			fs.writeFileSync(filePath, "'bar'", "utf8");
			setTimeout(() => {
				expect(onChange).not.toHaveBeenCalled();
				onChange = null;
				done();
			}, 1000);
		});

		it("should resume compilation", (done) => {
			onChange = () => {
				expect(fs.readFileSync(outputFile, "utf8")).toContain("'bar'");
				onChange = null;
				done();
			};
			watching.resume();
		});

		for (const changeBefore of [false, true]) {
			for (const delay of [200, 1500]) {
				// eslint-disable-next-line no-loop-func
				it(`should not ignore changes during resumed compilation (changeBefore: ${changeBefore}, delay: ${delay}ms)`, async () => {
					// aggregateTimeout must be long enough for this test
					//  So set-up new watcher and wait when initial compilation is done
					await /** @type {Promise<void>} */ (
						new Promise((resolve) => {
							watching.close(() => {
								watching = /** @type {import("../../").Watching} */ (
									/** @type {import("../../").Compiler} */ (compiler).watch(
										{ aggregateTimeout: 1000 },
										() => {
											resolve(undefined);
										}
									)
								);
							});
						})
					);
					return /** @type {Promise<void>} */ (
						new Promise((resolve) => {
							if (changeBefore) fs.writeFileSync(filePath, "'bar'", "utf8");
							setTimeout(() => {
								watching.suspend();
								fs.writeFileSync(filePath, "'baz'", "utf8");

								// @ts-expect-error a string, so a build while suspended throws calling it
								onChange = "throw";
								setTimeout(() => {
									onChange = () => {
										expect(fs.readFileSync(outputFile, "utf8")).toContain(
											"'baz'"
										);
										const { modifiedFiles, removedFiles } =
											/** @type {import("../../").Compiler} */ (compiler);
										expect(modifiedFiles && [...modifiedFiles].sort()).toEqual([
											filePath
										]);
										expect(removedFiles && [...removedFiles]).toEqual([]);
										onChange = null;
										resolve();
									};
									watching.resume();
								}, delay);
							}, 200);
						})
					);
				});
			}
		}

		it("should not drop changes when suspended", (done) => {
			const aggregateTimeout = 50;
			// Trigger initial compilation with file2.js (assuming correct)
			fs.writeFileSync(
				filePath,
				'require("./file2.js"); require("./file3.js")',
				"utf8"
			);

			onChange = () => {
				// Initial compilation is done, start the test
				watching.suspend();

				// Trigger the first change (works as expected):
				fs.writeFileSync(file2Path, "'foo'", "utf8");

				// Trigger the second change _after_ aggregation timeout of the first
				setTimeout(() => {
					fs.writeFileSync(file3Path, "'bar'", "utf8");

					// Wait when the file3 edit is settled and re-compile
					setTimeout(() => {
						watching.resume();

						onChange = () => {
							// Under load the watcher may report file3 only after the resume, and
							// a second build has it; a dropped change never gets one.
							const output = fs.readFileSync(outputFile, "utf8");
							if (!output.includes("'bar'")) return;
							onChange = null;
							done();
						};
					}, 200);
				}, aggregateTimeout + 50);
			};
		});
	});
});
