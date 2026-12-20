"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "../../" */
/** @import FakeDocument from "./FakeDocument.js" */
/** @typedef {FakeDocument["head"]} FakeElement */
/** @typedef {NonNullable<FakeElement["onload"]>} EventHandler */

/**
 * The module namespace a chunk's `import()` resolves to; only handed on to
 * the runtime here.
 * @typedef {{ readonly __moduleNamespace?: never }} ModuleNamespace
 */

/**
 * @typedef {object} HoldScope
 * @property {ChunkResponseHold=} HOLD the hold, once exposed
 * @property {FakeDocument=} document the fake document of a web target
 */

/**
 * @typedef {object} HeldResponse
 * @property {string} url URL of the held request
 * @property {() => void} deliver hands the response to the runtime
 * @property {() => void} fail makes the request fail instead
 */

/**
 * @typedef {object} ChunkResponseHold
 * @property {(pattern: RegExp) => void} start holds every chunk request whose URL matches from now on
 * @property {() => number} count number of responses held so far
 * @property {() => void} release delivers the held responses in request order and stops holding
 * @property {(pattern: RegExp) => void} fail makes the held requests whose URL matches fail
 * @property {((url: string) => Promise<ModuleNamespace>) | undefined} nativeImport the bundle's own `import()`, set by an ES module case
 * @property {(url: string) => Promise<ModuleNamespace>} importChunk an `output.importFunctionName` that can hold a chunk
 */

/**
 * Exposes `HOLD` to a hot case: a held chunk request reads its file at once, like a server
 * answering slowly, and the runtime receives that response only on release.
 * @param {HoldScope} scope module scope
 * @param {Configuration} options webpack options
 * @returns {void}
 */
const moduleScope = (scope, options) => {
	if (scope.HOLD) return;
	/** @type {RegExp | undefined} */
	let holding;
	/** @type {HeldResponse[]} */
	const held = [];
	let copies = 0;
	/** @type {ChunkResponseHold} */
	const hold = {
		start(pattern) {
			holding = pattern;
		},
		count() {
			return held.length;
		},
		release() {
			holding = undefined;
			for (const response of held.splice(0)) response.deliver();
		},
		fail(pattern) {
			for (let i = 0; i < held.length;) {
				const response = held[i];
				if (pattern.test(response.url)) {
					held.splice(i, 1);
					response.fail();
				} else {
					i++;
				}
			}
		},
		nativeImport: undefined,
		importChunk(url) {
			if (!hold.nativeImport) throw new Error("HOLD.nativeImport is not set");
			const response = hold.nativeImport(url);
			if (!holding || !holding.test(url)) return response;
			return new Promise((resolve, reject) => {
				held.push({
					url,
					deliver: () => resolve(response),
					fail: () => reject(new Error(`Failed to fetch ${url}`))
				});
			});
		}
	};
	const { document } = scope;
	if (document) {
		// The runner sets `onScript` before a test config's `moduleScope` runs.
		const load = /** @type {(src: string) => void} */ (document.onScript);
		const outputPath = /** @type {string} */ (
			/** @type {NonNullable<Configuration["output"]>} */ (options.output).path
		);
		document.onScript = (src) => {
			if (!holding || !holding.test(src)) return load(src);
			// The next build may overwrite the file, so the response is copied now and
			// the copy is evaluated on release.
			const name = path.basename(new URL(src).pathname);
			const copy = `held-${copies++}-${name}`;
			fs.copyFileSync(path.join(outputPath, name), path.join(outputPath, copy));
			held.push({
				url: src,
				deliver: () => load(src.slice(0, -name.length) + copy),
				fail: () => {
					// The runtime sets `onerror` on the script it inserted.
					const script =
						/** @type {FakeElement & { onerror: EventHandler }} */ (
							document
								.getElementsByTagName("script")
								.find((node) => node.src === src)
						);
					script.onerror({ type: "error", target: script });
				}
			});
		};
	}
	scope.HOLD = hold;
};

module.exports = { moduleScope };
