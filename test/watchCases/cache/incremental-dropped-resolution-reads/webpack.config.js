"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, NormalModule } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			compiler.hooks.done.tap("DroppedResolutionReads", ({ compilation }) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				const indexFile = path.join(compiler.context, "index.js");
				// a build started before the watcher saw `index.js` change still imports `./a`
				for (const module of compilation.modules) {
					if (/** @type {NormalModule} */ (module).resource !== indexFile) {
						continue;
					}
					for (const dependency of module.dependencies) {
						if ("request" in dependency && dependency.request === "./a") return;
					}
				}
				// `index.js` dropped `./a` and `a.js` dropped `./b`: neither is watched
				const watched = [
					...compilation.fileDependencies,
					...compilation.missingDependencies
				].filter(
					(file) =>
						// not a parent directory: CI runs under `D:\a` on Windows
						path.dirname(file) === compiler.context &&
						/^[ab](\.\w+)?$/.test(path.basename(file))
				);
				expect(watched).toEqual([]);
			});
		}
	]
};
