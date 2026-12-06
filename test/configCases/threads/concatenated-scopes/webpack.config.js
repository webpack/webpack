"use strict";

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
		(compiler) => {
			let batches = 0;
			const counted = new WeakSet();
			const internal =
				/** @type {{ _getWorkerPool: () => import("../../../../lib/worker/WorkerPool") | undefined }} */ (
					/** @type {unknown} */ (compiler)
				);
			const getWorkerPool = internal._getWorkerPool;
			internal._getWorkerPool = function _getWorkerPool() {
				const pool = getWorkerPool.call(this);
				if (pool !== undefined && !counted.has(pool)) {
					counted.add(pool);
					const originalRun = pool.run;
					pool.run = function run(module, method, args) {
						if (method === "parseScopesBatch") batches++;
						return originalRun.call(this, module, method, args);
					};
				}
				return pool;
			};
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				compilation.hooks.afterCodeGeneration.tap("Test", () => {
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
