"use strict";

const webpack = require("../../../../");

const { LoaderOptionsPlugin } = webpack;

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	loader: {
		customValue: 42
	},
	experiments: {
		threads: {
			max: 2
		}
	},
	plugins: [
		{
			apply(compiler) {
				// The loader reads `this._compilation`, which logs an info; keep it off
				// stderr. A warning or error says why a module left its thread, which
				// the failure then names.
				/** @type {string[]} */
				const reports = [];
				compiler.hooks.infrastructureLog.tap(
					"QuietLoaderThreads",
					(origin, type, args) => {
						if (origin !== "webpack.LoaderThreads") return;
						if (type === "warn" || type === "error") {
							reports.push(`${origin} ${type}: ${(args || []).join(" ")}`);
						}
						return true;
					}
				);
				compiler.hooks.done.tap("QuietLoaderThreads", (stats) => {
					for (const report of reports.splice(0)) {
						stats.compilation.errors.push(new webpack.WebpackError(report));
					}
				});
			}
		},
		new LoaderOptionsPlugin({
			test: /value\.js$/,
			minimize: true
		}),
		{
			apply(compiler) {
				let built = false;
				compiler.hooks.compilation.tap("CheckWorkerLogging", (compilation) => {
					compilation.hooks.succeedModule.tap(
						"CheckWorkerLogging",
						(module) => {
							if (module.identifier().includes("value.js")) built = true;
						}
					);
				});
				compiler.hooks.done.tap("CheckWorkerLogging", (stats) => {
					for (const module of stats.compilation.modules) {
						if (module.identifier().includes("threads|")) {
							throw new Error("threads must not change module identifiers");
						}
					}
					// a cached rebuild does not run the loader, so it logs nothing; a failed
					// one logs nothing either, and its errors are the failure to report
					if (!built || stats.hasErrors()) return;
					const logging = stats.toJson({ logging: "verbose" }).logging || {};
					const found = Object.values(logging).some((group) =>
						(group.entries || []).some((entry) =>
							JSON.stringify(entry.args || []).includes(
								"loader ran in a worker"
							)
						)
					);
					if (!found) {
						throw new Error("worker logger output missing from stats");
					}
				});
			}
		}
	],
	module: {
		rules: [
			{
				test: /value\.js$/,
				use: [
					{
						loader: "./loader",
						options: {
							value: 42,
							pattern: /worker/
						}
					}
				],
				threads: true
			}
		]
	}
};
