"use strict";

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 2 } },
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.beforeCompile.tapPromise("PrimeWorker", async () => {
					const worker = compiler.worker(require.resolve("./worker"));
					for (let i = 0; i < 8; i++) await worker.run("run");
				});
			}
		}
	],
	module: {
		rules: [{ test: /value\.js$/, use: ["./loader"], threads: true }]
	}
};
