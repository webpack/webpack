"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");
const state = require("./state");

/** @import { Configuration, Module } from "webpack" */

/**
 * @param {Module} module a module
 * @returns {boolean} whether it is `b.js`
 */
const isB = (module) => (module.nameForCondition() || "").endsWith("b.js");

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [{ test: /[\\/]b\.js$/, use: require.resolve("./loader") }]
	},
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			let builds = 0;
			compiler.hooks.compilation.tap("BuiltThenInvalidated", (compilation) => {
				compilation.hooks.buildModule.tap("BuiltThenInvalidated", (module) => {
					if (isB(module)) builds++;
				});
			});
			// a kept `b.js` is up to date when the tap builds and processes it,
			// then made to build again with an import of `./c`
			compiler.hooks.make.tapAsync(
				"BuiltThenInvalidated",
				(compilation, callback) => {
					if (!compiler.watchMode || currentWatchStep.step !== "1") {
						return callback();
					}
					builds = 0;
					const b = [...compilation.modules].find(isB);
					if (b === undefined) return callback();
					compilation.buildModule(b, (error) => {
						if (error) return callback(error);
						compilation.processModuleDependencies(b, (error) => {
							state.addImport = true;
							b.invalidateBuild();
							callback(error);
						});
					});
				}
			);
			compiler.hooks.done.tap("BuiltThenInvalidated", () => {
				if (compiler.watchMode && currentWatchStep.step === "1") {
					expect(builds).toBe(1);
				}
			});
		}
	]
};
