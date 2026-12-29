"use strict";

require("../helpers/warmup-webpack");

const fs = require("fs");
const os = require("os");
const path = require("path");

/** @import { Compiler, ResolveData, Stats } from "../../" */

/** @typedef {Parameters<Parameters<Compiler["hooks"]["normalModuleFactory"]["tap"]>[1]>[0]} Nmf */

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
			expect(resolvedRequest).toBeDefined();
			expect(resolvedRequest).not.toBe("raw-loader!./target.txt");
		} finally {
			fs.rmSync(dir, { recursive: true, force: true });
		}
	});
});
