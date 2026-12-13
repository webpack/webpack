/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Whether the running JavaScript runtime provides the Node.js API: Node.js, Bun, Deno or Electron.
 * Reads `process.versions.node`, so a `process` stub a bundler injects into browser code doesn't count.
 * @type {boolean}
 */
const HAS_NODE_API =
	typeof process !== "undefined" &&
	typeof process.versions === "object" &&
	process.versions !== null &&
	typeof process.versions.node === "string";

/**
 * Loads a Node.js built-in module through `process.getBuiltinModule()`, else through `load`.
 * `load` holds the static `require()`, so a bundler still sees it and a bundle for the universal target may read it as `false`.
 * @template T
 * @param {string} id built-in module name, without the `node:` prefix
 * @param {() => T} load loads the module on a Node.js without `process.getBuiltinModule()`
 * @returns {T | undefined} the module, or `undefined` without the Node.js API
 */
const getNodeBuiltin = (id, load) => {
	if (!HAS_NODE_API) return undefined;
	// TODO in the next major release: drop `load` once the minimum Node.js version has process.getBuiltinModule()
	// eslint-disable-next-line n/no-unsupported-features/node-builtins
	if (typeof process.getBuiltinModule === "function") {
		return /** @type {T} */ (
			// eslint-disable-next-line n/no-unsupported-features/node-builtins
			process.getBuiltinModule(`node:${id}`)
		);
	}
	return load();
};

module.exports.HAS_NODE_API = HAS_NODE_API;
module.exports.getNodeBuiltin = getNodeBuiltin;
