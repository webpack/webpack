"use strict";

require("../helpers/warmup-webpack");

const path = require("path");
const testDirectory = path.resolve(__dirname, "..");
const fs = require("graceful-fs");
const rimraf = require("rimraf");
const supportsCpuProfiler = require("../helpers/supportsCpuProfiler");

/** @import { Profiler as InspectorProfiler } from "inspector" */
/** @import { TraceEventFields } from "../../lib/debug/ProfilingPlugin" */

// Bun's Node `inspector` CPU profiler never resolves, hanging this test until timeout.
const itProfiles =
	process.versions.bun || !supportsCpuProfiler() ? it.skip : it;

// ProfilingPlugin intercepts the deprecated Compilation.hooks.normalModuleLoader
// hook; that deprecation is asserted in configCases/plugins/profiling-plugin.
describe("Profiling Plugin", () => {
	jest.setTimeout(120000);

	itProfiles("should handle output path with folder creation", (done) => {
		const webpack = require("../../");

		const outputPath = path.join(testDirectory, "js/profilingPath");
		const finalPath = path.join(outputPath, "events.json");
		let counter = 0;
		rimraf(outputPath, () => {
			const startTime = process.hrtime();
			const compiler = webpack({
				context: testDirectory,
				entry: "./helpers/compiler/a.js",
				output: {
					path: path.join(testDirectory, "js/profilingOut")
				},
				plugins: [
					new webpack.debug.ProfilingPlugin({
						outputPath: finalPath
					}),
					{
						apply(compiler) {
							const hook = compiler.hooks.make;
							for (const { stage, order } of [
								{ stage: 0, order: 1 },
								{ stage: 1, order: 2 },
								{ stage: -1, order: 0 }
							]) {
								hook.tap(
									{
										name: "RespectStageCheckerPlugin",
										stage
									},
									// eslint-disable-next-line no-loop-func
									() => {
										expect(counter++).toBe(order);
									}
								);
							}
						}
					}
				],
				experiments: {
					backCompat: false
				}
			});
			compiler.run((err) => {
				if (err) return done(err);
				const testDuration = process.hrtime(startTime);
				if (!fs.existsSync(outputPath)) {
					return done(new Error("Folder should be created."));
				}

				const data = /** @type {TraceEventFields[]} */ (require(finalPath));

				const maxTs = data.reduce(
					(max, entry) => Math.max(max, /** @type {number} */ (entry.ts)),
					0
				);
				const minTs = /** @type {number} */ (data[0].ts);
				const duration = maxTs - minTs;
				expect(duration).toBeLessThan(
					testDuration[0] * 1000000 + testDuration[1] / 1000
				);
				const cpuProfile = data.find((entry) => entry.name === "CpuProfile");
				expect(cpuProfile).toBeTypeOf("object");
				const profile = /** @type {InspectorProfiler.Profile} */ (
					cpuProfile?.args?.data?.cpuProfile
				);
				expect(profile.startTime).toBeGreaterThanOrEqual(minTs);
				expect(profile.endTime).toBeLessThanOrEqual(maxTs);
				done();
			});
		});
	});

	itProfiles("should finish a second run of the same compiler", (done) => {
		const webpack = require("../../");

		const finalPath = path.join(testDirectory, "js/profilingRunTwice.json");
		let runs = 0;
		const compiler = webpack({
			context: testDirectory,
			entry: "./helpers/compiler/a.js",
			output: {
				path: path.join(testDirectory, "js/profilingRunTwiceOut")
			},
			plugins: [
				new webpack.debug.ProfilingPlugin({ outputPath: finalPath }),
				{
					// a tap the plugin intercepts, so the second run traces past the end
					apply(compiler) {
						compiler.hooks.beforeRun.tap("RunProbePlugin", () => {
							runs++;
						});
					}
				}
			]
		});
		compiler.run((err) => {
			if (err) return done(err);
			compiler.run((err) => {
				if (err) return done(err);
				// the trace is the first run's, written once
				const data = /** @type {TraceEventFields[]} */ (
					JSON.parse(fs.readFileSync(finalPath, "utf8"))
				);
				expect(
					data.filter((entry) => entry.name === "CpuProfile")
				).toHaveLength(1);
				expect(runs).toBe(2);
				compiler.close(done);
			});
		});
	});

	itProfiles(
		"should write the trace when a watching compiler closes",
		(done) => {
			const webpack = require("../../");

			const finalPath = path.join(testDirectory, "js/profilingWatch.json");
			rimraf.sync(finalPath);
			const compiler = webpack({
				context: testDirectory,
				entry: "./helpers/compiler/a.js",
				output: {
					path: path.join(testDirectory, "js/profilingWatchOut")
				},
				plugins: [new webpack.debug.ProfilingPlugin({ outputPath: finalPath })]
			});
			compiler.watch({}, (err) => {
				if (err) return done(err);
				// closing the compiler closes its watching, which leaves watch mode
				compiler.close((closeErr) => {
					if (closeErr) return done(closeErr);
					try {
						const data = /** @type {TraceEventFields[]} */ (
							JSON.parse(fs.readFileSync(finalPath, "utf8"))
						);
						expect(
							data.filter((entry) => entry.name === "CpuProfile")
						).toHaveLength(1);
						done();
					} catch (error) {
						done(error);
					}
				});
			});
		}
	);

	itProfiles("should end the trace when no CPU profile was taken", (done) => {
		const webpack = require("../../");

		// what a profiler that could not open an inspector session resolves
		const stopProfiling = jest
			.spyOn(webpack.debug.ProfilingPlugin.Profiler.prototype, "stopProfiling")
			.mockResolvedValue(undefined);
		const finalPath = path.join(testDirectory, "js/profilingNoProfile.json");
		const compiler = webpack({
			context: testDirectory,
			entry: "./helpers/compiler/a.js",
			output: {
				path: path.join(testDirectory, "js/profilingNoProfileOut")
			},
			plugins: [new webpack.debug.ProfilingPlugin({ outputPath: finalPath })]
		});
		compiler.run((err) => {
			stopProfiling.mockRestore();
			if (err) return done(err);
			try {
				const data = /** @type {TraceEventFields[]} */ (
					JSON.parse(fs.readFileSync(finalPath, "utf8"))
				);
				expect(data.some((entry) => entry.name === "CpuProfile")).toBe(false);
				compiler.close(done);
			} catch (error) {
				done(error);
			}
		});
	});

	itProfiles.each(["before", "after"])(
		"should profile the taps of hook maps accessed %s installation",
		(timing, done) => {
			const webpack = require("../../");

			const finalPath = path.join(testDirectory, "js/profilingHookMaps.json");
			const profilingPlugin = new webpack.debug.ProfilingPlugin({
				outputPath: finalPath
			});
			const probePlugin = {
				/**
				 * @param {import("../../").Compiler} compiler compiler
				 * @returns {void}
				 */
				apply(compiler) {
					compiler.resolverFactory.hooks.resolveOptions
						.for("normal")
						.tap("ResolverHookMapProbePlugin", (options) => options);
					compiler.hooks.compilation.tap(
						"HookMapProbePlugin",
						(compilation, { normalModuleFactory }) => {
							normalModuleFactory.hooks.parser
								.for("javascript/auto")
								.tap("ParserHookMapProbePlugin", () => {});
						}
					);
				}
			};
			const compiler = webpack({
				context: testDirectory,
				entry: "./helpers/compiler/a.js",
				output: {
					path: path.join(testDirectory, "js/profilingHookMapsOut")
				},
				plugins:
					timing === "before"
						? [probePlugin, profilingPlugin]
						: [profilingPlugin, probePlugin]
			});
			compiler.run((err) => {
				if (err) return done(err);
				compiler.close((closeErr) => {
					if (closeErr) return done(closeErr);
					try {
						/** @type {{ name: string }[]} */
						const data = JSON.parse(fs.readFileSync(finalPath, "utf8"));
						const names = new Set(data.map((entry) => entry.name));
						expect(names.has("ResolverHookMapProbePlugin")).toBe(true);
						expect(names.has("ParserHookMapProbePlugin")).toBe(true);
						done();
					} catch (error) {
						done(error);
					}
				});
			});
		}
	);
});
