"use strict";

const { readFileSync } = require("fs");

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
			compiler.hooks.compilation.tap("ConnectionActivity", (compilation) => {
				// shouldRecord runs during the seal, after the tap guard approved it
				compilation.hooks.shouldRecord.tap("ConnectionActivity", () => {
					// a.js tells the step, so a fresh build of it drops the same connection
					let dropSide = false;
					for (const module of compilation.modules) {
						if (
							module instanceof compiler.webpack.NormalModule &&
							/a\.js$/.test(module.resource)
						) {
							dropSide = readFileSync(module.resource, "utf8").includes("a-1");
						}
					}
					if (!dropSide) return;
					for (const module of compilation.modules) {
						for (const connection of compilation.moduleGraph.getOutgoingConnections(
							module
						)) {
							if (/side\.js$/.test(connection.module.identifier())) {
								connection.setActive(false);
							}
						}
					}
				});
			});
			compiler.hooks.done.tap("GraphHashes", (stats) => {
				const line = copiedLine(stats.compilation);
				// a.js is built again and c.js imports it, and at step 1 index.js drops
				// its side.js connection; step 2 brings it back without reusing the seal
				const expected =
					step++ === 1
						? "1 of 4 module graph hashes copied from the reused chunk graph"
						: undefined;
				if (line !== expected) {
					stats.compilation.errors.push(
						new compiler.webpack.WebpackError(`unexpected: ${line}`)
					);
				}
			});
		}
	]
};
