"use strict";

/**
 * Returns whether `fork-ts-checker-webpack-plugin` 10 runs here, by its
 * `engines`: Node.js 22.22 or later of 22, or 24.11 or later.
 * @returns {boolean} true, when the plugin runs on this Node.js version
 */
module.exports = function supportsForkTsChecker() {
	const [major, minor] = process.versions.node.split(".").map(Number);

	return (
		(major === 22 && minor >= 22) || (major === 24 && minor >= 11) || major > 24
	);
};
