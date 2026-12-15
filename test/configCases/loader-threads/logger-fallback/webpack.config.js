"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	// the loader reads webpack internals on purpose
	infrastructureLogging: { level: "none" },
	module: {
		rules: [{ test: /target\.txt$/, loader: "./loader", threads: true }]
	},
	plugins: [
		{
			apply(compiler) {
				let built = false;
				compiler.hooks.compilation.tap("CountFallbackLogs", (compilation) => {
					built = false;
					compilation.hooks.succeedModule.tap("CountFallbackLogs", (module) => {
						if (module.identifier().includes("target.txt")) built = true;
					});
				});
				compiler.hooks.done.tap("CountFallbackLogs", (stats) => {
					// a cached rebuild does not run the loader, so it logs nothing
					if (!built) return;
					const { logging = {} } = stats.toJson({ logging: "verbose" });
					let count = 0;
					for (const group of Object.values(logging)) {
						for (const entry of group.entries || []) {
							if (entry.message === "logged before the fallback") count++;
						}
					}
					if (count !== 1) {
						throw new Error(`expected the log once, got ${count}`);
					}
				});
			}
		}
	]
};
