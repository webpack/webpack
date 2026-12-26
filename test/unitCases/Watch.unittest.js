"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const testDirectory = path.resolve(__dirname, "..");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../..");
const expectNoDeprecations = require("../helpers/expectNoDeprecations");

expectNoDeprecations();

describe("Watch", () => {
	it("should only compile a single time", (done) => {
		let counterBeforeCompile = 0;
		let counterDone = 0;
		let counterHandler = 0;
		const compiler = /** @type {import("../../").Compiler} */ (
			webpack(
				{
					context: path.resolve(testDirectory, "helpers/watch"),
					watch: true,
					mode: "development",
					snapshot: {
						managedPaths: [/^(.+?[\\/]node_modules[\\/])/]
					},
					experiments: {
						futureDefaults: true
					},
					module: {
						// unsafeCache: false,
						rules: [
							{
								test: /\.js$/,
								use: "some-loader"
							}
						]
					},
					plugins: [
						(c) => {
							c.hooks.beforeCompile.tap("test", () => {
								counterBeforeCompile++;
							});
							c.hooks.done.tap("test", () => {
								counterDone++;
							});
						}
					]
				},
				(err, stats) => {
					if (err) return done(err);
					if (/** @type {import("../../").Stats} */ (stats).hasErrors()) {
						return done(
							new Error(
								/** @type {import("../../").Stats} */ (stats).toString()
							)
						);
					}
					counterHandler++;
				}
			)
		);
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(new Volume())
			);
		setTimeout(() => {
			expect(counterBeforeCompile).toBe(1);
			expect(counterDone).toBe(1);
			expect(counterHandler).toBe(1);
			compiler.close(done);
		}, 5000);
	});

	it("should correctly emit asset when invalidation occurs again", (done) => {
		/**
		 * @param {Error | null} err error
		 */
		function handleError(err) {
			if (err) done(err);
		}
		let calls = 0;
		const compiler = webpack({
			mode: "development",
			context: path.resolve(testDirectory, "helpers/watch"),
			plugins: [
				(c) => {
					// Ensure the second invalidation can occur during compiler running
					let once = false;
					c.hooks.afterCompile.tapAsync("LongTask", (_, cb) => {
						if (once) return cb();
						once = true;
						setTimeout(() => {
							cb();
						}, 1000);
					});
				},
				(c) => {
					c.hooks.done.tap("Test", () => {
						// Should emit assets twice, instead of once
						expect(calls).toBe(2);
						done();
					});
				}
			]
		});

		compiler.watch({}, handleError);
		compiler.hooks.emit.tap("Test", () => {
			calls++;
		});

		// First invalidation
		/** @type {import("../../").Watching} */ (compiler.watching).invalidate();
		// Second invalidation while compiler is still running
		setTimeout(() => {
			/** @type {import("../../").Watching} */ (compiler.watching).invalidate();
		}, 50);
	});

	it("should keep earlier stats readable after their modules are cleaned up", (done) => {
		const context = path.join(
			testDirectory,
			"js",
			"Watch",
			"stats-after-cleanup"
		);
		const entry = path.join(context, "index.js");
		const changedFile = path.join(context, "a.js");
		fs.rmSync(context, { recursive: true, force: true });
		fs.mkdirSync(context, { recursive: true });
		fs.writeFileSync(entry, 'require("./a");');
		fs.writeFileSync(changedFile, "module.exports = 1;");
		const compiler = webpack({
			mode: "development",
			context,
			entry: "./index.js",
			cache: { type: "memory" }
		});
		compiler.outputFileSystem =
			/** @type {import("../../").OutputFileSystem} */ (
				createFsFromVolume(new Volume())
			);
		const later = new Date(Date.now() + 10000);
		/** @type {import("../../").Stats[]} */
		const builds = [];
		const run = () =>
			compiler.run((err, stats) => {
				if (err) return done(err);
				builds.push(/** @type {import("../../").Stats} */ (stats));
				if (builds.length === 1) {
					// the second build rebuilds the module instance the first stats hold
					fs.writeFileSync(changedFile, "module.exports = 2;");
					fs.utimesSync(changedFile, later, later);
				} else if (builds.length === 2) {
					// the third build no longer has the module, so it stays cleaned up
					fs.writeFileSync(entry, "");
					fs.utimesSync(entry, later, later);
				}
				if (builds.length < 3) return run();
				compiler.close((closeErr) => {
					if (closeErr) return done(closeErr);
					try {
						builds[0].toString({ all: true });
					} catch (error) {
						return done(error);
					}
					done();
				});
			});
		run();
	});

	it("should not touch a newer watching when an old one is closed again", async () => {
		/**
		 * @param {Pick<import("../../").Watching, "close">} target what to close
		 * @returns {Promise<void>} resolves once it is closed
		 */
		const close = (target) =>
			new Promise((resolve, reject) => {
				target.close((err) => (err ? reject(err) : resolve()));
			});
		const compiler = webpack({ mode: "none", entry: {} });
		let closed = 0;
		compiler.hooks.watchClose.tap("Test", () => {
			closed++;
		});
		const first = /** @type {import("../../").Watching} */ (
			compiler.watch({}, () => {})
		);
		await close(first);
		const second = /** @type {import("../../").Watching} */ (
			compiler.watch({}, () => {})
		);
		try {
			await close(first);
			// JavaScript callers can leave the callback out
			Reflect.apply(first.close, first, []);
			expect(compiler.watching).toBe(second);
			expect(compiler.running).toBe(true);
			expect(compiler.watchMode).toBe(true);
			expect(closed).toBe(1);
			await close(compiler);
			expect(second.closed).toBe(true);
			expect(closed).toBe(2);
		} finally {
			// a watching left open would build after the test ends
			await close(second);
		}
	});
});
