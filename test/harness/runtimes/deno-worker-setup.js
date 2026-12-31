"use strict";

// Deno runs an eval worker as a classic script (no `require`) and treats a `.js`
// worker entry as ESM, so the harness's CJS worker bootstrap (createFakeWorker)
// and webpack's emitted CJS `.js` worker entries fail to load under Deno. Route
// both through a temporary `.cjs` file — the eval body, or a one-line `require`
// of the real entry — which Deno runs as CommonJS. This avoids the
// --unstable-detect-cjs flag. No-op on Node/Bun (gated on process.versions.deno).
if (process.versions.deno) {
	// Deno's native fs.watch (like Bun's) misses change events under jest's worker
	// threads, so watchpack drops edits and the watch suites hang until timeout;
	// force polling. Mirrors the Bun preload's workaround.
	if (!process.env.WATCHPACK_POLLING) process.env.WATCHPACK_POLLING = "100";

	const { randomBytes } = require("crypto");
	const fs = require("fs");
	const os = require("os");
	const path = require("path");
	const { fileURLToPath } = require("url");
	const workerThreads = require("worker_threads");

	const RealWorker = workerThreads.Worker;

	// Each test file and worker thread of one process loads this anew, so a
	// counter would repeat, and a worker's exit remove another one's file.
	const tempCjs = () =>
		path.join(
			os.tmpdir(),
			`webpack-deno-worker-${process.pid}-${randomBytes(8).toString("hex")}.cjs`
		);
	/**
	 * @param {string | URL} resource worker resource
	 * @returns {string | undefined} its path
	 */
	const toPath = (resource) => {
		if (resource instanceof URL) return fileURLToPath(resource);
		if (typeof resource !== "string") return undefined;
		return resource.startsWith("file:") ? fileURLToPath(resource) : resource;
	};

	workerThreads.Worker = class DenoWorker extends RealWorker {
		/**
		 * @param {string | URL} resource worker resource
		 * @param {import("worker_threads").WorkerOptions & { type?: string }} options worker options
		 */
		constructor(resource, options = {}) {
			let temp;
			if (options && options.eval) {
				// eval body -> .cjs file so Deno runs it as CommonJS
				temp = tempCjs();
				fs.writeFileSync(temp, String(resource));
				super(temp, { ...options, eval: false });
			} else if (!options || options.type !== "module") {
				const file = toPath(resource);
				if (file && /\.js$/.test(file)) {
					// CJS `.js` entry -> require it from a .cjs stub; the entry keeps its
					// own dir as __dirname, so its relative chunk loads still resolve.
					temp = tempCjs();
					fs.writeFileSync(temp, `require(${JSON.stringify(file)});\n`);
					super(temp, options);
				} else {
					super(resource, options);
				}
			} else {
				super(resource, options);
			}
			if (temp) {
				const file = temp;
				this.once("exit", () => {
					try {
						fs.unlinkSync(file);
					} catch (_err) {
						// best-effort cleanup
					}
				});
			}
		}
	};
}
