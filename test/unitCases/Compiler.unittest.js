"use strict";

require("../helpers/warmup-webpack");

const path = require("path");
const testDirectory = path.resolve(__dirname, "..");
const { Volume, createFsFromVolume } = require("memfs");
const Stats = require("../../lib/stats/Stats");
const deprecationTracking = require("../helpers/deprecationTracking");

/** @import { IFs } from "memfs" */
/** @import { Compiler, InputFileSystem, OutputFileSystem } from "../../" */

/** @typedef {OutputFileSystem & IFs} MemoryOutputFileSystem */
/** @typedef {(file: string, data: string | Buffer, callback: (err: NodeJS.ErrnoException | null) => void) => void} WriteFileCallback */

/**
 * @param {IFs=} fs a memfs file system, a new empty one when omitted
 * @returns {MemoryOutputFileSystem} the file system, as the compiler's output file system
 */
const asOutputFileSystem = (fs = createFsFromVolume(new Volume())) =>
	/** @type {MemoryOutputFileSystem} */ (fs);

describe("Compiler", () => {
	/** @type {Compiler | undefined} */
	let compiler;

	afterEach((callback) => {
		if (compiler) {
			compiler.close(callback);
			compiler = undefined;
		} else {
			callback();
		}
	});

	describe("methods", () => {
		/** @type {Compiler | undefined} */
		let compiler;

		beforeEach(() => {
			const webpack = require("../..");

			compiler = webpack({
				entry: "./c",
				context: path.join(testDirectory, "fixtures"),
				output: {
					path: "/directory",
					pathinfo: true
				}
			});
		});

		afterEach((callback) => {
			if (compiler) {
				compiler.close(callback);
				compiler = undefined;
			} else {
				callback();
			}
		});

		/** @returns {Compiler} the compiler beforeEach created */
		const created = () => /** @type {Compiler} */ (compiler);

		it("default platform info", (done) => {
			const platform = created().platform;
			expect(platform.web).toBe(true);
			expect(platform.node).toBe(false);
			done();
		});

		describe("purgeInputFileSystem", () => {
			it("invokes purge() if inputFileSystem.purge", (done) => {
				const mockPurge = jest.fn();
				/** @type {Pick<InputFileSystem, "purge">} */
				const inputFileSystem = { purge: mockPurge };
				// purgeInputFileSystem only calls purge
				created().inputFileSystem = /** @type {InputFileSystem} */ (
					inputFileSystem
				);
				created().purgeInputFileSystem();
				expect(mockPurge).toHaveBeenCalledTimes(1);
				done();
			});

			it("does NOT invoke purge() if !inputFileSystem.purge", (done) => {
				const mockPurge = jest.fn();
				created().inputFileSystem = null;
				created().purgeInputFileSystem();
				expect(mockPurge).not.toHaveBeenCalled();
				done();
			});
		});

		describe("isChild", () => {
			it("returns booleanized this.parentCompilation", (done) => {
				/** @typedef {string | number | boolean | null | { what: string } | (string | number | boolean | null | never[] | (() => void))[]} ParentCompilationValue */
				// values of any type, to check how isChild turns them into a boolean
				const c =
					/** @type {Omit<Compiler, "parentCompilation"> & { parentCompilation: Compiler["parentCompilation"] | ParentCompilationValue }} */ (
						created()
					);
				c.parentCompilation = "stringyStringString";
				const response1 = created().isChild();
				expect(response1).toBe(true);

				c.parentCompilation = 123456789;
				const response2 = created().isChild();
				expect(response2).toBe(true);

				c.parentCompilation = {
					what: "I belong to an object"
				};
				const response3 = created().isChild();
				expect(response3).toBe(true);

				c.parentCompilation = ["Array", 123, true, null, [], () => {}];
				const response4 = created().isChild();
				expect(response4).toBe(true);

				c.parentCompilation = false;
				const response5 = created().isChild();
				expect(response5).toBe(false);

				c.parentCompilation = 0;
				const response6 = created().isChild();
				expect(response6).toBe(false);

				c.parentCompilation = null;
				const response7 = created().isChild();
				expect(response7).toBe(false);

				c.parentCompilation = "";
				const response8 = created().isChild();
				expect(response8).toBe(false);

				c.parentCompilation = Number.NaN;
				const response9 = created().isChild();
				expect(response9).toBe(false);
				done();
			});
		});
	});

	it("platformPlugin", (done) => {
		const webpack = require("../..");

		const compiler = webpack(
			/** @type {import("../../").Configuration} */ ({
				entry: "./c",
				context: path.join(testDirectory, "fixtures"),
				output: {
					path: "/directory"
				},
				plugins: [
					new (require("../../lib/config/PlatformPlugin"))({ node: true }),
					(compiler) => {
						compiler.hooks.afterEnvironment.tap("test", () => {
							const platform = compiler.platform;
							expect(platform.node).toBe(true);
							expect(platform.web).toBe(true);
						});
					}
				]
			})
		);
		compiler.close(done);
	});

	it("should run the shutdown hooks again on close after a build that followed a close", (done) => {
		const webpack = require("../..");

		const c = webpack({
			context: path.join(testDirectory, "fixtures"),
			entry: "./c",
			output: { path: "/directory" }
		});
		compiler = c;
		c.outputFileSystem = asOutputFileSystem();
		let shutdowns = 0;
		c.hooks.shutdown.tap("test", () => {
			shutdowns++;
		});
		c.run((err) => {
			if (err) return done(err);
			c.close((err) => {
				if (err) return done(err);
				expect(shutdowns).toBe(1);
				c.run((err) => {
					if (err) return done(err);
					c.close((err) => {
						if (err) return done(err);
						// The second build's cache must be flushed as well
						expect(shutdowns).toBe(2);
						done();
					});
				});
			});
		});
	});

	it("should release codeGenerationResults on close while Stats stays usable and afterDone still sees them (#15521)", (done) => {
		const webpack = require("../..");

		const compiler = webpack({
			context: path.join(testDirectory, "fixtures"),
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		/** @type {number} */
		let sizeSeenByAfterDone;
		compiler.hooks.afterDone.tap("Test", (stats) => {
			sizeSeenByAfterDone =
				/** @type {import("../../").CodeGenerationResults} */ (
					stats.compilation.codeGenerationResults
				).map.size;
		});
		compiler.run((err, stats) => {
			if (err) return done(err);
			const { compilation } = /** @type {import("../../").Stats} */ (stats);
			expect(
				/** @type {import("../../").CodeGenerationResults} */ (
					compilation.codeGenerationResults
				).map.size
			).toBeGreaterThan(0);
			// close() runs inside the run callback, i.e. before Compiler.run fires
			// afterDone. The release is deferred a microtask, so afterDone still
			// observes the results; assert via setTimeout once the defer ran.
			compiler.close((closeErr) => {
				if (closeErr) return done(closeErr);
				setTimeout(() => {
					expect(sizeSeenByAfterDone).toBeGreaterThan(0);
					expect(
						/** @type {import("../../").CodeGenerationResults} */ (
							compilation.codeGenerationResults
						).map.size
					).toBe(0);
					expect(
						typeof (/** @type {import("../../").Stats} */ (stats).toJson().hash)
					).toBe("string");
					done();
				}, 0);
			});
		});
	});

	/**
	 * @param {import("../../").AssetInfo} info info the asset carries
	 * @returns {import("../../").WebpackPluginInstance} a plugin emitting an asset which carries it
	 */
	function emitAssetWithFileAttributes(info) {
		const webpack = require("../..");
		const { RawSource } = require("webpack-sources");

		return {
			/**
			 * @param {import("../../").Compiler} compiler the compiler
			 * @returns {void}
			 */
			apply(compiler) {
				compiler.hooks.thisCompilation.tap("Test", (compilation) => {
					compilation.hooks.processAssets.tap(
						{
							name: "Test",
							stage: webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
						},
						() => {
							compilation.emitAsset(
								"stamped.txt",
								new RawSource("stamped"),
								info
							);
						}
					);
				});
			}
		};
	}

	it("should stamp an asset which carries times onto a file it did not rewrite", (done) => {
		const webpack = require("../..");

		const timestamps = {
			atime: Date.UTC(2020, 0, 2, 3, 4, 5),
			mtime: Date.UTC(2020, 0, 3, 4, 5, 6)
		};
		compiler = webpack({
			context: path.join(testDirectory, "fixtures"),
			mode: "production",
			entry: "./a",
			output: { path: "/directory", filename: "bundle.js" },
			plugins: [emitAssetWithFileAttributes({ timestamps })]
		});
		const volume = new Volume();
		const outputFileSystem = createFsFromVolume(volume);
		// the content the build emits, already on disk with times of its own, so
		// the emit compares it, writes nothing, and only the times are left to set
		volume.fromJSON({ "/directory/stamped.txt": "stamped" });
		outputFileSystem.utimesSync(
			"/directory/stamped.txt",
			new Date(0),
			new Date(0)
		);
		compiler.outputFileSystem = asOutputFileSystem(outputFileSystem);
		compiler.run((err, stats) => {
			if (err) return done(err);
			expect(
				/** @type {import("../../").Stats} */ (
					stats
				).compilation.comparedForEmitAssets.has("stamped.txt")
			).toBe(true);
			expect(outputFileSystem.statSync("/directory/stamped.txt").mtimeMs).toBe(
				timestamps.mtime
			);
			done();
		});
	});

	it("should write an immutable asset aside where output may lead outside", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: path.join(testDirectory, "fixtures"),
			mode: "production",
			entry: "./a",
			output: { path: "/directory", filename: "bundle.js", allowOutside: true },
			plugins: [emitAssetWithFileAttributes({ immutable: true })]
		});
		const outputFileSystem = createFsFromVolume(new Volume());
		/** @type {string[]} */
		const written = [];
		/** @type {OutputFileSystem} */
		const memory = asOutputFileSystem(outputFileSystem);
		// the form with no options, which the stand-ins below call
		const writeFile = /** @type {WriteFileCallback} */ (memory.writeFile);
		compiler.outputFileSystem = Object.assign({}, memory, {
			/** @type {typeof writeFile} */
			writeFile: (file, data, callback) => {
				written.push(String(file));
				writeFile(file, data, callback);
			}
		});
		compiler.run((err) => {
			if (err) return done(err);
			expect(written).not.toContain("/directory/stamped.txt");
			expect(
				outputFileSystem.readFileSync("/directory/stamped.txt", "utf8")
			).toBe("stamped");
			done();
		});
	});

	it("should write an immutable asset through a link leading nowhere where output may lead outside", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: path.join(testDirectory, "fixtures"),
			mode: "production",
			entry: "./a",
			output: { path: "/directory", filename: "bundle.js", allowOutside: true },
			plugins: [emitAssetWithFileAttributes({ immutable: true })]
		});
		const outputFileSystem = createFsFromVolume(new Volume());
		outputFileSystem.mkdirSync("/directory");
		outputFileSystem.mkdirSync("/elsewhere");
		outputFileSystem.symlinkSync(
			"/elsewhere/stamped.txt",
			"/directory/stamped.txt"
		);
		compiler.outputFileSystem = asOutputFileSystem(outputFileSystem);
		compiler.run((err) => {
			if (err) return done(err);
			expect(
				outputFileSystem.lstatSync("/directory/stamped.txt").isSymbolicLink()
			).toBe(true);
			expect(
				outputFileSystem.readFileSync("/elsewhere/stamped.txt", "utf8")
			).toBe("stamped");
			done();
		});
	});

	it("should write an immutable asset aside and move it into place", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: path.join(testDirectory, "fixtures"),
			mode: "production",
			entry: "./a",
			output: { path: "/directory", filename: "bundle.js" },
			plugins: [emitAssetWithFileAttributes({ immutable: true })]
		});
		const outputFileSystem = createFsFromVolume(new Volume());
		/** @type {string[]} */
		const written = [];
		/** @type {OutputFileSystem} */
		const memory = asOutputFileSystem(outputFileSystem);
		// the form with no options, which the stand-ins below call
		const writeFile = /** @type {WriteFileCallback} */ (memory.writeFile);
		const fileSystem = Object.assign({}, memory, {
			/** @type {typeof writeFile} */
			writeFile: (file, data, callback) => {
				written.push(String(file));
				writeFile(file, data, callback);
			},
			/**
			 * @param {string} from what to move
			 * @param {string} to where to move it
			 * @param {(err?: Error | null) => void} callback when moved
			 * @returns {void}
			 */
			rename(from, to, callback) {
				// a file system whose methods read `this`
				if (this !== fileSystem) return callback(new Error("no receiver"));
				outputFileSystem.rename(from, to, callback);
			}
		});
		compiler.outputFileSystem = fileSystem;
		compiler.run((err) => {
			if (err) return done(err);
			// a file the build may keep unread is never cut short under its name,
			// and is written aside under a short name of its own
			expect(written).not.toContain("/directory/stamped.txt");
			expect(
				written.filter((file) => file.startsWith("/directory/.webpack-"))
			).toEqual([
				expect.stringMatching(/^\/directory\/\.webpack-[\da-f]{16}\.tmp$/)
			]);
			// one that is not is written in place
			expect(written).toContain("/directory/bundle.js");
			expect(outputFileSystem.readdirSync("/directory").sort()).toEqual([
				"bundle.js",
				"stamped.txt"
			]);
			expect(
				outputFileSystem.readFileSync("/directory/stamped.txt", "utf8")
			).toBe("stamped");
			done();
		});
	});

	it("should write immutable assets aside under names nothing can guess", (done) => {
		const webpack = require("../..");

		/** @type {string[]} */
		const names = [];
		/**
		 * @param {() => void} next called once built
		 * @returns {void}
		 */
		const build = (next) => {
			const outputFileSystem = createFsFromVolume(new Volume());
			/** @type {OutputFileSystem} */
			const memory = asOutputFileSystem(outputFileSystem);
			// the form with no options, which the stand-ins below call
			const writeFile = /** @type {WriteFileCallback} */ (memory.writeFile);
			const built = webpack({
				context: path.join(testDirectory, "fixtures"),
				mode: "production",
				entry: "./a",
				output: { path: "/directory", filename: "bundle.js" },
				plugins: [emitAssetWithFileAttributes({ immutable: true })]
			});
			built.outputFileSystem = Object.assign({}, memory, {
				/** @type {typeof writeFile} */
				writeFile: (file, data, callback) => {
					if (String(file).startsWith("/directory/.webpack-")) {
						names.push(String(file));
					}
					writeFile(file, data, callback);
				}
			});
			built.run((err) => {
				if (err) return done(err);
				built.close(next);
			});
		};
		// a link put at the name a build of the same process would pick is
		// not where the next one writes
		build(() =>
			build(() => {
				expect(names).toHaveLength(2);
				expect(names[0]).not.toBe(names[1]);
				for (const name of names) {
					expect(name).toMatch(/^\/directory\/\.webpack-[\da-f]{16}\.tmp$/);
				}
				done();
			})
		);
	});

	it("should leave no immutable asset cut short when writing it fails", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: path.join(testDirectory, "fixtures"),
			mode: "production",
			entry: "./a",
			output: { path: "/directory", filename: "bundle.js" },
			plugins: [emitAssetWithFileAttributes({ immutable: true })]
		});
		const outputFileSystem = createFsFromVolume(new Volume());
		/** @type {OutputFileSystem} */
		const memory = asOutputFileSystem(outputFileSystem);
		// the form with no options, which the stand-ins below call
		const writeFile = /** @type {WriteFileCallback} */ (memory.writeFile);
		const fileSystem = Object.assign({}, memory, {
			/** @type {typeof writeFile} */
			writeFile: (file, data, callback) => {
				if (!String(file).startsWith("/directory/.webpack-")) {
					return writeFile(file, data, callback);
				}
				// as a full disk does: part of it is written, then it fails
				writeFile(file, "stamp", () => {
					callback(new Error("no space left on device"));
				});
			},
			/**
			 * @param {string} file what to remove
			 * @param {(err?: Error | null) => void} callback when removed
			 * @returns {void}
			 */
			unlink(file, callback) {
				// a file system whose methods read `this`
				if (this !== fileSystem) return callback(new Error("no receiver"));
				outputFileSystem.unlink(file, callback);
			}
		});
		compiler.outputFileSystem = fileSystem;
		compiler.run((err) => {
			expect(/** @type {Error} */ (err).message).toBe(
				"no space left on device"
			);
			expect(
				outputFileSystem
					.readdirSync("/directory")
					.filter((file) => String(file) !== "bundle.js")
			).toEqual([]);
			done();
		});
	});

	it("should write an immutable asset in place when it can't be moved there", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: path.join(testDirectory, "fixtures"),
			mode: "production",
			entry: "./a",
			output: { path: "/directory", filename: "bundle.js" },
			plugins: [emitAssetWithFileAttributes({ immutable: true })]
		});
		const outputFileSystem = createFsFromVolume(new Volume());
		compiler.outputFileSystem = Object.assign(
			{},
			asOutputFileSystem(outputFileSystem),
			{
				/**
				 * @param {string} from what to move
				 * @param {string} to where to move it
				 * @param {(err?: Error | null) => void} callback when moved
				 * @returns {void}
				 */
				rename(from, to, callback) {
					// as Windows does when a file there is held open
					callback(new Error("EPERM: operation not permitted, rename"));
				}
			}
		);
		compiler.run((err) => {
			if (err) return done(err);
			expect(outputFileSystem.readdirSync("/directory").sort()).toEqual([
				"bundle.js",
				"stamped.txt"
			]);
			expect(
				outputFileSystem.readFileSync("/directory/stamped.txt", "utf8")
			).toBe("stamped");
			done();
		});
	});

	it("should keep an immutable asset whose file is on disk", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: path.join(testDirectory, "fixtures"),
			mode: "production",
			entry: "./a",
			output: { path: "/directory", filename: "bundle.js" },
			plugins: [emitAssetWithFileAttributes({ immutable: true })]
		});
		const volume = new Volume();
		const outputFileSystem = createFsFromVolume(volume);
		volume.fromJSON({ "/directory/stamped.txt": "stamped" });
		compiler.outputFileSystem = asOutputFileSystem(outputFileSystem);
		compiler.run((err, stats) => {
			if (err) return done(err);
			const { compilation } = /** @type {import("../../").Stats} */ (stats);
			// accepted without reading it back
			expect(compilation.emittedAssets.has("stamped.txt")).toBe(false);
			expect(compilation.comparedForEmitAssets.has("stamped.txt")).toBe(false);
			done();
		});
	});

	it("should fail when the output file system cannot set the times", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: path.join(testDirectory, "fixtures"),
			mode: "production",
			entry: "./a",
			output: { path: "/directory", filename: "bundle.js" },
			plugins: [
				emitAssetWithFileAttributes({
					timestamps: { atime: Date.now(), mtime: Date.now() }
				})
			]
		});
		compiler.outputFileSystem = {
			...asOutputFileSystem(),
			// no utimes, as on a file system without it
			utimes: undefined
		};
		compiler.run((err) => {
			expect(/** @type {Error} */ (err).message).toMatch(
				/Unable to set the times of '.*stamped\.txt': the output file system cannot set them/
			);
			done();
		});
	});

	it("should give an asset which carries permissions to a file it did not rewrite", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: path.join(testDirectory, "fixtures"),
			mode: "production",
			entry: "./a",
			output: { path: "/directory", filename: "bundle.js" },
			plugins: [emitAssetWithFileAttributes({ mode: 0o755 })]
		});
		const volume = new Volume();
		const outputFileSystem = createFsFromVolume(volume);
		volume.fromJSON({ "/directory/stamped.txt": "stamped" });
		outputFileSystem.chmodSync("/directory/stamped.txt", 0o644);
		compiler.outputFileSystem = asOutputFileSystem(outputFileSystem);
		compiler.run((err, stats) => {
			if (err) return done(err);
			expect(
				/** @type {import("../../").Stats} */ (
					stats
				).compilation.comparedForEmitAssets.has("stamped.txt")
			).toBe(true);
			expect(
				outputFileSystem.statSync("/directory/stamped.txt").mode & 0o777
			).toBe(0o755);
			done();
		});
	});

	it("should fail when the output file system cannot set the permissions", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: path.join(testDirectory, "fixtures"),
			mode: "production",
			entry: "./a",
			output: { path: "/directory", filename: "bundle.js" },
			plugins: [emitAssetWithFileAttributes({ mode: 0o755 })]
		});
		compiler.outputFileSystem = {
			...asOutputFileSystem(),
			// no chmod, as on a file system without it
			chmod: undefined
		};
		compiler.run((err) => {
			expect(/** @type {Error} */ (err).message).toMatch(
				/Unable to set the permissions of '.*stamped\.txt': the output file system cannot set them/
			);
			done();
		});
	});

	it("should not emit compilation errors in async (watch)", async () => {
		/**
		 * @param {import("../../").Configuration} options options
		 * @returns {Promise<import("../../").Stats | undefined>} stats of the first watch run
		 */
		const createStats = (options) =>
			new Promise((resolve, reject) => {
				const webpack = require("../..");

				const c = webpack(options);
				c.outputFileSystem = asOutputFileSystem();
				const watching = /** @type {import("../../").Watching} */ (
					c.watch({}, (err, stats) => {
						/** @type {import("../../").Watching} */ (watching).close(() => {
							if (err) return reject(err);
							resolve(stats);
						});
					})
				);
			});
		const stats = await createStats({
			context: testDirectory,
			mode: "production",
			entry: "./missing-file",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		expect(stats).toBeInstanceOf(Stats);
	});

	it("should not be running twice at a time (run)", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		compiler.run((err, _stats) => {
			if (err) return done(err);
		});
		compiler.run((err, _stats) => {
			if (err) return done();
		});
	});

	it("should not be running twice at a time (watch)", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		compiler.watch({}, (err, _stats) => {
			if (err) return done(err);
		});
		compiler.watch({}, (err, _stats) => {
			if (err) return done();
		});
	});

	it("should not be running twice at a time (run - watch)", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		compiler.run((err, _stats) => {
			if (err) return done(err);
		});
		compiler.watch({}, (err, _stats) => {
			if (err) return done();
		});
	});

	it("should not be running twice at a time (watch - run)", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		compiler.watch({}, (err, _stats) => {
			if (err) return done(err);
		});
		compiler.run((err, _stats) => {
			if (err) return done();
		});
	});

	it("should rebuild after an async 'done' tap when invalidated during it", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		let doneCalls = 0;
		let inDone = false;
		let compileDuringDone = false;
		compiler.hooks.compile.tap("test", () => {
			if (inDone) compileDuringDone = true;
		});
		compiler.hooks.done.tapPromise("test", async () => {
			if (++doneCalls > 1) return;
			inDone = true;
			/** @type {NonNullable<Compiler["watching"]>} */
			(/** @type {Compiler} */ (compiler).watching).invalidate();
			await /** @type {Promise<void>} */ (
				new Promise((resolve) => {
					setTimeout(resolve, 50);
				})
			);
			inDone = false;
		});
		let callbacks = 0;
		compiler.watch({}, (err) => {
			if (err) return done(err);
			if (++callbacks < 2) return;
			expect(doneCalls).toBe(2);
			expect(compileDuringDone).toBe(false);
			done();
		});
	});

	it("should not be running twice at a time (instance cb)", (done) => {
		const webpack = require("../..");

		compiler = /** @type {import("../../").Compiler} */ (
			webpack(
				{
					context: testDirectory,
					mode: "production",
					entry: "./c",
					output: {
						path: "/directory",
						filename: "bundle.js"
					}
				},
				() => {}
			)
		);
		compiler.outputFileSystem = asOutputFileSystem();
		compiler.run((err, _stats) => {
			if (err) return done();
		});
	});

	it("should run again correctly after first compilation", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		compiler.run((err, stats1) => {
			if (err) return done(err);

			/** @type {Compiler} */ (compiler).run((err, _stats2) => {
				if (err) return done(err);
				expect(
					/** @type {import("../../").Stats} */ (stats1).toString({ all: true })
				).toBeTypeOf("string");
				done();
			});
		});
	});

	it("should set idle state once when run finishes", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		let idle = compiler.idle;
		let idleWriteCount = 0;
		Object.defineProperty(compiler, "idle", {
			configurable: true,
			enumerable: true,
			get() {
				return idle;
			},
			set(value) {
				idleWriteCount++;
				idle = value;
			}
		});
		compiler.run((err, _stats) => {
			if (err) return done(err);
			expect(idleWriteCount).toBe(1);
			done();
		});
	});

	it("should watch again correctly after first compilation", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		compiler.run((err, _stats) => {
			if (err) return done(err);

			const watching = /** @type {import("../../").Watching} */ (
				/** @type {Compiler} */ (compiler).watch({}, (err, _stats) => {
					if (err) return done(err);
					watching.close(done);
				})
			);
		});
	});

	it("should run again correctly after first closed watch", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		const watching = /** @type {import("../../").Watching} */ (
			compiler.watch({}, (err, _stats) => {
				if (err) return done(err);
			})
		);
		watching.close(() => {
			/** @type {Compiler} */ (compiler).run((err, _stats) => {
				if (err) return done(err);
				done();
			});
		});
	});

	it("should set compiler.watching correctly", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		const watching = /** @type {import("../../").Watching} */ (
			compiler.watch({}, (err, _stats) => {
				if (err) return done(err);
				watching.close(done);
			})
		);
		expect(compiler.watching).toBe(watching);
	});

	it("should watch again correctly after first closed watch", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		const watching = /** @type {import("../../").Watching} */ (
			compiler.watch({}, (err, _stats) => {
				if (err) return done(err);
			})
		);
		watching.close(() => {
			/** @type {Compiler} */ (compiler).watch({}, (err, _stats) => {
				if (err) return done(err);
				done();
			});
		});
	});

	it("should run again correctly inside afterDone hook", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		let once = true;
		compiler.hooks.afterDone.tap("RunAgainTest", () => {
			if (!once) return;
			once = false;
			/** @type {Compiler} */ (compiler).run((err, _stats) => {
				if (err) return done(err);
				done();
			});
		});
		compiler.run((err, _stats) => {
			if (err) return done(err);
		});
	});

	it("should call afterDone hook after other callbacks (run)", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		const runCb = jest.fn();
		const doneHookCb = jest.fn();
		compiler.hooks.done.tap("afterDoneRunTest", doneHookCb);
		compiler.hooks.afterDone.tap("afterDoneRunTest", () => {
			expect(runCb).toHaveBeenCalled();
			expect(doneHookCb).toHaveBeenCalled();
			done();
		});
		compiler.run((err, _stats) => {
			if (err) return done(err);
			runCb();
		});
	});

	it("should call afterDone hook after other callbacks (instance cb)", (done) => {
		const instanceCb = jest.fn();

		const webpack = require("../..");

		compiler = /** @type {import("../../").Compiler} */ (
			webpack(
				{
					context: testDirectory,
					mode: "production",
					entry: "./c",
					output: {
						path: "/directory",
						filename: "bundle.js"
					}
				},
				(err, _stats) => {
					if (err) return done(err);
					instanceCb();
				}
			)
		);
		compiler.outputFileSystem = asOutputFileSystem();
		const doneHookCb = jest.fn();
		compiler.hooks.done.tap("afterDoneRunTest", doneHookCb);
		compiler.hooks.afterDone.tap("afterDoneRunTest", () => {
			expect(instanceCb).toHaveBeenCalled();
			expect(doneHookCb).toHaveBeenCalled();
			done();
		});
	});

	it("should call afterDone hook after other callbacks (watch)", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		const invalidHookCb = jest.fn();
		const doneHookCb = jest.fn();
		const watchCb = jest.fn();
		const invalidateCb = jest.fn();
		compiler.hooks.invalid.tap("afterDoneWatchTest", invalidHookCb);
		compiler.hooks.done.tap("afterDoneWatchTest", doneHookCb);
		compiler.hooks.afterDone.tap("afterDoneWatchTest", () => {
			expect(invalidHookCb).toHaveBeenCalled();
			expect(doneHookCb).toHaveBeenCalled();
			expect(watchCb).toHaveBeenCalled();
			expect(invalidateCb).toHaveBeenCalled();
			watching.close(done);
		});
		const watching = /** @type {import("../../").Watching} */ (
			compiler.watch({}, (err, _stats) => {
				if (err) return done(err);
				watchCb();
			})
		);
		process.nextTick(() => {
			watching.invalidate(invalidateCb);
		});
	});

	it("should call afterDone hook after other callbacks (watch close)", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.outputFileSystem = asOutputFileSystem();
		const invalidHookCb = jest.fn();
		const watchCloseCb = jest.fn();
		const watchCloseHookCb = jest.fn();
		const invalidateCb = jest.fn();
		compiler.hooks.invalid.tap("afterDoneWatchTest", invalidHookCb);
		compiler.hooks.watchClose.tap("afterDoneWatchTest", watchCloseHookCb);
		compiler.hooks.afterDone.tap("afterDoneWatchTest", () => {
			expect(invalidHookCb).toHaveBeenCalled();
			expect(watchCloseCb).toHaveBeenCalled();
			expect(watchCloseHookCb).toHaveBeenCalled();
			expect(invalidateCb).toHaveBeenCalled();
			done();
		});
		const watch = /** @type {import("../../").Watching} */ (
			compiler.watch({}, (err, _stats) => {
				if (err) return done(err);
				watch.close(watchCloseCb);
			})
		);
		process.nextTick(() => {
			watch.invalidate(invalidateCb);
		});
	});

	it("should flag watchMode as true in watch", (done) => {
		const webpack = require("../..");

		compiler = webpack({
			context: testDirectory,
			mode: "production",
			entry: "./c",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});

		compiler.outputFileSystem = asOutputFileSystem();

		const watch = /** @type {import("../../").Watching} */ (
			compiler.watch({}, (err) => {
				if (err) return done(err);
				expect(/** @type {Compiler} */ (compiler).watchMode).toBeTruthy();
				watch.close(() => {
					expect(/** @type {Compiler} */ (compiler).watchMode).toBeFalsy();
					done();
				});
			})
		);
	});

	it("should call the failed-hook on error", (done) => {
		const failedSpy = jest.fn();

		const webpack = require("../..");

		compiler = webpack({
			bail: true,
			context: testDirectory,
			mode: "production",
			entry: "./missing",
			output: {
				path: "/directory",
				filename: "bundle.js"
			}
		});
		compiler.hooks.failed.tap("CompilerTest", failedSpy);
		compiler.outputFileSystem = asOutputFileSystem();
		compiler.run((err, _stats) => {
			expect(err).toBeTruthy();
			expect(failedSpy).toHaveBeenCalledTimes(1);
			expect(failedSpy).toHaveBeenCalledWith(err);
			done();
		});
	});

	it("should deprecate when watch option is used without callback", () => {
		const tracker = deprecationTracking.start();

		const webpack = require("../..");

		compiler = webpack({
			watch: true
		});
		const deprecations = tracker();
		expect(deprecations).toEqual([
			expect.objectContaining({
				code: "DEP_WEBPACK_WATCH_WITHOUT_CALLBACK"
			})
		]);
	});
});
