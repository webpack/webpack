"use strict";

/** @import { Compilation, Configuration } from "webpack" */

/**
 * @param {Compilation} compilation the compilation
 * @returns {string | undefined} the line saying how many graph hashes were copied
 */
const copiedLine = (compilation) => {
	const entries = compilation.logging.get("webpack.Compilation") || [];
	for (const entry of entries) {
		const text = (entry.args || []).join(" ");
		if (text.includes("module graph hashes copied")) return text;
	}
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			let step = 0;
			compiler.hooks.done.tap("GraphHashes", (stats) => {
				const line = copiedLine(stats.compilation);
				// a.js is built again and c.js imports it: only index.js keeps its graph hash
				const expected =
					step++ === 0
						? undefined
						: "1 of 3 module graph hashes copied from the reused chunk graph";
				if (line !== expected) {
					stats.compilation.errors.push(
						new compiler.webpack.WebpackError(`unexpected: ${line}`)
					);
				}
			});
		}
	]
};
