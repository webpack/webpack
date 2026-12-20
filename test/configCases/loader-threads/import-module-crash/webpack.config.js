"use strict";

const { WebpackError } = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [
			{
				test: /value\.js$/,
				use: ["./loader"],
				threads: true
			},
			{
				test: /nested\.js$/,
				use: ["./nested-loader"]
			}
		]
	},
	plugins: [
		{
			apply(compiler) {
				/** @type {[string, string][]} */
				const logged = [];
				compiler.hooks.infrastructureLog.tap(
					"CheckFallbackReport",
					(origin, type, args) => {
						if (origin !== "webpack.LoaderThreads") return;
						logged.push([type, String(args && args[0])]);
						return true;
					}
				);
				compiler.hooks.done.tap("CheckFallbackReport", (stats) => {
					// The cache variant restores the module on later runs, so no thread runs it
					const cached =
						compiler.options.cache &&
						compiler.options.cache.type === "filesystem";
					const ok = logged.every(
						([type, message]) =>
							type === "error" &&
							/Worker \d+ exited with code 1 during runLoaders; the loaders of .*value\.js ran on the main thread instead/.test(
								message
							)
					);
					if (!ok || (logged.length === 0 && !cached)) {
						stats.compilation.errors.push(
							new WebpackError(
								`expected one report of the fallback, got ${JSON.stringify(
									logged
								)}`
							)
						);
					}
					logged.length = 0;
				});
			}
		}
	]
};
