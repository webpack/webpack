"use strict";

let threadId = 0;
try {
	threadId = require("worker_threads").threadId;
} catch (_err) {
	// Node 10: no worker_threads, the case runs inline
}

// Counted when the thread loads this loader: a rebuild on the same thread
// finds it in the thread's module cache (`global`: Node 10 has no `globalThis`)
const globals = /** @type {{ loaderLoads?: number }} */ (global);
globals.loaderLoads = (globals.loaderLoads || 0) + 1;

let jobs = 0;
const cachedSource = Buffer.allocUnsafeSlow(1024);

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function loader(source) {
	jobs++;
	if (cachedSource.byteLength !== 1024) throw new Error("cached loader source detached");
	const result = `module.exports = ${JSON.stringify({
		value: source.trim(),
		threadId,
		loads: globals.loaderLoads,
		jobs
	})};`;
	cachedSource.fill(32);
	cachedSource.write(result);
	return cachedSource;
};
