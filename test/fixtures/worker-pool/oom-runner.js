"use strict";

const path = require("path");
const WorkerPool = require("../../../lib/worker/WorkerPool");

const TARGET = path.resolve(__dirname, "worker.js");
// Without a parent --max-old-space-size, a 16 MB old generation keeps the
// whole worker heap well under this bound.
const MAX_HEAP = 512 * 1024 * 1024;

// A loader call (one with an `rpc` handler) falls back inline on OOM; a plain
// compute call rejects. `argv[2]` picks which path this run checks.
const asLoader = process.argv[2] === "loader";

/**
 * Exercises the OOM path outside Jest's inherited V8 heap flags.
 * @returns {Promise<void>} settled after the pool ends
 */
const main = async () => {
	let fallbacks = 0;
	const pool = new WorkerPool({
		max: 1,
		resourceLimits: { maxOldGenerationSizeMb: 16 },
		maxRetries: 1,
		onFallback: () => {
			fallbacks++;
		}
	});
	try {
		const heapLimit = /** @type {number} */ (
			await pool.run(TARGET, "heapLimit", [])
		);
		if (heapLimit > MAX_HEAP) {
			console.error(`worker heap limit ${heapLimit} exceeds ${MAX_HEAP}`);
			process.exitCode = 2;
			return;
		}
		if (asLoader) {
			const result = await pool.runJob(TARGET, "outOfMemory", [], {
				rpc: () => undefined
			});
			console.log(String(result));
			console.log(JSON.stringify(pool.stats));
			if (result !== "main thread" || fallbacks === 0) {
				console.error("loader out-of-memory call did not fall back inline");
				process.exitCode = 5;
			}
		} else {
			try {
				await pool.run(TARGET, "outOfMemory", []);
				console.error("out-of-memory call resolved");
				process.exitCode = 3;
			} catch (error) {
				console.log(/** @type {Error} */ (error).message);
				console.log(JSON.stringify(pool.stats));
				if (fallbacks !== 0) {
					console.error("out-of-memory call fell back inline");
					process.exitCode = 4;
				}
			}
		}
	} finally {
		await pool.end();
	}
};

main().catch((error) => {
	console.error(/** @type {Error} */ (error));
	process.exitCode = 1;
});
