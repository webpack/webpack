"use strict";

const path = require("path");
const createLazyMakeTest = require("../_helpers/createLazyMakeTest");

/** @import { Configuration } from "../../../../" */

/** @type {(entry: string) => Configuration} */
const config = (entry) => ({
	name: entry,
	entry: `./${entry}.js`,
	output: { filename: `${entry}.js` },
	mode: "production",
	optimization: {
		concatenateModules: false,
		minimize: false
	},
	plugins: [
		(compiler) => {
			const parse = path.resolve(__dirname, "pkg/parse.js");
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				// after `FlagDependencyExportsPlugin`
				compilation.hooks.seal.tap("Test", () => {
					const { moduleGraph } = compilation;
					const module = [...compilation.modules].find(
						(module) =>
							/** @type {import("../../../../").NormalModule} */ (module)
								.resource === parse
					);
					const exportsInfo = moduleGraph.getExportsInfo(
						/** @type {import("../../../../").Module} */ (module)
					);
					// same provided exports whatever the build order
					expect(exportsInfo.getProvidedExports()).toEqual([
						"default",
						"parse"
					]);
				});
			});
		}
	]
});

/** @type {Configuration[]} */
module.exports = createLazyMakeTest(
	[],
	[config("format-first"), config("parse-first")]
);
