"use strict";

const { WebpackError } = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	name: "remote-objects",
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [{ test: /value\.js$/, use: ["./loader"], threads: true }]
	},
	plugins: [
		{
			apply(compiler) {
				/** @type {[string, string][]} */
				const logged = [];
				compiler.hooks.infrastructureLog.tap(
					"CheckInternalsInfo",
					(origin, type, args) => {
						if (origin !== "webpack.LoaderThreads") return;
						logged.push([type, String(args && args[0])]);
						return true;
					}
				);
				compiler.hooks.done.tap("CheckInternalsInfo", (stats) => {
					// The cache variant restores the module on later runs, so its loader does not run
					const cached =
						compiler.options.cache &&
						compiler.options.cache.type === "filesystem";
					const ok =
						logged.length === (cached ? logged.length : 1) &&
						logged.every(
							([type, message]) =>
								type === "info" &&
								/loader\.js uses webpack internals in a loader thread \(`this\._module\.buildMeta`\)\. The build works/.test(
									message
								) &&
								/report(ing)? it to the loader's authors, or set `threads: false`/.test(
									message
								)
						);
					if (!ok) {
						stats.compilation.errors.push(
							new WebpackError(
								`expected one info about webpack internals, got ${JSON.stringify(logged)}`
							)
						);
					}
				});
			}
		},
		{
			apply(compiler) {
				compiler.hooks.compilation.tap("CheckBuildMeta", (compilation) => {
					compilation.hooks.succeedModule.tap("CheckBuildMeta", (module) => {
						if (!module.identifier().includes("value.js")) return;
						const meta =
							/** @type {import("../../../../").BuildMeta & { fromThread?: number }} */ (
								module.buildMeta
							);
						const info =
							/** @type {import("../../../../").BuildInfo & { threadNote?: string }} */ (
								module.buildInfo
							);
						if (meta.fromThread !== 42 || info.threadNote !== "assigned") {
							compilation.errors.push(
								new WebpackError(
									`the thread's writes did not reach the module: ${meta.fromThread} ${info.threadNote}`
								)
							);
						}
					});
				});
			}
		}
	]
};
