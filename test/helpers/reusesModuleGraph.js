"use strict";

/** @import { Compilation } from "../../" */

/**
 * Whether a watch build kept the previous build's module graph, as its log says.
 * @param {Compilation} compilation a build
 * @returns {boolean} true, when the build reused the module graph
 */
module.exports = (compilation) => {
	const entries = compilation.logging.get("webpack.Incremental");
	return Boolean(
		entries &&
		entries.some(
			(entry) =>
				entry.args !== undefined && entry.args[0] === "Reusing the module graph"
		)
	);
};
