"use strict";

// Bun's `node:vm` sandbox is missing the host's web/runtime globals: jest
// installs them via jest-environment-node's GlobalProxy getters, which Bun does
// not surface through the sandbox `globalThis`. So jest-circus and webpack see
// `setTimeout`/`URL`/`TextEncoder`/etc. as undefined and tests abort. Restore
// them from node builtins. Runs as a jest `setupFiles` entry (in-sandbox, before
// the framework loads); no-op on Node/Deno where the globals already exist.
if (typeof URL === "undefined" || typeof setTimeout === "undefined") {
	const sandboxGlobal =
		/** @type {typeof globalThis & { [name: string]: RuntimeValue }} */ (
			globalThis
		);

	/**
	 * @param {string} request a builtin
	 * @param {string[]} names the exports to restore as globals
	 * @returns {void}
	 */
	const restore = (request, names) => {
		/** @type {{ [name: string]: RuntimeValue }} */
		let mod;
		try {
			mod = require(request);
		} catch (_err) {
			return;
		}
		for (const name of names) {
			if (
				typeof sandboxGlobal[name] === "undefined" &&
				mod[name] !== undefined
			) {
				sandboxGlobal[name] = mod[name];
			}
		}
	};

	restore("node:timers", [
		"setTimeout",
		"clearTimeout",
		"setInterval",
		"clearInterval",
		"setImmediate",
		"clearImmediate"
	]);
	restore("node:url", ["URL", "URLSearchParams"]);
	restore("node:util", ["TextEncoder", "TextDecoder"]);
	restore("node:buffer", ["Blob", "File", "atob", "btoa"]);
	restore("node:perf_hooks", ["performance"]);
	restore("node:stream/web", [
		"ReadableStream",
		"WritableStream",
		"TransformStream"
	]);
	restore("node:worker_threads", [
		"MessageChannel",
		"MessagePort",
		"BroadcastChannel"
	]);

	// `crypto` is exposed as `webcrypto` by node:crypto.
	if (typeof globalThis.crypto === "undefined") {
		try {
			globalThis.crypto = /** @type {Crypto} */ (
				// eslint-disable-next-line n/prefer-global/crypto
				require("node:crypto").webcrypto
			);
		} catch (_err) {
			// no crypto available
		}
	}

	// queueMicrotask has no builtin export; polyfill via the microtask queue.
	if (typeof globalThis.queueMicrotask === "undefined") {
		globalThis.queueMicrotask = (callback) => Promise.resolve().then(callback);
	}

	// structuredClone has no builtin export either; the v8 serializer round-trip
	// covers the structured-cloneable values (meriyah clones AST nodes with it).
	if (typeof globalThis.structuredClone === "undefined") {
		try {
			const { deserialize, serialize } = require("node:v8");

			globalThis.structuredClone = (value) => deserialize(serialize(value));
		} catch (_err) {
			// no v8 serializer available
		}
	}
}
