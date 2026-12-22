"use strict";

const path = require("path");
const { DefinePlugin } = require("../../../../");

module.exports = /** @type {import("../../../../").Configuration} */ ({
	experiments: { threads: { max: 1 } },
	ignoreWarnings: [/worker_threads is unavailable/],
	plugins: [
		{
			apply(compiler) {
				const worker = path.join(compiler.context, "worker.js");
				let result = "not called";
				compiler.hooks.beforeCompile.tapPromise(
					"compiler-worker-failed-load",
					async () => {
						try {
							await compiler.worker(worker).run("hello");
							result = "resolved";
						} catch (error) {
							const message = /** @type {Error} */ (error).message;
							result =
								message === "broken at require time" ? "rejected" : message;
						}
					}
				);
				new DefinePlugin({
					RESULT: DefinePlugin.runtimeValue(() => JSON.stringify(result), true)
				}).apply(compiler);
			}
		}
	]
});
