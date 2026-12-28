"use strict";

/** @import { Compilation, Configuration } from "webpack" */

/**
 * @param {Compilation} compilation the compilation
 * @returns {boolean} whether it copied graph hashes from the reused chunk graph
 */
const copied = (compilation) => {
	const entries = compilation.logging.get("webpack.Compilation") || [];
	return entries.some((entry) =>
		(entry.args || []).join(" ").includes("module graph hashes copied")
	);
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			let step = 0;
			compiler.hooks.thisCompilation.tap("PreviousTap", (compilation) => {
				// a tap the first build alone has, which could change factory meta
				if (step === 0) {
					compilation.hooks.optimizeDependencies.tap("PreviousTap", () => {});
				}
			});
			compiler.hooks.done.tap("PreviousTap", (stats) => {
				const current = step++;
				// the build after the tapped one recomputes its graph hashes
				if (copied(stats.compilation) !== (current === 2)) {
					stats.compilation.errors.push(
						new compiler.webpack.WebpackError(
							`step ${current} copied graph hashes: ${copied(stats.compilation)}`
						)
					);
				}
			});
		}
	]
};
