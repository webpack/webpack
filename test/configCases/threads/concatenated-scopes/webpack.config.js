"use strict";

const { DefinePlugin } = require("../../../../");
const WorkerPool = require("../../../../lib/worker/WorkerPool");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "production",
	optimization: {
		concatenateModules: true,
		minimize: false
	},
	experiments: {
		threads: {
			max: 1
		}
	},
	plugins: [
		new DefinePlugin({
			MATCHER: "(function () {} / 2, /^c$/)"
		}),
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				let batches = 0;
				const originalRun = WorkerPool.prototype.run;
				compilation.hooks.beforeCodeGeneration.tap("Test", () => {
					/**
					 * @this {WorkerPool}
					 * @type {WorkerPool["run"]}
					 */
					WorkerPool.prototype.run = function run(module, method, args) {
						if (method === "parseScopesBatch") batches++;
						return originalRun.call(this, module, method, args);
					};
				});
				compilation.hooks.afterCodeGeneration.tap("Test", () => {
					WorkerPool.prototype.run = originalRun;
					// A build that restores the code from the cache parses nothing
					const generated = [...compilation.modules].some(
						(module) =>
							module.constructor.name === "ConcatenatedModule" &&
							compilation.codeGeneratedModules.has(module)
					);
					if (generated && batches === 0) {
						compilation.errors.push(
							new Error("No scope parse was sent to a thread")
						);
					}
				});
			});
		}
	]
};
