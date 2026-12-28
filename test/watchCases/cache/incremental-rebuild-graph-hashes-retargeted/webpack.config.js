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
			compiler.hooks.compilation.tap("Retarget", (compilation) => {
				// shouldRecord runs during the seal, after the reused seal was compared
				compilation.hooks.shouldRecord.tap("Retarget", () => {
					// a.js tells the step, so a fresh build of it retargets the same import
					let retarget = false;
					/** @type {import("webpack").Module | undefined} */
					let y;
					for (const module of compilation.modules) {
						if (!(module instanceof compiler.webpack.NormalModule)) continue;
						if (/a\.js$/.test(module.resource)) {
							retarget = readFileSync(module.resource, "utf8").includes("a-1");
						} else if (/y\.js$/.test(module.resource)) {
							y = module;
						}
					}
					if (!retarget || y === undefined) return;
					const { moduleGraph } = compilation;
					// retarget after the walk, which reads the connections it changes
					/** @type {import("webpack").Dependency[]} */
					const retargeted = [];
					for (const module of compilation.modules) {
						if (!/index\.js$/.test(module.identifier())) continue;
						for (const connection of moduleGraph.getOutgoingConnections(
							module
						)) {
							if (
								connection.dependency &&
								/x\.js$/.test(connection.module.identifier())
							) {
								retargeted.push(connection.dependency);
							}
						}
					}
					for (const dependency of retargeted) {
						moduleGraph.updateModule(dependency, y);
					}
				});
			});
			compiler.hooks.done.tap("GraphHashes", (stats) => {
				const line = copiedLine(stats.compilation);
				// a.js is built again and c.js imports it, and at step 1 index.js
				// imports y.js where it imported x.js; only x.js and y.js keep theirs
				const expected =
					step++ === 1
						? "2 of 5 module graph hashes copied from the reused chunk graph"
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
