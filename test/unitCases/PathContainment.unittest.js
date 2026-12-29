"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const os = require("os");
const path = require("path");

/** @import { Compiler, Configuration, ResolveData, Stats, WebpackError } from "../../" */

/** @typedef {Parameters<Parameters<Compiler["hooks"]["normalModuleFactory"]["tap"]>[1]>[0]} Nmf */

/**
 * Runs webpack with the given configuration and closes the compiler.
 * @param {Configuration} config webpack configuration
 * @returns {Promise<Stats>} compilation stats
 */
const run = (config) =>
	new Promise((resolve, reject) => {
		const webpack = require("../../");
		/** @type {Compiler} */
		const compiler = webpack(config);
		compiler.run((err, stats) => {
			if (err) return reject(err);
			compiler.close((closeErr) => {
				if (closeErr) return reject(closeErr);
				resolve(/** @type {Stats} */ (stats));
			});
		});
	});

describe("path containment checks", () => {
	it("escapes inline loaders for HttpUriPlugin issuers under a '..'-prefixed cache subdirectory", async () => {
		const dir = fs.mkdtempSync(path.join(os.tmpdir(), "wp-http-inside-"));
		try {
			const cacheDir = path.join(dir, "cache");
			const issuerDir = path.join(cacheDir, "..pkg");
			const entry = path.join(dir, "index.js");
			fs.mkdirSync(issuerDir, { recursive: true });
			fs.writeFileSync(entry, "export default 1;\n");

			/** @type {Nmf | undefined} */
			let factory;
			/** @type {string | undefined} */
			let resolvedRequest;
			const webpack = require("../../");
			const LazySet = webpack.util.LazySet;
			const compiler = webpack({
				mode: "development",
				devtool: false,
				context: dir,
				entry: "./index.js",
				output: { path: path.join(dir, "dist") },
				experiments: {
					buildHttp: {
						allowedUris: ["https://example.com/"],
						lockfileLocation: path.join(dir, "webpack.lock"),
						cacheLocation: cacheDir,
						frozen: true
					}
				}
			});

			const stats = await new Promise((resolve, reject) => {
				compiler.hooks.normalModuleFactory.tap("Test", (nmf) => {
					factory = nmf;
				});
				compiler.hooks.make.tapAsync("Test", (_compilation, callback) => {
					/** @type {ResolveData} */
					const probe = {
						contextInfo: {
							issuer: path.join(issuerDir, "index.js"),
							issuerLayer: null,
							compiler: ""
						},
						resolveOptions: {},
						context: issuerDir,
						request: "raw-loader!./target.txt",
						dependencies: [],
						dependencyType: "",
						createData: {},
						fileDependencies: new LazySet(),
						missingDependencies: new LazySet(),
						contextDependencies: new LazySet(),
						cacheable: true
					};
					/** @type {Nmf} */ (factory).hooks.beforeResolve.callAsync(
						probe,
						() => {
							resolvedRequest = probe.request;
							callback();
						}
					);
				});
				compiler.run((err, s) => {
					if (err) return reject(err);
					compiler.close((closeErr) => {
						if (closeErr) return reject(closeErr);
						resolve(/** @type {Stats} */ (s));
					});
				});
			});

			expect(stats.hasErrors()).toBe(false);
			expect(resolvedRequest).toBe("raw-loader\0!./target.txt");
		} finally {
			fs.rmSync(dir, { recursive: true, force: true });
		}
	});

	it("rejects CopyPlugin destinations that normalize to bare '..' while keeping '..dir/file.txt'", async () => {
		const dir = fs.mkdtempSync(path.join(os.tmpdir(), "wp-copy-parent-dir-"));
		try {
			const entry = path.join(dir, "index.js");
			const source = path.join(dir, "copied.txt");
			fs.writeFileSync(entry, "export default 1;\n");
			fs.writeFileSync(source, "hello\n");

			const stats = await run({
				mode: "development",
				devtool: false,
				context: dir,
				entry: "./index.js",
				output: {
					path: path.join(dir, "dist"),
					allowOutside: false,
					copy: [
						{ from: source, to: ".." },
						{ from: source, to: "..dir/file.txt" }
					]
				}
			});

			expect(
				stats.compilation.errors.some(
					(error) =>
						/** @type {WebpackError} */ (error).code ===
						"ERR_WEBPACK_COPY_OUTSIDE_OUTPUT_PATH"
				)
			).toBe(true);
			expect(
				stats.compilation.assets["..dir/file.txt/copied.txt"]
			).toBeDefined();
		} finally {
			fs.rmSync(dir, { recursive: true, force: true });
		}
	});

	(process.platform === "win32" ? it.skip : it)(
		"allows literal backslash names in CopyPlugin on POSIX when allowOutside is false",
		async () => {
			const dir = fs.mkdtempSync(path.join(os.tmpdir(), "wp-copy-backslash-"));
			try {
				const entry = path.join(dir, "index.js");
				const source = path.join(dir, "copied.txt");
				fs.writeFileSync(entry, "export default 1;\n");
				fs.writeFileSync(source, "hello\n");

				const stats = await run({
					mode: "development",
					devtool: false,
					context: dir,
					entry: "./index.js",
					output: {
						path: path.join(dir, "dist"),
						allowOutside: false,
						copy: [{ from: source, filename: "..\\keep.txt" }]
					}
				});

				expect(
					stats.compilation.errors.some(
						(error) =>
							/** @type {WebpackError} */ (error).code ===
							"ERR_WEBPACK_COPY_OUTSIDE_OUTPUT_PATH"
					)
				).toBe(false);
				expect(stats.compilation.assets["..\\keep.txt"]).toBeDefined();
			} finally {
				fs.rmSync(dir, { recursive: true, force: true });
			}
		}
	);

	(process.platform === "win32" ? it.skip : it).each(["C:", "..pkg"])(
		"lifts CopyPlugin patternBase across a POSIX directory named '%s'",
		async (dirName) => {
			const dir = fs.mkdtempSync(path.join(os.tmpdir(), "wp-copy-drive-dir-"));
			try {
				const tree = path.join(dir, "tree");
				const pkg = path.join(tree, dirName, "pkg");
				const entry = path.join(dir, "index.js");
				const target = path.join(tree, "target.txt");
				fs.mkdirSync(path.join(pkg, "sub"), { recursive: true });
				fs.writeFileSync(entry, "export default 1;\n");
				fs.writeFileSync(target, "hello\n");
				fs.writeFileSync(path.join(pkg, "sub", "a.txt"), "a\n");

				const stats = await run({
					mode: "development",
					devtool: false,
					context: dir,
					entry: "./index.js",
					output: {
						path: path.join(dir, "dist"),
						allowOutside: false,
						copy: [{ context: pkg, from: "**/../../*.txt", to: "copied" }]
					}
				});

				expect(stats.hasErrors()).toBe(false);
				expect(stats.compilation.assets["copied/target.txt"]).toBeDefined();
			} finally {
				fs.rmSync(dir, { recursive: true, force: true });
			}
		}
	);
});
