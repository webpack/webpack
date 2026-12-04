"use strict";

const path = require("path");
const { fileURLToPath, pathToFileURL } = require("url");
const { decodeUrlPath } = require("../harness/runner/RunnerHelpers");

/** @typedef {{ terminate(): Promise<number> }} LiveWorker */
/**
 * A message the worker thread exchanges; `worker_threads` takes any value
 * structured clone copies.
 * @typedef {Parameters<import("worker_threads").Worker["postMessage"]>[0]} MessageData
 */

const LIVE = Symbol.for("webpack.test.fakeWorkers");
/** @type {typeof global & Record<symbol, Set<LiveWorker> | undefined>} */
const testGlobal = global;

// On the test file's global, so a copy of this module loaded after
// `jest.resetModules()` shares it and teardown still reaches every worker
/** @type {Set<LiveWorker>} the workers not terminated yet */
const live = testGlobal[LIVE] || (testGlobal[LIVE] = new Set());

const createFakeWorker = (
	/** @type {{ outputDirectory: string }} */ { outputDirectory }
) =>
	class Worker {
		/**
		 * @param {string | URL} resource worker resource
		 * @param {{ type?: string, originalURL?: URL }} options worker options
		 */
		constructor(resource, options = {}) {
			const isFileURL = /^file:/i.test(/** @type {string} */ (resource));
			const isBlobURL = /^blob:/i.test(/** @type {string} */ (resource));

			const url = /** @type {URL} */ (resource);
			if (
				!isFileURL &&
				!isBlobURL &&
				(url.origin !== "https://test.cases" ||
					!url.pathname.startsWith("/path/"))
			) {
				// a nested worker runs this in a worker thread, which has no `expect`
				throw new Error(`Worker URL outside the test output: ${resource}`);
			}

			this.url = resource;
			const file = isFileURL
				? resource
				: path.resolve(
						outputDirectory,
						// the pathname is a URL path, so its escapes are decoded
						decodeUrlPath(
							isBlobURL
								? /** @type {URL} */ (options.originalURL).pathname.slice(6)
								: /** @type {URL} */ (resource).pathname.slice(6)
						)
					);

			const workerBootstrap = `
const { parentPort } = require("worker_threads");
const { URL, fileURLToPath } = require("url");
const path = require("path");
const fs = require("fs");
const { createRequire } = require("module");
// Root require at a real file: Bun's eval-worker module context is a blob: URL,
// from which require() of the emitted chunks (incl. hot-update) fails to resolve.
const scopedRequire = createRequire(path.join(${JSON.stringify(
				outputDirectory
			)}, "__importScripts.js"));
global.self = global;
// Expose parentPort as a global for workers that use it directly (e.g. the
// blob-URL worker); Bun does not surface it implicitly the way Node does here.
self.parentPort = parentPort;
self.URL = URL;
// Deno's worker location is a read-only data URL, so a plain assignment is
// ignored and webpack derives a bogus publicPath; defineProperty overrides it.
// Engines format object URLs differently, so build a blob: location from it.
Object.defineProperty(self, "location", {
	configurable: true,
	writable: true,
	value: new URL(${JSON.stringify(
		isBlobURL
			? `blob:${/** @type {URL} */ (options.originalURL)}`
			: resource.toString()
	)})
});
const urlToPath = url => {
  if (/^file:/i.test(url)) return fileURLToPath(url);
	if (url.startsWith("https://test.cases/path/")) url = url.slice(24);
	try { url = decodeURIComponent(url); } catch (_err) {}
	return path.resolve(${JSON.stringify(outputDirectory)}, \`./\${url}\`);
};
// A worker can create workers of its own, of either type; Deno needs its
// worker patch in this thread too.
require(${JSON.stringify(
				path.join(__dirname, "../harness/runtimes/deno-worker-setup.js")
			)});
// The type this worker started as, for a case to check what webpack emitted.
self.__workerType__ = ${JSON.stringify(options.type || "classic")};
self.Worker = require(${JSON.stringify(__filename)})({
	outputDirectory: ${JSON.stringify(outputDirectory)}
});
self.importScripts = url => {
	${
		options.type === "module"
			? 'throw new Error("importScripts is not supported in module workers")'
			: "scopedRequire(urlToPath(url))"
	};
};
self.fetch = async url => {
	try {
		const buffer = await new Promise((resolve, reject) =>
			fs.readFile(urlToPath(url), (err, b) =>
				err ? reject(err) : resolve(b)
			)
		);
		return {
		  headers: { get(name) { } },
			status: 200,
			ok: true,
			arrayBuffer() { return buffer; },
			json: async () => JSON.parse(buffer.toString("utf-8"))
		};
	} catch(err) {
		if(err.code === "ENOENT") {
			return {
				status: 404,
				ok: false
			};
		}
		throw err;
	}
};

// Deno aliases parentPort.postMessage to the global self.postMessage, so the
// override below would recurse into itself; bind the original first.
const postToParent = parentPort.postMessage.bind(parentPort);
self.postMessage = data => {
	postToParent(data);
};
// Deliver parentPort messages to self.onmessage, buffering until it is set, as
// browsers do. Defining it as an accessor also stops Bun's web-Worker API from
// dispatching natively, which would deliver every message twice.
let onmessageHandler;
const messageBuffer = [];
Object.defineProperty(self, "onmessage", {
	configurable: true,
	get() { return onmessageHandler; },
	set(fn) {
		onmessageHandler = fn;
		if (fn) for (const data of messageBuffer.splice(0)) fn({ data });
	}
});
parentPort.on("message", data => {
	if (onmessageHandler) onmessageHandler({ data });
	else messageBuffer.push(data);
});
if (${options.type === "module"}) {
	import(${JSON.stringify(
		// a file URL, so import() does not decode the escapes of the path again
		isFileURL ? file : pathToFileURL(/** @type {string} */ (file)).href
	)});
} else {
	scopedRequire(${JSON.stringify(
		// `require` takes a path, not a file URL
		isFileURL ? fileURLToPath(/** @type {string | URL} */ (file)) : file
	)});
}
`;
			this.worker = new (require("worker_threads").Worker)(workerBootstrap, {
				eval: true
			});
			// A worker a test never terminates must not hold the process open after it.
			this.worker.unref();
			live.add(this);

			this._terminated = false;
			// A chunk load rejected after the test got its result and called `terminate()`
			// surfaces as an uncaught worker error, notably under Deno. Swallow it once
			// terminated; genuine in-test errors still propagate.
			this._onerror = (/** @type {Error} */ err) => {
				if (!this._terminated) throw err;
			};
			this.worker.on("error", this._onerror);

			/** @type {((data: MessageData) => void) | undefined} */
			this._onmessage = undefined;
		}

		// eslint-disable-next-line accessor-pairs
		set onmessage(/** @type {(event: { data: MessageData }) => void} */ value) {
			if (this._onmessage) this.worker.off("message", this._onmessage);
			this.worker.on(
				"message",
				(this._onmessage = (data) => {
					value({
						data
					});
				})
			);
		}

		postMessage(/** @type {MessageData} */ data) {
			this.worker.postMessage(data);
		}

		terminate() {
			live.delete(this);
			this._terminated = true;
			this.worker.off("error", this._onerror);
			if (this._onmessage) this.worker.off("message", this._onmessage);
			return this.worker.terminate();
		}
	};

/**
 * Terminates the workers a test left running, which `unref()` only stopped
 * holding the process open.
 * @returns {Promise<void>} resolves once all are terminated
 */
createFakeWorker.terminateAll = async () => {
	await Promise.all([...live].map((worker) => worker.terminate()));
};

module.exports = createFakeWorker;
