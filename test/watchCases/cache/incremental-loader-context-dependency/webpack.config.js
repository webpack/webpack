"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Compiler, Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [{ test: /[\\/]data\.js$/, use: require.resolve("./loader") }]
	},
	optimization: { concatenateModules: false },
	plugins: [
		/**
		 * Resolves `./pick` to the target the first file of `choices` names, which it records reading.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.normalModuleFactory.tap("PickPlugin", (factory) => {
				factory.hooks.beforeResolve.tap("PickPlugin", (resolveData) => {
					if (resolveData.request !== "./pick") return;
					const directory = path.join(resolveData.context, "choices");
					resolveData.contextDependencies.add(directory);
					const [first] = fs.readdirSync(directory).sort();
					const name = path.basename(first, ".txt");
					resolveData.request = `./targets/${name}.js`;
				});
			});
		}
	]
};
