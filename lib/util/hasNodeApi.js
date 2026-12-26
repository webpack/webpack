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

module.exports = HAS_NODE_API;
