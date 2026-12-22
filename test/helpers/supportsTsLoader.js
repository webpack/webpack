"use strict";

/**
 * Returns whether `ts-loader` runs here: it loads TypeScript's ES modules with
 * `require`, which Node.js allows from 22.12.
 * @returns {boolean} true, when `ts-loader` runs on this runtime
 */
module.exports = function supportsTsLoader() {
	// TypeScript 7 talks to its compiler over the pipes of a child process,
	// synchronously, and neither Bun nor Deno gives it their descriptors.
	if (process.versions.bun || process.versions.deno) return false;

	const [major, minor] = process.versions.node.split(".").map(Number);

	return major > 22 || (major === 22 && minor >= 12);
};
